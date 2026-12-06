"use client";

import React, { useState } from "react";
import { Share2, Check } from "lucide-react";
import { trackEvent } from "@/lib/utils";

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (!url) return;

    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        trackEvent("share", { method: "web_share", content_type: "article" });
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        trackEvent("share", { method: "copy_link", content_type: "article" });
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // Annulation utilisateur ou clipboard indisponible
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={copied ? "Lien copié" : "Partager cet article"}
      className="h-10 px-3 border border-ink/20 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider hover:border-orange hover:text-orange transition-colors"
    >
      {copied ? <Check size={14} className="text-orange" /> : <Share2 size={16} />}
      <span>{copied ? "Lien copié" : "Copier le lien"}</span>
    </button>
  );
}
