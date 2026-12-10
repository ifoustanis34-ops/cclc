/**
 * Configuration centrale du site.
 * Toute coordonnée affichée publiquement DOIT être validée par CCLC S.A.
 * Les champs `null` correspondent à des informations non encore communiquées :
 * le site affiche alors un libellé « communiqué prochainement » au lieu d'inventer une valeur.
 */
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const site = {
  name: "CCLC S.A.",
  shortName: "CCLC",
  legalName: "Cameroun Construction Logistique Consulting S.A.",
  slogan: "Un Camerounais, un logement",
  programme: "Projet présidentiel de construction de 100 000 logements sociaux au Cameroun",
  description:
    "CCLC S.A. (Cameroun Construction Logistique Consulting) porte le projet présidentiel de construction de 100 000 logements sociaux au Cameroun : sécurisation foncière, viabilisation et logements livrés clés en main.",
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
      message:
        "Bonjour CCLC S.A., je souhaite obtenir davantage d’informations concernant le projet présidentiel de construction de 100 000 logements sociaux au Cameroun.",
    },
    /** Non communiqués à ce jour — ne pas inventer. */
    email: null as string | null,
    landline: null as string | null,
    address: null as string | null,
    openingHours: null as string | null,
  },

  /** Renseigner uniquement les comptes officiels confirmés, ex. { label: "LinkedIn", href: "https://..." } */
  socials: [] as { label: string; href: string }[],

  /** Informations légales à compléter (RCCM, NIU, capital, siège). */
  legal: {
    rccm: null as string | null,
    niu: null as string | null,
    capital: null as string | null,
    headOffice: null as string | null,
    publicationDirector: null as string | null,
    host: null as string | null,
  },
} as const;

export const navigation = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Notre projet", href: "/notre-projet" },
  { label: "Nos logements", href: "/nos-logements" },
  { label: "Financement", href: "/financement" },
  { label: "Gouvernance", href: "/gouvernance" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/contact" },
] as const;

export function whatsappUrl(message: string = site.contact.whatsapp.message) {
  return `https://wa.me/${site.contact.whatsapp.international}?text=${encodeURIComponent(message)}`;
}
