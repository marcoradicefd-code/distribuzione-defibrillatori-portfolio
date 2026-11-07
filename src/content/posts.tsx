import type { ReactNode } from "react";
import BlogImage from "@/components/BlogImage";

export interface Post {
  slug: string;
  title: string;
  category: string;
  tags?: string[];
  excerpt: string;
  date: string;
  isoDate: string;
  readingTime: string;
  coverImage: string;
  navbarVariant?: "light" | "dark";
  navbarLogo?: "standard" | "negative";
  body: ReactNode;
}

export function estimateReadingTime(wordCount: number): string {
  const minutes = Math.max(1, Math.round(wordCount / 220));
  return `${minutes} min di lettura`;
}

const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="font-barlow font-semibold text-[28px] text-testo-chiaro leading-[1.2] tracking-[-0.02em] mt-12 mb-4">
    {children}
  </h2>
);
const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="font-barlow font-semibold text-[22px] text-testo-chiaro leading-[1.2] mt-8 mb-3">
    {children}
  </h3>
);
const P = ({ children }: { children: ReactNode }) => (
  <p className="font-barlow text-[17px] text-testo-chiaro leading-[1.8] mb-5">
    {children}
  </p>
);
const UL = ({ children }: { children: ReactNode }) => (
  <ul className="font-barlow text-[17px] text-testo-chiaro leading-[1.7] list-disc pl-6 space-y-2 mb-6">
    {children}
  </ul>
);
const Quote = ({ children }: { children: ReactNode }) => (
  <blockquote className="border-l-[3px] border-[#6B0020] pl-6 italic text-[#6E6E73] font-barlow text-[17px] leading-[1.7] my-8">
    {children}
  </blockquote>
);

// Helper per immagini inline negli articoli.
// Usa path assoluti relativi a /public (es. "/foto.png").
// Se l'immagine non carica, mostra un placeholder grigio.
export const Img = ({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) => (
  <figure className="my-8">
    <div className="relative aspect-[16/9] bg-[#F5F5F7] rounded-sm overflow-hidden">
      <BlogImage src={src} alt={alt} sizes="(min-width: 768px) 720px, 100vw" />
    </div>
    {caption && (
      <figcaption className="font-barlow-condensed text-[12px] tracking-[1px] uppercase text-[#6E6E73] text-center mt-3">
        {caption}
      </figcaption>
    )}
  </figure>
);

export const posts: Post[] = [
  {
    slug: "obbligo-defibrillatore-2026",
    title: "Obbligo defibrillatore 2026: chi deve averlo e cosa dice la legge",
    category: "Normativa",
    tags: ["legge 116/2021", "DPCM 2024", "PA", "scuole", "obbligo"],
    navbarVariant: "dark",
    excerpt:
      "La Legge 116/2021 e il DPCM 2024 hanno esteso l'obbligo del DAE a PA, scuole, trasporti e società sportive. Ecco cosa devi sapere.",
    date: "10 aprile 2026",
    isoDate: "2026-04-10",
    readingTime: "6 min di lettura",
    coverImage: "/Obbligo_defibrillatore_2026.png",
    body: (
      <>
        <P>
          Negli ultimi anni il quadro normativo italiano sui defibrillatori semiautomatici esterni
          (DAE) è cambiato in modo profondo. La <strong>Legge 4 agosto 2021 n. 116</strong>, nota
          come <em>«BLSD nelle scuole»</em>, e il successivo <strong>DPCM 23 ottobre 2024</strong>{" "}
          hanno introdotto un obbligo strutturato che riguarda Pubblica Amministrazione, scuole,
          università, mezzi di trasporto e società sportive. Capire chi è obbligato e con quali
          tempistiche è la prima cosa che ogni responsabile della sicurezza deve fare nel 2026.
        </P>

        <H2>Il quadro normativo: dalla Balduzzi alla Legge 116/2021</H2>
        <P>
          L&apos;obbligo del defibrillatore in Italia non nasce nel 2024. Il primo intervento
          rilevante è il <strong>Decreto Balduzzi del 2012</strong>, che ha imposto il DAE alle
          società sportive professionistiche e dilettantistiche. La Legge 116/2021 ha esteso il
          principio a tutto il settore pubblico e ha definito un percorso operativo culminato con
          il DPCM del 2024.
        </P>
        <P>
          Il messaggio del legislatore è chiaro: la cardioprotezione non è più un&apos;opzione,
          ma un requisito infrastrutturale dei luoghi a forte presenza di pubblico.
        </P>

        <H2>Chi è obbligato nel 2026</H2>
        <UL>
          <li>
            <strong>Pubblica Amministrazione con almeno 15 dipendenti</strong>: ministeri, enti
            locali, ospedali, ASL, agenzie pubbliche.
          </li>
          <li>
            <strong>Scuole di ogni ordine e grado</strong>, università e istituti di alta
            formazione.
          </li>
          <li>
            <strong>Aeroporti, stazioni ferroviarie e porti</strong> con un volume di traffico
            superiore a soglie definite dal DPCM.
          </li>
          <li>
            <strong>Mezzi di trasporto pubblico</strong> con tratte di durata superiore a 2 ore
            (treni a lunga percorrenza, traghetti, pullman extraurbani).
          </li>
          <li>
            <strong>Società sportive professionistiche e dilettantistiche</strong>, comprese le
            ASD: il DAE è obbligatorio durante gare e allenamenti.
          </li>
        </UL>

        <H2>Tempistiche e scadenze</H2>
        <P>
          Il DPCM 2024 prevede un periodo transitorio per l&apos;adeguamento. Le PA con più di 15
          dipendenti devono essersi dotate di almeno un DAE entro 18 mesi dall&apos;entrata in
          vigore, con priorità per le sedi a maggiore afflusso di pubblico. Le scuole devono
          allinearsi entro l&apos;anno scolastico 2025/2026.
        </P>

        <H2>Sanzioni e responsabilità</H2>
        <P>
          La mancata installazione del DAE, dove obbligatoria, espone l&apos;ente a sanzioni
          amministrative e a una responsabilità civile e penale aggravata in caso di evento
          cardiaco non gestito. L&apos;art. 2087 del Codice Civile impone al datore di lavoro di
          adottare tutte le misure necessarie a tutelare l&apos;integrità fisica dei lavoratori:
          l&apos;assenza di un DAE, in un contesto in cui è obbligatorio, costituisce violazione
          diretta di questo principio.
        </P>

        <Quote>
          La cardioprotezione non è solo conformità: è la differenza tra un episodio gestito in
          tre minuti e un decesso evitabile.
        </Quote>

        <H2>Come mettersi in regola</H2>
        <P>
          Mettersi in regola significa molto di più che acquistare un dispositivo. Servono:
          posizionamento corretto e segnalato, registrazione al 118 territoriale, formazione del
          personale (corso BLSD), manutenzione periodica delle piastre e della batteria, gestione
          dei controlli tecnici e — dove possibile — un sistema di monitoraggio remoto che avvisi
          in tempo reale di eventuali anomalie.
        </P>
        <P>
          Affrontare tutto questo in autonomia è complesso. Per questo lavoriamo con PA, aziende e
          società sportive in tutta Italia con un servizio integrato: scelta del dispositivo
          giusto, installazione, formazione e manutenzione monitorata.
        </P>
      </>
    ),
  },
  {
    slug: "quanto-costa-defibrillatore",
    title: "Quanto costa un defibrillatore? Guida completa ai costi reali",
    category: "Guide pratiche",
    tags: ["costi", "ciclo di vita", "batteria", "elettrodi", "manutenzione"],
    navbarVariant: "dark",
    excerpt:
      "Il prezzo di acquisto è solo l'inizio. Batterie, elettrodi, manutenzione: ecco quanto costa davvero un DAE nel tempo.",
    date: "5 aprile 2026",
    isoDate: "2026-04-05",
    readingTime: "5 min di lettura",
    coverImage: "/Quanto_costa_un_defibrillatore.png",
    body: (
      <>
        <P>
          La domanda <em>«quanto costa un defibrillatore?»</em> non ha una sola risposta. Il
          prezzo di listino di un DAE varia fra <strong>800 e 2.500 euro</strong>, ma il costo
          reale di possesso si calcola sull&apos;intero ciclo di vita: 8-10 anni, batterie,
          piastre, manutenzioni e formazione del personale. Ignorare questa visione complessiva
          è il primo errore di chi acquista guardando solo il listino.
        </P>

        <H2>Il prezzo di acquisto: cosa influisce</H2>
        <UL>
          <li>
            <strong>Tipologia</strong>: semiautomatico (più diffuso, costo medio) o
            completamente automatico (leggermente più caro).
          </li>
          <li>
            <strong>Tecnologia di onda</strong>: bifasica BTE con compensazione di impedenza
            (standard di mercato per efficacia su pazienti diversi).
          </li>
          <li>
            <strong>Connettività</strong>: i modelli con SIM 4G e monitoraggio remoto costano
            300-500 euro in più, ma riducono drasticamente i costi di gestione nel tempo.
          </li>
          <li>
            <strong>Resistenza ambientale</strong>: certificazioni IP55, MIL-STD, EN 1789 per
            ambulanze e contesti estremi.
          </li>
          <li>
            <strong>Garanzia</strong>: i marchi più seri offrono fino a <strong>8 anni</strong> di
            garanzia. È un indicatore della qualità del prodotto.
          </li>
        </UL>

        <H2>I costi nel tempo (quelli che nessuno ti dice)</H2>
        <P>
          Un DAE non è un acquisto che si fa una volta sola. Ecco i costi ricorrenti tipici:
        </P>
        <UL>
          <li>
            <strong>Batteria monouso</strong>: 160-300 € ogni 4-5 anni a seconda del modello.
          </li>
          <li>
            <strong>Coppia di elettrodi (piastre)</strong>: 60-130 € ogni 2 anni, anche se non
            utilizzati. Le piastre adulto/pediatrico con auto-ID costano un po&apos; di più ma
            evitano errori in emergenza.
          </li>
          <li>
            <strong>Manutenzione tecnica</strong>: circa 260 € ogni 2 anni, secondo la norma{" "}
            <strong>CEI EN 62353</strong>. È obbligatoria per dispositivi installati in luoghi
            pubblici.
          </li>
          <li>
            <strong>Corsi BLSD per il personale</strong>: indispensabili per garantire un
            intervento corretto, da rinnovare ogni 2 anni.
          </li>
        </UL>

        <H2>Lo sconto INAIL: fino al 28% sul premio</H2>
        <P>
          Il <strong>modello OT23</strong> dell&apos;INAIL premia le aziende che installano un DAE
          con uno sconto fino al 28% sul premio assicurativo annuale. L&apos;investimento iniziale
          si ammortizza spesso nel primo anno, e in molti casi il DAE diventa di fatto «gratuito»
          se inserito in un piano di prevenzione strutturato.
        </P>

        <H2>Perché non comprare il più economico</H2>
        <P>
          Sul mercato esistono DAE a meno di 700 euro, spesso con potenza di scarica depotenziata
          per rispettare standard europei minimi. Su pazienti con torace di grandi dimensioni o
          con specifici quadri clinici, queste scariche possono risultare insufficienti.
        </P>
        <P>
          Risparmiare 300 euro sul listino può significare un dispositivo che, nel momento
          critico, non riesce a ripristinare il ritmo cardiaco. Il vero costo del DAE non è il
          prezzo: è la sua efficacia certificata.
        </P>

        <Quote>
          Il defibrillatore più costoso è quello che non funziona quando serve.
        </Quote>

        <H2>Il nostro approccio</H2>
        <P>
          Distribuiamo solo dispositivi BeneHeart con tecnologia bifasica BTE, garanzia 8 anni e
          assistenza completa: dalla scelta del modello giusto alla manutenzione, fino al
          monitoraggio remoto. Una consulenza preliminare ti permette di pianificare il TCO
          (Total Cost of Ownership) reale prima di firmare qualsiasi ordine.
        </P>
      </>
    ),
  },
  {
    slug: "come-usare-defibrillatore",
    title: "Come usare un defibrillatore: guida passo per passo",
    category: "Guide pratiche",
    tags: ["BLSD", "primo soccorso", "DAE", "emergenza"],
    navbarVariant: "dark",
    excerpt:
      "Un DAE semiautomatico guida il soccorritore con istruzioni vocali. Ecco i passaggi fondamentali che tutti dovrebbero conoscere.",
    date: "1 aprile 2026",
    isoDate: "2026-04-01",
    readingTime: "5 min di lettura",
    coverImage: "/Come_usare_un_defibrillatore.png",
    body: (
      <>
        <P>
          Un defibrillatore semiautomatico esterno (DAE) è progettato per essere usato anche da
          chi non ha formazione medica. Le istruzioni vocali guidano il soccorritore passo per
          passo, e l&apos;analisi del ritmo cardiaco è automatica: la macchina decide se è
          necessario erogare lo shock, l&apos;operatore deve solo premere un pulsante. Conoscere
          la procedura significa essere pronti nei tre minuti che fanno la differenza.
        </P>

        <H2>Riconoscere l&apos;arresto cardiaco</H2>
        <P>
          La persona è incosciente, non risponde, non respira o ha respiro agonico (gasping).
          Chiedi a chi è vicino di chiamare il <strong>118</strong> e di portare il DAE più
          vicino. Inizia subito le compressioni toraciche.
        </P>

        <H2>I 5 passaggi con il DAE</H2>
        <H3>1. Accendi il dispositivo</H3>
        <P>
          Apri il coperchio o premi il pulsante di accensione. Il DAE inizia a parlare con
          istruzioni vocali in italiano. Ascolta e segui ciò che dice.
        </P>
        <H3>2. Applica gli elettrodi</H3>
        <P>
          Strappa l&apos;involucro e attacca le piastre adesive sul torace nudo del paziente,
          come illustrato sulle piastre stesse: una sotto la clavicola destra, l&apos;altra sul
          fianco sinistro a livello dell&apos;ascella. Se la persona è bagnata, asciuga il torace.
          Se è molto pelosa, usa il rasoio in dotazione.
        </P>
        <H3>3. Allontanati durante l&apos;analisi</H3>
        <P>
          Il DAE chiede di non toccare il paziente: sta analizzando il ritmo cardiaco. Allontana
          tutti e attendi la decisione del dispositivo.
        </P>
        <H3>4. Premi il tasto shock se indicato</H3>
        <P>
          Se è necessario lo shock, il DAE lo annuncia chiaramente. Verifica che nessuno tocchi il
          paziente e premi il pulsante lampeggiante. Lo scarico è immediato.
        </P>
        <H3>5. Riprendi le compressioni</H3>
        <P>
          Subito dopo lo shock (o se non è indicato), il DAE invita a riprendere il massaggio
          cardiaco: 30 compressioni e 2 ventilazioni, al ritmo di 100-120 compressioni al minuto.
          Il dispositivo rianalizza ogni 2 minuti.
        </P>

        <H2>Posso usarlo anche se non ho fatto un corso?</H2>
        <P>
          Sì. Dal 2021 la legge italiana prevede che <strong>l&apos;uso del DAE da parte di
          chiunque, anche non formato, è sempre consentito</strong> in caso di emergenza
          (art. 1 Legge 116/2021, in linea con l&apos;art. 54 del Codice Penale sullo stato di
          necessità). Nessuno può essere perseguito per aver tentato di salvare una vita.
        </P>

        <H2>Allora il corso BLSD serve?</H2>
        <P>
          Serve eccome. Un corso BLSD di 5 ore insegna a riconoscere subito la situazione, a non
          perdere tempo nei movimenti, a fare compressioni di qualità e a coordinarsi con altri
          soccorritori. La macchina non sostituisce la lucidità: le mani contano quanto il
          dispositivo.
        </P>

        <Quote>
          Ogni minuto senza defibrillazione riduce del 10% la probabilità di sopravvivenza. In 5
          minuti si fa tutto, o non si fa più niente.
        </Quote>

        <H2>Il nostro centro formazione</H2>
        <P>
          TiFormo è centro accreditato IRComunità e organizza corsi BLSD certificati per
          operatori, aziende e privati cittadini. Vedi il{" "}
          <a className="text-[#6B0020] underline underline-offset-4" href="/formazione">
            calendario formazione
          </a>{" "}
          per le prossime date.
        </P>
      </>
    ),
  },
  {
    slug: "defibrillatore-azienda-vantaggi-inail",
    title: "Defibrillatore in azienda: obblighi, vantaggi e sconto INAIL",
    category: "Cardioprotezione",
    tags: ["INAIL", "aziende", "sicurezza lavoro", "art. 2087"],
    navbarVariant: "dark",
    navbarLogo: "negative",
    excerpt:
      "Non esiste un obbligo esplicito per le aziende private, ma l'art. 2087 del Codice Civile e lo sconto INAIL rendono il DAE un investimento strategico.",
    date: "25 marzo 2026",
    isoDate: "2026-03-25",
    readingTime: "6 min di lettura",
    coverImage: "/Defibrillatore_in_azienda.png",
    body: (
      <>
        <P>
          Per le aziende private italiane non esiste — al momento — un obbligo esplicito di legge
          per l&apos;installazione di un defibrillatore. Eppure migliaia di aziende lo hanno
          adottato. Il motivo non è solo etico: è una combinazione di responsabilità del datore
          di lavoro, sconti assicurativi e tutela d&apos;immagine che rende il DAE uno degli
          investimenti più razionali in tema di sicurezza sul lavoro.
        </P>

        <H2>L&apos;art. 2087 del Codice Civile</H2>
        <P>
          L&apos;art. 2087 CC obbliga il datore di lavoro a <em>adottare nell&apos;esercizio
          dell&apos;impresa le misure che, secondo la particolarità del lavoro, l&apos;esperienza
          e la tecnica, sono necessarie a tutelare l&apos;integrità fisica dei prestatori di
          lavoro</em>. È una norma elastica ma potente: in un contesto in cui il DAE è oggi una
          tecnologia accessibile e diffusa, la sua assenza può essere contestata in caso di
          evento cardiaco sul lavoro.
        </P>

        <H2>Sconto INAIL fino al 28% con il modello OT23</H2>
        <P>
          L&apos;INAIL premia le aziende che adottano interventi di prevenzione superiori agli
          obblighi minimi di legge. Il <strong>modello OT23</strong> attribuisce un punteggio per
          ogni intervento implementato. L&apos;installazione di un DAE accompagnata da formazione
          BLSD del personale vale punti significativi e consente di ottenere uno sconto sul
          premio assicurativo annuale fino al <strong>28% per le aziende fino a 10 dipendenti</strong>{" "}
          e fino al 5% per quelle più grandi.
        </P>
        <P>
          Per un&apos;azienda media, lo sconto INAIL del primo anno copre spesso l&apos;intero
          investimento iniziale del DAE.
        </P>

        <H2>I numeri dell&apos;arresto cardiaco sul lavoro</H2>
        <UL>
          <li>
            In Italia si stimano circa <strong>3.500 arresti cardiaci sul lavoro ogni anno</strong>.
          </li>
          <li>
            La sopravvivenza con defibrillazione entro 3 minuti è del <strong>70%</strong>.
          </li>
          <li>
            Senza defibrillazione, la sopravvivenza scende sotto il <strong>5%</strong>.
          </li>
          <li>
            Il tempo medio di arrivo del 118 in città è di 8-12 minuti, in zone rurali oltre 20.
          </li>
        </UL>

        <Quote>
          Un DAE in azienda non è un costo. È un&apos;assicurazione che paga ogni volta che serve.
        </Quote>

        <H2>Vantaggi che vanno oltre la legge</H2>
        <UL>
          <li>
            <strong>Tutela dei dipendenti</strong>: la sicurezza diventa un fatto concreto, non
            uno slogan.
          </li>
          <li>
            <strong>Immagine aziendale</strong>: i clienti e i partner notano gli ambienti dotati
            di DAE.
          </li>
          <li>
            <strong>Welfare aziendale</strong>: rafforza il rapporto di fiducia con i lavoratori e
            le rappresentanze sindacali.
          </li>
          <li>
            <strong>Compliance ESG</strong>: la cardioprotezione entra nei report di
            sostenibilità sociale.
          </li>
        </UL>

        <H2>Come scegliere il DAE giusto per la tua azienda</H2>
        <P>
          La scelta dipende dal contesto: superficie, numero di dipendenti, presenza di pubblico,
          ambienti esterni, rete elettrica disponibile. Per uffici medio-grandi consigliamo un
          modello con monitoraggio remoto come il{" "}
          <a className="text-[#6B0020] underline underline-offset-4" href="/defibrillatori/beneheart-c1-4g">
            BeneHeart C1 4G
          </a>
          : se la batteria si scarica o le piastre scadono, il sistema avvisa automaticamente.
          Per ambienti compatti il{" "}
          <a className="text-[#6B0020] underline underline-offset-4" href="/defibrillatori/beneheart-c1">
            BeneHeart C1
          </a>{" "}
          è la scelta più diffusa.
        </P>
      </>
    ),
  },
  {
    slug: "manutenzione-defibrillatore",
    title: "Manutenzione defibrillatore: cosa fare e ogni quanto",
    category: "Guide pratiche",
    tags: ["manutenzione", "batteria", "elettrodi", "rete monitorata"],
    navbarVariant: "dark",
    excerpt:
      "Batterie, elettrodi, ispezioni tecniche: un DAE funziona solo se è manutenuto. Ecco il calendario completo della manutenzione.",
    date: "20 marzo 2026",
    isoDate: "2026-03-20",
    readingTime: "5 min di lettura",
    coverImage: "/Manutenzione_defibrillatore.png",
    body: (
      <>
        <P>
          Un defibrillatore non è un estintore: non basta installarlo. Per essere efficace nel
          momento critico deve essere <strong>sempre operativo</strong>. Questo richiede una
          manutenzione strutturata, fatta di controlli visivi quotidiani, sostituzioni
          programmate e verifiche tecniche periodiche secondo la norma{" "}
          <strong>CEI EN 62353</strong>. Vediamo nel dettaglio cosa fare e quando.
        </P>

        <H2>Controlli visivi (settimanali)</H2>
        <P>Anche senza competenze tecniche, ogni DAE va controllato regolarmente:</P>
        <UL>
          <li>
            Il <strong>LED di stato</strong> deve essere verde fisso (o lampeggiante a seconda del
            modello). Se è rosso, c&apos;è un problema.
          </li>
          <li>
            La <strong>data di scadenza delle piastre</strong> deve essere visibile e non scaduta.
          </li>
          <li>
            Il <strong>case esterno</strong> non deve avere danni, crepe, urti.
          </li>
          <li>
            Se installato in <strong>teca</strong>, verificare che l&apos;allarme funzioni e che
            non ci siano segni di manomissione.
          </li>
        </UL>

        <H2>Calendario delle sostituzioni</H2>
        <H3>Piastre (elettrodi) — ogni 2 anni</H3>
        <P>
          Le piastre adesive scadono dopo 2 anni anche se non utilizzate. Vanno sostituite
          tassativamente. Per dispositivi installati in luoghi pubblici, conviene tenere una
          coppia di scorta. Le piastre <strong>adulto/pediatrico con auto-ID</strong> evitano
          errori in emergenza.
        </P>
        <H3>Batteria — ogni 4-5 anni</H3>
        <P>
          La batteria al litio monouso ha una durata operativa di 4-5 anni. Il DAE segnala
          autonomamente quando è prossima alla sostituzione. Una batteria scarica in emergenza
          significa un dispositivo inutilizzabile.
        </P>

        <H2>Manutenzione tecnica — ogni 2 anni</H2>
        <P>
          La norma <strong>CEI EN 62353</strong> impone una verifica strumentale ogni 2 anni per
          i dispositivi medici elettrici, defibrillatori inclusi. Il tecnico verifica:
        </P>
        <UL>
          <li>Integrità funzionale del dispositivo.</li>
          <li>Energia di scarica erogata, conforme alla specifica.</li>
          <li>Tempo di carica.</li>
          <li>Sistema di analisi del ritmo cardiaco.</li>
          <li>Software firmware aggiornato.</li>
        </UL>
        <P>
          La verifica è obbligatoria per DAE installati in contesti pubblici e va documentata.
          L&apos;assenza della verifica può comportare sanzioni e responsabilità in caso di
          evento.
        </P>

        <H2>Registrazione al 118</H2>
        <P>
          Ogni DAE installato in luogo pubblico deve essere{" "}
          <strong>registrato presso la centrale operativa del 118 territoriale</strong>. In caso
          di chiamata di emergenza, l&apos;operatore può così indicare al chiamante la posizione
          del dispositivo più vicino. La registrazione è gratuita ma spesso dimenticata.
        </P>

        <H2>Autotest automatico</H2>
        <P>
          Tutti i DAE moderni eseguono autotest giornalieri, settimanali e mensili. Il LED di
          stato comunica l&apos;esito. Ma l&apos;autotest non sostituisce il controllo visivo:
          un dispositivo in teca non ti avvisa se la teca è stata aperta o se le piastre sono
          state rubate.
        </P>

        <H2>Monitoraggio remoto: la soluzione che cambia tutto</H2>
        <P>
          I modelli con SIM 4G come il{" "}
          <a className="text-[#6B0020] underline underline-offset-4" href="/defibrillatori/beneheart-c1-4g">
            BeneHeart C1 4G
          </a>{" "}
          inviano automaticamente lo stato al cloud. La piattaforma di monitoraggio segnala
          batteria scarica, piastre in scadenza, autotest fallito o rimozione del dispositivo. È
          la differenza tra «scoprire un problema durante un&apos;emergenza» e «risolverlo prima
          che accada».
        </P>

        <Quote>
          Un DAE non manutenuto è peggio di un DAE assente: dà la falsa percezione di sicurezza.
        </Quote>

        <H2>Il nostro contratto di manutenzione</H2>
        <P>
          Per le PA e le grandi aziende offriamo un contratto che include monitoraggio remoto,
          sostituzione programmata di piastre e batterie, verifiche CEI EN 62353 biennali e
          assistenza tecnica entro 24 ore. Una rete di cardioprotezione gestita, non
          un&apos;installazione abbandonata.
        </P>
      </>
    ),
  },
  {
    slug: "defibrillatore-societa-sportive-normativa",
    title: "Defibrillatore per società sportive: la normativa completa",
    category: "Normativa",
    tags: ["decreto Balduzzi", "ASD", "sport", "BLSD-D"],
    navbarVariant: "light",
    excerpt:
      "Dal Decreto Balduzzi alla Legge 116/2021: l'obbligo DAE per ASD e società sportive durante gare, allenamenti e trasferimenti.",
    date: "15 marzo 2026",
    isoDate: "2026-03-15",
    readingTime: "6 min di lettura",
    coverImage: "/Defibrillatore_societa_sportive.png",
    body: (
      <>
        <P>
          Per le società sportive italiane il defibrillatore non è una scelta, ma un obbligo di
          legge che ha radici nel <strong>Decreto Balduzzi del 2012</strong>, è stato esteso con
          il <strong>Decreto Ministeriale 24 aprile 2013</strong> e ha trovato la sua forma più
          recente nella <strong>Legge 116/2021</strong>. Tra obblighi durante gare e allenamenti,
          formazione del personale e referente DAE, vediamo cosa serve oggi a una ASD per essere
          in regola.
        </P>

        <H2>Decreto Balduzzi: l&apos;origine dell&apos;obbligo sportivo</H2>
        <P>
          Il Decreto Balduzzi (Legge 158/2012) ha introdotto per la prima volta l&apos;obbligo
          del DAE per le società sportive, professionistiche e dilettantistiche. Il successivo DM
          24 aprile 2013 ha specificato modalità, dotazione e formazione. L&apos;obiettivo era
          ridurre la mortalità da arresto cardiaco durante l&apos;attività sportiva, dove
          l&apos;evento è statisticamente più frequente.
        </P>

        <H2>Legge 116/2021: l&apos;estensione</H2>
        <P>
          La Legge 116/2021, all&apos;art. 4, ha confermato e rafforzato l&apos;obbligo. Oggi il
          DAE è richiesto in tutti gli impianti sportivi pubblici e privati, e non solo durante
          le gare ufficiali ma anche durante <strong>allenamenti</strong>. Questo è il punto più
          sottovalutato: molte società pensano di essere coperte avendo il DAE solo nelle
          partite di campionato.
        </P>

        <H2>396 discipline CONI: chi è coinvolto</H2>
        <P>
          Tutte le società affiliate alle federazioni sportive nazionali (FSN), alle discipline
          sportive associate (DSA) e agli enti di promozione sportiva (EPS) riconosciuti dal CONI
          rientrano nell&apos;obbligo. Sono coinvolte oltre <strong>396 discipline</strong>: dal
          calcio al nuoto, dalla pallavolo all&apos;atletica, fino agli sport meno mainstream.
        </P>

        <H3>Eccezioni: gli sport a ridotto impegno cardiocircolatorio</H3>
        <P>
          Esistono eccezioni per sport classificati come «a ridotto impegno cardiocircolatorio»:
          biliardo, scacchi, bocce e simili. La lista è definita per decreto e va consultata caso
          per caso.
        </P>

        <H2>Cosa deve avere una società sportiva</H2>
        <UL>
          <li>
            <strong>Almeno un DAE</strong> presente nell&apos;impianto, accessibile in meno di 3
            minuti da ogni punto.
          </li>
          <li>
            <strong>Cartellonistica obbligatoria</strong> che indichi la posizione del DAE.
          </li>
          <li>
            <strong>Referente DAE designato</strong>: una persona responsabile della
            manutenzione e della verifica funzionale.
          </li>
          <li>
            <strong>Personale formato BLSD-D</strong> presente durante gare e allenamenti, con
            certificazione rilasciata da centri accreditati IRComunità.
          </li>
          <li>
            <strong>Registrazione del DAE al 118</strong> territoriale.
          </li>
          <li>
            <strong>Manutenzione documentata</strong> di piastre e batteria.
          </li>
        </UL>

        <H2>Trasferte e impianti non propri</H2>
        <P>
          Quando la società gioca in trasferta in un impianto non proprio, l&apos;obbligo del DAE
          ricade sull&apos;impianto ospitante. Ma è buona prassi verificare la presenza del
          dispositivo prima della gara: in caso di evento, la responsabilità organizzativa può
          essere comunque chiamata in causa.
        </P>

        <Quote>
          Sul terreno di gioco un arresto cardiaco non aspetta. Tre minuti separano la
          sopravvivenza dal lutto.
        </Quote>

        <H2>Sanzioni e responsabilità</H2>
        <P>
          La mancata osservanza degli obblighi può comportare la sospensione dell&apos;attività
          sportiva, sanzioni amministrative e — in caso di evento cardiaco non gestito —
          responsabilità penali per i dirigenti. La Cassazione ha più volte ribadito che la
          presenza del DAE è una misura organizzativa minima esigibile.
        </P>

        <H2>Il pacchetto cardioprotezione per ASD</H2>
        <P>
          Per le società sportive offriamo un pacchetto completo: DAE BeneHeart con teca per
          esterni, formazione BLSD-D per istruttori e dirigenti, cartellonistica conforme,
          registrazione al 118 e contratto di manutenzione. Una soluzione chiavi in mano per
          essere in regola e proteggere atleti, staff e pubblico.
        </P>
      </>
    ),
  },
];

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export const categories = [
  "Tutti",
  "Normativa",
  "Guide pratiche",
  "Formazione",
  "Cardioprotezione",
  "Storie",
];
