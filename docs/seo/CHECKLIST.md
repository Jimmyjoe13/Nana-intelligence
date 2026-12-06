# Check-list SEO — nana-intelligence.fr

Mise à jour : 06/12/2026. Détail des tâches : `FEUILLE_DE_ROUTE.md`. Cocher ici quand une tâche passe à « fait ».

## Fait

- [x] Audit Search Console complet (16 mois, 81 URL inspectées, GA4, concurrence Google.fr) : `AUDIT_GSC_2026-11-29.md`
- [x] Stratégie validée par Jimmy : positionnement cold email national + Marseille, marque Nana Intelligence, service Asmoweb
- [x] Carte de 101 mots-clés, une page cible chacun : `MOTS_CLES.csv`
- [x] Feuille de route 12 semaines avec identifiants : `FEUILLE_DE_ROUTE.md`
- [x] Règles de l'équipe Web : `AGENTS.md`
- [x] Automatismes Web en pause sur le VPS (timers web et contenu, flux n8n veille IA)
- [x] Demandes d'indexation manuelles faites par Jimmy (hub, guide cold emailing, Aix, services, about, blog, article LinkedIn)
- [x] T04 — Migration GitHub Pages vers Vercel, DNS OVH basculé, certificat HTTPS, `www` et `http` en 301
- [x] T02 — 46 anciennes URL en vraies 301 (`/blog/1/` à `/blog/27/`, pages villes à tiret, `.html`)
- [x] T03 — `/design-system` en `noindex`
- [x] GitHub Pages coupé, Vercel relié au dépôt (une branche = un aperçu, `main` = mise en ligne)
- [x] Sitemap resoumis dans Search Console (41 URL, 0 erreur)
- [x] Skills de l'équipe Web alignés : skill `seo-strategie` avec garde-fous, `keywords.py` sur `docs/seo/`, suivi Vercel, actualité IA désactivée
- [x] Page « À propos » : nom corrigé (Jimmy Gay)
- [x] Formulaire de contact : notification Telegram réparée (plantait sur certains caractères) et chaque envoi inscrit au CRM
      (contact + téléphone + message, via Sam) — conversions du site enfin traçables

## À faire — technique (semaines 1 et 2)

- [ ] T01 — Contrôle J+7 fait le 06/12 (7/9 URLs indexées ✅) ; reste à résoudre l'erreur `sitemap.xml` (`errors: 1`) et demander l'indexation de `/services/` (après déploiement Lot A), `/services/accompagnement-seo/` et `/services/automatisation-sales/`
- [ ] T05 — Données structurées `Organization` et `ProfessionalService` (accueil, pages villes) — prêt sur branche `fix/seo-lot-a-technique-t05` (en attente validation/fusion Jimmy)
- [ ] Lot A technique (06/12) — fix `/services/` (`\uXXXX` + contraste), payload `/blog/` (-80 %), menu mobile, retrait SEOJuice, sécurisation `generate_lead`, `robots.txt` — prêt sur branche `fix/seo-lot-a-technique-t05` (en attente validation/fusion Jimmy)
- [ ] T06 — Audit Lighthouse mobile des 4 pages argent
- [ ] T07 — Gel des URL et des balises appliqué par toute l'équipe
- [ ] Rediriger `asmoweb.fr` en 301 vers la page du service (après S02)

## À faire — pages argent (semaines 2 à 4)

- [ ] S01 — Réécrire `/services/cold-emailing-b2b/` en « Agence cold emailing B2B » (service Asmoweb)
- [ ] S02 — Créer `/services/setup-cold-email/` « Setup et infrastructure cold email »
- [ ] S03 — Renforcer `/agence-lead-generation/marseille/` (angle cold email, preuves, FAQ)
- [ ] S04 — Renforcer le hub `/agence-lead-generation/` et le relier à S01 et aux villes

## À faire — contenus (semaines 4 à 12, un par semaine)

- [ ] S05 — Cold emailing et RGPD
- [ ] S06 — Délivrabilité cold email
- [ ] S07 — Warm-up email
- [ ] S08 — Domaines et boîtes d'envoi
- [ ] S09 — Prix d'une agence cold email (élargir l'article existant)
- [ ] S10 — SPF, DKIM, DMARC
- [ ] S11 — Séquences et relances
- [ ] S12 — Logiciels cold email comparés
- [ ] S13 — Objets d'email de prospection
- [ ] S14 — Mise à jour du guide et de l'article scripts

## À faire — autorité et local (en continu)

- [ ] L01 — Créer la fiche Google Business Profile Marseille (Jimmy)
- [ ] L02 — Annuaires : Sortlist, Trustfolio, Pages Jaunes, LinkedIn entreprise, Semrush Agencies
- [ ] L03 — Étude de cas setup 2 000 boîtes (rédaction possible, publication après accord du client)
- [ ] R01 — Revue mensuelle GSC (première le 29/12/2026)

## Avant de réactiver les automatismes

- [ ] Réaligner le catalogue de tâches et le pilote automatique Web (supprimer `ia_news`, conditionner `optimize_meta` à la règle des 6 semaines)
- [ ] Brancher les timers Web sur la feuille de route (une tâche = un ID), puis réactiver un par un
