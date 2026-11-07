**English** · [Italiano](README.md)

# Distribuzione Defibrillatori — website

Website for **Distribuzione Defibrillatori**, an Italian company that sells and rents defibrillators and provides consulting and training courses for businesses, sports clubs, residential buildings, public administration and transport.

**Live:** [distribuzionedefibrillatori.com](https://www.distribuzionedefibrillatori.com) (also via distribuzionedefibrillatori.it)

> Developed by **Marco Radice** for Luxury Academy, with Claude Code (with small contributions from a collaborator).
> This is a **public portfolio copy**: the commit history and private configuration files have been removed.

## What's inside

- **Pages for each type of customer**: businesses, sports clubs, residential buildings, public administration, transport, plus regional landing pages.
- **Product pages** for the defibrillators, rental and consulting.
- **Training**: course calendar and sign-up form.
- **Blog** managed in **Sanity**, with a separate Studio in `studio/` and a content migration script.
- **Lead generation**: contact form protected by Cloudflare Turnstile, lead magnet, WhatsApp contact, newsletter sign-up.
- **SEO**: sitemap, structured data (breadcrumb JSON-LD), per-page metadata.
- **Social proof**: clients, testimonials, accreditations, medical director.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Sanity · Vercel

## Structure

```
src/app/         pages and routes (blog/[slug], product pages)
src/components/  site sections
src/lib/         Sanity client and utilities
studio/          Sanity Studio
content/         course data
scripts/         content migration to Sanity
```

## Running locally

```bash
npm install
cp .env.example .env.local   # add your Sanity project details
npm run dev                  # http://localhost:3000
```

The site content is in Italian.
