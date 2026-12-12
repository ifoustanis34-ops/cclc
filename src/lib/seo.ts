import type { Metadata } from "next";
import { site } from "@/content/site";
import { pageSeo, type PageKey } from "@/content/seo";
import { getLeaders, leaderPlainName } from "@/content/leaders";
import { htmlLang, localePath, ogLocale, type Locale, type Localized } from "@/i18n/config";

/** Image de partage générée par src/app/opengraph-image.tsx (réutilisée sur toutes les pages). */
const ogAlt: Localized<string> = {
  fr: "CCLC S.A. — Un Camerounais, un logement : projet de 100 000 logements sociaux au Cameroun",
  en: "CCLC S.A. — One Cameroonian, one home: project to build 100,000 social homes in Cameroon",
};
const ogImage = (locale: Locale) => ({ url: "/opengraph-image", width: 1200, height: 630, alt: ogAlt[locale] });

const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;
const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;
/** URL absolue d'un chemin de route dans une langue. */
const absL = (locale: Locale, path: string) => abs(localePath(locale, path));

/** Balises hreflang : chaque page existe en français (racine) et en anglais (/en). */
export function languageAlternates(path: string) {
  return { fr: localePath("fr", path), en: localePath("en", path), "x-default": localePath("fr", path) };
}

type MetaInput = {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  /** Pages existant dans une seule langue (articles) : pas de balises hreflang. */
  singleLanguage?: boolean;
  /** Ajoute « | CCLC S.A. » via le modèle du layout (articles). Par défaut, le titre est utilisé tel quel. */
  useTemplate?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  images?: { url: string; width?: number; height?: number; alt: string }[];
};

export function buildMetadata(input: MetaInput): Metadata {
  const { locale, title, description, path, keywords = [], noIndex, useTemplate, type = "website" } = input;
  const images = input.images?.length ? input.images : [ogImage(locale)];
  const url = localePath(locale, path);
  const fullTitle = useTemplate ? `${title} | ${site.name}` : title;
  return {
    title: useTemplate ? title : { absolute: title },
    description,
    keywords: keywords.length ? keywords : undefined,
    alternates: { canonical: url, ...(input.singleLanguage ? {} : { languages: languageAlternates(path) }) },
    openGraph: {
      type,
      locale: ogLocale[locale],
      ...(input.singleLanguage ? {} : { alternateLocale: [ogLocale[locale === "fr" ? "en" : "fr"]] }),
      siteName: site.name,
      title: fullTitle,
      description,
      url,
      images,
      ...(type === "article" ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: images.map((i) => i.url) },
    ...(noIndex || !site.indexable ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Métadonnées d'une page référencée dans src/content/seo.ts. */
export function pageMetadata(key: PageKey, locale: Locale): Metadata {
  const p = pageSeo[key];
  const t = locale === "en" ? p.en : p;
  return buildMetadata({ locale, title: t.title, description: t.description, path: p.path, keywords: t.keywords });
}

/* ------------------------------------------------------------------------- */
/* Données structurées Schema.org (JSON-LD)                                    */
/* Uniquement des informations confirmées : aucune adresse, coordonnée GPS,   */
/* profil social, avis, certification ou récompense n'est inventé.           */
/* ------------------------------------------------------------------------- */

export function organizationJsonLd(locale: Locale) {
  const founder = getLeaders(locale)[0];
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.legalName,
    legalName: site.legalName,
    alternateName: ["CCLC S.A.", "CCLC SA", "CCLC", "CCLC Cameroun", "CCLC SA Cameroun"],
    url: site.url,
    logo: {
      "@type": "ImageObject",
      "@id": `${site.url}/#logo`,
      url: `${site.url}/brand/cclc-logo.jpg`,
      contentUrl: `${site.url}/brand/cclc-logo.jpg`,
      width: 1254,
      height: 1254,
      caption: locale === "en" ? "Official logo of CCLC S.A." : "Logo officiel de CCLC S.A.",
    },
    image: { "@id": `${site.url}/#logo` },
    description: site.description[locale],
    slogan: site.slogan[locale],
    foundingDate: String(site.foundingYear),
    // Pays uniquement : l'adresse du siège n'est pas publiée sur le site.
    address: { "@type": "PostalAddress", addressCountry: "CM" },
    areaServed: { "@type": "Country", name: locale === "en" ? "Cameroon" : "Cameroun" },
    ...(site.legal.niu ? { taxID: site.legal.niu } : {}),
    knowsAbout:
      locale === "en"
        ? ["Social housing construction", "Real estate programme", "Land development and servicing", "Home ownership", "Construction logistics"]
        : [
            "Construction de logements sociaux",
            "Programme immobilier",
            "Aménagement et viabilisation de terrains",
            "Accession à la propriété",
            "Logistique de chantier",
          ],
    founder: { "@type": "Person", name: leaderPlainName(founder), jobTitle: founder.role },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: `+${site.contact.whatsapp.international}`,
        contactType: "customer service",
        contactOption: "WhatsApp",
        availableLanguage: ["fr", "en"],
        areaServed: "CM",
      },
    ],
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(site.socials.length ? { sameAs: site.socials.map((s) => s.href) } : {}),
  };
}

export function websiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.url,
    // Nom de site affiché par Google : court et identique à la marque.
    name: site.name,
    alternateName: ["CCLC SA", "CCLC", site.legalName],
    description: site.description[locale],
    inLanguage: ["fr", "en"],
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbJsonLd(locale: Locale, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${absL(locale, items.at(-1)?.path ?? "/")}#breadcrumb`,
    itemListElement: [{ name: locale === "en" ? "Home" : "Accueil", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absL(locale, it.path),
    })),
  };
}

/** WebPage / AboutPage / ContactPage / CollectionPage pour une page du plan SEO. */
export function webPageJsonLd(key: PageKey, locale: Locale, extra: Record<string, unknown> = {}) {
  const p = pageSeo[key];
  const t = locale === "en" ? p.en : p;
  const url = absL(locale, p.path);
  return {
    "@context": "https://schema.org",
    "@type": p.schemaType,
    "@id": `${url}#webpage`,
    url,
    name: t.title,
    description: t.description,
    inLanguage: htmlLang[locale],
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    dateModified: p.updated,
    ...(p.path !== "/" ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    ...extra,
  };
}

/** Dirigeants : uniquement nom, fonction et rattachement (informations confirmées). */
export function leadersItemListJsonLd(locale: Locale) {
  return {
    "@type": "ItemList",
    name: locale === "en" ? "Project management team" : "Équipe dirigeante du projet",
    itemListElement: getLeaders(locale).map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Person",
        "@id": `${absL(locale, "/gouvernance")}#${l.id}`,
        name: leaderPlainName(l),
        honorificPrefix: l.civility,
        jobTitle: l.role,
        worksFor: { "@id": ORG_ID },
        ...(l.photo && typeof l.photo.src !== "string" ? { image: `${site.url}${l.photo.src.src}` } : {}),
      },
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export const seoIds = { ORG_ID, WEBSITE_ID, abs, absL };
