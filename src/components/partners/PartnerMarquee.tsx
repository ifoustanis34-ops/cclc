import Image from "next/image";
import { partners } from "@/content/institutional";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

/**
 * Bande horizontale animée des logos partenaires (CSS uniquement, aucune bibliothèque).
 * Les logos sont affichés dans leurs couleurs et proportions d'origine.
 * Défilement en pause au survol ; arrêté si l'utilisateur a réduit les animations.
 */
export function PartnerMarquee({ locale, className, dark = false }: { locale: Locale; className?: string; dark?: boolean }) {
  const withLogo = partners.filter((p) => p.logo);
  const Row = ({ hidden = false }: { hidden?: boolean }) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7">
      {withLogo.map((p) => (
        <li
          key={p.id}
          className={cn(
            "flex h-20 w-40 shrink-0 items-center justify-center rounded-sm bg-white px-5 py-3 ring-1 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-20px_rgba(4,25,13,0.45)] sm:h-24 sm:w-48",
            dark ? "ring-white/10" : "ring-line",
          )}
        >
          <Image
            src={p.logo!}
            alt={hidden ? "" : p.name}
            title={p.name}
            sizes="200px"
            className="h-auto max-h-full w-auto max-w-full object-contain opacity-90 transition-opacity duration-500 hover:opacity-100"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cn("partners-marquee partners-mask relative overflow-hidden py-3", className)}
      role="region"
      aria-label={locale === "en" ? "Partner logos" : "Logos des partenaires"}
      style={{ ["--marquee-duration" as string]: `${withLogo.length * 4.5}s` }}
    >
      <div className="partners-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
