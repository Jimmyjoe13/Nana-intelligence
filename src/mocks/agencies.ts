export interface AgencySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface AgencySummaryItem {
  label: string;
  value: string;
}

export interface AgencyData {
  slug: string;
  cityName: string;
  heroTitle: string;
  heroSubtitle: string;
  badge: string;
  metaTitle: string;
  metaDescription: string;
  summaryBox?: {
    kicker: string;
    title: string;
    items: AgencySummaryItem[];
  };
  sections?: AgencySection[];
  detailedContent: string[];
  pillarLinks?: { href: string; label: string; description: string }[];
  relatedGuides?: { href: string; label: string }[];
  faq: { question: string; answer: string }[];
  relatedServices: { slug: string; label: string }[];
}

export const agenciesData: Record<string, AgencyData> = {
  marseille: {
    slug: "marseille",
    cityName: "Marseille",
    badge: "Agence Prospection B2B · Siège Marseille",
    heroTitle: "Agence de Prospection Commerciale B2B à Marseille",
    heroSubtitle: "Basée à Marseille, Nana Intelligence conçoit votre infrastructure cold email et pilote vos campagnes de prospection commerciale B2B (service Asmoweb) pour générer des rendez-vous qualifiés en PACA et partout en France.",
    metaTitle: "Agence Prospection B2B Marseille : Cold Email | Nana",
    metaDescription: "Agence de prospection commerciale B2B et cold email à Marseille : infrastructure dédiée, leads qualifiés PACA & France. Audit 30 min offert.",
    summaryBox: {
      kicker: "En bref — Agence Prospection & Cold Email Marseille",
      title: "Nana Intelligence, votre partenaire outbound ancré à Marseille",
      items: [
        { label: "Implantation", value: "Siège à Marseille · Intervention PACA (13, 83, 06) & France entière" },
        { label: "Spécialité", value: "Cold emailing B2B (Asmoweb), setup d'infrastructure, scraping & enrichissement" },
        { label: "Entreprises cibles", value: "PME & ETI B2B à panier élevé (conseil, ESN, agences, recrutement, industrie, logistique)" },
        { label: "Démarrage", value: "Audit stratégique 30 min offert · Déploiement & warm-up en 1 à 2 semaines" },
      ],
    },
    detailedContent: [],
    sections: [
      {
        heading: "Pourquoi choisir une agence de prospection commerciale B2B et cold email à Marseille ?",
        paragraphs: [
          "Le bassin économique d'Aix-Marseille-Provence concentre des milliers de PME, d'ETI et de sièges régionaux — du quartier d'affaires d'Euroméditerranée au pôle maritime et logistique, en passant par les zones d'activités de l'Est marseillais, La Valentine, Gémenos ou encore le technopôle de Château-Gombert. Sur ce tissu dense et concurrentiel, compter uniquement sur le bouche-à-oreille ou la publicité payante limite vite votre visibilité auprès des vrais décideurs.",
          "Implantée à Marseille, Nana Intelligence est une agence de prospection commerciale B2B et de lead generation spécialisée dans le cold email bien installé. Opérée sous le nom Asmoweb, notre offre d'acquisition sortante combine ingénierie technique de délivrabilité, bases de données locales ou nationales vérifiées et copywriting B2B orienté conversation. L'objectif est simple : placer votre équipe commerciale devant des interlocuteurs qualifiés, sans épuiser vos commerciaux sur de la prospection à froid manuelle.",
        ],
      },
      {
        heading: "Comment déployons-nous votre prospection cold email à Marseille ?",
        paragraphs: [
          "Une campagne de prospection par email ne repose ni sur un achat de fichier générique ni sur l'envoi massif depuis votre messagerie principale. Nous appliquons une méthode structurée en quatre étapes pour atteindre durablement la boîte de réception principale de vos prospects :",
        ],
        bullets: [
          "1. Cadrage ICP & ciblage géographique fin : définition de votre client idéal par code NAF, effectif, fonction du décideur et périmètre (Marseille, Bouches-du-Rhône, région PACA ou déploiement national).",
          "2. Infrastructure cold email isolée & délivrabilité : achat et configuration de domaines secondaires dédiés pour protéger votre domaine principal, authentification DNS stricte (SPF, DKIM, DMARC), boîtes d'envoi dédiées et warm-up progressif sur des outils éprouvés (Emelia, Lemlist).",
          "3. Extraction B2B, dédoublonnage & validation SMTP : constitution de listes propres à partir de données professionnelles publiques, nettoyage rigoureux et vérification SMTP de chaque adresse pour maîtriser le taux de rebond et respecter le cadre RGPD / CNIL B2B.",
          "4. Séquences personnalisées, gestion des réponses & reporting : rédaction de messages courts centrés sur les enjeux métier de vos cibles, tests A/B, traitement des réponses positives, prise de rendez-vous directement dans votre agenda et suivi hebdomadaire transparent.",
        ],
      },
      {
        heading: "Accompagnement clé en main ou setup cold email : quelle formule pour votre entreprise ?",
        paragraphs: [
          "Selon l'organisation commerciale de votre PME ou ETI à Marseille, deux formats d'intervention complémentaires s'offrent à vous. Si vous souhaitez déléguer entièrement la recherche de contacts, la technique, la rédaction et les relances, notre offre d'agence cold emailing B2B (service Asmoweb) prend en charge le pilotage de bout en bout. Si vous disposez déjà de commerciaux capables d'animer les campagnes mais que vous voulez une base technique irréprochable, notre offre de setup et infrastructure cold email vous livre un environnement complet qui vous appartient à 100 %.",
          "Notre savoir-faire s'appuie sur une expérience concrète du terrain : des campagnes ciblées sur le tissu économique marseillais et provençal jusqu'à l'architecture d'infrastructures multi-domaines à très large échelle capables de soutenir plusieurs centaines voire milliers de boîtes d'envoi pour des acteurs B2B nationaux. Vous travaillez directement avec une équipe technique basée à Marseille, sans intermédiaire ni boîte noire.",
        ],
      },
      {
        heading: "Quels secteurs marseillais et PACA tirent le meilleur parti de la lead generation B2B ?",
        paragraphs: [
          "La prospection sortante par cold email et scraping B2B est particulièrement rentable dès que votre cycle de vente s'adresse à des décideurs identifiables (dirigeants, associés, directeurs commerciaux, DRH, responsables achats ou DSI) et que votre panier moyen justifie une approche directe. À Marseille et dans les Bouches-du-Rhône, nous accompagnons en priorité :",
        ],
        bullets: [
          "Cabinets de conseil, d'audit, d'expertise et sociétés de services aux entreprises (Euroméditerranée, centre-ville, Pays d'Aix).",
          "ESN, agences digitales, éditeurs SaaS et acteurs du numérique en région Sud et à l'échelle nationale.",
          "Cabinets de recrutement et prestataires RH B2B cherchant à engager des dirigeants et DRH en croissance.",
          "Acteurs de l'industrie, du négoce technique, de la logistique portuaire et de l'immobilier d'entreprise.",
        ],
      },
    ],
    pillarLinks: [
      {
        href: "/services/cold-emailing-b2b/",
        label: "Agence Cold Emailing B2B (service Asmoweb)",
        description: "Pilotage complet clé en main : infrastructure, ciblage, copywriting, gestion des réponses et rendez-vous.",
      },
      {
        href: "/services/setup-cold-email/",
        label: "Setup et Infrastructure Cold Email",
        description: "Installation clé en main 100 % propriétaire (domaines secondaires, boîtes, DNS, warm-up, Emelia / Lemlist).",
      },
    ],
    relatedGuides: [
      { href: "/blog/guide-cold-emailing-b2b-sans-spam-2026/", label: "Guide complet du cold emailing B2B (sans finir en spam)" },
      { href: "/blog/strategie-lead-generation-pme-paca/", label: "Stratégie de lead generation B2B pour PME en PACA" },
      { href: "/blog/prix-agence-prospection-commerciale-b2b/", label: "Prix d'une agence de prospection commerciale B2B" },
      { href: "/blog/choisir-agence-prospection-commerciale-b2b/", label: "Comment choisir son agence de prospection commerciale B2B" },
      { href: "/blog/externaliser-prospection-commerciale-b2b/", label: "Externaliser sa prospection commerciale B2B : le guide" },
    ],
    relatedServices: [
      { slug: "cold-emailing-b2b", label: "Agence Cold Emailing B2B" },
      { slug: "setup-cold-email", label: "Setup Cold Email" },
      { slug: "scraping-b2b", label: "Scraping B2B" },
      { slug: "automatisation-sales", label: "Automatisation Sales" },
    ],
    faq: [
      {
        question: "Qu'est-ce qu'une agence de prospection commerciale B2B et cold email à Marseille ?",
        answer: "Une agence de prospection commerciale B2B à Marseille conçoit et opère vos campagnes d'acquisition sortante pour décrocher des rendez-vous qualifiés auprès de décideurs en Bouches-du-Rhône, en PACA ou partout en France. Chez Nana Intelligence, cela passe par une infrastructure cold email dédiée, des bases de contacts vérifiées par SMTP et des séquences personnalisées."
      },
      {
        question: "Pourquoi choisir une agence cold email basée à Marseille plutôt qu'un prestataire généraliste ?",
        answer: "Être implantés à Marseille nous donne une connaissance directe du tissu économique local (Euroméditerranée, zones industrielles, ESN, conseil, logistique) tout en gardant un interlocuteur technique proche de vous. En parallèle, notre spécialisation sur l'ingénierie cold email (domaines, SPF/DKIM/DMARC, warm-up) nous permet de déployer vos campagnes aussi bien localement qu'au niveau national."
      },
      {
        question: "Combien coûte une prestation de prospection commerciale B2B à Marseille ?",
        answer: "Le budget dépend du format retenu : un setup d'infrastructure cold email propriétaire (livré clé en main à votre équipe) ou un accompagnement complet mensuel incluant données, copywriting et pilotage des campagnes. Un audit gratuit de 30 minutes permet de dimensionner précisément l'architecture et le budget selon votre marché cible."
      },
      {
        question: "Quelle différence entre votre accompagnement cold emailing et le setup d'infrastructure ?",
        answer: "Avec l'accompagnement Agence Cold Emailing B2B (service Asmoweb), nous gérons toute la chaîne jusqu'aux rendez-vous qualifiés. Avec le Setup Cold Email, nous construisons et configurons l'ensemble de votre infrastructure technique (domaines secondaires, boîtes, DNS, warm-up, outil d'envoi), puis nous vous en remettons la pleine propriété."
      },
      {
        question: "Le cold emailing et le scraping B2B sont-ils conformes au RGPD en France ?",
        answer: "Oui, en respectant les règles de la CNIL pour la prospection B2B : nous utilisons uniquement des données professionnelles publiques, l'offre présentée est en lien direct avec la fonction du destinataire, et chaque message comporte un moyen simple et immédiat d'opposition (désinscription)."
      },
      {
        question: "En combien de temps une campagne de prospection B2B démarre-t-elle à Marseille ?",
        answer: "La mise en place initiale (cadrage de votre client idéal, achat et authentification des domaines secondaires, warm-up progressif des boîtes, extraction et vérification SMTP des prospects, validation des séquences) prend généralement 1 à 2 semaines. Les premiers retours arrivent dès le lancement progressif des envois."
      }
    ]
  },
  "aix-en-provence": {
    slug: "aix-en-provence",
    cityName: "Aix-en-Provence",
    badge: "Agence Acquisition Aix-en-Provence",
    heroTitle: "Agence de Prospection Commerciale B2B à Aix-en-Provence",
    heroSubtitle: "Notre agence de prospection commerciale B2B à Aix-en-Provence aide les entreprises du Pays d'Aix et de la région PACA à générer des rendez-vous qualifiés via le Cold Emailing et le Scraping ciblé.",
    metaTitle: "Prospection B2B Aix-en-Provence : RDV C-Level en 15 jours | Nana",
    metaDescription: "Pays d'Aix : ciblez C-Level et fondateurs en cold emailing haute delivrabilite. Premiers RDV en 15 jours. Audit 30 min offert.",
    detailedContent: [
      "Le bassin aixois regroupe des entreprises à forte valeur ajoutée technologique et tertiaire. Pour ces acteurs, le défi n'est pas le volume mais la qualité : trouver des interlocuteurs de haut niveau (C-Level, fondateurs, directeurs achats). En tant qu'agence de prospection commerciale B2B à Aix-en-Provence, nous nous spécialisons dans l'approche chirurgicale de ces décideurs difficiles à atteindre.",
      "Nous construisons des tunnels de prospection qui imitent le comportement humain tout en bénéficiant de la puissance de l'automatisation. Notre expertise en Cold Emailing haute délivrabilité garantit que vos messages arrivent en boîte de réception principale, et non en spam — un point critique quand on s'adresse à des dirigeants sur-sollicités.",
      "Le tissu économique du Pays d'Aix — du pôle d'activités d'Aix-les-Milles aux entreprises innovantes de la Duranne, en passant par le secteur tertiaire du centre-ville — se prête particulièrement à une prospection B2B ciblée. Nous identifions les entreprises qui correspondent exactement à votre client idéal, puis nous engageons la conversation à votre place.",
      "Notre méthode combine extraction de données (Scraping Google Maps et LinkedIn), enrichissement des emails professionnels vérifiés, et séquences de relances multicanales. Chaque campagne est mesurée : taux d'ouverture, taux de réponse, rendez-vous obtenus — vous gardez une visibilité totale sur votre retour sur investissement.",
      "Situés au cœur de la Provence, nous accompagnons les PME aixoises pour transformer leur CRM en une véritable machine à revenus prévisibles, sans recruter ni former une équipe commerciale en interne. Trois services modulables à Aix : le Cold Emailing B2B pour vos premiers messages, le Scraping B2B pour constituer votre base de prospects, et l'Automatisation Sales pour industrialiser le suivi."
    ],
    relatedServices: [
      { slug: "cold-emailing-b2b", label: "Cold Emailing B2B" },
      { slug: "scraping-b2b", label: "Scraping B2B" },
      { slug: "automatisation-sales", label: "Automatisation Sales" },
    ],
    faq: [
      {
        question: "Qu'est-ce qu'une agence de lead generation B2B à Aix-en-Provence ?",
        answer: "Une agence de lead generation B2B à Aix-en-Provence vous aide à identifier des prospects qualifiés et à générer des rendez-vous commerciaux grâce à des stratégies comme le cold emailing, le scraping B2B et la prospection ciblée, particulièrement sur Aix-en-Provence et le bassin aixois."
      },
      {
        question: "Combien coûte une campagne de cold emailing B2B à Aix-en-Provence ?",
        answer: "Nos campagnes de cold emailing fonctionnent majoritairement à la performance ou via un abonnement fixe très inférieur au coût publicitaire LinkedIn. Un audit gratuit de 30 minutes permet de chiffrer précisément votre besoin."
      },
      {
        question: "Pourquoi choisir une agence implantée à Aix-en-Provence ?",
        answer: "Être implanté dans le bassin aixois nous permet d'avoir une connaissance approfondie du tissu économique local — startups, PME et grandes entreprises du Pays d'Aix — pour affiner votre ciblage commercial."
      },
      {
        question: "Quels outils utilisez-vous pour la prospection à Aix ?",
        answer: "Nous utilisons un stack d'outils d'ingénierie commerciale incluant Lemlist pour l'envoi, Apollo pour la donnée, et nos propres scripts de scraping sur-mesure pour Google Maps et LinkedIn."
      }
    ]
  },
  toulon: {
    slug: "toulon",
    cityName: "Toulon",
    badge: "Agence Acquisition Toulon & Var",
    heroTitle: "Agence Prospection Commerciale B2B à Toulon",
    heroSubtitle: "Agence spécialisée en lead generation B2B. Nous aidons les entreprises de Toulon et du Var à remplir leur agenda de rendez-vous qualifiés grâce au Cold Emailing et au Scraping B2B.",
    metaTitle: "Prospection B2B Toulon : devis sous 24h, RDV en 15 jours | Nana",
    metaDescription: "Toulon & Var : flux de RDV qualifiés en cold emailing + scraping varois. Devis sous 24h. Audit 30 min offert.",
    detailedContent: [
      "Le Var possède un tissu économique unique, porté par l'industrie navale, la défense, le tourisme et un secteur tertiaire en plein essor. À Toulon, notre agence de prospection commerciale B2B aide les chefs d'entreprise à sortir de la prospection « traditionnelle » — chronophage et aléatoire — pour adopter des méthodes data-driven, mesurables et scalables.",
      "Notre infrastructure permet de générer un flux régulier de rendez-vous qualifiés sans que vous ayez à décrocher votre téléphone ni à passer vos soirées sur LinkedIn. Nous nous occupons de toute la chaîne : de l'identification précise de la cible dans le Var et la métropole Toulon-Provence-Méditerranée jusqu'à la rédaction du premier message accrocheur et des relances.",
      "La prospection B2B à Toulon présente une spécificité : un marché de taille intermédiaire où la réputation et la proximité comptent. C'est pourquoi nous privilégions des messages personnalisés et pertinents plutôt que du volume générique — une approche qui protège votre image de marque tout en remplissant votre pipeline commercial.",
      "Nos campagnes s'appuient sur un Cold Emailing à haute délivrabilité, un scraping ciblé des entreprises varoises correspondant à votre client idéal, et un enrichissement des contacts avec des emails professionnels vérifiés. Vous recevez un reporting clair à chaque étape : prospects contactés, taux de réponse, rendez-vous bookés.",
      "L'objectif de notre agence toulonnaise est simple : vous libérer du temps pour que vous puissiez vous concentrer sur votre cœur de métier — la vente et le conseil — pendant que nous alimentons votre pipeline de prospects qualifiés, mois après mois. Nous combinons sur Toulon le Cold Emailing B2B, le Scraping B2B et l'Automatisation Sales pour un pipeline 100 % managé."
    ],
    relatedServices: [
      { slug: "cold-emailing-b2b", label: "Cold Emailing B2B" },
      { slug: "scraping-b2b", label: "Scraping B2B" },
      { slug: "automatisation-sales", label: "Automatisation Sales" },
    ],
    faq: [
      {
        question: "Qu'est-ce qu'une agence de prospection commerciale B2B à Toulon ?",
        answer: "Une agence de prospection commerciale B2B à Toulon vous aide à identifier des prospects qualifiés dans le Var et à générer des rendez-vous commerciaux grâce à des stratégies comme le cold emailing, le scraping B2B et la prospection ciblée sur le tissu économique toulonnais."
      },
      {
        question: "Combien coûte une campagne de lead generation B2B à Toulon ?",
        answer: "Nos campagnes de cold emailing fonctionnent majoritairement à la performance ou via un abonnement fixe très inférieur au coût publicitaire LinkedIn. Un audit gratuit de 30 minutes permet de chiffrer précisément votre besoin selon votre secteur dans le Var."
      },
      {
        question: "Pourquoi choisir Nana Intelligence pour sa prospection B2B à Toulon ?",
        answer: "Spécialisés dans la prospection B2B en région PACA, nous connaissons le tissu économique du Var — industries navales, tech, BTP, services aux entreprises — pour affiner votre ciblage et maximiser votre taux de conversion."
      },
      {
        question: "Peut-on cibler des entreprises hors du Var depuis Toulon ?",
        answer: "Absolument. Notre infrastructure est conçue pour prospecter sur toute la France et l'Europe, quel que soit votre lieu d'implantation."
      }
    ]
  },
  nice: {
    slug: "nice",
    cityName: "Nice",
    badge: "Agence Acquisition Nice & Côte d'Azur",
    heroTitle: "Agence de Prospection Commerciale B2B à Nice",
    heroSubtitle: "Notre agence de prospection commerciale B2B à Nice aide les entreprises des Alpes-Maritimes et de la Côte d'Azur à générer des rendez-vous qualifiés grâce au Cold Emailing, au Scraping LinkedIn et à l'automatisation sales.",
    metaTitle: "Agence Lead Generation Nice : RDV qualifiés en 15 jours | Nana",
    metaDescription: "Prospection commerciale à Nice & Sophia : cold emailing haute délivrabilité, scraping B2B, premiers RDV qualifiés en 15 jours. Audit 30 min offert.",
    detailedContent: [
      "Nice et la Côte d'Azur concentrent un écosystème B2B singulier : la technopole de Sophia Antipolis, le tourisme d'affaires, l'immobilier haut de gamme, les services aux entreprises et un tissu dense de PME innovantes. Dans cet environnement très concurrentiel, notre agence de prospection commerciale B2B à Nice permet aux entreprises azuréennes de capter l'attention des bons décideurs avant leurs concurrents.",
      "La prospection traditionnelle (phoning à froid, salons, bouche-à-oreille) atteint vite ses limits sur un marché aussi étendu que les Alpes-Maritimes. Nous y répondons par une approche outbound automatisée : identification précise de votre client idéal, extraction et enrichissement d'une base de prospects locaux, puis séquences de Cold Emailing personnalisées qui déclenchent des conversations commerciales réelles.",
      "Sophia Antipolis, première technopole d'Europe, regroupe des milliers d'entreprises Tech, SaaS et deep-tech : un terrain idéal pour une prospection ciblée par secteur et par fonction. Nous savons aussi adresser les acteurs du tourisme, de l'événementiel et des services premium qui font la spécificité de l'économie niçoise.",
      "Notre méthode est entièrement mesurable : chaque campagne de lead generation à Nice est suivie en temps réel (taux d'ouverture, taux de réponse, rendez-vous obtenus). Notre infrastructure de Cold Emailing à haute délivrabilité garantit que vos messages atteignent la boîte de réception principale, condition indispensable pour convertir des décideurs sollicités de toutes parts.",
      "Que vous soyez une startup de Sophia, une PME de services à Nice ou un acteur de la Côte d'Azur visant un développement national, nous construisons une machine d'acquisition prévisible. Vous ne récupérez que des leads chauds, et notre modèle largement basé sur la performance aligne nos intérêts sur vos résultats commerciaux. Nos trois expertises déployées à Nice et sur la Côte d'Azur : le Cold Emailing B2B, le Scraping B2B et l'Automatisation Sales."
    ],
    relatedServices: [
      { slug: "cold-emailing-b2b", label: "Cold Emailing B2B" },
      { slug: "scraping-b2b", label: "Scraping B2B" },
      { slug: "automatisation-sales", label: "Automatisation Sales" },
    ],
    faq: [
      {
        question: "Qu'est-ce qu'une agence de prospection commerciale B2B à Nice ?",
        answer: "Une agence de prospection commerciale B2B à Nice vous aide à identifier des prospects qualifiés dans les Alpes-Maritimes et sur la Côte d'Azur, puis à générer des rendez-vous commerciaux grâce au cold emailing, au scraping B2B et à l'automatisation sales ciblée sur le tissu économique azuréen (Sophia Antipolis, services, tourisme d'affaires)."
      },
      {
        question: "Combien coûte une campagne de prospection B2B à Nice ?",
        answer: "Nos campagnes de cold emailing à Nice fonctionnent majoritairement à la performance. Un audit gratuit de 30 minutes permet de chiffrer précisément votre besoin selon votre secteur et votre cible sur la Côte d'Azur."
      },
      {
        question: "Pourquoi externaliser sa prospection commerciale à Nice ?",
        answer: "Externaliser permet d'obtenir un flux de rendez-vous qualifiés sans recruter ni former une équipe commerciale. Vous bénéficiez immédiatement de notre infrastructure, de notre data et de notre expertise en délivrabilité, pour un coût inférieur à celui d'un commercial interne."
      },
      {
        question: "Ciblez-vous Sophia Antipolis et toute la Côte d'Azur ?",
        answer: "Oui. Nous couvrons Nice, Sophia Antipolis, Antibes, Cannes et l'ensemble des Alpes-Maritimes, et notre infrastructure permet aussi de prospecter à l'échelle nationale et européenne depuis la Côte d'Azur."
      }
    ]
  }
};
