/**
 * Configuration centrale du site.
 * Toute coordonnée affichée publiquement DOIT être validée par CCLC S.A.
 * Les champs `null` correspondent à des informations non encore communiquées :
 * le site affiche alors un libellé « communiqué prochainement » au lieu d'inventer une valeur.
 */
import type { Locale, Localized } from "@/i18n/config";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const site = {
  name: "CCLC S.A.",
  shortName: "CCLC",
  legalName: "Cameroun Construction Logistique Consulting S.A.",
  slogan: { fr: "Un Camerounais, un logement", en: "One Cameroonian, one home" } as Localized<string>,
  programme: {
    fr: "Projet présidentiel de construction de 100 000 logements sociaux au Cameroun",
    en: "Presidential project to build 100,000 social housing units in Cameroon",
  } as Localized<string>,
  description: {
    fr: "CCLC S.A. (Cameroun Construction Logistique Consulting) porte le projet présidentiel de construction de 100 000 logements sociaux au Cameroun : sécurisation foncière, viabilisation et logements livrés clés en main.",
    en: "CCLC S.A. (Cameroun Construction Logistique Consulting) leads the presidential project to build 100,000 social housing units in Cameroon: secure land, serviced plots and turnkey homes.",
  } as Localized<string>,
  foundingYear: 2018,
  url: siteUrl,
  /**
   * Le site n'est indexable que si le domaine officiel est configuré et que
   * NEXT_PUBLIC_ALLOW_INDEXING ne vaut pas "false". Les déploiements de test
   * (préproduction, aperçus) restent ainsi hors de Google : pas de contenu dupliqué.
   */
  indexable: Boolean(process.env.NEXT_PUBLIC_SITE_URL) && process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false",
  locale: "fr_CM",

  /** Codes de vérification (Google Search Console, Bing Webmaster Tools). */
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || null,
    bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || null,
  },
  /** Identifiant Google Analytics 4 (G-XXXXXXX). Vide = aucune mesure d'audience chargée. */
  gaId: process.env.NEXT_PUBLIC_GA_ID || null,

  contact: {
    whatsapp: {
      display: "+237 696 36 64 02",
      international: "237696366402",
      message: {
        fr: "Bonjour CCLC S.A., je souhaite obtenir davantage d’informations concernant le projet présidentiel de construction de 100 000 logements sociaux au Cameroun.",
        en: "Hello CCLC S.A., I would like more information about the presidential project to build 100,000 social housing units in Cameroon.",
      } as Localized<string>,
    },
    /** Adresse indiquée dans la présentation générale de CCLC S.A. */
    email: "executiveoffice@cclcsa.com" as string | null,
    /** Non communiqués à ce jour — ne pas inventer. */
    landline: null as string | null,
    address: null as string | null,
    openingHours: null as string | null,
  },

  /** Renseigner uniquement les comptes officiels confirmés, ex. { label: "LinkedIn", href: "https://..." } */
  socials: [] as { label: string; href: string }[],

  /** Informations légales (RCCM et NIU : présentation générale de CCLC S.A.). Le reste est à compléter. */
  legal: {
    rccm: "RC/YAO/2025/B/792" as string | null,
    /** Date d’immatriculation au RCCM (AAAA-MM-JJ). */
    rccmDate: "2025-04-02" as string | null,
    niu: "M032517683599U" as string | null,
    capital: "10 000 000 FCFA" as string | null,
    headOffice: "Yaoundé — B.P. 32013" as string | null,
    publicationDirector: null as string | null,
    host: null as string | null,
  },
} as const;

export type NavLink = { label: string; href: string; text?: string };
/** Entrée de menu ; `children` : sous-menu (le `href` du parent est alors celui de sa première page). */
export type NavItem = NavLink & { children?: NavLink[] };

/** Navigation principale. `href` = chemin de route (version française), localisé à l'affichage. */
export const navigation: Localized<NavItem[]> = {
  fr: [
    { label: "Accueil", href: "/" },
    {
      label: "L’entreprise",
      href: "/a-propos",
      children: [
        { label: "À propos", href: "/a-propos", text: "Histoire, activités et engagements" },
        { label: "Gouvernance", href: "/gouvernance", text: "Le promoteur et l’équipe dirigeante" },
        { label: "Nos réalisations", href: "/realisations", text: "Maisons, intérieurs et aménagements" },
        { label: "Nos partenaires", href: "/partenaires", text: "Institutionnels, industriels et financiers" },
        { label: "Documents légaux", href: "/documents-legaux", text: "RCCM, NIU et attestations officielles" },
      ],
    },
    {
      label: "Le projet",
      href: "/notre-projet",
      children: [
        { label: "Notre projet", href: "/notre-projet", text: "100 000 logements sociaux au Cameroun" },
        { label: "Vision et objectifs", href: "/vision-et-objectifs", text: "Film de présentation et plan de masse" },
        { label: "Architecture", href: "/architecture", text: "Plans et conception technique" },
        { label: "Nos logements", href: "/nos-logements", text: "Catégories de logements" },
      ],
    },
    { label: "Financement", href: "/financement" },
    { label: "Actualités", href: "/actualites" },
    { label: "Contact", href: "/contact" },
  ],
  en: [
    { label: "Home", href: "/" },
    {
      label: "Company",
      href: "/a-propos",
      children: [
        { label: "About", href: "/a-propos", text: "History, activities and commitments" },
        { label: "Governance", href: "/gouvernance", text: "The promoter and leadership team" },
        { label: "Our work", href: "/realisations", text: "Houses, interiors and landscaping" },
        { label: "Our partners", href: "/partenaires", text: "Institutional, industrial and financial" },
        { label: "Legal documents", href: "/documents-legaux", text: "RCCM, NIU and official certificates" },
      ],
    },
    {
      label: "Project",
      href: "/notre-projet",
      children: [
        { label: "Our project", href: "/notre-projet", text: "100,000 social homes in Cameroon" },
        { label: "Vision and objectives", href: "/vision-et-objectifs", text: "Presentation film and master plan" },
        { label: "Architecture", href: "/architecture", text: "Plans and technical design" },
        { label: "Our homes", href: "/nos-logements", text: "Housing categories" },
      ],
    },
    { label: "Financing", href: "/financement" },
    { label: "News", href: "/actualites" },
    { label: "Contact", href: "/contact" },
  ],
};

/** Toutes les pages du menu, à plat (pied de page, plan du site). */
export function flatNavigation(locale: Locale): NavLink[] {
  return navigation[locale].flatMap((i) => (i.children ? i.children : [i]));
}

export function whatsappUrl(locale: Locale, message: string = site.contact.whatsapp.message[locale]) {
  return `https://wa.me/${site.contact.whatsapp.international}?text=${encodeURIComponent(message)}`;
}
