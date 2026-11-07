"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const shadow = { textShadow: "0 2px 8px rgba(0,0,0,0.5)" };

export default function Founder() {
  const ref = useScrollAnimation();

  return (
    <section
      id="missione"
      ref={ref}
      className="relative w-full h-screen overflow-hidden bg-nero-hero"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ backgroundColor: "#0A0A0A" }}
      >
        <source src="/video_hero_simona.mp4" type="video/mp4" />
      </video>

      <div
        aria-hidden
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.1) 70%, transparent 100%)",
        }}
      />

      <div className="absolute bottom-0 left-0 right-0 z-[2] scroll-fade">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 pb-24 text-left">
          <h2
            className="font-barlow font-semibold text-[36px] md:text-[48px] text-white leading-[1.1] tracking-[-0.03em] mb-6 max-w-3xl"
            style={shadow}
          >
            Una missione nata dall&apos;8 marzo 2017.
          </h2>
          <p
            className="font-barlow text-[17px] text-white leading-[1.6] max-w-[600px]"
            style={shadow}
          >
            Simona Buono, cagliaritana, 16 anni di esperienza nel settore. DDD non &egrave; solo
            vendita: consulenza, formazione, burocrazia semplificata. Crea reti di
            cardioprotezione monitorate e segue ogni cliente di persona, dalla scelta alla
            formazione.
          </p>
          <a
            href="/chi-siamo"
            className="inline-block mt-6 bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-3 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300"
            style={shadow}
          >
            Chi siamo &#8250;
          </a>
        </div>
      </div>
    </section>
  );
}
