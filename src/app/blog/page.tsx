import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { client } from "@/lib/sanity";
import { QUERY_ACTIVE_CATEGORIES, QUERY_ALL_POSTS } from "@/lib/queries";
import BlogList from "./BlogList";
import { orderCategories, toPostSummary, type SanityPostListItem } from "./post-utils";


const SITE = SITE_URL;

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog cardioprotezione: normativa e guide sui defibrillatori",
  description:
    "Approfondimenti su defibrillatori, normativa, obblighi di legge, formazione BLSD, cardioprotezione aziendale e sportiva.",
  alternates: { canonical: `${SITE}/blog` },
  openGraph: {
    type: "website",
    url: `${SITE}/blog`,
    title: "Blog Cardioprotezione | Distribuzione Defibrillatori",
    description:
      "Normativa, guide pratiche, formazione e cardioprotezione: tutto quello che serve sapere sui defibrillatori in Italia.",
    siteName: "Distribuzione Defibrillatori",
    images: [
      {
        url: `${SITE}/opengraph-image.jpg`,
        secureUrl: `${SITE}/opengraph-image.jpg`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Distribuzione Defibrillatori — Cardioprotezione professionale",
      },
    ],
  },
};

export default async function BlogPage() {
  const [posts, rawCategories] = await Promise.all([
    client.fetch<SanityPostListItem[]>(QUERY_ALL_POSTS),
    client.fetch<string[]>(QUERY_ACTIVE_CATEGORIES),
  ]);
  const summary = posts.map(toPostSummary);
  const categories = orderCategories(rawCategories);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Blog", url: `${SITE}/blog` },
        ]}
      />
      <Navbar />

      <main>
      <header
        className="relative w-full overflow-hidden bg-nero-hero"
        style={{ height: "95vh", minHeight: "640px" }}
      >
        <Image
          src="/blog_bg.png"
          alt="Blog Distribuzione Defibrillatori"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[67%_center] md:object-center z-0"
        />
        <div
          aria-hidden
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.1) 70%, transparent 100%)",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 z-[2]">
          <div className="max-w-5xl mx-auto px-6 lg:px-12 pb-24 md:pb-[120px] text-left">
            <h1
              className="font-barlow font-semibold text-[40px] md:text-[48px] text-white leading-[1.1] tracking-[-0.03em] mb-6 max-w-3xl"
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
            >
              Il blog della cardioprotezione.
            </h1>
            <p
              className="font-barlow text-[17px] text-white leading-[1.6] lg:whitespace-nowrap"
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
            >
              Normativa, guide pratiche, formazione e tutto quello che serve sapere sui
              defibrillatori in Italia.
            </p>
          </div>
        </div>
      </header>

      <BlogList posts={summary} categories={categories} />

      </main>
      <Footer />
    </>
  );
}
