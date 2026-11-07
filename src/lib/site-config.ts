export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.distribuzionedefibrillatori.com"
).replace(/\/$/, "");

export const PHONE_DISPLAY = "+39 345 5665511";
export const PHONE_HREF = "tel:+393455665511";
export const WHATSAPP_NUMBER = "393455665511";

export const RENTAL_FROM = "32\u00a0€";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const DEFAULT_WHATSAPP_MESSAGE =
  "Ciao Simona, vorrei una consulenza sui defibrillatori.";

const WHATSAPP_MESSAGES: { prefix: string; message: string }[] = [
  { prefix: "/societa-sportive", message: "Ciao Simona, ho una società sportiva e vorrei capire se sono in regola con il defibrillatore." },
  { prefix: "/aziende", message: "Ciao Simona, vorrei capire cosa serve alla mia azienda per il defibrillatore." },
  { prefix: "/condomini", message: "Ciao Simona, abito in condominio e vorremmo installare un defibrillatore." },
  { prefix: "/pubblica-amministrazione", message: "Ciao Simona, scrivo per conto di un ente pubblico e vorrei informazioni su un progetto di cardioprotezione." },
  { prefix: "/trasporti", message: "Ciao Simona, vorrei informazioni su un defibrillatore per un mezzo di trasporto." },
  { prefix: "/formazione", message: "Ciao Simona, vorrei informazioni sui corsi BLSD e primo soccorso." },
  { prefix: "/noleggio-defibrillatore", message: "Ciao Simona, vorrei informazioni sul noleggio del defibrillatore." },
  { prefix: "/defibrillatori-sardegna", message: "Ciao Simona, vorrei informazioni su un defibrillatore in Sardegna." },
  { prefix: "/defibrillatori", message: "Ciao Simona, vorrei capire quale defibrillatore è adatto alla mia struttura." },
];

export const WHATSAPP_RENTAL_MESSAGE =
  "Ciao Simona, vorrei informazioni sul noleggio del defibrillatore.";

export function whatsappMessageFor(pathname: string | null): string {
  if (!pathname) return DEFAULT_WHATSAPP_MESSAGE;
  const match = WHATSAPP_MESSAGES.find((m) => pathname.startsWith(m.prefix));
  return match?.message ?? DEFAULT_WHATSAPP_MESSAGE;
}
