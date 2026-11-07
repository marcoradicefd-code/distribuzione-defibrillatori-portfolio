"use client";

import { Check } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { RENTAL_FROM, WHATSAPP_RENTAL_MESSAGE, whatsappUrl } from "@/lib/site-config";

const included = [
  "Defibrillatore semiautomatico fino a 360 joule",
  "8 anni di garanzia",
  "Un solo elettrodo per adulti e bambini",
  "Canone fisso per 48 mesi, fatturato ogni trimestre",
];

export default function Rental() {
  const ref = useScrollAnimation();

  return (
    <section id="noleggio" className="bg-bianco-sezione py-20 md:py-[120px]" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="scroll-fade bg-white border border-[#E5E5E5] rounded-sm grid grid-cols-1 md:grid-cols-[1.1fr_1fr]">
          <div className="p-8 md:p-12 flex flex-col">
            <p className="eyebrow text-[#6E6E73] mb-4">Noleggio operativo</p>
            <h2 className="font-barlow font-semibold text-[32px] md:text-[40px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-4">
              Il defibrillatore senza investire tutto subito.
            </h2>
            <p className="font-barlow text-[17px] text-[#6E6E73] leading-[1.6] mb-8">
              Per aziende con Partita IVA e società sportive (ASD e SSD). Un canone fisso al mese,
              e la consulenza di Simona per capire cosa ti serve davvero.
            </p>
            <div className="mt-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                href="/noleggio-defibrillatore"
                className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-3.5 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
              >
                Scopri il noleggio
              </a>
              <a
                href={whatsappUrl(WHATSAPP_RENTAL_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#1D1D1F] font-barlow font-semibold text-[15px] hover:text-[#1F8F4E] transition-colors duration-300"
              >
                <WhatsAppIcon size={18} className="text-[#1F8F4E]" />
                Chiedi su WhatsApp
              </a>
            </div>
          </div>

          <div className="p-8 md:p-12 border-t md:border-t-0 md:border-l border-[#E5E5E5] flex flex-col">
            <p className="font-barlow text-[15px] text-[#6E6E73] mb-1">a partire da</p>
            <p className="font-barlow font-bold text-[56px] md:text-[64px] text-[#6B0020] leading-none tracking-[-0.03em]">
              {RENTAL_FROM}
            </p>
            <p className="font-barlow text-[15px] text-[#6E6E73] mt-2 mb-8">al mese + IVA</p>
            <ul className="flex flex-col gap-3 mb-8">
              {included.map((item) => (
                <li key={item} className="flex gap-3 font-barlow text-[15px] text-[#1D1D1F] leading-snug">
                  <Check size={18} strokeWidth={2} className="flex-shrink-0 text-[#6B0020] mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="font-barlow text-[13px] text-[#6E6E73] leading-relaxed mt-auto">
              Teca, cartello, versioni con 4G e automatiche con proposta dedicata. Spesa
              amministrativa di 50 € + IVA a inizio contratto. Pratica soggetta all&apos;approvazione
              della società di locazione.
            </p>
            <p className="font-barlow text-[14px] text-[#1D1D1F] leading-relaxed mt-4 pt-4 border-t border-[#E5E5E5]">
              Sei un Comune o un ente pubblico? Il noleggio non è previsto, ma ti proponiamo un{" "}
              <a href="/pubblica-amministrazione" className="text-[#6B0020] font-semibold underline underline-offset-2 hover:opacity-80">
                progetto PAD con defibrillatori 4G monitorati a distanza
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
