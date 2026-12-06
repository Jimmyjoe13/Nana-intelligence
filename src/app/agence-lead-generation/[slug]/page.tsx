import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { agenciesData } from "@/mocks/agencies";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Box } from "@/components/ui/Box";
import { Tag } from "@/components/ui/Tag";
import { FAQSection } from "@/components/sections/FAQSection";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import Link from "next/link";

// Maillage interne : services liés à cette ville
const cityServiceLinks = [
  { href: "/services/cold-emailing-b2b/", label: "Agence Cold Emailing B2B" },
  { href: "/services/setup-cold-email/", label: "Setup Cold Email" },
  { href: "/services/scraping-b2b/", label: "Scraping & Enrichissement B2B" },
  { href: "/services/automatisation-sales/", label: "Automatisation Sales" },
];

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = agenciesData[params.slug];
  if (!data) return {};

  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `/agence-lead-generation/${params.slug}/` },
  };
}

function getJsonLd(data: typeof agenciesData[string]) {
  const isMarseille = data.slug === "marseille";
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `https://nana-intelligence.fr/agence-lead-generation/${data.slug}/#professional-service`,
    "name": `Nana Intelligence — Agence Prospection B2B ${data.cityName}`,
    "description": data.heroSubtitle,
    "url": `https://nana-intelligence.fr/agence-lead-generation/${data.slug}/`,
    "image": "https://nana-intelligence.fr/img/logo-icon.png",
    "email": "contact@nana-intelligence.fr",
    "priceRange": "€€",
    "parentOrganization": {
      "@type": "Organization",
      "@id": "https://nana-intelligence.fr/#organization",
      "name": "Nana Intelligence",
      "url": "https://nana-intelligence.fr/",
    },
    ...(isMarseille
      ? {
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Marseille",
            "addressRegion": "Provence-Alpes-Côte d'Azur",
            "addressCountry": "FR",
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 43.2965,
            "longitude": 5.3698,
          },
          "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "09:00",
            "closes": "18:00",
          },
        }
      : {}),
    "areaServed": [
      { "@type": "City", "name": data.cityName },
      { "@type": "AdministrativeArea", "name": "Provence-Alpes-Côte d'Azur" },
      ...(isMarseille ? [{ "@type": "Country", "name": "France" }] : []),
    ],
  };
}

function getBreadcrumb(data: typeof agenciesData[string]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://nana-intelligence.fr/" },
      { "@type": "ListItem", "position": 2, "name": "Agences", "item": "https://nana-intelligence.fr/agence-lead-generation/" },
      { "@type": "ListItem", "position": 3, "name": data.cityName, "item": `https://nana-intelligence.fr/agence-lead-generation/${data.slug}/` },
    ],
  };
}

function getFaqPageJsonLd(data: typeof agenciesData[string]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": data.faq.map((f) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer }
    }))
  };
}

export default function AgencyCityPage({ params }: Props) {
  const data = agenciesData[params.slug];

  if (!data) {
    notFound();
  }

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getJsonLd(data)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumb(data)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqPageJsonLd(data)) }}
      />
      {/* Hero Section */}
      <section className="bg-cream pt-20 pb-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col gap-12">
          <PageHeader
            kicker={data.badge}
            title={data.heroTitle}
            description={data.heroSubtitle}
            actions={[
              <div key="cta-group" className="flex flex-col gap-3 items-start">
                <Link href="/contact/">
                  <Button
                    variant="primary"
                    size="lg"
                    icon={<ArrowRight size={20} />}
                    trackLabel={`cta_hero_${data.slug}`}
                    sectionId="agency_hero"
                  >
                    Audit gratuit 30 min à {data.cityName}
                  </Button>
                </Link>
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
                  Audit 30 min offert · Devis sous 24h
                </span>
              </div>
            ]}
          />
        </div>
      </section>

      {/* Local Content Section */}
      <section className="bg-cream-2 py-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col gap-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="flex flex-col gap-8">
              <h2 className="font-display text-[44px] md:text-[56px] leading-[1.1] font-medium">
                Pourquoi externaliser sa prospection à <span className="italic text-orange font-normal">{data.cityName}</span> ?
              </h2>
              <div className="flex flex-col gap-6 font-sans text-lg text-ink-2 leading-relaxed">
                {data.detailedContent.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
                <p>
                  Consultez nos <Link href="/blog/" className="text-orange hover:underline">guides prospection B2B</Link> et nos services de <Link href="/services/cold-emailing-b2b/" className="text-orange hover:underline">Cold Emailing B2B</Link>, <Link href="/services/scraping-b2b/" className="text-orange hover:underline">Scraping B2B</Link>, <Link href="/services/automatisation-sales/" className="text-orange hover:underline">Automatisation Sales</Link> et <Link href="/services/accompagnement-seo/" className="text-orange hover:underline">Accompagnement SEO</Link> pour optimiser votre machine de vente.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <span className="text-sm font-mono uppercase tracking-wider text-ink-2">Nos services à {data.cityName} :</span>
                  {cityServiceLinks.map((s) => (
                    <Link key={s.href} href={s.href}>
                      <Tag variant="outline" className="hover:border-orange hover:text-orange transition-colors cursor-pointer">
                        {s.label} →
                      </Tag>
                    </Link>
                  ))}
                </div>
                <div className="flex flex-col gap-3 pt-4 border-t border-ink/10">
                  <span className="text-sm font-mono uppercase tracking-wider text-ink-2">Guides liés :</span>
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    <Link href="/blog/guide-cold-emailing-b2b-sans-spam-2026/" className="text-orange hover:underline">Guide complet du cold emailing B2B</Link>
                    <Link href="/blog/strategie-lead-generation-pme-paca/" className="text-orange hover:underline">Stratégie de lead generation B2B pour PME en PACA</Link>
                    <Link href="/blog/choisir-agence-prospection-commerciale-b2b/" className="text-orange hover:underline">Choisir son agence de prospection B2B</Link>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                 <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-orange mt-1 shrink-0" />
                    <span className="text-sm font-medium uppercase font-mono">Ciblage local ultra-précis</span>
                 </div>
                 <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-orange mt-1 shrink-0" />
                    <span className="text-sm font-medium uppercase font-mono">Expertise PACA & National</span>
                 </div>
                 <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-orange mt-1 shrink-0" />
                    <span className="text-sm font-medium uppercase font-mono">ROI Mesurable en 15 jours</span>
                 </div>
                 <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-orange mt-1 shrink-0" />
                    <span className="text-sm font-medium uppercase font-mono">Infrastructure 100% Managée</span>
                 </div>
              </div>
            </div>
            <Box className="bg-cream p-10 flex flex-col gap-8">
               <h3 className="font-display text-2xl font-medium border-b border-ink pb-4">Zone d&apos;intervention</h3>
               <p className="text-ink-3">Nous opérons depuis la cité phocéenne pour rayonner sur toute la région PACA et accompagner des clients dans toute la France.</p>
               <div className="flex flex-wrap gap-2">
                  {["Marseille", "Aix-en-Provence", "Aubagne", "Vitrolles", "Toulon", "Nice", "Var", "France"].map(city => (
                    <Tag key={city} variant="outline" className={city === data.cityName ? "border-orange text-orange" : ""}>{city}</Tag>
                  ))}
               </div>
            </Box>
          </div>
        </div>
      </section>

      {/* Mid-page CTA */}
      <section className="bg-cream py-12 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-display text-2xl md:text-3xl font-medium text-center md:text-left leading-tight">
            Passez à l&apos;action : audit lead generation gratuit à {data.cityName}, réponse sous 24h.
          </p>
          <Link href="/contact/" className="shrink-0">
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowRight size={20} />}
              trackLabel={`cta_mid_${data.slug}`}
              sectionId="agency_mid"
            >
              Réserver mon audit 30 min
            </Button>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-cream py-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-5 flex flex-col gap-8">
            <Tag variant="outline" dot>FAQ {data.cityName}</Tag>
            <h2 className="font-display text-[44px] md:text-[64px] leading-tight font-medium">
              Questions <span className="italic font-normal text-orange">fréquentes</span>.
            </h2>
            <p className="font-sans text-lg text-ink-2 leading-relaxed">
              Tout ce que vous devez savoir sur notre approche locale à {data.cityName}.
            </p>
          </div>
          <FAQSection items={data.faq} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-ink py-40">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <Box variant="ink" className="flex flex-col items-center text-center gap-10 py-20 px-10 border-cream/20">
             <div className="flex flex-col gap-6">
                <span className="font-mono text-[11px] text-orange uppercase tracking-[0.2em] font-bold">Démarrage immédiat</span>
                <h2 className="font-display text-[44px] md:text-[80px] leading-[0.95] text-cream font-medium">
                  Prêt à dominer le marché de <span className="italic text-orange font-normal">{data.cityName}</span> ?
                </h2>
             </div>
             <p className="text-cream/60 max-w-xl text-lg leading-relaxed">
               Obtenez une analyse gratuite de votre potentiel de génération de leads.
             </p>
             <Link href="/contact/">
               <Button
                 variant="primary"
                 size="lg"
                 icon={<Sparkles size={20} />}
                 trackLabel={`cta_final_${data.slug}`}
                 sectionId="agency_final"
               >
                 Obtenir mon audit gratuit 30 min
               </Button>
             </Link>
             <p className="font-mono text-[11px] text-cream/50 uppercase tracking-wider">
               Audit 30 min offert · Devis sous 24h · Sans engagement
             </p>
          </Box>
        </div>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  return Object.keys(agenciesData).map((slug) => ({
    slug: slug,
  }));
}
