import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Box } from "@/components/ui/Box";
import { Tag } from "@/components/ui/Tag";
import { Mail, MessageSquare, Globe } from "lucide-react";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  alternates: { canonical: "/contact/" },
  title: "Audit Gratuit Prospection B2B | Contact Nana Intelligence",
  description: "Réservez un audit gratuit de 30 min à Marseille : on analyse votre prospection B2B et vous montre comment générer des RDV qualifiés. Réponse sous 24 h.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "url": "https://nana-intelligence.fr/contact/",
  "name": "Contact — Nana Intelligence",
  "description": "Contactez Nana Intelligence pour un audit gratuit de 30 minutes. Agence de Lead Generation B2B à Marseille.",
  "mainEntity": {
    "@type": "Organization",
    "@id": "https://nana-intelligence.fr/#organization",
    "name": "Nana Intelligence",
    "url": "https://nana-intelligence.fr/",
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "contact@nana-intelligence.fr",
      "contactType": "sales",
      "areaServed": ["FR"],
      "availableLanguage": ["French"],
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Marseille",
      "addressCountry": "FR",
    },
  },
};

export default function ContactPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <section className="bg-cream pt-20 pb-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <PageHeader
            kicker="Contact & Audit"
            title="Démarrer votre"
            emphasis="audit gratuit"
            description="Parlez-nous de vos objectifs de croissance. On analyse votre potentiel et on vous montre comment automatiser votre acquisition B2B."
          />
          <div className="mt-6 flex flex-col sm:flex-row sm:justify-center">
            <Link href="#contact-form">
              <Button
                variant="primary"
                size="lg"
                trackLabel="contact_hero_audit"
                sectionId="contact_hero"
              >
                Obtenir mon audit gratuit 30 min
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Contact Content */}
      <section className="bg-cream-2 py-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            {/* Left Side: Editorial & Info */}
            <div className="lg:col-span-5 flex flex-col gap-16 order-last lg:order-none">
              <div className="flex flex-col gap-8">
                <h2 className="font-display text-[36px] md:text-[44px] leading-tight font-medium text-ink">
                  Une approche <span className="italic text-orange font-normal">technique</span> de la vente.
                </h2>
                <p className="font-sans text-lg text-ink-2 leading-relaxed">
                  Pas de bla-bla commercial. On discute infrastructure, data, copywriting et ROI. On répond généralement en moins de 24 heures.
                </p>
              </div>

              <div className="flex flex-col gap-10">
                <div className="flex items-start gap-6 group">
                  <div className="h-12 w-12 border-[1.5px] border-ink bg-cream flex items-center justify-center group-hover:bg-orange transition-colors">
                    <Mail size={20} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[11px] text-ink-3 uppercase font-bold">Email Direct</span>
                    <a
                      href="mailto:contact@nana-intelligence.fr?subject=Demande%20d%27audit%20gratuit%2030%20min"
                      className="font-display text-[20px] underline decoration-ink/20 underline-offset-4 hover:text-orange hover:decoration-orange transition-colors"
                    >
                      contact@nana-intelligence.fr
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="h-12 w-12 border-[1.5px] border-ink bg-cream flex items-center justify-center group-hover:bg-orange transition-colors">
                    <Globe size={20} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[11px] text-ink-3 uppercase font-bold">Localisation</span>
                    <span className="font-display text-[20px]">Marseille, France</span>
                  </div>
                </div>
              </div>

              <Box variant="ink" className="p-10 flex flex-col gap-6 border-none">
                 <h4 className="font-display text-[22px]">Expertise Locale & Nationale</h4>
                 <p className="text-sm text-cream/60 leading-relaxed">
                   Basés à Marseille, nous accompagnons les entreprises en région PACA et dans toute la France pour dominer leur marché.
                 </p>
                 <div className="flex flex-wrap gap-2">
                    <Tag className="bg-white/10 border-cream/20 text-cream">Marseille</Tag>
                    <Tag className="bg-white/10 border-cream/20 text-cream">Aix-en-Provence</Tag>
                    <Tag className="bg-white/10 border-cream/20 text-cream">PACA</Tag>
                 </div>
              </Box>
            </div>

            {/* Right Side: Form (Client Component) */}
            <div className="lg:col-span-7 order-first lg:order-none">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>


      {/* Internal linking — services & blog */}
      <section className="bg-cream border-b-[1.5px] border-ink py-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] text-orange uppercase tracking-[0.2em] font-bold">Découvrez nos services</span>
            <p className="font-sans text-lg text-ink-2">Explorez notre expertise en prospection et acquisition B2B.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/services/cold-emailing-b2b/" className="font-mono text-[11px] text-ink uppercase tracking-widest font-bold border border-ink/20 px-4 py-2 hover:border-orange hover:text-orange transition-colors">Cold Emailing B2B</Link>
            <Link href="/services/setup-cold-email/" className="font-mono text-[11px] text-ink uppercase tracking-widest font-bold border border-ink/20 px-4 py-2 hover:border-orange hover:text-orange transition-colors">Setup Cold Email</Link>
            <Link href="/services/scraping-b2b/" className="font-mono text-[11px] text-ink uppercase tracking-widest font-bold border border-ink/20 px-4 py-2 hover:border-orange hover:text-orange transition-colors">Scraping B2B</Link>
            <Link href="/services/automatisation-sales/" className="font-mono text-[11px] text-ink uppercase tracking-widest font-bold border border-ink/20 px-4 py-2 hover:border-orange hover:text-orange transition-colors">Automatisation Sales</Link>
            <Link href="/services/accompagnement-seo/" className="font-mono text-[11px] text-ink uppercase tracking-widest font-bold border border-ink/20 px-4 py-2 hover:border-orange hover:text-orange transition-colors">Accompagnement SEO</Link>
            <Link href="/blog/" className="font-mono text-[11px] text-ink uppercase tracking-widest font-bold border border-ink/20 px-4 py-2 hover:border-orange hover:text-orange transition-colors">Blog</Link>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-cream py-32">
         <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col items-center">
            <div className="flex flex-col items-center gap-10 max-w-3xl text-center">
               <MessageSquare size={40} className="text-orange opacity-20" />
               <p className="font-display text-[28px] md:text-[36px] italic font-medium leading-snug text-ink">
                 &quot;Le Cold Emailing B2B en France autorise la prospection sans opt-in préalable dès lors que l&apos;offre est en lien direct avec la profession de l&apos;interlocuteur.&quot;
               </p>
               <span className="font-mono text-[12px] font-bold uppercase text-orange">Nana Intelligence — RGPD Compliant</span>
            </div>
         </div>
      </section>
    </div>
  );
}
