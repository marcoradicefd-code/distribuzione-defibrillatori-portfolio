import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

// Endpoint dedicato al lead magnet "4 Minuti": inserisce/aggiorna il contatto
// in Brevo e invia la rivista tramite template transazionale.
// /api/contact (Zapier) resta invariato per gli altri form del sito.

const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TURNSTILE_SECRET = process.env.TURNSTILE_SECRET_KEY;

const BREVO_API_URL = "https://api.brevo.com/v3";
const BREVO_API_KEY = process.env.BREVO_API_KEY;
const BREVO_SENDER_EMAIL = process.env.BREVO_SENDER_EMAIL;
const BREVO_SENDER_NAME = process.env.BREVO_SENDER_NAME;
const BREVO_LIST_ID = process.env.BREVO_LIST_ID;
const BREVO_TEMPLATE_ID = process.env.BREVO_TEMPLATE_ID;

const MIN_SUBMIT_SECONDS = 3;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Telefono permissivo: "+" iniziale opzionale, poi cifre/spazi/()/.-; min 6 cifre
// (vedi anche il controllo sul numero di cifre più sotto). Accetta numeri
// italiani e internazionali, non rifiuta formati validi.
const PHONE_RE = /^\+?[\d\s().-]{6,}$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const {
      nome,
      cognome,
      email,
      telefono,
      consenso,
      website,
      formLoadedAt,
      turnstileToken,
    } = body ?? {};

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

    // --- Validazione campi. ---
    const nomeClean = typeof nome === "string" ? nome.trim() : "";
    const cognomeClean = typeof cognome === "string" ? cognome.trim() : "";
    const emailClean = typeof email === "string" ? email.trim() : "";
    const telefonoClean = typeof telefono === "string" ? telefono.trim() : "";

    if (!nomeClean) {
      return NextResponse.json(
        { ok: false, error: "Inserisci il tuo nome." },
        { status: 400 },
      );
    }
    if (!cognomeClean) {
      return NextResponse.json(
        { ok: false, error: "Inserisci il tuo cognome." },
        { status: 400 },
      );
    }
    if (!EMAIL_RE.test(emailClean)) {
      return NextResponse.json(
        { ok: false, error: "Inserisci un indirizzo email valido." },
        { status: 400 },
      );
    }
    if (!PHONE_RE.test(telefonoClean) || telefonoClean.replace(/\D/g, "").length < 6) {
      return NextResponse.json(
        { ok: false, error: "Inserisci un numero di telefono valido." },
        { status: 400 },
      );
    }
    if (consenso !== true) {
      return NextResponse.json(
        { ok: false, error: "Devi accettare l'informativa privacy per ricevere la rivista." },
        { status: 400 },
      );
    }

    // --- Config Brevo obbligatoria. ---
    if (
      !BREVO_API_KEY ||
      !BREVO_SENDER_EMAIL ||
      !BREVO_SENDER_NAME ||
      !BREVO_LIST_ID ||
      !BREVO_TEMPLATE_ID
    ) {
      console.error("Brevo environment variables not fully configured");
      return NextResponse.json(
        { ok: false, error: "Servizio non disponibile. Riprova più tardi." },
        { status: 500 },
      );
    }

    const brevoHeaders = {
      "api-key": BREVO_API_KEY,
      "Content-Type": "application/json",
      accept: "application/json",
    };

    // --- 1) Upsert contatto nella lista Brevo. ---
    // Non bloccante: se fallisce logghiamo (senza PII) ma proseguiamo con
    // l'invio della rivista, che è l'azione attesa dall'utente.
    try {
      const contactRes = await fetch(`${BREVO_API_URL}/contacts`, {
        method: "POST",
        headers: brevoHeaders,
        body: JSON.stringify({
          email: emailClean,
          attributes: {
            NOME: nomeClean,
            COGNOME: cognomeClean,
            TELEFONO: telefonoClean,
          },
          listIds: [Number(BREVO_LIST_ID)],
          updateEnabled: true,
        }),
      });
      if (!contactRes.ok) {
        const code = await safeBrevoCode(contactRes);
        console.error(
          `Brevo contact upsert failed: status=${contactRes.status} code=${code}`,
        );
      }
    } catch (err) {
      console.error("Brevo contact upsert request error:", errName(err));
    }

    // --- 2) Invio email transazionale tramite template (azione critica). ---
    const emailRes = await fetch(`${BREVO_API_URL}/smtp/email`, {
      method: "POST",
      headers: brevoHeaders,
      body: JSON.stringify({
        sender: { name: BREVO_SENDER_NAME, email: BREVO_SENDER_EMAIL },
        to: [{ email: emailClean, name: nomeClean }],
        templateId: Number(BREVO_TEMPLATE_ID),
        params: { NOME: nomeClean, COGNOME: cognomeClean },
      }),
    });

    if (!emailRes.ok) {
      const code = await safeBrevoCode(emailRes);
      console.error(
        `Brevo transactional email failed: status=${emailRes.status} code=${code}`,
      );
      return NextResponse.json(
        { ok: false, error: "Invio non riuscito. Riprova tra qualche minuto." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Lead magnet route error:", errName(err));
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
