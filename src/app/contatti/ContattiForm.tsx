"use client";

import { useState } from "react";
import { submitContact } from "@/lib/form-submit";
import TurnstileWidget from "@/components/TurnstileWidget";

const inputClass =
  "w-full bg-white border border-[#E5E5E5] rounded-sm px-4 py-[14px] font-barlow text-[16px] text-[#1D1D1F] placeholder:text-[#6E6E73] focus:outline-none focus:border-[#6B0020] transition-colors disabled:opacity-60";
const labelClass =
  "font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73] mb-2 block";

export default function ContattiForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [oggetto, setOggetto] = useState("");
  const [messaggio, setMessaggio] = useState("");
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
      source: "contatti",
      nome,
      email,
      telefono,
      messaggio,
      oggetto,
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
      <div className="text-center py-8 font-barlow">
        <p className="text-[#1D1D1F] text-[22px] mb-2">Messaggio inviato.</p>
        <p className="text-[#6E6E73] text-[15px]">Ti rispondiamo a breve.</p>
      </div>
    );
  }

  const loading = status === "loading";

  return (
    <form
      className="flex flex-col gap-6"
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
        <label htmlFor="contatti-website">Website (lascia vuoto)</label>
        <input
          type="text"
          id="contatti-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <div>
        <label className={labelClass} htmlFor="nome">
          Nome
        </label>
        <input
          id="nome"
          name="nome"
          type="text"
          required
          placeholder="Il tuo nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          disabled={loading}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass} htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="nome@email.it"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass} htmlFor="telefono">
          Telefono
        </label>
        <input
          id="telefono"
          name="telefono"
          type="tel"
          placeholder="+39 ..."
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          disabled={loading}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass} htmlFor="oggetto">
          Oggetto
        </label>
        <select
          id="oggetto"
          name="oggetto"
          value={oggetto}
          onChange={(e) => setOggetto(e.target.value)}
          disabled={loading}
          className={inputClass}
        >
          <option value="" disabled>
            Seleziona un argomento
          </option>
          <option value="defibrillatori">Defibrillatori</option>
          <option value="formazione">Formazione</option>
          <option value="consulenza">Consulenza cardioprotezione</option>
          <option value="altro">Altro</option>
        </select>
      </div>
      <div>
        <label className={labelClass} htmlFor="messaggio">
          Messaggio
        </label>
        <textarea
          id="messaggio"
          name="messaggio"
          rows={5}
          required
          placeholder="Come possiamo aiutarti?"
          value={messaggio}
          onChange={(e) => setMessaggio(e.target.value)}
          disabled={loading}
          className={`${inputClass} resize-none`}
        />
      </div>
      <TurnstileWidget
        onToken={setTurnstileToken}
        onError={() => {
          setErrorMsg("Verifica anti-spam non riuscita. Ricarica la pagina.");
          setStatus("error");
        }}
      />
      {status === "error" && (
        <p className="font-barlow text-[14px] text-[#6B0020]" role="alert">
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
      <button
        type="submit"
        disabled={loading || !turnstileToken}
        className="w-full bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-4 rounded-sm border border-[#6B0020] hover:bg-white hover:text-[#6B0020] transition-all duration-300 disabled:opacity-60 disabled:hover:bg-[#6B0020] disabled:hover:text-white"
      >
        {loading ? "Invio in corso…" : "Invia messaggio"}
      </button>
    </form>
  );
}
