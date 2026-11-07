"use client";

import Image from "next/image";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export interface MarqueePartner {
  id: string;
  organizationName: string;
  sector: string;
  status?: string;
  logoUrl?: string;
  logoAlt: string;
  testimonial?: string;
}

interface Props {
  partners: MarqueePartner[];
}

function Card({ p }: { p: MarqueePartner }) {
  const hasLogo = Boolean(p.logoUrl);
  return (
    <article className="flex-shrink-0 w-[300px] sm:w-[340px] bg-white rounded-sm border border-[#E5E5E5] p-7 flex flex-col">
      <div className="h-14 w-full flex items-center justify-start mb-4">
        {hasLogo ? (
          <Image
            src={p.logoUrl!}
            alt={p.logoAlt}
            width={160}
            height={56}
            className="object-contain max-h-full max-w-[70%]"
            style={{ width: "auto", height: "auto" }}
            unoptimized
          />
        ) : (
          <div className="flex items-center gap-2">
            <span className="inline-flex w-10 h-10 rounded-sm bg-[#F5F5F7] border border-[#E5E5E5] items-center justify-center">
              <span className="font-barlow-condensed text-[10px] tracking-[1px] uppercase text-[#6E6E73]">
                logo
              </span>
            </span>
            {p.status && (
              <span className="font-barlow-condensed text-[10px] tracking-[1px] uppercase text-[#6B0020]">
                {p.status}
              </span>
            )}
          </div>
        )}
      </div>
      <h3 className="font-barlow font-semibold text-[16px] text-[#1D1D1F] mb-3 whitespace-nowrap overflow-hidden text-ellipsis">
        {p.organizationName}
      </h3>
      {!p.testimonial && (
        <p className="font-barlow-condensed text-[#6E6E73] text-[11px] tracking-[1px] uppercase">
          {p.sector}
        </p>
      )}
      {p.testimonial && (
        <>
          <p className="font-barlow text-[13.5px] text-[#6E6E73] leading-relaxed italic flex-1">
            &ldquo;{p.testimonial}&rdquo;
          </p>
          <p className="font-barlow-condensed text-[#6E6E73] text-[11px] tracking-[1px] uppercase mt-3 text-right">
            {p.sector}
          </p>
        </>
      )}
    </article>
  );
}

export default function TestimonialsMarquee({ partners }: Props) {
  const ref = useScrollAnimation();

  return (
    <section className="bg-white py-20 md:py-[120px] overflow-hidden" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="scroll-fade mb-12">
          <p className="eyebrow text-[#6E6E73] mb-4">Chi ci ha scelto</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] max-w-3xl">
            Aziende e istituzioni che proteggono le persone con noi.
          </h2>
        </div>
      </div>

      <div className="marquee-mask relative w-full">
        <div className="marquee-track flex gap-6 w-max">
          {partners.map((p, i) => (
            <Card key={`a-${p.id}-${i}`} p={p} />
          ))}
          {partners.map((p, i) => (
            <Card key={`b-${p.id}-${i}`} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
