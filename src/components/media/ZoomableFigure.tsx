"use client";

import Image from "next/image";
import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { Lightbox, type LightboxItem } from "./Lightbox";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

/** Image cliquable qui s'ouvre en grand format avec zoom. Les proportions d'origine sont conservées. */
export function ZoomableFigure({
  item,
  locale,
  sizes = "(min-width: 1280px) 1200px, 100vw",
  priority = false,
  className,
  frameClassName,
  dark = false,
  showCaption = true,
}: {
  item: LightboxItem;
  locale: Locale;
  sizes?: string;
  priority?: boolean;
  className?: string;
  frameClassName?: string;
  dark?: boolean;
  /** Masquer la légende sous l'image (quand elle figure déjà dans l'image elle-même). */
  showCaption?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const label = locale === "en" ? "Enlarge and zoom" : "Agrandir et zoomer";
  return (
    <figure className={className}>
      <button
        type="button"
        onClick={() => setOpen(0)}
        aria-label={`${label} — ${item.alt}`}
        className={cn(
          "group relative block w-full cursor-zoom-in overflow-hidden rounded-sm ring-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500",
          dark ? "ring-white/10" : "ring-line",
          frameClassName,
        )}
      >
        <Image
          src={item.src}
          alt={item.alt}
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          quality={90}
          className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
        />
        <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-sm bg-forest-950/85 px-3.5 py-2 text-[0.6875rem] font-bold tracking-[0.12em] text-white uppercase opacity-90 ring-1 ring-white/10 backdrop-blur transition-opacity group-hover:opacity-100">
          <Maximize2 aria-hidden className="size-3.5" />
          {label}
        </span>
      </button>
      {showCaption && item.caption && (
        <figcaption className={cn("mt-4 text-sm leading-relaxed", dark ? "text-white/65" : "text-muted")}>{item.caption}</figcaption>
      )}
      <Lightbox items={[item]} index={open} onClose={() => setOpen(null)} onIndexChange={setOpen} locale={locale} allowDownload />
    </figure>
  );
}
