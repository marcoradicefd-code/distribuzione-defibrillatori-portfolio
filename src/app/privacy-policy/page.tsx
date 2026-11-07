import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

const SITE = SITE_URL;
const URL_PATH = `${SITE}/privacy-policy`;

export const metadata: Metadata = {
  title: "Privacy Policy | Distribuzione Defibrillatori",
  description:
    "Informativa sul trattamento dei dati personali ai sensi del Regolamento UE 2016/679 (GDPR).",
  alternates: { canonical: URL_PATH },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Privacy Policy | Distribuzione Defibrillatori",
    description:
      "Informativa sul trattamento dei dati personali (GDPR).",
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
const tableWrap = "overflow-x-auto -mx-2 px-2 my-6";
const table = "w-full border-collapse text-left font-barlow text-[15px] md:text-[16px]";
const thCls = "border border-[#E5E5E5] bg-bianco-sezione font-semibold text-[#1D1D1F] px-4 py-3 align-top";
const tdCls = "border border-[#E5E5E5] text-[#3D3D40] leading-[1.6] px-4 py-3 align-top";

export default function PrivacyPolicyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: "Privacy Policy", url: URL_PATH },
        ]}
      />
      <Navbar variant="light" />

      <main>
        {/* Hero */}
        <section className="bg-bianco-sezione pt-32 pb-12 md:pt-40 md:pb-16">
          <div className="max-w-3xl mx-auto px-6">
            <p className="eyebrow text-[#6B0020] mb-4">Informativa</p>
            <h1 className="font-barlow font-semibold text-[36px] md:text-[44px] text-[#1D1D1F] leading-[1.1] tracking-[-0.03em] mb-4">
              Privacy Policy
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
              La presente Privacy Policy descrive le modalità con cui Distribuzione
              Defibrillatori S.r.l. (di seguito &ldquo;
              <strong>Titolare</strong>&rdquo; o &ldquo;<strong>DDD</strong>&rdquo;)
              tratta i dati personali degli utenti che interagiscono con il sito web
              distribuzionedefibrillatori.com (di seguito &ldquo;<strong>Sito</strong>
              &rdquo;) e con i servizi correlati.
            </p>
            <p className={p}>
              Il presente documento è redatto in conformità al Regolamento (UE) 2016/679
              (&ldquo;<strong>GDPR</strong>&rdquo;), al D.Lgs. 196/2003 (&ldquo;
              <strong>Codice Privacy</strong>&rdquo;) come modificato dal D.Lgs. 101/2018, e
              alle linee guida del Garante per la protezione dei dati personali.
            </p>

            {/* 1 */}
            <section className="mt-12">
              <h2 className={h2}>1. Titolare del trattamento</h2>
              <ul className={ul}>
                <li>
                  <strong>Denominazione</strong>: Distribuzione Defibrillatori S.r.l.
                </li>
                <li>
                  <strong>Sede legale</strong>: Via Carloforte 60, 09123 Cagliari (CA)
                </li>
                <li>
                  <strong>Codice Fiscale / Partita IVA</strong>: 04225360926
                </li>
                <li>
                  <strong>Email di contatto privacy</strong>:{" "}
                  <a
                    href="mailto:simona.buono@distribuzionedefibrillatori.com"
                    className={linkCls}
                  >
                    simona.buono@distribuzionedefibrillatori.com
                  </a>
                </li>
                <li>
                  <strong>Telefono</strong>:{" "}
                  <a href="tel:+393455665511" className={linkCls}>
                    +39 345 5665511
                  </a>
                </li>
              </ul>
              <p className={p}>
                Il Titolare non ha nominato un Responsabile della Protezione dei Dati (DPO),
                in quanto le attività di trattamento svolte non rientrano nelle ipotesi di
                nomina obbligatoria previste dall&apos;art. 37 GDPR.
              </p>
            </section>

            {/* 2 */}
            <section className="mt-12">
              <h2 className={h2}>2. Tipologie di dati personali raccolti</h2>
              <p className={p}>
                Il Titolare raccoglie e tratta le seguenti categorie di dati personali:
              </p>

              <h3 className={h3}>2.1 Dati forniti volontariamente dall&apos;utente</h3>
              <ul className={ul}>
                <li>
                  <strong>Dati di contatto e identificativi</strong>: nome, cognome,
                  indirizzo email, numero di telefono, ragione sociale dell&apos;azienda (se
                  compilato), oggetto della richiesta, contenuto del messaggio. Tali dati
                  sono raccolti tramite i form presenti sul Sito (richiesta di consulenza,
                  contatti, iscrizione corsi di formazione, richiesta informazioni
                  prodotti).
                </li>
                <li>
                  <strong>Dati di iscrizione a corsi di formazione</strong>: oltre ai dati
                  di contatto, possono essere raccolti dati professionali (qualifica, ente
                  di appartenenza) e dati funzionali alla partecipazione al corso.
                </li>
              </ul>

              <h3 className={h3}>2.2 Dati raccolti automaticamente durante la navigazione</h3>
              <ul className={ul}>
                <li>
                  <strong>Dati tecnici di navigazione</strong>: indirizzo IP (anonimizzato),
                  tipo di browser, sistema operativo, lingua del browser, data e ora di
                  accesso, pagine visitate, eventuali errori riscontrati.
                </li>
                <li>
                  <strong>Dati raccolti tramite cookie</strong>: si rimanda alla{" "}
                  <Link href="/cookie-policy" className={linkCls}>
                    Cookie Policy
                  </Link>{" "}
                  per il dettaglio completo dei cookie utilizzati, delle finalità e delle
                  modalità di gestione del consenso.
                </li>
              </ul>
            </section>

            {/* 3 */}
            <section className="mt-12">
              <h2 className={h2}>3. Finalità e basi giuridiche del trattamento</h2>
              <p className={p}>
                I dati personali raccolti sono trattati per le seguenti finalità, ciascuna
                con la corrispondente base giuridica:
              </p>
              <div className={tableWrap}>
                <table className={table}>
                  <thead>
                    <tr>
                      <th className={thCls} scope="col">Finalità</th>
                      <th className={thCls} scope="col">Base giuridica (GDPR Art. 6)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className={tdCls}>
                        Rispondere alle richieste inviate tramite form (consulenza,
                        informazioni, contatti)
                      </td>
                      <td className={tdCls}>
                        Esecuzione di misure precontrattuali su richiesta
                        dell&apos;interessato — Art. 6.1.b
                      </td>
                    </tr>
                    <tr>
                      <td className={tdCls}>
                        Erogazione dei servizi richiesti (consulenza, corsi di formazione,
                        fornitura defibrillatori)
                      </td>
                      <td className={tdCls}>Esecuzione del contratto — Art. 6.1.b</td>
                    </tr>
                    <tr>
                      <td className={tdCls}>
                        Adempimento obblighi fiscali, contabili e di legge
                      </td>
                      <td className={tdCls}>Obbligo legale — Art. 6.1.c</td>
                    </tr>
                    <tr>
                      <td className={tdCls}>
                        Invio di comunicazioni informative e commerciali (newsletter,
                        iniziative formative)
                      </td>
                      <td className={tdCls}>
                        Consenso esplicito dell&apos;interessato — Art. 6.1.a
                      </td>
                    </tr>
                    <tr>
                      <td className={tdCls}>
                        Analisi statistica anonima del traffico del Sito tramite Google
                        Analytics
                      </td>
                      <td className={tdCls}>
                        Consenso esplicito tramite banner cookie — Art. 6.1.a
                      </td>
                    </tr>
                    <tr>
                      <td className={tdCls}>
                        Sicurezza del Sito e prevenzione di abusi (es. attacchi
                        informatici)
                      </td>
                      <td className={tdCls}>
                        Legittimo interesse del Titolare — Art. 6.1.f
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className={p}>
                Il consenso al trattamento per finalità di marketing diretto e analytics è{" "}
                <strong>facoltativo</strong> e revocabile in qualsiasi momento senza
                pregiudicare la liceità del trattamento basato sul consenso prestato prima
                della revoca.
              </p>
            </section>

            {/* 4 */}
            <section className="mt-12">
              <h2 className={h2}>4. Modalità del trattamento</h2>
              <p className={p}>
                I dati personali sono trattati con strumenti informatici e telematici,
                adottando misure tecniche e organizzative adeguate a garantirne la
                sicurezza, la riservatezza e l&apos;integrità, in conformità all&apos;art.
                32 GDPR. In particolare:
              </p>
              <ul className={ul}>
                <li>Trasmissione dati in HTTPS con certificato TLS valido</li>
                <li>Accessi limitati a personale autorizzato e formato</li>
                <li>Backup periodici e procedure di recovery</li>
                <li>Monitoraggio degli accessi e dei tentativi di intrusione</li>
                <li>Aggiornamento costante dei sistemi di protezione</li>
              </ul>
              <p className={p}>
                Il trattamento non comporta processi decisionali automatizzati né attività
                di profilazione ai sensi dell&apos;art. 22 GDPR.
              </p>
            </section>

            {/* 5 */}
            <section className="mt-12">
              <h2 className={h2}>5. Periodo di conservazione</h2>
              <p className={p}>
                I dati personali sono conservati per il tempo strettamente necessario al
                perseguimento delle finalità per cui sono stati raccolti, e comunque
                secondo i seguenti termini:
              </p>
              <ul className={ul}>
                <li>
                  <strong>
                    Dati relativi a richieste di contatto/consulenza non perfezionate
                  </strong>
                  : 24 mesi dalla ricezione, salvo successivo follow-up commerciale
                </li>
                <li>
                  <strong>Dati relativi a clienti (contratti perfezionati)</strong>: 10
                  anni dalla cessazione del rapporto, in osservanza degli obblighi fiscali
                  e contabili
                </li>
                <li>
                  <strong>Dati relativi a newsletter e marketing</strong>: fino alla revoca
                  del consenso da parte dell&apos;interessato
                </li>
                <li>
                  <strong>Dati raccolti tramite Google Analytics</strong>: 14 mesi
                  (impostazione predefinita)
                </li>
                <li>
                  <strong>Log di sistema e dati tecnici di navigazione</strong>: massimo 12
                  mesi
                </li>
              </ul>
              <p className={p}>
                Al termine del periodo di conservazione i dati sono cancellati in modo
                sicuro o resi anonimi in modo permanente.
              </p>
            </section>

            {/* 6 */}
            <section className="mt-12">
              <h2 className={h2}>
                6. Categorie di destinatari e responsabili esterni del trattamento
              </h2>
              <p className={p}>I dati personali possono essere comunicati a:</p>
              <ul className={ul}>
                <li>
                  <strong>Personale autorizzato del Titolare</strong> (dipendenti e
                  collaboratori) per le sole finalità connesse al trattamento
                </li>
                <li>
                  <strong>Fornitori di servizi esterni</strong> che operano in qualità di
                  Responsabili del trattamento ai sensi dell&apos;art. 28 GDPR, regolarmente
                  nominati con apposito contratto:
                  <ul className="list-[circle] pl-6 mt-2 space-y-1">
                    <li>
                      <strong>Vercel Inc.</strong> (hosting del Sito) — Stati Uniti, con
                      Standard Contractual Clauses (SCC)
                    </li>
                    <li>
                      <strong>Sanity.io / Sanity Inc.</strong> (gestione contenuti) —
                      Norvegia/Stati Uniti, con SCC
                    </li>
                    <li>
                      <strong>Google LLC</strong> (Google Analytics) — Stati Uniti, con SCC
                    </li>
                    <li>
                      <strong>Cybot A/S</strong> (Cookiebot, gestione consenso cookie) —
                      Danimarca (UE)
                    </li>
                    <li>
                      <strong>Zapier Inc.</strong> (orchestrazione webhook form) — Stati
                      Uniti, con SCC
                    </li>
                    <li>
                      <strong>ActiveCampaign LLC</strong> (email marketing, qualora attivato
                      in futuro) — Stati Uniti, con SCC
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Consulenti professionali</strong> (commercialista, consulente del
                  lavoro, legale) per finalità di adempimento di obblighi di legge
                </li>
                <li>
                  <strong>Autorità pubbliche</strong> quando richiesto dalla legge
                </li>
              </ul>
              <p className={p}>
                I dati non sono diffusi né ceduti a terzi per finalità di marketing
                autonomo.
              </p>
            </section>

            {/* 7 */}
            <section className="mt-12">
              <h2 className={h2}>7. Trasferimento dei dati al di fuori dell&apos;UE</h2>
              <p className={p}>
                Alcuni dei fornitori sopra elencati (in particolare Vercel, Google, Zapier
                ed eventualmente ActiveCampaign) hanno sede negli Stati Uniti o trattano
                dati al di fuori dell&apos;Unione Europea.
              </p>
              <p className={p}>
                In tali casi il trasferimento avviene in conformità all&apos;art. 46 GDPR
                mediante:
              </p>
              <ul className={ul}>
                <li>
                  <strong>Standard Contractual Clauses</strong> (SCC) approvate dalla
                  Commissione Europea con Decisione 2021/914
                </li>
                <li>
                  Adesione al <strong>Data Privacy Framework</strong> UE-USA, ove
                  applicabile
                </li>
                <li>
                  Adozione di misure tecniche supplementari (cifratura in transito e a
                  riposo)
                </li>
              </ul>
              <p className={p}>
                Copia delle garanzie applicate può essere richiesta scrivendo all&apos;email
                indicata al punto 1.
              </p>
            </section>

            {/* 8 */}
            <section className="mt-12">
              <h2 className={h2}>8. Diritti dell&apos;interessato</h2>
              <p className={p}>
                In qualità di interessato, l&apos;utente ha diritto in qualunque momento di:
              </p>
              <ul className={ul}>
                <li>
                  <strong>Accesso</strong> (Art. 15 GDPR): ottenere conferma del trattamento
                  e accedere ai propri dati
                </li>
                <li>
                  <strong>Rettifica</strong> (Art. 16): chiedere la correzione di dati
                  inesatti o l&apos;integrazione di dati incompleti
                </li>
                <li>
                  <strong>Cancellazione</strong> (Art. 17): ottenere la cancellazione dei
                  dati (&ldquo;diritto all&apos;oblio&rdquo;) nei casi previsti
                </li>
                <li>
                  <strong>Limitazione del trattamento</strong> (Art. 18): chiedere la
                  limitazione del trattamento nei casi previsti
                </li>
                <li>
                  <strong>Portabilità dei dati</strong> (Art. 20): ricevere i propri dati in
                  formato strutturato e leggibile, e trasmetterli ad altro titolare
                </li>
                <li>
                  <strong>Opposizione al trattamento</strong> (Art. 21): opporsi al
                  trattamento per motivi connessi alla propria situazione particolare, in
                  particolare per finalità di marketing diretto
                </li>
                <li>
                  <strong>Revoca del consenso</strong> (Art. 7.3): revocare il consenso
                  prestato in qualsiasi momento, senza pregiudicare la liceità del
                  trattamento svolto prima della revoca
                </li>
                <li>
                  <strong>Reclamo all&apos;Autorità di controllo</strong> (Art. 77): proporre
                  reclamo al Garante per la protezione dei dati personali (
                  <a
                    href="https://www.garanteprivacy.it"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkCls}
                  >
                    www.garanteprivacy.it
                  </a>
                  )
                </li>
              </ul>
            </section>

            {/* 9 */}
            <section className="mt-12">
              <h2 className={h2}>9. Come esercitare i diritti</h2>
              <p className={p}>
                L&apos;interessato può esercitare i diritti sopra indicati inviando una
                richiesta scritta a:
              </p>
              <ul className={ul}>
                <li>
                  <strong>Email</strong>:{" "}
                  <a
                    href="mailto:simona.buono@distribuzionedefibrillatori.com"
                    className={linkCls}
                  >
                    simona.buono@distribuzionedefibrillatori.com
                  </a>
                </li>
                <li>
                  <strong>Posta</strong>: Distribuzione Defibrillatori S.r.l., Via
                  Carloforte 60, 09123 Cagliari
                </li>
              </ul>
              <p className={p}>
                La richiesta deve essere accompagnata da copia di un documento di identità
                in corso di validità per consentire l&apos;identificazione del richiedente.
              </p>
              <p className={p}>
                Il Titolare si impegna a fornire riscontro entro 30 giorni dalla ricezione
                della richiesta, prorogabili di ulteriori 60 giorni in caso di particolare
                complessità, come previsto dall&apos;art. 12.3 GDPR.
              </p>
              <p className={p}>
                L&apos;esercizio dei diritti è gratuito, salvo che la richiesta sia
                manifestamente infondata o eccessiva.
              </p>
            </section>

            {/* 10 */}
            <section className="mt-12">
              <h2 className={h2}>10. Modifiche alla presente Privacy Policy</h2>
              <p className={p}>
                Il Titolare si riserva il diritto di modificare la presente Privacy Policy
                in qualsiasi momento, anche per adeguamenti normativi o per modifiche dei
                servizi offerti.
              </p>
              <p className={p}>
                La versione aggiornata sarà sempre disponibile su questa pagina. La data di
                ultimo aggiornamento è indicata in apertura del documento.
              </p>
              <p className={p}>
                Si invita l&apos;utente a consultare periodicamente questa pagina per
                essere informato sulle eventuali modifiche.
              </p>
            </section>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
