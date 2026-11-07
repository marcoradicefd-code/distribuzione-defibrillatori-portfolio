import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";


const SITE = SITE_URL;
const URL_PATH = `${SITE}/aziende`;

export const metadata: Metadata = {
  title:
    "Defibrillatore in azienda: obblighi, INAIL OT23 e Bando ISI",
  description:
    "Defibrillatori, formazione BLSD e conformità D.Lgs 81/2008 per aziende. Sconto INAIL OT23 fino al 28% e finanziamento Bando ISI fino al 65%.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Cardioprotezione aziendale | Distribuzione Defibrillatori",
    description:
      "Obblighi del datore di lavoro, INAIL OT23 e Bando ISI. Conformità completa.",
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

const obblighi = [
  "Tutela della salute dei lavoratori",
  "Gestione delle emergenze sul luogo di lavoro",
  "Prevenzione dei rischi specifici dell'ambiente lavorativo",
  "Formazione del personale al primo soccorso",
];

const rischi = [
  {
    title: "Responsabilità civile",
    desc: "Risarcimento danni alla famiglia del lavoratore.",
  },
  {
    title: "Responsabilità penale",
    desc: "Omicidio colposo o lesioni colpose.",
  },
  {
    title: "Sanzioni amministrative",
    desc: "INAIL e organi di vigilanza.",
  },
  {
    title: "Danno reputazionale",
    desc: "Verso dipendenti, clienti, stakeholder.",
  },
];

const approccio = [
  {
    title: "Conformità normativa",
    desc: "Analisi DVR e adeguamento ai requisiti di legge.",
  },
  {
    title: "Aggiornamento continuo",
    desc: "Rivediamo il setup ogni volta che la normativa cambia.",
  },
  {
    title: "Progettazione corretta",
    desc: "Numero, tipo e posizionamento dei DAE secondo i tuoi spazi.",
  },
  {
    title: "Supporto nel tempo",
    desc: "Manutenzione, sostituzione consumabili, gestione alert.",
  },
];

const corsi = [
  "Corsi BLSD certificati",
  "Primo soccorso aziendale (D.M. 388/2003)",
  "Disostruzione vie aeree",
  "Antincendio (rischio basso/medio/alto)",
  "RSPP e aggiornamenti DVR",
];

export default function AziendePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Aziende", url: URL_PATH },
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
          src="/hero_aziende.png"
          alt="Aziende — cardioprotezione e bandi INAIL"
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
              Cardioprotezione aziendale. Obblighi e incentivi.
            </h1>
            <p
              className="font-barlow text-[17px] text-white leading-[1.6] max-w-[680px] mb-10"
              style={shadow}
            >
              Ogni settimana in Italia 70 lavoratori vengono colpiti da arresto
              cardiocircolatorio. La gestione dell&apos;emergenza non è un&apos;opzione: è un
              obbligo del datore di lavoro.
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

      {/* Sezione 1 — Il dato */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Il dato che non puoi ignorare</p>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-14 items-center mb-14">
            <div className="md:col-span-2 text-center md:text-left">
              <p className="font-barlow font-bold text-[140px] md:text-[180px] text-[#6B0020] leading-none tracking-[-0.04em]">
                70
              </p>
              <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73] mt-2">
                Fonte: ISTAT
              </p>
            </div>
            <div className="md:col-span-3">
              <h2 className="font-barlow font-semibold text-[26px] md:text-[34px] text-[#1D1D1F] leading-[1.2] tracking-[-0.02em] mb-6 max-w-[480px]">
                lavoratori colpiti da arresto cardiocircolatorio ogni settimana in Italia.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-bianco-sezione border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
              <p className="font-barlow font-bold text-[40px] md:text-[48px] text-[#1D1D1F] leading-none mb-3 tracking-[-0.02em]">
                70.000
              </p>
              <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed">
                arresti cardiaci all&apos;anno in Italia
              </p>
            </div>
            <div className="bg-bianco-sezione border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
              <p className="font-barlow font-bold text-[40px] md:text-[48px] text-[#1D1D1F] leading-none mb-3 tracking-[-0.02em]">
                200
              </p>
              <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed">
                al giorno
              </p>
            </div>
            <div className="bg-bianco-sezione border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
              <p className="font-barlow font-bold text-[40px] md:text-[48px] text-[#1D1D1F] leading-none mb-3 tracking-[-0.02em]">
                8 min
              </p>
              <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed">
                Uno ogni 8 minuti
              </p>
            </div>
          </div>

          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px]">
            L&apos;arresto cardiaco improvviso è la prima causa di morte nei luoghi di lavoro
            e nei contesti pubblici. E rientra nei malesseri che il datore di lavoro è tenuto a
            saper gestire.
          </p>
        </div>
      </section>

      {/* Sezione 2 — Cosa dice la legge */}
      <section className="bg-bianco-sezione py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">D.Lgs 81/2008</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            Cosa dice la legge sul datore di lavoro.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-8">
            Il D.Lgs 81/2008 impone obblighi precisi in materia di:
          </p>
          <ul className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7] list-disc pl-6 space-y-2 mb-10 max-w-[760px]">
            {obblighi.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <blockquote className="border-l-4 border-[#6B0020] pl-6 italic font-barlow text-[18px] md:text-[20px] text-[#1D1D1F] leading-[1.6] max-w-[680px]">
            L&apos;arresto cardiocircolatorio è un evento prevedibile statisticamente. Per la
            giurisprudenza, &quot;non averlo previsto&quot; non è una difesa.
          </blockquote>
        </div>
      </section>

      {/* Sezione 3 — Rischi */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Non conformità</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            I rischi della non conformità.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-12">
            Se in azienda accade un arresto cardiaco e il datore di lavoro non ha predisposto
            strumenti e formazione adeguati, le conseguenze sono:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {rischi.map((r) => (
              <div
                key={r.title}
                className="bg-bianco-sezione border border-[#E5E5E5] p-8"
                style={{ borderRadius: "2px" }}
              >
                <h3 className="font-barlow font-semibold text-[20px] text-[#1D1D1F] mb-2 leading-tight">
                  {r.title}
                </h3>
                <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-relaxed">
                  {r.desc}
                </p>
              </div>
            ))}
          </div>
          <blockquote className="border-l-4 border-[#6B0020] pl-6 italic font-barlow text-[18px] md:text-[20px] text-[#1D1D1F] leading-[1.6] max-w-[680px]">
            La responsabilità non può essere lasciata al caso.
          </blockquote>
        </div>
      </section>

      {/* Sezione 4 — Incentivi */}
      <section className="bg-[#6B0020] py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-white/80 mb-4">Incentivi</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-white leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            Come lo Stato ti paga la cardioprotezione.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-white/90 leading-[1.7] max-w-[760px] mb-12">
            L&apos;investimento in DAE e formazione non è solo un costo: è un&apos;opportunità
            fiscale concreta.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/10 border border-white/15 p-8 md:p-10" style={{ borderRadius: "2px" }}>
              <p className="font-barlow font-bold text-[64px] md:text-[80px] text-white leading-none mb-3 tracking-[-0.02em]">
                28%
              </p>
              <h3 className="font-barlow font-semibold text-[20px] md:text-[22px] text-white mb-3 leading-tight">
                INAIL OT23 — Riduzione del premio assicurativo
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-white/85 leading-relaxed mb-6">
                Le aziende che adottano interventi di prevenzione (tra cui DAE e corsi BLSD)
                possono ottenere una riduzione del premio INAIL fino al 28%, in base alla
                dimensione aziendale.
              </p>
              <a
                href="https://www.inail.it"
                target="_blank"
                rel="noopener noreferrer"
                className="font-barlow font-medium text-[14px] tracking-[1px] uppercase text-white border-b border-white/40 hover:border-white pb-1 transition-colors"
              >
                Approfondisci sul portale INAIL &#8250;
              </a>
            </div>
            <div className="bg-white/10 border border-white/15 p-8 md:p-10" style={{ borderRadius: "2px" }}>
              <p className="font-barlow font-bold text-[64px] md:text-[80px] text-white leading-none mb-3 tracking-[-0.02em]">
                65%
              </p>
              <h3 className="font-barlow font-semibold text-[20px] md:text-[22px] text-white mb-3 leading-tight">
                Bando ISI INAIL — Finanziamento a fondo perduto
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-white/85 leading-relaxed mb-6">
                Bando annuale che finanzia fino al 65% delle spese sostenute per interventi di
                sicurezza sul lavoro, inclusa l&apos;installazione di DAE e la formazione del
                personale.
              </p>
              <a
                href="https://www.inail.it"
                target="_blank"
                rel="noopener noreferrer"
                className="font-barlow font-medium text-[14px] tracking-[1px] uppercase text-white border-b border-white/40 hover:border-white pb-1 transition-colors"
              >
                Verifica le scadenze del bando &#8250;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sezione 5 — Approccio */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Il nostro approccio</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            Un partner, non un fornitore.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-12">
            Il nostro impegno non è venderti un dispositivo. È costruirti un sistema di
            cardioprotezione che ti tenga conforme nel tempo.
          </p>

          <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] mb-6">
            Ci occupiamo di
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {approccio.map((a) => (
              <div
                key={a.title}
                className="bg-bianco-sezione border border-[#E5E5E5] p-8"
                style={{ borderRadius: "2px" }}
              >
                <h4 className="font-barlow font-semibold text-[18px] md:text-[20px] text-[#1D1D1F] mb-2 leading-tight">
                  {a.title}
                </h4>
                <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-relaxed">
                  {a.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px]">
            Tutto coperto da SIM 4G integrata: monitoraggio remoto, alert automatici,
            geolocalizzazione, zero registri da compilare.
          </p>
        </div>
      </section>

      {/* Sezione 6 — Formazione interna */}
      <section className="bg-bianco-sezione py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Formazione</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            Formazione certificata interna.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-8">
            Tramite il nostro centro di formazione TiFormo, accreditato IRComunità,
            eroghiamo direttamente in azienda:
          </p>
          <ul className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7] list-disc pl-6 space-y-2 mb-10 max-w-[760px]">
            {corsi.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <blockquote className="border-l-4 border-[#6B0020] pl-6 italic font-barlow text-[18px] md:text-[20px] text-[#1D1D1F] leading-[1.6] max-w-[680px]">
            Risultato: i tuoi dipendenti sanno usare il defibrillatore. E tu hai la
            documentazione che lo prova.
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
            Pronto a mettere in regola la tua azienda?
          </h2>
          <p className="font-barlow text-[17px] text-white/80 leading-[1.6] mb-10">
            Partiamo da una consulenza: analizziamo il tuo DVR, calcoliamo il fabbisogno
            di DAE, ti diciamo quanto puoi recuperare con INAIL OT23 e Bando ISI.
          </p>
          <ContactForm formSource="aziende" messagePlaceholder="Numero di dipendenti, settore, esigenza" />
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
}
