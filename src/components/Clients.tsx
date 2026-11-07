"use client";

import Link from "next/link";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Landmark, Building2, Trophy, Home, Ship, ArrowRight } from "lucide-react";

const iconProps = { size: 40, strokeWidth: 1.5, color: "#1D1D1F" };

const clients = [
  {
    title: "Pubblica Amministrazione",
    desc: "Comuni ed enti pubblici. Progetti PAD conformi alla Legge 116/2021, dall\u2019analisi del territorio all\u2019installazione.",
    href: "/pubblica-amministrazione",
    icon: <Landmark {...iconProps} />,
  },
  {
    title: "Aziende",
    desc: "Obblighi del datore di lavoro, riduzione INAIL OT23 e Bando ISI. Acquisto o noleggio operativo.",
    href: "/aziende",
    icon: <Building2 {...iconProps} />,
  },
  {
    title: "Società Sportive",
    desc: "Defibrillatore obbligatorio per ASD, SSD e palestre (Decreto Balduzzi). Acquisto o noleggio operativo.",
    href: "/societa-sportive",
    icon: <Trophy {...iconProps} />,
  },
  {
    title: "Condomini",
    desc: "Un defibrillatore in condominio protegge residenti, anziani e famiglie. Ti aiutiamo anche con l\u2019assemblea.",
    href: "/condomini",
    icon: <Home {...iconProps} />,
  },
  {
    title: "Trasporti",
    desc: "Navi, yacht, taxi, pullman. Protezione anche in movimento.",
    href: "/trasporti",
    icon: <Ship {...iconProps} />,
  },
];

export default function Clients() {
  const ref = useScrollAnimation();

  return (
    <section className="bg-bianco-sezione py-20 md:py-[120px]" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="scroll-fade mb-12">
          <p className="eyebrow text-grigio-titanio mb-4">Che struttura hai?</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-testo-chiaro leading-[1.1] tracking-[-0.03em] mb-4">
            Scopri cosa prevede la legge per te.
          </h2>
          <p className="font-barlow text-[17px] text-[#6E6E73] leading-[1.6] max-w-[680px]">
            Obblighi, soluzioni e costi cambiano da una struttura all&apos;altra. Scegli la tua e
            trovi cosa serve per essere in regola.
          </p>
        </div>

        {/* Grid: 2 columns top row, 3 columns bottom row on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {clients.map((c, i) => (
            <Link
              key={c.title}
              href={c.href}
              className={`group card-premium scroll-fade bg-white rounded-sm border border-bordo-card p-8 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-[#6B0020] ${
                i < 2 ? "md:col-span-3" : "md:col-span-2"
              }`}
              style={{ transitionDelay: `${i * 0.08}s`, borderRadius: "2px" }}
            >
              <div className="mb-4">{c.icon}</div>
              <h3 className="font-barlow font-semibold text-lg text-testo-chiaro mb-2 group-hover:text-[#6B0020] transition-colors duration-300">
                {c.title}
              </h3>
              <p className="font-barlow text-[15px] text-grigio-titanio leading-relaxed flex-1">
                {c.desc}
              </p>
              <span className="mt-5 inline-flex items-center gap-1 font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6B0020]">
                Clicca qui
                <ArrowRight size={14} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
