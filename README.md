[English](README.en.md) · **Italiano**

# Distribuzione Defibrillatori — sito web

Sito di **Distribuzione Defibrillatori**: vendita e noleggio di defibrillatori, consulenza e corsi di formazione per aziende, società sportive, condomini, pubblica amministrazione e trasporti.

**Online:** [distribuzionedefibrillatori.com](https://www.distribuzionedefibrillatori.com) (anche da distribuzionedefibrillatori.it)

> Progetto sviluppato da **Marco Radice** per Luxury Academy, con Claude Code (con piccoli contributi di un collaboratore).
> Questa è una **copia pubblica per portfolio**: lo storico dei commit e i file di configurazione privati sono stati rimossi.

## Cosa c'è dentro

- **Pagine per ogni tipo di cliente**: aziende, società sportive, condomini, pubblica amministrazione, trasporti, più pagine territoriali.
- **Schede prodotto** dei defibrillatori, noleggio e consulenza.
- **Formazione**: calendario dei corsi e modulo di iscrizione.
- **Blog** gestito con il CMS **Sanity**, con Studio separato in `studio/` e script di migrazione dei contenuti.
- **Generazione contatti**: modulo protetto da Cloudflare Turnstile, lead magnet, contatto WhatsApp, iscrizione alla newsletter.
- **SEO**: sitemap, dati strutturati (breadcrumb JSON-LD), metadati per pagina.
- **Prova sociale**: clienti, testimonianze, accreditamenti, direttore sanitario.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Sanity · Vercel

## Struttura

```
src/app/         pagine e route (blog/[slug], schede prodotto)
src/components/  sezioni del sito
src/lib/         client Sanity e utilità
studio/          Sanity Studio
content/         dati dei corsi
scripts/         migrazione dei contenuti verso Sanity
```

## Avvio in locale

```bash
npm install
cp .env.example .env.local   # inserisci i dati di un progetto Sanity
npm run dev                  # http://localhost:3000
```
