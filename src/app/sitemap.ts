import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { pageSeo } from "@/content/seo";
import { getSortedNews, getCategoriesWithArticles, categoryPath } from "@/content/news";
import { media } from "@/content/media";

const img = (src: string | { src: string }) => `${site.url}${typeof src === "string" ? src : src.src}`;

/**
 * sitemap.xml dynamique.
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
    .map((p) => ({
      url: `${site.url}${p.path === "/" ? "" : p.path}`,
      lastModified: new Date(p.updated),
      changeFrequency: p.changeFrequency,
      priority: p.priority,
      ...(imagesFor[p.path]?.length ? { images: imagesFor[p.path] } : {}),
    }));

  const articles = getSortedNews().map((n) => ({
    url: `${site.url}/actualites/${n.slug}`,
    lastModified: new Date(n.updated ?? n.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
    ...(n.image ? { images: [img(n.image.src as string | { src: string })] } : {}),
  }));

  const categories = getCategoriesWithArticles().map((c) => ({
    url: `${site.url}${categoryPath(c.slug)}`,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  return [...pages, ...articles, ...categories];
}
