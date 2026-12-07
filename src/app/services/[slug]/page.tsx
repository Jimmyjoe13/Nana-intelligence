import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { serviceDetails } from "@/mocks/serviceDetails";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Box } from "@/components/ui/Box";
import { Tag } from "@/components/ui/Tag";
import { FAQSection } from "@/components/sections/FAQSection";
import { ArrowRight, Sparkles, Check } from "lucide-react";
import Link from "next/link";

// Maillage interne : pages agences liées à ce service
const agencyCityLinks = [
  { href: "/agence-lead-generation/marseille/", label: "Marseille" },
  { href: "/agence-lead-generation/aix-en-provence/", label: "Aix-en-Provence" },
  { href: "/agence-lead-generation/toulon/", label: "Toulon" },
  { href: "/agence-lead-generation/nice/", label: "Nice" },
];

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = serviceDetails[params.slug];
  if (!data) return {};
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `/services/${params.slug}/` },
  };
}

function getJsonLd(data: typeof serviceDetails[string]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": data.name,
    "description": data.heroSubtitle,
    "url": `https://nana-intelligence.fr/services/${data.slug}/`,
    "provider": {
      "@type": "Organization",
      "@id": "https://nana-intelligence.fr/#organization",
      "name": "Nana Intelligence",
      "url": "https://nana-intelligence.fr/",
    },
    "areaServed": ["France", "Marseille", "Aix-en-Provence", "Toulon", "Nice"],
  };
}

function getBreadcrumb(data: typeof serviceDetails[string]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://nana-intelligence.fr/" },
      { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://nana-intelligence.fr/services/" },
      { "@type": "ListItem", "position": 3, "name": data.name, "item": `https://nana-intelligence.fr/services/${data.slug}/` },
    ],
  };
}

function getFaqJsonLd(data: typeof serviceDetails[string]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": data.faq.map((f) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer },
    })),
  };
}

function getWebPageSpeakableJsonLd(data: typeof serviceDetails[string]) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "url": `https://nana-intelligence.fr/services/${data.slug}/`,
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

export default function ServiceDetailPage({ params }: Props) {
  const data = serviceDetails[params.slug];
  if (!data) notFound();

  return (
    <div className="flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getJsonLd(data)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getBreadcrumb(data)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqJsonLd(data)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getWebPageSpeakableJsonLd(data)) }} />

      {/* Hero */}
      <section className="bg-cream pt-20 pb-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col gap-12">
          <PageHeader
            kicker={data.kicker}
            title={data.heroTitle}
            description={data.heroSubtitle}
            actions={[
              <div key="cta" className="flex flex-col gap-2 items-start">
                <Link href="/contact/">
                  <Button
                    variant="primary"
                    size="lg"
                    icon={<ArrowRight size={20} />}
                    trackLabel={`service_hero_${data.slug}`}
                    sectionId="service_hero"
                  >
                    Obtenir mon audit gratuit 30 min
                  </Button>
                </Link>
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
                  Sans engagement · Réponse sous 24h
                </span>
              </div>,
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

      {/* Content */}
      <section className="bg-cream-2 py-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-7 flex flex-col gap-10 font-sans text-lg text-ink-2 leading-relaxed">
            {data.sections && data.sections.length > 0 ? (
              data.sections.map((sec, idx) => (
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
              ))
            ) : (
              <div className="flex flex-col gap-6">
                <h2 className="font-display text-[32px] md:text-[40px] leading-[1.1] font-medium text-ink">
                  Notre approche {data.name}
                </h2>
                {data.detailedContent.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            )}

            {data.crossPillarLink && (
              <Box className="bg-cream p-6 md:p-8 flex flex-col gap-3">
                <p className="text-base text-ink-2">
                  {data.crossPillarLink.intro}{" "}
                  <Link href={data.crossPillarLink.href} className="text-orange font-medium hover:underline">
                    {data.crossPillarLink.label} →
                  </Link>
                </p>
              </Box>
            )}

            {data.relatedGuides && data.relatedGuides.length > 0 && (
              <div className="flex flex-col gap-4 pt-4 border-t border-ink/15">
                <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-ink font-bold">
                  Guides et ressources complémentaires
                </h3>
                <ul className="flex flex-col gap-2 text-base">
                  {data.relatedGuides.map((g) => (
                    <li key={g.href}>
                      <Link href={g.href} className="text-orange hover:underline">
                        → {g.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="pt-4 border-t border-ink/15 text-base">
              Ce service s&apos;intègre dans notre offre globale d&apos;
              <Link href="/agence-lead-generation/" className="text-orange hover:underline">agence de prospection B2B</Link>.
              Consultez aussi nos <Link href="/blog/" className="text-orange hover:underline">guides prospection B2B</Link>.
              Découvrez aussi nos autres services :{" "}
              {Object.values(serviceDetails)
                .filter((s) => s.slug !== data.slug)
                .map((s, i, arr) => (
                  <React.Fragment key={s.slug}>
                    <Link href={`/services/${s.slug}/`} className="text-orange hover:underline">{s.name}</Link>
                    {i < arr.length - 2 ? ", " : i === arr.length - 2 ? " et " : ""}
                  </React.Fragment>
                ))}
              .
            </p>
            <p className="text-base">
              Ce service est déployé dans toute la France ainsi que dans nos agences PACA :{" "}
              {agencyCityLinks.map((city, i) => (
                <span key={city.href}>
                  <Link href={city.href} className="text-orange hover:underline">{city.label}</Link>
                  {i < agencyCityLinks.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          </div>

          <div className="lg:col-span-5">
            <Box className="bg-cream p-10 flex flex-col gap-8 sticky top-28">
              <Tag variant="orange" dot>Ce que vous obtenez</Tag>
              <div className="flex flex-col gap-4">
                {data.features.map((feature, j) => (
                  <div key={j} className="flex items-start gap-3 text-ink">
                    <div className="h-5 w-5 mt-0.5 shrink-0 border border-ink flex items-center justify-center bg-cream shadow-[2px_2px_0px_#1a1a1a]">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span className="text-[14px] font-medium leading-snug">{feature}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact/" className="mt-2">
                <Button
                  variant="ink"
                  className="w-full"
                  icon={<ArrowRight size={16} />}
                  trackLabel={`service_box_${data.slug}`}
                  sectionId="service_box"
                >
                  Démarrer mon projet
                </Button>
              </Link>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3 text-center">
                Audit 30 min offert · Sans engagement · Réponse sous 24h
              </p>
            </Box>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream py-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-5 flex flex-col gap-8">
            <Tag variant="outline" dot>FAQ</Tag>
            <h2 className="font-display text-[44px] md:text-[64px] leading-tight font-medium">
              Questions <span className="italic font-normal text-orange">fréquentes</span>.
            </h2>
            <p className="font-sans text-lg text-ink-2 leading-relaxed">
              Tout ce que vous devez savoir sur notre service : {data.name}.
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
              <span className="font-mono text-[11px] text-orange uppercase tracking-[0.2em] font-bold">Démarrage rapide</span>
              <h2 className="font-display text-[44px] md:text-[80px] leading-[0.95] text-cream font-medium">
                Prêt à lancer votre <span className="italic text-orange font-normal">{data.name.toLowerCase()}</span> ?
              </h2>
            </div>
            <p className="text-cream/60 max-w-xl text-lg leading-relaxed">
              Obtenez une analyse gratuite de votre potentiel d&apos;acquisition.
            </p>
            <Link href="/contact/">
              <Button
                variant="primary"
                size="lg"
                icon={<Sparkles size={20} />}
                trackLabel={`service_final_${data.slug}`}
                sectionId="service_final"
              >
                Obtenir mon audit gratuit 30 min
              </Button>
            </Link>
            <p className="font-mono text-[11px] text-cream/50 uppercase tracking-[0.12em]">
              Zéro engagement · Réponse sous 24h · Données jamais partagées
            </p>
          </Box>
        </div>
      </section>
    </div>
  );
}

export function generateStaticParams() {
  return Object.keys(serviceDetails).map((slug) => ({ slug }));
}
