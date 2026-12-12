"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Expand } from "lucide-react";
import { Lightbox } from "./Lightbox";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import type { StaticImageData } from "next/image";

export type GalleryItem = { id: string; category: string; src: StaticImageData; alt: string; caption?: string };

/** Galerie filtrable : vignettes optimisées, agrandissement plein écran avec zoom. */
export function Gallery({
  items,
  categories,
  locale,
}: {
  items: GalleryItem[];
  categories: { key: string; label: string }[];
  locale: Locale;
}) {
  const en = locale === "en";
  const [filter, setFilter] = useState<string>("all");
  const [open, setOpen] = useState<number | null>(null);
  const visible = useMemo(() => (filter === "all" ? items : items.filter((i) => i.category === filter)), [filter, items]);
  const catLabel = (k: string) => categories.find((c) => c.key === k)?.label ?? "";
  const tabs = [{ key: "all", label: en ? "All" : "Tout" }, ...categories];

  return (
    <div>
      <div role="tablist" aria-label={en ? "Filter by category" : "Filtrer par catégorie"} className="mb-10 flex flex-wrap gap-2">
        {tabs.map((t) => {
          const count = t.key === "all" ? items.length : items.filter((i) => i.category === t.key).length;
          const active = filter === t.key;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(t.key)}
              className={cn(
                "rounded-sm border px-4 py-2.5 text-xs font-bold tracking-[0.08em] uppercase transition-colors",
                active ? "border-forest-700 bg-forest-700 text-white" : "border-line bg-white text-ink-soft hover:border-forest-600 hover:text-forest-700",
              )}
            >
              {t.label} <span className={active ? "text-white/60" : "text-muted"}>({count})</span>
            </button>
          );
        })}
      </div>

      <m.ul layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        <AnimatePresence mode="popLayout">
          {visible.map((item, i) => (
            <m.li
              key={item.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 6) * 0.04 }}
              className={cn(i === 0 && filter === "all" && "sm:col-span-2 sm:row-span-2")}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block aspect-[4/3] h-full w-full cursor-zoom-in overflow-hidden rounded-sm bg-sand ring-1 ring-line focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500"
                aria-label={`${en ? "Enlarge" : "Agrandir"} — ${item.alt}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  placeholder="blur"
                  sizes={i === 0 && filter === "all" ? "(min-width: 1024px) 66vw, (min-width: 640px) 100vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-left">
                  <span>
                    <span className="block text-[0.625rem] font-bold tracking-[0.16em] text-gold-400 uppercase">{catLabel(item.category)}</span>
                    {item.caption && <span className="mt-1 block text-sm leading-snug font-semibold text-white">{item.caption}</span>}
                  </span>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/20 backdrop-blur transition-transform duration-300 group-hover:scale-110">
                    <Expand aria-hidden className="size-4" />
                  </span>
                </span>
              </button>
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>

      <Lightbox
        items={visible.map((v) => ({ src: v.src, alt: v.alt, caption: v.caption ?? `${catLabel(v.category)} — ${v.alt}` }))}
        index={open}
        onClose={() => setOpen(null)}
        onIndexChange={setOpen}
        locale={locale}
      />
    </div>
  );
}
