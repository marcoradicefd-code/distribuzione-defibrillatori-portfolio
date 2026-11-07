import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { PortableTextBlock } from "@portabletext/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogImage from "@/components/BlogImage";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import PortableTextRenderer from "@/components/PortableTextRenderer";
import RelatedService from "@/components/RelatedService";
import { client, urlFor } from "@/lib/sanity";
import {
  QUERY_ALL_POSTS,
  QUERY_POST_BY_SLUG,
  QUERY_RELATED_POSTS,
} from "@/lib/queries";
import {
  toPostSummary,
  formatItalianDate,
  formatReadingTime,
  type SanityPostListItem,
} from "../post-utils";


const SITE = SITE_URL;

export const revalidate = 60;

interface Params {
  params: Promise<{ slug: string }>;
}

interface SanityImageRef {
  asset?: { _ref: string };
  alt?: string;
}

interface SanityPostDetail extends SanityPostListItem {
  _updatedAt?: string;
  body?: PortableTextBlock[];
  navbarVariant?: "light" | "dark";
  navbarLogo?: "logo.png" | "logo_negative.png";
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: SanityImageRef;
}

export async function generateStaticParams() {
  const posts = await client.fetch<{ slug: string }[]>(QUERY_ALL_POSTS);
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await client.fetch<SanityPostDetail | null>(QUERY_POST_BY_SLUG, { slug });
  if (!post) return { title: "Articolo non trovato" };

  const url = `${SITE}/blog/${post.slug}`;
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt || "";
  const ogSource = post.ogImage?.asset ? post.ogImage : post.coverImage;
  const ogUrl = urlFor(ogSource).width(1200).height(630).fit("crop").format("webp").quality(80).url();

  return {
    // Il nome del sito si aggiunge solo se il title resta leggibile nei risultati.
    title:
      title.length <= 32 ? `${title} | Distribuzione Defibrillatori` : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      siteName: "Distribuzione Defibrillatori",
      publishedTime: post.publishedAt,
      section: post.category,
      images: [{ url: ogUrl }],
    },
  };
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const post = await client.fetch<SanityPostDetail | null>(QUERY_POST_BY_SLUG, { slug });
  if (!post) notFound();

  const relatedRaw = await client.fetch<SanityPostListItem[]>(QUERY_RELATED_POSTS, {
    currentSlug: post.slug,
    category: post.category,
  });
  const related = relatedRaw.map(toPostSummary);

  const coverUrl = urlFor(post.coverImage).width(1920).height(1080).fit("crop").format("webp").quality(75).url();
  const coverAlt = post.coverImage?.alt ?? post.title;
  const isoDate = post.publishedAt;
  const formattedDate = formatItalianDate(isoDate);
  const readingTime = formatReadingTime(post.readingTime);

  const navbarVariant = post.navbarVariant ?? "light";
  const navbarLogo = post.navbarLogo === "logo_negative.png" ? "negative" : "standard";

  const headline = post.title.length > 110 ? `${post.title.slice(0, 107)}...` : post.title;
  const description = post.seoDescription ?? post.excerpt ?? "";
  const ogImageUrl = urlFor(post.coverImage).width(1200).height(630).fit("crop").format("webp").quality(80).url();
  const keywords = post.tags?.length ? post.tags.join(", ") : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE}/blog/${post.slug}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}/blog/${post.slug}` },
    headline,
    description,
    image: [ogImageUrl],
    datePublished: isoDate,
    dateModified: post._updatedAt ?? isoDate,
    author: {
      "@type": "Person",
      name: "Simona Buono",
      url: `${SITE}/chi-siamo`,
      sameAs: ["https://www.linkedin.com/in/simona-buono-41654a82/"],
    },
    publisher: {
      "@type": "Organization",
      name: "Distribuzione Defibrillatori",
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/logo.png`,
      },
    },
    articleSection: post.category,
    inLanguage: "it-IT",
    ...(keywords ? { keywords } : {}),
  };

  return (
    <>
      <Navbar variant={navbarVariant} logo={navbarLogo} />

      <main>
      <article>
        <header className="relative w-full bg-[#0A0A0A] overflow-hidden h-[480px] md:h-[680px]">
          <BlogImage src={coverUrl} alt={coverAlt} sizes="100vw" priority />

          <div
            aria-hidden
            className="absolute inset-0 z-[1] pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0) 100%)",
            }}
          />

          <div className="absolute inset-0 z-[2] flex items-end">
            <div className="w-full max-w-5xl mx-auto px-6 lg:px-12 py-16 md:py-20">
              <span
                className="inline-block font-barlow-condensed text-[11px] tracking-[1px] uppercase text-[#6B0020] bg-[#F8E5E9] px-3 py-1 mb-5"
                style={{ borderRadius: "2px" }}
              >
                {post.category}
              </span>
              <h1
                className="font-barlow font-semibold text-[32px] md:text-[46px] text-white leading-[1.1] tracking-[-0.02em] mb-5 max-w-4xl"
                style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
              >
                {post.title}
              </h1>
              <div
                className="flex flex-wrap items-center gap-x-4 gap-y-2 font-barlow-condensed text-[12px] tracking-[1px] uppercase text-white/90"
                style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
              >
                <time dateTime={isoDate}>{formattedDate}</time>
                <span aria-hidden>&middot;</span>
                <span>{readingTime}</span>
                <span aria-hidden className="hidden md:inline">&middot;</span>
                <span>
                  <Link
                    href="/chi-siamo"
                    rel="author"
                    className="hover:text-white transition-colors duration-300"
                  >
                    Simona Buono
                  </Link>{" "}
                  &mdash; Distribuzione Defibrillatori
                </span>
              </div>
            </div>
          </div>
        </header>

        <section className="bg-white pt-16 md:pt-20 pb-16 md:pb-24">
          <div className="max-w-[720px] mx-auto px-6">
            {post.excerpt && (
              <p className="font-barlow text-[19px] text-[#6E6E73] leading-[1.7] italic mb-8">
                {post.excerpt}
              </p>
            )}
            <PortableTextRenderer value={post.body} />

            <RelatedService
              slug={post.slug}
              title={post.title}
              category={post.category}
              tags={post.tags}
            />

            <div className="mt-16 bg-bianco-sezione rounded-sm p-10 text-center">
              <h2 className="font-barlow font-semibold text-[24px] text-testo-chiaro mb-3">
                Hai domande sulla cardioprotezione?
              </h2>
              <p className="font-barlow text-[16px] text-[#6E6E73] leading-relaxed mb-6">
                Contattaci per una consulenza.
              </p>
              <Link
                href="/contatti"
                className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-3 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
              >
                Parla con Simona &rarr;
              </Link>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="bg-bianco-sezione py-16 md:py-20">
            <div className="max-w-5xl mx-auto px-6">
              <p className="eyebrow text-[#6E6E73] mb-6">Articoli correlati</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="card-premium block bg-white rounded-sm border border-[#E5E5E5] overflow-hidden"
                  >
                    <div className="relative aspect-[16/9] bg-[#F5F5F7]">
                      <BlogImage
                        src={p.coverImageUrl}
                        alt={p.coverImageAlt}
                        sizes="(min-width: 1024px) 33vw, 100vw"
                      />
                    </div>
                    <div className="p-6">
                      <p className="font-barlow-condensed text-[11px] tracking-[1px] uppercase text-[#6B0020] mb-2">
                        {p.category}
                      </p>
                      <h3 className="font-barlow font-semibold text-[18px] text-[#1D1D1F] leading-tight mb-2">
                        {p.title}
                      </h3>
                      <p className="font-barlow text-[14px] text-[#6E6E73] leading-relaxed line-clamp-2">
                        {p.excerpt}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Blog", url: `${SITE}/blog` },
          { name: post.title, url: `${SITE}/blog/${post.slug}` },
        ]}
      />

      <Footer />
    </>
  );
}
