import type { Metadata } from "next";
import { Inter, Fraunces, JetBrains_Mono, Caveat } from "next/font/google";
import "@/styles/tokens.css";
import "./globals.css";
import { SiteLayout } from "@/components/layout/SiteLayout";
import Script from "next/script";
import GoogleAnalytics from "@/components/layout/GoogleAnalytics";
import { ChatWidget } from "@/components/chat/ChatWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["SOFT", "WONK"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-hand",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nana-intelligence.fr"),
  title: "Nana Intelligence | Agence Prospection B2B PACA",
  description: "Agence de prospection B2B à Marseille, Aix et Toulon. Cold Emailing, Scraping LinkedIn et Automatisation Sales. Obtenez votre audit gratuit.",
  openGraph: {
    title: "Nana Intelligence | Agence Lead Generation B2B PACA",
    description: "+250 RDV qualifiés/mois. Cold Emailing, Scraping LinkedIn & Automatisation. Audit gratuit 30 min.",
    url: "https://nana-intelligence.fr/",
    siteName: "Nana Intelligence",
    images: [
      {
        url: "/img/logo-icon.png",
        width: 800,
        height: 600,
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://nana-intelligence.fr/#organization",
  "name": "Nana Intelligence",
  "url": "https://nana-intelligence.fr/",
  "logo": {
    "@type": "ImageObject",
    "url": "https://nana-intelligence.fr/img/logo-icon.png",
  },
  "description": "Agence de prospection commerciale B2B et infrastructure cold emailing basée à Marseille, intervenant dans toute la France.",
  "founder": {
    "@type": "Person",
    "name": "Jimmy Gay",
    "jobTitle": "Fondateur & Lead Engineer",
  },
  "email": "contact@nana-intelligence.fr",
  "sameAs": [
    "https://www.linkedin.com/company/nana-intelligence/",
    "https://www.instagram.com/jimmy_growth13",
    "https://www.facebook.com/nanaintelligence",
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "sales",
    "email": "contact@nana-intelligence.fr",
    "areaServed": "FR",
    "availableLanguage": ["French"],
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Marseille",
    "addressRegion": "Provence-Alpes-Côte d'Azur",
    "addressCountry": "FR",
  },
  "areaServed": {
    "@type": "Country",
    "name": "France",
  },
  "knowsAbout": [
    "Cold Emailing B2B",
    "Délivrabilité email",
    "Prospection commerciale B2B",
    "Lead Generation B2B",
    "Scraping B2B",
    "Automatisation Sales",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable} ${caveat.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-cream text-ink">
        <GoogleAnalytics GA_MEASUREMENT_ID="G-NRSE8H0WCE" />
        <Script
          id="canonical-redirect"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                var p = window.location.pathname;
                if (p.endsWith('/index.html')) {
                  window.location.replace(p.replace(/\\/index\\.html$/, '/') + window.location.search + window.location.hash);
                }
              })();
            `,
          }}
        />
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "x5vch320wx");
            `,
          }}
        />
        <SiteLayout>
          {children}
        </SiteLayout>
        <ChatWidget />
      </body>
    </html>
  );
}
