import React from "react";
import { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Box } from "@/components/ui/Box";
import { Tag } from "@/components/ui/Tag";
import { FAQSection } from "@/components/sections/FAQSection";
import { agenciesData } from "@/mocks/agencies";
import { ArrowRight, Check, MapPin, Sparkles } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/agence-lead-generation/" },
  title: "Agence de Prospection Commerciale B2B & Lead Gen | Nana",
  description:
    "Agence de prospection commerciale B2B et génération de leads : cold email, infrastructure dédiée et prise de RDV partout en France. Audit 30 min offert.",
};

const hubFaq = [
  {
    question: "Quel est le rôle d'une agence de prospection commerciale B2B ?",
    answer:
      "Une agence de prospection commerciale B2B conçoit, installe et pilote votre canal d'acquisition sortante pour identifier vos décideurs cibles et décrocher des rendez-vous qualifiés dans l'agenda de vos commerciaux. Chez Nana Intelligence, cela couvre l'infrastructure d'envoi cold email (service Asmoweb), la constitution de bases vérifiées par SMTP, le copywriting, les relances et la qualification des réponses.",
  },
  {
    question: "Comment une agence de génération de leads B2B garantit-elle la qualité des rendez-vous ?",
    answer:
      "La qualité repose sur trois verrous : un cadrage strict de votre client idéal (secteur NAF, taille d'entreprise, fonction du décideur, zone géographique), une validation SMTP systématique des emails avant envoi, et des messages centrés sur un enjeu métier précis plutôt que sur une promesse générique. Chaque réponse positive est qualifiée avant transmission dans votre agenda.",
  },
  {
    question: "Combien coûte l'accompagnement d'une agence de prospection B2B ?",
    answer:
      "Le budget dépend du mode d'intervention choisi : un setup d'infrastructure cold email propriétaire (livré clé en main à vos équipes) ou un pilotage complet mensuel incluant données, copywriting et suivi des campagnes. Un audit gratuit de 30 minutes permet de chiffrer l'architecture adaptée à votre marché et à votre panier moyen.",
  },
  {
    question: "Faut-il privilégier une agence de prospection ou recruter un commercial interne ?",
    answer:
      "Recruter un commercial dédié à la prospection implique un salaire chargé, des licences d'outils, du management et plusieurs mois de montée en puissance. Externaliser auprès d'une agence spécialisée vous permet de disposer d'une infrastructure cold email et de campagnes opérationnelles en 1 à 2 semaines, tout en laissant vos commerciaux existants se concentrer sur la découverte et le closing.",
  },
  {
    question: "Intervenez-vous uniquement à Marseille et en PACA ou partout en France ?",
    answer:
      "Notre siège est basé à Marseille avec un ancrage fort en région PACA (Aix-en-Provence, Toulon, Nice), et nous pilotons des campagnes de prospection B2B dans toute la France (Paris, Lyon, Bordeaux, Nantes, Lille) ainsi qu'en Europe francophone grâce à notre infrastructure cloud dédiée.",
  },
  {
    question: "La prospection commerciale par cold email est-elle autorisée par le RGPD ?",
    answer:
      "Oui. En France, la CNIL autorise la prospection par email en B2B sans consentement préalable dès lors que l'adresse visée est professionnelle, que le message est en lien direct avec la fonction du destinataire et qu'un moyen simple et immédiat d'opposition (désinscription) est inclus dans chaque envoi.",
  },
];

const hubGuides = [
  {
    href: "/blog/guide-cold-emailing-b2b-sans-spam-2026/",
    label: "Guide complet du cold emailing B2B (sans finir en spam)",
  },
  {
    href: "/blog/choisir-agence-prospection-commerciale-b2b/",
    label: "Comment choisir son agence de prospection commerciale B2B",
  },
  {
    href: "/blog/externaliser-prospection-commerciale-b2b/",
    label: "Externaliser sa prospection commerciale B2B : méthodes et avantages",
  },
  {
    href: "/blog/prix-agence-prospection-commerciale-b2b/",
    label: "Prix d'une agence de prospection commerciale B2B",
  },
  {
    href: "/blog/agence-prospection-b2b-ou-commercial-interne/",
    label: "Agence de prospection B2B ou commercial interne : comparatif complet",
  },
  {
    href: "/blog/generation-leads-b2b-automatisee-pipeline/",
    label: "Génération de leads B2B automatisée : structurer votre pipeline",
  },
  {
    href: "/blog/trouver-des-clients-b2b-5-methodes/",
    label: "Trouver des clients B2B : 5 méthodes d'acquisition éprouvées",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Agences Nana Intelligence en région PACA",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Agence Prospection B2B Marseille",
      "url": "https://nana-intelligence.fr/agence-lead-generation/marseille/",
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Agence Lead Generation Aix-en-Provence",
      "url": "https://nana-intelligence.fr/agence-lead-generation/aix-en-provence/",
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Agence Prospection B2B Toulon",
      "url": "https://nana-intelligence.fr/agence-lead-generation/toulon/",
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "Agence Prospection B2B Nice",
      "url": "https://nana-intelligence.fr/agence-lead-generation/nice/",
    },
  ],
};

const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://nana-intelligence.fr/" },
    { "@type": "ListItem", "position": 2, "name": "Agence de prospection B2B", "item": "https://nana-intelligence.fr/agence-lead-generation/" },
  ],
};

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": hubFaq.map((f) => ({
    "@type": "Question",
    "name": f.question,
    "acceptedAnswer": { "@type": "Answer", "text": f.answer },
  })),
};

const jsonLdSpeakable = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "url": "https://nana-intelligence.fr/agence-lead-generation/",
  "name": "Agence de prospection commerciale B2B & génération de leads",
  "isPartOf": {
    "@type": "Organization",
    "@id": "https://nana-intelligence.fr/#organization",
  },
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": ["h1", "section p"],
  },
};

export default function AgencyPage() {
  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSpeakable) }}
      />

      {/* Header Section */}
      <section className="bg-cream pt-20 pb-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col gap-12">
          <div>
            <PageHeader
              kicker="Agence Prospection B2B · France & PACA"
              title="Agence de prospection commerciale B2B"
              emphasis="& génération de leads"
              description="Nana Intelligence accompagne les PME et ETI B2B partout en France dans la mise en place et le pilotage de leur acquisition sortante : cold emailing clé en main, infrastructure dédiée, données vérifiées et prise de rendez-vous qualifiés."
            />
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <span className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-ink">
                Cold email & infrastructure dédiée
              </span>
              <span aria-hidden="true" className="hidden sm:block h-3 w-px bg-ink/20" />
              <span className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-ink">
                Ancrage Marseille / PACA · France
              </span>
              <span aria-hidden="true" className="hidden sm:block h-3 w-px bg-ink/20" />
              <span className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-ink">
                Conformité RGPD / CNIL B2B
              </span>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row sm:justify-center">
              <Link href="/contact/#contact-form">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight size={20} />}
                  trackLabel="agence_hero_audit"
                  sectionId="agence_hero"
                  className="mt-4"
                >
                  Obtenir mon audit gratuit 30 min
                </Button>
              </Link>
            </div>
            <p className="mt-5 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-ink-3">
              Réponse sous 24 h · Données jamais partagées · Sans engagement
            </p>
          </div>

          <Box className="bg-cream-2 p-8 md:p-10 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] text-orange uppercase tracking-[0.15em] font-bold">
                En bref — Agence de prospection B2B Nana Intelligence
              </span>
              <p className="font-display text-2xl font-medium text-ink">
                Une acquisition sortante pensée comme une ingénierie commerciale
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-ink/15">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-3 font-bold">
                  Offre phare
                </span>
                <span className="font-sans text-sm text-ink leading-snug">
                  Cold emailing B2B clé en main (service Asmoweb) &amp; setup d&apos;infrastructure
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-3 font-bold">
                  Couverture
                </span>
                <span className="font-sans text-sm text-ink leading-snug">
                  Toute la France · Siège à Marseille, agences à Aix, Toulon &amp; Nice
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-3 font-bold">
                  Cibles B2B
                </span>
                <span className="font-sans text-sm text-ink leading-snug">
                  Cabinets de conseil, ESN, agences, recrutement, industrie &amp; services B2B
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-3 font-bold">
                  Cadence
                </span>
                <span className="font-sans text-sm text-ink leading-snug">
                  Setup &amp; warm-up en 1 à 2 semaines · Reporting hebdomadaire transparent
                </span>
              </div>
            </div>
          </Box>
        </div>
      </section>

      {/* Pilier A — Nos 2 offres phares Cold Email */}
      <section className="bg-cream-2 py-28 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col gap-14">
          <div className="flex flex-col gap-4 max-w-3xl">
            <span className="font-mono text-[11px] text-orange uppercase tracking-[0.15em] font-bold">
              Pilier Acquisition · Service Asmoweb
            </span>
            <h2 className="font-display text-[36px] md:text-[48px] leading-[1.08] font-medium text-ink">
              Une agence de prospection B2B spécialisée en cold email et prise de rendez-vous
            </h2>
            <p className="font-sans text-lg text-ink-2 leading-relaxed">
              Le cœur de notre métier d&apos;agence de génération de leads B2B est le cold email bien installé : une infrastructure technique dédiée qui protège votre domaine principal et maximise l&apos;arrivée en boîte de réception, couplée à des données vérifiées et des messages courts qui ouvrent de vraies discussions commerciales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <Box className="bg-cream p-10 flex flex-col gap-6 justify-between hover:border-orange transition-all">
              <div className="flex flex-col gap-4">
                <Tag variant="orange" dot>Pilotage clé en main</Tag>
                <h3 className="font-display text-[28px] font-medium text-ink">
                  Agence Cold Emailing B2B (Asmoweb)
                </h3>
                <p className="text-ink-2 text-base leading-relaxed">
                  Nous prenons en charge l&apos;intégralité de votre prospection sortante : infrastructure d&apos;envoi dédiée, ciblage ICP, extraction et vérification SMTP des contacts, copywriting multi-relances, gestion des réponses intéressées et prise de rendez-vous qualifiés dans votre agenda.
                </p>
              </div>
              <Link href="/services/cold-emailing-b2b/">
                <Button variant="primary" className="w-full" icon={<ArrowRight size={16} />} trackLabel="hub_pilier_s01" sectionId="hub_pillars">
                  Découvrir notre Agence Cold Emailing B2B
                </Button>
              </Link>
            </Box>

            <Box className="bg-cream p-10 flex flex-col gap-6 justify-between hover:border-orange transition-all">
              <div className="flex flex-col gap-4">
                <Tag variant="outline" dot>100 % Propriété client</Tag>
                <h3 className="font-display text-[28px] font-medium text-ink">
                  Setup et Infrastructure Cold Email
                </h3>
                <p className="text-ink-2 text-base leading-relaxed">
                  Votre équipe commerciale rédige déjà ses campagnes mais rencontre des problèmes de spam ou manque d&apos;architecture propre ? Nous installons et authentifions vos domaines secondaires, boîtes d&apos;envoi, DNS (SPF, DKIM, DMARC), warm-up et outil d&apos;envoi (Emelia, Lemlist).
                </p>
              </div>
              <Link href="/services/setup-cold-email/">
                <Button variant="ink" className="w-full" icon={<ArrowRight size={16} />} trackLabel="hub_pilier_s02" sectionId="hub_pillars">
                  Découvrir le Setup Cold Email
                </Button>
              </Link>
            </Box>
          </div>

          <p className="font-sans text-base text-ink-2">
            Nous complétons ces deux piliers selon vos besoins avec nos expertises en{" "}
            <Link href="/services/scraping-b2b/" className="text-orange hover:underline">Scraping &amp; Enrichissement B2B</Link>,{" "}
            <Link href="/services/automatisation-sales/" className="text-orange hover:underline">Automatisation Sales</Link> et{" "}
            <Link href="/services/accompagnement-seo/" className="text-orange hover:underline">Accompagnement SEO</Link>.
          </p>
        </div>
      </section>

      {/* Contenu éditorial Pilier B */}
      <section className="bg-cream py-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          <div className="lg:col-span-7 flex flex-col gap-12 font-sans text-lg text-ink-2 leading-relaxed">
            <div className="flex flex-col gap-5">
              <h2 className="font-display text-[32px] md:text-[40px] leading-[1.1] font-medium text-ink">
                Comment fonctionne notre agence de génération de leads et de prise de rendez-vous B2B ?
              </h2>
              <p>
                Contrairement à une plateforme de téléprospection généraliste ou à un simple achat de fichiers d&apos;entreprises, notre agence de prospection commerciale B2B traite l&apos;acquisition sortante comme un système technique reproductible. Chaque maillon est vérifié avant d&apos;envoyer le moindre email afin de préserver durablement votre réputation de marque.
              </p>
              <ul className="flex flex-col gap-3 pl-1 pt-1">
                <li className="flex items-start gap-3 text-base text-ink-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 bg-orange" aria-hidden="true" />
                  <span>
                    <strong>1. Définition du client idéal (ICP) :</strong> ciblage chirurgical par code NAF, effectif, zone géographique, signaux de croissance et fonction exacte du décideur (dirigeant, directeur commercial, DRH, DSI, responsable achats).
                  </span>
                </li>
                <li className="flex items-start gap-3 text-base text-ink-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 bg-orange" aria-hidden="true" />
                  <span>
                    <strong>2. Architecture d&apos;envoi isolée &amp; warm-up :</strong> aucun envoi depuis votre domaine principal ; déploiement de domaines secondaires dédiés, configuration SPF/DKIM/DMARC stricte et montée en charge progressive des boîtes d&apos;envoi.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-base text-ink-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 bg-orange" aria-hidden="true" />
                  <span>
                    <strong>3. Donnée B2B vérifiée &amp; conforme RGPD :</strong> extraction de données professionnelles publiques, dédoublonnage strict et validation SMTP de chaque contact pour limiter les rebonds et respecter le cadre CNIL B2B.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-base text-ink-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 bg-orange" aria-hidden="true" />
                  <span>
                    <strong>4. Copywriting orienté conversation &amp; prise de RDV :</strong> séquences sobres et personnalisées, A/B testing continu, traitement des réponses et transfert des opportunités qualifiées dans votre agenda ou votre CRM.
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-5">
              <h2 className="font-display text-[32px] md:text-[40px] leading-[1.1] font-medium text-ink">
                Externaliser sa prospection commerciale ou recruter un commercial interne ?
              </h2>
              <p>
                Pour un dirigeant de PME ou d&apos;ETI B2B, l&apos;arbitrage entre{" "}
                <Link href="/blog/agence-prospection-b2b-ou-commercial-interne/" className="text-orange hover:underline">
                  agence de prospection B2B et commercial interne
                </Link>{" "}
                est souvent décisif. Recruter un SDR interne suppose un salaire chargé, le coût des licences de données et d&apos;envoi, du temps de management et plusieurs mois avant que le canal ne devienne rentable — avec un risque élevé d&apos;erreur technique sur vos domaines si l&apos;expertise délivrabilité manque en interne.
              </p>
              <p>
                Choisir d&apos;
                <Link href="/blog/externaliser-prospection-commerciale-b2b/" className="text-orange hover:underline">
                  externaliser sa prospection commerciale B2B
                </Link>{" "}
                auprès d&apos;un partenaire spécialisé vous permet de déployer un dispositif propre en 1 à 2 semaines, tout en concentrant vos commerciaux et associés sur ce qui génère le plus de valeur : les rendez-vous de découverte, le conseil et la signature. Pour comparer les budgets et critères de sélection, consultez également nos guides dédiés au{" "}
                <Link href="/blog/prix-agence-prospection-commerciale-b2b/" className="text-orange hover:underline">
                  prix d&apos;une agence de prospection B2B
                </Link>{" "}
                et à{" "}
                <Link href="/blog/choisir-agence-prospection-commerciale-b2b/" className="text-orange hover:underline">
                  comment choisir son agence de prospection
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <h2 className="font-display text-[32px] md:text-[40px] leading-[1.1] font-medium text-ink">
                Pourquoi confier votre prospection B2B à Nana Intelligence ?
              </h2>
              <p>
                Fondée par Jimmy Gay à Marseille, Nana Intelligence allie proximité d&apos;une structure experte et exigence d&apos;ingénierie. Nous travaillons aussi bien sur des campagnes locales à forte précision que sur des architectures multi-domaines de grande ampleur pour des entreprises B2B à panier élevé (cabinets de conseil, ESN, agences, recrutement, industrie et services aux entreprises).
              </p>
              <p>
                Vous disposez d&apos;une visibilité totale sur l&apos;infrastructure, les cibles contactées, les messages envoyés et les résultats hebdomadaires. Aucune boîte noire, aucun engagement opaque : chaque collaboration commence par un audit gratuit de 30 minutes pour vérifier ensemble si le cold email et la prospection sortante sont réellement adaptés à votre marché.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Box className="bg-cream-2 p-10 flex flex-col gap-8 sticky top-28">
              <Tag variant="orange" dot>Ce que nous mettons en place</Tag>
              <div className="flex flex-col gap-4">
                {[
                  "Audit ICP & sizing réaliste de votre marché adressable",
                  "Domaines secondaires, boîtes d'envoi, SPF/DKIM/DMARC & warm-up",
                  "Extraction B2B ciblée, dédoublonnage et validation SMTP",
                  "Séquences cold email personnalisées & conformes CNIL / RGPD",
                  "Qualification des réponses et prise de RDV dans votre agenda",
                  "Reporting hebdomadaire transparent sur envois, réponses et RDV",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-ink">
                    <div className="h-5 w-5 mt-0.5 shrink-0 border border-ink flex items-center justify-center bg-cream shadow-[2px_2px_0px_#1a1a1a]">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span className="text-[14px] font-medium leading-snug">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact/#contact-form" className="mt-2">
                <Button
                  variant="ink"
                  className="w-full"
                  icon={<ArrowRight size={16} />}
                  trackLabel="agence_sidebar_audit"
                  sectionId="agence_sidebar"
                >
                  Réserver mon audit 30 min
                </Button>
              </Link>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-3 text-center">
                Réponse sous 24 h · Sans engagement
              </p>
            </Box>
          </div>
        </div>
      </section>

      {/* Cities Grid — 4 villes PACA en grille équilibrée 2x2 */}
      <section className="bg-cream-2 py-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col gap-16">
          <div className="flex flex-col gap-4 max-w-3xl">
            <span className="font-mono text-[11px] text-orange uppercase tracking-[0.15em] font-bold">
              Ancrage Local PACA · Rayonnement National
            </span>
            <h2 className="font-display text-[36px] md:text-[48px] leading-[1.08] font-medium text-ink">
              Nos agences de prospection B2B en PACA et partout en France
            </h2>
            <p className="font-sans text-lg text-ink-2 leading-relaxed">
              Basés à Marseille, nous connaissons intimement le tissu économique de la région Sud tout en déployant des campagnes B2B sur l&apos;ensemble du territoire national (Paris, Lyon, Bordeaux, Nantes, Lille et Europe francophone).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {Object.values(agenciesData).map((agency) => (
              <Box key={agency.slug} className="flex flex-col gap-8 group hover:border-orange transition-all bg-cream">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-orange font-mono text-[10px] font-bold uppercase tracking-widest">
                    <MapPin size={12} />
                    {agency.cityName}
                  </div>
                  <h3 className="font-display text-[28px] font-medium group-hover:text-orange transition-colors">
                    {agency.heroTitle}
                  </h3>
                </div>
                <p className="text-ink-2 text-sm leading-relaxed">
                  {agency.heroSubtitle}
                </p>
                <Link href={`/agence-lead-generation/${agency.slug}/`} className="mt-auto">
                  <Button
                    variant="ink"
                    className="w-full"
                    icon={<ArrowRight size={16} />}
                    trackLabel={`agence_card_${agency.slug}`}
                    sectionId="agence_cities"
                  >
                    Agence prospection B2B à {agency.cityName}
                  </Button>
                </Link>
              </Box>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-8 border-t border-ink/15">
            <div className="flex flex-col gap-6">
              <h3 className="font-display text-[32px] leading-tight font-medium text-ink">
                Une couverture <span className="italic text-orange font-normal">nationale</span>, un esprit local.
              </h3>
              <p className="font-sans text-base text-ink-2 leading-relaxed">
                Depuis notre siège de Marseille, nous pilotons des campagnes de prospection commerciale pour des PME et ETI implantées en Provence-Alpes-Côte d&apos;Azur comme dans toutes les métropoles françaises. Notre infrastructure cloud isolée nous permet d&apos;intervenir sans limite géographique.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/agence-lead-generation/marseille/">
                  <Tag variant="outline" className="hover:border-orange hover:text-orange transition-colors cursor-pointer">
                    Marseille (Siège)
                  </Tag>
                </Link>
                <Link href="/agence-lead-generation/aix-en-provence/">
                  <Tag variant="outline" className="hover:border-orange hover:text-orange transition-colors cursor-pointer">
                    Aix-en-Provence
                  </Tag>
                </Link>
                <Link href="/agence-lead-generation/toulon/">
                  <Tag variant="outline" className="hover:border-orange hover:text-orange transition-colors cursor-pointer">
                    Toulon
                  </Tag>
                </Link>
                <Link href="/agence-lead-generation/nice/">
                  <Tag variant="outline" className="hover:border-orange hover:text-orange transition-colors cursor-pointer">
                    Nice
                  </Tag>
                </Link>
                <Tag variant="outline">France &amp; Europe</Tag>
              </div>
            </div>
            <div className="aspect-[16/9] border-[1.5px] border-ink bg-cream flex flex-col items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-3 text-center px-6">
              <MapPin size={22} className="text-orange" />
              <span className="text-ink font-bold">Marseille · Aix-en-Provence · Toulon · Nice</span>
              <span>Campagnes B2B déployées partout en France et en Europe</span>
            </div>
          </div>
        </div>
      </section>

      {/* Guides satellites C4 / C6 / C9 */}
      <section className="bg-cream py-24 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-3xl">
            <span className="font-mono text-[11px] text-orange uppercase tracking-[0.15em] font-bold">
              Ressources &amp; Comparatifs B2B
            </span>
            <h2 className="font-display text-[32px] md:text-[40px] leading-[1.1] font-medium text-ink">
              Guides pratiques pour préparer votre prospection commerciale
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hubGuides.map((guide) => (
              <Link key={guide.href} href={guide.href} className="group">
                <Box className="bg-cream-2 p-6 h-full flex flex-col justify-between gap-4 hover:border-orange transition-colors">
                  <span className="font-display text-lg font-medium text-ink group-hover:text-orange transition-colors leading-snug">
                    {guide.label}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-orange font-bold">
                    Lire le guide →
                  </span>
                </Box>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-cream-2 py-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-5 flex flex-col gap-8">
            <Tag variant="outline" dot>FAQ Prospection B2B</Tag>
            <h2 className="font-display text-[44px] md:text-[64px] leading-tight font-medium">
              Questions <span className="italic font-normal text-orange">fréquentes</span>.
            </h2>
            <p className="font-sans text-lg text-ink-2 leading-relaxed">
              Les réponses claires aux questions que posent les dirigeants et directeurs commerciaux avant d&apos;externaliser leur prospection B2B.
            </p>
          </div>
          <FAQSection items={hubFaq} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-ink py-40">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col items-center text-center gap-10">
          <h2 className="font-display text-[44px] md:text-[64px] text-cream leading-none font-medium">
            Structurons votre acquisition B2B.
          </h2>
          <p className="text-cream/60 max-w-xl text-lg">
            Basés à Marseille, nous accompagnons les entreprises B2B partout en France. Échangeons 30 minutes sur votre cible et votre infrastructure d&apos;envoi.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact/#contact-form">
              <Button
                variant="primary"
                size="lg"
                icon={<Sparkles size={20} />}
                trackLabel="agence_footer_audit"
                sectionId="agence_footer"
              >
                Obtenir mon audit gratuit 30 min
              </Button>
            </Link>
          </div>
          <p className="font-mono text-[11px] text-cream/50 uppercase tracking-[0.12em]">
            Réponse sous 24 h · Sans engagement · Données jamais partagées
          </p>
        </div>
      </section>
    </div>
  );
}
