import { groq } from "next-sanity";
import { NOT_MERGED } from "@/lib/queries";
import { client } from "@/lib/sanity";
import { SITE_URL } from "@/lib/site-config";

// llms.txt dinamico: parte statica identica al vecchio public/llms.txt più la
// sezione "Guide e approfondimenti" popolata dagli articoli del blog su Sanity.
// Rigenerato via ISR (sotto) e via webhook Sanity (/api/revalidate → /llms.txt).
export const revalidate = 3600;

const QUERY_LLMS_POSTS = groq`
  *[_type == "blogPost" && defined(slug.current) && ${NOT_MERGED}] | order(publishedAt desc) {
    title,
    "slug": slug.current
  }
`;

interface LlmsPost {
  title: string;
  slug: string;
}

const HEAD = `# Distribuzione Defibrillatori

> Distribuzione Defibrillatori realizza reti di cardioprotezione monitorate in tutta
> Italia: defibrillatori connessi, formazione BLSD accreditata e gestione che
> manleva le pubbliche amministrazioni dalla responsabilità civile e penale sul
> dispositivo. Fondata da Simona Buono, oltre 16 anni di esperienza nella cardioprotezione.

## Cosa facciamo
- Reti di cardioprotezione monitorate: DAE connessi con telecontrollo e avvisi automatici su batterie, elettrodi e autotest
- Vendita, noleggio operativo (da 32 €/mese + IVA per aziende e società sportive) e installazione di defibrillatori
- Progetti PAD per Comuni con defibrillatori 4G monitorati a distanza
- Formazione BLSD-DAE con TiFormo, accreditata IRComunità
- Consulenza per aziende, scuole, società sportive e pubbliche amministrazioni

## Pagine principali
- Chi siamo: https://www.distribuzionedefibrillatori.com/chi-siamo
- Formazione: https://www.distribuzionedefibrillatori.com/formazione
- Le Vie del Cuore: https://www.distribuzionedefibrillatori.com/le-vie-del-cuore
- Blog: https://www.distribuzionedefibrillatori.com/blog
- Consulenza: https://www.distribuzionedefibrillatori.com/consulenza
- Contatti: https://www.distribuzionedefibrillatori.com/contatti
- Noleggio defibrillatore: https://www.distribuzionedefibrillatori.com/noleggio-defibrillatore
- Defibrillatori a Cagliari e in Sardegna: https://www.distribuzionedefibrillatori.com/defibrillatori-sardegna
- Aziende: https://www.distribuzionedefibrillatori.com/aziende
- Società sportive: https://www.distribuzionedefibrillatori.com/societa-sportive
- Condomini: https://www.distribuzionedefibrillatori.com/condomini
- Pubblica Amministrazione: https://www.distribuzionedefibrillatori.com/pubblica-amministrazione
- Trasporti: https://www.distribuzionedefibrillatori.com/trasporti

## Defibrillatori
- Semiautomatico 360 joule: https://www.distribuzionedefibrillatori.com/defibrillatori/beneheart-c1
- Con 4G e monitoraggio remoto: https://www.distribuzionedefibrillatori.com/defibrillatori/beneheart-c1-4g
- Completamente automatico: https://www.distribuzionedefibrillatori.com/defibrillatori/clark-pro
`;

const TAIL = `## Riferimenti normativi
- Legge 4 agosto 2021, n. 116 (uso del DAE e cardioprotezione)
- D.Lgs. 81/2008 (sicurezza sul lavoro)
- DPCM 23 ottobre 2024 (defibrillatori nelle scuole)

## Contatti
- Email: simona.buono@distribuzionedefibrillatori.com
- Telefono: +39 345 5665511
- Sede: Via Carloforte 60, 09123 Cagliari, Sardegna, Italia
`;

export async function GET() {
  // La sezione articoli è additiva: se Sanity non risponde, serviamo comunque
  // la parte statica (log senza dati sensibili).
  let guideSection = "";
  try {
    const posts = await client.fetch<LlmsPost[]>(QUERY_LLMS_POSTS);
    if (posts.length > 0) {
      const lines = posts.map(
        (p) => `- ${p.title}: ${SITE_URL}/blog/${p.slug}`,
      );
      guideSection = `## Guide e approfondimenti\n${lines.join("\n")}\n\n`;
    }
  } catch (err) {
    console.error(
      "llms.txt: Sanity fetch failed:",
      err instanceof Error ? err.name : "UnknownError",
    );
  }

  return new Response(`${HEAD}\n${guideSection}${TAIL}`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
