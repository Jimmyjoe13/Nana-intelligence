# Check-list SEO — nana-intelligence.fr

Mise à jour : 07/12/2026. Détail des tâches : `FEUILLE_DE_ROUTE.md`. Cocher ici quand une tâche passe à « fait ».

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
- [x] Audit SEO complet J+7 (GSC/GA4 + 32 exports Screaming Frog) archivé dans `reports/Audit-SEO-Complet-2026-12-06.md`
- [x] T05 — Données structurées `Organization` et `ProfessionalService` (accueil + 4 pages villes), suppression des faux téléphones, du double `LocalBusiness`, du `HowTo` erroné et de 7 blocs JSON-LD inline doublons/invalides (PR #105, 06/12)
- [x] Lot A technique (PR #105, 06/12) — fix `/services/` (36 `\uXXXX` + contraste), payload `/blog/` (-71,5 %), menu mobile, retrait SEOJuice (82 liens footer + script/pixel), sécurisation `generate_lead`, formulaires Newsletter, vouvoiement `ChatWidget`, alignement `robots.txt`
- [x] T01 — Contrôle J+7 (7/9 URLs indexées), sitemap GSC réparé (0 erreur, 41 URLs téléchargées le 06/12) et demandes d'indexation faites par Jimmy pour `/services/`, `/services/accompagnement-seo/` et `/services/automatisation-sales/`
- [x] S01 — Réécriture de `/services/cold-emailing-b2b/` en « Agence cold emailing B2B » (service Asmoweb hors `<title>`, 4 piliers, bloc GEO, 6 FAQ, maillage vers S02 et satellites — PR #106, 07/12)
- [x] S02 — Création de `/services/setup-cold-email/` « Setup et infrastructure cold email » (propriété 100 % client, Emelia/Lemlist/DNS/warm-up, 6 FAQ, maillage sitewide, sitemap porté à 42 URLs — PR #106, 07/12)
- [x] Maillage cocons blog (5 liens thématiques par article, 0 lien vers les 8 articles IA/RPA depuis les articles métier, bloc Pages clés) + réécriture `public/llms.txt` + correctif H2 des autres services (PR #106, 07/12)

## À faire — technique (semaines 1 et 2)

- [ ] T06 — Audit Lighthouse mobile des 4 pages argent
- [ ] T07 — Gel des URL et des balises appliqué par toute l'équipe
- [ ] Rediriger `asmoweb.fr` en 301 vers `/services/setup-cold-email/` (S02 en prod le 07/12 — prêt à activer)

## À faire — pages argent (semaines 2 à 4)

- [ ] S03 — Renforcer `/agence-lead-generation/marseille/` (angle cold email, preuves, FAQ, liens S01/S02) — prêt sur branche `feat/seo-lot-b2-s03-s04-marseille-hub` (en revue Jimmy)
- [ ] S04 — Renforcer le hub `/agence-lead-generation/` et le relier à S01 et aux villes — prêt sur branche `feat/seo-lot-b2-s03-s04-marseille-hub` (en revue Jimmy)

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
