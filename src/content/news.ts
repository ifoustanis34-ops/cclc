import type { Locale, Localized } from "@/i18n/config";
import type { MediaImage } from "./media";

/**
 * ACTUALITÉS ET ARTICLES (blog SEO)
 * ---------------------------------------------------------------------------
 * RÈGLE : aucune actualité fictive. N'ajouter que des contenus validés par CCLC S.A.
 * Les articles « informatifs » (logement, financement…) doivent être originaux,
 * sourcés et ne jamais présenter un projet comme une réalisation.
 *
 * Guide de rédaction et modèles : docs/seo/MODELES-ARTICLES.md
 *
 * Exemple d'article (à copier dans le tableau `news`) :
 *
 * {
 *   locale: "fr",                                        // langue de l'article : "fr" ou "en"
 *   slug: "acceder-a-la-propriete-au-cameroun",            // URL : /actualites/<slug> — minuscules, tirets, sans accents
 *   category: "accession-propriete",                       // clé de `newsCategories`
 *   title: "Accéder à la propriété au Cameroun : les étapes clés",   // H1 (≈ 50–70 caractères)
 *   seoTitle: "Accéder à la propriété au Cameroun : étapes et conseils", // <title> (facultatif, ≤ 60 caractères)
 *   description: "Résumé de 140 à 160 caractères pour Google.",         // meta description + chapeau
 *   date: "2027-01-15", updated: "2027-01-20",           // AAAA-MM-JJ
 *   author: { name: "Rédaction CCLC S.A.", role: "Service communication" },
 *   image: { src: "/images/actualites/fichier.jpg", alt: "Description fidèle de la photo" }, // ou null
 *   intro: "Introduction de 2 à 3 phrases qui répond directement à la question.",
 *   body: [
 *     { type: "h2", text: "Première partie" },
 *     { type: "p", text: "Paragraphe…" },
 *     { type: "h3", text: "Sous-partie" },
 *     { type: "ul", items: ["Point 1", "Point 2"] },
 *   ],
 *   related: ["/notre-projet", "/nos-logements", "/financement"], // liens internes affichés en fin d'article
 *   official: false,                                       // true = communication officielle de CCLC
 * }
 */

const categoryKeys = ["actualites-cclc", "logements-sociaux", "immobilier-cameroun", "developpement-urbain", "accession-propriete", "financement-immobilier", "construction-infrastructures"] as const;

export type NewsCategoryKey = (typeof categoryKeys)[number];

export const newsCategories: Localized<Record<NewsCategoryKey, { label: string; description: string }>> = {
  fr: {
    "actualites-cclc": {
      label: "Actualités CCLC",
      description: "Communications officielles, avancées du programme et rencontres institutionnelles de CCLC S.A.",
    },
    "logements-sociaux": {
      label: "Logements sociaux au Cameroun",
      description: "Comprendre le logement social au Cameroun : enjeux, besoins et dispositifs.",
    },
    "immobilier-cameroun": {
      label: "Immobilier au Cameroun",
      description: "Repères sur le marché immobilier camerounais et l’acquisition d’un bien.",
    },
    "developpement-urbain": {
      label: "Développement urbain",
      description: "Urbanisation, aménagement et planification des villes camerounaises.",
    },
    "accession-propriete": {
      label: "Accession à la propriété",
      description: "Étapes, conseils et démarches pour devenir propriétaire au Cameroun.",
    },
    "financement-immobilier": {
      label: "Financement immobilier",
      description: "Crédit immobilier, location-vente et solutions de financement du logement au Cameroun.",
    },
    "construction-infrastructures": {
      label: "Construction et infrastructures",
      description: "Construction, viabilisation et infrastructures au service de l’habitat.",
    },
  },
  en: {
    "actualites-cclc": {
      label: "CCLC news",
      description: "Official announcements, programme progress and institutional meetings of CCLC S.A.",
    },
    "logements-sociaux": {
      label: "Social housing in Cameroon",
      description: "Understanding social housing in Cameroon: challenges, needs and schemes.",
    },
    "immobilier-cameroun": {
      label: "Real estate in Cameroon",
      description: "Key facts about the Cameroonian property market and buying a property.",
    },
    "developpement-urbain": {
      label: "Urban development",
      description: "Urbanisation, development and planning of Cameroonian cities.",
    },
    "accession-propriete": {
      label: "Home ownership",
      description: "Steps, advice and procedures for becoming a homeowner in Cameroon.",
    },
    "financement-immobilier": {
      label: "Housing finance",
      description: "Mortgages, rent-to-own and housing finance solutions in Cameroon.",
    },
    "construction-infrastructures": {
      label: "Construction and infrastructure",
      description: "Construction, land servicing and infrastructure for housing.",
    },
  },
};


export type ArticleBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type NewsArticle = {
  /** Langue de l'article. */
  locale: Locale;
  slug: string;
  category: NewsCategoryKey;
  title: string;
  seoTitle?: string;
  description: string;
  date: string;
  updated?: string;
  author: { name: string; role?: string };
  image: MediaImage | null;
  intro: string;
  body: ArticleBlock[];
  related?: string[];
  official?: boolean;
};

export const news: NewsArticle[] = [];

export function getSortedNews(locale: Locale) {
  return news.filter((n) => n.locale === locale).sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticle(locale: Locale, slug: string) {
  return news.find((n) => n.locale === locale && n.slug === slug);
}

/** Chemin de route d'une rubrique (localisé à l'affichage). */
export function categoryPath(slug: NewsCategoryKey) {
  return `/actualites/categorie/${slug}`;
}

/** Seules les catégories contenant au moins un article ont une page (pas de pages vides indexées). */
export function getCategoriesWithArticles(locale: Locale) {
  return categoryKeys
    .filter((k) => news.some((n) => n.locale === locale && n.category === k))
    .map((slug) => ({ slug, ...newsCategories[locale][slug] }));
}
