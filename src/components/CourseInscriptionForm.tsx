"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { submitContact } from "@/lib/form-submit";
import TurnstileWidget from "@/components/TurnstileWidget";

interface Props {
  courseName: string;
  onClose: () => void;
}

export default function CourseInscriptionForm({ courseName, onClose }: Props) {
  const [nome, setNome] = useState("");
  const [cognome, setCognome] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [formLoadedAt] = useState(() => new Date().toISOString());
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg(null);
    const result = await submitContact({
      source: "iscrizione-corso",
      nome: `${nome} ${cognome}`.trim(),
      email,
      telefono,
      extra: JSON.stringify({ corso: courseName }),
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

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center px-6 animate-fade-in"
      style={{ background: "rgba(0,0,0,0.7)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-inscription-title"
    >
      <div
        className="relative bg-white w-full max-w-[500px] p-10 animate-modal-in"
        style={{ borderRadius: "2px" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Chiudi"
          className="absolute top-4 right-4 text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
        >
          <X size={24} strokeWidth={1.75} />
        </button>

        {status === "success" ? (
          <>
            <h3 className="font-barlow font-semibold text-[24px] text-testo-chiaro leading-tight mb-2">
              Richiesta ricevuta.
            </h3>
            <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed mb-8">
              Ti contatteremo a breve per confermare la disponibilit&agrave; sul corso{" "}
              <span className="text-[#1D1D1F]">{courseName}</span>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-3 border border-[#6B0020] hover:bg-white hover:text-[#6B0020] transition-all duration-300"
              style={{ borderRadius: "2px" }}
            >
              Chiudi
            </button>
          </>
        ) : (
          <>
            <h3
              id="course-inscription-title"
              className="font-barlow font-semibold text-[24px] text-testo-chiaro leading-tight mb-2"
            >
              Iscrizione al corso
            </h3>
            <p className="font-barlow text-[15px] text-[#6E6E73] leading-relaxed mb-8">
              Ti contatteremo per confermare la disponibilit&agrave;.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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
                <label htmlFor="corso-website">Website (lascia vuoto)</label>
                <input
                  type="text"
                  id="corso-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
              <input
                type="text"
                placeholder="Nome"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                disabled={loading}
                className="bg-transparent border-b border-[#1D1D1F] text-[#1D1D1F] font-barlow text-[16px] py-3 placeholder:text-[#6E6E73] focus:outline-none focus:border-[#6B0020] transition-colors disabled:opacity-60"
              />
              <input
                type="text"
                placeholder="Cognome"
                required
                value={cognome}
                onChange={(e) => setCognome(e.target.value)}
                disabled={loading}
                className="bg-transparent border-b border-[#1D1D1F] text-[#1D1D1F] font-barlow text-[16px] py-3 placeholder:text-[#6E6E73] focus:outline-none focus:border-[#6B0020] transition-colors disabled:opacity-60"
              />
              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className="bg-transparent border-b border-[#1D1D1F] text-[#1D1D1F] font-barlow text-[16px] py-3 placeholder:text-[#6E6E73] focus:outline-none focus:border-[#6B0020] transition-colors disabled:opacity-60"
              />
              <input
                type="tel"
                placeholder="Numero di telefono"
                required
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                disabled={loading}
                className="bg-transparent border-b border-[#1D1D1F] text-[#1D1D1F] font-barlow text-[16px] py-3 placeholder:text-[#6E6E73] focus:outline-none focus:border-[#6B0020] transition-colors disabled:opacity-60"
              />

              <div className="mt-2">
                <label className="block font-barlow-condensed text-[11px] tracking-[1px] uppercase text-[#6E6E73] mb-2">
                  Corso
                </label>
                <input
                  type="text"
                  value={courseName}
                  readOnly
                  aria-readonly="true"
                  className="w-full bg-[#F5F5F7] border border-[#E5E5E5] text-[#1D1D1F] font-barlow text-[15px] px-4 py-3 cursor-default focus:outline-none"
                  style={{ borderRadius: "2px" }}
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
                className="mt-4 bg-[#6B0020] text-white font-barlow font-semibold text-[15px] px-8 py-3 border border-[#6B0020] hover:bg-white hover:text-[#6B0020] hover:-translate-y-px transition-all duration-300 disabled:opacity-60 disabled:hover:bg-[#6B0020] disabled:hover:text-white disabled:hover:translate-y-0"
                style={{ borderRadius: "2px" }}
              >
                {loading ? "Invio in corso…" : "Invia richiesta"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
