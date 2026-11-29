# -*- coding: utf-8 -*-
"""Génère vercel.json : redirections 301 des anciennes URL + en-têtes de sécurité + noindex des pages internes.
Source des anciens ids du blog : src/mocks/blog.ts (id -> slug). À relancer si un article change d'id ou de slug.
Usage : python scripts/generer_vercel_json.py
"""
import json, re, sys, pathlib
sys.stdout.reconfigure(encoding="utf-8")
RACINE = pathlib.Path(__file__).resolve().parent.parent

# 1. Anciens ids du blog -> slug (les /blog/N/ ont été indexés avant la migration des slugs du 26/09/2026)
src = (RACINE / "src/mocks/blog.ts").read_text(encoding="utf-8")
ids = dict(re.findall(r'\n\s{4}id: (\d+),\s*\n\s{4}slug: "([^"]+)"', src))
assert len(ids) >= 27, f"ids du blog introuvables ({len(ids)})"

# 2. Anciennes URL connues (Search Console, ancien _redirects, ancienne page 404) -> URL finale avec slash
LEGACY = {
    "/agence-lead-generation-marseille": "/agence-lead-generation/marseille/",
    "/agence-lead-generation-aix": "/agence-lead-generation/aix-en-provence/",
    "/agence-lead-generation-toulon": "/agence-lead-generation/toulon/",
    "/agence-lead-generation-nice": "/agence-lead-generation/nice/",
    "/agence-lead-generation/aix": "/agence-lead-generation/aix-en-provence/",
    "/agence-lead-generation.html": "/agence-lead-generation/",
    "/blog/scraping-b2b-nouvelle-prospection.html": f"/blog/{ids['3']}/",
    "/blog/agence-prospection-b2b-marseille.html": "/agence-lead-generation/marseille/",
    "/blog/guide-cold-emailing-b2b.html": f"/blog/{ids['2']}/",
    "/blog/guide-cold-emailing-b2b-2026": f"/blog/{ids['2']}/",
    "/blog/icp-b2b-methode-client-ideal-2026": f"/blog/{ids['7']}/",
    "/blog/lead-generation-linkedin-b2b-2026-methode-agenda-sans-spammer": f"/blog/{ids['6']}/",
    "/scraper-b2b": "/services/scraping-b2b/",
    "/scraper-b2b.html": "/services/scraping-b2b/",
    "/index.html": "/",
    "/about.html": "/about/",
    "/services.html": "/services/",
    "/contact.html": "/contact/",
    "/blog.html": "/blog/",
}
for i, slug in ids.items():
    LEGACY[f"/blog/{i}"] = f"/blog/{slug}/"

redirects = []
for old, new in LEGACY.items():
    base = old.rstrip("/")
    # trailingSlash: true -> Vercel ajoute d'abord le slash (308), donc seule la variante avec slash est utile.
    # Les .html n'ont pas de variante avec slash.
    variantes = [base] if base.endswith(".html") else [base + "/"]
    for v in variantes:
        redirects.append({"source": v, "destination": new, "statusCode": 301})

config = {
    "$schema": "https://openapi.vercel.sh/vercel.json",
    "trailingSlash": True,
    "redirects": redirects,
    "headers": [
        {"source": "/(.*)", "headers": [
            {"key": "Strict-Transport-Security", "value": "max-age=31536000; includeSubDomains; preload"},
            {"key": "X-Frame-Options", "value": "DENY"},
            {"key": "X-Content-Type-Options", "value": "nosniff"},
            {"key": "Referrer-Policy", "value": "strict-origin-when-cross-origin"},
            {"key": "Permissions-Policy", "value": "geolocation=(), microphone=(), camera=()"}]},
        # Pages internes : jamais dans Google (tâche T03)
        {"source": "/design-system/(.*)", "headers": [{"key": "X-Robots-Tag", "value": "noindex, nofollow"}]},
        {"source": "/design-system", "headers": [{"key": "X-Robots-Tag", "value": "noindex, nofollow"}]},
        {"source": "/merci/(.*)", "headers": [{"key": "X-Robots-Tag", "value": "noindex"}]},
    ],
}
(RACINE / "vercel.json").write_text(json.dumps(config, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"vercel.json : {len(redirects)} redirections 301 ({len(LEGACY)} anciennes URL)")
