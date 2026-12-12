/**
 * PLAN DE RÉFÉRENCEMENT PAR PAGE
 * ---------------------------------------------------------------------------
 * Chaque page cible UNE intention de recherche principale. Les titres font
 * moins de 65 caractères et les descriptions moins de 160 caractères pour
 * s'afficher sans troncature dans Google.
 *
 * `updated` alimente la date <lastmod> du sitemap : la mettre à jour
 * uniquement lorsque le contenu de la page change réellement.
 */
export type SchemaPageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

export type PageSeo = {
  path: string;
  title: string;
  description: string;
  /** Intention de recherche ciblée (documentation interne). */
  intent: string;
  keywords: string[];
  schemaType: SchemaPageType;
  updated: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  noIndex?: boolean;
  /** Version anglaise (/en…) : titre, description et mots-clés. */
  en: { title: string; description: string; keywords: string[] };
};

export const pageSeo = {
  home: {
    path: "/",
    title: "CCLC SA – Cameroun Construction Logistique Consulting S.A.",
    description:
      "CCLC SA, c’est Cameroun Construction Logistique Consulting S.A., l’entreprise qui porte le projet présidentiel de 100 000 logements sociaux au Cameroun.",
    intent: "Marque + programme : « CCLC SA », « CCLC S.A. », « CCLC Cameroun », « Un Camerounais un logement », « projet 100 000 logements Cameroun ».",
    keywords: ["CCLC SA", "CCLC S.A.", "CCLC Cameroun", "Cameroun Construction Logistique Consulting", "Un Camerounais un logement", "Projet 100 000 logements Cameroun"],
    schemaType: "WebPage",
    updated: "2026-12-12",
    priority: 1,
    changeFrequency: "weekly",
    en: {
      title: "CCLC SA – Cameroun Construction Logistique Consulting S.A.",
      description:
        "CCLC SA is Cameroun Construction Logistique Consulting S.A., the company leading the presidential project to build 100,000 social homes in Cameroon.",
      keywords: ["CCLC SA", "CCLC Cameroon", "Cameroun Construction Logistique Consulting", "Social housing Cameroon", "100,000 homes Cameroon"],
    },
  },
  about: {
    path: "/a-propos",
    title: "À propos | Cameroun Construction Logistique Consulting S.A.",
    description:
      "Histoire, activités et vision de Cameroun Construction Logistique Consulting S.A., société de construction au Cameroun fondée en 2018.",
    intent: "Identité de l'entreprise : « Cameroun Construction Logistique Consulting », « société CCLC Cameroun », « société de construction au Cameroun ».",
    keywords: ["Cameroun Construction Logistique Consulting", "Société CCLC Cameroun", "Société de construction au Cameroun"],
    schemaType: "AboutPage",
    updated: "2026-12-12",
    priority: 0.8,
    changeFrequency: "monthly",
    en: {
      title: "About | Cameroun Construction Logistique Consulting S.A.",
      description:
        "History, activities and vision of Cameroun Construction Logistique Consulting S.A., a construction company in Cameroon founded in 2018.",
      keywords: ["Cameroun Construction Logistique Consulting", "CCLC company Cameroon", "Construction company in Cameroon"],
    },
  },
  project: {
    path: "/notre-projet",
    title: "Projet de 100 000 logements au Cameroun | CCLC S.A.",
    description:
      "Le programme de 100 000 logements sociaux porté par CCLC S.A. : contexte national, ambition, déploiement à Yaoundé et développement urbain.",
    intent: "Programme : « construction de 100 000 logements au Cameroun », « projet présidentiel logements sociaux », « projet immobilier Yaoundé ».",
    keywords: [
      "Construction de 100 000 logements au Cameroun",
      "Projet présidentiel logements sociaux Cameroun",
      "Projet immobilier Yaoundé",
      "Logements sociaux à Yaoundé",
    ],
    schemaType: "WebPage",
    updated: "2026-12-12",
    priority: 0.9,
    changeFrequency: "monthly",
    en: {
      title: "100,000-Home Project in Cameroon | CCLC S.A.",
      description:
        "The programme to build 100,000 social homes led by CCLC S.A.: national context, ambition, deployment in Yaoundé and urban development.",
      keywords: ["100,000 homes Cameroon", "Presidential social housing project Cameroon", "Housing shortage Cameroon", "Real estate project Yaoundé"],
    },
  },
  housing: {
    path: "/nos-logements",
    title: "Logements sociaux et maisons clés en main au Cameroun | CCLC",
    description:
      "Logements sociaux, moyen standing et haut standing du programme CCLC : accéder à la propriété au Cameroun, pour les fonctionnaires, salariés et la diaspora.",
    intent: "Acquéreurs : « acheter une maison au Cameroun », « maison clé en main », « logement fonctionnaire », « logement diaspora camerounaise ».",
    keywords: [
      "Acheter une maison au Cameroun",
      "Maison clé en main au Cameroun",
      "Logement pour fonctionnaire au Cameroun",
      "Logement pour diaspora camerounaise",
    ],
    schemaType: "CollectionPage",
    updated: "2026-12-12",
    priority: 0.9,
    changeFrequency: "monthly",
    en: {
      title: "Social Housing and Turnkey Homes in Cameroon | CCLC",
      description:
        "Social, mid-range and high-end homes in the CCLC programme: becoming a homeowner in Cameroon for civil servants, employees and the diaspora.",
      keywords: ["Buy a house in Cameroon", "Turnkey home Cameroon", "Housing for civil servants Cameroon", "Housing for the Cameroonian diaspora"],
    },
  },
  financing: {
    path: "/financement",
    title: "Financement du projet immobilier de CCLC S.A. | Cameroun",
    description:
      "Le modèle de financement présenté par CCLC S.A. : partenariat annoncé avec Vitala Group, crédit immobilier envisagé, location-vente et accès à la propriété.",
    intent: "Financement : « crédit immobilier Cameroun », « financement logement Cameroun », « Vitala Group Cameroun ».",
    keywords: ["Crédit immobilier Cameroun", "Financement logement Cameroun", "Vitala Group"],
    schemaType: "WebPage",
    updated: "2026-12-12",
    priority: 0.8,
    changeFrequency: "monthly",
    en: {
      title: "Financing the CCLC S.A. Real Estate Programme | Cameroon",
      description:
        "The financing model presented by CCLC S.A.: announced partnership with Vitala Group, partners in discussion, mortgages and rent-to-own schemes.",
      keywords: ["Mortgage Cameroon", "Housing finance Cameroon", "Vitala Group"],
    },
  },
  governance: {
    path: "/gouvernance",
    title: "Direction et gouvernance de CCLC S.A. | Équipe dirigeante",
    description:
      "Le promoteur, les dirigeants et les experts qui portent le projet de construction de 100 000 logements au Cameroun, autour du PDG de CCLC S.A.",
    intent: "Dirigeants : « promoteur CCLC Cameroun », « PDG CCLC », noms des responsables.",
    keywords: ["Promoteur CCLC Cameroun", "PDG CCLC S.A.", "TSIOURI NDTOUNGOU Thierry Landry"],
    schemaType: "AboutPage",
    updated: "2026-12-12",
    priority: 0.8,
    changeFrequency: "monthly",
    en: {
      title: "Leadership and Governance of CCLC S.A. | Management Team",
      description:
        "The promoter, executives and experts leading the project to build 100,000 homes in Cameroon, around the Chairman and CEO of CCLC S.A.",
      keywords: ["CCLC promoter Cameroon", "CCLC S.A. CEO", "TSIOURI NDTOUNGOU Thierry Landry"],
    },
  },
  news: {
    path: "/actualites",
    title: "Actualités et articles | CCLC S.A. — logement au Cameroun",
    description:
      "Actualités officielles de CCLC S.A. et articles sur le logement social, l’immobilier et l’accession à la propriété au Cameroun.",
    intent: "Actualités de marque + articles informatifs (longue traîne).",
    keywords: ["Actualités CCLC", "Logement social Cameroun", "Immobilier au Cameroun"],
    schemaType: "CollectionPage",
    updated: "2026-12-12",
    priority: 0.7,
    changeFrequency: "weekly",
    en: {
      title: "News and Articles | CCLC S.A. — Housing in Cameroon",
      description:
        "Official news from CCLC S.A. and articles about social housing, real estate and home ownership in Cameroon.",
      keywords: ["CCLC news", "Social housing Cameroon", "Real estate in Cameroon"],
    },
  },
  contact: {
    path: "/contact",
    title: "Contacter CCLC S.A. | Cameroun Construction Logistique Consulting",
    description:
      "Contactez CCLC S.A. pour tout renseignement sur le projet de 100 000 logements sociaux au Cameroun : formulaire, e-mail et WhatsApp officiel.",
    intent: "Navigationnelle : « contact CCLC », « CCLC téléphone », « CCLC WhatsApp ».",
    keywords: ["Contact CCLC Cameroun", "CCLC S.A. WhatsApp"],
    schemaType: "ContactPage",
    updated: "2026-12-12",
    priority: 0.7,
    changeFrequency: "yearly",
    en: {
      title: "Contact CCLC S.A. | Cameroun Construction Logistique Consulting",
      description:
        "Contact CCLC S.A. for information about the project to build 100,000 social homes in Cameroon: contact form, e-mail and official WhatsApp.",
      keywords: ["Contact CCLC Cameroon", "CCLC S.A. WhatsApp"],
    },
  },
  vision: {
    path: "/vision-et-objectifs",
    title: "Vision et objectifs | Ossoungou Lagoon – CCLC S.A.",
    description:
      "La vision de CCLC S.A. en images : film de présentation et plan de masse du projet Ossoungou Lagoon Residences & Resort au Cameroun.",
    intent: "Vision et projet : « vision CCLC », « Ossoungou Lagoon », « projet immobilier Cameroun vidéo ».",
    keywords: ["Vision CCLC S.A.", "Ossoungou Lagoon Residences & Resort", "Projet immobilier Cameroun", "Plan de masse"],
    schemaType: "WebPage",
    updated: "2026-12-12",
    priority: 0.8,
    changeFrequency: "monthly",
    en: {
      title: "Vision and Objectives | Ossoungou Lagoon – CCLC S.A.",
      description:
        "CCLC S.A.’s vision in pictures: presentation film and master plan of the Ossoungou Lagoon Residences & Resort project in Cameroon.",
      keywords: ["CCLC vision", "Ossoungou Lagoon Residences & Resort", "Real estate project Cameroon"],
    },
  },
  architecture: {
    path: "/architecture",
    title: "Architecture et plans | CCLC S.A. – Cameroun",
    description:
      "Référentiel architectural de CCLC S.A. : 4 typologies de villas (260 unités), lagon central de 8,3 ha, club-house et équipements, en grand format.",
    intent: "Plans : « plans villas Cameroun », « architecture CCLC », « typologies de logements ».",
    keywords: ["Plans architecturaux Cameroun", "Architecture CCLC", "Villas avec piscine Cameroun", "Conception technique BIM"],
    schemaType: "WebPage",
    updated: "2026-12-12",
    priority: 0.7,
    changeFrequency: "monthly",
    en: {
      title: "Architecture and Plans | CCLC S.A. – Cameroon",
      description:
        "CCLC S.A. architectural reference: 4 villa types (260 units), 8.3 ha central lagoon, club house and facilities. Plans viewable in full size.",
      keywords: ["Architectural plans Cameroon", "CCLC architecture", "Villas with pool Cameroon"],
    },
  },
  realisations: {
    path: "/realisations",
    title: "Nos réalisations | CCLC S.A. – Construction au Cameroun",
    description:
      "Maisons construites, design d’intérieur et aménagements extérieurs : galerie des réalisations présentées par Cameroun Construction Logistique Consulting S.A.",
    intent: "Preuves de savoir-faire : « réalisations CCLC », « maisons construites Cameroun », « entreprise construction Yaoundé ».",
    keywords: ["Réalisations CCLC", "Maisons construites Cameroun", "Design d’intérieur Cameroun", "Entreprise de construction Cameroun"],
    schemaType: "CollectionPage",
    updated: "2026-12-12",
    priority: 0.8,
    changeFrequency: "monthly",
    en: {
      title: "Our Work | CCLC S.A. – Construction in Cameroon",
      description:
        "Houses built, interior design and landscaping: gallery of work presented by Cameroun Construction Logistique Consulting S.A.",
      keywords: ["CCLC projects", "Houses built Cameroon", "Construction company Cameroon"],
    },
  },
  partners: {
    path: "/partenaires",
    title: "Nos partenaires institutionnels et stratégiques | CCLC S.A.",
    description:
      "Partenaires institutionnels, industriels et financiers de CCLC S.A. : MINTP, SIC, Dangote, Afriland First Bank, BGFI Group, Citibank, The Vitala Group…",
    intent: "Partenaires : « partenaires CCLC », « CCLC Vitala », « partenaires financiers logement Cameroun ».",
    keywords: ["Partenaires CCLC S.A.", "CCLC Vitala Group", "Partenaires financiers Cameroun", "Partenaires institutionnels"],
    schemaType: "CollectionPage",
    updated: "2026-12-12",
    priority: 0.7,
    changeFrequency: "monthly",
    en: {
      title: "Institutional and Strategic Partners | CCLC S.A.",
      description:
        "Institutional, industrial and financial partners of CCLC S.A.: MINTP, SIC, Dangote, Afriland First Bank, BGFI Group, Citibank, The Vitala Group…",
      keywords: ["CCLC partners", "CCLC Vitala Group", "Financial partners Cameroon"],
    },
  },
  legalDocs: {
    path: "/documents-legaux",
    title: "Documents légaux et institutionnels | CCLC S.A.",
    description:
      "RCCM RC/YAO/2025/B/792, NIU M032517683599U, attestations fiscales : les justificatifs légaux de CCLC S.A., consultables et téléchargeables en PDF.",
    intent: "Vérification : « CCLC RCCM », « CCLC NIU », « CCLC légal », « CCLC SA arnaque ? » (preuves officielles).",
    keywords: ["CCLC RCCM", "CCLC NIU", "Documents légaux CCLC S.A.", "Attestation de conformité fiscale"],
    schemaType: "CollectionPage",
    updated: "2026-12-12",
    priority: 0.7,
    changeFrequency: "yearly",
    en: {
      title: "Legal and Institutional Documents | CCLC S.A.",
      description:
        "RCCM RC/YAO/2025/B/792, NIU M032517683599U, tax certificates: the legal documents of CCLC S.A., viewable and downloadable as PDF.",
      keywords: ["CCLC RCCM", "CCLC NIU", "CCLC S.A. legal documents"],
    },
  },
  sitemap: {
    path: "/plan-du-site",
    title: "Plan du site | CCLC S.A.",
    description: "Plan du site de CCLC S.A. : accès à toutes les pages consacrées au programme de 100 000 logements au Cameroun.",
    intent: "Navigation.",
    keywords: [],
    schemaType: "WebPage",
    updated: "2026-12-12",
    priority: 0.3,
    changeFrequency: "yearly",
    en: {
      title: "Sitemap | CCLC S.A.",
      description:
        "Sitemap of CCLC S.A.: access every page about the 100,000-home programme in Cameroon.",
      keywords: [],
    },
  },
  legal: {
    path: "/mentions-legales",
    title: "Mentions légales | CCLC S.A.",
    description: "Mentions légales du site officiel de Cameroun Construction Logistique Consulting S.A. (CCLC S.A.).",
    intent: "Légal.",
    keywords: [],
    schemaType: "WebPage",
    updated: "2026-12-12",
    priority: 0.2,
    changeFrequency: "yearly",
    en: {
      title: "Legal Notice | CCLC S.A.",
      description:
        "Legal notice of the official website of Cameroun Construction Logistique Consulting S.A. (CCLC S.A.).",
      keywords: [],
    },
  },
  privacy: {
    path: "/politique-de-confidentialite",
    title: "Politique de confidentialité | CCLC S.A.",
    description: "Protection des données personnelles et gestion des cookies sur le site officiel de CCLC S.A.",
    intent: "Légal.",
    keywords: [],
    schemaType: "WebPage",
    updated: "2026-12-12",
    priority: 0.2,
    changeFrequency: "yearly",
    en: {
      title: "Privacy Policy | CCLC S.A.",
      description:
        "Personal data protection and cookie management on the official website of CCLC S.A.",
      keywords: [],
    },
  },
} satisfies Record<string, PageSeo>;

export type PageKey = keyof typeof pageSeo;
