import type { MetadataRoute } from "next";
import { groq } from "next-sanity";
import { NOT_MERGED } from "@/lib/queries";
import { client } from "@/lib/sanity";
import { SITE_URL as SITE } from "@/lib/site-config";

export const revalidate = 60;

const SITEMAP_POSTS_QUERY = groq`
  *[_type == "blogPost" && defined(slug.current) && ${NOT_MERGED}] | order(publishedAt desc) {
    "slug": slug.current,
    _updatedAt,
    publishedAt
  }
`;

interface SitemapPost {
  slug: string;
  _updatedAt?: string;
  publishedAt: string;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Data dell'ultima revisione dei contenuti statici: aggiornarla quando cambiano.
  const now = new Date("2026-10-13");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE, lastModified: now, changeFrequency: "monthly", priority: 1 },
    {
      url: `${SITE}/defibrillatori/beneheart-c1`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE}/defibrillatori/beneheart-c1-4g`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE}/defibrillatori/clark-pro`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE}/noleggio-defibrillatore`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE}/defibrillatori-sardegna`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE}/consulenza`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE}/formazione`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE}/chi-siamo`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE}/contatti`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${SITE}/aziende`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE}/condomini`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE}/le-vie-del-cuore`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE}/pubblica-amministrazione`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE}/societa-sportive`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE}/trasporti`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE}/newsletter`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  const posts = await client.fetch<SitemapPost[]>(SITEMAP_POSTS_QUERY);
  const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${SITE}/blog/${p.slug}`,
    lastModified: new Date(p._updatedAt ?? p.publishedAt),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...postRoutes];
}
