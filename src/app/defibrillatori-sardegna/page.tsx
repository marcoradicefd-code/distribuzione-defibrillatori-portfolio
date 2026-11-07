import { SITE_URL, PHONE_DISPLAY, PHONE_HREF, RENTAL_FROM, whatsappUrl } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const SITE = SITE_URL;
const URL_PATH = `${SITE}/defibrillatori-sardegna`;
const WHATSAPP_MESSAGE = "Ciao Simona, vorrei informazioni su un defibrillatore in Sardegna.";

export const metadata: Metadata = {
  title: "Defibrillatori a Cagliari e in Sardegna | Vendita e noleggio",
  description:
    "Defibrillatori a Cagliari e in tutta la Sardegna: consulenza di Simona Buono, vendita e noleggio, progetti PAD per i Comuni, corsi BLSD e assistenza sul posto.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Defibrillatori a Cagliari e in Sardegna",
    description:
      "Consulenza, vendita, noleggio, installazione e corsi BLSD. Sede a Cagliari, in Via Carloforte 60.",
    siteName: "Distribuzione Defibrillatori",
    images: [
      {
        url: `${SITE}/opengraph-image.jpg`,
        secureUrl: `${SITE}/opengraph-image.jpg`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Distribuzione Defibrillatori — Cagliari, Sardegna",
      },
    ],
  },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${URL_PATH}#service`,
  name: "Defibrillatori a Cagliari e in Sardegna",
  serviceType: "Consulenza, vendita, noleggio e installazione di defibrillatori (DAE)",
  description:
    "Consulenza, vendita, noleggio operativo, installazione e assistenza di defibrillatori a Cagliari e in Sardegna, con progetti PAD per i Comuni e corsi BLSD.",
  url: URL_PATH,
  provider: { "@id": `${SITE}/#organization` },
  areaServed: [
    { "@type": "City", name: "Cagliari" },
    { "@type": "AdministrativeArea", name: "Sardegna" },
  ],
};

const shadow = { textShadow: "0 2px 8px rgba(0,0,0,0.5)" };

const servizi = [
  {
    title: "Consulenza e sopralluogo",
    desc: "Simona viene di persona a vedere la struttura: dove posizionare il defibrillatore, quante persone formare, cosa prevede la legge nel tuo caso.",
  },
  {
    title: "Vendita e noleggio operativo",
    desc: `Acquisto oppure noleggio a partire da ${RENTAL_FROM} al mese + IVA per aziende e società sportive.`,
  },
  {
    title: "Progetti PAD per i Comuni sardi",
    desc: "Reti di defibrillatori con 4G monitorati a distanza, conformi alla Legge 116/2021, dall'analisi del territorio all'installazione.",
  },
  {
    title: "Corsi BLSD a Cagliari",
    desc: "Formazione accreditata IRComunità con TiFormo: BLSD, primo soccorso e retraining per chi userà il defibrillatore.",
  },
  {
    title: "Assistenza e manutenzione",
    desc: "Controllo delle scadenze di batteria ed elettrodi, sostituzioni e registrazione del defibrillatore al 118.",
  },
];

const settori = [
  { label: "Società sportive e palestre", href: "/societa-sportive" },
  { label: "Aziende", href: "/aziende" },
  { label: "Comuni ed enti pubblici", href: "/pubblica-amministrazione" },
  { label: "Condomini", href: "/condomini" },
  { label: "Navi, taxi e pullman", href: "/trasporti" },
];

const domande = [
  {
    q: "Dove comprare un defibrillatore a Cagliari?",
    a: "Distribuzione Defibrillatori ha sede a Cagliari, in Via Carloforte 60. Prima di proporti un modello Simona Buono verifica la tua struttura e gli obblighi di legge: puoi acquistarlo oppure noleggiarlo.",
  },
  {
    q: "Lavorate in tutta la Sardegna?",
    a: "Sì. Seguiamo aziende, società sportive, condomini e Comuni in tutta l'isola, dal sopralluogo all'installazione, fino alla formazione BLSD del personale.",
  },
  {
    q: "Dove si fanno i corsi BLSD a Cagliari?",
    a: "I corsi BLSD e di primo soccorso sono organizzati da TiFormo, centro di formazione accreditato IRComunità. Il calendario è nella pagina Formazione.",
  },
];

export default function SardegnaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Defibrillatori in Sardegna", url: URL_PATH },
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
            src="/chi-siamo-bg.jpg"
            alt="Simona Buono, Distribuzione Defibrillatori, Cagliari"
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
                Cagliari · Sardegna
              </p>
              <h1
                className="font-barlow font-semibold text-[38px] md:text-[52px] text-white leading-[1.05] tracking-[-0.03em] mb-6 max-w-3xl"
                style={shadow}
              >
                Defibrillatori a Cagliari e in tutta la Sardegna.
              </h1>
              <p
                className="font-barlow text-[17px] text-white leading-[1.6] max-w-[680px] mb-10"
                style={shadow}
              >
                Simona Buono è cagliaritana e da 16 anni porta la cardioprotezione in aziende,
                società sportive, condomini e Comuni. Consulenza di persona, installazione e corsi
                BLSD, senza intermediari.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <a
                  href="#cta-finale"
                  className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-3.5 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
                >
                  Prenota la consulenza
                </a>
                <a
                  href={whatsappUrl(WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white font-barlow font-semibold text-[15px] px-6 py-3.5 rounded-sm border border-white/60 hover:bg-white hover:text-[#1D1D1F] hover:-translate-y-px transition-all duration-300"
                >
                  <WhatsAppIcon size={18} className="text-[#4CC27E]" />
                  Scrivi a Simona su WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* In breve + contatti */}
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-10 md:gap-16 items-start">
            <div>
              <p className="eyebrow text-[#6B0020] mb-4">In breve</p>
              <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6">
                Un riferimento in Sardegna, non un magazzino online.
              </h2>
              <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7]">
                Distribuzione Defibrillatori ha sede a Cagliari e segue clienti in tutta l&apos;isola:
                tra gli altri il Comune di Masainas, con defibrillatori monitorati a distanza, e
                SOS Quartu Sant&apos;Elena. Quando qualcosa non va, c&apos;è una persona che conosci e
                che può venire di persona.
              </p>
            </div>
            <div className="bg-bianco-sezione border border-[#E5E5E5] rounded-sm p-8 flex flex-col gap-5">
              <div className="flex gap-3">
                <MapPin size={20} strokeWidth={1.75} className="text-[#6B0020] flex-shrink-0 mt-0.5" />
                <div className="font-barlow text-[16px] text-[#1D1D1F] leading-snug">
                  Via Carloforte, 60
                  <br />
                  09123 Cagliari (CA)
                  <br />
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Via+Carloforte+60+09123+Cagliari"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] text-[#6B0020] underline underline-offset-2"
                  >
                    Apri in Google Maps
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone size={20} strokeWidth={1.75} className="text-[#6B0020] flex-shrink-0 mt-0.5" />
                <a href={PHONE_HREF} className="font-barlow text-[16px] text-[#1D1D1F]">
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Servizi */}
        <section className="bg-bianco-sezione py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-6">
            <p className="eyebrow text-[#6B0020] mb-4">Cosa facciamo in Sardegna</p>
            <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-10 max-w-3xl">
              Dalla scelta del defibrillatore al corso per usarlo.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {servizi.map((s) => (
                <div key={s.title} className="bg-white border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
                  <h3 className="font-barlow font-semibold text-[20px] text-[#1D1D1F] mb-3 leading-tight">{s.title}</h3>
                  <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-3 mt-10">
              <Link href="/noleggio-defibrillatore" className="font-barlow font-semibold text-[16px] text-[#6B0020] underline underline-offset-4">
                Scopri il noleggio
              </Link>
              <Link href="/formazione" className="font-barlow font-semibold text-[16px] text-[#6B0020] underline underline-offset-4">
                Calendario dei corsi BLSD
              </Link>
            </div>
          </div>
        </section>

        {/* Settori */}
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-6">
            <p className="eyebrow text-[#6B0020] mb-4">Che struttura hai?</p>
            <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-8 max-w-3xl">
              Scopri cosa prevede la legge per te.
            </h2>
            <ul className="flex flex-col border-t border-[#E5E5E5] max-w-3xl">
              {settori.map((s) => (
                <li key={s.href} className="border-b border-[#E5E5E5]">
                  <Link
                    href={s.href}
                    className="group flex items-center justify-between gap-4 py-4 font-barlow font-semibold text-[18px] text-[#1D1D1F] hover:text-[#6B0020] transition-colors duration-200"
                  >
                    {s.label}
                    <ArrowRight size={18} strokeWidth={1.75} className="flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Domande */}
        <section className="bg-bianco-sezione py-16 md:py-24">
          <div className="max-w-3xl mx-auto px-6">
            <p className="eyebrow text-[#6B0020] mb-4">Domande frequenti</p>
            <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-10">
              Defibrillatori in Sardegna, le domande più comuni.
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
              Parla con Simona.
            </h2>
            <p className="font-barlow text-[17px] text-white/80 leading-[1.6] mb-10">
              Raccontaci dove sei e che struttura hai: ti ricontattiamo per fissare la consulenza.
            </p>
            <ContactForm formSource="sardegna" messagePlaceholder="Comune, tipo di struttura, numero di persone" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
