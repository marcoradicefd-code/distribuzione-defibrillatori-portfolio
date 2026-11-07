// Script eseguito una tantum il 2026-05-12. Conservato come reference.
// Idempotente: usa createOrReplace con _id deterministico basato su slug.
// Rilanciabile in sicurezza per ri-allineare i documenti su Sanity.
//
// Uso:
//   npx tsx --env-file=.env.local scripts/migrate-to-sanity.ts

import { createClient } from "@sanity/client";
import { readFileSync } from "node:fs";
import { join, basename } from "node:path";
import { randomBytes } from "node:crypto";
import { renderToStaticMarkup } from "react-dom/server";
import { parse as parseHtml, HTMLElement, Node } from "node-html-parser";

import { posts } from "../src/content/posts";
import coursesData from "../content/courses.json";

const PROJECT_ID = "89f4mopw";
const DATASET = "production";
const API_VERSION = "2024-01-01";
const PUBLIC_DIR = join(process.cwd(), "public");

const token = process.env.SANITY_API_WRITE_TOKEN;
if (!token) {
  console.error("✗ Missing SANITY_API_WRITE_TOKEN. Run with: npx tsx --env-file=.env.local scripts/migrate-to-sanity.ts");
  process.exit(1);
}

const client = createClient({
  projectId: PROJECT_ID,
  dataset: DATASET,
  apiVersion: API_VERSION,
  token,
  useCdn: false,
});

// ────────────────────────────────────────────────────────────────────────────
// Helpers
// ────────────────────────────────────────────────────────────────────────────

const uniqueKey = () => randomBytes(6).toString("hex");

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

async function uploadImage(localPath: string): Promise<string> {
  const fullPath = join(PUBLIC_DIR, localPath.replace(/^\//, ""));
  const buffer = readFileSync(fullPath);
  const asset = await client.assets.upload("image", buffer, {
    filename: basename(fullPath),
  });
  return asset._id;
}

// ────────────────────────────────────────────────────────────────────────────
// HTML → Portable Text walker
// Inputs are produced by renderToStaticMarkup over the JSX bodies in posts.tsx.
// Known tags: h2, h3, p, ul/li, blockquote. Inline: strong, em, a.
// ────────────────────────────────────────────────────────────────────────────

interface Span {
  _type: "span";
  _key: string;
  text: string;
  marks: string[];
}
interface MarkDef {
  _key: string;
  _type: string;
  href?: string;
  blank?: boolean;
}
interface PtBlock {
  _type: "block";
  _key: string;
  style: string;
  listItem?: string;
  level?: number;
  markDefs: MarkDef[];
  children: Span[];
}

function isElement(n: Node): n is HTMLElement {
  return n.nodeType === 1;
}

function walkInline(el: HTMLElement): { children: Span[]; markDefs: MarkDef[] } {
  const children: Span[] = [];
  const markDefs: MarkDef[] = [];

  function walk(n: Node, marks: string[]) {
    // Text node (nodeType 3)
    if (n.nodeType === 3) {
      const text = (n as unknown as { rawText: string }).rawText
        ? decodeEntities((n as unknown as { rawText: string }).rawText)
        : "";
      if (!text) return;
      children.push({
        _type: "span",
        _key: uniqueKey(),
        text,
        marks: [...marks],
      });
      return;
    }
    if (!isElement(n)) return;

    const tag = n.tagName?.toLowerCase();
    if (tag === "strong" || tag === "b") {
      n.childNodes.forEach((c) => walk(c, [...marks, "strong"]));
    } else if (tag === "em" || tag === "i") {
      n.childNodes.forEach((c) => walk(c, [...marks, "em"]));
    } else if (tag === "a") {
      const href = n.getAttribute("href") || "";
      const target = n.getAttribute("target");
      const blank = target === "_blank";
      const key = uniqueKey();
      markDefs.push({ _key: key, _type: "link", href, blank });
      n.childNodes.forEach((c) => walk(c, [...marks, key]));
    } else if (tag === "br") {
      // skip <br> — no PT equivalent
    } else {
      // unknown inline wrapper: descend without adding a mark
      n.childNodes.forEach((c) => walk(c, marks));
    }
  }

  el.childNodes.forEach((c) => walk(c, []));
  return { children, markDefs };
}

function decodeEntities(s: string): string {
  // node-html-parser doesn't auto-decode entities in rawText; do it manually.
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function htmlToBlocks(html: string): PtBlock[] {
  const root = parseHtml(html);
  const blocks: PtBlock[] = [];

  root.childNodes.forEach((node) => {
    if (!isElement(node)) return;
    const tag = node.tagName?.toLowerCase();

    if (tag === "h2" || tag === "h3" || tag === "p" || tag === "blockquote") {
      const style = tag === "p" ? "normal" : tag;
      const { children, markDefs } = walkInline(node);
      if (children.length > 0) {
        blocks.push({
          _type: "block",
          _key: uniqueKey(),
          style,
          markDefs,
          children,
        });
      }
    } else if (tag === "ul" || tag === "ol") {
      const listItem = tag === "ul" ? "bullet" : "number";
      node.childNodes
        .filter((c) => isElement(c) && (c as HTMLElement).tagName?.toLowerCase() === "li")
        .forEach((li) => {
          const { children, markDefs } = walkInline(li as HTMLElement);
          if (children.length > 0) {
            blocks.push({
              _type: "block",
              _key: uniqueKey(),
              style: "normal",
              listItem,
              level: 1,
              markDefs,
              children,
            });
          }
        });
    }
    // Other top-level tags ignored (no <img>, <figure> in our post bodies).
  });

  return blocks;
}

// ────────────────────────────────────────────────────────────────────────────
// blogPost
// ────────────────────────────────────────────────────────────────────────────

async function migrateBlogPosts(): Promise<{ success: number; total: number }> {
  console.log("\n=== Migrating blogPost ===");
  let success = 0;

  for (const post of posts) {
    try {
      console.log(`\n→ ${post.slug}`);

      const html = renderToStaticMarkup(post.body);
      const body = htmlToBlocks(html);
      console.log(`  parsed ${body.length} blocks`);

      const coverAssetId = await uploadImage(post.coverImage);
      console.log(`  cover uploaded: ${coverAssetId}`);

      const readingTimeMin = parseInt(post.readingTime.match(/\d+/)?.[0] ?? "5", 10);
      const navbarLogo = post.navbarLogo === "negative" ? "logo_negative.png" : "logo.png";

      const doc = {
        _id: `blogPost-${post.slug}`,
        _type: "blogPost",
        title: post.title,
        slug: { _type: "slug", current: post.slug },
        category: post.category,
        excerpt: post.excerpt,
        coverImage: {
          _type: "image",
          asset: { _type: "reference", _ref: coverAssetId },
          alt: post.title,
        },
        publishedAt: new Date(`${post.isoDate}T08:00:00.000Z`).toISOString(),
        readingTime: readingTimeMin,
        tags: post.tags ?? [],
        body,
        navbarVariant: post.navbarVariant ?? "light",
        navbarLogo,
      };

      console.log(`  createOrReplace ${doc._id}`);
      await client.createOrReplace(doc);
      console.log(`  ✓ Done ${doc._id}`);
      success++;
    } catch (err) {
      console.error(`  ✗ Failed ${post.slug}:`, (err as Error).message);
    }
  }

  return { success, total: posts.length };
}

// ────────────────────────────────────────────────────────────────────────────
// courseEvent
// ────────────────────────────────────────────────────────────────────────────

interface CourseRaw {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  name: string;
  location: string;
  seats: number;
  description: string;
}

async function migrateCourseEvents(): Promise<{ success: number; total: number }> {
  console.log("\n=== Migrating courseEvent ===");
  let success = 0;
  const courses = coursesData as CourseRaw[];

  for (const c of courses) {
    try {
      const idSlug = `${slugify(c.name)}-${c.date}`;
      // Times are local Europe/Rome; store as plain ISO (UTC offset implied by Sanity datetime).
      const startDate = new Date(`${c.date}T${c.startTime}:00`).toISOString();
      const endDate = new Date(`${c.date}T${c.endTime}:00`).toISOString();

      const doc = {
        _id: `courseEvent-${idSlug}`,
        _type: "courseEvent",
        courseName: c.name,
        startDate,
        endDate,
        timeSchedule: `${c.startTime} - ${c.endTime}`,
        venue: {
          city: c.location,
          // address and mapsLink intentionally omitted (to be filled in Studio)
        },
        availableSeats: c.seats,
        status: "Aperto",
        description: c.description,
        order: parseInt(c.id, 10),
      };

      console.log(`→ ${doc._id}`);
      await client.createOrReplace(doc);
      console.log(`  ✓ Done`);
      success++;
    } catch (err) {
      console.error(`✗ Failed course id=${c.id}:`, (err as Error).message);
    }
  }

  return { success, total: courses.length };
}

// ────────────────────────────────────────────────────────────────────────────
// partner
// Source of truth: src/components/Testimonials.tsx + src/app/chi-siamo/page.tsx
// Note: the `sector` field is written to documents but the Studio schema
// (studio/schemas/partner.ts) currently doesn't expose it. Sanity preserves
// unknown fields. To make it editable in Studio, add the field + redeploy.
// ────────────────────────────────────────────────────────────────────────────

interface PartnerInput {
  name: string;
  sector: string;
  category: "Azienda" | "Pubblica Amministrazione" | "Sport";
  status: "Attivo" | "In arrivo";
  logo: string | null;
  testimonial: string;
  displayLocations: string[];
  order: number;
}

const partnerData: PartnerInput[] = [
  {
    name: "Gruppo CRAI",
    sector: "Grande distribuzione",
    category: "Azienda",
    status: "Attivo",
    logo: "/CRAI_logo.svg",
    testimonial:
      "Distribuzione Defibrillatori ci ha permesso di cardio-proteggere tutte le nostre sedi in tempi rapidi, con un supporto impeccabile.",
    displayLocations: ["homepage", "chi-siamo"],
    order: 1,
  },
  {
    name: "Gruppo Boots",
    sector: "Farmaceutico",
    category: "Azienda",
    status: "Attivo",
    logo: "/Boots-Logo.png",
    testimonial:
      "La rete di monitoraggio remoto ci dà la sicurezza che ogni dispositivo sia sempre operativo. Professionalità assoluta.",
    displayLocations: ["homepage", "chi-siamo"],
    order: 2,
  },
  {
    name: "Comune di Cagliari",
    sector: "Pubblica Amministrazione",
    category: "Pubblica Amministrazione",
    status: "Attivo",
    logo: "/Comune_di_Cagliari_marchio.png",
    testimonial:
      "Grazie a DDD abbiamo un sistema di cardioprotezione che ci manleva da ogni responsabilità. Soluzione unica in Italia.",
    displayLocations: ["homepage", "chi-siamo"],
    order: 3,
  },
  {
    name: "Fincantieri",
    sector: "Industriale — Cantieristica navale",
    category: "Azienda",
    status: "Attivo",
    logo: "/Fincantieri_logo.png",
    testimonial:
      "Rete di cardioprotezione attiva su più stabilimenti, con monitoraggio remoto e formazione del personale a bordo.",
    displayLocations: ["homepage", "chi-siamo"],
    order: 4,
  },
  {
    name: "Comune de L'Aquila",
    sector: "Pubblica Amministrazione",
    category: "Pubblica Amministrazione",
    status: "In arrivo",
    logo: null,
    testimonial:
      "Programma di cardioprotezione diffusa sul territorio comunale con formazione BLSD e rete monitorata 24/7.",
    displayLocations: ["homepage"],
    order: 5,
  },
  {
    name: "Realtà sportiva nazionale",
    sector: "Sport — In arrivo",
    category: "Sport",
    status: "In arrivo",
    logo: null,
    testimonial:
      "Defibrillatori e formazione BLSD-D per atleti, staff e impianti. Referenza in aggiornamento.",
    displayLocations: ["homepage"],
    order: 6,
  },
];

async function migratePartners(): Promise<{ success: number; total: number }> {
  console.log("\n=== Migrating partner ===");
  let success = 0;

  for (const p of partnerData) {
    try {
      const _id = `partner-${slugify(p.name)}`;
      const doc: Record<string, unknown> = {
        _id,
        _type: "partner",
        organizationName: p.name,
        sector: p.sector,
        category: p.category,
        status: p.status,
        testimonial: p.testimonial,
        displayLocations: p.displayLocations,
        order: p.order,
      };

      if (p.logo) {
        const assetId = await uploadImage(p.logo);
        doc.logo = {
          _type: "image",
          asset: { _type: "reference", _ref: assetId },
          alt: `Logo ${p.name}`,
        };
      }

      console.log(`→ ${_id}${p.logo ? "" : " (no logo)"}`);
      await client.createOrReplace(doc);
      console.log(`  ✓ Done`);
      success++;
    } catch (err) {
      console.error(`✗ Failed partner ${p.name}:`, (err as Error).message);
    }
  }

  return { success, total: partnerData.length };
}

// ────────────────────────────────────────────────────────────────────────────
// Main
// ────────────────────────────────────────────────────────────────────────────

async function main() {
  console.log(`Migrating to Sanity (project=${PROJECT_ID}, dataset=${DATASET})`);

  const blog = await migrateBlogPosts();
  const courses = await migrateCourseEvents();
  const partners = await migratePartners();

  console.log("\n════════════════════════════════════════");
  console.log(" Migration summary");
  console.log("════════════════════════════════════════");
  console.log(` blogPost:    ${blog.success}/${blog.total}`);
  console.log(` courseEvent: ${courses.success}/${courses.total}`);
  console.log(` partner:     ${partners.success}/${partners.total}`);
  console.log("════════════════════════════════════════\n");

  const failures =
    blog.total - blog.success + (courses.total - courses.success) + (partners.total - partners.success);
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});
