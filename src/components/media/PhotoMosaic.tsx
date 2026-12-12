"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { Expand } from "lucide-react";
import { Lightbox } from "./Lightbox";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

/** Mosaïque de photographies en vignettes égales, agrandissement plein écran au clic. */
export function PhotoMosaic({ items, locale, caption }: { items: { src: StaticImageData; alt: string }[]; locale: Locale; caption?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const en = locale === "en";
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {items.map((it, i) => (
          <li key={it.src.src} className={cn(i === 0 && "col-span-2 sm:col-span-1")}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className={cn(
                "group relative block w-full cursor-zoom-in overflow-hidden rounded-sm bg-sand ring-1 ring-line focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500",
                i === 0 ? "aspect-[4/3] sm:aspect-square" : "aspect-square",
              )}
              aria-label={`${en ? "Enlarge" : "Agrandir"} — ${it.alt}`}
            >
              <Image
                src={it.src}
                alt={it.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
              />
              <span className="absolute right-3 bottom-3 flex size-8 items-center justify-center rounded-full bg-forest-950/70 text-white opacity-0 ring-1 ring-white/20 backdrop-blur transition-opacity group-hover:opacity-100">
                <Expand aria-hidden className="size-3.5" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox
        items={items.map((it) => ({ src: it.src, alt: it.alt, caption: caption ? `${caption} — ${it.alt}` : it.alt }))}
        index={open}
        onClose={() => setOpen(null)}
        onIndexChange={setOpen}
        locale={locale}
      />
    </>
  );
}
