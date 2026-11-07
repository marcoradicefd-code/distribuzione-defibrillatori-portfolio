import WhatsAppIcon from "@/components/WhatsAppIcon";
import { RENTAL_FROM, whatsappUrl } from "@/lib/site-config";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-nero-hero">
      {/* Video background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/video_hero_home_poster.jpg"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ backgroundColor: "#0A0A0A", objectPosition: "center 75%" }}
      >
        <source src="/video_hero_home.mp4" type="video/mp4" />
      </video>

      {/* Gradient overlay */}
      <div
        aria-hidden
        className="absolute inset-0 z-[5] pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.1) 70%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-end pt-28">
        <div className="w-full max-w-5xl mx-auto px-6 lg:px-12 pb-24 md:pb-[120px] text-left">
          <p
            className="font-barlow font-semibold text-[22px] md:text-[28px] text-white/85 tracking-[-0.02em] mb-3 animate-fade-in-up"
            style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
          >
            La vita non aspetta.
          </p>

          <h1
            className="font-barlow font-bold text-[32px] md:text-[50px] text-white tracking-[-0.03em] leading-[1.08] mb-6 animate-fade-in-up max-w-4xl"
            style={{ animationDelay: "0.1s", textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
          >
            Defibrillatori per condomini, aziende, società sportive e Pubbliche Amministrazioni.
            <span className="block mt-3 md:mt-5">A ognuno il suo, secondo la normativa.</span>
          </h1>

          <p
            className="text-white/90 text-base md:text-lg max-w-2xl mb-10 animate-fade-in-up"
            style={{ animationDelay: "0.2s", textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
          >
            Ti supportiamo nella scelta del defibrillatore adatto alle tue esigenze, con la
            consulenza di <strong className="text-white font-semibold">Simona Buono</strong>.
            Acquisto o{" "}
            <strong className="text-white font-semibold">noleggio a partire da {RENTAL_FROM}/mese + IVA</strong>.
            <br />
            Per i Comuni, <strong className="text-white font-semibold">reti di defibrillatori con 4G</strong>{" "}
            monitorati a distanza.
          </p>

          <div
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <a
              href="/consulenza"
              className="inline-block bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-3.5 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.3)]"
            >
              Prenota la consulenza
            </a>
            <a
              href={whatsappUrl("Ciao Simona, vorrei una consulenza sui defibrillatori.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white font-barlow font-semibold text-[15px] px-6 py-3.5 rounded-sm border border-white/60 hover:bg-white hover:text-[#1D1D1F] hover:-translate-y-px transition-all duration-300"
            >
              <WhatsAppIcon size={18} className="text-[#4CC27E]" />
              Scrivi a Simona su WhatsApp
            </a>
          </div>

          <p
            className="mt-6 font-barlow-condensed text-[12px] tracking-[1px] uppercase text-white/65 animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            16 anni di esperienza · Direzione sanitaria Prof. Maurizio Cecchini
          </p>
        </div>
      </div>
    </section>
  );
}
