/**
 * Internationalisation (français / anglais).
 * - Français : langue par défaut, servie à la racine (/a-propos…) — aucune URL existante ne change.
 * - Anglais : préfixe /en (/en/a-propos…).
 * Le proxy (src/proxy.ts) réécrit en interne les URL françaises vers /fr/… .
 */
export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export type Localized<T> = Record<Locale, T>;

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "fr" || value === "en";
}

/** Chemin public d'une page dans une langue donnée (gère les ancres #…). */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  if (path === "/") return "/en";
  if (path.startsWith("/#")) return `/en${path.slice(1)}`;
  return `/en${path}`;
}

/** Retire le préfixe de langue d'un chemin (« /en/contact » → « /contact »). */
export function stripLocale(pathname: string): string {
  const m = pathname.match(/^\/(fr|en)(?=\/|$)/);
  if (!m) return pathname || "/";
  return pathname.slice(m[0].length) || "/";
}

export const htmlLang: Localized<string> = { fr: "fr", en: "en" };
export const ogLocale: Localized<string> = { fr: "fr_CM", en: "en_US" };
export const intlLocale: Localized<string> = { fr: "fr-FR", en: "en-GB" };
export const languageName: Localized<string> = { fr: "Français", en: "English" };
