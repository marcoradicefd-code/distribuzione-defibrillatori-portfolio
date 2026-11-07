import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

const SITE = SITE_URL;
const URL_PATH = `${SITE}/cookie-policy`;

export const metadata: Metadata = {
  title: "Cookie Policy | Distribuzione Defibrillatori",
  description:
    "Informativa sull'uso dei cookie e tecnologie similari ai sensi del Provvedimento del Garante del 10 giugno 2021.",
  alternates: { canonical: URL_PATH },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Cookie Policy | Distribuzione Defibrillatori",
    description: "Informativa sull'uso dei cookie e tecnologie similari.",
    siteName: "Distribuzione Defibrillatori",
    images: [
      {
        url: `${SITE}/opengraph-image.jpg`,
        secureUrl: `${SITE}/opengraph-image.jpg`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Distribuzione Defibrillatori — Cardioprotezione professionale",
      },
    ],
  },
};

const h2 = "font-barlow font-semibold text-[24px] md:text-[28px] text-[#1D1D1F] mb-4 leading-tight tracking-[-0.02em]";
const h3 = "font-barlow font-semibold text-[18px] md:text-[20px] text-[#1D1D1F] mt-6 mb-3";
const p = "font-barlow text-[16px] md:text-[17px] text-[#3D3D40] leading-[1.7] mb-4";
const ul = "font-barlow text-[16px] md:text-[17px] text-[#3D3D40] leading-[1.7] list-disc pl-6 space-y-2 mb-5";
const linkCls = "text-[#6B0020] underline underline-offset-2 hover:text-[#8B0028] transition-colors";

export default function CookiePolicyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Cookie Policy", url: URL_PATH },
        ]}
      />
      <Navbar variant="light" />

      <main>
        {/* Hero */}
        <section className="bg-bianco-sezione pt-32 pb-12 md:pt-40 md:pb-16">
          <div className="max-w-3xl mx-auto px-6">
            <p className="eyebrow text-[#6B0020] mb-4">Informativa</p>
            <h1 className="font-barlow font-semibold text-[36px] md:text-[44px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-4">
              Cookie Policy
            </h1>
            <p className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73]">
              Ultimo aggiornamento: 14 maggio 2026
            </p>
          </div>
        </section>

        {/* Contenuto */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-3xl mx-auto px-6">
            <p className={p}>
              La presente Cookie Policy descrive in dettaglio le tipologie e
              l&apos;utilizzo dei cookie e delle tecnologie analoghe sul sito
              distribuzionedefibrillatori.com (di seguito &ldquo;
              <strong>Sito</strong>&rdquo;), ai sensi del Regolamento (UE) 2016/679
              (&ldquo;<strong>GDPR</strong>&rdquo;), del Provvedimento del Garante per la
              protezione dei dati personali del 10 giugno 2021 e delle Linee guida cookie
              del 9 luglio 2021.
            </p>
            <p className={p}>
              Per le informazioni generali sul trattamento dei dati personali si rimanda
              alla{" "}
              <Link href="/privacy-policy" className={linkCls}>
                Privacy Policy
              </Link>
              .
            </p>

            {/* 1 */}
            <section className="mt-12">
              <h2 className={h2}>1. Cosa sono i cookie</h2>
              <p className={p}>
                I <strong>cookie</strong> sono piccoli file di testo che i siti web
                visitati inviano al browser dell&apos;utente, dove vengono memorizzati e
                successivamente ritrasmessi al sito stesso alla visita successiva. Insieme
                ai cookie il Sito può utilizzare altre tecnologie analoghe (web beacon,
                pixel, local storage del browser) che, per semplicità, in questa Cookie
                Policy sono complessivamente denominate &ldquo;cookie&rdquo;.
              </p>
              <p className={p}>I cookie possono essere:</p>
              <ul className={ul}>
                <li>
                  <strong>Di prima parte</strong>: installati direttamente dal Titolare del
                  Sito
                </li>
                <li>
                  <strong>Di terze parti</strong>: installati da soggetti diversi (es.
                  Google, fornitori di servizi analitici), che operano in autonomia ai
                  sensi delle proprie privacy policy
                </li>
              </ul>
              <p className={p}>In base alla durata, i cookie si distinguono in:</p>
              <ul className={ul}>
                <li>
                  <strong>Cookie di sessione</strong>: cancellati automaticamente alla
                  chiusura del browser
                </li>
                <li>
                  <strong>Cookie persistenti</strong>: rimangono memorizzati fino a una
                  data di scadenza predefinita o fino alla cancellazione manuale da parte
                  dell&apos;utente
                </li>
              </ul>
            </section>

            {/* 2 */}
            <section className="mt-12">
              <h2 className={h2}>2. Tipologie di cookie utilizzati su questo Sito</h2>
              <p className={p}>
                Il Sito utilizza le seguenti categorie di cookie, identificate secondo la
                classificazione del Garante:
              </p>

              <h3 className={h3}>2.1 Cookie tecnici (sempre attivi)</h3>
              <p className={p}>
                I <strong>cookie tecnici</strong> sono indispensabili al corretto
                funzionamento del Sito e sono installati senza richiedere il consenso
                dell&apos;utente, ai sensi dell&apos;art. 122 D.Lgs. 196/2003.
              </p>
              <p className={p}>Comprendono:</p>
              <ul className={ul}>
                <li>
                  <strong>Cookie di navigazione</strong>: consentono il normale
                  funzionamento del Sito (es. mantenimento della sessione, gestione delle
                  preferenze di lingua)
                </li>
                <li>
                  <strong>Cookie di sicurezza</strong>: utilizzati per prevenire abusi (es.
                  attacchi CSRF) e garantire la sicurezza della navigazione
                </li>
                <li>
                  <strong>Cookie di gestione del consenso</strong>: memorizzano le scelte
                  dell&apos;utente espresse tramite il banner di consenso, in conformità ai
                  requisiti del Garante
                </li>
              </ul>

              <h3 className={h3}>2.2 Cookie analitici (richiedono consenso)</h3>
              <p className={p}>
                I <strong>cookie analitici</strong> raccolgono informazioni aggregate e
                anonime sull&apos;utilizzo del Sito (es. numero di visitatori, pagine più
                viste, tempo di permanenza) per finalità statistiche.
              </p>
              <p className={p}>
                Su questo Sito sono utilizzati cookie analitici di terze parti forniti da{" "}
                <strong>Google Analytics 4</strong> (Google LLC, USA), configurati con:
              </p>
              <ul className={ul}>
                <li>
                  <strong>Anonimizzazione IP</strong> attiva (l&apos;indirizzo IP viene
                  troncato prima dell&apos;elaborazione)
                </li>
                <li>
                  <strong>Disabilitazione delle funzioni di pubblicità personalizzata</strong>
                </li>
                <li>
                  <strong>Consent Mode v2</strong> di Google: i dati analitici vengono
                  raccolti solo dopo il consenso esplicito dell&apos;utente
                </li>
              </ul>
              <p className={p}>
                Senza il consenso, le richieste verso Google Analytics sono bloccate.
              </p>

              <h3 className={h3}>2.3 Cookie di marketing/profilazione</h3>
              <p className={p}>
                Allo stato attuale il Sito <strong>non utilizza</strong> cookie di
                marketing o di profilazione di terze parti (es. Facebook Pixel, Google Ads,
                LinkedIn Insight Tag).
              </p>
              <p className={p}>
                Qualora in futuro tali cookie venissero introdotti, l&apos;utente verrà
                informato tramite aggiornamento della presente Cookie Policy e il loro
                utilizzo sarà subordinato al consenso esplicito.
              </p>
            </section>

            {/* 3 — Cookiebot Declaration */}
            <section className="mt-12">
              <h2 className={h2}>3. Elenco dettagliato dei cookie utilizzati</h2>
              <p className={p}>
                Di seguito è riportato l&apos;elenco aggiornato in tempo reale dei cookie
                scansionati sul Sito tramite il servizio Cookiebot. La tabella è generata
                automaticamente in base alle terze parti effettivamente attive:
              </p>
              <div id="cookie-declaration" className="my-8">
                <Script
                  id="CookieDeclaration"
                  src="https://consent.cookiebot.com/504e1fee-cc4d-491d-a352-e7336ca7b4f2/cd.js"
                  strategy="afterInteractive"
                />
              </div>
              <p className="font-barlow text-[14px] md:text-[15px] text-[#6E6E73] italic leading-[1.6] mb-4">
                (La tabella sopra è popolata automaticamente dal servizio Cookiebot
                all&apos;apertura della pagina. Se non visualizzi la tabella, verifica che
                JavaScript sia abilitato nel tuo browser.)
              </p>
            </section>

            {/* 4 */}
            <section className="mt-12">
              <h2 className={h2}>4. Cookie di terze parti e relative privacy policy</h2>
              <p className={p}>
                I cookie di terze parti utilizzati sul Sito sono soggetti alle privacy
                policy dei rispettivi fornitori. Si consigliano i seguenti collegamenti per
                approfondimenti:
              </p>
              <ul className={ul}>
                <li>
                  <strong>Google Analytics</strong>:{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkCls}
                  >
                    Privacy Policy Google
                  </a>{" "}
                  —{" "}
                  <a
                    href="https://policies.google.com/technologies/partner-sites"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkCls}
                  >
                    Come Google usa i dati
                  </a>{" "}
                  —{" "}
                  <a
                    href="https://tools.google.com/dlpage/gaoptout"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkCls}
                  >
                    Opt-out browser add-on
                  </a>
                </li>
                <li>
                  <strong>Cookiebot (Cybot A/S)</strong>:{" "}
                  <a
                    href="https://www.cookiebot.com/en/privacy-policy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkCls}
                  >
                    Privacy Policy Cookiebot
                  </a>
                </li>
              </ul>
              <p className={p}>
                Il Titolare non ha accesso né controllo diretto sui cookie installati da
                terze parti tramite tali servizi.
              </p>
            </section>

            {/* 5 */}
            <section className="mt-12">
              <h2 className={h2}>5. Come gestire le preferenze sui cookie</h2>
              <p className={p}>L&apos;utente può in qualsiasi momento:</p>

              <h3 className={h3}>5.1 Modificare le proprie preferenze tramite il banner</h3>
              <p className={p}>
                È possibile riaprire il banner di gestione dei cookie cliccando sul
                pulsante <strong>&ldquo;Gestisci preferenze cookie&rdquo;</strong> presente
                nel footer di ogni pagina del Sito. Da lì è possibile concedere o revocare
                il consenso in modo granulare per ogni categoria di cookie.
              </p>

              <h3 className={h3}>5.2 Disabilitare i cookie tramite il browser</h3>
              <p className={p}>
                L&apos;utente può modificare le impostazioni del proprio browser per
                bloccare, accettare o cancellare i cookie. Si segnalano le istruzioni dei
                principali browser:
              </p>
              <ul className={ul}>
                <li>
                  <strong>Google Chrome</strong>:{" "}
                  <a
                    href="https://support.google.com/chrome/answer/95647"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkCls}
                  >
                    Gestione cookie Chrome
                  </a>
                </li>
                <li>
                  <strong>Mozilla Firefox</strong>:{" "}
                  <a
                    href="https://support.mozilla.org/it/kb/Gestione%20dei%20cookie"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkCls}
                  >
                    Gestione cookie Firefox
                  </a>
                </li>
                <li>
                  <strong>Safari (macOS / iOS)</strong>:{" "}
                  <a
                    href="https://support.apple.com/it-it/guide/safari/sfri11471/mac"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkCls}
                  >
                    Gestione cookie Safari
                  </a>
                </li>
                <li>
                  <strong>Microsoft Edge</strong>:{" "}
                  <a
                    href="https://support.microsoft.com/it-it/microsoft-edge/eliminare-i-cookie-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkCls}
                  >
                    Gestione cookie Edge
                  </a>
                </li>
              </ul>
              <p className={p}>
                La disabilitazione totale dei cookie tecnici potrebbe compromettere il
                corretto funzionamento del Sito.
              </p>

              <h3 className={h3}>5.3 Opporsi alla raccolta di dati di Google Analytics</h3>
              <p className={p}>
                Per opporsi specificamente alla raccolta di dati da parte di Google
                Analytics, è possibile installare il{" "}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkCls}
                >
                  componente aggiuntivo del browser per la disattivazione di Google
                  Analytics
                </a>
                .
              </p>
            </section>

            {/* 6 */}
            <section className="mt-12">
              <h2 className={h2}>6. Modifiche alla presente Cookie Policy</h2>
              <p className={p}>
                Il Titolare si riserva il diritto di modificare la presente Cookie Policy
                in qualsiasi momento per adeguarsi a evoluzioni normative o tecnologiche
                del Sito.
              </p>
              <p className={p}>
                La versione aggiornata sarà sempre disponibile su questa pagina, con
                indicazione della data di ultimo aggiornamento in apertura del documento.
              </p>
              <p className={p}>
                Si raccomanda agli utenti di consultare periodicamente questa pagina.
              </p>
            </section>

            {/* 7 */}
            <section className="mt-12">
              <h2 className={h2}>7. Contatti</h2>
              <p className={p}>
                Per qualsiasi domanda relativa all&apos;uso dei cookie su questo Sito o
                all&apos;esercizio dei propri diritti in materia di protezione dei dati
                personali, è possibile contattare:
              </p>
              <ul className={ul}>
                <li>
                  <strong>Distribuzione Defibrillatori S.r.l.</strong>
                </li>
                <li>
                  Email:{" "}
                  <a
                    href="mailto:simona.buono@distribuzionedefibrillatori.com"
                    className={linkCls}
                  >
                    simona.buono@distribuzionedefibrillatori.com
                  </a>
                </li>
                <li>Sede: Via Carloforte 60, 09123 Cagliari</li>
                <li>P.IVA: 04225360926</li>
              </ul>
            </section>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
