import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const ZAPIER_WEBHOOK = process.env.NEXT_PUBLIC_ZAPIER_WEBHOOK_URL;
const TURNSTILE_SECRET = process.env.TURNSTILE_SECRET_KEY;
const MIN_SUBMIT_SECONDS = 3;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      nome,
      email,
      telefono,
      messaggio,
      oggetto,
      extra,
      website,
      formLoadedAt,
      turnstileToken,
      source,
    } = body ?? {};

    if (website && String(website).trim() !== "") {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    if (formLoadedAt) {
      const elapsedMs = Date.now() - new Date(formLoadedAt).getTime();
      if (Number.isFinite(elapsedMs) && elapsedMs < MIN_SUBMIT_SECONDS * 1000) {
        return NextResponse.json({ ok: true }, { status: 200 });
      }
    }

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
    const tsData = await tsRes.json();
    if (!tsData.success) {
      return NextResponse.json(
        { ok: false, error: "Verifica anti-spam non riuscita." },
        { status: 400 },
      );
    }

    if (!nome || !email) {
      return NextResponse.json(
        { ok: false, error: "Compila almeno nome ed email." },
        { status: 400 },
      );
    }

    if (!ZAPIER_WEBHOOK) {
      return NextResponse.json(
        { ok: false, error: "Servizio non disponibile." },
        { status: 500 },
      );
    }
    await fetch(ZAPIER_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        form_source: source ?? "unknown",
        nome,
        email,
        telefono: telefono ?? "",
        messaggio: messaggio ?? "",
        oggetto: oggetto ?? "",
        extra: extra ?? "",
        timestamp: new Date().toISOString(),
        ip: req.headers.get("x-forwarded-for")?.split(",")[0] ?? "",
        userAgent: req.headers.get("user-agent") ?? "",
      }),
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { ok: false, error: "Errore tecnico. Riprova tra qualche minuto." },
      { status: 500 },
    );
  }
}
