import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import NewsletterForm from "./NewsletterForm";

const SITE = SITE_URL;
const URL_PATH = `${SITE}/newsletter`;

export const metadata: Metadata = {
  title: "Newsletter | Distribuzione Defibrillatori",
  description:
    "Aggiornamenti normativi sulla cardioprotezione, obblighi di legge e manutenzione del DAE. Una email al mese, senza spam.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Newsletter | Distribuzione Defibrillatori",
    description:
      "Aggiornamenti normativi sulla cardioprotezione, obblighi di legge e manutenzione del DAE. Una email al mese, senza spam.",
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

export default function NewsletterPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Newsletter", url: URL_PATH },
        ]}
      />
      <Navbar variant="dark" logo="negative" />

      <main>
        {/* Header */}
        <section className="bg-bianco-sezione pt-32 pb-12 md:pt-40 md:pb-16">
          <div className="max-w-3xl mx-auto px-6">
            <p className="eyebrow text-[#6B0020] mb-4">Newsletter</p>
            <h1 className="font-barlow font-semibold text-[36px] md:text-[44px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-5">
              Resta aggiornato sulla cardioprotezione.
            </h1>
            <p className="font-barlow text-[17px] text-[#3D3D40] leading-[1.7] max-w-[640px]">
              Una email al mese con quello che serve sapere: aggiornamenti
              normativi sulla cardioprotezione, obblighi di legge per aziende,
              strutture e pubbliche amministrazioni, scadenze e buone pratiche
              di manutenzione del DAE. Niente spam.
            </p>
          </div>
        </section>

        {/* Form */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-xl mx-auto px-6">
            <NewsletterForm />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
