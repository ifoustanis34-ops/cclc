import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.slogan.fr}`,
    short_name: site.shortName,
    description: site.description.fr,
    start_url: "/",
    display: "standalone",
    background_color: "#fbfaf6",
    theme_color: "#072614",
    lang: "fr",
    icons: [{ src: "/brand/cclc-logo.png", sizes: "512x512", type: "image/png" }],
  };
}
