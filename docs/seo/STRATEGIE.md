# Stratégie SEO — nana-intelligence.fr — version 1 du 29/11/2026

Statut : **positionnement validé par Jimmy le 29/11/2026**. Hébergement : passage sur Vercel décidé le 29/11 (vraies redirections 301).
L'automatisation de l'équipe Web reste en pause jusqu'au rebranchement sur la feuille de route.

## 0. Marque (décision du 29/11/2026)

- **Nana Intelligence** est l'entreprise et la seule entité pour Google : logo, `title` de l'accueil, mentions légales,
  données structurées `Organization`, page À propos.
- **Asmoweb** est le nom du **service acquisition** de Nana Intelligence : « Asmoweb, le service acquisition de Nana Intelligence ».
  Il apparaît sur les pages piliers A (cold email et setup), dans les signatures de prospection et sur `rdv.asmoweb.fr`.
- Pas de site Asmoweb séparé (il diviserait l'autorité). `asmoweb.fr` (403 au 29/11) redirige en 301 vers la page du service
  une fois le site sur Vercel, pour qu'un prospect qui cherche « Asmoweb » après un cold email tombe au bon endroit.
- Le mot « Asmoweb » n'entre pas dans les `title` : aucune recherche aujourd'hui, on garde la place pour les mots-clés.
Base : `AUDIT_GSC_2026-11-29.md`. Carte des mots-clés : `MOTS_CLES.csv`. Plan d'action : `FEUILLE_DE_ROUTE.md`.

## 1. Positionnement

**Ce que vend le site** : le setup d'acquisition par cold email pour les entreprises B2B à panier élevé
(cabinets de conseil, ESN et agences, recrutement, industrie et services B2B). Concrètement : domaines secondaires,
boîtes d'envoi, SPF, DKIM et DMARC, warm-up, données, séquences, gestion des réponses, rendez-vous dans l'agenda.

**Promesse SEO** : être la référence française du **cold email bien installé** (infrastructure, délivrabilité, conformité),
et l'agence de prospection B2B de référence à **Marseille et en PACA**.

**Zone** : toute la France pour l'offre, Marseille en priorité locale (puis Aix, Toulon, Nice, pages déjà positionnées).

## 2. Pourquoi cet angle

- Le terrain « agence de prospection B2B » est saturé (Sortlist, Captain Prospect, LeadActiv, Monsieur Lead…).
- « Setup, infrastructure, délivrabilité, warm-up, RGPD du cold email » en français : peu d'agences françaises en page 1,
  surtout des éditeurs anglophones. C'est exactement ce que tu fais tous les jours (2 000 boîtes Appstronaute, campagnes Andy, Emelia).
- Ces requêtes attirent des gens qui ont déjà essayé et échoué (spam, domaine grillé) : prospects mûrs pour une offre clé en main.

## 3. Architecture (piliers et satellites)

Règle : **aucune URL existante ne change**. On enrichit les pages déjà indexées et on crée seulement les pages manquantes.

```
Accueil
├── PILIER A — /services/cold-emailing-b2b/   « Agence cold emailing B2B »            (C1, page argent nationale)
│     ├── /services/setup-cold-email/ (à créer)  « Setup et infrastructure cold email »  (C2)
│     │     ├── blog : domaines et boîtes d'envoi              (à créer)
│     │     ├── blog : SPF, DKIM, DMARC pour la prospection    (à créer)
│     │     ├── blog : délivrabilité cold email                (à créer)
│     │     └── blog : warm-up email                           (à créer)
│     ├── blog : guide cold emailing B2B          (existe, à faire indexer)
│     ├── blog : exemples et scripts              (existe)
│     ├── blog : séquence et relances             (à créer)
│     ├── blog : objets d'email de prospection    (à créer)
│     ├── blog : taux d'ouverture et de réponse   (existe)
│     ├── blog : cold emailing et RGPD            (à créer, C5)
│     ├── blog : prix d'une agence                (existe, élargir au cold email, C6)
│     └── blog : logiciels cold email comparés    (à créer, C7)
├── PILIER B — /agence-lead-generation/          « Agence de prospection B2B »            (C9, hub national)
│     ├── /agence-lead-generation/marseille/      priorité locale                         (C8)
│     ├── /agence-lead-generation/aix-en-provence/, /toulon/, /nice/                      (C8)
│     └── blog : choisir, externaliser, agence ou commercial interne (existent, C6)
└── PHASE 2 — pages par secteur cible (conseil, ESN et agences, recrutement, industrie)  (C10)
```

Maillage obligatoire : chaque satellite renvoie vers son pilier avec une ancre exacte du cluster,
le pilier renvoie vers tous ses satellites, les pages villes renvoient vers le pilier A et inversement.

## 4. Les 10 clusters

| Cluster | Rôle | Page cible | Priorité |
|---|---|---|---|
| C1 Agence cold email | Convertir au niveau national | `/services/cold-emailing-b2b/` | P1 |
| C2 Setup & infrastructure | Se différencier, capter les gens qui veulent faire installer | `/services/setup-cold-email/` (à créer) | P1 |
| C3 Délivrabilité | Capter ceux qui finissent en spam | articles délivrabilité et warm-up | P1 |
| C4 Méthode | Crédibilité, liens internes vers C1 | articles existants et à créer | P2 |
| C5 Légal RGPD | Créneau ouvert, rassure les décideurs | article à créer | P1 |
| C6 Prix & choix | Bas de funnel, décision d'achat | articles existants | P1 |
| C7 Outils | Prouver l'expertise terrain (Emelia, Lemlist…) | article comparatif à créer | P2 |
| C8 Local PACA | Ce qui marche déjà : passer de la page 2 à la page 1 | pages villes | P1 |
| C9 Agence prospection B2B | Hub national, déjà des impressions | `/agence-lead-generation/` | P1 |
| C10 Verticales ICP | Phase 2, une page par secteur client | à créer | P3 |

Le détail des 101 mots-clés, avec intention, demande estimée, page cible et position actuelle : `MOTS_CLES.csv`.
La demande est **estimée** (faible, moyenne, forte) à partir des impressions GSC, du nombre d'annonces payantes et de l'autocomplétion :
aucun outil de volume (Keyword Planner, Semrush) n'est branché. À affiner si un outil est ajouté.

## 5. Hors périmètre (ce qu'on arrête)

- Les articles d'actualité IA (RPA, hyper-automatisation, agents autonomes, veille, actualité du mois) : **plus aucune production**.
  Les articles existants restent en ligne, sans changement d'URL.
- Le flux n8n « veille IA » vers Léa : coupé le 29/11.
- Toute réécriture de `title` ou `meta` sans mesure : une page n'est retouchée qu'après 6 semaines minimum et sur une donnée GSC.

## 6. Autorité et local

- **Google Business Profile** à Marseille (catégorie agence de marketing ou conseil en marketing B2B), avec avis clients.
- **Annuaires qui occupent la page 1** des requêtes Marseille : Sortlist, Trustfolio, Pages Jaunes, LinkedIn (page entreprise), Semrush Agencies.
- Données structurées `Organization` et `ProfessionalService` (adresse, zone desservie) sur l'accueil et la page Marseille.
- Études de cas anonymisées (secteur, volume, résultats), avec l'accord des clients : la preuve que les concurrents n'ont pas.

## 7. Objectifs à 3 mois (fin février 2027)

| Indicateur | Aujourd'hui | Objectif |
|---|---|---|
| Impressions par mois | 195 | 1 500 |
| Requêtes du cluster C1, C2 ou C3 avec impressions | 2 | 30 |
| Requêtes en top 10 (hors marque) | 3 | 15 |
| Clics organiques par mois (hors marque) | ~2 | 30 |
| Demandes de contact venant du SEO par mois | ~0 | 2 |

Revue mensuelle sur GSC, ajustement de la feuille de route à chaque revue.
