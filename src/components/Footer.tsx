"use client";

import Image from "next/image";

declare global {
  interface Window {
    Cookiebot?: { show?: () => void; renew?: () => void };
  }
}

const footerColumns = [
  {
    title: "Defibrillatori",
    links: [
      { label: "Semiautomatico 360 joule", href: "/defibrillatori/beneheart-c1" },
      { label: "Con 4G e monitoraggio", href: "/defibrillatori/beneheart-c1-4g" },
      { label: "Completamente automatico", href: "/defibrillatori/clark-pro" },
      { label: "Noleggio operativo", href: "/noleggio-defibrillatore" },
    ],
  },
  {
    title: "Informazioni",
    links: [
      { label: "Chi siamo", href: "/chi-siamo" },
      { label: "Formazione", href: "/formazione" },
      { label: "Blog", href: "/blog" },
      { label: "Direzione sanitaria", href: "/chi-siamo" },
    ],
  },
  {
    title: "Contatti",
    links: [
      { label: "simona.buono@distribuzionedefibrillatori.com", href: "mailto:simona.buono@distribuzionedefibrillatori.com" },
      { label: "+39 345 5665511", href: "tel:+393455665511" },
      { label: "Cagliari, Sardegna", href: "/defibrillatori-sardegna" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-nero-hero pt-16 pb-8">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 mb-16">
          {/* Logo */}
          <div className="md:w-1/4">
            <Image
              src="/logo.png?v=4"
              alt="Distribuzione Defibrillatori"
              width={140}
              height={40}
              className="h-10"
              style={{ width: "auto" }}
            />
            {/* Loghi accreditamento — colori originali, nessun filtro */}
            <div className="flex items-center gap-3 mt-6">
              <Image
                src="/logo_IRComunita.png"
                alt="IRComunità"
                width={120}
                height={64}
                className="h-14 w-auto object-contain"
                style={{ maxHeight: "56px" }}
                unoptimized
              />
              <Image
                src="/logo_TiFormo.png"
                alt="TiFormo"
                width={120}
                height={56}
                className="h-12 w-auto object-contain"
                style={{ maxHeight: "48px" }}
                unoptimized
              />
            </div>
          </div>

          {/* Columns */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-10">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h4 className="font-barlow-condensed font-semibold text-[12px] text-white tracking-[1px] uppercase mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.href ? (
                        <a
                          href={link.href}
                          className="font-barlow text-[14px] text-grigio-titanio-light hover:text-white transition-colors duration-300"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <span className="font-barlow text-[14px] text-grigio-titanio-light">
                          {link.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row md:justify-between md:items-center gap-3">
          <p className="font-barlow-condensed text-[11px] tracking-[0.5px] uppercase text-grigio-titanio-light">
            Distribuzione Defibrillatori S.r.l. &mdash; Via Carloforte 60, 09123 Cagliari (CA) &mdash; P.IVA e C.F. 04225360926 &mdash; PEC distribuzionedefibrillatorisrl@pecimprese.it
          </p>
          <div className="flex gap-6 flex-shrink-0 flex-wrap">
            <a href="/privacy-policy" className="font-barlow-condensed text-[11px] tracking-[0.5px] uppercase text-grigio-titanio-light hover:text-white transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="/cookie-policy" className="font-barlow-condensed text-[11px] tracking-[0.5px] uppercase text-grigio-titanio-light hover:text-white transition-colors duration-300">
              Cookie Policy
            </a>
            <button
              type="button"
              onClick={() => window.Cookiebot?.renew?.()}
              className="font-barlow-condensed text-[11px] tracking-[0.5px] uppercase text-grigio-titanio-light hover:text-white transition-colors duration-300 cursor-pointer"
            >
              Gestisci preferenze cookie
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
