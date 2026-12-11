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
    updated: "2026-12-10",
    priority: 1,
    changeFrequency: "weekly",
  },
  about: {
    path: "/a-propos",
    title: "À propos | Cameroun Construction Logistique Consulting S.A.",
    description:
      "Histoire, activités et vision de Cameroun Construction Logistique Consulting S.A., société de construction au Cameroun fondée en 2018.",
    intent: "Identité de l'entreprise : « Cameroun Construction Logistique Consulting », « société CCLC Cameroun », « société de construction au Cameroun ».",
    keywords: ["Cameroun Construction Logistique Consulting", "Société CCLC Cameroun", "Société de construction au Cameroun"],
    schemaType: "AboutPage",
    updated: "2026-12-10",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  project: {
    path: "/notre-projet",
    title: "Projet de 100 000 logements au Cameroun | CCLC S.A.",
    description:
      "Le programme de construction de 100 000 logements sociaux porté par CCLC S.A. : origine, ambition, déploiement à Yaoundé et développement urbain.",
    intent: "Programme : « construction de 100 000 logements au Cameroun », « projet présidentiel logements sociaux », « projet immobilier Yaoundé ».",
    keywords: [
      "Construction de 100 000 logements au Cameroun",
      "Projet présidentiel logements sociaux Cameroun",
      "Projet immobilier Yaoundé",
      "Logements sociaux à Yaoundé",
    ],
    schemaType: "WebPage",
    updated: "2026-12-10",
    priority: 0.9,
    changeFrequency: "monthly",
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
    updated: "2026-12-10",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  financing: {
    path: "/financement",
    title: "Financement du projet immobilier de CCLC S.A. | Cameroun",
    description:
      "Le modèle de financement présenté par CCLC S.A. : partenariat annoncé avec Vitala Group, crédit immobilier envisagé, location-vente et accès à la propriété.",
    intent: "Financement : « crédit immobilier Cameroun », « financement logement Cameroun », « Vitala Group Cameroun ».",
    keywords: ["Crédit immobilier Cameroun", "Financement logement Cameroun", "Vitala Group"],
    schemaType: "WebPage",
    updated: "2026-12-10",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  governance: {
    path: "/gouvernance",
    title: "Direction et gouvernance de CCLC S.A. | Équipe dirigeante",
    description:
      "Le promoteur, les dirigeants et les experts qui portent le projet de construction de 100 000 logements au Cameroun, autour du PDG de CCLC S.A.",
    intent: "Dirigeants : « promoteur CCLC Cameroun », « PDG CCLC », noms des responsables.",
    keywords: ["Promoteur CCLC Cameroun", "PDG CCLC S.A.", "TSIOURI NDTOUNGOU Thierry Landry"],
    schemaType: "AboutPage",
    updated: "2026-12-10",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  news: {
    path: "/actualites",
    title: "Actualités et articles | CCLC S.A. — logement au Cameroun",
    description:
      "Actualités officielles de CCLC S.A. et articles sur le logement social, l’immobilier et l’accession à la propriété au Cameroun.",
    intent: "Actualités de marque + articles informatifs (longue traîne).",
    keywords: ["Actualités CCLC", "Logement social Cameroun", "Immobilier au Cameroun"],
    schemaType: "CollectionPage",
    updated: "2026-12-10",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  contact: {
    path: "/contact",
    title: "Contacter CCLC S.A. | Cameroun Construction Logistique Consulting",
    description:
      "Contactez CCLC S.A. pour obtenir des informations sur le projet de 100 000 logements sociaux au Cameroun : formulaire et WhatsApp officiel.",
    intent: "Navigationnelle : « contact CCLC », « CCLC téléphone », « CCLC WhatsApp ».",
    keywords: ["Contact CCLC Cameroun", "CCLC S.A. WhatsApp"],
    schemaType: "ContactPage",
    updated: "2026-12-10",
    priority: 0.7,
    changeFrequency: "yearly",
  },
  sitemap: {
    path: "/plan-du-site",
    title: "Plan du site | CCLC S.A.",
    description: "Plan du site de CCLC S.A. : accès à toutes les pages consacrées au programme de 100 000 logements au Cameroun.",
    intent: "Navigation.",
    keywords: [],
    schemaType: "WebPage",
    updated: "2026-12-10",
    priority: 0.3,
    changeFrequency: "yearly",
  },
  legal: {
    path: "/mentions-legales",
    title: "Mentions légales | CCLC S.A.",
    description: "Mentions légales du site officiel de Cameroun Construction Logistique Consulting S.A. (CCLC S.A.).",
    intent: "Légal.",
    keywords: [],
    schemaType: "WebPage",
    updated: "2026-12-10",
    priority: 0.2,
    changeFrequency: "yearly",
  },
  privacy: {
    path: "/politique-de-confidentialite",
    title: "Politique de confidentialité | CCLC S.A.",
    description: "Protection des données personnelles et gestion des cookies sur le site officiel de CCLC S.A.",
    intent: "Légal.",
    keywords: [],
    schemaType: "WebPage",
    updated: "2026-12-10",
    priority: 0.2,
    changeFrequency: "yearly",
  },
} satisfies Record<string, PageSeo>;

export type PageKey = keyof typeof pageSeo;
