import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import { Scale, Target, Shield, Phone, ClipboardList, FileCheck2, Radio } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";


const SITE = SITE_URL;
const URL_PATH = `${SITE}/consulenza`;

export const metadata: Metadata = {
  title:
    "Consulenza cardioprotezione | Distribuzione Defibrillatori",
  description:
    "Consulenza per la scelta del defibrillatore giusto. 16 anni di esperienza, oltre 15.000 strutture cardioprotette. Bando INAIL fino al 65% a fondo perduto.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Consulenza | Distribuzione Defibrillatori",
    description:
      "Il defibrillatore giusto, per la tua struttura, per la tua normativa. Parla con Simona.",
    siteName: "Distribuzione Defibrillatori",
    images: [
      {
        url: `${SITE}/opengraph-image.jpg`,
        secureUrl: `${SITE}/opengraph-image.jpg`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Distribuzione Defibrillatori — Cardioprotezione professionale",
      },
    ],
  },
};

const shadow = { textShadow: "0 2px 8px rgba(0,0,0,0.5)" };

const reasons = [
  {
    icon: <Scale size={40} strokeWidth={1.5} color="#6B0020" />,
    title: "Ogni normativa è diversa",
    desc: "PA, società sportive, aziende, condomini, trasporti — ogni contesto ha obblighi specifici che cambiano la configurazione giusta.",
  },
  {
    icon: <Target size={40} strokeWidth={1.5} color="#6B0020" />,
    title: "Il DAE sbagliato non salva vite",
    desc: "Standard europei minimi depotenziati non funzionano su tutti i torace. Serve potenza reale.",
  },
  {
    icon: <Shield size={40} strokeWidth={1.5} color="#6B0020" />,
    title: "Responsabilità civile e penale",
    desc: "Le nostre reti monitorate manlevano le strutture dalla responsabilità sul dispositivo. Nessun altro offre questo servizio in Italia.",
  },
];

const steps = [
  {
    icon: <Phone size={28} strokeWidth={1.75} color="#6B0020" />,
    title: "Primo contatto",
    desc: "Ci racconti la tua struttura, la tua normativa, le tue esigenze.",
  },
  {
    icon: <ClipboardList size={28} strokeWidth={1.75} color="#6B0020" />,
    title: "Analisi personalizzata",
    desc: "Valutiamo il contesto, la logistica, il numero di dispositivi necessari, la formazione richiesta.",
  },
  {
    icon: <FileCheck2 size={28} strokeWidth={1.75} color="#6B0020" />,
    title: "Proposta su misura",
    desc: "Configurazione completa: defibrillatori, accessori, formazione BLSD, manutenzione programmata.",
  },
  {
    icon: <Radio size={28} strokeWidth={1.75} color="#6B0020" />,
    title: "Attivazione e monitoraggio",
    desc: "Installazione, formazione del personale, rete monitorata attiva 24/7.",
  },
];

const consulenzaJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Consulenza cardioprotezione",
  serviceType: "Consulenza per cardioprotezione e defibrillatori",
  provider: {
    "@type": "Organization",
    name: "Distribuzione Defibrillatori",
    url: SITE,
  },
  areaServed: { "@type": "Country", name: "Italia" },
  description:
    "Consulenza personalizzata per la scelta del defibrillatore adatto alla normativa e alla struttura. Supporto bando INAIL e noleggio operativo.",
};

export default function ConsulenzaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(consulenzaJsonLd) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Consulenza", url: URL_PATH },
        ]}
      />
      <Navbar logo="negative" />

      <main>
      {/* Hero */}
      <section
        className="relative w-full overflow-hidden bg-nero-hero"
        style={{ height: "95vh", minHeight: "640px" }}
      >
        <Image
          src="/Consulenza_bg.png"
          alt="Consulenza Distribuzione Defibrillatori"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[78%_center] md:object-[77%_center] xl:object-center z-0"
        />
        <div
          aria-hidden
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.45) 40%, rgba(0,0,0,0.15) 70%, transparent 100%)",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 z-[2]">
          <div className="max-w-5xl mx-auto px-6 lg:px-12 pb-24 md:pb-[120px] text-left">
            <p
              className="eyebrow text-white/80 mb-4"
              style={shadow}
            >
              Consulenza
            </p>
            <h1
              className="font-barlow font-semibold text-[40px] md:text-[52px] text-white leading-[1.05] tracking-[-0.03em] mb-6 max-w-3xl"
              style={shadow}
            >
              Il defibrillatore giusto. Per la tua struttura. Per la tua normativa.
            </h1>
            <p
              className="font-barlow text-[17px] text-white leading-[1.6] max-w-[680px] mb-10"
              style={shadow}
            >
              16 anni di esperienza. Oltre 500 strutture cardioprotette. Nessuna configurazione
              standard.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <a
                href="#cta-finale"
                className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-10 py-3.5 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
              >
                Richiedi la consulenza
              </a>
              <a
                href="#come-funziona"
                className="font-barlow text-[15px] text-white/90 hover:text-white transition-colors duration-300"
                style={shadow}
              >
                Come funziona &#8250;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Perché la consulenza è fondamentale */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6E6E73] mb-4">Perché serve consulenza</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[42px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-14 max-w-[780px]">
            Non è un acquisto qualunque. È una scelta che può salvare vite.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {reasons.map((r) => (
              <div key={r.title}>
                <div className="mb-5">{r.icon}</div>
                <h3 className="font-barlow font-semibold text-[20px] text-[#1D1D1F] mb-3 leading-tight">
                  {r.title}
                </h3>
                <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed">
                  {r.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bando INAIL */}
      <section className="bg-[#6B0020] py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-14 items-start">
            <div className="md:col-span-3">
              <p className="eyebrow text-white/70 mb-4">Opportunità</p>
              <h2 className="font-barlow font-semibold text-[32px] md:text-[44px] text-white leading-[1.1] tracking-[-0.03em] mb-6">
                Bando INAIL: fino al 65% a fondo perduto.
              </h2>
              <p className="font-barlow text-[17px] text-white/85 leading-[1.7] max-w-[620px] mb-8">
                Il bando INAIL mette a disposizione 600 milioni di euro per investimenti in
                sicurezza. I defibrillatori rientrano tra le spese finanziabili fino al 65% a
                fondo perduto. Ti guidiamo nella richiesta.
              </p>
              <a
                href="#cta-finale"
                className="inline-block bg-white text-[#6B0020] font-barlow font-semibold text-[15px] px-8 py-3 rounded-sm border-2 border-white hover:bg-transparent hover:text-white hover:-translate-y-px transition-all duration-300"
              >
                Richiedi consulenza sul bando
              </a>
            </div>
            <div className="md:col-span-2 grid grid-cols-2 gap-5">
              <div className="bg-white/10 rounded-sm p-6 border border-white/15">
                <p className="font-barlow font-bold text-[40px] md:text-[48px] text-white leading-none mb-2">
                  65%
                </p>
                <p className="font-barlow-condensed text-[11px] tracking-[1px] uppercase text-white/70">
                  a fondo perduto
                </p>
              </div>
              <div className="bg-white/10 rounded-sm p-6 border border-white/15">
                <p className="font-barlow font-bold text-[40px] md:text-[48px] text-white leading-none mb-2">
                  600M
                </p>
                <p className="font-barlow-condensed text-[11px] tracking-[1px] uppercase text-white/70">
                  fondi disponibili
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Come funziona */}
      <section
        id="come-funziona"
        className="bg-[#F5F5F7] py-20 md:py-[120px]"
      >
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6E6E73] mb-4">Il percorso</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[42px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-14 max-w-[780px]">
            Come funziona la consulenza.
          </h2>

          <ol className="relative flex flex-col gap-10 md:gap-12">
            <div
              aria-hidden
              className="absolute left-[19px] md:left-[23px] top-2 bottom-2 w-[2px] bg-[#6B0020]/20"
            />
            {steps.map((s, i) => (
              <li key={s.title} className="relative flex items-start gap-6 md:gap-8">
                <div className="relative z-[1] flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border-2 border-[#6B0020] flex items-center justify-center">
                  <span className="font-barlow font-bold text-[16px] md:text-[18px] text-[#6B0020]">
                    {i + 1}
                  </span>
                </div>
                <div className="pt-1 md:pt-2 flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="hidden md:block">{s.icon}</span>
                    <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] leading-tight">
                      {s.title}
                    </h3>
                  </div>
                  <p className="font-barlow text-[16px] text-[#6E6E73] leading-[1.6] max-w-[620px]">
                    {s.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA form finale */}
      <section
        id="cta-finale"
        className="bg-[#6B0020] py-20 md:py-[120px] scroll-mt-8 border-t border-white/10"
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="eyebrow text-white/70 mb-4">Partiamo da qui</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[46px] text-white leading-[1.1] tracking-[-0.03em] mb-6">
            Iniziamo dalla consulenza.
          </h2>
          <p className="font-barlow text-[17px] text-white/80 leading-[1.6] mb-10">
            Raccontaci la tua struttura, la tua normativa, le tue esigenze.
            Ti ricontattiamo entro 24 ore.
          </p>
          <ContactForm formSource="consulenza" messagePlaceholder="Di cosa ti occupi e qual è la tua esigenza?" />
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
}
