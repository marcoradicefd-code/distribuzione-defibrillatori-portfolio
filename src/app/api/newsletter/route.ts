import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

// Endpoint newsletter: iscrive/aggiorna il contatto nella lista Brevo dedicata
// in single opt-in. Nessuna email transazionale e nessuno storage lato nostro:
// Brevo è l'unico archivio. /api/lead-magnet e /api/contact restano invariati.

const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TURNSTILE_SECRET = process.env.TURNSTILE_SECRET_KEY;

const BREVO_API_URL = "https://api.brevo.com/v3";
const BREVO_API_KEY = process.env.BREVO_API_KEY;
const BREVO_NEWSLETTER_LIST_ID = process.env.BREVO_NEWSLETTER_LIST_ID;

const MIN_SUBMIT_SECONDS = 3;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_MAX = 60;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const { nome, cognome, email, privacy, website, formLoadedAt, turnstileToken } =
      body ?? {};

    // --- Anti-spam: honeypot. Se compilato, fingiamo successo. ---
    if (website && String(website).trim() !== "") {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    // --- Anti-spam: time-trap. Submit troppo veloce = bot. ---
    if (formLoadedAt) {
      const elapsedMs = Date.now() - new Date(formLoadedAt).getTime();
      if (Number.isFinite(elapsedMs) && elapsedMs < MIN_SUBMIT_SECONDS * 1000) {
        return NextResponse.json({ ok: true }, { status: 200 });
      }
    }

    // --- Anti-spam: Cloudflare Turnstile. ---
    if (!TURNSTILE_SECRET) {
      console.error("TURNSTILE_SECRET_KEY not configured");
      return NextResponse.json(
        { ok: false, error: "Configurazione anti-spam mancante." },
        { status: 500 },
      );
    }
    if (!turnstileToken) {
      return NextResponse.json(
        {
          ok: false,
          error: "Verifica anti-spam non riuscita. Ricarica la pagina.",
        },
        { status: 400 },
      );
    }
    const tsRes = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret: TURNSTILE_SECRET,
        response: turnstileToken,
        remoteip: req.headers.get("x-forwarded-for")?.split(",")[0] ?? "",
      }),
    });
    const tsData = await tsRes.json().catch(() => ({ success: false }));
    if (!tsData.success) {
      return NextResponse.json(
        { ok: false, error: "Verifica anti-spam non riuscita." },
        { status: 400 },
      );
    }

    // --- Validazione campi (tutti obbligatori). ---
    const nomeClean = typeof nome === "string" ? nome.trim() : "";
    const cognomeClean = typeof cognome === "string" ? cognome.trim() : "";
    const emailClean = typeof email === "string" ? email.trim() : "";

    if (!nomeClean) {
      return NextResponse.json(
        { ok: false, error: "Inserisci il tuo nome." },
        { status: 400 },
      );
    }
    if (nomeClean.length > NAME_MAX) {
      return NextResponse.json(
        { ok: false, error: "Il nome è troppo lungo (massimo 60 caratteri)." },
        { status: 400 },
      );
    }
    if (!cognomeClean) {
      return NextResponse.json(
        { ok: false, error: "Inserisci il tuo cognome." },
        { status: 400 },
      );
    }
    if (cognomeClean.length > NAME_MAX) {
      return NextResponse.json(
        { ok: false, error: "Il cognome è troppo lungo (massimo 60 caratteri)." },
        { status: 400 },
      );
    }
    if (!EMAIL_RE.test(emailClean)) {
      return NextResponse.json(
        { ok: false, error: "Inserisci un indirizzo email valido." },
        { status: 400 },
      );
    }
    if (privacy !== true) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Devi accettare l'informativa privacy per iscriverti alla newsletter.",
        },
        { status: 400 },
      );
    }

    // --- Config Brevo obbligatoria. ---
    if (!BREVO_API_KEY || !BREVO_NEWSLETTER_LIST_ID) {
      console.error("Brevo newsletter environment variables not fully configured");
      return NextResponse.json(
        { ok: false, error: "Servizio non disponibile. Riprova più tardi." },
        { status: 500 },
      );
    }
    // L'ID lista deve essere un intero puro (mai stringa, mai "#3").
    const listId = Number(BREVO_NEWSLETTER_LIST_ID);
    if (!Number.isInteger(listId) || listId <= 0) {
      console.error("BREVO_NEWSLETTER_LIST_ID is not a positive integer");
      return NextResponse.json(
        { ok: false, error: "Servizio non disponibile. Riprova più tardi." },
        { status: 500 },
      );
    }

    // --- Upsert contatto in single opt-in (unica azione: nessun invio email). ---
    const contactRes = await fetch(`${BREVO_API_URL}/contacts`, {
      method: "POST",
      headers: {
        "api-key": BREVO_API_KEY,
        "Content-Type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        email: emailClean,
        attributes: {
          NOME: nomeClean,
          COGNOME: cognomeClean,
          CONSENSO_DATA: new Date().toISOString(),
        },
        listIds: [listId],
        updateEnabled: true,
      }),
    });

    if (!contactRes.ok) {
      const code = await safeBrevoCode(contactRes);
      // Contatto già esistente: con updateEnabled viene comunque aggiornato.
      // Risposta neutra: non riveliamo se l'email era già in lista.
      if (code === "duplicate_parameter") {
        return NextResponse.json({ ok: true }, { status: 200 });
      }
      console.error(
        `Brevo newsletter upsert failed: status=${contactRes.status} code=${code}`,
      );
      return NextResponse.json(
        { ok: false, error: "Iscrizione non riuscita. Riprova tra qualche minuto." },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Newsletter route error:", errName(err));
    return NextResponse.json(
      { ok: false, error: "Errore tecnico. Riprova tra qualche minuto." },
      { status: 500 },
    );
  }
}

// Estrae solo il codice errore Brevo (mai email/nome o altri PII) per il log.
async function safeBrevoCode(res: Response): Promise<string> {
  try {
    const data = await res.json();
    return typeof data?.code === "string" ? data.code : "unknown";
  } catch {
    return "unparseable";
  }
}

// Logga solo il nome dell'errore, mai il messaggio (può contenere dati).
function errName(err: unknown): string {
  return err instanceof Error ? err.name : "UnknownError";
}
