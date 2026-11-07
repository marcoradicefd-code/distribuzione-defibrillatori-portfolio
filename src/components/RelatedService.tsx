import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RENTAL_FROM } from "@/lib/site-config";

const SERVICES = [
  { match: /sport|societ|palestr|asd|ssd|balduzzi/, label: "Defibrillatore per società sportive e palestre", href: "/societa-sportive" },
  { match: /condomin/, label: "Defibrillatore in condominio", href: "/condomini" },
  { match: /scuol|comun|pubblic|\bpad\b|\benti\b/, label: "Defibrillatori per Comuni ed enti pubblici", href: "/pubblica-amministrazione" },
  { match: /nave|yacht|taxi|pullman|trasport/, label: "Defibrillatori per navi, taxi e pullman", href: "/trasporti" },
  { match: /aziend|inail|lavor|datore|impres/, label: "Defibrillatore in azienda: obblighi e incentivi", href: "/aziende" },
  { match: /blsd|corso|formazion/, label: "Corsi BLSD e primo soccorso", href: "/formazione" },
];

interface Props {
  slug: string;
  title: string;
  category?: string;
  tags?: string[];
}

// Collega ogni articolo alla pagina di servizio più vicina al suo argomento,
// così il blog passa traffico e rilevanza alle pagine che generano richieste.
export default function RelatedService({ slug, title, category, tags }: Props) {
  const haystack = [slug, title, category, ...(tags ?? [])].join(" ").toLowerCase();
  const matches = SERVICES.filter((s) => s.match.test(haystack)).slice(0, 2);
  const links = [
    ...matches,
    { label: `Noleggio del defibrillatore da ${RENTAL_FROM}/mese`, href: "/noleggio-defibrillatore" },
  ];

  return (
    <aside className="mt-16 border-t-2 border-[#6B0020] pt-6" aria-label="Approfondisci">
      <p className="eyebrow text-[#6E6E73] mb-4">Approfondisci</p>
      <ul className="flex flex-col">
        {links.map((l) => (
          <li key={l.href} className="border-b border-[#E5E5E5]">
            <Link
              href={l.href}
              className="group flex items-center justify-between gap-4 py-4 font-barlow font-semibold text-[18px] text-[#1D1D1F] hover:text-[#6B0020] transition-colors duration-200"
            >
              {l.label}
              <ArrowRight size={18} strokeWidth={1.75} className="flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
