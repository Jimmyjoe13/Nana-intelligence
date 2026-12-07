# Feuille de route SEO — nana-intelligence.fr — 12 semaines

Statut : **proposition, en attente de validation de Jimmy**.
Règle : une tâche n'existe que si elle figure ici avec un identifiant. Un agent ne crée pas de tâche hors de cette liste.
Chaque tâche cite les mots-clés de `MOTS_CLES.csv` qu'elle sert. Statuts : `à faire`, `en cours`, `en revue Jimmy`, `fait`.

## Phase 0 — Fondations techniques (semaines 1 et 2)

| ID | Tâche | Qui | Statut |
|---|---|---|---|
| T01 | Demander l'indexation dans GSC de `/agence-lead-generation/` (vu en 404 depuis le 20/06), du guide cold emailing, de `/about/`, `/blog/`, `/services/`, `/agence-lead-generation/aix-en-provence/` | Jimmy (interface GSC) | **fait le 06/12** (7/9 indexées, sitemap 0 erreur, 3 dernières demandées) |
| T02 | Anciennes URL `/blog/1/` à `/blog/23/` encore indexées : vérifier ce qu'elles servent et poser canonique + `noindex` vers l'article à slug | Alex (devops) | **fait le 29/11** : 301 Vercel vers le slug (vercel.json) |
| T03 | `noindex` sur `/design-system` | Alex | **fait le 29/11** (en-tête X-Robots-Tag Vercel) |
| T04 | Migrer l'hébergement de GitHub Pages vers Vercel (décidé le 29/11) : carte de redirections 301 des anciennes URL, test sur aperçu, bascule DNS OVH, `asmoweb.fr` en 301 vers la page du service | Claude, validation Jimmy avant bascule DNS | **fait le 29/11** sauf `asmoweb.fr` (S02 en prod le 07/12, 301 à activer) |
| T05 | Données structurées `Organization` et `ProfessionalService` (Marseille, zone France) sur l'accueil et la page Marseille | Alex | **fait le 06/12** (PR #105) |
| T06 | Audit Lighthouse mobile des 4 pages argent (accueil, cold emailing, Marseille, hub) | Max (qa) | à faire |
| T07 | Gel des URL et des balises : plus aucune modification de `title`, `meta` ou slug hors feuille de route | Toute l'équipe | à faire |

## Phase 1 — Pages argent (semaines 2 à 4)

| ID | Tâche | Mots-clés (cluster) | Qui | Statut |
|---|---|---|---|---|
| S01 | Réécrire `/services/cold-emailing-b2b/` en page « Agence cold emailing B2B » : offre, 4 piliers, preuves chiffrées, FAQ, appel à l'action | C1 | Léa + Caro, validation Jimmy | **fait le 07/12** (PR #106) |
| S02 | Créer `/services/setup-cold-email/` « Setup et infrastructure cold email » : domaines, boîtes, DNS, warm-up, outil d'envoi, ce qui est livré | C2 | Léa, validation Jimmy | **fait le 07/12** (PR #106) |
| S03 | Renforcer `/agence-lead-generation/marseille/` : ajouter l'angle cold email, preuves locales, FAQ, lien vers S01 et S02 | C8 | Léa + Caro | en revue Jimmy (branche `feat/seo-lot-b2-s03-s04-marseille-hub`, 07/12) |
| S04 | Renforcer le hub `/agence-lead-generation/` et le relier à S01 et aux 4 villes | C9 | Léa | en revue Jimmy (branche `feat/seo-lot-b2-s03-s04-marseille-hub`, 07/12) |

## Phase 2 — Satellites prioritaires (semaines 4 à 8, un contenu par semaine)

| ID | Contenu | Mots-clés (cluster) | Statut |
|---|---|---|---|
| S05 | Cold emailing et RGPD : ce qui est légal en B2B (CNIL) | C5 | à faire |
| S06 | Délivrabilité cold email : le guide | C3 | à faire |
| S07 | Warm-up email : chauffer une boîte avant une campagne | C3 | à faire |
| S08 | Domaines secondaires et boîtes d'envoi : combien, lesquels, comment | C2 | à faire |
| S09 | Élargir l'article prix existant au tarif d'une agence cold email | C6 | à faire |

## Phase 3 — Satellites complémentaires (semaines 8 à 12)

| ID | Contenu | Mots-clés (cluster) | Statut |
|---|---|---|---|
| S10 | SPF, DKIM, DMARC pour la prospection | C2 | à faire |
| S11 | Séquence cold email : nombre de relances et rythme | C4 | à faire |
| S12 | Logiciels cold email comparés (Emelia, Lemlist, La Growth Machine…) | C7 | à faire |
| S13 | Objets d'email de prospection : exemples | C4 | à faire |
| S14 | Mettre à jour le guide cold emailing et l'article scripts, maillage vers S01 et S02 | C4 | à faire |

## En continu

| ID | Tâche | Qui | Statut |
|---|---|---|---|
| L01 | Créer la fiche Google Business Profile Marseille (inexistante au 29/11), puis demander des avis clients | Jimmy | à faire |
| L02 | Inscriptions Sortlist, Trustfolio, Pages Jaunes, page LinkedIn entreprise, Semrush Agencies | Lin (linking), validation Jimmy | à faire |
| L03 | Étude de cas n°1 : setup d'une infrastructure de 2 000 boîtes d'envoi pour une entreprise du numérique, client anonymisé. **Publication bloquée tant que le client n'a pas donné son accord** (attendu par Jimmy). Rédaction possible avant. | Jimmy + Léa | en attente accord client |
| R01 | Revue mensuelle GSC : positions des P1, nouvelles requêtes, mise à jour de `MOTS_CLES.csv` | Véra (watch) | à faire |

## Phase suivante (après 12 semaines, selon résultats)

Pages verticales C10 (conseil, ESN et agences, recrutement, industrie), puis automatisation du circuit avec l'équipe Web.
