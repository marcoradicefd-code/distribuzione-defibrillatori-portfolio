"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "Chi è obbligato ad avere un defibrillatore in Italia?",
    answer:
      "Pubbliche Amministrazioni con 15+ dipendenti, società sportive (Decreto Balduzzi), scuole, aeroporti, stazioni, mezzi di trasporto su tratte 2+ ore. Legge 116/2021 e DPCM 23 ottobre 2024.",
  },
  {
    question: "I defibrillatori sono tutti uguali?",
    answer:
      "No. Cambiano l’energia erogata (alcuni modelli arrivano a 360 joule, altri si fermano molto prima), la manutenzione richiesta, l’autotest, la durata di batteria ed elettrodi e la possibilità di monitorarli a distanza. Prima di scegliere chiedi sempre quanta energia eroga e quanto costa mantenerlo nel tempo: in consulenza lo valutiamo insieme in base alla tua struttura.",
  },
  {
    question: "Posso accedere al bando INAIL per acquistare un defibrillatore?",
    answer:
      "Sì, il bando INAIL finanzia fino al 65% a fondo perduto. Ti guidiamo nella richiesta.",
  },
  {
    question: "Quanto dura un defibrillatore?",
    answer:
      "I defibrillatori che proponiamo hanno fino a 8 anni di garanzia. Batteria ed elettrodi si sostituiscono e durano fino a 5 anni.",
  },
  {
    question: "Posso usare il defibrillatore anche se non ho fatto il corso BLSD?",
    answer:
      "Sì. La Legge 116/2021 consente l’uso anche a persone non formate in stato di necessità (art. 54 CP). Il DAE guida vocalmente l’operatore. Tuttavia raccomandiamo il corso BLSD.",
  },
  {
    question: "Cosa include il servizio di rete monitorata?",
    answer:
      "Monitoraggio 24/7 dello stato del dispositivo, manutenzione programmata, sostituzione consumabili, registrazione al 118, manleva della responsabilità civile e penale sul dispositivo.",
  },
  {
    question: "Quanto costa il noleggio operativo di un defibrillatore?",
    answer:
      "Per aziende con Partita IVA e società sportive (ASD e SSD) il noleggio operativo parte da 32 € al mese + IVA, con contratto di 48 mesi e canone fatturato ogni trimestre. Il canone si riferisce al defibrillatore semiautomatico da 360 joule con 8 anni di garanzia ed elettrodo unico adulto e pediatrico; teca, cartello e versioni con 4G o automatiche hanno una proposta dedicata. È prevista una spesa amministrativa di 50 € + IVA una tantum a inizio contratto e la pratica è soggetta all'approvazione della società di locazione. Il noleggio non è disponibile per la Pubblica Amministrazione.",
  },
  {
    question: "Perché scegliere Distribuzione Defibrillatori invece di un e-commerce?",
    answer:
      "Perché ogni struttura ha esigenze diverse. 16 anni di esperienza, consulenza personalizzata, direzione sanitaria del Prof. Maurizio Cecchini. Non vendiamo scatole, costruiamo sicurezza.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function FAQ() {
  const ref = useScrollAnimation();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-[#F5F5F7] py-20 md:py-[120px]" ref={ref}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-[900px] mx-auto px-6">
        <div className="scroll-fade text-center mb-12 md:mb-16">
          <p className="eyebrow text-[#6E6E73] mb-4">Domande frequenti</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[42px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em]">
            Linee guida e normativa.
          </h2>
        </div>

        <div className="bg-white rounded-sm overflow-hidden border border-[#E5E5E5]">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.question}
                className={`${i > 0 ? "border-t border-[#E5E5E5]" : ""}`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 px-6 md:px-8 py-5 md:py-6 text-left hover:bg-[#FAFAFA] transition-colors"
                >
                  <span className="font-barlow font-semibold text-[17px] md:text-[19px] text-[#1D1D1F] leading-tight">
                    {f.question}
                  </span>
                  <span className="flex-shrink-0 w-9 h-9 rounded-full border border-[#E5E5E5] flex items-center justify-center text-[#6B0020] transition-colors">
                    {isOpen ? (
                      <Minus size={18} strokeWidth={1.75} />
                    ) : (
                      <Plus size={18} strokeWidth={1.75} />
                    )}
                  </span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 md:px-8 pb-6 md:pb-7 -mt-1 font-barlow text-[16px] text-[#6E6E73] leading-[1.7] max-w-[720px]">
                      {f.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
