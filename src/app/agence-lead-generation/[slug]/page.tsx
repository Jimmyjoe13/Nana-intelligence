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

const pacaCityLinks: Record<string, string> = {
  "Marseille": "/agence-lead-generation/marseille/",
  "Aix-en-Provence": "/agence-lead-generation/aix-en-provence/",
  "Toulon": "/agence-lead-generation/toulon/",
  "Nice": "/agence-lead-generation/nice/",
  "France": "/agence-lead-generation/",
};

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

function getWebPageSpeakableJsonLd(data: typeof agenciesData[string]) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "url": `https://nana-intelligence.fr/agence-lead-generation/${data.slug}/`,
    "name": data.heroTitle,
    "isPartOf": {
      "@type": "Organization",
      "@id": "https://nana-intelligence.fr/#organization",
    },
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", "section p"],
    },
  };
}

export default function AgencyCityPage({ params }: Props) {
  const data = agenciesData[params.slug];

  if (!data) {
    notFound();
  }

  const guides = data.relatedGuides ?? [
    { href: "/blog/guide-cold-emailing-b2b-sans-spam-2026/", label: "Guide complet du cold emailing B2B" },
    { href: "/blog/strategie-lead-generation-pme-paca/", label: "Stratégie de lead generation B2B pour PME en PACA" },
    { href: "/blog/choisir-agence-prospection-commerciale-b2b/", label: "Choisir son agence de prospection B2B" },
  ];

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getWebPageSpeakableJsonLd(data)) }}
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
                  Audit 30 min offert · Réponse sous 24h · Sans engagement
                </span>
              </div>
            ]}
          />

          {data.summaryBox && (
            <Box className="bg-cream-2 p-8 md:p-10 flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] text-orange uppercase tracking-[0.15em] font-bold">
                  {data.summaryBox.kicker}
                </span>
                <p className="font-display text-2xl font-medium text-ink">
                  {data.summaryBox.title}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-ink/15">
                {data.summaryBox.items.map((item, idx) => (
                  <div key={idx} className="flex flex-col gap-1">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-ink-3 font-bold">
                      {item.label}
                    </span>
                    <span className="font-sans text-sm text-ink leading-snug">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </Box>
          )}
        </div>
      </section>

      {/* Local Content Section */}
      <section className="bg-cream-2 py-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col gap-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-7 flex flex-col gap-10">
              {data.sections && data.sections.length > 0 ? (
                <div className="flex flex-col gap-10 font-sans text-lg text-ink-2 leading-relaxed">
                  {data.sections.map((sec, idx) => (
                    <div key={idx} className="flex flex-col gap-5">
                      <h2 className="font-display text-[32px] md:text-[40px] leading-[1.1] font-medium text-ink">
                        {sec.heading}
                      </h2>
                      {sec.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                      {sec.bullets && sec.bullets.length > 0 && (
                        <ul className="flex flex-col gap-3 pl-1 pt-1">
                          {sec.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-3 text-base text-ink-2">
                              <span className="mt-1.5 h-2 w-2 shrink-0 bg-orange" aria-hidden="true" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <h2 className="font-display text-[44px] md:text-[56px] leading-[1.1] font-medium">
                    Pourquoi externaliser sa prospection à <span className="italic text-orange font-normal">{data.cityName}</span> ?
                  </h2>
                  <div className="flex flex-col gap-6 font-sans text-lg text-ink-2 leading-relaxed">
                    {data.detailedContent.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </>
              )}

              {data.pillarLinks && data.pillarLinks.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  {data.pillarLinks.map((pillar) => (
                    <Box key={pillar.href} className="bg-cream p-6 flex flex-col gap-3 justify-between">
                      <div className="flex flex-col gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-orange font-bold">
                          Offre Pilier Cold Email
                        </span>
                        <h3 className="font-display text-xl font-medium text-ink">
                          {pillar.label}
                        </h3>
                        <p className="text-sm text-ink-2 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                      <Link href={pillar.href} className="text-sm font-medium text-orange hover:underline pt-2">
                        Découvrir {pillar.label} →
                      </Link>
                    </Box>
                  ))}
                </div>
              )}

              <div className="flex flex-col gap-6 font-sans text-base text-ink-2 leading-relaxed">
                <p>
                  Retrouvez notre couverture nationale sur notre page{" "}
                  <Link href="/agence-lead-generation/" className="text-orange hover:underline">agence de prospection B2B</Link>, nos{" "}
                  <Link href="/blog/" className="text-orange hover:underline">guides prospection B2B</Link> et nos services dédiés :{" "}
                  <Link href="/services/cold-emailing-b2b/" className="text-orange hover:underline">Agence Cold Emailing B2B</Link>,{" "}
                  <Link href="/services/setup-cold-email/" className="text-orange hover:underline">Setup Cold Email</Link>,{" "}
                  <Link href="/services/scraping-b2b/" className="text-orange hover:underline">Scraping B2B</Link>,{" "}
                  <Link href="/services/automatisation-sales/" className="text-orange hover:underline">Automatisation Sales</Link> et{" "}
                  <Link href="/services/accompagnement-seo/" className="text-orange hover:underline">Accompagnement SEO</Link>.
                </p>
                <div className="flex flex-wrap gap-3 pt-2 items-center">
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
                  <div className="flex flex-col gap-2">
                    {guides.map((g) => (
                      <Link key={g.href} href={g.href} className="text-orange hover:underline">
                        → {g.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                 <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-orange mt-1 shrink-0" />
                    <span className="text-sm font-medium uppercase font-mono">Ciblage local & national précis</span>
                 </div>
                 <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-orange mt-1 shrink-0" />
                    <span className="text-sm font-medium uppercase font-mono">Infrastructure DNS & warm-up dédiés</span>
                 </div>
                 <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-orange mt-1 shrink-0" />
                    <span className="text-sm font-medium uppercase font-mono">Conformité RGPD / CNIL B2B</span>
                 </div>
                 <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-orange mt-1 shrink-0" />
                    <span className="text-sm font-medium uppercase font-mono">Reporting hebdomadaire transparent</span>
                 </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <Box className="bg-cream p-10 flex flex-col gap-8 sticky top-28">
                 <h3 className="font-display text-2xl font-medium border-b border-ink pb-4">Zone d&apos;intervention</h3>
                 <p className="text-ink-3">Nous opérons depuis Marseille pour accompagner les PME et ETI de toute la région PACA ainsi que partout en France.</p>
                 <div className="flex flex-wrap gap-2">
                    {["Marseille", "Aix-en-Provence", "Aubagne", "Vitrolles", "Toulon", "Nice", "Var", "France"].map((city) => {
                      const href = pacaCityLinks[city];
                      const activeCls = city === data.cityName ? "border-orange text-orange" : "";
                      if (href && city !== data.cityName) {
                        return (
                          <Link key={city} href={href}>
                            <Tag variant="outline" className="hover:border-orange hover:text-orange transition-colors cursor-pointer">
                              {city}
                            </Tag>
                          </Link>
                        );
                      }
                      return (
                        <Tag key={city} variant="outline" className={activeCls}>
                          {city}
                        </Tag>
                      );
                    })}
                 </div>
                 <div className="pt-4 border-t border-ink/15 flex flex-col gap-3">
                   <Link href="/contact/">
                     <Button
                       variant="ink"
                       className="w-full"
                       icon={<ArrowRight size={16} />}
                       trackLabel={`cta_sidebar_${data.slug}`}
                       sectionId="agency_sidebar"
                     >
                       Audit gratuit 30 min à {data.cityName}
                     </Button>
                   </Link>
                   <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3 text-center">
                     Réponse sous 24h · Sans engagement
                   </p>
                 </div>
              </Box>
            </div>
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
