"use client";

import Image from "next/image";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function MedicalDirector() {
  const ref = useScrollAnimation();

  return (
    <section className="bg-white py-20 md:py-[120px]" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="scroll-fade flex flex-col md:flex-row items-stretch gap-12">
          <div className="flex flex-col justify-center flex-1 order-2 md:order-1 text-right items-end">
            <p className="eyebrow text-grigio-titanio mb-4">Direzione sanitaria</p>
            <h2 className="font-barlow font-semibold text-[28px] md:text-[34px] text-testo-chiaro leading-[1.15] tracking-[-0.03em] mb-6">
              Prof. Maurizio Cecchini.<br />Chi ha portato i DAE in Italia.
            </h2>
            <p className="font-barlow text-[17px] text-[#6E6E73] leading-[1.6] mb-8 max-w-[680px]">
              Cardiologo, ha introdotto i defibrillatori in Italia 20 anni fa. Ha formato
              oltre 50.000 persone. Dirige il reparto medico-scientifico di Distribuzione
              Defibrillatori.
            </p>

            <div>
              <p className="font-barlow font-bold text-[48px] md:text-[56px] text-testo-chiaro leading-none">
                1,5M
              </p>
              <p className="font-barlow-condensed text-grigio-titanio text-[12px] tracking-[1px] uppercase mt-2">
                visualizzazioni/giorno sul suo blog medico
              </p>
            </div>
          </div>

          <div
            className="relative flex-shrink-0 w-full md:w-[280px] aspect-[3/4] md:aspect-auto md:self-stretch rounded-[14px] overflow-hidden order-1 md:order-2"
            style={{ minHeight: "360px" }}
          >
            <Image
              src="/prof_Maurizio_Cecchini.png"
              alt="Prof. Maurizio Cecchini, direttore sanitario"
              fill
              sizes="280px"
              className="object-cover editorial-photo"
              style={{ objectPosition: "center center" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
