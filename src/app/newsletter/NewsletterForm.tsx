"use client";

import { useState } from "react";
import { submitNewsletter } from "@/lib/form-submit";
import TurnstileWidget from "@/components/TurnstileWidget";

const inputClass =
  "w-full bg-white border border-[#E5E5E5] rounded-sm px-4 py-[14px] font-barlow text-[16px] text-[#1D1D1F] placeholder:text-[#6E6E73] focus:outline-none focus:border-[#6B0020] transition-colors disabled:opacity-60";
const labelClass =
  "font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73] mb-2 block";

export default function NewsletterForm() {
  const [nome, setNome] = useState("");
  const [cognome, setCognome] = useState("");
  const [email, setEmail] = useState("");
  const [privacy, setPrivacy] = useState(false);
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [formLoadedAt] = useState(() => new Date().toISOString());
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg(null);
    const result = await submitNewsletter({
      nome,
      cognome,
      email,
      privacy,
      website,
      formLoadedAt,
      turnstileToken,
    });
    if (result.ok) {
      setStatus("success");
    } else {
      setErrorMsg(result.error);
      setStatus("error");
    }
  };

  const loading = status === "loading";

  if (status === "success") {
    return (
      <div className="text-center py-8 font-barlow" role="status">
        <p className="text-[#1D1D1F] text-[22px] mb-2">Iscrizione completata.</p>
        <p className="text-[#6E6E73] text-[15px]">
          Da ora riceverai gli aggiornamenti di Distribuzione Defibrillatori
          all&apos;indirizzo che hai indicato.
        </p>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
      >
        <label htmlFor="newsletter-website">Website (lascia vuoto)</label>
        <input
          type="text"
          id="newsletter-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="newsletter-nome" className={labelClass}>
            Nome
          </label>
          <input
            type="text"
            id="newsletter-nome"
            required
            maxLength={60}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            disabled={loading}
            autoComplete="given-name"
            placeholder="Il tuo nome"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="newsletter-cognome" className={labelClass}>
            Cognome
          </label>
          <input
            type="text"
            id="newsletter-cognome"
            required
            maxLength={60}
            value={cognome}
            onChange={(e) => setCognome(e.target.value)}
            disabled={loading}
            autoComplete="family-name"
            placeholder="Il tuo cognome"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="newsletter-email" className={labelClass}>
          Email
        </label>
        <input
          type="email"
          id="newsletter-email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          autoComplete="email"
          placeholder="nome@email.it"
          className={inputClass}
        />
      </div>

      <label
        htmlFor="newsletter-privacy"
        className="flex items-start gap-2.5 font-barlow text-[#3D3D40] text-[14px] leading-[1.5] cursor-pointer"
      >
        <input
          type="checkbox"
          id="newsletter-privacy"
          required
          checked={privacy}
          onChange={(e) => setPrivacy(e.target.checked)}
          disabled={loading}
          className="mt-0.5 h-4 w-4 flex-shrink-0 rounded-sm accent-[#6B0020]"
        />
        <span>
          Ho letto l&apos;
          <a
            href="/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6B0020] underline underline-offset-2 hover:text-[#8B0028] transition-colors"
          >
            informativa privacy
          </a>{" "}
          e acconsento a ricevere le comunicazioni di Distribuzione
          Defibrillatori.
        </span>
      </label>

      {status === "error" && (
        <p className="font-barlow text-[14px] text-[#6B0020]" role="alert">
          {errorMsg ?? "Errore durante l'invio. Riprova."}
        </p>
      )}

      <button
        type="submit"
        disabled={loading || !privacy || !turnstileToken}
        className="w-full bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-4 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B0020] disabled:opacity-60 disabled:hover:bg-[#6B0020] disabled:hover:text-white"
      >
        {loading ? "Invio…" : "Iscriviti alla newsletter"}
      </button>

      <TurnstileWidget
        onToken={setTurnstileToken}
        onError={() => {
          setErrorMsg("Verifica anti-spam non riuscita. Ricarica la pagina.");
          setStatus("error");
        }}
      />
    </form>
  );
}
