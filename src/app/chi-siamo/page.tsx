import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import { Shield, HeartPulse, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import AccreditationsSection from "@/components/AccreditationsSection";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { client, urlFor } from "@/lib/sanity";
import { QUERY_PARTNERS_BY_LOCATION } from "@/lib/queries";
import TestimonialsMarquee, { type MarqueePartner } from "@/components/TestimonialsMarquee";

export const revalidate = 60;


const SITE = SITE_URL;
const URL_PATH = `${SITE}/chi-siamo`;

interface SanityPartner {
  _id: string;
  organizationName: string;
  sector: string;
  status?: string;
  logo?: { asset?: { _ref: string }; alt?: string };
  testimonial?: string;
}

function toMarqueePartner(p: SanityPartner): MarqueePartner {
  const hasLogo = Boolean(p.logo?.asset?._ref);
  return {
    id: p._id,
    organizationName: p.organizationName,
    sector: p.sector,
    status: p.status,
    logoUrl: hasLogo ? urlFor(p.logo!).height(112).fit("max").url() : undefined,
    logoAlt: p.logo?.alt ?? `Logo ${p.organizationName}`,
    testimonial: p.testimonial,
  };
}

export const metadata: Metadata = {
  title: "Chi siamo | Distribuzione Defibrillatori, Cagliari",
  description:
    "Distribuzione Defibrillatori: fondata da Simona Buono, 16 anni di esperienza. Reti di cardioprotezione monitorate, formazione BLSD accreditata IRComunità, direzione sanitaria del Prof. Cecchini.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Chi siamo | Distribuzione Defibrillatori",
    description:
      "La storia di Distribuzione Defibrillatori, il team e la missione. Reti di cardioprotezione uniche in Italia.",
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

const differentiators = [
  {
    icon: <Shield size={40} strokeWidth={1.5} color="#FFFFFF" />,
    title: "Reti monitorate",
    desc: "Creiamo sistemi di cardioprotezione in rete che manlevano da responsabilit\u00e0 civile e penale. L'unico servizio del genere in Italia.",
  },
  {
    icon: <HeartPulse size={40} strokeWidth={1.5} color="#FFFFFF" />,
    title: "Dispositivi certificati",
    desc: "Solo defibrillatori con potenza reale, non standard europei minimi depotenziati. La differenza tra un obbligo di legge e salvare davvero una vita.",
  },
  {
    icon: <Users size={40} strokeWidth={1.5} color="#FFFFFF" />,
    title: "Assistenza completa",
    desc: "Dalla consulenza iniziale alla formazione BLSD, dalla burocrazia alla manutenzione. Un unico interlocutore per tutto.",
  },
];

const team = [
  {
    photo: "/simona_buono.jpg",
    name: "Simona Buono",
    role: "Fondatrice e CEO",
    bio: "Cagliaritana, 16 anni di esperienza nella cardioprotezione. Ha fondato DDD con l'obiettivo di rendere la cardioprotezione accessibile e monitorata per ogni struttura in Italia.",
  },
  {
    photo: "/prof_Maurizio_Cecchini.png",
    name: "Prof. Maurizio Cecchini",
    role: "Direzione Sanitaria",
    bio: "Cardiologo, ha introdotto i defibrillatori in Italia oltre 20 anni fa. Ha formato pi\u00f9 di 50.000 persone. Dirige il reparto medico-scientifico di Distribuzione Defibrillatori. Il suo blog medico raggiunge 1,5 milioni di visualizzazioni al giorno.",
  },
];

const numbers = [
  { value: "16", label: "anni di esperienza" },
  { value: "15.000+", label: "strutture cardioprotette" },
  { value: "50.000+", label: "persone formate" },
];

export default async function ChiSiamoPage() {
  const partners = await client.fetch<SanityPartner[]>(QUERY_PARTNERS_BY_LOCATION, {
    location: "chi-siamo",
  });
  const useMarquee = partners.length > 16;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Chi siamo", url: URL_PATH },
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
          src="/chi-siamo-bg.jpg"
          alt="Distribuzione Defibrillatori — chi siamo"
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
              className="font-barlow font-semibold text-[40px] md:text-[48px] text-white leading-[1.1] tracking-[-0.03em] mb-6 max-w-3xl"
              style={shadow}
            >
              La cardioprotezione &egrave; una missione, non un prodotto.
            </h1>
            <p
              className="font-barlow text-[17px] text-white leading-[1.6] lg:whitespace-nowrap"
              style={shadow}
            >
              Dal 2017 proteggiamo persone, aziende e comunit&agrave; con reti di
              cardioprotezione monitorate uniche in Italia.
            </p>
          </div>
        </div>
      </section>

      {/* Storia */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-14 items-stretch">
            <div className="md:col-span-3 flex flex-col justify-center">
              <p className="eyebrow text-[#6E6E73] mb-4">La nostra storia</p>
              <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-testo-chiaro leading-[1.1] tracking-[-0.03em] mb-6">
                Tutto &egrave; iniziato l&apos;8 marzo 2017.
              </h2>
              <div className="font-barlow text-[17px] text-[#6E6E73] leading-[1.7] space-y-5 max-w-[620px]">
                <p>
                  Distribuzione Defibrillatori nasce dalla visione di Simona Buono, imprenditrice
                  cagliaritana con oltre 16 anni di esperienza nel settore della cardioprotezione.
                </p>
                <p>
                  L&apos;azienda non si limita alla vendita di defibrillatori: crea reti di
                  cardioprotezione monitorate che manlevano le pubbliche amministrazioni dalla
                  responsabilit&agrave; civile e penale sul dispositivo. Un servizio che nessun
                  altro competitor offre in Italia.
                </p>
                <p>
                  Dalla scelta del defibrillatore alla formazione del personale, dalla gestione
                  burocratica alla manutenzione &mdash; DDD accompagna ogni cliente in ogni fase,
                  trasformando un obbligo normativo in una garanzia di sicurezza reale.
                </p>
              </div>
            </div>
            <div className="md:col-span-2 relative w-full aspect-[4/5] md:aspect-auto md:min-h-[520px] rounded-[14px] overflow-hidden">
              <Image
                src="/SM_2.png"
                alt="Simona Buono"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Cosa ci rende diversi */}
      <section className="bg-[#6B0020] py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-white/70 mb-4">Perch&eacute; sceglierci</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-white leading-[1.1] tracking-[-0.03em] mb-12">
            Non vendiamo defibrillatori. Creiamo sistemi di protezione.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {differentiators.map((d) => (
              <div key={d.title}>
                <div className="mb-5">{d.icon}</div>
                <h3 className="font-barlow font-semibold text-[20px] text-white mb-3">
                  {d.title}
                </h3>
                <p className="font-barlow text-[15px] text-white/70 leading-relaxed">
                  {d.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-bianco-sezione py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6E6E73] mb-4">Il team</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-testo-chiaro leading-[1.1] tracking-[-0.03em] mb-12">
            Le persone dietro la missione.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {team.map((m) => (
              <div
                key={m.name}
                className="card-premium bg-white rounded-sm border border-[#E5E5E5] overflow-hidden"
              >
                <div className="relative w-full" style={{ height: "280px" }}>
                  <Image
                    src={m.photo}
                    alt={m.name}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover editorial-photo"
                  />
                </div>
                <div className="p-8">
                  <h3 className="font-barlow font-semibold text-[24px] text-testo-chiaro mb-1">
                    {m.name}
                  </h3>
                  <p className="font-barlow-condensed text-[13px] tracking-[1px] uppercase text-[#6E6E73] mb-4">
                    {m.role}
                  </p>
                  <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed">
                    {m.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Numeri */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6E6E73] mb-4 text-center">I numeri</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-testo-chiaro leading-[1.1] tracking-[-0.03em] mb-14 text-center">
            I risultati parlano.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 text-center">
            {numbers.map((n) => (
              <div key={n.label}>
                <p className="font-barlow font-bold text-[44px] md:text-[56px] text-testo-chiaro leading-none tracking-[-0.03em] mb-3">
                  {n.value}
                </p>
                <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73]">
                  {n.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner */}
      <section className="bg-bianco-sezione py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6E6E73] mb-4">Chi ci ha scelto</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-testo-chiaro leading-[1.1] tracking-[-0.03em] mb-12">
            Aziende e istituzioni che ci hanno dato fiducia.
          </h2>
          {useMarquee ? (
            <TestimonialsMarquee partners={partners.map(toMarqueePartner)} />
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-10 md:gap-x-16 max-w-6xl mx-auto">
              {partners.map((p) => {
                const hasLogo = Boolean(p.logo?.asset?._ref);
                const alt = p.logo?.alt ?? `Logo ${p.organizationName}`;
                return (
                  <div
                    key={p._id}
                    className="w-32 h-16 md:w-40 md:h-20 flex items-center justify-center"
                  >
                    {hasLogo ? (
                      <Image
                        src={urlFor(p.logo!).height(160).fit("max").url()}
                        alt={alt}
                        width={200}
                        height={80}
                        className="max-h-full max-w-full object-contain"
                        style={{ width: "auto", height: "auto" }}
                        unoptimized
                      />
                    ) : (
                      <div className="text-center">
                        <p className="font-barlow font-semibold text-[14px] text-testo-chiaro">
                          {p.organizationName}
                        </p>
                        <p className="font-barlow-condensed uppercase tracking-wide text-[11px] text-[#6E6E73] mt-1">
                          {p.sector}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Accreditamenti */}
      <AccreditationsSection />

      {/* Formazione split */}
      <section className="bg-bianco-sezione py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-stretch">
            <div className="relative w-full aspect-[4/5] md:aspect-auto md:min-h-[480px] rounded-[14px] overflow-hidden">
              <Image
                src="/Formazione.png"
                alt="TiFormo — centro formazione accreditato IRComunità"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <p className="eyebrow text-[#6E6E73] mb-4">Formazione</p>
              <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-testo-chiaro leading-[1.1] tracking-[-0.03em] mb-6">
                TiFormo. Il nostro centro formazione.
              </h2>
              <p className="font-barlow text-[17px] text-[#6E6E73] leading-[1.6] max-w-[560px] mb-8">
                Centro formazione accreditato IRComunità. Corsi BLSD, primo soccorso,
                disostruzione vie aeree, antincendio, RSPP e DVR. Formazione certificata per
                operatori, aziende e pubblica amministrazione.
              </p>
              <div>
                <a
                  href="/formazione"
                  className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-3 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
                  style={{ borderRadius: "2px" }}
                >
                  Scopri TiFormo &#8250;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA finale */}
      <section className="bg-rosso-cartier py-20 md:py-[120px] scroll-mt-8">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-barlow font-semibold text-[32px] md:text-[42px] text-white leading-[1.1] tracking-[-0.03em] mb-6">
            Iniziamo a parlare.
          </h2>
          <p className="font-barlow text-[17px] text-white/70 leading-[1.6] mb-10">
            Raccontaci la tua esigenza di cardioprotezione. Ti ricontattiamo entro 24 ore.
          </p>
          <ContactForm formSource="chi-siamo" />
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
}
