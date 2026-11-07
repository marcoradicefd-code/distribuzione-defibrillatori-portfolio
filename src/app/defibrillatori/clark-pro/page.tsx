import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Image from "next/image";
import { Zap, Mail, HeartPulse, BatteryFull, Cable, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import ProductHero from "@/components/ProductHero";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";


const SITE = SITE_URL;
const URL_PATH = `${SITE}/defibrillatori/clark-pro`;
const OG_IMAGE = `${SITE}/clark_pro/clark-pro-og.jpg`;

export const metadata: Metadata = {
  title: "Defibrillatore completamente automatico con 4G integrato",
  description:
    "Defibrillatore completamente automatico con connettività 4G: autotest e report settimanale automatici, elettrodi universali adulto e pediatrico. Consulenza dedicata.",
  alternates: { canonical: URL_PATH },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Defibrillatore completamente automatico con 4G integrato",
    description:
      "Completamente automatico, connettività 4G integrata: autotest giornaliero e report settimanale automatici. Elettrodi universali adulto e pediatrico.",
    siteName: "Distribuzione Defibrillatori",
    images: [
      {
        url: OG_IMAGE,
        secureUrl: OG_IMAGE,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Defibrillatore completamente automatico con 4G integrato",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE],
  },
};

const productImages = [
  "/clark_pro/clark-pro-hero.webp",
  "/clark_pro/clark-pro-aperto.webp",
  "/clark_pro/clark-pro-in-teca.webp",
];

const productImageAlts = [
  "Defibrillatore completamente automatico chiuso, con connettività 4G integrata",
  "Defibrillatore automatico aperto, con elettrodi preconnessi e istruzioni d'uso a vista",
  "Defibrillatore automatico installato in una teca da interno",
];

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${URL_PATH}#service`,
  name: "Defibrillatore completamente automatico con 4G",
  serviceType: "Fornitura e installazione di defibrillatori (DAE)",
  description:
    "Fornitura, installazione e assistenza di un defibrillatore completamente automatico con 4G integrato: autotest giornaliero, report settimanale automatico, elettrodi universali adulto e pediatrico, garanzia 7 anni.",
  image: productImages.map((p) => `${SITE}${p}`),
  url: URL_PATH,
  provider: { "@id": `${SITE}/#organization` },
  areaServed: { "@type": "Country", name: "Italia" },
};

const features = [
  {
    title: "Completamente automatico",
    desc: "Analizza il ritmo ed eroga la scarica senza che l'operatore debba decidere o premere nulla.",
  },
  {
    title: "Connettività 4G integrata",
    desc: "Autotest giornaliero e report settimanale trasmessi in automatico, senza rete Wi-Fi da configurare.",
  },
  {
    title: "Registro di verifica automatico",
    desc: "Il report settimanale documenta la verifica periodica prevista dalla normativa.",
  },
  {
    title: "Elettrodi universali adulto e pediatrico",
    desc: "Una sola coppia preconnessa: si passa alla modalità pediatrica con un pulsante. Un solo ricambio da tenere a magazzino.",
  },
  {
    title: "Guida vocale italiano e inglese",
    desc: "Commutabile in tempo reale. Tre passaggi guidati, dagli elettrodi al massaggio cardiaco.",
  },
  {
    title: "Si porta con una mano",
    desc: "1,3 kg, 21 × 21 × 7,5 cm, maniglia integrata.",
  },
];

const certifications = [
  "CE",
  "MDR Regolamento UE 2017/745",
  "IP54",
  "IEC 60601-1",
  "IEC 60601-1-11",
  "IEC 60601-2-4",
];

const specs = [
  { label: "Dimensioni", value: "21 × 21 × 7,5 cm" },
  { label: "Peso", value: "1,3 kg (batteria ed elettrodi inclusi)" },
  { label: "Onda", value: "Bifasica esponenziale troncata, compensata sull'impedenza" },
  { label: "Energia", value: "150 J adulto · 50 J pediatrico, costante" },
  { label: "Impedenza paziente", value: "25 – 175 ohm" },
  { label: "Tempo di scarica", value: "inferiore a 8 secondi" },
  { label: "Soglia di asistolia", value: "inferiore a 0,2 mV" },
  { label: "Memoria ECG", value: "90 minuti" },
  { label: "Batteria", value: "litio 18 V, almeno 50 scariche" },
  { label: "Autonomia in standby", value: "4 anni stimati" },
  { label: "Elettrodi", value: "universali adulto/pediatrico, preconnessi" },
  { label: "Sostituzione elettrodi", value: "ogni 30 mesi o dopo l'uso" },
  { label: "Protezione", value: "IP54" },
  { label: "Temperatura operativa", value: "da 0 °C a 40 °C" },
  { label: "Umidità relativa", value: "20 – 80% senza condensa" },
  { label: "Connettività", value: "4G integrata · porta USB" },
  { label: "Autotest", value: "giornaliero, report ogni 7 giorni" },
  { label: "Garanzia dispositivo", value: "7 anni" },
  { label: "Produzione", value: "progettato e prodotto in Francia" },
];

export default function ClarkPro() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Completamente automatico", url: URL_PATH },
        ]}
      />
      <Navbar logo="negative" />

      <main>
      {/* Hero */}
      <ProductHero
        eyebrow="Defibrillatore automatico esterno"
        title="Defibrillatore completamente automatico"
        images={productImages}
        imageAlts={productImageAlts}
        features={features}
      />

      {/* Completamente automatico */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-14 items-start">
            <div className="md:col-span-3">
              <p className="eyebrow text-[#6E6E73] mb-4">Completamente automatico</p>
              <h2 className="font-barlow font-semibold text-[32px] md:text-[42px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-6">
                Nessuna decisione da prendere.
              </h2>
              <div className="font-barlow text-[17px] text-[#6E6E73] leading-[1.7] space-y-5 max-w-[620px]">
                <p>
                  Chi trova una persona a terra è quasi sempre una persona comune, sotto
                  stress, spesso al primo soccorso della sua vita. Questo defibrillatore è pensato
                  esattamente per quel momento: <strong>analizza il ritmo cardiaco ed eroga
                  la scarica da solo</strong>, senza che l&apos;operatore debba valutare
                  nulla né premere un pulsante di scarica.
                </p>
                <p>
                  La guida vocale accompagna il soccorritore in tre passaggi, dagli
                  elettrodi al massaggio cardiaco — in italiano o in inglese, commutabile
                  in tempo reale.
                </p>
              </div>
            </div>
            <div className="md:col-span-2">
              <div className="bg-[#F5F5F7] rounded-sm p-8 border-l-4 border-[#6B0020]">
                <Zap size={32} strokeWidth={1.5} color="#6B0020" />
                <p className="font-barlow font-semibold text-[20px] text-[#1D1D1F] leading-tight mt-5 mb-3">
                  Analizza ed eroga da solo.
                </p>
                <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed">
                  Riconosce il ritmo defibrillabile ed eroga la scarica automaticamente.
                  Nessun pulsante di scarica da premere.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registro automatico — sezione centrale */}
      <section className="bg-[#F5F5F7] py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
            <div>
              <p className="eyebrow text-[#6B0020] mb-4">Conformità</p>
              <h2 className="font-barlow font-semibold text-[32px] md:text-[42px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-6">
                Il registro settimanale si compila da solo.
              </h2>
              <div className="font-barlow text-[17px] text-[#6E6E73] leading-[1.7] space-y-5">
                <p>
                  Il decreto del 24 luglio 2023, attuativo della Legge 116/2021, chiede
                  di annotare lo stato del DAE{" "}
                  <strong>con frequenza minima settimanale</strong>{" "}
                  e indica come auspicabile l&apos;impiego di dispositivi con
                  connettività integrata e telecontrollo.
                </p>
                <p>
                  Il defibrillatore esegue l&apos;autotest ogni giorno, lo trasmette in 4G e ne
                  conserva la prova: il registro esiste senza che nessuno lo compili.
                </p>
                <p className="text-[15px]">
                  La nomina del responsabile resta in capo a chi installa il dispositivo:
                  il defibrillatore produce la documentazione che quel registro richiede, non
                  sostituisce l&apos;obbligo.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-sm p-8 border border-[#E5E5E5]">
              <Mail size={48} strokeWidth={1.5} color="#6B0020" />
              <p className="font-barlow-condensed text-[11px] tracking-[1px] uppercase text-[#6E6E73] mt-6 mb-2">
                Report settimanale
              </p>
              <p className="font-barlow font-semibold text-[22px] text-[#1D1D1F] leading-tight mb-3">
                È la e-mail che fa fede.
              </p>
              <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed mb-6">
                Ogni sette giorni arriva il report che certifica funzionamento, carica
                della batteria e scadenza degli elettrodi. Si archivia e costituisce la
                prova documentale della verifica periodica. Guasti e scadenze vengono
                segnalati appena rilevati.
              </p>
              <div className="border-t border-[#E5E5E5] pt-5 space-y-4">
                <div>
                  <p className="font-barlow font-semibold text-[14px] text-[#1D1D1F] mb-0.5">App</p>
                  <p className="font-barlow text-[13px] text-[#6E6E73] leading-relaxed">
                    Stato del dispositivo e data dell&apos;ultimo autotest sullo
                    smartphone del responsabile.
                  </p>
                </div>
                <div>
                  <p className="font-barlow font-semibold text-[14px] text-[#1D1D1F] mb-0.5">Dashboard</p>
                  <p className="font-barlow text-[13px] text-[#6E6E73] leading-relaxed">
                    Per chi gestisce più dispositivi: tutti i DAE in una pagina, registro
                    dei report scaricabile.
                  </p>
                </div>
              </div>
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
              <HeartPulse size={24} strokeWidth={1.5} color="#6B0020" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-barlow font-semibold text-[15px] text-[#1D1D1F] mb-1">
                  Defibrillatore automatico
                </p>
                <p className="font-barlow text-[13px] text-[#6E6E73]">
                  1,3 kg, maniglia integrata, pronto all&apos;uso.
                </p>
              </div>
            </div>
            <div className="bg-[#F5F5F7] rounded-sm p-6 border border-[#E5E5E5] flex gap-4 items-start">
              <BatteryFull size={24} strokeWidth={1.5} color="#6B0020" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-barlow font-semibold text-[15px] text-[#1D1D1F] mb-1">
                  Batteria al litio
                </p>
                <p className="font-barlow text-[13px] text-[#6E6E73]">
                  18 V, autonomia stimata 4 anni in standby.
                </p>
              </div>
            </div>
            <div className="bg-[#F5F5F7] rounded-sm p-6 border border-[#E5E5E5] flex gap-4 items-start">
              <Cable size={24} strokeWidth={1.5} color="#6B0020" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-barlow font-semibold text-[15px] text-[#1D1D1F] mb-1">
                  1 coppia di elettrodi universali adulto/pediatrico preconnessi
                </p>
                <p className="font-barlow text-[13px] text-[#6E6E73]">
                  Modalità pediatrica con selettore. Sostituzione ogni 30 mesi o dopo l&apos;uso.
                </p>
              </div>
            </div>
            <div className="bg-[#F5F5F7] rounded-sm p-6 border border-[#E5E5E5] flex gap-4 items-start">
              <BookOpen size={24} strokeWidth={1.5} color="#6B0020" className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-barlow font-semibold text-[15px] text-[#1D1D1F] mb-1">
                  Guida rapida e manuale
                </p>
                <p className="font-barlow text-[13px] text-[#6E6E73]">
                  Istruzioni per installazione e primo utilizzo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Installazione e accessori */}
      <section className="bg-[#F5F5F7] py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
            <div>
              <p className="eyebrow text-[#6E6E73] mb-4">Installazione e accessori</p>
              <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-6">
                Ogni posizione, la sua configurazione.
              </h2>
              <div className="font-barlow text-[17px] text-[#6E6E73] leading-[1.7] space-y-5 mb-10">
                <p>
                  Supporto a parete, teca esterna riscaldata, borsa di trasporto e trainer
                  per la formazione. Per l&apos;installazione in ambienti interni è
                  disponibile la <strong>teca IN</strong> con allarme di apertura, come
                  nella foto.
                </p>
                <p>
                  La configurazione giusta — teca, segnaletica, supporti — viene definita
                  in consulenza in base alla posizione e alla normativa di riferimento.
                </p>
              </div>
              <a
                href="/consulenza"
                className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-10 py-3.5 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
              >
                Richiedi consulenza personalizzata
              </a>
            </div>
            <div className="flex justify-center">
              <Image
                src="/clark_pro/clark-pro-in-teca.webp"
                alt="Defibrillatore automatico installato in una teca da interno con allarme di apertura"
                width={800}
                height={1134}
                className="w-full max-w-[400px] h-auto"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      {/* Certificazioni */}
      <section className="bg-white py-20 md:py-[120px]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6E6E73] mb-4">Certificazioni</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[38px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-12">
            Conformità europea.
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

      {/* Un solo elettrodo */}
      <section className="bg-[#F5F5F7] py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="eyebrow text-[#6B0020] mb-4">Un solo ricambio</p>
          <h2 className="font-barlow font-semibold text-[32px] md:text-[42px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-8 max-w-3xl">
            Un solo elettrodo per adulto e pediatrico.
          </h2>
          <div className="font-barlow text-[17px] text-[#6E6E73] leading-[1.7] space-y-5 max-w-[760px] mb-12">
            <p>
              Gli elettrodi di questo defibrillatore sono universali e preconnessi: la stessa coppia
              copre paziente adulto e pediatrico, con un selettore a pulsante per cambiare
              modalità. Per chi gestisce il dispositivo significa una sola referenza da
              acquistare, una sola scorta da stoccare, una sola scadenza da monitorare.
            </p>
            <p>
              La sostituzione è prevista ogni 30 mesi o dopo l&apos;uso — e la scadenza
              compare nel report settimanale, quindi non va ricordata a memoria.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
              <p className="font-barlow font-bold text-[48px] md:text-[56px] text-[#6B0020] leading-none mb-3 tracking-[-0.02em]">
                1
              </p>
              <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73]">
                coppia di elettrodi per tutti
              </p>
            </div>
            <div className="bg-white border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
              <p className="font-barlow font-bold text-[48px] md:text-[56px] text-[#6B0020] leading-none mb-3 tracking-[-0.02em]">
                30 mesi
              </p>
              <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73]">
                intervallo di sostituzione
              </p>
            </div>
            <div className="bg-white border border-[#E5E5E5] p-8" style={{ borderRadius: "2px" }}>
              <p className="font-barlow font-bold text-[48px] md:text-[56px] text-[#6B0020] leading-none mb-3 tracking-[-0.02em]">
                7 anni
              </p>
              <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73]">
                garanzia sul dispositivo
              </p>
            </div>
          </div>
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
          <ContactForm formSource="clark-pro" />
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
}
