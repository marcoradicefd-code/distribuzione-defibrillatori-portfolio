"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Clock, ShieldCheck, Phone } from "lucide-react";
import CountUp from "@/components/CountUp";

const iconProps = { size: 40, strokeWidth: 1.5, color: "#1D1D1F" };

const features = [
  {
    title: "Intervento in 3 minuti",
    desc: "Il DAE guida l\u2019operatore passo dopo passo, anche senza esperienza medica.",
    icon: <Clock {...iconProps} />,
  },
  {
    title: "Certificazione EU MDR",
    desc: "Solo dispositivi certificati per uso pubblico, scelti per energia erogata e affidabilit\u00e0.",
    icon: <ShieldCheck {...iconProps} />,
  },
  {
    title: "Assistenza completa",
    desc: "Dalla scelta al posizionamento: ti accompagniamo in ogni fase.",
    icon: <Phone {...iconProps} />,
  },
];

export default function Problem() {
  const ref = useScrollAnimation();

  return (
    <section id="problema" className="bg-bianco-sezione py-20 md:py-[120px]" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="scroll-fade text-center">
          <p className="eyebrow text-grigio-titanio mb-4">Il problema</p>

          <p className="font-barlow font-bold text-[72px] md:text-[96px] lg:text-[120px] text-testo-chiaro leading-none tracking-[-0.03em] mb-4">
            <CountUp end={60000} separator="." duration={1800} />
          </p>

          <h2 className="font-barlow font-semibold text-[32px] md:text-[42px] text-testo-chiaro leading-[1.1] tracking-[-0.03em] mb-6 max-w-3xl mx-auto">
            Ogni anno in Italia, 60.000 persone muoiono per arresto cardiaco.
          </h2>

          <p className="font-barlow text-[17px] text-[#6E6E73] leading-[1.6] max-w-[800px] mx-auto mb-16">
            L&apos;80% degli episodi avviene in luoghi pubblici. Con un defibrillatore certificato
            nelle vicinanze le probabilit&agrave; di sopravvivenza raddoppiano. Ma i defibrillatori non
            sono tutti uguali: energia erogata, manutenzione e autotest fanno la differenza.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 text-center">
          {features.map((f, i) => (
            <div key={f.title} className="scroll-fade flex flex-col items-center" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="mb-4">{f.icon}</div>
              <h3 className="font-barlow font-semibold text-xl text-testo-chiaro mb-2">
                {f.title}
              </h3>
              <p className="font-barlow text-[15px] text-grigio-titanio leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
