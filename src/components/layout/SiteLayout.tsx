"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { cn, trackEvent } from "@/lib/utils";
import { Mail, ArrowRight, Linkedin, Menu, X } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "Agence", href: "/agence-lead-generation/" },
  { label: "Services", href: "/services/" },
  { label: "À propos", href: "/about/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
];

const NEWSLETTER_WEBHOOK_URL =
  process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL ||
  "https://n8n.nana-intelligence.fr/webhook/0182624b-bac0-4b3b-a258-8b62f851b5df";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [footerEmail, setFooterEmail] = useState("");
  const [footerStatus, setFooterStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleFooterNewsletter = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = footerEmail.trim();
    if (!trimmed || !EMAIL_REGEX.test(trimmed)) {
      setFooterStatus("error");
      return;
    }
    setFooterStatus("loading");
    try {
      const res = await fetch(NEWSLETTER_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "newsletter_footer", email: trimmed }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setFooterStatus("success");
      setFooterEmail("");
      trackEvent("newsletter_subscribe", {
        event_category: "newsletter",
        event_label: "footer",
      });
    } catch {
      setFooterStatus("error");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-cream selection:bg-orange selection:text-ink">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-cream/90 backdrop-blur-md border-b-[1.5px] border-ink">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group" onClick={() => setMobileMenuOpen(false)}>
            <div className="h-10 w-10 relative overflow-hidden">
              <Image
                src="/img/logo-icon.png"
                alt="Nana Intelligence - Expertise Lead Generation B2B"
                fill
                className="object-contain"
                unoptimized
              />
            </div>
            <span className="font-display text-[22px] font-medium leading-none text-ink">
              <span className="text-orange">Nana</span> Intelligence
            </span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-colors hover:text-orange relative pb-1",
                  pathname === item.href ? "text-ink" : "text-ink-3"
                )}
              >
                {item.label}
                {pathname === item.href && (
                  <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-orange" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-6">
            <Link href="/contact/" className="hidden sm:block">
              <Button
                variant="primary"
                size="sm"
                icon={<ArrowRight size={14} />}
                trackLabel="header_audit_gratuit"
                sectionId="header"
              >
                Audit Gratuit
              </Button>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              className="md:hidden h-10 w-10 border-[1.5px] border-ink bg-cream flex items-center justify-center text-ink hover:border-orange hover:text-orange transition-colors"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Navigation Mobile */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Navigation mobile"
            className="md:hidden border-t-[1.5px] border-ink bg-cream px-6 py-6 flex flex-col gap-4"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "font-mono text-[12px] font-bold uppercase tracking-[0.14em] py-2 border-b border-ink/10 transition-colors hover:text-orange",
                  pathname === item.href ? "text-orange" : "text-ink"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact/" onClick={() => setMobileMenuOpen(false)} className="pt-2">
              <Button
                variant="primary"
                size="md"
                className="w-full"
                icon={<ArrowRight size={14} />}
                trackLabel="mobile_header_audit_gratuit"
                sectionId="header_mobile"
              >
                Obtenir mon audit gratuit
              </Button>
            </Link>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-ink text-cream pt-24 pb-10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-10 pb-20 border-b border-cream/10">
            {/* Brand Section */}
            <div className="lg:col-span-4 flex flex-col gap-8">
              <div className="flex flex-col gap-6">
                <div className="h-12 w-auto relative overflow-hidden flex items-center gap-3">
                  <div className="h-10 w-10 relative">
                    <Image
                      src="/img/logo-icon.png"
                      alt="Expertise Lead Generation B2B - Nana Intelligence"
                      fill
                      className="object-contain grayscale brightness-200"
                      unoptimized
                    />
                  </div>
                  <span className="font-display text-[28px] font-medium leading-none">
                    <span className="text-orange">Nana</span> Intelligence
                  </span>
                </div>
                <span className="font-mono text-[11px] text-orange uppercase tracking-widest font-bold">
                  Expert Lead Generation B2B
                </span>
              </div>
              <p className="text-cream/60 max-w-xs text-sm leading-relaxed">
                Nous automatisons votre prospection commerciale B2B à Marseille et partout en France.
              </p>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.linkedin.com/company/nana-intelligence/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Nana Intelligence"
                  onClick={() => trackEvent("outbound_click", { destination: "linkedin" })}
                  className="h-10 w-10 border border-cream/20 flex items-center justify-center hover:border-orange hover:text-orange transition-colors"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="mailto:contact@nana-intelligence.fr"
                  aria-label="Envoyer un email à Nana Intelligence"
                  onClick={() => trackEvent("contact_intent", { method: "email" })}
                  className="h-10 w-10 border border-cream/20 flex items-center justify-center hover:border-orange hover:text-orange transition-colors"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>

            {/* Links Section */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-10">
              <div className="flex flex-col gap-6">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-cream/40">Services</span>
                <nav aria-label="Services" className="flex flex-col gap-4">
                  <Link href="/services/cold-emailing-b2b/" className="text-[14px] hover:text-orange transition-colors">Agence Cold Emailing B2B</Link>
                  <Link href="/services/setup-cold-email/" className="text-[14px] hover:text-orange transition-colors">Setup Cold Email</Link>
                  <Link href="/services/scraping-b2b/" className="text-[14px] hover:text-orange transition-colors">Scraping &amp; Data B2B</Link>
                  <Link href="/services/automatisation-sales/" className="text-[14px] hover:text-orange transition-colors">Automatisation Sales</Link>
                  <Link href="/services/accompagnement-seo/" className="text-[14px] hover:text-orange transition-colors">Accompagnement SEO</Link>
                </nav>
              </div>
              <div className="flex flex-col gap-6">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-cream/40">Agences PACA</span>
                <nav aria-label="Agences PACA" className="flex flex-col gap-4">
                  <Link href="/agence-lead-generation/marseille/" className="text-[14px] hover:text-orange transition-colors">Prospection Marseille</Link>
                  <Link href="/agence-lead-generation/aix-en-provence/" className="text-[14px] hover:text-orange transition-colors">Prospection Aix-en-Provence</Link>
                  <Link href="/agence-lead-generation/toulon/" className="text-[14px] hover:text-orange transition-colors">Prospection Toulon</Link>
                  <Link href="/agence-lead-generation/nice/" className="text-[14px] hover:text-orange transition-colors">Prospection Nice</Link>
                  <Link href="/blog/" className="text-[14px] hover:text-orange transition-colors">Nos Guides &amp; Blog</Link>
                </nav>
              </div>
            </div>

            {/* Newsletter Section */}
            <div className="lg:col-span-4 flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-cream/40">Newsletter</span>
                <h4 className="font-display text-[20px]">Recevez nos analyses <span className="italic text-orange">lead gen</span>.</h4>
              </div>
              <div className="flex flex-col gap-4">
                {footerStatus === "success" ? (
                  <p role="status" className="font-mono text-[11px] uppercase tracking-wider text-orange font-bold py-3 border border-orange/40 px-4">
                    ✓ Inscription confirmée. À très vite dans votre boîte mail.
                  </p>
                ) : (
                  <form className="flex gap-2" onSubmit={handleFooterNewsletter} noValidate>
                    <input
                      type="email"
                      value={footerEmail}
                      onChange={(e) => {
                        setFooterEmail(e.target.value);
                        if (footerStatus === "error") setFooterStatus("idle");
                      }}
                      placeholder="VOTRE@EMAIL.COM"
                      aria-label="Adresse email pour la newsletter"
                      required
                      className="flex-1 bg-cream-2/5 border border-cream/20 px-4 py-3 font-mono text-[11px] text-cream placeholder:text-cream/30 focus:outline-none focus:border-orange transition-colors"
                    />
                    <Button
                      variant="primary"
                      size="sm"
                      className="px-6 border-none"
                      type="submit"
                      loading={footerStatus === "loading"}
                    >
                      OK
                    </Button>
                  </form>
                )}
                {footerStatus === "error" && (
                  <p role="alert" className="text-[11px] text-orange font-mono uppercase tracking-wider">
                    Veuillez saisir une adresse email valide et réessayer.
                  </p>
                )}
                <p className="text-[10px] text-cream/40 font-mono uppercase tracking-wider">
                  Toutes les semaines, dans votre boîte mail.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <span className="font-mono text-[10px] text-cream/40 uppercase tracking-[0.2em]">
              © 2026 NANA INTELLIGENCE — MARSEILLE, FRANCE
            </span>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-orange animate-pulse" />
              <span className="font-mono text-[10px] text-cream/80 uppercase tracking-widest">System Operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
