"use client";

import { useState } from "react";
import { submitContact } from "@/lib/form-submit";
import TurnstileWidget from "@/components/TurnstileWidget";

const STRUTTURE = ["Azienda", "Società sportiva / palestra", "Condominio", "Ente pubblico", "Altro"];
const INTERESSI = ["Acquisto", "Noleggio", "Corso BLSD", "Non so, consigliami"];

const chipClass = (on: boolean) =>
  `font-barlow text-[14px] px-4 py-2 rounded-full border transition-colors duration-200 disabled:opacity-60 ${
    on
      ? "bg-white text-[#6B0020] border-white font-semibold"
      : "bg-transparent text-white border-white/50 hover:border-white"
  }`;

interface Props {
  formSource: string;
  messagePlaceholder?: string;
}

export default function ContactForm({
  formSource,
  messagePlaceholder = "Come possiamo aiutarti?",
}: Props) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [messaggio, setMessaggio] = useState("");
  const [struttura, setStruttura] = useState("");
  const [interesse, setInteresse] = useState("");
  const [comune, setComune] = useState("");
  const [privacy, setPrivacy] = useState(false);
  const [newsletter, setNewsletter] = useState(false);
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [formLoadedAt] = useState(() => new Date().toISOString());
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg(null);
    const result = await submitContact({
      source: formSource,
      nome,
      email,
      telefono,
      messaggio,
      extra: [
        `Struttura: ${struttura || "non indicata"}`,
        `Interesse: ${interesse || "non indicato"}`,
        `Comune: ${comune.trim() || "non indicato"}`,
        `Consenso newsletter: ${newsletter ? "sì" : "no"}`,
      ].join(" | "),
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

  if (status === "success") {
    return (
      <div className="max-w-[600px] mx-auto text-center font-barlow">
        <p className="text-white text-[20px] mb-2">Richiesta inviata.</p>
        <p className="text-white/75 text-[15px]">Simona ti ricontatta a breve.</p>
      </div>
    );
  }

  const loading = status === "loading";

  return (
    <form
      className="max-w-[600px] mx-auto flex flex-col gap-6 text-left"
      onSubmit={handleSubmit}
    >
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
        <label htmlFor={`${formSource}-website`}>Website (lascia vuoto)</label>
        <input
          type="text"
          id={`${formSource}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <fieldset className="flex flex-col gap-3" disabled={loading}>
        <legend className="font-barlow text-white text-[15px] mb-3">Che struttura hai?</legend>
        <div className="flex flex-wrap gap-2">
          {STRUTTURE.map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={struttura === v}
              onClick={() => setStruttura(struttura === v ? "" : v)}
              className={chipClass(struttura === v)}
            >
              {v}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="flex flex-col gap-3" disabled={loading}>
        <legend className="font-barlow text-white text-[15px] mb-3">Ti interessa</legend>
        <div className="flex flex-wrap gap-2">
          {INTERESSI.map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={interesse === v}
              onClick={() => setInteresse(interesse === v ? "" : v)}
              className={chipClass(interesse === v)}
            >
              {v}
            </button>
          ))}
        </div>
      </fieldset>
      <input
        type="text"
        placeholder="Nome e cognome"
        required
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        disabled={loading}
        className="bg-transparent border-b border-white text-white font-barlow text-[16px] py-3 placeholder:text-white/50 focus:outline-none focus:border-white/80 transition-colors disabled:opacity-60"
      />
      <input
        type="email"
        placeholder="La tua email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={loading}
        className="bg-transparent border-b border-white text-white font-barlow text-[16px] py-3 placeholder:text-white/50 focus:outline-none focus:border-white/80 transition-colors disabled:opacity-60"
      />
      <input
        type="text"
        placeholder="Comune"
        autoComplete="address-level2"
        value={comune}
        onChange={(e) => setComune(e.target.value)}
        disabled={loading}
        className="bg-transparent border-b border-white text-white font-barlow text-[16px] py-3 placeholder:text-white/50 focus:outline-none focus:border-white/80 transition-colors disabled:opacity-60"
      />
      <input
        type="tel"
        placeholder="Il tuo telefono"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
        disabled={loading}
        className="bg-transparent border-b border-white text-white font-barlow text-[16px] py-3 placeholder:text-white/50 focus:outline-none focus:border-white/80 transition-colors disabled:opacity-60"
      />
      <textarea
        placeholder={messagePlaceholder}
        rows={4}
        value={messaggio}
        onChange={(e) => setMessaggio(e.target.value)}
        disabled={loading}
        className="bg-transparent border-b border-white text-white font-barlow text-[16px] py-3 placeholder:text-white/50 focus:outline-none focus:border-white/80 transition-colors resize-none disabled:opacity-60"
      />
      <div className="flex flex-col gap-3 font-barlow text-[14px] text-white/85 leading-snug">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={privacy}
            onChange={(e) => setPrivacy(e.target.checked)}
            disabled={loading}
            className="mt-0.5 h-4 w-4 flex-shrink-0 accent-white"
          />
          <span>
            Acconsento al trattamento dei miei dati per essere ricontattato, come descritto
            nella{" "}
            <a href="/privacy-policy" className="underline hover:opacity-80">
              Privacy Policy
            </a>
            .
          </span>
        </label>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={newsletter}
            onChange={(e) => setNewsletter(e.target.checked)}
            disabled={loading}
            className="mt-0.5 h-4 w-4 flex-shrink-0 accent-white"
          />
          <span>Voglio ricevere aggiornamenti su normativa e offerte (facoltativo).</span>
        </label>
      </div>
      <TurnstileWidget
        onToken={setTurnstileToken}
        onError={() => {
          setErrorMsg("Verifica anti-spam non riuscita. Ricarica la pagina.");
          setStatus("error");
        }}
      />
      {status === "error" && (
        <p className="text-white text-[14px] font-barlow text-center" role="alert">
          {errorMsg ?? "Errore nell'invio."}{" "}
          Scrivici a{" "}
          <a
            href="mailto:simona.buono@distribuzionedefibrillatori.com"
            className="underline hover:opacity-80"
          >
            simona.buono@distribuzionedefibrillatori.com
          </a>
          .
        </p>
      )}
      <div className="text-center mt-4">
        <button
          type="submit"
          disabled={loading || !turnstileToken}
          className="inline-block bg-white text-[#6B0020] font-barlow font-semibold text-[15px] px-8 py-3 rounded-sm border-2 border-white hover:bg-transparent hover:text-white hover:-translate-y-px transition-all duration-300 disabled:opacity-60 disabled:hover:bg-white disabled:hover:text-[#6B0020] disabled:hover:translate-y-0"
        >
          {loading ? "Invio in corso…" : "Prenota la consulenza"}
        </button>
      </div>
    </form>
  );
}
