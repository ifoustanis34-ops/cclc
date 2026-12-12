import path from "node:path";
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content-Security-Policy.
 * Next.js injecte des scripts inline pour l'hydratation : 'unsafe-inline' reste
 * nécessaire sans nonce. Aucune ressource tierce n'est chargée par le site.
 */
// Google Analytics 4 : domaines autorisés uniquement si un identifiant GA est configuré.
const ga = process.env.NEXT_PUBLIC_GA_ID
  ? {
      script: " https://www.googletagmanager.com",
      connect: " https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
      img: " https://*.google-analytics.com https://*.googletagmanager.com",
    }
  : { script: "", connect: "", img: "" };

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${ga.script}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${ga.img}`,
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}${ga.connect}`,
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // La réécriture interne du proxy (/x → /fr/x) cible l'adresse d'écoute réelle (127.0.0.1 en production,
  // derrière nginx) : on empêche Next.js de la renormaliser en « localhost », ce qui la rendrait externe.
  skipProxyUrlNormalize: true,
  // Racine explicite : évite la détection d'un package-lock.json parent.
  turbopack: { root: path.resolve(".") },
  outputFileTracingRoot: path.resolve("."),
  images: {
    formats: ["image/avif", "image/webp"],
  },
  /**
   * Redirections permanentes (301/308) des adresses intuitives vers les URL officielles,
   * pour éviter les 404 et consolider le référencement sur une seule URL par contenu.
   */
  async redirects() {
    const alias: [string, string][] = [
      ["/accueil", "/"],
      ["/home", "/"],
      ["/index", "/"],
      ["/about", "/a-propos"],
      ["/apropos", "/a-propos"],
      ["/qui-sommes-nous", "/a-propos"],
      ["/projet", "/notre-projet"],
      ["/le-projet", "/notre-projet"],
      ["/100000-logements", "/notre-projet"],
      ["/logements", "/nos-logements"],
      ["/financements", "/financement"],
      ["/partenaire", "/partenaires"],
      ["/partners", "/partenaires"],
      ["/realisation", "/realisations"],
      ["/nos-realisations", "/realisations"],
      ["/references", "/realisations"],
      ["/documents", "/documents-legaux"],
      ["/documents-legal", "/documents-legaux"],
      ["/rccm", "/documents-legaux"],
      ["/vision", "/vision-et-objectifs"],
      ["/objectifs", "/vision-et-objectifs"],
      ["/plans", "/architecture"],
      ["/architecture-et-plans", "/architecture"],
      ["/direction", "/gouvernance"],
      ["/equipe", "/gouvernance"],
      ["/actualite", "/actualites"],
      ["/blog", "/actualites"],
      ["/news", "/actualites"],
      ["/contacts", "/contact"],
      ["/nous-contacter", "/contact"],
      ["/sitemap", "/plan-du-site"],
    ];
    return alias.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
