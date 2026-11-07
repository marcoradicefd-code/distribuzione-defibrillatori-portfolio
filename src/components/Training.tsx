"use client";

import Image from "next/image";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function Training() {
  const ref = useScrollAnimation();

  return (
    <section id="formazione" className="bg-white py-20 md:py-[120px]" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="scroll-fade grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-stretch">
          <div className="relative w-full aspect-[4/5] md:aspect-auto md:min-h-[480px] rounded-[14px] overflow-hidden">
            <Image
              src="/Formazione.png"
              alt="TiFormo — centro formazione accreditato IRComunità"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="eyebrow text-[#6E6E73] mb-4">Formazione</p>
            <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-testo-chiaro leading-[1.1] tracking-[-0.03em] mb-6">
              TiFormo. Centro formazione accreditato IRComunità.
            </h2>
            <p className="font-barlow text-[17px] text-[#6E6E73] leading-[1.6] mb-8 max-w-[560px]">
              Corsi BLSD, primo soccorso, disostruzione vie aeree, antincendio, RSPP, DVR.
              Formazione certificata per operatori e aziende.
            </p>
            <div>
              <a
                href="/formazione"
                className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-3 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
              >
                Scopri i corsi
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
