import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProofBar from "@/components/ProofBar";
import Problem from "@/components/Problem";
import Products from "@/components/Products";
import MedicalDirector from "@/components/MedicalDirector";
import Clients from "@/components/Clients";
import Founder from "@/components/Founder";
import Training from "@/components/Training";
import LeadMagnet from "@/components/LeadMagnet";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import ConsultationSteps from "@/components/ConsultationSteps";
import Rental from "@/components/Rental";
import Footer from "@/components/Footer";

export const revalidate = 60;


const SITE = SITE_URL;

export const metadata: Metadata = {
  title: "Defibrillatori per aziende e sport | Consulenza e noleggio",
  description:
    "Defibrillatori per aziende, società sportive, condomini e Comuni: consulenza, installazione, reti 4G e corsi BLSD. Noleggio da 32 €/mese.",
  alternates: { canonical: SITE },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Reti di cardioprotezione monitorate",
  provider: { "@type": "Organization", name: "Distribuzione Defibrillatori" },
  areaServed: { "@type": "Country", name: "Italia" },
  description:
    "Consulenza, vendita, noleggio operativo e installazione di defibrillatori, con reti di cardioprotezione monitorate e formazione BLSD accreditata.",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <Navbar variant="light" />
      <main>
      <Hero />
      <ProofBar />
      <Clients />
      <ConsultationSteps />
      <Problem />
      <Products />
      <Rental />
      <Founder />
      <MedicalDirector />
      <Training />
      <LeadMagnet />
      <Testimonials />
      <FinalCTA />
      <FAQ />
      </main>
      <Footer />
    </>
  );
}
