import Image from "next/image";
import { Camera } from "lucide-react";
import { cn } from "@/lib/cn";
import type { MediaImage } from "@/content/media";
import type { Locale } from "@/i18n/config";

/**
 * Emplacement photographique.
 * - Avec `image` : affiche la photographie optimisée (next/image).
 * - Sans `image` : cadre institutionnel vide, prêt à recevoir une photo officielle.
 * Aucune image de substitution n'est jamais chargée.
 */
export function PhotoSlot({
  image,
  locale = "fr",
  label = locale === "en" ? "Official photograph coming soon" : "Photographie officielle à venir",
  caption,
  aspect = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  dark = false,
  className,
  rounded = "rounded-sm",
}: {
  image?: MediaImage | null;
  locale?: Locale;
  label?: string;
  caption?: string;
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  dark?: boolean;
  className?: string;
  rounded?: string;
}) {
  if (image) {
    return (
      <figure className={cn("relative overflow-hidden", aspect, rounded, className)}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder={typeof image.src === "string" ? "empty" : "blur"}
          className="object-cover"
          style={{ objectPosition: image.position ?? "50% 50%" }}
        />
      </figure>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${label}${caption ? ` — ${caption}` : ""}`}
      className={cn(
        "relative flex items-center justify-center overflow-hidden border",
        dark ? "photo-slot-pattern-dark border-white/10" : "photo-slot-pattern border-line",
        aspect,
        rounded,
        className,
      )}
    >
      {/* Repères d'angle */}
      {["left-3 top-3 border-l border-t", "right-3 top-3 border-r border-t", "left-3 bottom-3 border-l border-b", "right-3 bottom-3 border-r border-b"].map(
        (pos) => (
          <span
            key={pos}
            aria-hidden
            className={cn("absolute size-4", pos, dark ? "border-white/25" : "border-forest-700/25")}
          />
        ),
      )}
      <div className="flex max-w-[16rem] flex-col items-center px-6 text-center">
        <span
          aria-hidden
          className={cn(
            "mb-3 flex size-11 items-center justify-center rounded-full border",
            dark ? "border-white/15 text-white/50" : "border-forest-700/15 bg-white/70 text-forest-700/60",
          )}
        >
          <Camera className="size-[18px]" strokeWidth={1.5} />
        </span>
        <span className={cn("eyebrow text-[0.625rem]", dark ? "text-white/55" : "text-forest-700/70")}>{label}</span>
        {caption && (
          <span className={cn("mt-1.5 text-xs leading-snug", dark ? "text-white/40" : "text-muted/80")}>{caption}</span>
        )}
      </div>
    </div>
  );
}
