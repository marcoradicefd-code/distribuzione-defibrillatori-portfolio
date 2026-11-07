"use client";

import Image from "next/image";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const products = [
  {
    name: "Semiautomatico 360 joule",
    desc: "Fino a 360 joule di energia, 8 anni di garanzia, un solo elettrodo per adulti e bambini. Per aziende, palestre e studi.",
    href: "/defibrillatori/beneheart-c1",
    image: "/C1/defibrillatore-semiautomatico-mindray-beneheart-c1.png",
    imageScale: "scale-[1.95]",
  },
  {
    name: "Con 4G e monitoraggio remoto",
    desc: "Semiautomatico con SIM 4G: lo stato del dispositivo si controlla a distanza. Ideale per Comuni e reti di più defibrillatori.",
    href: "/defibrillatori/beneheart-c1-4g",
    image: "/C1_4G/defibrillatore-semiautomatico-mindray-beneheart-c1-connessione-4g-01.png",
    imageScale: "scale-[1.5]",
  },
  {
    name: "Completamente automatico",
    desc: "Eroga la scarica da solo, senza pulsanti da premere. 4G integrato: il registro settimanale si compila in automatico.",
    href: "/defibrillatori/clark-pro",
    image: "/clark_pro/clark-pro-hero.webp",
    imageScale: "scale-100",
  },
];

export default function Products() {
  const ref = useScrollAnimation();

  return (
    <section id="defibrillatori" className="bg-white py-20 md:py-[120px]" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="scroll-fade">
          <p className="eyebrow text-[#6E6E73] mb-4">La nostra proposta</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[42px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-6">
            Non vendiamo defibrillatori. Costruiamo sicurezza.
          </h2>
          <p className="font-barlow text-[17px] text-[#6E6E73] leading-[1.6] mb-14 max-w-[720px]">
            Ogni struttura ha esigenze diverse. Non ti proponiamo un modello a catalogo: partiamo da
            dove sei, chi c&apos;è e cosa prevede la legge, e scegliamo con te il dispositivo e la
            configurazione giusti, con l&apos;esperienza di chi protegge persone da oltre 16 anni.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {products.map((p, i) => (
            <div
              key={p.name}
              className="card-premium scroll-fade bg-white rounded-sm border border-[#E5E5E5] p-7 flex flex-col"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="w-full aspect-square bg-white rounded-sm mb-5 flex items-center justify-center overflow-hidden">
                <Image
                  src={p.image}
                  alt={`Defibrillatore ${p.name.toLowerCase()}`}
                  width={400}
                  height={400}
                  className={`w-full h-full object-contain ${p.imageScale}`}
                  sizes="(min-width: 1024px) 300px, (min-width: 768px) 45vw, 90vw"
                />
              </div>

              <h3 className="font-barlow font-semibold text-[22px] text-[#1D1D1F] mb-2">{p.name}</h3>
              <p className="font-barlow text-[14px] text-[#6E6E73] leading-relaxed mb-5 flex-1">
                {p.desc}
              </p>
              <a
                href={p.href}
                className="font-barlow text-[#6B0020] text-[14px] font-medium hover:opacity-80 transition-opacity duration-300"
              >
                Caratteristiche &#8250;
              </a>
            </div>
          ))}
        </div>

        <div className="scroll-fade bg-[#F5F5F7] border-l-4 border-[#6B0020] rounded-sm p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[560px]">
            <p className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] leading-tight mb-2">
              Non sei sicuro di quale scegliere?
            </p>
            <p className="font-barlow text-[16px] text-[#6E6E73] leading-[1.5]">
              Parla con Simona: scegliete insieme quello giusto per te.
            </p>
          </div>
          <a
            href="/consulenza"
            className="flex-shrink-0 inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-3 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
          >
            Parla con Simona
          </a>
        </div>
      </div>
    </section>
  );
}
