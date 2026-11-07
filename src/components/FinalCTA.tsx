"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import ContactForm from "@/components/ContactForm";

export default function FinalCTA() {
  const ref = useScrollAnimation();

  return (
    <section id="contatti" className="bg-rosso-cartier py-20 md:py-[120px] scroll-mt-8" ref={ref}>
      <span id="cta-finale" aria-hidden />
      <div className="max-w-3xl mx-auto px-6 text-center scroll-fade">
        <h2 className="font-barlow font-bold text-5xl md:text-6xl text-white leading-[1.05] tracking-[-0.03em]">
          Parla con Simona.
        </h2>
        <p className="font-barlow text-white/80 text-[17px] mt-5">
          La consulenza è senza impegno.
        </p>
        <div className="pt-10 md:pt-14">
          <ContactForm formSource="consulenza-home" />
        </div>
      </div>
    </section>
  );
}
