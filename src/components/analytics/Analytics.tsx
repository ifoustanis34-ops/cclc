"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import { GA_ID, OPEN_CONSENT_EVENT, readConsent, storeConsent, track, type Consent } from "@/lib/analytics";
import { localePath, type Locale } from "@/i18n/config";

const DOWNLOAD_EXT = /\.(pdf|docx?|xlsx?|pptx?|zip)$/i;

/**
 * Bandeau de consentement + chargement conditionnel de GA4 + suivi des actions clés.
 * Ne rend rien si NEXT_PUBLIC_GA_ID n'est pas configuré.
 */
export function Analytics({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const [consent, setConsent] = useState<Consent | null>(null);
  const [bannerOpen, setBannerOpen] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    const stored = readConsent();
    setConsent(stored);
    setBannerOpen(stored === null);
    const reopen = () => setBannerOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  // Suivi délégué : clics WhatsApp et téléchargements de documents, sur toutes les pages.
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (href.includes("wa.me/")) {
        track("whatsapp_click", { page_path: window.location.pathname, link_text: a.textContent?.trim().slice(0, 80) });
      } else if (DOWNLOAD_EXT.test(href.split("?")[0])) {
        track("file_download", { file_name: href.split("/").pop(), page_path: window.location.pathname });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;

  const choose = (value: Consent) => {
    storeConsent(value);
    setConsent(value);
    setBannerOpen(false);
    if (value === "granted" && typeof window.gtag === "function") {
      window.gtag("consent", "update", { analytics_storage: "granted" });
    }
    if (value === "denied") {
      // Retrait du consentement : on désactive la mesure et on efface les cookies GA.
      if (typeof window.gtag === "function") window.gtag("consent", "update", { analytics_storage: "denied" });
      document.cookie.split(";").forEach((c) => {
        const name = c.split("=")[0].trim();
        if (name.startsWith("_ga")) document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, "")}`;
      });
    }
  };

  return (
    <>
      {consent === "granted" && (
        <>
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false});`}
          </Script>
          <Script id="ga-lib" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        </>
      )}

      {bannerOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="consent-title"
          className="fixed inset-x-3 bottom-3 z-[55] max-w-md rounded-sm border border-line bg-white p-5 shadow-2xl shadow-black/20 sm:inset-x-auto sm:left-6 sm:bottom-6"
        >
          <span aria-hidden className="tricolor-rule absolute inset-x-0 top-0 w-full" />
          <p id="consent-title" className="font-display text-sm font-bold text-ink">
            {en ? "Audience measurement" : "Mesure d’audience"}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            {en
              ? "With your consent, we use Google Analytics to measure website traffic and improve our content. No data is used for advertising purposes."
              : "Avec votre accord, nous utilisons Google Analytics pour mesurer la fréquentation du site et améliorer nos contenus. Aucune donnée n’est utilisée à des fins publicitaires."}{" "}
            <Link href={localePath(locale, "/politique-de-confidentialite")} className="font-semibold text-forest-700 underline">
              {en ? "Learn more" : "En savoir plus"}
            </Link>
          </p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => choose("granted")}
              className="flex-1 rounded-sm bg-forest-700 px-4 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase hover:bg-forest-800"
            >
              {en ? "Accept" : "Accepter"}
            </button>
            <button
              type="button"
              onClick={() => choose("denied")}
              className="flex-1 rounded-sm border border-line-strong px-4 py-2.5 text-xs font-bold tracking-[0.08em] text-ink uppercase hover:bg-sand"
            >
              {en ? "Decline" : "Refuser"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/** Lien « Gestion des cookies » du pied de page (affiché uniquement si GA4 est configuré). */
export function ConsentSettingsLink({ locale, className }: { locale: Locale; className?: string }) {
  if (!GA_ID) return null;
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
    >
      {locale === "en" ? "Cookie settings" : "Gestion des cookies"}
    </button>
  );
}
