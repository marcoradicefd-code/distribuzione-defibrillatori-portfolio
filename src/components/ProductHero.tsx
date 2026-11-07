"use client";

import { useState } from "react";
import Image from "next/image";

interface Feature {
  title: string;
  desc: string;
}

interface ProductHeroProps {
  eyebrow: string;
  title: string;
  images: string[];
  imageAlts?: string[];
  features: Feature[];
  imageScale?: number;
}

export default function ProductHero({ eyebrow, title, images, imageAlts, features, imageScale }: ProductHeroProps) {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <section className="relative w-full bg-bianco-sezione md:min-h-[90vh] md:flex md:items-center pt-28 pb-16 m-0">
      {/* TODO: aggiungere immagine/video background */}
      <div className="max-w-5xl mx-auto px-6 w-full">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Left: gallery */}
          <div className="md:w-1/2 w-full">
            <div className="relative bg-white rounded-sm p-6 mb-4 aspect-square overflow-hidden">
              <Image
                src={images[activeImage]}
                alt={imageAlts?.[activeImage] ?? title}
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-contain"
                style={imageScale ? { transform: `scale(${imageScale})` } : undefined}
                priority
                unoptimized
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative bg-white rounded-sm p-3 aspect-square overflow-hidden transition-all duration-200 ${
                    activeImage === i ? "ring-2 ring-[#6B0020]" : "ring-1 ring-bordo-card hover:ring-[#6E6E73]"
                  }`}
                >
                  <Image
                    src={src}
                    alt={imageAlts?.[i] ?? `${title} — vista ${i + 1}`}
                    fill
                    sizes="120px"
                    className="object-contain"
                    style={imageScale ? { transform: `scale(${imageScale})` } : undefined}
                    unoptimized
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: info + features */}
          <div className="md:w-1/2 md:pt-4">
            <p className="eyebrow text-[#6E6E73] mb-4">{eyebrow}</p>
            <h1 className="font-barlow font-semibold text-[36px] text-testo-chiaro tracking-[-0.03em] leading-[1.1] mb-8">
              {title}
            </h1>

            <div className="flex flex-col gap-5 mb-10">
              {features.map((f) => (
                <div key={f.title}>
                  <h3 className="font-barlow font-semibold text-[15px] text-testo-chiaro mb-1">{f.title}</h3>
                  <p className="font-barlow text-[14px] text-[#6E6E73] leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>

            <a
              href="#cta-finale"
              className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-3 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
            >
              Richiedi informazioni
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
