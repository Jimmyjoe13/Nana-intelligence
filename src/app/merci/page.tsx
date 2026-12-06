import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/merci/" },
  title: "Merci ! Audit reçu | Nana",
  description: "Demande d'audit bien reçue. Réponse sous 24h.",
  robots: { index: false, follow: false },
};

export default function Merci() {
  return (
    <section className="max-w-[800px] mx-auto px-6 py-24 text-center flex flex-col items-center gap-6">
      <h1 className="font-display text-4xl font-medium text-ink">Merci, demande bien reçue.</h1>
      <p className="font-sans text-lg text-ink-2">Nous revenons vers vous sous 24h avec votre audit personnalisé.</p>
      <Link
        href="/"
        className="font-mono text-xs uppercase tracking-widest font-bold border-[1.5px] border-ink bg-orange text-ink px-6 py-3 hover:bg-ink hover:text-cream transition-colors"
      >
        Retour accueil
      </Link>
    </section>
  );
}
