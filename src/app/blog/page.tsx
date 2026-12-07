import React from "react";
import { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { blogPosts, blogCategories } from "@/mocks/blog";
import { BlogList } from "@/components/blog/BlogList";
import Link from "next/link";
import { toIsoDate } from "@/lib/dates";

export const metadata: Metadata = {
  alternates: { canonical: "/blog/" },
  title: "Blog prospection B2B : guides cold email et scraping | Nana",
  description: "Guides et analyses sur le cold emailing, le scraping B2B et l'automatisation sales. Stratégies éprouvées pour générer des RDV qualifiés. Audit gratuit.",
};


function getBlogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Blog Nana Intelligence \u2014 Articles Lead Generation B2B",
    "description": "Articles, guides et analyses sur le Cold Emailing, le Scraping B2B et l'automatisation sales.",
    "numberOfItems": blogPosts.length,
    "itemListElement": blogPosts.map((post, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": post.title,
      "url": `https://nana-intelligence.fr/blog/${post.slug || post.id}/`,
      "datePublished": toIsoDate(post.date)
    }))
  };
}

function getBlogBreadcrumb() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://nana-intelligence.fr/" },
      { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://nana-intelligence.fr/blog/" }
    ]
  };
}

export default function BlogPage() {
  // Projeter uniquement les métadonnées nécessaires à la liste pour éviter de
  // sérialiser les ~260 Ko de HTML complet des 27 articles dans le payload RSC.
  const blogSummaries = blogPosts.map(({ id, slug, title, excerpt, category, date, readTime, image }) => ({
    id,
    slug,
    title,
    excerpt,
    category,
    date,
    readTime,
    image,
  }));

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getBlogJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getBlogBreadcrumb()) }}
      />
      {/* Header Section */}
      <section className="bg-cream pt-20 pb-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <PageHeader
            kicker="Ressources & Articles"
            title="Le blog de"
            emphasis="l'ingénierie"
            description="Analyses, conseils et stratégies pour transformer votre prospection B2B en une machine de guerre prévisible."
          />
          <div className="mt-6 flex flex-col sm:flex-row sm:justify-center">
            <Link href="/contact/">
              <Button variant="primary" size="lg" trackLabel="blog_hero_audit" sectionId="blog_hero">
                Obtenir mon audit gratuit 30 min
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <BlogList posts={blogSummaries} categories={blogCategories} />

      {/* Internal linking — services & agence */}
      <section className="bg-cream border-b-[1.5px] border-ink py-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] text-orange uppercase tracking-[0.2em] font-bold">Passez à l&apos;action</span>
            <p className="font-sans text-lg text-ink-2">Découvrez nos services et notre agence locale en PACA.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/services/cold-emailing-b2b/" className="font-mono text-[11px] text-ink uppercase tracking-widest font-bold border border-ink/20 px-4 py-2 hover:border-orange hover:text-orange transition-colors">Cold Emailing B2B</Link>
            <Link href="/services/setup-cold-email/" className="font-mono text-[11px] text-ink uppercase tracking-widest font-bold border border-ink/20 px-4 py-2 hover:border-orange hover:text-orange transition-colors">Setup Cold Email</Link>
            <Link href="/services/scraping-b2b/" className="font-mono text-[11px] text-ink uppercase tracking-widest font-bold border border-ink/20 px-4 py-2 hover:border-orange hover:text-orange transition-colors">Scraping B2B</Link>
            <Link href="/services/automatisation-sales/" className="font-mono text-[11px] text-ink uppercase tracking-widest font-bold border border-ink/20 px-4 py-2 hover:border-orange hover:text-orange transition-colors">Automatisation Sales</Link>
            <Link href="/agence-lead-generation/" className="font-mono text-[11px] text-ink uppercase tracking-widest font-bold border border-ink/20 px-4 py-2 hover:border-orange hover:text-orange transition-colors">Agence Prospection B2B</Link>
            <Link href="/contact/" className="font-mono text-[11px] text-cream uppercase tracking-widest font-bold bg-ink border border-ink px-4 py-2 hover:border-orange hover:text-orange transition-colors">Audit gratuit</Link>
          </div>
          <p className="text-ink/80 text-sm">Réponse sous 24 h, sans engagement.</p>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-cream-2 py-40">
         <div className="max-w-[1400px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
               <div className="lg:col-span-7 flex flex-col gap-8">
                  <div className="flex flex-col gap-4">
                    <span className="font-mono text-[11px] text-orange uppercase tracking-[0.2em] font-bold">Deep Dive Newsletter</span>
                    <h2 className="font-display text-[44px] md:text-[64px] leading-[0.95] font-medium text-ink">
                      Ne ratez plus aucun <span className="italic text-orange font-normal">insight</span>.
                    </h2>
                  </div>
                  <p className="font-sans text-xl text-ink-2 max-w-xl">
                    Chaque semaine, nous envoyons une analyse technique sur les dernières tendances de la prospection B2B. Réservé à ceux qui veulent une machine performante.
                  </p>
                  <p className="font-mono text-[11px] text-orange uppercase tracking-[0.12em] font-bold">
                    +200 abonnés · Zéro spam · Désinscription en 1 clic
                  </p>
               </div>
               <div className="lg:col-span-5">
                  <NewsletterForm />
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
