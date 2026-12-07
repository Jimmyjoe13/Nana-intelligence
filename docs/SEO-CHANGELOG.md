# Journal SEO - Nana Intelligence

Ce fichier est la source de vérité pour la coordination SEO entre agents (Codex, Léa et tout autre agent de la flotte). Toute modification SEO du site doit y être consignée avec date, périmètre et objectif.

## Direction SEO commune

- Cibler les requêtes locales exactes : `agence de prospection commerciale b2b {ville}` et variantes.
- Étoffer les pages villes avec preuve chiffrée et éléments citables par les moteurs de réponse IA (AISO).
- Renforcer le maillage hub-and-spoke : pages villes <-> articles de blog pertinents.
- Exclure les URLs numériques héritées `/blog/{id}` du référencement (canoniques vers les nouveaux slugs sémantiques).
- Garder les pages villes comme hub de conversion avec CTA `generate_lead` actif.

## 2026-12-07 - Lot B2 : S03 Marseille et S04 Hub /agence-lead-generation/ (branche `feat/seo-lot-b2-s03-s04-marseille-hub`, en revue Jimmy)

- **S03 — `/agence-lead-generation/marseille/` (Cluster C8, priorité locale) :** refonte éditoriale et structurelle avec angle cold email & service Asmoweb (hors `<title>`), `title` 52 car. (« Agence Prospection B2B Marseille : Cold Email | Nana »), `meta` 140 car., bloc « En bref » citable GEO/AISO, 4 sections `<h2>` PAA (contexte Aix-Marseille/Euroméditerranée, déploiement 4 étapes, choix clé en main vs setup propriétaire, secteurs PACA), suppression des chiffres non sourcés, cartes passerelles directes vers `S01` et `S02`, lien vers le hub national `/agence-lead-generation/`, 5 guides liés, FAQ 6 questions, liens cliquables vers les 3 autres pages villes PACA dans la zone d'intervention et ajout du JSON-LD `WebPage/Speakable`. Pages Aix, Toulon et Nice préservées (gel `T07` respecté sur leurs titles/metas/contenus).
- **S04 — `/agence-lead-generation/` (Cluster C9, Pilier B Hub national) :** passage d'un contenu maigre (351 mots) à une vraie page pilier complète (> 1 200 mots), `title` 55 car. (« Agence de Prospection Commerciale B2B & Lead Gen | Nana »), `meta` 152 car., suppression des stats non sourcées du bandeau hero, bloc « En bref » GEO/AISO, 2 cartes piliers reliées à `S01` (`/services/cold-emailing-b2b/`) et `S02` (`/services/setup-cold-email/`), 3 sections éditoriales `<h2>` PAA (méthode, externalisation vs commercial interne, différenciation), grille 2×2 équilibrée des 4 villes PACA avec ajout du tag manquant **Nice** (tous cliquables), 7 guides satellites C4/C6/C9, FAQ 6 questions et ajout des JSON-LD `FAQPage` et `WebPage/Speakable`.

## 2026-12-07 - Lot B1 : S01, S02, cocons blog et llms.txt (PR #106 déployée en production)

- **T01 (contrôle sitemap GSC) :** `https://nana-intelligence.fr/sitemap.xml` téléchargé sans erreur par Google le 06/12 (`isPending: False`, `errors: 0`, `warnings: 0`, 41 URLs) et demandes d'indexation effectuées par Jimmy pour `/services/`, `/services/accompagnement-seo/` et `/services/automatisation-sales/`.
- **S01 — `/services/cold-emailing-b2b/` (Cluster C1, Pilier A) :** réécriture complète en « Agence Cold Emailing B2B » intégrant Asmoweb (hors `<title>`), bloc « En bref » citable GEO/AISO, 4 sections avec vrais `<h2>` PAA (dont les 4 piliers), FAQ 6 questions, maillage vers `S02` et 6 satellites/guides, `title` 56 car. / `meta` 147 car., JSON-LD `Service` + `BreadcrumbList` + `FAQPage` + `WebPage/Speakable`.
- **S02 — `/services/setup-cold-email/` (Cluster C2, nouvelle page argent) :** création complète de « Setup et Infrastructure Cold Email » (domaines secondaires, boîtes d'envoi, DNS SPF/DKIM/DMARC, warm-up, Emelia/Lemlist, propriété 100 % client, service Asmoweb hors `<title>`), `title` 52 car. / `meta` 152 car., 4 sections `<h2>` PAA, FAQ 6 questions, maillage retour vers `S01` (`agence cold emailing B2B`) et satellites. Sitemap porté à 42 URLs.
- **Structure H2 des autres services :** ajout d'un `<h2>Notre approche {service}</h2>` par défaut dans `src/app/services/[slug]/page.tsx` pour supprimer le doublon `H2-1 = "Questions fréquentes."` sans modifier les titles/metas des autres pages.
- **Refonte maillage en cocons :** remplacement de la sidebar à 26 liens plats de `src/app/blog/[slug]/page.tsx` par 5 guides liés du même cluster (zéro lien vers les 8 articles IA/RPA depuis les articles business ; les 8 articles IA poussent désormais les guides piliers Cold Email & Agence) + bloc « Pages clés » poussant `S01`, `S02`, `/agence-lead-generation/` et `/agence-lead-generation/marseille/`. Ajout de `S02` dans le footer (`SiteLayout.tsx`), `/services/`, `/blog/`, `/about/`, `/contact/` et les 4 pages villes. Remplacement du lien vers l'article IA sur les pages villes par le guide Cold Emailing.
- **GEO / AISO (`public/llms.txt`) :** réécriture complète alignée sur Nana Intelligence + service Asmoweb, pages piliers (`S01`, `S02`), pages villes PACA et 8 guides de référence ; retrait du lien cassé SSL `spider.nana-intelligence.fr`.

## 2026-12-06 - Audit complet (GSC/GA4 + Screaming Frog) et Lot A technique + T05 (PR #105 déployée en production)

- **Audit complet archivé :** `reports/Audit-SEO-Complet-2026-12-06.md` (bilan J+7 `T01` : 7/9 URLs désormais indexées dont `/agence-lead-generation/` et `/blog/guide-cold-emailing-b2b-sans-spam-2026/` ; rebond +84 % des impressions 7j ; `sitemap.xml` en erreur `errors: 1` dans GSC à resoumettre).
- **Correctif `/services/` :** suppression des 36 séquences Unicode brutes (`\u00e9`, `\u2192`, `\u201c`…) affichées en prod dans `src/app/services/page.tsx`, correction des 3 textes invisibles `text-cream/80` sur fond crème en `text-ink-3`, ajout du lien détaillé vers `/services/scraping-b2b/`.
- **Optimisation payload `/blog/` :** projection de `blogPosts` sans le champ `content` avant passage au Client Component `BlogList` (`src/app/blog/page.tsx`), recherche branchée et suppression de la fausse pagination (`src/components/blog/BlogList.tsx`, tous les 27 articles conservés dans le HTML initial).
- **Navigation mobile & UX :** ajout d'un menu mobile accessible dans `SiteLayout.tsx`, branchement réel des formulaires Newsletter (footer + sidebar article), bouton Partager fonctionnel (`ShareButton.tsx`), passage au vouvoiement dans `ChatWidget.tsx`, correction du double `<main>` sur `/merci/`.
- **T05 — Données structurées JSON-LD :** `Organization` propre dans `layout.tsx` (sans faux téléphone `+33600000000`, sans `serviceType` invalide, retrait du `LocalBusiness` global qui créait un doublon sur les pages villes), ajout de `ProfessionalService` (Marseille + zone France) sur `/` et sur les 4 pages villes, correction de `@type: WebPage` pour `Speakable` sur `/`, retrait du `HowTo` erroné sur `/services/[slug]/`, suppression de 7 blocs JSON-LD inline en doublon/invalides dans `src/mocks/blog.ts` (4 `FAQPage` dupliqués, 1 `Speakable` invalide, 1 `HowTo` et 1 `Dataset` pointant vers une 404), trailing slashes ajoutés sur toutes les URLs JSON-LD.
- **Retrait SEOJuice & hygiène :** suppression du script `suggestions.v1.js`, du pixel et des 82 liens footer dofollow vers `seojuice.com` (validation Jimmy, respect gel `T07`), suppression de `<meta name="keywords">` (dont résidu `jimmy khotsombat` sur `/about/` et duplication *Marseille* sur 35 pages), alignement `public/robots.txt` et `next-sitemap.config.js` (`Disallow: /api/` uniquement), correction des 3 liens externes Instagram `301` dans `src/mocks/blog.ts`.
- **Tracking conversion :** sécurisation de `generate_lead` via `event_callback` + timeout 450 ms avant redirection `/merci/` (`src/lib/utils.ts`, `ContactForm.tsx`) et ajout de `trackLabel` sur les CTA des pages `/services/[slug]/`.
- **Gel `T07` respecté :** 0 URL modifiée, 0 `title` et 0 `meta description` modifiés.

## 2026-11-29 - Migration GitHub Pages -> Vercel (T02, T03, T04)

- Hébergement : projet Vercel `nana-intelligence`, DNS OVH basculé (A racine 76.76.21.21, `www` en CNAME Vercel, 301 vers la racine). Messagerie et sous-domaines du VPS inchangés. Retour arrière : `scripts/bascule_dns_vercel.py --rollback` (+ réactiver GitHub Pages).
- Redirections : 46 anciennes URL en vraies 301 dans `vercel.json` (généré par `scripts/generer_vercel_json.py`) : `/blog/1/` à `/blog/27/` vers les slugs, pages villes à tiret, `.html`, `/scraper-b2b`. Plus de redirection JavaScript dans la page 404.
- `/design-system` : `X-Robots-Tag: noindex, nofollow`. En-têtes de sécurité repris de l'ancien `_headers`.
- GitHub Pages désactivé (site supprimé, workflow `nextjs.yml` désactivé par l'API). Sitemap resoumis dans GSC.
- Vérifié en ligne : 41/41 URL du sitemap en 200, certificat Let's Encrypt, `http` et `www` redirigés.

## 2026-09-29 - Audit + Quick wins P1 et P2

- Audit GSC/GA4/SEOJuice complet : rapport genere dans `reports/Audit-Performance-GA4-GSC-2026-09.md` (non versionné, presentation du rapport sur demande).
- P1 : metas reecrites sur le modele `agence de prospection commerciale b2b {ville}`, redirections et canoniques verifiees sur les pages villes, tracking GA4 controle.
- P2 : page Marseille enrichie (preuve chiffree, AISO, 2 FAQ), bloc `Guides lies` ajoute sur les 4 pages villes, maillage interne des articles 11 et 12 vers les pages villes et le guide cold emailing, sitemap a jour (39 URLs).
- Fichiers modifies (P2, non commités a la date du journal) : `src/mocks/agencies.ts`, `src/mocks/blog.ts`, `src/app/agence-lead-generation/[slug]/page.tsx`.
- Validation technique : `npm run build` et `npx tsc --noEmit` OK.

## 2026-10-08 - Plan de redressement SEO/GEO, phase 0 (Jimmy)

Contexte : pic d'impressions du 29/09 au 02/10 puis redescente, lie a la migration des slugs du 26/09 (voir `reports/Audit-SEO-GEO-2026-10-08.md`). Regle : aucun nouveau changement d'URL massif.

- Commit des modifications P2 de Lea sur la page Marseille et le maillage villes (en attente depuis le 29/09).
- Articles 26 et 27 passes en slug : `/blog/convergence-rpa-ia-automatisation-processus-2026/` et `/blog/hyper-automatisation-no-code-ia-2026/`. Les anciennes `/blog/26/` et `/blog/27/` redirigent (meta refresh + canonique, GitHub Pages ne gere pas les 301).
- Liens internes sans slash final corriges dans les articles (11 liens) : plus aucun lien interne en 301.
- JSON-LD Article : dates en ISO 8601 (`src/lib/dates.ts`), y compris dans l'ItemList du blog. Suppression des 3 blocs Article inline en doublon dans les articles 20, 21 et 26 (URL canoniques erronees, auteurs incoherents).
- Autrice des articles : Juliette Masson (`Person`, LinkedIn en `sameAs`), affichee en tete d'article. Decision utilisateur du 08/10.
- Sitemap : `lastmod` reel (date de publication pour les articles, date du dernier commit des sources pour les autres pages). Le workflow de deploiement recupere l'historique git complet.
- Page cible unique pour « agence de prospection b2b » : `/agence-lead-generation/` (decision utilisateur du 08/10, application en phase 1).
- Validation : `npx tsc --noEmit` et `npm run build` OK, 41 URL au sitemap, 0 JSON-LD invalide, 0 lien interne sans slash.

## 2026-10-08 - Plan de redressement SEO/GEO, phase 1 (Jimmy)

- GSC : reindexation demandee pour les 12 URL de la phase 0 (12/12 OK) et sitemap resoumis.
- Titres : 22 titres d'articles depassaient 65 caracteres. Ajout d'un `metaTitle` court (55 car. max, + ` | Nana`) sur les articles 1, 6 a 12, 14 a 22 et 24 a 27, sans changer le H1 ni les URL. Titres raccourcis aussi pour les 4 pages villes, le hub agence, le blog, les services et l'automatisation sales.
- Descriptions : `metaDescription` reecrite (158 car. max) pour les articles testes pendant le pic (1, 6, 8, 9, 12, 15, 25) et les longues (16, 18, 20 a 22, 26, 27).
- Controle sur le build : 0 page avec titre > 65 ou description > 160 caracteres.
- Requete � agence de prospection b2b � : page cible unique `/agence-lead-generation/` (title, H1, keywords). Les articles 1, 9, 12, 15 et 25 gardent leur angle (comparatif, externalisation, choix, automatisation, prix) et renvoient vers elle par un lien en fin d'article.
- Cannibalisation Marseille : article 10 recentre sur la region PACA (title, extrait, intro) avec un lien vers la page Marseille ; article 12 n'emploie plus � agence lead generation Marseille �.
- Validation : `npx tsc --noEmit` et `npm run build` OK.

## Actions manuelles restantes

- Demander la reindexation dans GSC pour `/agence-lead-generation/marseille`, `/agence-lead-generation/nice`, `/agence-lead-generation/toulon` (et verifier la couverture).
- Surveiller le CTR des pages villes apres de-optimisation des doublons `/agence-lead-generation-toulon/`.

## Regles de coordination

- Toute evolution SEO (nouvelle page, metas, maillage, sitemap, correction technique) doit figurer dans ce journal avec la date.
- Les agents SEO externes (dont Lea) doivent relire ce fichier avant toute intervention et ne pas contredire la direction commune sans validation utilisateur.
- Les acces API (SEOJuice, GSC, GA4) restent dans `.env` et ne sont jamais exposes dans la doc.
