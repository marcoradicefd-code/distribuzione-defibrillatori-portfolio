"use client";

import { useState } from "react";
import Image from "next/image";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { submitLeadMagnet } from "@/lib/form-submit";
import TurnstileWidget from "@/components/TurnstileWidget";

export default function LeadMagnet() {
  const ref = useScrollAnimation();
  const [nome, setNome] = useState("");
  const [cognome, setCognome] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [consenso, setConsenso] = useState(false);
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [formLoadedAt] = useState(() => new Date().toISOString());
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg(null);
    const result = await submitLeadMagnet({
      nome,
      cognome,
      email,
      telefono,
      consenso,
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
    <section className="bg-[#6B0020] py-20 md:py-[120px]" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="scroll-fade flex flex-col items-center md:flex-row md:items-stretch gap-10 md:gap-14">
          {/* Cover rivista — alta quanto l'intera colonna testo di fianco */}
          <div className="relative w-full max-w-sm aspect-[3/4] md:max-w-none md:aspect-auto md:w-[clamp(340px,38%,440px)] md:self-stretch flex-shrink-0">
            <Image
              src="/cover_rivista.jpg"
              alt="4 Minuti — la guida alla cardioprotezione"
              fill
              sizes="(min-width: 768px) 440px, 100vw"
              className="object-contain object-center"
              unoptimized
            />
          </div>

          <div className="w-full md:flex-1">
            <h2 className="font-barlow font-bold text-[56px] md:text-[72px] text-white leading-[1] tracking-[-0.03em] mb-6">
              4 Minuti.
            </h2>
            <p className="font-barlow text-[17px] text-white/85 leading-[1.6] mb-8 max-w-[680px]">
              Il tempo che separa la vita dalla morte. Scarica la guida gratuita alla
              cardioprotezione &mdash; normativa, scelta del DAE, obblighi per la tua struttura.
            </p>
            {status === "success" ? (
              <div className="max-w-md font-barlow">
                <p className="text-white text-[18px] mb-1">Grazie!</p>
                <p className="text-white/80 text-[15px]">
                  Controlla la tua casella: ti abbiamo inviato la rivista.
                </p>
              </div>
            ) : (
              <form
                className="flex flex-col gap-3 max-w-md"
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
                  <label htmlFor="leadmagnet-website">Website (lascia vuoto)</label>
                  <input
                    type="text"
                    id="leadmagnet-website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Il tuo nome"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    disabled={loading}
                    autoComplete="given-name"
                    className="w-full bg-transparent text-white font-barlow text-[15px] px-4 py-3 rounded-sm border border-white/40 placeholder:text-white/60 focus:outline-none focus:border-white transition-colors disabled:opacity-60"
                  />
                  <input
                    type="text"
                    placeholder="Il tuo cognome"
                    required
                    value={cognome}
                    onChange={(e) => setCognome(e.target.value)}
                    disabled={loading}
                    autoComplete="family-name"
                    className="w-full bg-transparent text-white font-barlow text-[15px] px-4 py-3 rounded-sm border border-white/40 placeholder:text-white/60 focus:outline-none focus:border-white transition-colors disabled:opacity-60"
                  />
                </div>
                <input
                  type="email"
                  placeholder="La tua email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  autoComplete="email"
                  className="bg-transparent text-white font-barlow text-[15px] px-4 py-3 rounded-sm border border-white/40 placeholder:text-white/60 focus:outline-none focus:border-white transition-colors disabled:opacity-60"
                />
                <input
                  type="tel"
                  placeholder="Il tuo numero di telefono"
                  required
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  disabled={loading}
                  autoComplete="tel"
                  inputMode="tel"
                  className="bg-transparent text-white font-barlow text-[15px] px-4 py-3 rounded-sm border border-white/40 placeholder:text-white/60 focus:outline-none focus:border-white transition-colors disabled:opacity-60"
                />
                <label className="flex items-start gap-2.5 font-barlow text-white/80 text-[13px] leading-[1.5] cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={consenso}
                    onChange={(e) => setConsenso(e.target.checked)}
                    disabled={loading}
                    className="mt-0.5 h-4 w-4 flex-shrink-0 rounded-sm accent-white"
                  />
                  <span>
                    Acconsento al trattamento dei miei dati per ricevere la
                    rivista e comunicazioni informative, come descritto nella{" "}
                    <a
                      href="/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:opacity-80"
                    >
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>
                <button
                  type="submit"
                  disabled={loading || !turnstileToken}
                  className="self-start bg-white text-[#6B0020] font-barlow font-semibold text-[15px] px-6 py-3 rounded-sm border-2 border-white hover:bg-transparent hover:text-white hover:-translate-y-px transition-all duration-300 whitespace-nowrap disabled:opacity-60 disabled:hover:bg-white disabled:hover:text-[#6B0020] disabled:hover:translate-y-0"
                >
                  {loading ? "Invio…" : "Scarica gratis"}
                </button>
              </form>
            )}
            <TurnstileWidget
              onToken={setTurnstileToken}
              onError={() => {
                setErrorMsg("Verifica anti-spam non riuscita. Ricarica la pagina.");
                setStatus("error");
              }}
            />
            {status === "error" && (
              <p className="mt-4 font-barlow text-white text-[14px] max-w-md" role="alert">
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
          </div>
        </div>
      </div>
    </section>
  );
}
