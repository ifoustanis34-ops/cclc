import type { Metadata } from "next";
import { site } from "@/content/site";
import { pageSeo, type PageKey } from "@/content/seo";
import { leaders, leaderFullName } from "@/content/leaders";

/** Image de partage générée par src/app/opengraph-image.tsx (réutilisée sur toutes les pages). */
const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "CCLC S.A. — Un Camerounais, un logement : projet de 100 000 logements sociaux au Cameroun",
};

const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;
const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;

type MetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  /** Ajoute « | CCLC S.A. » via le modèle du layout (articles). Par défaut, le titre est utilisé tel quel. */
  useTemplate?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  images?: { url: string; width?: number; height?: number; alt: string }[];
};

export function buildMetadata(input: MetaInput): Metadata {
  const { title, description, path, keywords = [], noIndex, useTemplate, type = "website" } = input;
  const images = input.images?.length ? input.images : [ogImage];
  const fullTitle = useTemplate ? `${title} | ${site.name}` : title;
  return {
    title: useTemplate ? title : { absolute: title },
    description,
    keywords: keywords.length ? keywords : undefined,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: site.locale,
      siteName: site.name,
      title: fullTitle,
      description,
      url: path,
      images,
      ...(type === "article" ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: images.map((i) => i.url) },
    ...(noIndex || !site.indexable ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Métadonnées d'une page référencée dans src/content/seo.ts. */
export function pageMetadata(key: PageKey): Metadata {
  const p = pageSeo[key];
  return buildMetadata({ title: p.title, description: p.description, path: p.path, keywords: p.keywords });
}

/* ------------------------------------------------------------------------- */
/* Données structurées Schema.org (JSON-LD)                                    */
/* Uniquement des informations confirmées : aucune adresse, coordonnée GPS,   */
/* profil social, avis, certification ou récompense n'est inventé.           */
/* ------------------------------------------------------------------------- */

export function organizationJsonLd() {
  const founder = leaders[0];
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
      caption: "Logo officiel de CCLC S.A.",
    },
    image: { "@id": `${site.url}/#logo` },
    description: site.description,
    slogan: site.slogan,
    foundingDate: String(site.foundingYear),
    // Pays uniquement : l'adresse du siège n'est pas encore communiquée.
    address: { "@type": "PostalAddress", addressCountry: "CM" },
    areaServed: { "@type": "Country", name: "Cameroun" },
    knowsAbout: [
      "Construction de logements sociaux",
      "Programme immobilier",
      "Aménagement et viabilisation de terrains",
      "Accession à la propriété",
      "Logistique de chantier",
    ],
    founder: { "@type": "Person", name: leaderFullName(founder).replace(/^M\. /, ""), jobTitle: founder.role },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: `+${site.contact.whatsapp.international}`,
        contactType: "customer service",
        contactOption: "WhatsApp",
        availableLanguage: ["fr"],
        areaServed: "CM",
      },
    ],
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(site.socials.length ? { sameAs: site.socials.map((s) => s.href) } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.url,
    // Nom de site affiché par Google : court et identique à la marque.
    name: site.name,
    alternateName: ["CCLC SA", "CCLC", site.legalName],
    description: site.description,
    inLanguage: "fr",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${abs(items.at(-1)?.path ?? "/")}#breadcrumb`,
    itemListElement: [{ name: "Accueil", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

/** WebPage / AboutPage / ContactPage / CollectionPage pour une page du plan SEO. */
export function webPageJsonLd(key: PageKey, extra: Record<string, unknown> = {}) {
  const p = pageSeo[key];
  return {
    "@context": "https://schema.org",
    "@type": p.schemaType,
    "@id": `${abs(p.path)}#webpage`,
    url: abs(p.path),
    name: p.title,
    description: p.description,
    inLanguage: "fr",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    dateModified: p.updated,
    ...(p.path !== "/" ? { breadcrumb: { "@id": `${abs(p.path)}#breadcrumb` } } : {}),
    ...extra,
  };
}

/** Dirigeants : uniquement nom, fonction et rattachement (informations confirmées). */
export function leadersItemListJsonLd() {
  return {
    "@type": "ItemList",
    name: "Équipe dirigeante du projet",
    itemListElement: leaders.map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Person",
        "@id": `${site.url}/gouvernance#${l.id}`,
        name: leaderFullName(l).replace(/^M\. /, ""),
        honorificPrefix: "M.",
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

export const seoIds = { ORG_ID, WEBSITE_ID, abs };
