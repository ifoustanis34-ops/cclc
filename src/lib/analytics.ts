/**
 * Mesure d'audience Google Analytics 4 — respectueuse du consentement.
 * - Rien n'est chargé si NEXT_PUBLIC_GA_ID n'est pas défini.
 * - Le script Google n'est chargé qu'APRÈS acceptation explicite du visiteur.
 * - Mode Consent v2 : stockage publicitaire toujours refusé, IP anonymisée côté GA4.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || null;
export const CONSENT_KEY = "cclc-consent-v1";
export const OPEN_CONSENT_EVENT = "cclc:open-consent";

export type Consent = "granted" | "denied";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer?: unknown[];
  }
}

export function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function storeConsent(value: Consent) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* stockage indisponible : le choix vaut pour la session en cours */
  }
}

/**
 * Envoie un événement GA4. Sans consentement (gtag absent), l'appel est ignoré.
 * Événements utilisés : whatsapp_click, generate_lead, file_download.
 */
export function track(event: string, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", event, params);
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
