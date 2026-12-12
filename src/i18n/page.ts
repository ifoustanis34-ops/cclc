import { isLocale, type Locale } from "./config";

/** Paramètres des pages situées sous src/app/[lang]. */
export type LangParams = { params: Promise<{ lang: string }> };

export async function resolveLocale(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  return isLocale(lang) ? lang : "fr";
}
