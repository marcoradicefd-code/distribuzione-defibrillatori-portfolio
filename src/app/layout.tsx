import { SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import WhatsAppContact from "@/components/WhatsAppContact";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-cond",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});


const SITE = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default:
      "Defibrillatori per aziende e sport | Consulenza e noleggio",
    template: "%s",
  },
  description:
    "Defibrillatori per aziende, società sportive, condomini e Comuni: consulenza, installazione, reti 4G e corsi BLSD. Noleggio da 32 €/mese.",
  keywords: [
    "defibrillatore",
    "DAE",
    "noleggio defibrillatore",
    "cardioprotezione",
    "BLSD",
    "defibrillatore semiautomatico",
    "arresto cardiaco",
    "formazione primo soccorso",
    "obbligo defibrillatore",
  ],
  alternates: { canonical: SITE },
  openGraph: {
    type: "website",
    url: SITE,
    title: "Defibrillatori per aziende e sport | Consulenza e noleggio",
    description:
      "Defibrillatori per aziende, società sportive e condomini con consulenza, installazione e formazione BLSD accreditata IRComunità.",
    siteName: "Distribuzione Defibrillatori",
    locale: "it_IT",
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
  twitter: {
    card: "summary_large_image",
    title: "Distribuzione Defibrillatori",
    description:
      "Defibrillatori per aziende, società sportive e condomini con consulenza e formazione BLSD accreditata IRComunità.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any", rel: "shortcut icon" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "Distribuzione Defibrillatori",
  legalName: "Distribuzione Defibrillatori S.r.l.",
  url: SITE,
  logo: `${SITE}/logo.png`,
  image: `${SITE}/logo.png`,
  description:
    "Consulenza, vendita e noleggio di defibrillatori per aziende, società sportive, condomini e Pubblica Amministrazione, con reti di cardioprotezione monitorate. Centro di formazione accreditato IRComunità.",
  founder: {
    "@type": "Person",
    name: "Simona Buono",
    jobTitle: "Founder",
    sameAs: ["https://www.linkedin.com/in/simona-buono-41654a82/"],
  },
  foundingDate: "2017",
  areaServed: { "@type": "Country", name: "Italia" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via Carloforte, 60",
    addressLocality: "Cagliari",
    addressRegion: "CA",
    postalCode: "09123",
    addressCountry: "IT",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+39-345-5665511",
    email: "simona.buono@distribuzionedefibrillatori.com",
    contactType: "customer service",
    availableLanguage: ["Italian"],
  },
  taxID: "04225360926",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body>
        <Script id="gtag-consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              'ad_storage': 'denied',
              'ad_user_data': 'denied',
              'ad_personalization': 'denied',
              'analytics_storage': 'denied',
              'functionality_storage': 'granted',
              'security_storage': 'granted',
              'wait_for_update': 500
            });
          `}
        </Script>
        <Script
          id="Cookiebot"
          src="https://consent.cookiebot.com/uc.js"
          data-cbid="504e1fee-cc4d-491d-a352-e7336ca7b4f2"
          data-blockingmode="auto"
          strategy="beforeInteractive"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
        <WhatsAppContact />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
