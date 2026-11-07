"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { PHONE_HREF, whatsappMessageFor, whatsappUrl } from "@/lib/site-config";

const HIDDEN_ON = ["/studio", "/privacy-policy", "/cookie-policy"];

export default function WhatsAppContact() {
  const pathname = usePathname();
  if (pathname && HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;

  const href = whatsappUrl(whatsappMessageFor(pathname));

  return (
    <>
      {/* Mobile: barra fissa in basso */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 bg-white border-t border-[#E5E5E5] shadow-[0_-4px_16px_rgba(0,0,0,0.08)]"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3.5 font-barlow font-semibold text-[15px] text-white bg-[#1F8F4E]"
        >
          <WhatsAppIcon size={18} />
          Scrivi a Simona
        </a>
        <a
          href={PHONE_HREF}
          className="flex items-center justify-center gap-2 py-3.5 font-barlow font-semibold text-[15px] text-[#6B0020]"
        >
          <Phone size={17} strokeWidth={1.75} />
          Chiama
        </a>
      </div>
      {/* Spazio per non coprire il footer su mobile */}
      <div aria-hidden className="md:hidden h-[56px]" />

      {/* Desktop: pulsante flottante */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Scrivi a Simona su WhatsApp"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 bg-[#1F8F4E] text-white font-barlow font-semibold text-[15px] pl-4 pr-5 py-3 rounded-full shadow-[0_6px_24px_rgba(0,0,0,0.18)] hover:-translate-y-0.5 transition-transform duration-300"
      >
        <WhatsAppIcon size={20} />
        Scrivi a Simona
      </a>
    </>
  );
}
