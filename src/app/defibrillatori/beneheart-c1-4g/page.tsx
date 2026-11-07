import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import { Zap, ShieldCheck, Package, Radio } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import ProductHero from "@/components/ProductHero";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";


const SITE = SITE_URL;
const URL_PATH = `${SITE}/defibrillatori/beneheart-c1-4g`;

export const metadata: Metadata = {
  title:
    "Defibrillatore 4G con monitoraggio remoto per Comuni e reti",
  description:
    "Defibrillatore semiautomatico con SIM 4G e monitoraggio remoto di batteria ed elettrodi. Contratto 8 anni incluso. Ideale per Comuni e reti di DAE.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Defibrillatore 4G con monitoraggio remoto",
    description:
      "SIM 4G preattivata, monitoraggio remoto, contratto 8 anni incluso. Garanzia 8 anni.",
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

const productImages = [
  "/C1_4G/defibrillatore-semiautomatico-mindray-beneheart-c1-connessione-4g-01.png",
  "/C1_4G/defibrillatore-semiautomatico-mindray-beneheart-c1-connessione-4g-02.png",
  "/C1_4G/defibrillatore-semiautomatico-mindray-beneheart-c1-connessione-4g-03.png",
];

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${URL_PATH}#service`,
  name: "Defibrillatore con 4G e monitoraggio remoto",
  serviceType: "Fornitura e installazione di defibrillatori (DAE)",
  description:
    "Fornitura, installazione e monitoraggio remoto di defibrillatori semiautomatici con SIM 4G: stato di batteria ed elettrodi controllato a distanza, contratto 8 anni incluso. Ideale per Comuni e reti di DAE.",
  image: productImages.map((p) => `${SITE}${p}`),
  url: URL_PATH,
  provider: { "@id": `${SITE}/#organization` },
  areaServed: { "@type": "Country", name: "Italia" },
};

const features = [
  { title: "Design compatto e leggero", desc: "Solo 2 kg. Dimensioni: 21 × 28,6 × 7,8 cm" },
  { title: "Tecnologia Bifasica BTE a piena potenza", desc: "Onda esponenziale tronca con compensazione di impedenza. Efficace anche su torace sovrappeso, obesi, disidratati." },
  { title: "Connettività 4G integrata", desc: "SIM preattivata con contratto 8 anni incluso" },
  { title: "Monitoraggio remoto 24/7", desc: "Piattaforma di monitoraggio: controlla stato batteria, elettrodi e funzionamento da remoto" },
  { title: "Guida vocale intelligente", desc: "Messaggi vocali e spia luminosa guidano il soccorritore passo dopo passo" },
  { title: "Resistenza estrema", desc: "Test d’impatto da 1,5 m. Protezione IP55 contro acqua e polvere" },
];

const certifications = [
  "EN 1789 Autoambulanze",
  "EN 13718-1:2014 Ambulanze aeree",
  "IEC 60601-1-12",
  "RTCA DO-160G Aviazione civile",
  "MIL-STD-810G Ambito militare",
  "MIL-STD-461F EMC militare",
  "IP55",
];

const specs = [
  { label: "Dimensioni", value: "21,0 × 28,6 × 7,8 cm" },
  { label: "Peso", value: "2 kg (batteria inclusa)" },
  { label: "Temperatura operativa", value: "da -5°C a +50°C" },
  { label: "Pressione", value: "da 57,0 a 106,2 kPa (fino a 4.575 m)" },
  { label: "Protezione", value: "IP55" },
  { label: "Connettività", value: "SIM 4G preattivata" },
  { label: "Monitoraggio", value: "Piattaforma remota, contratto 8 anni incluso" },
  { label: "Memoria ECG", value: "fino a 5 ore" },
  { label: "Pazienti memorizzabili", value: "500 pazienti" },
  { label: "Pazienti memorizzati", value: "20 pazienti" },
  { label: "Garanzia dispositivo", value: "8 anni — la più estesa del mercato" },
  { label: "Colori disponibili", value: "blu, rosso" },
];

export default function BeneHeartC14G() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Con 4G e monitoraggio remoto", url: URL_PATH },
        ]}
      />
      <Navbar logo="negative" />

      <main>
      {/* Hero */}
      <ProductHero
        eyebrow="Defibrillatore semiautomatico"
        title="Defibrillatore con 4G e monitoraggio remoto"
        images={productImages}
        imageScale={1.35}
        features={features}
      />

      {/* Potenza reale */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-14 items-start">
            <div className="md:col-span-3">
              <p className="eyebrow text-[#6E6E73] mb-4">Differenziante</p>
              <h2 className="font-barlow font-semibold text-[32px] md:text-[42px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-6">
                Potenza reale, non standard minimi.
              </h2>
              <div className="font-barlow text-[17px] text-[#6E6E73] leading-[1.7] space-y-5 max-w-[620px]">
                <p>
                  Molti DAE in commercio rispettano gli standard europei <strong>minimi</strong>:
                  funzionano su corpi &laquo;standard&raquo;, ma non su torace sovrappeso,
                  obesi o pazienti disidratati. In quei casi, la scarica depotenziata
                  semplicemente non basta.
                </p>
                <p>
                  Questo defibrillatore eroga <strong>potenza reale</strong>: una scarica bifasica
                  BTE con compensazione di impedenza, pensata per funzionare davvero sulla
                  varietà di corpi reali che un soccorritore può incontrare.
                </p>
                <p>
                  Questa è la differenza tra rispettare un obbligo di legge e salvare davvero
                  una vita.
                </p>
              </div>
            </div>
            <div className="md:col-span-2">
              <div className="bg-[#F5F5F7] rounded-sm p-8 border-l-4 border-[#6B0020]">
                <Zap size={32} strokeWidth={1.5} color="#6B0020" />
                <p className="font-barlow font-semibold text-[20px] text-[#1D1D1F] leading-tight mt-5 mb-3">
                  Bifasica BTE, piena potenza.
                </p>
                <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed">
                  Onda esponenziale tronca con compensazione automatica di impedenza —
                  ottimizza la scarica in base al paziente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Monitoraggio 4G */}
      <section className="bg-[#F5F5F7] py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
            <div>
              <p className="eyebrow text-[#6E6E73] mb-4">Monitoraggio 24/7</p>
              <h2 className="font-barlow font-semibold text-[32px] md:text-[42px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-6">
                Sempre pronto. Sempre controllato.
              </h2>
              <div className="font-barlow text-[17px] text-[#6E6E73] leading-[1.7] space-y-5">
                <p>
                  SIM 4G preattivata e piattaforma di monitoraggio remoto: batteria, elettrodi e stato
                  del dispositivo monitorati da remoto 24 ore su 24, con contratto 8 anni
                  incluso.
                </p>
                <p>
                  Ideale per Pubblica Amministrazione e reti di cardioprotezione diffuse sul
                  territorio — zero controlli manuali, zero dimenticanze.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-sm p-8 border border-[#E5E5E5] flex flex-col items-start">
              <Radio size={48} strokeWidth={1.5} color="#6B0020" />
              <p className="font-barlow-condensed text-[11px] tracking-[1px] uppercase text-[#6E6E73] mt-6 mb-2">
                Monitoraggio remoto
              </p>
              <p className="font-barlow font-semibold text-[22px] text-[#1D1D1F] leading-tight mb-3">
                Contratto 8 anni incluso.
              </p>
              <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed">
                Monitoraggio remoto, notifiche automatiche, sostituzione consumabili e
                reporting di conformità — tutto integrato.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bando INAIL */}
      <section className="bg-[#6B0020] py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-14 items-center">
            <div className="md:col-span-3">
              <p className="eyebrow text-white/70 mb-4">Opportunità</p>
              <h2 className="font-barlow font-semibold text-[32px] md:text-[44px] text-white leading-[1.1] tracking-[-0.03em] mb-6">
                Bando INAIL: fino al 65% a fondo perduto.
              </h2>
              <p className="font-barlow text-[17px] text-white/85 leading-[1.7] max-w-[620px] mb-8">
                Il bando INAIL mette a disposizione 600 milioni di euro per investimenti in
                sicurezza. I defibrillatori rientrano tra le spese finanziabili fino al 65% a
                fondo perduto. Ti guidiamo nella richiesta.
              </p>
              <a
                href="#cta-finale"
                className="inline-block bg-white text-[#6B0020] font-barlow font-semibold text-[15px] px-8 py-3 rounded-sm border-2 border-white hover:bg-transparent hover:text-white hover:-translate-y-px transition-all duration-300"
              >
                Richiedi consulenza sul bando
              </a>
            </div>
            <div className="md:col-span-2 grid grid-cols-2 gap-5">
              <div className="bg-white/10 rounded-sm p-6 border border-white/15 text-center">
                <p className="font-barlow font-bold text-[42px] md:text-[52px] text-white leading-none mb-2">
                  65%
                </p>
                <p className="font-barlow-condensed text-[11px] tracking-[1px] uppercase text-white/70">
                  a fondo perduto
                </p>
              </div>
              <div className="bg-white/10 rounded-sm p-6 border border-white/15 text-center">
                <p className="font-barlow font-bold text-[42px] md:text-[52px] text-white leading-none mb-2">
                  600M
                </p>
                <p className="font-barlow-condensed text-[11px] tracking-[1px] uppercase text-white/70">
                  fondi disponibili
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nella confezione */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6E6E73] mb-4">Nella confezione</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-12">
            Tutto incluso, pronto all&apos;uso.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#F5F5F7] rounded-sm p-6 border border-[#E5E5E5] flex gap-4 items-start">
              <Package size={24} strokeWidth={1.5} color="#6B0020" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-barlow font-semibold text-[15px] text-[#1D1D1F] mb-1">
                  1 coppia elettrodi monouso Adulto/Pediatrico con auto-ID
                </p>
                <p className="font-barlow text-[13px] text-[#6E6E73]">
                  Sostituzione garantita per 5 anni.
                </p>
              </div>
            </div>
            <div className="bg-[#F5F5F7] rounded-sm p-6 border border-[#E5E5E5] flex gap-4 items-start">
              <Package size={24} strokeWidth={1.5} color="#6B0020" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-barlow font-semibold text-[15px] text-[#1D1D1F] mb-1">
                  1 batteria Li-MnO2 4200mAh monouso
                </p>
                <p className="font-barlow text-[13px] text-[#6E6E73]">
                  Sostituzione garantita per 5 anni.
                </p>
              </div>
            </div>
            <div className="bg-[#F5F5F7] rounded-sm p-6 border border-[#E5E5E5] flex gap-4 items-start">
              <Package size={24} strokeWidth={1.5} color="#6B0020" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-barlow font-semibold text-[15px] text-[#1D1D1F] mb-1">
                  SIM 4G preattivata + contratto di monitoraggio
                </p>
                <p className="font-barlow text-[13px] text-[#6E6E73]">
                  8 anni di connettività e monitoraggio inclusi.
                </p>
              </div>
            </div>
            <div className="bg-[#F5F5F7] rounded-sm p-6 border border-[#E5E5E5] flex gap-4 items-start">
              <Package size={24} strokeWidth={1.5} color="#6B0020" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-barlow font-semibold text-[15px] text-[#1D1D1F] mb-1">
                  Configurazione accessori su misura
                </p>
                <p className="font-barlow text-[13px] text-[#6E6E73]">
                  Teca, segnaletica e supporti definiti in consulenza.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accessori — ridotto */}
      <section className="bg-[#F5F5F7] py-20 md:py-[120px]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="eyebrow text-[#6E6E73] mb-4">Configurazione completa</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-6">
            Ogni struttura, la sua configurazione.
          </h2>
          <p className="font-barlow text-[17px] text-[#6E6E73] leading-[1.7] mb-10">
            Ogni defibrillatore viene fornito con la configurazione ottimale in base alla tua
            normativa di riferimento: teca protettiva, zaino o borsa da trasporto, segnaletica,
            kit primo soccorso. Il contenuto esatto viene definito in consulenza.
          </p>
          <a
            href="/consulenza"
            className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-10 py-3.5 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
          >
            Richiedi consulenza personalizzata
          </a>
        </div>
      </section>

      {/* Certificazioni */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6E6E73] mb-4">Certificazioni</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-12">
            Standard internazionali.
          </h2>
          <div className="flex flex-wrap gap-3">
            {certifications.map((c) => (
              <span
                key={c}
                className="bg-[#F5F5F7] rounded-sm border border-[#E5E5E5] px-5 py-3 font-barlow text-[14px] text-[#1D1D1F]"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Differenza tecnica */}
      <section className="bg-[#F5F5F7] py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Differenza tecnica</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[42px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-8 max-w-3xl">
            Non tutti i defibrillatori sono uguali.
          </h2>
          <div className="font-barlow text-[17px] text-[#6E6E73] leading-[1.7] space-y-5 max-w-[760px] mb-12">
            <p>
              I dispositivi utilizzati nei nostri progetti erogano fino a 360 Joule. Questo
              significa efficacia anche su toraci difficili — pazienti obesi, atleti con massa
              muscolare elevata, anziani con torace rigido. Molti defibrillatori entry-level si
              fermano a 200-300 Joule: sufficienti in laboratorio, insufficienti nella realtà.
            </p>
            <p>
              La defibrillazione è un atto medico-tecnico in cui il margine tra successo e
              fallimento si misura in millisecondi e in Joule. Dotarsi del minimo previsto dalla
              normativa è una strategia rischiosa: la tua responsabilità si misura
              sull&apos;esito, non sulla conformità formale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
              <p className="font-barlow font-bold text-[48px] md:text-[56px] text-[#6B0020] leading-none mb-3 tracking-[-0.02em]">
                360 J
              </p>
              <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73]">
                Energia massima erogabile
              </p>
            </div>
            <div className="bg-white border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
              <p className="font-barlow font-bold text-[48px] md:text-[56px] text-[#6B0020] leading-none mb-3 tracking-[-0.02em]">
                5 anni
              </p>
              <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73]">
                Durata consumabili
              </p>
            </div>
            <div className="bg-white border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
              <p className="font-barlow font-bold text-[48px] md:text-[56px] text-[#6B0020] leading-none mb-3 tracking-[-0.02em]">
                8 anni
              </p>
              <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73]">
                Garanzia totale
              </p>
            </div>
          </div>

          <blockquote className="border-l-4 border-[#6B0020] pl-6 italic font-barlow font-medium text-[20px] md:text-[24px] text-[#1D1D1F] leading-[1.5] max-w-[680px]">
            In emergenza non serve il minimo. Serve la massima efficacia.
          </blockquote>
        </div>
      </section>

      {/* Specifiche tecniche */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6E6E73] mb-4">Specifiche tecniche</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-12">
            I numeri del dispositivo.
          </h2>
          <div>
            {specs.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col sm:flex-row sm:items-center justify-between py-4 px-4 ${
                  i % 2 === 0 ? "bg-[#F5F5F7]" : "bg-white"
                } ${i === 0 ? "rounded-t-sm" : ""} ${i === specs.length - 1 ? "rounded-b-sm" : ""}`}
              >
                <span className="font-barlow font-semibold text-[14px] text-[#1D1D1F]">
                  {s.label}
                </span>
                <span className="font-barlow text-[14px] text-[#6E6E73]">{s.value}</span>
              </div>
            ))}
          </div>
          <p className="font-barlow text-[13px] text-[#6E6E73] italic mt-8">
            <ShieldCheck size={14} strokeWidth={2} color="#6B0020" className="inline mr-1.5 -mt-0.5" />
            Disponibile anche in <strong>noleggio operativo</strong>. Chiedi in consulenza.
          </p>
        </div>
      </section>

      {/* CTA finale */}
      <section id="cta-finale" className="bg-[#6B0020] py-20 md:py-[120px] scroll-mt-8 border-t border-white/10">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-barlow font-semibold text-[32px] md:text-[42px] text-white leading-[1.1] tracking-[-0.03em] mb-6">
            Proteggi il tuo spazio.
          </h2>
          <p className="font-barlow text-[17px] text-white/80 leading-[1.6] mb-10">
            Parla con Simona. Ti aiuta a scegliere la configurazione giusta per la tua struttura.
          </p>
          <ContactForm formSource="beneheart-c1-4g" />
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
}
