import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContattiForm from "./ContattiForm";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";


const SITE = SITE_URL;
const URL_PATH = `${SITE}/contatti`;

export const metadata: Metadata = {
  title: "Contatti | Distribuzione Defibrillatori | Consulenza",
  description:
    "Richiedi una consulenza sulla cardioprotezione. Telefono, email, form di contatto. Sede a Cagliari.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Contatti | Distribuzione Defibrillatori",
    description:
      "Richiedi una consulenza sulla cardioprotezione. Sede a Cagliari, Sardegna.",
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

export default function ContattiPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Contatti", url: `${SITE}/contatti` },
        ]}
      />
      <Navbar />

      <main>
      {/* Hero */}
      <section
        className="relative w-full overflow-hidden bg-nero-hero"
        style={{ height: "95vh", minHeight: "640px" }}
      >
        <Image
          src="/contatti_bg.png"
          alt="Contatti Distribuzione Defibrillatori"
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
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
            >
              Parliamone.
            </h1>
            <p
              className="font-barlow text-[17px] text-white leading-[1.6] max-w-[680px]"
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
            >
              Che si tratti di un defibrillatore, di formazione o di una consulenza sulla
              cardioprotezione &mdash; siamo qui per aiutarti.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Info */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_440px] gap-10 lg:gap-12">
            <ContattiForm />

            <aside>
              <div className="bg-bianco-sezione rounded-sm p-10">
                <div className="flex flex-col gap-10">
                  <div className="flex gap-4 items-start">
                    <Phone size={24} strokeWidth={1.5} color="#6B0020" className="flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-barlow font-semibold text-[15px] text-testo-chiaro mb-1">
                        Telefono
                      </p>
                      <a
                        href="tel:+393455665511"
                        className="font-barlow text-[16px] text-testo-chiaro hover:text-[#6B0020] transition-colors block"
                      >
                        +39 345 5665511
                      </a>
                      <p className="font-barlow-condensed text-[11px] tracking-[1px] uppercase text-[#6E6E73] mt-1">
                        Lun-Ven 9:00-18:00
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <Mail size={24} strokeWidth={1.5} color="#6B0020" className="flex-shrink-0 mt-1" />
                    <div className="min-w-0 flex-1">
                      <p className="font-barlow font-semibold text-[15px] text-testo-chiaro mb-1">
                        Email
                      </p>
                      <a
                        href="mailto:simona.buono@distribuzionedefibrillatori.com"
                        className="font-barlow text-[14px] text-testo-chiaro hover:text-[#6B0020] transition-colors block break-words"
                      >
                        simona.buono<wbr />@distribuzionedefibrillatori.com
                      </a>
                    </div>
                  </div>
                </div>

                <hr className="border-t border-[#E5E5E5] my-10" />

                <div>
                  <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73] mb-3">
                    Social
                  </p>
                  <div className="flex gap-4">
                    <a
                      href="https://www.linkedin.com/in/simona-buono-41654a82/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn di Simona Buono — Founder DDD"
                      className="text-[#6E6E73] hover:text-[#6B0020] transition-colors"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
}
