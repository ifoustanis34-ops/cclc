import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * robots.txt
 * - Production (domaine officiel configuré) : tout est indexable sauf l'API.
 * - Préproduction / aperçus : indexation bloquée pour éviter le contenu dupliqué.
 */
export default function robots(): MetadataRoute.Robots {
  if (!site.indexable) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
