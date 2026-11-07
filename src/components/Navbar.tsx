"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const navLinks = [
  { label: "Consulenza", href: "/consulenza" },
  { label: "Noleggio", href: "/noleggio-defibrillatore" },
  { label: "Le Vie del Cuore", href: "/le-vie-del-cuore" },
  { label: "Chi siamo", href: "/chi-siamo" },
  { label: "Formazione", href: "/formazione" },
  { label: "Blog", href: "/blog" },
  { label: "Contatti", href: "/contatti" },
];

const products = [
  {
    label: "Semiautomatico 360 joule",
    href: "/defibrillatori/beneheart-c1",
    image: "/C1/defibrillatore-semiautomatico-mindray-beneheart-c1.png",
    imageScale: "scale-[1.6]",
    tags: ["Semiautomatico"],
  },
  {
    label: "Con 4G e monitoraggio remoto",
    href: "/defibrillatori/beneheart-c1-4g",
    image: "/C1_4G/defibrillatore-semiautomatico-mindray-beneheart-c1-connessione-4g-01.png",
    imageScale: "scale-[1.25]",
    tags: ["Semiautomatico", "4G"],
  },
  {
    label: "Completamente automatico",
    href: "/defibrillatori/clark-pro",
    image: "/clark_pro/clark-pro-hero.webp",
    imageScale: "scale-90",
    tags: ["Automatico", "4G"],
  },
];

const sectors = [
  { label: "Pubblica Amministrazione", href: "/pubblica-amministrazione" },
  { label: "Aziende", href: "/aziende" },
  { label: "Società Sportive", href: "/societa-sportive" },
  { label: "Condomini", href: "/condomini" },
  { label: "Trasporti", href: "/trasporti" },
  { label: "In Sardegna", href: "/defibrillatori-sardegna" },
];

type Group = "defibrillatori" | "settori";

const groups: { id: Group; label: string }[] = [
  { id: "defibrillatori", label: "Defibrillatori" },
  { id: "settori", label: "A chi ci rivolgiamo" },
];

type Variant = "light" | "dark";
type Logo = "standard" | "negative";

interface Props {
  variant?: Variant;
  logo?: Logo;
}

export default function Navbar({ variant = "dark", logo = "standard" }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<Group>("defibrillatori");
  // Su telefono il secondo livello sostituisce il primo; su desktop stanno affiancati.
  const [mobileSub, setMobileSub] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const isLight = variant === "light";
  const logoSrc = logo === "negative" ? "/logo_negative.png?v=4" : "/logo.png?v=4";
  const textClass = isLight ? "text-white" : "text-[#1D1D1F]";
  const burgerClass = isLight ? "bg-white" : "bg-[#1D1D1F]";

  const openMenu = () => {
    setMobileSub(false);
    setMenuOpen(true);
  };
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const rowClass = (on: boolean) =>
    `w-full flex items-center justify-between gap-4 px-4 py-3.5 rounded-md font-barlow text-[22px] md:text-[24px] text-[#1D1D1F] text-left transition-colors duration-200 ${
      on ? "bg-[#F2F2F4]" : "hover:bg-[#F2F2F4]"
    }`;

  return (
    <nav className="absolute top-0 left-0 w-full z-50 h-[80px] flex items-center px-6 lg:px-12">
      <div className="flex items-center w-full">
        <button
          type="button"
          onClick={openMenu}
          aria-label="Apri il menu"
          aria-expanded={menuOpen}
          className={`flex items-center gap-3 py-2 pr-2 font-barlow text-[15px] ${textClass} hover:opacity-80 transition-opacity duration-300`}
        >
          <span className="flex flex-col gap-[5px]" aria-hidden>
            <span className={`block w-5 h-[1.5px] ${burgerClass}`} />
            <span className={`block w-5 h-[1.5px] ${burgerClass}`} />
          </span>
          <span className="hidden sm:inline">Menu</span>
        </button>

        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <Image
            src={logoSrc}
            alt="Distribuzione Defibrillatori"
            width={200}
            height={52}
            className="h-[48px] xl:h-[52px]"
            style={{ width: "auto" }}
            loading="eager"
            unoptimized
          />
        </Link>

        <div className="ml-auto hidden xl:flex items-center gap-3 flex-shrink-0">
          <a
            href="/newsletter"
            className={`whitespace-nowrap font-barlow-condensed font-semibold text-[13px] tracking-[1px] uppercase px-4 py-2 bg-transparent border border-[#6B0020] ${isLight ? "text-white" : "text-[#6B0020]"} hover:bg-[#6B0020] hover:text-white hover:-translate-y-px transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B0020]`}
            style={{ borderRadius: "2px" }}
          >
            Iscriviti alla newsletter
          </a>
          <a
            href="/consulenza"
            className="whitespace-nowrap font-barlow-condensed font-semibold text-[13px] tracking-[1px] uppercase px-4 py-2 bg-[#6B0020] border border-[#6B0020] text-white hover:bg-[#8A0028] hover:border-[#8A0028] hover:-translate-y-px transition-all duration-300"
            style={{ borderRadius: "2px" }}
          >
            Richiedi consulenza
          </a>
        </div>
      </div>

      {/* Menu laterale */}
      <div
        className={`fixed inset-0 z-[70] ${menuOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        {/* Sfondo scuro */}
        <div
          onClick={closeMenu}
          className={`absolute inset-0 bg-black/70 backdrop-blur-[2px] transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />

        <div
          className={`relative h-full flex w-full lg:w-fit transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
          style={{ height: "100dvh" }}
        >
          {/* Primo livello */}
          <div
            className={`relative bg-white h-full w-full lg:w-[400px] xl:w-[440px] flex-col overflow-y-auto ${mobileSub ? "hidden lg:flex" : "flex"}`}
            style={{ paddingTop: "calc(env(safe-area-inset-top, 0px) + 24px)", paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 24px)" }}
          >
            <div className="flex items-center justify-between px-6 lg:px-8 mb-8">
              <span className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73]">Menu</span>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Chiudi il menu"
                className="lg:hidden w-11 h-11 rounded-full bg-[#F2F2F4] flex items-center justify-center text-[#1D1D1F]"
              >
                <X size={20} strokeWidth={1.75} />
              </button>
            </div>

            <ul className="flex flex-col gap-1 px-3 lg:px-5">
              {groups.map((g) => (
                <li key={g.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setActive(g.id);
                      setMobileSub(true);
                    }}
                    onMouseEnter={() => setActive(g.id)}
                    className={rowClass(active === g.id)}
                  >
                    {g.label}
                    <ChevronRight size={20} strokeWidth={1.5} className="flex-shrink-0" />
                  </button>
                </li>
              ))}
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={closeMenu} className={rowClass(false)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-10 px-6 lg:px-8 flex flex-col gap-3">
              <a
                href="/newsletter"
                onClick={closeMenu}
                className="w-full text-center font-barlow-condensed font-semibold text-[13px] tracking-[1px] uppercase px-5 py-3 bg-transparent border border-[#6B0020] text-[#6B0020] hover:bg-[#6B0020] hover:text-white transition-all duration-300"
                style={{ borderRadius: "2px" }}
              >
                Iscriviti alla newsletter
              </a>
              <a
                href="/consulenza"
                onClick={closeMenu}
                className="w-full text-center font-barlow-condensed font-semibold text-[13px] tracking-[1px] uppercase px-5 py-3 bg-[#6B0020] border border-[#6B0020] text-white hover:bg-[#8A0028] hover:border-[#8A0028] transition-all duration-300"
                style={{ borderRadius: "2px" }}
              >
                Richiedi consulenza
              </a>
            </div>
          </div>

          {/* Secondo livello */}
          <div
            className={`relative bg-[#F2F2F4] h-full w-full lg:w-[440px] xl:w-[480px] flex-col overflow-y-auto ${mobileSub ? "flex" : "hidden lg:flex"}`}
            style={{ paddingTop: "calc(env(safe-area-inset-top, 0px) + 24px)", paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 24px)" }}
          >
            <div className="flex items-center justify-between px-6 lg:px-10 mb-8 lg:mb-10 lg:min-h-[44px]">
              <button
                type="button"
                onClick={() => setMobileSub(false)}
                className="lg:hidden flex items-center gap-1 font-barlow text-[15px] text-[#1D1D1F]"
              >
                <ChevronLeft size={18} strokeWidth={1.75} />
                Indietro
              </button>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Chiudi il menu"
                className="lg:hidden w-11 h-11 rounded-full bg-white flex items-center justify-center text-[#1D1D1F]"
              >
                <X size={20} strokeWidth={1.75} />
              </button>
            </div>

            {active === "defibrillatori" ? (
              <ul className="flex flex-col gap-8 px-6 lg:px-10">
                {products.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} onClick={closeMenu} className="group block">
                      <p className="font-barlow text-[22px] text-[#1D1D1F] mb-3 group-hover:text-[#6B0020] transition-colors duration-200">
                        {p.label}
                      </p>
                      <div className="h-[150px] flex items-center justify-start overflow-hidden mb-3">
                        <Image
                          src={p.image}
                          alt={`Defibrillatore ${p.label.toLowerCase()}`}
                          width={260}
                          height={150}
                          className={`h-full w-auto object-contain mix-blend-multiply ${p.imageScale} origin-left transition-transform duration-300 group-hover:translate-x-1`}
                        />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                          <span key={t} className="font-barlow text-[14px] text-[#1D1D1F] bg-white rounded-full px-3.5 py-1.5">
                            {t}
                          </span>
                        ))}
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="flex flex-col gap-1 px-3 lg:px-7">
                {sectors.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      onClick={closeMenu}
                      className="w-full flex items-center justify-between gap-4 px-4 py-3.5 rounded-md font-barlow text-[22px] text-[#1D1D1F] hover:bg-white transition-colors duration-200"
                    >
                      {s.label}
                      <ChevronRight size={20} strokeWidth={1.5} className="flex-shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Chiudi (desktop), sulla parte scura */}
          <button
            ref={closeRef}
            type="button"
            onClick={closeMenu}
            aria-label="Chiudi il menu"
            className={`hidden lg:flex absolute top-8 -right-[84px] w-14 h-14 rounded-full bg-white/15 hover:bg-white/25 items-center justify-center text-white transition-all duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
          >
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </nav>
  );
}
