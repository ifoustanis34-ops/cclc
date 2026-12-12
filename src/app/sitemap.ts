import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { pageSeo } from "@/content/seo";
import { getSortedNews, getCategoriesWithArticles, categoryPath } from "@/content/news";
import { media } from "@/content/media";
import { localePath, locales } from "@/i18n/config";

const img = (src: string | { src: string }) => `${site.url}${typeof src === "string" ? src : src.src}`;
const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;

/**
 * sitemap.xml dynamique, bilingue : chaque page existe en français (racine) et en anglais (/en),
 * reliées par des liens hreflang (xhtml:link).
 * Les dates <lastmod> proviennent des dates de mise à jour réelles du contenu
 * (src/content/seo.ts et dates des articles), et non de la date du build.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const imagesFor: Partial<Record<string, string[]>> = {
    "/": [`${site.url}/brand/cclc-logo.jpg`],
    "/gouvernance": media.leaders.tsiouriFull ? [img(media.leaders.tsiouriFull.src)] : [],
  };

  const pages = Object.values(pageSeo)
    .filter((p) => !("noIndex" in p && p.noIndex))
    .flatMap((p) =>
      locales.map((locale) => ({
        url: abs(localePath(locale, p.path)),
        lastModified: new Date(p.updated),
        changeFrequency: p.changeFrequency,
        priority: locale === "fr" ? p.priority : Math.max(0.1, Math.round((p.priority - 0.1) * 10) / 10),
        alternates: {
          languages: {
            fr: abs(localePath("fr", p.path)),
            en: abs(localePath("en", p.path)),
            "x-default": abs(localePath("fr", p.path)),
          },
        },
        ...(imagesFor[p.path]?.length ? { images: imagesFor[p.path] } : {}),
      })),
    );

  const articles = locales.flatMap((locale) =>
    getSortedNews(locale).map((n) => ({
      url: abs(localePath(locale, `/actualites/${n.slug}`)),
      lastModified: new Date(n.updated ?? n.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
      ...(n.image ? { images: [img(n.image.src as string | { src: string })] } : {}),
    })),
  );

  const categories = locales.flatMap((locale) =>
    getCategoriesWithArticles(locale).map((c) => ({
      url: abs(localePath(locale, categoryPath(c.slug))),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
  );

  return [...pages, ...articles, ...categories];
}
