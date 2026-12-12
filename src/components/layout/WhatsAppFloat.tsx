"use client";

import { m } from "framer-motion";
import { whatsappUrl } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/whatsapp";
import type { Locale } from "@/i18n/config";

/** Bouton WhatsApp flottant, visible sur toutes les pages. */
export function WhatsAppFloat({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <m.a
      href={whatsappUrl(locale)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={en ? "Contact CCLC S.A. on WhatsApp (opens a new window)" : "Contacter CCLC S.A. sur WhatsApp (ouvre une nouvelle fenêtre)"}
      initial={{ opacity: 0, scale: 0.8, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-3 sm:right-6 sm:bottom-6"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-sm bg-white px-4 py-2.5 text-xs font-semibold text-forest-900 opacity-0 shadow-lg shadow-black/10 ring-1 ring-line transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block">
        {en ? "Any questions? Message us on WhatsApp" : "Une question ? Écrivez-nous sur WhatsApp"}
      </span>
      <span className="relative flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 ring-4 ring-white transition-transform duration-300 group-hover:scale-105">
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20 [animation-duration:3s] motion-reduce:hidden" />
        <WhatsAppIcon className="relative size-7" />
      </span>
    </m.a>
  );
}
