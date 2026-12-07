export interface ServiceSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ServiceSummaryItem {
  label: string;
  value: string;
}

export interface ServiceDetail {
  slug: string;
  name: string;
  kicker: string;
  heroTitle: string;
  heroSubtitle: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  features: string[];
  detailedContent: string[];
  summaryBox?: {
    kicker: string;
    title: string;
    items: ServiceSummaryItem[];
  };
  sections?: ServiceSection[];
  relatedGuides?: { href: string; label: string }[];
  crossPillarLink?: { href: string; label: string; intro: string };
  faq: { question: string; answer: string }[];
  relatedCities: { slug: string; label: string }[];
}

export const serviceDetails: Record<string, ServiceDetail> = {
  "cold-emailing-b2b": {
    slug: "cold-emailing-b2b",
    name: "Cold Emailing B2B",
    kicker: "Service Asmoweb · Acquisition Outbound",
    heroTitle: "Agence Cold Emailing B2B",
    heroSubtitle:
      "Asmoweb, le service acquisition de Nana Intelligence, déploie votre infrastructure d'envoi et pilote vos campagnes de cold emailing B2B de bout en bout pour remplir l'agenda de vos commerciaux avec des décideurs qualifiés partout en France.",
    metaTitle: "Agence Cold Emailing B2B : campagnes clés en main | Nana",
    metaDescription:
      "Agence cold emailing B2B : infrastructure dédiée, délivrabilité maîtrisée et séquences ciblées pour générer des RDV qualifiés. Audit 30 min offert.",
    keywords: [
      "agence cold email",
      "agence cold emailing",
      "agence cold emailing b2b",
      "prestataire cold emailing",
      "campagne cold emailing b2b",
      "externaliser cold email",
    ],
    summaryBox: {
      kicker: "En bref — Offre Agence Cold Emailing B2B",
      title: "Asmoweb, le service acquisition de Nana Intelligence",
      items: [
        { label: "Périmètre", value: "Toute la France · Ancrage Marseille & PACA" },
        { label: "Cible idéale", value: "PME & ETI B2B à panier élevé (conseil, ESN, agences, recrutement, industrie)" },
        { label: "Déploiement", value: "1 à 2 semaines de setup technique et warm-up avant premiers envois" },
        { label: "Démarrage", value: "Audit stratégique gratuit de 30 min · Réponse sous 24h" },
      ],
    },
    features: [
      "Infrastructure dédiée : domaines secondaires, boîtes d'envoi, SPF, DKIM, DMARC et warm-up",
      "Ciblage ICP précis et base de contacts B2B vérifiés par validation SMTP",
      "Copywriting B2B orienté conversation, séquences multi-relances et A/B testing",
      "Conformité RGPD / CNIL B2B et lien de désinscription systématique",
      "Gestion des réponses intéressées et prise de rendez-vous dans votre agenda",
      "Reporting hebdomadaire transparent : envois, délivrabilité, réponses et RDV",
    ],
    detailedContent: [],
    sections: [
      {
        heading: "Qu'est-ce qu'une agence de cold emailing B2B clé en main ?",
        paragraphs: [
          "Une agence de cold emailing B2B conçoit, installe et opère un canal de prospection directe par email auprès de vos décideurs cibles, sans que vos équipes commerciales aient à gérer la technique, la collecte de données ou les relances manuelles. Opéré sous le nom Asmoweb, le service acquisition de Nana Intelligence repose sur une approche d'ingénierie commerciale : chaque maillon de la chaîne est construit pour atteindre la boîte de réception principale et déclencher de vraies conversations d'affaires.",
          "La grande majorité des campagnes menées en interne échouent avant même d'être lues. En cause : envois depuis le domaine principal de l'entreprise, absence d'authentification DNS rigoureuse, listes d'emails non vérifiées qui génèrent des rebonds, et messages génériques qui ressemblent à une newsletter marketing. Notre rôle de prestataire cold emailing B2B est d'éliminer chaque point de rupture technique et éditorial.",
        ],
      },
      {
        heading: "Les 4 piliers d'une campagne de cold emailing B2B qui convertit",
        paragraphs: [
          "Pour produire un flux régulier de rendez-vous qualifiés, nos campagnes s'articulent autour de quatre piliers indissociables. Si l'un manque, la performance de l'ensemble s'effondre.",
        ],
        bullets: [
          "1. Infrastructure & délivrabilité technique : achat et configuration de domaines secondaires dédiés pour protéger votre domaine principal, authentification complète (SPF, DKIM, DMARC), warm-up progressif des boîtes d'envoi et plafonds quotidiens maîtrisés.",
          "2. Ciblage ICP & donnée vérifiée : définition chirurgicale de votre client idéal (secteur, taille, fonction du décideur, signaux métier), extraction de données professionnelles publiques et vérification SMTP de chaque adresse pour maintenir un taux de rebond minimal.",
          "3. Copywriting de conversion & séquences de relance : emails courts, personnalisés et centrés sur un problème métier concret, structurés en séquences multi-touch testées en A/B (objet, angle, appel à l'action).",
          "4. Gestion des réponses, conformité RGPD et pilotage : respect strict du cadre CNIL pour la prospection B2B, traitement des réponses positives, qualification et suivi transparent des indicateurs jusqu'au rendez-vous commercial.",
        ],
      },
      {
        heading: "Pour quelles entreprises externaliser son cold email est-il rentable ?",
        paragraphs: [
          "Externaliser le cold emailing B2B est particulièrement pertinent dès lors que votre panier moyen justifie une approche directe des décideurs et que vos commerciaux doivent consacrer leur temps à la découverte et au closing plutôt qu'à la recherche de contacts. Nous accompagnons en priorité les cabinets de conseil, les ESN et agences, les cabinets de recrutement, ainsi que les PME de l'industrie et des services B2B.",
          "Face au recrutement d'un commercial dédié à la prospection (salaire chargé, outils, temps de montée en compétence et risque d'erreur technique sur vos domaines), faire appel à une agence cold email spécialisée vous permet de déployer une machine opérationnelle en quelques semaines tout en gardant un coût maîtrisé et mesurable.",
        ],
      },
      {
        heading: "Comment se déroule le lancement avec Nana Intelligence ?",
        paragraphs: [
          "Chaque collaboration débute par un audit gratuit de 30 minutes : nous analysons votre offre, la taille de votre marché adressable, la maturité de votre prospection actuelle et les angles d'approche les plus crédibles pour vos décideurs.",
        ],
        bullets: [
          "Semaine 1 — Cadrage ICP & architecture technique : validation de la cible, mise en place de l'infrastructure d'envoi isolée (domaines, boîtes, DNS) et démarrage du warm-up.",
          "Semaine 2 — Données & copywriting : constitution et vérification SMTP de la première base de prospects, rédaction et validation de vos séquences d'emails avec vous.",
          "Semaines 3 et suivantes — Lancement & itération : mise en route progressive des envois, analyse des taux d'ouverture et de réponse, ajustement des angles qui convertissent et transmission directe des opportunités qualifiées dans votre agenda.",
        ],
      },
    ],
    crossPillarLink: {
      href: "/services/setup-cold-email/",
      label: "Setup et infrastructure cold email",
      intro: "Vous avez déjà une équipe commerciale prête à rédiger et envoyer, mais vous voulez une base technique irréprochable ? Découvrez notre offre dédiée :",
    },
    relatedGuides: [
      { href: "/services/setup-cold-email/", label: "Setup et infrastructure cold email clé en main" },
      { href: "/blog/guide-cold-emailing-b2b-sans-spam-2026/", label: "Guide complet du cold emailing B2B (sans finir en spam)" },
      { href: "/blog/scripts-cold-emailing-b2b-qui-convertissent/", label: "Exemples et scripts de cold emailing B2B qui convertissent" },
      { href: "/blog/benchmarks-taux-ouverture-cold-email-2026/", label: "Benchmarks : taux d'ouverture et de réponse en cold email" },
      { href: "/blog/prix-agence-prospection-commerciale-b2b/", label: "Prix d'une agence de prospection et cold emailing B2B" },
      { href: "/blog/externaliser-prospection-commerciale-b2b/", label: "Externaliser sa prospection commerciale B2B : le guide" },
    ],
    relatedCities: [
      { slug: "marseille", label: "Marseille" },
      { slug: "aix-en-provence", label: "Aix-en-Provence" },
      { slug: "toulon", label: "Toulon" },
      { slug: "nice", label: "Nice" },
    ],
    faq: [
      {
        question: "Le cold emailing B2B est-il légal en France (RGPD / CNIL) ?",
        answer:
          "Oui. En France, la CNIL autorise la prospection commerciale par email en B2B sans consentement préalable (opt-in) à trois conditions : viser une adresse professionnelle, proposer une offre en lien direct avec la fonction du destinataire et offrir un moyen simple et immédiat d'opposition (lien de désinscription). Toutes nos campagnes respectent ce cadre.",
      },
      {
        question: "Comment évitez-vous que nos emails finissent en spam ou grillent notre domaine ?",
        answer:
          "Nous n'envoyons jamais de campagnes depuis votre domaine principal. Nous installons des domaines secondaires dédiés, configurons strictement SPF, DKIM et DMARC, appliquons un warm-up progressif sur chaque boîte d'envoi, vérifions chaque adresse par validation SMTP avant envoi et respectons des plafonds journaliers stricts.",
      },
      {
        question: "Sous quel délai voit-on les premiers retours et rendez-vous ?",
        answer:
          "La phase de préparation (cadrage ICP, infrastructure d'envoi, warm-up, données vérifiées et copywriting) prend en général 1 à 2 semaines. Les premières réponses arrivent dès les premiers jours d'envoi, et les premiers rendez-vous qualifiés suivent dans la foulée selon le cycle de votre secteur.",
      },
      {
        question: "Quelle différence entre une agence cold email, un freelance ou un outil seul ?",
        answer:
          "Un outil (Emelia, Lemlist, etc.) ne règle ni la configuration DNS, ni la stratégie de domaines, ni la qualité des listes, ni les relances. Un prestataire spécialisé comme Nana Intelligence réunit l'ingénierie délivrabilité, l'extraction/vérification de données et le copywriting B2B dans un système piloté et suivi chaque semaine.",
      },
      {
        question: "Le cold emailing fonctionne-t-il pour mon secteur d'activité ?",
        answer:
          "Le cold emailing est particulièrement efficace en B2B dès que vos clients sont des entreprises dotées de décideurs identifiables et d'un panier moyen suffisant : cabinets de conseil, ESN, agences, recrutement, SaaS, industrie, logistique et services aux entreprises. Il est en revanche inadapté au B2C ou aux petits paniers transactionnels.",
      },
      {
        question: "Que comprend l'audit gratuit de 30 minutes ?",
        answer:
          "Nous passons en revue votre ICP, votre marché adressable, votre infrastructure actuelle (si vous envoyez déjà) et nous vous proposons une estimation réaliste de l'architecture d'envoi et de la stratégie de messages adaptée à vos objectifs commerciaux — sans engagement.",
      },
    ],
  },
  "setup-cold-email": {
    slug: "setup-cold-email",
    name: "Setup Cold Email",
    kicker: "Service Asmoweb · Infrastructure & Délivrabilité",
    heroTitle: "Setup et Infrastructure Cold Email",
    heroSubtitle:
      "Confiez-nous la mise en place complète de votre infrastructure cold email (service Asmoweb de Nana Intelligence) : domaines secondaires, boîtes d'envoi, DNS SPF/DKIM/DMARC, warm-up et connexion à votre outil d'envoi — livrée clé en main et 100 % propriétaire.",
    metaTitle: "Setup Cold Email : infrastructure clé en main | Nana",
    metaDescription:
      "Setup et infrastructure cold email clé en main : domaines secondaires, boîtes d'envoi, SPF/DKIM/DMARC, warm-up et outil configurés. Audit 30 min offert.",
    keywords: [
      "setup cold email",
      "infrastructure cold email",
      "mise en place cold email",
      "configuration cold email",
      "spf dkim dmarc cold email",
      "domaines secondaires prospection",
    ],
    summaryBox: {
      kicker: "En bref — Offre Setup & Infrastructure Cold Email",
      title: "Une infrastructure d'envoi propre, isolée et prête à scaler",
      items: [
        { label: "Propriété", value: "100 % client (domaines, boîtes mail et accès administrateur à votre nom)" },
        { label: "Authentification", value: "SPF, DKIM, DMARC, domaine de tracking dédié et redirection 301" },
        { label: "Outils compatibles", value: "Emelia, Lemlist, Smartlead, Instantly et principaux séquenceurs B2B" },
        { label: "Démarrage", value: "Audit technique offert de 30 min · Livraison rapide clé en main" },
      ],
    },
    features: [
      "Stratégie et achat de domaines secondaires isolés de votre domaine principal",
      "Création et paramétrage des boîtes d'envoi professionnelles dédiées",
      "Configuration DNS intégrale : enregistrements SPF, DKIM, DMARC et custom tracking",
      "Mise en place des redirections 301 des domaines secondaires vers votre site",
      "Orchestration du warm-up progressif et paramétrage des plafonds d'envoi",
      "Connexion à votre outil d'envoi (Emelia, Lemlist…) + passation documentée",
    ],
    detailedContent: [],
    sections: [
      {
        heading: "Pourquoi un setup cold email dédié est indispensable pour éviter le spam ?",
        paragraphs: [
          "Les fournisseurs de messagerie professionnels (Google Workspace, Microsoft 365, passerelles anti-spam d'entreprise) filtrent aujourd'hui les messages sortants sur la réputation technique du domaine et de chaque boîte d'envoi. Lancer de la prospection directement depuis votre domaine principal expose toute votre entreprise : si votre réputation se dégrade, vos devis, vos factures et vos échanges clients risquent à leur tour d'atterrir en spam.",
          "Un setup cold email professionnel consiste à bâtir une infrastructure d'envoi distincte, correctement authentifiée et chauffée progressivement. C'est ce socle qui conditionne votre taux d'arrivée en boîte de réception principale, bien avant le choix des mots dans l'objet de l'email.",
        ],
      },
      {
        heading: "Ce qui est livré dans votre mise en place d'infrastructure cold email (Asmoweb)",
        paragraphs: [
          "À travers Asmoweb, le service acquisition de Nana Intelligence, nous prenons en charge l'intégralité de l'ingénierie technique et vous livrons une machine propre, documentée et immédiatement exploitable par vos équipes commerciales.",
        ],
        bullets: [
          "Architecture de domaines secondaires : sélection de noms de domaines cohérents avec votre marque principale, totalement isolés de votre messagerie opérationnelle, avec redirection 301 vers votre site officiel si un prospect tape l'URL.",
          "Création des boîtes d'envoi : provisionnement de boîtes professionnelles cohérentes avec les profils de vos commerciaux (signature, photo, nom d'expéditeur, boîte de réponse centralisée).",
          "Configuration DNS complète : mise en conformité SPF, génération et publication des clés DKIM, déploiement d'une politique DMARC adaptée et configuration d'un domaine de suivi dédié lorsque le tracking est activé.",
          "Warm-up progressif : mise en chauffe graduelle de chaque boîte avant tout envoi commercial afin de bâtir un historique d'interactions positives auprès des serveurs de réception.",
          "Connexion au séquenceur : intégration dans votre outil d'envoi (Emelia, Lemlist ou équivalent), réglage de la rotation automatique entre boîtes, des délais aléatoires entre envois et des plafonds journaliers de sécurité.",
          "Contrôles & passation complète : vérification de la délivrabilité initiale, bonnes pratiques de nettoyage SMTP de vos bases et remise de tous les accès administrateur.",
        ],
      },
      {
        heading: "Comment dimensionner vos domaines et boîtes d'envoi selon votre volume ?",
        paragraphs: [
          "La règle d'or d'une infrastructure cold email durable est de ne jamais concentrer tout le volume sur une seule adresse ou un seul domaine. Au lieu d'envoyer des centaines d'emails par jour depuis une boîte unique, on distribue le volume sur plusieurs boîtes réparties sur plusieurs domaines secondaires, chacune restant dans des seuils d'envoi raisonnables et naturels.",
          "Que vous soyez une PME qui lance un premier socle de quelques boîtes pour alimenter un dirigeant ou un commercial, ou une organisation B2B qui a besoin d'une architecture industrielle à grande échelle (de plusieurs dizaines à plusieurs centaines ou milliers de boîtes avec monitoring automatisé), nous dimensionnons précisément le nombre de domaines, de boîtes et la cadence selon la taille de votre marché adressable.",
        ],
      },
      {
        heading: "Setup technique seul ou pilotage complet par notre agence cold emailing B2B ?",
        paragraphs: [
          "Nous proposons deux modes d'intervention selon la maturité de votre équipe interne. Si vos commerciaux ou votre équipe growth savent déjà sourcer leurs listes, rédiger leurs séquences et traiter les réponses, le setup seul vous évite des semaines d'essais-erreurs techniques et protège durablement votre délivrabilité.",
          "Si vous préférez confier également la constitution des bases vérifiées, le copywriting, les relances et la qualification jusqu'à la prise de rendez-vous, vous pouvez vous appuyer sur l'accompagnement complet de notre agence cold emailing B2B.",
        ],
      },
    ],
    crossPillarLink: {
      href: "/services/cold-emailing-b2b/",
      label: "agence cold emailing B2B",
      intro: "Vous souhaitez aller au-delà de l'infrastructure et déléguer aussi le ciblage, les séquences et la génération de rendez-vous ? Découvrez notre offre :",
    },
    relatedGuides: [
      { href: "/services/cold-emailing-b2b/", label: "Agence cold emailing B2B : gestion complète des campagnes" },
      { href: "/services/scraping-b2b/", label: "Scraping B2B & vérification SMTP des emails professionnels" },
      { href: "/blog/guide-cold-emailing-b2b-sans-spam-2026/", label: "Guide complet du cold emailing B2B sans finir en spam" },
      { href: "/blog/benchmarks-taux-ouverture-cold-email-2026/", label: "Benchmarks : taux d'ouverture et délivrabilité cold email" },
      { href: "/blog/scripts-cold-emailing-b2b-qui-convertissent/", label: "Scripts et modèles de cold emailing B2B" },
    ],
    relatedCities: [
      { slug: "marseille", label: "Marseille" },
      { slug: "aix-en-provence", label: "Aix-en-Provence" },
      { slug: "toulon", label: "Toulon" },
      { slug: "nice", label: "Nice" },
    ],
    faq: [
      {
        question: "Pourquoi ne faut-il jamais faire de cold email depuis son domaine principal ?",
        answer:
          "En cas de signalement spam ou de taux de rebond ponctuellement élevé, les filtres Google et Microsoft pénalisent la réputation du domaine expéditeur. Isoler la prospection sur des domaines secondaires dédiés protège intégralement les emails vitaux de votre entreprise (clients, facturation, recrutement, partenaires).",
      },
      {
        question: "Combien de temps prend la mise en place d'une infrastructure cold email ?",
        answer:
          "L'achat des domaines, la création des boîtes, la configuration DNS (SPF, DKIM, DMARC) et le branchement sur votre outil d'envoi sont réalisés en quelques jours. Il faut ensuite compter une période de warm-up progressif de 2 à 3 semaines avant d'atteindre votre cadence nominale d'envoi.",
      },
      {
        question: "Sommes-nous propriétaires des domaines et des boîtes créés ?",
        answer:
          "Oui, à 100 %. Tous les noms de domaines, comptes de messagerie et licences d'outils sont configurés sur vos comptes et restent votre entière propriété, avec une documentation complète remise à la livraison.",
      },
      {
        question: "Avec quels outils d'envoi configurez-vous le setup cold email ?",
        answer:
          "Nous configurons l'infrastructure sur les principaux outils du marché B2B, notamment Emelia et Lemlist, ainsi que Smartlead ou Instantly selon vos besoins de volume, de rotation de boîtes et d'intégration CRM.",
      },
      {
        question: "À quoi servent exactement SPF, DKIM et DMARC en cold emailing ?",
        answer:
          "SPF indique quels serveurs sont autorisés à envoyer pour votre domaine, DKIM appose une signature cryptographique qui prouve que l'email n'a pas été altéré, et DMARC définit comment les serveurs destinataires doivent traiter un message non authentifié. Sans ces trois enregistrements correctement alignés, les risques d'atterrir en spam explosent.",
      },
      {
        question: "Peut-on commencer par le setup puis vous confier les campagnes ensuite ?",
        answer:
          "Oui. Votre infrastructure est construite selon nos standards de production : vous pouvez la piloter en interne ou basculer à tout moment vers une gestion complète de vos campagnes par notre agence cold emailing B2B.",
      },
    ],
  },
  "scraping-b2b": {
    slug: "scraping-b2b",
    name: "Scraping & Enrichissement B2B",
    kicker: "Data & Ciblage",
    heroTitle: "Scraping B2B & Enrichissement de Données",
    heroSubtitle:
      "Notre service de scraping B2B extrait des prospects ciblés sur LinkedIn et Google Maps, puis enrichit chaque contact avec des emails professionnels vérifiés — la matière première d'une prospection qui convertit.",
    metaTitle: "Scraping B2B : Extraction de Leads LinkedIn & Google Maps",
    metaDescription:
      "Scraping B2B : extraction de leads ciblée sur LinkedIn et Google Maps, emails vérifiés SMTP et données conformes RGPD, prêtes pour la prospection.",
    keywords: [
      "scraping B2B",
      "scraping données B2B",
      "extraction leads B2B",
      "scraper prospects B2B",
      "enrichissement de données B2B",
    ],
    features: [
      "Extraction LinkedIn & Google Maps ciblée",
      "Enrichissement d'emails professionnels vérifiés (SMTP)",
      "Segmentation par secteur, taille, fonction, zone",
      "Données fraîches et dédupliquées, prêtes à l'emploi",
    ],
    detailedContent: [
      "Une campagne de prospection ne vaut que par la qualité de sa donnée. Cibler les mauvaises entreprises ou envoyer des emails à des adresses obsolètes, c'est gaspiller son budget et abîmer sa réputation d'expéditeur. Notre service de scraping B2B vous fournit une base de prospects précise, fraîche et exploitable immédiatement.",
      "Nous extrayons les données là où se trouvent vos prospects : sur LinkedIn et Sales Navigator pour cibler par fonction, secteur, effectif et technologie utilisée, et sur Google Maps pour les approches géolocalisées (commerces, agences, artisans, entreprises locales). Notre infrastructure de scraping sur-mesure est conçue pour collecter à grande échelle tout en respectant scrupuleusement les limitations techniques des plateformes.",
      "L'extraction brute de données n'est que la première étape du processus. Chaque contact extrait passe par un pipeline d'enrichissement rigoureux : recherche de l'email professionnel nominatif (prenom.nom@domaine.com), vérification en temps réel par ping SMTP direct (pour éliminer 99% des adresses invalides et éviter les 'bounces'), et complétion des informations d'entreprise (code NAF, effectif réel, chiffre d'affaires, réseaux sociaux).",
      "Nous dédupliquons et nettoyons la base de données pour vous livrer un fichier directement exploitable, segmenté selon vos critères exacts de ciblage. Que vous souhaitiez contacter les Directeurs Marketing des PME du secteur logiciel ou les gérants de commerces indépendants en région PACA, notre donnée garantit un taux de délivrabilité maximal et protège vos domaines d'envoi.",
      "Conformité RGPD et Législation : Le scraping B2B est parfaitement encadré en France et en Europe. Nous ne collectons exclusivement que des données professionnelles publiques et nous appuyons sur l'intérêt légitime de la prospection commerciale B2B. Chaque campagne intègre systématiquement la possibilité pour les prospects de s'opposer au traitement de leurs données.",
      "Cette donnée de haute précision constitue le carburant indispensable de vos campagnes de cold emailing. Un ciblage hyper-spécifique permet de rédiger des messages ultra-personnalisés qui génèrent jusqu'à 3x plus de réponses qu'un emailing de masse. Découvrez également notre accompagnement SEO pour capter de la demande entrante en complément de l'Outbound.",
    ],
    relatedCities: [
      { slug: "marseille", label: "Marseille" },
      { slug: "aix-en-provence", label: "Aix-en-Provence" },
      { slug: "toulon", label: "Toulon" },
      { slug: "nice", label: "Nice" },
    ],
    faq: [
      {
        question: "Le scraping B2B est-il légal et conforme au RGPD ?",
        answer:
          "Oui, lorsqu'il porte sur des données professionnelles publiques et s'appuie sur l'intérêt légitime de la prospection, avec possibilité de désinscription. Nous ne collectons pas de données personnelles sensibles.",
      },
      {
        question: "Quelles données extrayez-vous exactement ?",
        answer:
          "Nom, fonction, entreprise, secteur, taille, zone géographique et email professionnel vérifié. La segmentation est définie avec vous selon votre client idéal (ICP).",
      },
      {
        question: "Comment garantissez-vous la qualité des emails ?",
        answer:
          "Chaque email est vérifié par validation SMTP avant livraison, ce qui minimise le taux de bounce et protège la réputation de votre domaine d'envoi.",
      },
      {
        question: "Comment ces données s'intègrent-elles dans mes campagnes ?",
        answer:
          "Nous livrons vos fichiers dédupliqués et segmentés prêts à l'import dans votre CRM ou dans votre outil de cold emailing, ou nous les injectons directement dans vos campagnes gérées par notre agence.",
      },
    ],
  },
  "automatisation-sales": {
    slug: "automatisation-sales",
    name: "Automatisation Sales",
    kicker: "Infrastructure Commerciale",
    heroTitle: "Automatisation Sales & Commerciale B2B",
    heroSubtitle:
      "Notre service d'automatisation sales connecte votre CRM, automatise vos relances et votre nurturing, et libère vos commerciaux des tâches répétitives pour qu'ils se concentrent sur la vente.",
    metaTitle: "Automatisation sales B2B : CRM et workflows | Nana",
    metaDescription:
      "Service d'automatisation sales B2B : connexion CRM (HubSpot, Pipedrive), workflows automatisés (Make/n8n) et nurturing. Libérez vos commerciaux.",
    keywords: [
      "automatisation des ventes",
      "sales automation",
      "automatisation prospection B2B",
      "agents IA commerciaux",
      "CRM automatisé",
    ],
    features: [
      "Connexion CRM (HubSpot, Salesforce, Pipedrive)",
      "Workflows automatisés (Zapier, Make, n8n)",
      "Séquences de nurturing et relances automatiques",
      "Agents IA et reporting temps réel",
    ],
    detailedContent: [
      "Vos commerciaux passent trop de temps sur des tâches répétitives : saisie dans le CRM, relances manuelles, qualification, reporting. Chaque heure consacrée à l'administratif est une heure de moins passée à vendre. Notre service d'automatisation sales transforme votre processus commercial en une infrastructure fluide où la donnée circule seule.",
      "Nous commençons par cartographier votre flux commercial actuel, de la génération du lead à la signature. Nous identifions ensuite les points de friction et les tâches automatisables : création automatique de fiches CRM, attribution des leads, déclenchement de relances selon le comportement du prospect, mise à jour des statuts. L'objectif est que vos commerciaux n'aient plus qu'à intervenir au moment décisif : l'échange humain qui conclut la vente.",
      "Concrètement, nous connectons vos outils (CRM type HubSpot, Salesforce ou Pipedrive) via des plateformes d'automatisation comme Zapier, Make ou n8n. Nous mettons en place des workflows de nurturing qui entretiennent automatiquement les leads non encore prêts à acheter, ainsi que des séquences de relance qui ne laissent plus aucune opportunité refroidir faute de suivi.",
      "Là où c'est pertinent, nous intégrons des agents IA pour qualifier les leads entrants, répondre aux premières questions ou enrichir les fiches en temps réel. Le tout est piloté par un reporting clair qui vous montre où en est chaque opportunité et où se situent les goulots d'étranglement de votre pipeline.",
      "Cette automatisation est le prolongement naturel d'une stratégie d'acquisition : une fois que le cold emailing, le scraping et notre accompagnement SEO remplissent le haut de votre pipeline, l'automatisation sales garantit qu'aucun lead ne se perd et que votre équipe travaille à plein régime sur ce qui compte vraiment — convertir. Nous automatisons les pipelines commerciaux des PME à Marseille, Aix-en-Provence, Toulon et Nice.",
    ],
    relatedCities: [
      { slug: "marseille", label: "Marseille" },
      { slug: "aix-en-provence", label: "Aix-en-Provence" },
      { slug: "toulon", label: "Toulon" },
      { slug: "nice", label: "Nice" },
    ],
    faq: [
      {
        question: "Avec quels CRM et outils travaillez-vous ?",
        answer:
          "Nous intégrons les principaux CRM (HubSpot, Salesforce, Pipedrive) et plateformes d'automatisation (Zapier, Make, n8n). Nous nous adaptons à votre stack existant plutôt que de vous imposer un changement d'outils.",
      },
      {
        question: "L'automatisation va-t-elle remplacer mes commerciaux ?",
        answer:
          "Non. Elle les libère des tâches répétitives pour qu'ils se concentrent sur la relation et le closing. L'humain reste central ; l'automatisation gère l'administratif et le suivi.",
      },
      {
        question: "Combien de temps pour mettre en place l'automatisation ?",
        answer:
          "Selon la complexité de votre flux, un premier socle de workflows est généralement opérationnel en quelques jours à deux semaines après l'audit initial.",
      },
      {
        question: "Peut-on intégrer des agents IA dans le processus ?",
        answer:
          "Oui. Nous intégrons des agents IA pour la qualification des leads, les premières réponses ou l'enrichissement des fiches, lorsque cela apporte un gain réel sans dégrader l'expérience prospect.",
      },
    ],
  },
  "accompagnement-seo": {
    slug: "accompagnement-seo",
    name: "Accompagnement SEO",
    kicker: "Acquisition Inbound",
    heroTitle: "Accompagnement SEO B2B sur-mesure",
    heroSubtitle:
      "Notre accompagnement SEO B2B positionne votre entreprise sur les mots-clés stratégiques que tapent vos futurs clients — pour générer des leads qualifiés en continu sans dépendre de la publicité.",
    metaTitle: "Audit SEO Bimensuel & Accompagnement SEO B2B | Nana",
    metaDescription:
      "Audit SEO bimensuel de votre référencement, cocon sémantique et netlinking : notre accompagnement SEO B2B génère des leads qualifiés en continu.",
    keywords: [
      "audit SEO bimensuel",
      "accompagnement SEO",
      "SEO B2B",
      "audit référencement",
      "référencement naturel B2B",
      "stratégie de contenu B2B",
    ],
    features: [
      "Audit technique & sémantique complet",
      "Stratégie de mots-clés & architecture de cocon",
      "Rédaction d'articles de blog & pages piliers",
      "Netlinking ciblé & suivi des positions",
    ],
    detailedContent: [
      "Alors que l'Outbound marketing (cold email, prospection directe) apporte des résultats rapides, le SEO (Search Engine Optimization) construit le moteur d'acquisition le plus pérenne et le plus rentable à long terme. Un prospect qui trouve votre site par lui-même en cherchant une solution à son besoin est déjà à moitié convaincu. Notre accompagnement SEO B2B est conçu spécifiquement pour capter ces intentions d'achat.",
      "La première étape consiste à réaliser un audit approfondi : analyse technique de votre site (vitesse, indexation, structure HTML), audit de votre contenu existant et étude comparative de vos concurrents. Nous construisons ensuite votre carte de mots-clés cibles, en privilégiant les requêtes à forte valeur commerciale plutôt que le simple volume de trafic.",
      "Nous structurons votre site en cocon sémantique : des pages services piliers interconnectées à des articles de blog thématiques et des études de cas qui répondent précisément aux questions de vos prospects à chaque étape de leur réflexion. Chaque contenu est rédigé et optimisé avec soin pour plaire à la fois aux moteurs de recherche et à des décideurs exigeants.",
      "Côté autorité, nous mettons en place des campagnes de netlinking ciblées pour obtenir des liens (backlinks) depuis des sites référents dans votre secteur. En parallèle, nous suivons mensuellement le positionnement de vos pages sur vos mots-clés stratégiques, le trafic organique généré et surtout le nombre de leads entrants attribuables au SEO.",
      "Le SEO s'associe idéalement avec nos autres leviers : pendant que votre accompagnement SEO monte en puissance sur 3 à 6 mois, nos campagnes de cold emailing et de scraping B2B remplissent votre pipeline immédiatement. Une fois les leads arrivés, notre automatisation sales prend le relais pour garantir un suivi irréprochable. Nous accompagnons la croissance SEO des PME à Marseille, Aix-en-Provence, Toulon et Nice.",
    ],
    relatedCities: [
      { slug: "marseille", label: "Marseille" },
      { slug: "aix-en-provence", label: "Aix-en-Provence" },
      { slug: "toulon", label: "Toulon" },
      { slug: "nice", label: "Nice" },
    ],
    faq: [
      {
        question: "Combien de temps faut-il pour obtenir des résultats en SEO ?",
        answer:
          "Le SEO est un travail de fond. Les premiers signaux (hausse des positions et des impressions) apparaissent généralement entre 2 et 3 mois, et les premiers leads réguliers entre 4 et 6 mois.",
      },
      {
        question: "En quoi le SEO B2B est-il différent du SEO e-commerce ?",
        answer:
          "Le SEO B2B vise des volumes de recherche souvent plus faibles mais extrêmement qualifiés, avec des cycles de décision plus longs. L'enjeu est d'asseoir son expertise et de capter des décideurs, pas de faire du volume indifférencié.",
      },
      {
        question: "Fournissez-vous la rédaction des contenus ?",
        answer:
          "Oui. Notre équipe rédige des articles et des pages piliers optimisés SEO et adaptés à votre ton métier, après validation de votre part sur la stratégie et les thématiques.",
      },
      {
        question: "Faut-il refaire mon site web pour faire du SEO ?",
        answer:
          "Pas nécessairement. Dans la plupart des cas, nous optimisons la structure, le code et le contenu de votre site existant sans repartir de zéro.",
      },
    ],
  },
};
