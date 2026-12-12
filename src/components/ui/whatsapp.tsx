import type { SVGProps } from "react";
import { cn } from "@/lib/cn";
import { site, whatsappUrl } from "@/content/site";
import { buttonClass } from "./primitives";
import type { Locale } from "@/i18n/config";

/** Pictogramme WhatsApp (glyphe officiel simplifié). */
export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.73 1.2h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24Z" />
    </svg>
  );
}

/** Bouton WhatsApp intégré dans les sections stratégiques. */
export function WhatsAppButton({
  locale,
  label = locale === "en" ? "Chat on WhatsApp" : "Échanger sur WhatsApp",
  message,
  variant = "secondary",
  className,
}: {
  locale: Locale;
  label?: string;
  message?: string;
  variant?: "secondary" | "ghost-light" | "primary" | "light";
  className?: string;
}) {
  return (
    <a
      href={whatsappUrl(locale, message)}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClass(variant, className)}
      aria-label={`${label} (${locale === "en" ? "opens WhatsApp in a new tab" : "ouvre WhatsApp dans un nouvel onglet"})`}
    >
      <WhatsAppIcon className="size-[18px]" />
      {label}
    </a>
  );
}

export function WhatsAppNumber({ locale, className }: { locale: Locale; className?: string }) {
  return (
    <a
      href={whatsappUrl(locale)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex items-center gap-2 font-semibold hover:underline", className)}
    >
      <WhatsAppIcon className="size-4 text-brand-green" />
      {site.contact.whatsapp.display}
    </a>
  );
}
