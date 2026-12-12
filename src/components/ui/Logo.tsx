import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import logo from "../../../public/brand/cclc-logo.png";
import { localePath, type Locale } from "@/i18n/config";

/**
 * Logo officiel CCLC — utilisé tel quel (forme et couleurs d'origine).
 * Seul le fond blanc extérieur au disque est rendu transparent.
 */
export function Logo({
  locale,
  dark = false,
  size = 44,
  withWordmark = true,
  priority = true,
  className,
}: {
  locale: Locale;
  dark?: boolean;
  size?: number;
  withWordmark?: boolean;
  /** Préchargement : uniquement pour le logo visible au chargement (en-tête). */
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={localePath(locale, "/")}
      aria-label={locale === "en" ? "CCLC S.A. — back to home page" : "CCLC S.A. — retour à l’accueil"}
      className={cn("flex items-center gap-3", className)}
    >
      <span
        className={cn("relative shrink-0 rounded-full", dark ? "ring-1 ring-white/20" : "ring-1 ring-black/5")}
        style={{ width: size, height: size }}
      >
        <Image src={logo} alt={locale === "en" ? "Official logo of CCLC S.A." : "Logo officiel de CCLC S.A."} width={size} height={size} priority={priority} className="rounded-full" />
      </span>
      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-[1.0625rem] font-extrabold tracking-[0.06em] transition-colors",
              dark ? "text-white" : "text-forest-900",
            )}
          >
            CCLC <span className={dark ? "text-gold-400" : "text-forest-600"}>S.A.</span>
          </span>
          <span
            className={cn(
              "mt-1 hidden text-[0.5625rem] font-medium tracking-[0.14em] whitespace-nowrap uppercase sm:block",
              dark ? "text-white/60" : "text-muted",
            )}
          >
            Construction · Logistique · Consulting
          </span>
        </span>
      )}
    </Link>
  );
}
