import { urlFor } from "@/lib/sanity";
import type { PostSummary } from "./BlogList";

// Ordine stabile dei chip categoria; le categorie non in lista finiscono in coda,
// in ordine alfabetico, così se Sanity ne aggiunge una nuova non sparisce.
const CATEGORY_ORDER: readonly string[] = [
  "Normativa",
  "Guide pratiche",
  "Tecnologia",
  "Formazione",
  "Cardioprotezione",
  "Casi di studio",
  "Storie",
  "News",
];

export function orderCategories(raw: string[]): string[] {
  const clean = Array.from(
    new Set(
      raw
        .filter((c): c is string => typeof c === "string")
        .map((c) => c.trim())
        .filter(Boolean),
    ),
  );
  const known = CATEGORY_ORDER.filter((c) => clean.includes(c));
  const unknown = clean
    .filter((c) => !CATEGORY_ORDER.includes(c))
    .sort((a, b) => a.localeCompare(b, "it"));
  return [...known, ...unknown];
}

export interface SanityPostListItem {
  _id: string;
  title: string;
  slug: string;
  category: string;
  excerpt?: string;
  coverImage: {
    asset?: { _ref: string };
    alt?: string;
  };
  publishedAt: string;
  readingTime?: number;
  tags?: string[];
}

const ITALIAN_DATE = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatItalianDate(iso: string): string {
  return ITALIAN_DATE.format(new Date(iso));
}

export function formatReadingTime(minutes: number | undefined): string {
  const m = typeof minutes === "number" && minutes > 0 ? Math.round(minutes) : 1;
  return `${m} min di lettura`;
}

export function toPostSummary(post: SanityPostListItem): PostSummary {
  const coverImageUrl = urlFor(post.coverImage).width(800).height(450).fit("crop").url();
  const coverImageAlt = post.coverImage?.alt ?? post.title;
  return {
    slug: post.slug,
    title: post.title,
    category: post.category,
    excerpt: post.excerpt,
    isoDate: post.publishedAt,
    formattedDate: formatItalianDate(post.publishedAt),
    readingTime: formatReadingTime(post.readingTime),
    coverImageUrl,
    coverImageAlt,
    tags: post.tags,
  };
}
