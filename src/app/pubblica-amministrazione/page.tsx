import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";


const SITE = SITE_URL;
const URL_PATH = `${SITE}/pubblica-amministrazione`;

export const metadata: Metadata = {
  title:
    "Defibrillatori per Comuni: progetto PAD e reti 4G monitorate",
  description:
    "Cardioprotezione per Comuni ed Enti Pubblici. Reti di defibrillatori monitorati 4G conformi a Legge 116/2021 e DPCM 2024. Progetto PAD chiavi in mano.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Progetto PAD per la Pubblica Amministrazione",
    description:
      "Reti di defibrillatori monitorati 4G per Comuni ed Enti Pubblici. Conformità Legge 116/2021 e DPCM 2024.",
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

const criteri = [
  "Luoghi di aggregazione cittadina e ad alto afflusso turistico",
  "Stabilimenti balneari, prossimità delle farmacie",
  "Oratori, chiese, centri di aggregazione",
  "Equidistanza temporale dai potenziali luoghi di utilizzo",
  "Tenendo conto della distanza dagli stazionamenti dei mezzi di emergenza",
];

const obblighi = [
  "Presenza di apposita segnaletica conforme",
  "Verifica settimanale dello stato di funzionamento",
  "Istituzione di un registro di controllo periodico",
  "Nomina di un responsabile DAE",
  "Tracciabilità di batterie, elettrodi e autotest",
];

const sistema = [
  "Esegue autotest quotidiani sul dispositivo",
  "Monitora scadenza e stato delle batterie",
  "Monitora scadenza e stato degli elettrodi",
  "Invia alert in caso di malfunzionamento, manomissione o furto",
  "Geolocalizza ogni DAE in tempo reale",
  "Gestisce report giornalieri visibili in un'unica dashboard",
];

const totem = [
  "Installazione autorizzabile in qualsiasi area pubblica",
  "Integrazione armonica nel tessuto urbano",
  "Visibilità segnaletica conforme",
  "Protezione meccanica del dispositivo",
];

const percorso = [
  {
    title: "Analisi del territorio",
    desc: "Mappatura punti strategici, calcolo numero DAE necessari.",
  },
  {
    title: "Distribuzione e installazione",
    desc: "Totem certificati con cartellonistica conforme normativa europea.",
  },
  {
    title: "Formazione della popolazione",
    desc: "Eventi gratuiti aperti alla cittadinanza tramite IRComunità e TiFormo.",
  },
  {
    title: "Registrazione DAE",
    desc: "Iscrizione al Registro Regionale e identificazione persone formate.",
  },
  {
    title: "Coinvolgimento associazioni",
    desc: "Primo soccorso locale integrato nella rete.",
  },
];

const specifiche = [
  "Energia di scarica: fino a 360 Joule (efficacia anche su toraci difficili)",
  "Consumabili (batteria + piastra unica adulto/pediatrico): durata minima 5 anni",
  "Garanzia: 8 anni",
  "Connettività: SIM 4G integrata",
  "Conformità: MDR (Medical Devices Regulation) UE 2017/745",
];

export default function PubblicaAmministrazionePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Pubblica Amministrazione", url: URL_PATH },
        ]}
      />
      <Navbar variant="dark" logo="negative" />

      <main>
      {/* Hero */}
      <section
        className="relative w-full overflow-hidden bg-nero-hero"
        style={{ height: "95vh", minHeight: "640px" }}
      >
        <Image
          src="/hero_pubblica_amministrazione.png"
          alt="Pubblica Amministrazione — Progetto PAD"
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
              Cardioprotezione per Comuni ed Enti Pubblici.
            </h1>
            <p
              className="font-barlow text-[17px] text-white leading-[1.6] max-w-[680px] mb-10"
              style={shadow}
            >
              Il Progetto PAD trasforma il tuo territorio in una rete strutturata di
              prevenzione della morte cardiaca improvvisa. Conforme alla Legge 116/2021 e al
              DPCM 2024.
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

      {/* Sezione 1 — Cos'è il Progetto PAD */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Cos&apos;è il Progetto PAD</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            Pubblico Accesso al Defibrillatore.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-8">
            Il Pubblico Accesso al Defibrillatore (PAD) è un programma di prevenzione della
            morte cardiaca improvvisa basato su due pilastri integrati: la diffusione capillare
            di defibrillatori semiautomatici esterni (DAE) in luoghi pubblici e privati ad alta
            affluenza, e la formazione della popolazione alle manovre di rianimazione di base.
          </p>
          <blockquote
            className="border-l-4 border-[#6B0020] pl-6 italic font-barlow text-[18px] md:text-[20px] text-[#1D1D1F] leading-[1.6] max-w-[680px]"
          >
            Non è un&apos;installazione. È un&apos;infrastruttura urbana salvavita.
          </blockquote>
        </div>
      </section>

      {/* Sezione 2 — La logica di rete */}
      <section className="bg-bianco-sezione py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">La logica di rete</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            I defibrillatori non vanno collocati a caso.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-6">
            Devono costituire una rete di dispositivi capace di garantire la defibrillazione
            entro 4-5 minuti dall&apos;arresto cardiaco, prima dell&apos;arrivo dei mezzi di
            soccorso sanitari.
          </p>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-12">
            Il parametro normativo è chiaro:{" "}
            <strong className="text-[#1D1D1F]">2 DAE per km² nelle aree abitate</strong>{" "}
            (Decreto Attuativo D.L. 116/2021, comma C-3).
          </p>

          <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] mb-6">
            Criteri di posizionamento ottimale
          </h3>
          <ul className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7] list-disc pl-6 space-y-2 max-w-[760px]">
            {criteri.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sezione 3 — Obblighi del Comune */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Obblighi e rischi</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            Gli obblighi del Comune (e i rischi se non li rispetta).
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-8">
            La Legge 116/2021 e il DPCM 2024 impongono al soggetto responsabile:
          </p>
          <ul className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7] list-disc pl-6 space-y-2 mb-10 max-w-[760px]">
            {obblighi.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <blockquote className="border-l-4 border-[#6B0020] pl-6 italic font-barlow text-[18px] md:text-[20px] text-[#1D1D1F] leading-[1.6] max-w-[680px]">
            Se il dispositivo non è conforme o non è monitorato, la responsabilità ricade
            direttamente sull&apos;Ente. Civile e penale.
          </blockquote>
        </div>
      </section>

      {/* Sezione 4 — La nostra soluzione */}
      <section className="bg-[#6B0020] py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-white/80 mb-4">La nostra soluzione</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-white leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            Rete monitorata 4G.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-white/90 leading-[1.7] max-w-[760px] mb-12">
            I DAE che installiamo nei nostri Progetti PAD sono dotati di connettività SIM 4G
            integrata. Questo cambia tutto.
          </p>

          <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-white mb-6">
            Cosa fa il sistema, automaticamente
          </h3>
          <ul className="font-barlow text-[16px] md:text-[17px] text-white/85 leading-[1.7] list-disc pl-6 space-y-2 mb-10 max-w-[760px]">
            {sistema.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <blockquote className="border-l-4 border-white pl-6 italic font-barlow text-[18px] md:text-[20px] text-white leading-[1.6] max-w-[680px]">
            Risultato: registro settimanale e nomina del responsabile non sono più necessari.
            La gestione è automatica. La responsabilità del Comune è coperta.
          </blockquote>
        </div>
      </section>

      {/* Sezione 5 — Totem certificati */}
      <section className="bg-bianco-sezione py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Arredo urbano</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            Totem certificati per arredo urbano.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-10">
            I nostri totem hanno l&apos;autorizzazione per l&apos;inserimento come arredo
            urbano: questo permette installazioni conformi nei contesti pubblici senza vincoli
            paesaggistici o urbanistici.
          </p>
          <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] mb-6">
            Vantaggi
          </h3>
          <ul className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7] list-disc pl-6 space-y-2 mb-10 max-w-[760px]">
            {totem.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <blockquote className="border-l-4 border-[#6B0020] pl-6 italic font-barlow text-[18px] md:text-[20px] text-[#1D1D1F] leading-[1.6] max-w-[680px]">
            Non installiamo dispositivi. Realizziamo infrastrutture urbane salvavita.
          </blockquote>
        </div>
      </section>

      {/* Sezione 6 — Percorso */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Il percorso</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-12 max-w-3xl">
            Come si realizza un Progetto PAD.
          </h2>

          <ol className="relative flex flex-col gap-8 md:gap-10 mb-10">
            <div
              aria-hidden
              className="absolute left-[19px] md:left-[23px] top-2 bottom-2 w-[2px] bg-[#6B0020]/20"
            />
            {percorso.map((step, i) => (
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

          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px]">
            <strong className="text-[#1D1D1F]">Tempistiche standard:</strong> dall&apos;analisi
            alla rete operativa in 3-6 mesi a seconda dell&apos;estensione territoriale.
          </p>
        </div>
      </section>

      {/* Sezione 7 — Specifiche tecniche */}
      <section className="bg-bianco-sezione py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Specifiche tecniche</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-12 max-w-3xl">
            I DAE forniti.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white border border-[#E5E5E5] rounded-sm p-8" style={{ borderRadius: "2px" }}>
              <p className="font-barlow font-bold text-[56px] md:text-[64px] text-[#6B0020] leading-none mb-2">
                360
              </p>
              <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73]">
                Joule di scarica
              </p>
            </div>
            <div className="bg-white border border-[#E5E5E5] rounded-sm p-8" style={{ borderRadius: "2px" }}>
              <p className="font-barlow font-bold text-[56px] md:text-[64px] text-[#6B0020] leading-none mb-2">
                8
              </p>
              <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73]">
                Anni di garanzia
              </p>
            </div>
            <div className="bg-white border border-[#E5E5E5] rounded-sm p-8" style={{ borderRadius: "2px" }}>
              <p className="font-barlow font-bold text-[56px] md:text-[64px] text-[#6B0020] leading-none mb-2">
                4G
              </p>
              <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73]">
                Connettività integrata
              </p>
            </div>
          </div>

          <ul className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7] list-disc pl-6 space-y-2 mb-10 max-w-[760px]">
            {specifiche.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <blockquote className="border-l-4 border-[#6B0020] pl-6 italic font-barlow text-[18px] md:text-[20px] text-[#1D1D1F] leading-[1.6] max-w-[680px]">
            In emergenza non serve il minimo. Serve la massima efficacia.
          </blockquote>
        </div>
      </section>

      {/* CTA finale */}
      <section
        id="cta-finale"
        className="bg-[#6B0020] py-20 md:py-[120px] scroll-mt-8 border-t border-white/10"
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="eyebrow text-white/70 mb-4">Partiamo da qui</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[46px] text-white leading-[1.1] tracking-[-0.03em] mb-6">
            Vuoi rendere il tuo Comune cardioprotetto?
          </h2>
          <p className="font-barlow text-[17px] text-white/80 leading-[1.6] mb-10">
            Ogni Progetto PAD parte da un&apos;analisi del territorio. Senza impegno,
            ti diciamo quanti DAE servono, dove vanno posizionati e qual è il quadro normativo
            da rispettare.
          </p>
          <ContactForm formSource="pubblica-amministrazione" messagePlaceholder="Raccontaci il tuo Comune e il tuo territorio" />
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
}
