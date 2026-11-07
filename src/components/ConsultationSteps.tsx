"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsappUrl } from "@/lib/site-config";

const steps = [
  {
    title: "Parli con Simona",
    desc: "Una chiamata o un messaggio, senza impegno. Ci racconti la tua struttura: quante persone, che attività, dove.",
  },
  {
    title: "Verifichiamo gli obblighi",
    desc: "Ti diciamo cosa prevede la legge nel tuo caso e quali agevolazioni puoi usare, come il Bando ISI INAIL.",
  },
  {
    title: "Proposta su misura",
    desc: "Il defibrillatore adatto per energia, manutenzione e connettività. Acquisto o noleggio operativo, senza sorprese.",
  },
  {
    title: "Installazione e formazione",
    desc: "Posizionamento, registrazione al 118, corso BLSD accreditato e monitoraggio nel tempo. Non devi pensarci tu.",
  },
];

export default function ConsultationSteps() {
  const ref = useScrollAnimation();

  return (
    <section id="consulenza" className="bg-white py-20 md:py-[120px]" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="scroll-fade mb-12 md:mb-14">
          <p className="eyebrow text-[#6E6E73] mb-4">Come funziona la consulenza</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[42px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-6 max-w-3xl">
            Un e-commerce ti vende una scatola. Noi ti mettiamo in regola.
          </h2>
          <p className="font-barlow text-[17px] text-[#6E6E73] leading-[1.6] max-w-[720px]">
            Ti segue Simona Buono, con 16 anni di esperienza nella cardioprotezione: dalla prima telefonata al corso per chi userà il defibrillatore.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="scroll-fade border-t-2 border-[#6B0020] pt-5 flex flex-col"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <span className="font-barlow-condensed text-[13px] tracking-[1px] uppercase text-[#6B0020] mb-2">
                Passo {i + 1}
              </span>
              <h3 className="font-barlow font-semibold text-[20px] text-[#1D1D1F] leading-tight mb-2">
                {step.title}
              </h3>
              <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed">{step.desc}</p>
            </li>
          ))}
        </ol>

        <div className="scroll-fade flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <a
            href="/consulenza"
            className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-3.5 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
          >
            Prenota la consulenza
          </a>
          <a
            href={whatsappUrl("Ciao Simona, vorrei una consulenza sui defibrillatori.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#1D1D1F] font-barlow font-semibold text-[15px] px-6 py-3.5 rounded-sm border border-[#D2D2D7] hover:border-[#1F8F4E] hover:-translate-y-px transition-all duration-300"
          >
            <WhatsAppIcon size={18} className="text-[#1F8F4E]" />
            Scrivi a Simona su WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
