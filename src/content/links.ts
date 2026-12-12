import type { Locale, Localized } from "@/i18n/config";

/**
 * MAILLAGE INTERNE
 * Bibliothèque de liens contextuels. Les ancres sont descriptives (jamais « cliquez ici »)
 * et reprennent les expressions ciblées par la page de destination.
 * `href` est le chemin de route (version française) : il est localisé à l'affichage.
 */
export type InternalLink = { href: string; label: string; text: string };

export type LinkKey =
  | "project"
  | "land"
  | "housing"
  | "faq"
  | "financing"
  | "governance"
  | "promoter"
  | "about"
  | "news"
  | "contact"
  | "home"
  | "vision"
  | "architecture"
  | "realisations"
  | "partners"
  | "legalDocs";

const hrefs: Record<LinkKey, string> = {
  project: "/notre-projet",
  land: "/notre-projet#terrains",
  housing: "/nos-logements",
  faq: "/nos-logements#questions-frequentes",
  financing: "/financement",
  governance: "/gouvernance",
  promoter: "/gouvernance#tsiouri-ndtoungou",
  about: "/a-propos",
  news: "/actualites",
  contact: "/contact",
  home: "/",
  vision: "/vision-et-objectifs",
  architecture: "/architecture",
  realisations: "/realisations",
  partners: "/partenaires",
  legalDocs: "/documents-legaux",
};

const texts: Localized<Record<LinkKey, { label: string; text: string }>> = {
  fr: {
    project: { label: "Le projet de 100 000 logements au Cameroun", text: "Origine, ambition et déploiement du programme, notamment à Yaoundé." },
    land: { label: "Terrains et développement urbain à Yaoundé", text: "Emprise foncière évoquée et approche d’aménagement des sites." },
    housing: { label: "Les catégories de logements", text: "Du logement social et économique au haut standing, livrés clés en main." },
    faq: { label: "Acheter un logement : questions fréquentes", text: "Fonctionnaires, salariés, diaspora : comment accéder à la propriété." },
    financing: {
      label: "Financement et crédit immobilier",
      text: "Partenariat annoncé avec Vitala Group, crédit immobilier et location-vente envisagés.",
    },
    governance: { label: "La gouvernance de CCLC S.A.", text: "Le promoteur, la direction générale et les experts du projet." },
    promoter: {
      label: "Le promoteur de CCLC S.A.",
      text: "M. TSIOURI NDTOUNGOU Thierry Landry, PDG et Coordonnateur Général du projet.",
    },
    about: { label: "L’histoire de CCLC S.A.", text: "De la structure entrepreneuriale de 2018 à la Société Anonyme." },
    news: { label: "Actualités et articles", text: "Les communications officielles et les articles sur le logement au Cameroun." },
    contact: { label: "Contacter CCLC S.A.", text: "Formulaire de contact et WhatsApp officiel." },
    home: { label: "Accueil — Un Camerounais, un logement", text: "Le programme en quelques repères : chiffres clés, vision et responsables." },
    vision: { label: "Notre vision et nos objectifs", text: "Le film de présentation et le plan de masse du projet Ossoungou Lagoon." },
    architecture: { label: "Architecture et conception technique", text: "Le référentiel architectural : typologies de villas et équipements." },
    realisations: { label: "Nos réalisations", text: "Maisons construites, design d’intérieur et aménagements extérieurs." },
    partners: { label: "Nos partenaires institutionnels et stratégiques", text: "Partenaires institutionnels, industriels et financiers de CCLC S.A." },
    legalDocs: { label: "Documents légaux et institutionnels", text: "RCCM, NIU et attestations fiscales, téléchargeables en PDF." },
  },
  en: {
    project: { label: "The 100,000-home project in Cameroon", text: "Origins, ambition and deployment of the programme, notably in Yaoundé." },
    land: { label: "Land and urban development in Yaoundé", text: "Land area mentioned and site development approach." },
    housing: { label: "Housing categories", text: "From social and affordable housing to high-end homes, delivered turnkey." },
    faq: { label: "Buying a home: frequently asked questions", text: "Civil servants, employees, diaspora: how to become a homeowner." },
    financing: {
      label: "Financing and mortgages",
      text: "Announced partnership with Vitala Group; mortgages and rent-to-own under consideration.",
    },
    governance: { label: "Governance of CCLC S.A.", text: "The promoter, general management and the project’s experts." },
    promoter: {
      label: "The promoter of CCLC S.A.",
      text: "Mr TSIOURI NDTOUNGOU Thierry Landry, Chairman and CEO, General Coordinator of the project.",
    },
    about: { label: "The story of CCLC S.A.", text: "From a small business founded in 2018 to a public limited company." },
    news: { label: "News and articles", text: "Official announcements and articles about housing in Cameroon." },
    contact: { label: "Contact CCLC S.A.", text: "Contact form and official WhatsApp." },
    home: { label: "Home — One Cameroonian, one home", text: "The programme at a glance: key figures, vision and leadership." },
    vision: { label: "Our vision and objectives", text: "The presentation film and master plan of the Ossoungou Lagoon project." },
    architecture: { label: "Architecture and technical design", text: "The architectural reference: villa types and facilities." },
    realisations: { label: "Our work", text: "Houses built, interior design and landscaping." },
    partners: { label: "Our institutional and strategic partners", text: "Institutional, industrial and financial partners of CCLC S.A." },
    legalDocs: { label: "Legal and institutional documents", text: "RCCM, NIU and tax certificates, downloadable as PDF." },
  },
};

/** Liens internes localisés (le href reste un chemin de route, localisé par RelatedLinks). */
export function getLinks(locale: Locale): Record<LinkKey, InternalLink> {
  const t = texts[locale];
  return Object.fromEntries(
    (Object.keys(hrefs) as LinkKey[]).map((k) => [k, { href: hrefs[k], ...t[k] }]),
  ) as Record<LinkKey, InternalLink>;
}
