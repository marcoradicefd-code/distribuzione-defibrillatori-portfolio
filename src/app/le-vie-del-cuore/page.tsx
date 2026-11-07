import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";


const SITE = SITE_URL;
const URL_PATH = `${SITE}/le-vie-del-cuore`;

export const metadata: Metadata = {
  title:
    "Le Vie del Cuore: aziende sponsor e Comuni cardioprotetti",
  description:
    "Le Vie del Cuore: aziende sponsor finanziano i defibrillatori sul territorio attraverso spazi pubblicitari su totem certificati. Reti di cardioprotezione a costo zero per il Comune.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Le Vie del Cuore | Aziende che salvano vite",
    description:
      "Aziende che salvano vite. Comuni che cardioproteggono il territorio.",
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

const visibilita = [
  "Posizionamento del logo aziendale su totem certificati in luoghi ad alta affluenza",
  "Esposizione 24/7 in aree urbane, turistiche, di transito",
  "Branding associato a un valore positivo concreto: salvare vite umane",
];

const reputazione = [
  "Storytelling autentico per comunicazione interna ed esterna",
  "Differenziazione rispetto alla concorrenza",
  "Posizionamento ESG e responsabilità sociale d'impresa",
];

const responsabilita = [
  "Impatto misurabile: numero DAE installati, persone formate, vite potenzialmente salvate",
  "Inserimento nel bilancio di sostenibilità aziendale",
  "Coinvolgimento dei dipendenti in iniziative di formazione locale",
];

const totem = [
  {
    title: "Salvavita",
    desc: "Protezione del DAE, segnaletica conforme, accessibilità 24/7.",
  },
  {
    title: "Comunicazione",
    desc: "Spazi pubblicitari personalizzabili per gli sponsor, integrati nel design.",
  },
];

const fasi = [
  {
    title: "Mappatura territorio",
    desc: "Analisi delle aree del Comune dove servono i DAE secondo logica di rete.",
  },
  {
    title: "Matching sponsor",
    desc: "Coinvolgimento di aziende interessate a sponsorizzare le installazioni.",
  },
  {
    title: "Progettazione totem",
    desc: "Design grafico personalizzato sponsor + segnaletica DAE conforme.",
  },
  {
    title: "Installazione e formazione",
    desc: "Posa dei totem, eventi formativi per la cittadinanza.",
  },
  {
    title: "Gestione e monitoraggio",
    desc: "Manutenzione, alert, aggiornamento contenuti pubblicitari nel tempo.",
  },
];

export default function LeVieDelCuorePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Le Vie del Cuore", url: URL_PATH },
        ]}
      />
      <Navbar variant="dark" />

      <main>
      {/* Hero */}
      <section
        className="relative w-full overflow-hidden bg-nero-hero"
        style={{ height: "95vh", minHeight: "640px" }}
      >
        <Image
          src="/hero_leviedelcuore.png?v=2"
          alt="Le Vie del Cuore — aziende sponsor e Comuni"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[77%_center] md:object-[68%_center] xl:object-center z-0"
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
              Aziende che salvano vite. Comuni che cardioproteggono il territorio.
            </h1>
            <p
              className="font-barlow text-[17px] text-white leading-[1.6] max-w-[680px] mb-10"
              style={shadow}
            >
              Un progetto innovativo che unisce visibilità aziendale e responsabilità sociale:
              le aziende finanziano i defibrillatori sul territorio attraverso spazi
              pubblicitari sui totem certificati.
            </p>
            <a
              href="/contatti?subject=sponsor"
              className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-10 py-3.5 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
              style={{ borderRadius: "2px" }}
            >
              Diventa sponsor
            </a>
          </div>
        </div>
      </section>

      {/* Sezione 1 — Concept */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Il concept</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            Un programma di cardioprotezione territoriale finanziato da aziende sponsor.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-8">
            <em>&quot;Le Vie del Cuore&quot;</em> è un programma di cardioprotezione
            territoriale finanziato da aziende sponsor.
          </p>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-10">
            Le aziende ottengono spazi pubblicitari su totem certificati installati in aree
            pubbliche ad alta visibilità. I Comuni ottengono una rete di defibrillatori e
            formazione per la cittadinanza, senza alcun costo a carico dell&apos;amministrazione.
          </p>
          <blockquote className="border-l-4 border-[#6B0020] pl-6 italic font-barlow text-[18px] md:text-[20px] text-[#1D1D1F] leading-[1.6] max-w-[680px]">
            Un&apos;azienda che investe in cardioprotezione non fa marketing. Fa la differenza.
          </blockquote>
        </div>
      </section>

      {/* Sezione 2 — Vantaggi azienda */}
      <section className="bg-[#6B0020] py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-white/80 mb-4">Per l&apos;azienda sponsor</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-white leading-[1.15] tracking-[-0.02em] mb-12 max-w-3xl">
            I vantaggi per l&apos;azienda sponsor.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 border border-white/15 p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-white mb-5 leading-tight">
                Visibilità
              </h3>
              <ul className="font-barlow text-[15px] md:text-[16px] text-white/85 leading-[1.7] list-disc pl-5 space-y-2">
                {visibilita.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </div>
            <div className="bg-white/10 border border-white/15 p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-white mb-5 leading-tight">
                Reputazione
              </h3>
              <ul className="font-barlow text-[15px] md:text-[16px] text-white/85 leading-[1.7] list-disc pl-5 space-y-2">
                {reputazione.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
            <div className="bg-white/10 border border-white/15 p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-white mb-5 leading-tight">
                Responsabilità sociale concreta
              </h3>
              <ul className="font-barlow text-[15px] md:text-[16px] text-white/85 leading-[1.7] list-disc pl-5 space-y-2">
                {responsabilita.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Sezione 3 — Vantaggi Comune */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Per il Comune</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-12 max-w-3xl">
            I vantaggi per il Comune.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-bianco-sezione border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] mb-3 leading-tight">
                Zero costi
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-[1.7]">
                Il Comune non sostiene alcuna spesa per dispositivi, totem, installazione,
                manutenzione, formazione. Tutto è coperto dagli sponsor aziendali.
              </p>
            </div>
            <div className="bg-bianco-sezione border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] mb-3 leading-tight">
                Rete DAE conforme
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-[1.7]">
                La rete di defibrillatori è progettata secondo il parametro normativo (2
                DAE/km² in aree abitate) e dotata di SIM 4G integrata: monitoraggio remoto,
                alert automatici, conformità Legge 116/2021 e DPCM 2024.
              </p>
            </div>
            <div className="bg-bianco-sezione border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] mb-3 leading-tight">
                Formazione della cittadinanza
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-[1.7]">
                Il progetto include eventi formativi gratuiti aperti alla popolazione,
                organizzati tramite IRComunità e TiFormo, con rilascio di attestati BLSD.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sezione 4 — Totem */}
      <section className="bg-bianco-sezione py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">I totem</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            Arredo urbano + comunicazione.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-10">
            I totem di <em>&quot;Le Vie del Cuore&quot;</em> sono progettati per coniugare due
            funzioni:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {totem.map((t) => (
              <div
                key={t.title}
                className="bg-white border border-[#E5E5E5] p-8"
                style={{ borderRadius: "2px" }}
              >
                <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] mb-3 leading-tight">
                  {t.title}
                </h3>
                <p className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7]">
                  {t.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px]">
            L&apos;autorizzazione all&apos;inserimento come arredo urbano consente
            l&apos;installazione in qualsiasi area pubblica, senza vincoli paesaggistici
            aggiuntivi.
          </p>
        </div>
      </section>

      {/* Sezione 5 — Come funziona */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Come funziona</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-12 max-w-3xl">
            Le 5 fasi del progetto.
          </h2>

          <ol className="relative flex flex-col gap-8 md:gap-10">
            <div
              aria-hidden
              className="absolute left-[19px] md:left-[23px] top-2 bottom-2 w-[2px] bg-[#6B0020]/20"
            />
            {fasi.map((step, i) => (
              <li key={step.title} className="relative flex items-start gap-6 md:gap-8">
                <div className="relative z-[1] flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border-2 border-[#6B0020] flex items-center justify-center">
                  <span className="font-barlow font-bold text-[16px] md:text-[18px] text-[#6B0020]">
                    {i + 1}
                  </span>
                </div>
                <div className="pt-1 md:pt-2 flex-1">
                  <h3 className="font-barlow font-semibold text-[20px] md:text-[22px] text-[#1D1D1F] mb-2 leading-tight">
                    {step.title}
                  </h3>
                  <p className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.6] max-w-[620px]">
                    {step.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA finale — dual */}
      <section
        id="cta-finale"
        className="bg-[#6B0020] py-20 md:py-[120px] scroll-mt-8 border-t border-white/10"
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
            <div className="bg-white/10 border border-white/15 p-10 md:p-12" style={{ borderRadius: "2px" }}>
              <p className="eyebrow text-white/70 mb-4">Aziende</p>
              <h2 className="font-barlow font-semibold text-[26px] md:text-[32px] text-white leading-[1.15] tracking-[-0.02em] mb-5">
                Sei un&apos;azienda interessata a diventare sponsor?
              </h2>
              <p className="font-barlow text-[16px] md:text-[17px] text-white/85 leading-[1.6] mb-8">
                Ti spieghiamo come funziona il programma, quali sono i territori disponibili,
                qual è l&apos;impatto previsto e come integrare &quot;Le Vie del Cuore&quot;
                nella tua strategia di comunicazione e CSR.
              </p>
              <a
                href="/contatti?subject=sponsor"
                className="inline-block bg-white text-[#6B0020] font-barlow font-semibold text-[15px] px-8 py-3 rounded-sm border-2 border-white hover:bg-transparent hover:text-white hover:-translate-y-px transition-all duration-300"
                style={{ borderRadius: "2px" }}
              >
                Diventa sponsor
              </a>
            </div>
            <div className="bg-white/10 border border-white/15 p-10 md:p-12" style={{ borderRadius: "2px" }}>
              <p className="eyebrow text-white/70 mb-4">Comuni</p>
              <h2 className="font-barlow font-semibold text-[26px] md:text-[32px] text-white leading-[1.15] tracking-[-0.02em] mb-5">
                Sei un Comune interessato al progetto?
              </h2>
              <p className="font-barlow text-[16px] md:text-[17px] text-white/85 leading-[1.6] mb-8">
                Ti aiutiamo a costruire la rete di sponsor sul tuo territorio. Senza costi a
                carico dell&apos;amministrazione.
              </p>
              <a
                href="/contatti?subject=pad"
                className="inline-block bg-white text-[#6B0020] font-barlow font-semibold text-[15px] px-8 py-3 rounded-sm border-2 border-white hover:bg-transparent hover:text-white hover:-translate-y-px transition-all duration-300"
                style={{ borderRadius: "2px" }}
              >
                Richiedi un Progetto PAD
              </a>
            </div>
          </div>

          <div className="mt-16 max-w-3xl mx-auto text-center">
            <p className="eyebrow text-white/60 mb-4">Oppure scrivici direttamente</p>
            <ContactForm formSource="le-vie-del-cuore" messagePlaceholder="Ruolo (azienda o Comune), settore, territorio di interesse" />
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
}
