import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";


const SITE = SITE_URL;
const URL_PATH = `${SITE}/condomini`;

export const metadata: Metadata = {
  title:
    "Defibrillatore in condominio | Distribuzione Defibrillatori",
  description:
    "Un DAE in condominio è una scelta di civiltà. Costi sostenibili, formazione gratuita per i residenti, totem certificati per esterni e interni.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Condomini | Defibrillatore in condominio",
    description:
      "Una scelta di civiltà per residenti, anziani e famiglie.",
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

const perChi = [
  "Condomini con residenti anziani — l'80% degli arresti cardiaci colpisce persone over 60",
  "Condomini con famiglie e bambini — anche i più piccoli possono essere vittime di episodi cardiologici",
  "Edifici con palestra, piscina o area fitness condominiale — luoghi a rischio elevato",
  "Stabili in zone periferiche — dove i tempi di intervento del 118 sono più lunghi",
  "Condomini di grandi dimensioni — più residenti, più probabilità statistica",
];

const costi = [
  "Spesa una tantum tra 20 e 80 € a unità immobiliare",
  "Spesa annuale di manutenzione: tra 5 e 15 € a unità",
  "Possibilità di delibera in assemblea ordinaria",
];

export default function CondominiPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Condomini", url: URL_PATH },
        ]}
      />
      <Navbar variant="light" />

      <main>
      {/* Hero */}
      <section
        className="relative w-full overflow-hidden bg-nero-hero"
        style={{ height: "95vh", minHeight: "640px" }}
      >
        <Image
          src="/hero_condomini.png"
          alt="Condomini — defibrillatore per residenti, anziani e famiglie"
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
              "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.1) 70%, transparent 100%)",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 z-[2]">
          <div className="max-w-5xl mx-auto px-6 lg:px-12 pb-24 md:pb-[120px] text-left">
            <h1
              className="font-barlow font-semibold text-[40px] md:text-[52px] text-white leading-[1.05] tracking-[-0.03em] mb-6 max-w-3xl"
              style={shadow}
            >
              Un defibrillatore in condominio. Vite salvate, valore aggiunto.
            </h1>
            <p
              className="font-barlow text-[17px] text-white leading-[1.6] max-w-[680px] mb-10"
              style={shadow}
            >
              Non è un obbligo di legge. È una scelta di civiltà. Soprattutto se hai residenti
              anziani o famiglie con bambini.
            </p>
            <a
              href="#cta-finale"
              className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-10 py-3.5 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
              style={{ borderRadius: "2px" }}
            >
              Richiedi consulenza
            </a>
          </div>
        </div>
      </section>

      {/* Sezione 1 — Perché un DAE */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Perché un DAE in condominio</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-8 max-w-3xl">
            La differenza tra la vita e la morte di un vicino di casa.
          </h2>
          <div className="space-y-5 max-w-[760px]">
            <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7]">
              L&apos;arresto cardiaco improvviso colpisce una persona ogni 8 minuti in Italia.
              Nella maggior parte dei casi, accade in casa o nelle vicinanze.
            </p>
            <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7]">
              L&apos;ambulanza in città arriva mediamente in 12-18 minuti. La sopravvivenza,
              senza defibrillazione, cala del 10% ogni minuto: dopo 10 minuti
              dall&apos;arresto, le possibilità di salvarsi sono praticamente nulle.
            </p>
            <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7]">
              Un DAE accessibile nell&apos;androne o nel cortile può fare la differenza tra la
              vita e la morte di un vicino di casa, di un parente, di un bambino.
            </p>
          </div>
        </div>
      </section>

      {/* Sezione 2 — Per chi serve */}
      <section className="bg-bianco-sezione py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Target</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-8 max-w-3xl">
            Per chi serve davvero.
          </h2>
          <ul className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7] list-disc pl-6 space-y-3 max-w-[760px]">
            {perChi.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sezione 3 — Costi sostenibili */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Costi</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-8 max-w-3xl">
            Costi sostenibili, ripartiti tra i condòmini.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-8">
            Il costo di un DAE professionale, installato in totem certificato e completo di
            formazione, viene ripartito tra le unità immobiliari come una qualsiasi spesa
            straordinaria. Su un condominio medio:
          </p>
          <ul className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7] list-disc pl-6 space-y-2 mb-10 max-w-[760px]">
            {costi.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <blockquote className="border-l-4 border-[#6B0020] pl-6 italic font-barlow text-[18px] md:text-[20px] text-[#1D1D1F] leading-[1.6] max-w-[680px]">
            Meno del costo annuale dell&apos;illuminazione delle scale. Per uno strumento che
            salva la vita.
          </blockquote>
        </div>
      </section>

      {/* Sezione 4 — Cosa offriamo */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">L&apos;offerta</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-12 max-w-3xl">
            Cosa offriamo al tuo condominio.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-white border border-[#6B0020] p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[20px] md:text-[22px] text-[#1D1D1F] mb-3 leading-tight">
                DAE 4G monitorato a distanza
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-relaxed">
                Nessun residente o amministratore deve preoccuparsi di controllare scadenze o
                batterie. Il sistema lo fa da solo e ci avvisa in caso di anomalia.
              </p>
            </div>
            <div className="bg-white border border-[#6B0020] p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[20px] md:text-[22px] text-[#1D1D1F] mb-3 leading-tight">
                Totem da esterno o interno
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-relaxed">
                Installabili nell&apos;androne, nel cortile, nell&apos;area condominiale
                comune. Visibili, accessibili 24/7, protetti dalle intemperie.
              </p>
            </div>
            <div className="bg-white border border-[#6B0020] p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[20px] md:text-[22px] text-[#1D1D1F] mb-3 leading-tight">
                Formazione gratuita per i residenti
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-relaxed">
                Organizziamo un evento di formazione condominiale aperto a tutti i residenti:
                2-3 ore per imparare le manovre di rianimazione di base e l&apos;uso del DAE.
                Tramite TiFormo e IRComunità.
              </p>
            </div>
            <div className="bg-white border border-[#6B0020] p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[20px] md:text-[22px] text-[#1D1D1F] mb-3 leading-tight">
                Documentazione per l&apos;amministratore
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-relaxed">
                Forniamo tutta la modulistica per la delibera assembleare, il regolamento di
                utilizzo, la cartellonistica conforme.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sezione 5 — Valore immobile */}
      <section className="bg-bianco-sezione py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Valore immobiliare</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            Anche un valore per l&apos;immobile.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px]">
            Un condominio cardioprotetto è un edificio dove le famiglie scelgono di vivere e
            dove il valore di mercato delle unità immobiliari aumenta. Sicurezza percepita,
            attenzione alla comunità, modernità tecnologica: sono tutti elementi che entrano
            nel valore dell&apos;immobile.
          </p>
        </div>
      </section>

      {/* CTA finale */}
      <section
        id="cta-finale"
        className="bg-[#6B0020] py-20 md:py-[120px] scroll-mt-8 border-t border-white/10"
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="eyebrow text-white/70 mb-4">Senza impegno</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[46px] text-white leading-[1.1] tracking-[-0.03em] mb-6">
            Sei un amministratore di condominio o un residente attivo?
          </h2>
          <p className="font-barlow text-[17px] text-white/80 leading-[1.6] mb-10">
            Ti aiutiamo a portare la proposta in assemblea. Forniamo preventivo,
            documentazione tecnica, modulistica per la delibera. Senza impegno.
          </p>
          <ContactForm formSource="condomini" messagePlaceholder="Numero unità immobiliari, indirizzo, ruolo" />
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
}
