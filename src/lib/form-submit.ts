export interface ContactPayload {
  source: string;
  nome: string;
  email: string;
  telefono?: string;
  messaggio?: string;
  oggetto?: string;
  extra?: string;
  website: string;
  formLoadedAt: string;
  turnstileToken: string | null;
}

export type SubmitResult = { ok: true } | { ok: false; error: string };

export async function submitContact(
  payload: ContactPayload,
): Promise<SubmitResult> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) {
      return {
        ok: false,
        error: data?.error ?? "Errore durante l'invio. Riprova.",
      };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Errore di rete. Riprova tra qualche minuto." };
  }
}

export interface LeadMagnetPayload {
  nome: string;
  cognome: string;
  email: string;
  telefono: string;
  consenso: boolean;
  website: string;
  formLoadedAt: string;
  turnstileToken: string | null;
}

export interface NewsletterPayload {
  nome: string;
  cognome: string;
  email: string;
  privacy: boolean;
  website: string;
  formLoadedAt: string;
  turnstileToken: string | null;
}

export async function submitNewsletter(
  payload: NewsletterPayload,
): Promise<SubmitResult> {
  try {
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) {
      return {
        ok: false,
        error: data?.error ?? "Errore durante l'invio. Riprova.",
      };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Errore di rete. Riprova tra qualche minuto." };
  }
}

export async function submitLeadMagnet(
  payload: LeadMagnetPayload,
): Promise<SubmitResult> {
  try {
    const res = await fetch("/api/lead-magnet", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) {
      return {
        ok: false,
        error: data?.error ?? "Errore durante l'invio. Riprova.",
      };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Errore di rete. Riprova tra qualche minuto." };
  }
}
