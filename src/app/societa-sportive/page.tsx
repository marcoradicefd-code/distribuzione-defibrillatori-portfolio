import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";


const SITE = SITE_URL;
const URL_PATH = `${SITE}/societa-sportive`;

export const metadata: Metadata = {
  title:
    "Defibrillatore obbligatorio per società sportive e palestre",
  description:
    "Decreto Balduzzi e Legge 116/2021: defibrillatore obbligatorio per ASD, SSD, palestre. Conformità completa, formazione BLSD, DAE 4G monitorato.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Società Sportive | DAE obbligatorio nello sport",
    description:
      "DAE obbligatorio nello sport. Conformità senza pensieri per ASD, SSD e palestre.",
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

const legge116 = [
  "Tracciabilità del dispositivo (registro funzionamento)",
  "Formazione BLSD certificata del personale tecnico",
  "Segnaletica conforme normativa europea",
  "Manutenzione periodica documentata",
];

const costiNascosti = [
  "Sostituzione batterie ogni 2-4 anni",
  "Sostituzione elettrodi ogni 18-24 mesi",
  "Aggiornamento BLSD del personale ogni 2 anni",
  "Compilazione settimanale del registro di controllo",
  "Nomina di un responsabile DAE designato",
];

const specifiche = [
  "Energia di scarica fino a 360 Joule",
  "Selezionatore adulto/pediatrico (palestre, scuole calcio, attività giovanili)",
  "8 anni di garanzia",
  "Connettività SIM 4G integrata",
];

export default function SocietaSportivePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Società Sportive", url: URL_PATH },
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
          src="/hero_societa_sportive.png"
          alt="Società Sportive — DAE obbligatorio nello sport"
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
              DAE obbligatorio nello sport. Conformità senza pensieri.
            </h1>
            <p
              className="font-barlow text-[17px] text-white leading-[1.6] max-w-[680px] mb-10"
              style={shadow}
            >
              Decreto Balduzzi e Legge 116/2021: ASD, SSD e palestre devono avere
              defibrillatore e personale formato. Pensiamo a tutto noi.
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

      {/* Sezione 1 — Sport ad alto rischio */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Il rischio cardiaco nello sport</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            Lo sport è un&apos;attività ad alto rischio cardiaco.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-6">
            L&apos;arresto cardiaco improvviso è una delle prime cause di morte negli atleti,
            anche giovani e apparentemente sani. Lo sforzo fisico intenso può scatenare
            aritmie fatali in soggetti con cardiopatie non diagnosticate.
          </p>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px]">
            Per questo l&apos;ordinamento italiano impone alle società sportive obblighi
            precisi in materia di cardioprotezione. Non è un suggerimento: è un dovere
            giuridico.
          </p>
        </div>
      </section>

      {/* Sezione 2 — Cosa impone la legge */}
      <section className="bg-bianco-sezione py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Quadro normativo</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-12 max-w-3xl">
            Cosa impone la legge alle ASD e SSD.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="bg-white border border-[#E5E5E5] p-8 md:p-10" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] mb-4 leading-tight">
                Decreto Balduzzi (DM 24/04/2013)
              </h3>
              <p className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7]">
                Tutte le società sportive dilettantistiche e professionistiche devono dotarsi
                di defibrillatori semiautomatici esterni e garantire la presenza di personale
                formato all&apos;utilizzo durante gare e allenamenti.
              </p>
            </div>
            <div className="bg-white border border-[#E5E5E5] p-8 md:p-10" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] mb-4 leading-tight">
                Legge 116/2021 e DPCM 2024
              </h3>
              <p className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7] mb-4">
                Hanno esteso e rafforzato l&apos;obbligo, includendo:
              </p>
              <ul className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-[1.7] list-disc pl-6 space-y-1">
                {legge116.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px]">
            Il mancato rispetto comporta sanzioni amministrative, sospensione
            dell&apos;attività agonistica e responsabilità penale del legale rappresentante
            in caso di evento avverso.
          </p>
        </div>
      </section>

      {/* Sezione 3 — Costi nascosti */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Costi reali</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            Il problema dei costi nascosti.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-8">
            Molte ASD acquistano un DAE &quot;per essere a posto&quot; ma sottovalutano il
            costo reale di possesso:
          </p>
          <ul className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7] list-disc pl-6 space-y-2 mb-10 max-w-[760px]">
            {costiNascosti.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <blockquote className="border-l-4 border-[#6B0020] pl-6 italic font-barlow text-[18px] md:text-[20px] text-[#1D1D1F] leading-[1.6] max-w-[680px]">
            Sommando manutenzione, formazione e tempo amministrativo, il costo reale supera
            spesso il prezzo del dispositivo stesso.
          </blockquote>
        </div>
      </section>

      {/* Sezione 4 — Soluzione */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">La nostra soluzione</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-12 max-w-3xl">
            Una risposta integrata per il mondo sportivo.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white border border-[#6B0020] p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[20px] md:text-[22px] text-[#1D1D1F] mb-3 leading-tight">
                DAE 4G monitorato
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-relaxed">
                Il dispositivo si autocontrolla. Niente registro settimanale, niente nomina del
                responsabile: il sistema invia alert automatici se batterie o elettrodi stanno
                per scadere.
              </p>
            </div>
            <div className="bg-white border border-[#6B0020] p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[20px] md:text-[22px] text-[#1D1D1F] mb-3 leading-tight">
                Formazione BLSD per istruttori e staff
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-relaxed">
                Tramite TiFormo (accreditato IRComunità) eroghiamo corsi BLSD direttamente
                nella tua struttura. Aggiornamenti biennali compresi nel piano.
              </p>
            </div>
            <div className="bg-white border border-[#6B0020] p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[20px] md:text-[22px] text-[#1D1D1F] mb-3 leading-tight">
                Conformità documentale
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-relaxed">
                Forniamo tutta la documentazione necessaria per ispezioni federali, controlli
                ASL e visite degli organi di vigilanza. Sei in regola e puoi dimostrarlo.
              </p>
            </div>
          </div>

          <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] mb-6">
            Specifiche tecniche
          </h3>
          <ul className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7] list-disc pl-6 space-y-2 max-w-[760px]">
            {specifiche.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA finale */}
      <section
        id="cta-finale"
        className="bg-[#6B0020] py-20 md:py-[120px] scroll-mt-8 border-t border-white/10"
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="eyebrow text-white/70 mb-4">Verifica</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[46px] text-white leading-[1.1] tracking-[-0.03em] mb-6">
            Sei una ASD, SSD o palestra?
          </h2>
          <p className="font-barlow text-[17px] text-white/80 leading-[1.6] mb-10">
            Verifica la tua conformità. Analizziamo la tua situazione, ti
            diciamo cosa manca e quanto costa metterti in regola.
          </p>
          <ContactForm formSource="societa-sportive" messagePlaceholder="Disciplina, numero atleti, struttura" />
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
}
