import { SITE_URL, RENTAL_FROM, WHATSAPP_RENTAL_MESSAGE, whatsappUrl } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const SITE = SITE_URL;
const URL_PATH = `${SITE}/noleggio-defibrillatore`;

export const metadata: Metadata = {
  title: "Noleggio defibrillatore da 32 €/mese per aziende e ASD",
  description:
    "Noleggio operativo del defibrillatore per aziende e società sportive: a partire da 32 € al mese + IVA, canone fisso per 48 mesi, consulenza di Simona Buono.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Noleggio defibrillatore da 32 €/mese",
    description:
      "Per aziende e società sportive: canone fisso per 48 mesi, defibrillatore semiautomatico fino a 360 joule, garanzia 8 anni.",
    siteName: "Distribuzione Defibrillatori",
    images: [
      {
        url: `${SITE}/opengraph-image.jpg`,
        secureUrl: `${SITE}/opengraph-image.jpg`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Distribuzione Defibrillatori — Noleggio operativo del defibrillatore",
      },
    ],
  },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${URL_PATH}#service`,
  name: "Noleggio operativo di defibrillatori",
  serviceType: "Noleggio operativo defibrillatore (DAE)",
  description:
    "Noleggio operativo di un defibrillatore semiautomatico fino a 360 joule per aziende con Partita IVA e società sportive: canone fisso per 48 mesi, garanzia 8 anni, consulenza inclusa.",
  url: URL_PATH,
  provider: { "@id": `${SITE}/#organization` },
  areaServed: { "@type": "Country", name: "Italia" },
  audience: { "@type": "BusinessAudience", name: "Aziende con Partita IVA e società sportive" },
  offers: {
    "@type": "Offer",
    priceCurrency: "EUR",
    price: "31.59",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: "31.59",
      priceCurrency: "EUR",
      unitText: "mese",
      valueAddedTaxIncluded: false,
    },
    url: URL_PATH,
  },
};

const shadow = { textShadow: "0 2px 8px rgba(0,0,0,0.5)" };

const included = [
  "Defibrillatore semiautomatico fino a 360 joule",
  "8 anni di garanzia",
  "Un solo elettrodo per adulti e bambini",
  "Consulenza di Simona Buono per scegliere configurazione e posizionamento",
];

const vantaggi = [
  {
    title: "Nessun investimento iniziale",
    desc: "Non immobilizzi capitale: il defibrillatore è operativo da subito e lo paghi con un canone mensile.",
  },
  {
    title: "Costo fisso e prevedibile",
    desc: "Il canone resta uguale per tutti i 48 mesi. Sai fin dall'inizio quanto spendi, senza sorprese.",
  },
  {
    title: "In regola con gli obblighi",
    desc: "Per le società sportive il defibrillatore è obbligatorio (Decreto Balduzzi, Legge 116/2021). Con il noleggio ti metti in regola subito.",
  },
  {
    title: "Una persona che ti segue",
    desc: "Non compri da un catalogo: Simona ti aiuta a capire cosa serve alla tua struttura, dove posizionarlo e chi formare.",
  },
];

const passi = [
  { title: "Parli con Simona", desc: "Ci racconti la tua struttura e verifichiamo gli obblighi nel tuo caso." },
  { title: "Ricevi la proposta", desc: "Configurazione, canone e condizioni per iscritto, senza impegno." },
  { title: "Approvazione della pratica", desc: "La società di locazione valuta la richiesta. Ti seguiamo noi nei passaggi." },
  { title: "Installazione e formazione", desc: "Posizioniamo il defibrillatore e organizziamo il corso BLSD per chi lo userà." },
];

const domande = [
  {
    q: "Quanto costa noleggiare un defibrillatore?",
    a: `Il noleggio operativo parte da ${RENTAL_FROM} al mese + IVA per un defibrillatore semiautomatico fino a 360 joule, con contratto di 48 mesi e canone fatturato ogni trimestre. A inizio contratto è prevista una spesa amministrativa di 50 € + IVA una tantum.`,
  },
  {
    q: "Chi può noleggiare un defibrillatore?",
    a: "Aziende con Partita IVA e società sportive (ASD e SSD). La pratica è soggetta all'approvazione della società di locazione.",
  },
  {
    q: "La Pubblica Amministrazione può fare il noleggio?",
    a: "No, il noleggio operativo non è previsto per gli enti pubblici. Per Comuni ed enti proponiamo un progetto PAD con defibrillatori 4G monitorati a distanza.",
  },
  {
    q: "Teca, cartello e versioni con 4G sono incluse?",
    a: "Il canone si riferisce al defibrillatore semiautomatico. Teca, cartello e le versioni con 4G o completamente automatiche hanno una proposta dedicata: te la prepariamo in consulenza.",
  },
  {
    q: "Meglio comprare o noleggiare il defibrillatore?",
    a: "Dipende da budget e situazione fiscale della tua struttura. Il noleggio evita l'investimento iniziale e rende il costo prevedibile; l'acquisto ha senso se puoi accedere a incentivi come il Bando ISI INAIL. Li confrontiamo insieme in consulenza.",
  },
];

export default function NoleggioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Noleggio defibrillatore", url: URL_PATH },
        ]}
      />
      <Navbar variant="light" />

      <main>
        {/* Hero */}
        <section
          className="relative w-full overflow-hidden bg-nero-hero"
          style={{ minHeight: "640px", height: "95vh" }}
        >
          <Image
            src="/hero_aziende.png"
            alt="Defibrillatore a noleggio in azienda"
            fill
            priority
            sizes="100vw"
            className="object-cover z-0"
          />
          <div
            aria-hidden
            className="absolute inset-0 z-[1] pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0.15) 75%, transparent 100%)",
            }}
          />
          <div className="absolute bottom-0 left-0 right-0 z-[2]">
            <div className="max-w-5xl mx-auto px-6 lg:px-12 pb-24 md:pb-[120px] text-left">
              <p className="eyebrow text-white/80 mb-4" style={shadow}>
                Noleggio operativo
              </p>
              <h1
                className="font-barlow font-semibold text-[38px] md:text-[52px] text-white leading-[1.05] tracking-[-0.03em] mb-6 max-w-3xl"
                style={shadow}
              >
                Noleggio del defibrillatore a partire da {RENTAL_FROM} al mese.
              </h1>
              <p
                className="font-barlow text-[17px] text-white leading-[1.6] max-w-[680px] mb-10"
                style={shadow}
              >
                Per aziende con Partita IVA e società sportive. Canone fisso per 48 mesi, nessun
                investimento iniziale e la consulenza di Simona Buono per scegliere quello giusto.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <a
                  href="#cta-finale"
                  className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-3.5 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
                >
                  Richiedi la proposta
                </a>
                <a
                  href={whatsappUrl(WHATSAPP_RENTAL_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white font-barlow font-semibold text-[15px] px-6 py-3.5 rounded-sm border border-white/60 hover:bg-white hover:text-[#1D1D1F] hover:-translate-y-px transition-all duration-300"
                >
                  <WhatsAppIcon size={18} className="text-[#4CC27E]" />
                  Chiedi su WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Risposta breve + prezzo */}
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-10 md:gap-16 items-start">
            <div>
              <p className="eyebrow text-[#6B0020] mb-4">In breve</p>
              <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6">
                Quanto costa noleggiare un defibrillatore?
              </h2>
              <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7]">
                Il noleggio operativo parte da <strong className="text-[#1D1D1F]">{RENTAL_FROM} al mese + IVA</strong>{" "}
                per un defibrillatore semiautomatico fino a 360 joule, con contratto di 48 mesi e
                canone fatturato ogni trimestre. È riservato ad aziende con Partita IVA e società
                sportive (ASD e SSD); la Pubblica Amministrazione ha una soluzione dedicata.
              </p>
            </div>
            <div className="bg-bianco-sezione border border-[#E5E5E5] rounded-sm p-8">
              <p className="font-barlow text-[15px] text-[#6E6E73] mb-1">a partire da</p>
              <p className="font-barlow font-bold text-[56px] text-[#6B0020] leading-none tracking-[-0.03em]">
                {RENTAL_FROM}
              </p>
              <p className="font-barlow text-[15px] text-[#6E6E73] mt-2 mb-6">al mese + IVA</p>
              <ul className="flex flex-col gap-3">
                {included.map((item) => (
                  <li key={item} className="flex gap-3 font-barlow text-[15px] text-[#1D1D1F] leading-snug">
                    <Check size={18} strokeWidth={2} className="flex-shrink-0 text-[#6B0020] mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="font-barlow text-[13px] text-[#6E6E73] leading-relaxed mt-6">
                Contratto di 48 mesi, canone fatturato ogni trimestre. Spesa amministrativa di 50 € +
                IVA a inizio contratto. Pratica soggetta all&apos;approvazione della società di
                locazione.
              </p>
            </div>
          </div>
        </section>

        {/* Vantaggi */}
        <section className="bg-bianco-sezione py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-6">
            <p className="eyebrow text-[#6B0020] mb-4">Perché il noleggio</p>
            <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-10 max-w-3xl">
              In regola subito, senza investire tutto in una volta.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {vantaggi.map((v) => (
                <div key={v.title} className="bg-white border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
                  <h3 className="font-barlow font-semibold text-[20px] text-[#1D1D1F] mb-3 leading-tight">{v.title}</h3>
                  <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Come funziona */}
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-6">
            <p className="eyebrow text-[#6B0020] mb-4">Come funziona</p>
            <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-10 max-w-3xl">
              Dalla prima telefonata al defibrillatore installato.
            </h2>
            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {passi.map((p, i) => (
                <li key={p.title} className="border-t-2 border-[#6B0020] pt-5">
                  <span className="font-barlow-condensed text-[13px] tracking-[1px] uppercase text-[#6B0020]">
                    Passo {i + 1}
                  </span>
                  <h3 className="font-barlow font-semibold text-[20px] text-[#1D1D1F] leading-tight mt-2 mb-2">{p.title}</h3>
                  <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed">{p.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Per chi */}
        <section className="bg-bianco-sezione py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-6">
            <p className="eyebrow text-[#6B0020] mb-4">Per chi è</p>
            <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-8 max-w-3xl">
              Aziende e società sportive.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link href="/societa-sportive" className="card-premium bg-white border border-[#E5E5E5] p-8 block" style={{ borderRadius: "2px" }}>
                <h3 className="font-barlow font-semibold text-[20px] text-[#1D1D1F] mb-2">Società sportive e palestre</h3>
                <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed mb-4">
                  ASD, SSD e palestre hanno l&apos;obbligo del defibrillatore. Con il noleggio ti metti in regola subito.
                </p>
                <span className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6B0020]">Clicca qui &rarr;</span>
              </Link>
              <Link href="/aziende" className="card-premium bg-white border border-[#E5E5E5] p-8 block" style={{ borderRadius: "2px" }}>
                <h3 className="font-barlow font-semibold text-[20px] text-[#1D1D1F] mb-2">Aziende</h3>
                <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed mb-4">
                  Proteggi dipendenti e clienti con un costo fisso, senza immobilizzare capitale.
                </p>
                <span className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6B0020]">Clicca qui &rarr;</span>
              </Link>
              <Link href="/pubblica-amministrazione" className="card-premium bg-white border border-[#E5E5E5] p-8 block" style={{ borderRadius: "2px" }}>
                <h3 className="font-barlow font-semibold text-[20px] text-[#1D1D1F] mb-2">Comuni ed enti pubblici</h3>
                <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed mb-4">
                  Il noleggio non è previsto: ti proponiamo un progetto PAD con defibrillatori 4G monitorati a distanza.
                </p>
                <span className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6B0020]">Clicca qui &rarr;</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Domande */}
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-3xl mx-auto px-6">
            <p className="eyebrow text-[#6B0020] mb-4">Domande frequenti</p>
            <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-10">
              Il noleggio del defibrillatore, in pratica.
            </h2>
            <div className="flex flex-col divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
              {domande.map((d) => (
                <div key={d.q} className="py-6">
                  <h3 className="font-barlow font-semibold text-[19px] text-[#1D1D1F] leading-tight mb-2">{d.q}</h3>
                  <p className="font-barlow text-[16px] text-[#6E6E73] leading-[1.7]">{d.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA finale */}
        <section id="cta-finale" className="bg-[#6B0020] py-20 md:py-[120px] scroll-mt-8 border-t border-white/10">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <p className="eyebrow text-white/70 mb-4">Senza impegno</p>
            <h2 className="font-barlow font-semibold text-[32px] md:text-[46px] text-white leading-[1.1] tracking-[-0.03em] mb-6">
              Richiedi la proposta di noleggio.
            </h2>
            <p className="font-barlow text-[17px] text-white/80 leading-[1.6] mb-10">
              Simona ti ricontatta, verifica cosa serve alla tua struttura e ti manda la proposta per iscritto.
            </p>
            <ContactForm formSource="noleggio" messagePlaceholder="Tipo di struttura, numero di persone, città" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
