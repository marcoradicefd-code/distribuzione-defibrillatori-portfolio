import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import {
  HeartPulse,
  Cross,
  Wind,
  Flame,
  ShieldCheck,
  FileCheck,
  Award,
  Users,
  Building2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import CourseCalendar, { type CalendarCourse } from "@/components/CourseCalendar";
import AccreditationsSection from "@/components/AccreditationsSection";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { client } from "@/lib/sanity";
import { QUERY_ALL_COURSES } from "@/lib/queries";

export const revalidate = 60;


const SITE = SITE_URL;
const URL_PATH = `${SITE}/formazione`;

interface SanityCourseEvent {
  _id: string;
  courseName: string;
  startDate: string;
  endDate?: string;
  timeSchedule?: string;
  venue?: {
    city?: string;
    address?: string;
    mapsLink?: string;
  };
  availableSeats?: number;
  status?: string;
  description?: string;
  order?: number;
}

const romeDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Rome",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function toRomeDateKey(iso: string): string {
  return romeDateFormatter.format(new Date(iso));
}

function toCalendarCourse(c: SanityCourseEvent): CalendarCourse {
  const city = c.venue?.city ?? "—";
  const seats = typeof c.availableSeats === "number"
    ? `${c.availableSeats} posti disponibili`
    : "Posti su richiesta";
  return {
    id: c._id,
    date: toRomeDateKey(c.startDate),
    title: c.courseName,
    time: c.timeSchedule ?? "",
    city,
    address: c.venue?.address || undefined,
    mapsLink: c.venue?.mapsLink || undefined,
    seats,
    status: c.status,
    description: c.description ?? "",
  };
}

export const metadata: Metadata = {
  title:
    "Corsi BLSD e primo soccorso a Cagliari | TiFormo",
  description:
    "Centro formazione accreditato IRComunità. Corsi BLSD, primo soccorso, disostruzione vie aeree, antincendio, RSPP, DVR. Cagliari e tutta Italia.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "TiFormo | Formazione accreditata IRComunità",
    description:
      "Corsi BLSD, primo soccorso, disostruzione, antincendio, RSPP, DVR. Centro accreditato IRComunità.",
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

const cardIconProps = { size: 40, strokeWidth: 1.5, color: "#6B0020" };
const darkIconProps = { size: 40, strokeWidth: 1.5, color: "#FFFFFF" };

const courses = [
  {
    icon: <HeartPulse {...cardIconProps} />,
    title: "BLSD — Basic Life Support Defibrillation",
    desc: "Corso per l\u2019utilizzo del defibrillatore semiautomatico e le manovre di rianimazione cardiopolmonare. Certificazione IRComunit\u00e0.",
    duration: "5 ore",
  },
  {
    icon: <Cross {...cardIconProps} />,
    title: "Primo Soccorso Aziendale",
    desc: "Formazione obbligatoria per addetti al primo soccorso aziendale. Gruppi A, B e C secondo D.M. 388/03.",
    duration: "12-16 ore",
  },
  {
    icon: <Wind {...cardIconProps} />,
    title: "Disostruzione Vie Aeree",
    desc: "Manovre di disostruzione per adulti, bambini e lattanti. Tecniche salvavita per operatori e genitori.",
    duration: "4 ore",
  },
  {
    icon: <Flame {...cardIconProps} />,
    title: "Antincendio",
    desc: "Corso per addetti alla prevenzione incendi e gestione delle emergenze. Livello 1, 2 e 3.",
    duration: "4-16 ore",
  },
  {
    icon: <ShieldCheck {...cardIconProps} />,
    title: "RSPP — Responsabile Sicurezza",
    desc: "Formazione per Responsabile del Servizio di Prevenzione e Protezione. Moduli A, B, C.",
    duration: "Variabile",
  },
  {
    icon: <FileCheck {...cardIconProps} />,
    title: "DVR — Documento Valutazione Rischi",
    desc: "Supporto alla redazione del Documento di Valutazione dei Rischi per la tua azienda.",
    duration: "Su richiesta",
  },
];

const reasons = [
  {
    icon: <Award {...darkIconProps} />,
    title: "Accreditamento IRComunità",
    desc: "Centro formazione affiliato ad IRComunità, il punto di riferimento italiano per la rianimazione cardiopolmonare.",
  },
  {
    icon: <Users {...darkIconProps} />,
    title: "Istruttori certificati",
    desc: "Docenti con esperienza sul campo, certificati e costantemente aggiornati.",
  },
  {
    icon: <Building2 {...darkIconProps} />,
    title: "Corsi in sede o presso di te",
    desc: "Organizziamo corsi nella nostra sede o direttamente nella tua struttura.",
  },
];

const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function durationToISO(d: string): string | undefined {
  const m = d.match(/(\d+)\s*ora|(\d+)\s*ore/i);
  if (!m) return undefined;
  const hours = m[1] ?? m[2];
  return `PT${hours}H`;
}

function courseInstanceFromEvent(c: SanityCourseEvent) {
  const venueName = c.venue?.city ? `${c.venue.city}` : "Sede TiFormo";
  const streetAddress = c.venue?.address ?? "Via Othoca 24";
  const addressLocality = c.venue?.city ?? "Quartu Sant'Elena";
  return {
    "@type": "CourseInstance",
    courseMode: "Onsite",
    startDate: c.startDate,
    endDate: c.endDate ?? c.startDate,
    location: {
      "@type": "Place",
      name: venueName,
      address: {
        "@type": "PostalAddress",
        streetAddress,
        addressLocality,
        postalCode: addressLocality === "Quartu Sant'Elena" ? "09045" : undefined,
        addressCountry: "IT",
      },
    },
  };
}

function matchEventsForCourse(title: string, events: SanityCourseEvent[]) {
  const key = title.split("—")[0].trim().toLowerCase();
  return events.filter((e) => e.courseName.toLowerCase().includes(key));
}

function buildCoursesJsonLd(rawEvents: SanityCourseEvent[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: courses.map((c, i) => {
      const slug = slugify(c.title);
      const matched = matchEventsForCourse(c.title, rawEvents);
      const workload = durationToISO(c.duration);
      const instances = matched.map(courseInstanceFromEvent);
      return {
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Course",
          "@id": `${URL_PATH}#${slug}`,
          name: c.title,
          description: c.desc,
          provider: { "@id": `${SITE}/#organization` },
          ...(workload ? { courseWorkload: workload } : {}),
          ...(instances.length ? { hasCourseInstance: instances } : {}),
        },
      };
    }),
  };
}

export default async function FormazionePage() {
  const rawCourses = await client.fetch<SanityCourseEvent[]>(QUERY_ALL_COURSES);
  const calendarCourses = rawCourses.map(toCalendarCourse);
  const coursesJsonLd = buildCoursesJsonLd(rawCourses);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coursesJsonLd) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Formazione", url: URL_PATH },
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
          src="/Formazione.png"
          alt="Centro formazione TiFormo"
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
            <p
              className="eyebrow text-white/80 mb-4"
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
            >
              Formazione accreditata IRComunità
            </p>
            <h1
              className="font-barlow font-semibold text-[40px] md:text-[48px] text-white leading-[1.1] tracking-[-0.03em] mb-6 max-w-3xl"
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
            >
              TiFormo. Formazione che salva vite.
            </h1>
            <p
              className="font-barlow text-[17px] text-white leading-[1.6] lg:whitespace-nowrap mb-10"
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
            >
              Centro formazione accreditato IRComunità. Corsi certificati per operatori,
              aziende e pubblica amministrazione.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <a
                href="#cta-finale"
                className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-3 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
              >
                Richiedi informazioni
              </a>
              <a
                href="#calendario"
                className="font-barlow text-[15px] text-white hover:text-[#6B0020] transition-colors duration-300"
                style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
              >
                Vedi il calendario &#8250;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditamenti */}
      <AccreditationsSection />

      {/* Corsi */}
      <section className="bg-bianco-sezione py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6E6E73] mb-4">I nostri corsi</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-testo-chiaro leading-[1.1] tracking-[-0.03em] mb-12">
            Formazione certificata per ogni esigenza.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses.map((c) => (
              <div
                key={c.title}
                className="card-premium bg-bianco-sezione rounded-sm border border-[#E5E5E5] p-8 flex flex-col"
              >
                <div className="mb-5">{c.icon}</div>
                <h3 className="font-barlow font-semibold text-[20px] text-testo-chiaro mb-3 leading-tight">
                  {c.title}
                </h3>
                <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed mb-5 flex-1">
                  {c.desc}
                </p>
                <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73] mb-4">
                  Durata: {c.duration}
                </p>
                <a
                  href="#cta-finale"
                  className="font-barlow text-[#6B0020] text-[15px] font-medium hover:opacity-80 transition-opacity duration-300"
                >
                  Richiedi informazioni &#8250;
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perché TiFormo */}
      <section className="bg-[#6B0020] py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-white/70 mb-4">Perch&eacute; sceglierci</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-white leading-[1.1] tracking-[-0.03em] mb-12">
            Formazione certificata. Non solo un obbligo.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {reasons.map((r) => (
              <div key={r.title}>
                <div className="mb-5">{r.icon}</div>
                <h3 className="font-barlow font-semibold text-[20px] text-white mb-3">
                  {r.title}
                </h3>
                <p className="font-barlow text-[15px] text-white/80 leading-relaxed">
                  {r.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendario */}
      <section id="calendario" className="bg-bianco-sezione py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6E6E73] mb-4">Prossimi corsi</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-testo-chiaro leading-[1.1] tracking-[-0.03em] mb-4">
            Calendario formazione.
          </h2>
          <p className="font-barlow text-[17px] text-[#6E6E73] leading-[1.6] mb-12">
            Ecco le prossime date disponibili. I posti sono limitati.
          </p>

          <CourseCalendar courses={calendarCourses} />
        </div>
      </section>

      {/* CTA form */}
      <section id="cta-finale" className="bg-rosso-cartier py-20 md:py-[120px] scroll-mt-8">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-barlow font-semibold text-[32px] md:text-[42px] text-white leading-[1.1] tracking-[-0.03em] mb-6">
            Forma il tuo team.
          </h2>
          <p className="font-barlow text-[17px] text-white/70 leading-[1.6] mb-10">
            Richiedi informazioni sui corsi o prenota una sessione dedicata per la tua
            azienda.
          </p>
          <ContactForm formSource="formazione" messagePlaceholder="Quale corso ti interessa?" />
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
}
