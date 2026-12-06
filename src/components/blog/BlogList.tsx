"use client";

import React, { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Box } from "@/components/ui/Box";
import { Tag } from "@/components/ui/Tag";
import { ArrowRight, Search, ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BlogPost {
  id: number;
  slug?: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

interface BlogListProps {
  posts: BlogPost[];
  categories: string[];
}

export function BlogList({ posts, categories }: BlogListProps) {
  const [activeCategory, setActiveCategory] = useState("TOUT");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchCategory = activeCategory === "TOUT" || post.category === activeCategory;
      if (!matchCategory) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [posts, activeCategory, searchQuery]);

  const featuredPost = posts[0];

  return (
    <>
      {/* Featured Article Section */}
      <section className="bg-cream-2 py-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col gap-16">
          <div className="flex items-center justify-between border-b border-ink-4 pb-4">
            <span className="font-mono text-[11px] text-ink-3 uppercase tracking-widest font-bold">À LA UNE</span>
            <Link
              href={`/blog/${featuredPost.slug || featuredPost.id}/`}
              aria-label={`Lire l'article à la une : ${featuredPost.title}`}
              className="text-orange hover:text-ink transition-colors"
            >
              <ArrowUpRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-center">
            <div className="lg:col-span-7 aspect-[16/9] border-[1.5px] border-ink relative overflow-hidden bg-cream group">
              <Image
                src={featuredPost.image}
                alt={featuredPost.title}
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                unoptimized
              />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div className="flex flex-col gap-6">
                <Tag variant="orange">{featuredPost.category}</Tag>
                <h2 className="font-display text-[36px] md:text-[48px] leading-[1] font-medium text-ink">
                  {featuredPost.title}
                </h2>
                <p className="font-sans text-lg text-ink-2 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="font-mono text-[11px] text-ink-3 uppercase font-bold">{featuredPost.date}</span>
                  <span className="font-mono text-[10px] text-ink-4 uppercase">Temps de lecture : {featuredPost.readTime}</span>
                </div>
                <Link href={`/blog/${featuredPost.slug || featuredPost.id}/`}>
                  <Button variant="primary" icon={<ArrowRight size={16} />}>Lire l&apos;article</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Grid Section */}
      <section className="bg-cream py-32 border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col gap-20">
          {/* Category Filter & Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
            <div className="flex items-center gap-6 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "font-mono text-[11px] font-bold uppercase tracking-widest whitespace-nowrap transition-colors",
                    activeCategory === cat ? "text-orange" : "text-ink-4 hover:text-ink"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative max-w-sm w-full">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-4" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Rechercher un article"
                placeholder="RECHERCHER UN ARTICLE..."
                className="w-full bg-cream-2 border-[1.5px] border-ink px-10 py-3 font-mono text-[11px] focus:outline-none focus:border-orange transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Effacer la recherche"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-3 hover:text-ink"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Grid (tous les articles restent dans le HTML initial pour le maillage SEO) */}
          {filteredPosts.length === 0 ? (
            <div className="py-16 text-center flex flex-col items-center gap-4 border border-ink/15 bg-cream-2 px-6">
              <p className="font-display text-2xl text-ink">Aucun article ne correspond à votre recherche.</p>
              <Button
                type="button"
                variant="ink"
                size="sm"
                onClick={() => {
                  setActiveCategory("TOUT");
                  setSearchQuery("");
                }}
              >
                Réinitialiser les filtres
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredPosts.map((post, index) => (
                <Box key={post.id} className="flex flex-col gap-6 p-0 overflow-hidden group hover:border-orange transition-all duration-300 bg-cream">
                  <div className="aspect-[16/10] relative overflow-hidden border-b-[1.5px] border-ink">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      loading={index < 3 ? "eager" : "lazy"}
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      unoptimized
                    />
                    <div className="absolute top-4 left-4">
                      <Tag variant="solid" className="bg-ink text-cream">{post.category}</Tag>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 p-8 flex-1">
                    <span className="font-mono text-[10px] text-ink-4 uppercase font-bold">{post.date}</span>
                    <h3 className="font-display text-[22px] font-medium leading-tight group-hover:text-orange transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-ink-3 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                    <Link href={`/blog/${post.slug || post.id}/`} className="mt-auto pt-6 flex items-center gap-2 font-mono text-[11px] font-bold uppercase text-ink group-hover:text-orange transition-colors">
                      Lire : {post.title} <ArrowRight size={14} />
                    </Link>
                  </div>
                </Box>
              ))}
            </div>
          )}

          {/* Compteur réel d'articles */}
          <div className="flex items-center justify-center font-mono text-[11px] tracking-[0.16em] text-ink-3 uppercase pt-10 border-t border-cream-3">
            <span>
              {filteredPosts.length} {filteredPosts.length > 1 ? "articles affichés" : "article affiché"} sur {posts.length}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
