import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";


const SITE = SITE_URL;
const URL_PATH = `${SITE}/trasporti`;

export const metadata: Metadata = {
  title:
    "Defibrillatori per navi, yacht, taxi e pullman",
  description:
    "DAE per ambienti mobili: navi, yacht, taxi, NCC, pullman. Custodie marine certificate, formazione equipaggi, manutenzione e ricambi per flotte.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Trasporti | Cardioprotezione in movimento",
    description:
      "Navi, yacht, taxi, pullman: protezione anche in movimento.",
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

const rischio = [
  "Distanza dai presidi medici — a bordo di una nave, in autostrada, su un'isola, l'ambulanza è ore distante",
  "Spazi confinati — gestire un'emergenza in cabina, in cuccetta o su un mezzo in movimento richiede preparazione specifica",
  "Età media elevata dei passeggeri — soprattutto su yacht, crociere e voli charter, la popolazione è statisticamente più esposta",
  "Stress fisico — viaggi lunghi, mal di mare, jet lag e altitudine aumentano il rischio cardiologico",
];

const dae = [
  "Resistenza a vibrazioni, umidità, escursioni termiche",
  "Custodie marine certificate IP per imbarcazioni",
  "Selezionatore adulto/pediatrico (per famiglie e gruppi misti)",
  "Energia di scarica fino a 360 Joule",
  "Connettività SIM 4G dove disponibile",
];

export default function TrasportiPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Trasporti", url: URL_PATH },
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
          src="/hero_trasporti.png"
          alt="Trasporti — DAE per navi, yacht, taxi, pullman"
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
              Navi, yacht, taxi, pullman: protezione in movimento.
            </h1>
            <p
              className="font-barlow text-[17px] text-white leading-[1.6] max-w-[680px] mb-10"
              style={shadow}
            >
              In mare, in aria, su strada. Quando l&apos;emergenza arriva lontano da un
              ospedale, ogni minuto conta il triplo.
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

      {/* Sezione 1 — Alto rischio */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Alto rischio</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-6 max-w-3xl">
            Perché i mezzi di trasporto sono ad alto rischio.
          </h2>
          <p className="font-barlow text-[17px] md:text-[18px] text-[#6E6E73] leading-[1.7] max-w-[760px] mb-8">
            Nei contesti di trasporto, l&apos;arresto cardiaco diventa un evento doppiamente
            critico:
          </p>
          <ul className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7] list-disc pl-6 space-y-3 mb-10 max-w-[760px]">
            {rischio.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <blockquote className="border-l-4 border-[#6B0020] pl-6 italic font-barlow text-[18px] md:text-[20px] text-[#1D1D1F] leading-[1.6] max-w-[680px]">
            In questi contesti, il DAE a bordo non è un optional. È l&apos;unico strumento
            che può salvare una vita prima dell&apos;arrivo di un soccorso esterno.
          </blockquote>
        </div>
      </section>

      {/* Sezione 2 — A chi ci rivolgiamo */}
      <section className="bg-bianco-sezione py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">A chi ci rivolgiamo</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-12 max-w-3xl">
            Tre mondi, un&apos;unica logica di protezione.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] mb-4 leading-tight">
                Navi e yacht
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-[1.7]">
                Imbarcazioni commerciali, da diporto, charter, traghetti. La normativa
                marittima internazionale (SOLAS) e le linee guida MCA/RINA raccomandano la
                presenza di defibrillatore a bordo per imbarcazioni oltre certe dimensioni e
                con presenza di passeggeri.
              </p>
            </div>
            <div className="bg-white border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] mb-4 leading-tight">
                Taxi e NCC
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-[1.7]">
                Il trasporto privato di persone è un&apos;attività in cui l&apos;autista è di
                fatto responsabile della salute dei passeggeri durante la corsa. Avere un DAE
                a bordo è un elemento differenziante (e potenzialmente salvavita) soprattutto
                su tratte lunghe e in zone extraurbane.
              </p>
            </div>
            <div className="bg-white border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
              <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] mb-4 leading-tight">
                Pullman e autolinee
              </h3>
              <p className="font-barlow text-[15px] md:text-[16px] text-[#6E6E73] leading-[1.7]">
                Trasporto turistico, scolastico, di linea: la presenza di gruppi numerosi a
                bordo, spesso con persone anziane o bambini, rende il DAE un elemento di
                sicurezza essenziale. La Legge 116/2021 e il DPCM 2024 stanno progressivamente
                estendendo l&apos;obbligo al trasporto pubblico.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sezione 3 — La nostra soluzione */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">La nostra soluzione</p>
          <h2 className="font-barlow font-semibold text-[28px] md:text-[36px] text-[#1D1D1F] leading-[1.15] tracking-[-0.02em] mb-12 max-w-3xl">
            Per i mezzi.
          </h2>

          <h3 className="font-barlow font-semibold text-[22px] md:text-[24px] text-[#1D1D1F] mb-6">
            DAE per ambienti mobili
          </h3>
          <ul className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7] list-disc pl-6 space-y-2 mb-12 max-w-[760px]">
            {dae.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[900px]">
            <div>
              <h3 className="font-barlow font-semibold text-[20px] md:text-[22px] text-[#1D1D1F] mb-3 leading-tight">
                Formazione equipaggi e personale
              </h3>
              <p className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7]">
                Tramite TiFormo (accreditato IRComunità) formiamo equipaggi navali, autisti,
                accompagnatori turistici. Corsi BLSD certificati con validità riconosciuta a
                livello internazionale.
              </p>
            </div>
            <div>
              <h3 className="font-barlow font-semibold text-[20px] md:text-[22px] text-[#1D1D1F] mb-3 leading-tight">
                Manutenzione e ricambi
              </h3>
              <p className="font-barlow text-[16px] md:text-[17px] text-[#6E6E73] leading-[1.7]">
                Per le flotte gestiamo la rotazione consumabili, la sostituzione programmata e
                la documentazione di conformità per le ispezioni delle autorità competenti.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA finale */}
      <section
        id="cta-finale"
        className="bg-[#6B0020] py-20 md:py-[120px] scroll-mt-8 border-t border-white/10"
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="eyebrow text-white/70 mb-4">Consulenza</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[46px] text-white leading-[1.1] tracking-[-0.03em] mb-6">
            Hai una flotta o un&apos;imbarcazione da proteggere?
          </h2>
          <p className="font-barlow text-[17px] text-white/80 leading-[1.6] mb-10">
            Ogni mezzo ha esigenze specifiche. Ti aiutiamo a scegliere il DAE giusto, il tipo
            di custodia, la formazione adatta al tuo equipaggio o personale.
          </p>
          <ContactForm formSource="trasporti" messagePlaceholder="Tipo di mezzo, capienza, rotta tipica" />
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
}
