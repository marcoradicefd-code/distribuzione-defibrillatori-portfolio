"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import BlogImage from "@/components/BlogImage";

export interface PostSummary {
  slug: string;
  title: string;
  category: string;
  excerpt?: string;
  isoDate: string;
  formattedDate: string;
  readingTime: string;
  coverImageUrl: string;
  coverImageAlt: string;
  tags?: string[];
}

interface Props {
  posts: PostSummary[];
  categories: string[];
}

const PAGE_SIZE = 9;

export default function BlogList({ posts, categories }: Props) {
  const [active, setActive] = useState<string>("Tutti");
  const [page, setPage] = useState(1);

  const chips = useMemo(() => ["Tutti", ...categories], [categories]);

  const filtered = useMemo(
    () => (active === "Tutti" ? posts : posts.filter((p) => p.category === active)),
    [posts, active],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <>
      <div className="bg-white pt-12 md:pt-16">
        <div className="max-w-5xl mx-auto px-6 flex flex-wrap gap-2">
          {chips.map((c) => {
            const isActive = active === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setActive(c);
                  setPage(1);
                }}
                className={`font-barlow-condensed text-[12px] tracking-[1px] uppercase px-4 py-2 rounded-sm border transition-colors ${
                  isActive
                    ? "bg-nero-hero text-white border-nero-hero"
                    : "bg-transparent text-[#6E6E73] border-[#E5E5E5] hover:border-[#1D1D1F] hover:text-[#1D1D1F]"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

      </div>

      <section className="bg-white pt-10 pb-16 md:pb-24">
        <div className="max-w-5xl mx-auto px-6">
          {paginated.length === 0 ? (
            <p className="font-barlow text-[17px] text-[#6E6E73] text-center py-12">
              Nessun articolo in questa categoria, per ora.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {paginated.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="card-premium block bg-white rounded-sm border border-[#E5E5E5] overflow-hidden"
                  >
                    <div className="relative aspect-[16/9] bg-[#F5F5F7]">
                      <BlogImage
                        src={p.coverImageUrl}
                        alt={p.coverImageAlt}
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      />
                    </div>
                    <div className="p-6 flex flex-col gap-3">
                      <p className="font-barlow-condensed text-[11px] tracking-[1px] uppercase text-[#6B0020]">
                        {p.category}
                      </p>
                      <h3 className="font-barlow font-semibold text-[20px] text-[#1D1D1F] leading-[1.25] line-clamp-2">
                        {p.title}
                      </h3>
                      <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed line-clamp-3">
                        {p.excerpt}
                      </p>
                      <div className="flex items-center gap-3 mt-2 font-barlow-condensed text-[11px] tracking-[1px] uppercase text-[#6E6E73]">
                        <time dateTime={p.isoDate}>{p.formattedDate}</time>
                        <span aria-hidden>&middot;</span>
                        <span>{p.readingTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-14">
                  <button
                    type="button"
                    aria-label="Pagina precedente"
                    disabled={currentPage === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="w-10 h-10 flex items-center justify-center rounded-sm border border-[#E5E5E5] text-[#1D1D1F] hover:border-[#6B0020] hover:text-[#6B0020] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft size={18} strokeWidth={1.75} />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => {
                    const isActive = currentPage === n;
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setPage(n)}
                        aria-current={isActive ? "page" : undefined}
                        className={`min-w-[40px] h-10 px-3 flex items-center justify-center rounded-sm border font-barlow-condensed text-[12px] tracking-[1px] uppercase transition-colors ${
                          isActive
                            ? "bg-[#1D1D1F] text-white border-[#1D1D1F]"
                            : "bg-transparent text-[#1D1D1F] border-[#E5E5E5] hover:border-[#1D1D1F]"
                        }`}
                      >
                        {n}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    aria-label="Pagina successiva"
                    disabled={currentPage === totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="w-10 h-10 flex items-center justify-center rounded-sm border border-[#E5E5E5] text-[#1D1D1F] hover:border-[#6B0020] hover:text-[#6B0020] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight size={18} strokeWidth={1.75} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
