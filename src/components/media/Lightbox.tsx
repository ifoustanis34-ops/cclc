"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, Download, Minus, Plus, RotateCcw, X } from "lucide-react";
import type { StaticImageData } from "next/image";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

export type LightboxItem = { src: StaticImageData; alt: string; caption?: string };

const MIN = 1;
const MAX = 5;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

const t = {
  fr: {
    close: "Fermer",
    prev: "Image précédente",
    next: "Image suivante",
    zoomIn: "Agrandir",
    zoomOut: "Réduire",
    reset: "Taille d’origine",
    download: "Télécharger l’image",
    hint: "Molette, pincement ou double-clic pour zoomer · glisser pour se déplacer",
  },
  en: {
    close: "Close",
    prev: "Previous image",
    next: "Next image",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    reset: "Original size",
    download: "Download image",
    hint: "Scroll, pinch or double-click to zoom · drag to move",
  },
};

/**
 * Visionneuse plein écran : agrandissement, zoom (molette, pincement, double-clic, boutons),
 * déplacement par glisser, navigation clavier (← → Échap, + −).
 * L'image est affichée dans sa résolution d'origine, sans recadrage.
 */
export function Lightbox({
  items,
  index,
  onClose,
  onIndexChange,
  locale,
  allowDownload = false,
}: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
  locale: Locale;
  allowDownload?: boolean;
}) {
  const open = index !== null;
  const item = open ? items[index] : null;
  const l = t[locale];
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; scale: number } | null>(null);
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [moving, setMoving] = useState(false);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => setMounted(true), []);

  const reset = useCallback(() => {
    setScale(1);
    setPos({ x: 0, y: 0 });
  }, []);

  const zoomTo = useCallback((next: number) => {
    const s = clamp(next, MIN, MAX);
    setScale(s);
    if (s === 1) setPos({ x: 0, y: 0 });
  }, []);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null || items.length < 2) return;
      reset();
      onIndexChange((index + dir + items.length) % items.length);
    },
    [index, items.length, onIndexChange, reset],
  );

  // Clavier, verrouillage du défilement, gestion du focus.
  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => closeRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "+" || e.key === "=") setScale((s) => clamp(s * 1.25, MIN, MAX));
      else if (e.key === "-") zoomTo(scale / 1.25);
      else if (e.key === "0") reset();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus?.();
    };
  }, [open, onClose, go, reset, zoomTo, scale]);

  // Molette : écouteur natif non passif (preventDefault empêche le défilement de la page).
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setScale((s) => {
        const next = clamp(s * (e.deltaY < 0 ? 1.15 : 1 / 1.15), MIN, MAX);
        if (next === 1) setPos({ x: 0, y: 0 });
        return next;
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [open, index]);

  const onPointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setMoving(true);
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), scale };
      drag.current = null;
    } else if (scale > 1) {
      drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch.current && pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      zoomTo(pinch.current.scale * (Math.hypot(a.x - b.x, a.y - b.y) / pinch.current.dist));
    } else if (drag.current) {
      setPos({ x: drag.current.px + e.clientX - drag.current.x, y: drag.current.py + e.clientY - drag.current.y });
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    if (pointers.current.size === 0) {
      drag.current = null;
      setMoving(false);
    }
  };

  const btn =
    "flex size-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 backdrop-blur transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-gold-400 disabled:opacity-40";

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && item && (
        <m.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={item.caption ?? item.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex flex-col bg-[#04140a]/[0.97] backdrop-blur-sm"
        >
          {/* Barre d'outils */}
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-white/60 uppercase">
              {items.length > 1 ? `${index + 1} / ${items.length}` : ""}
            </p>
            <div className="flex items-center gap-2">
              <button type="button" className={btn} onClick={() => zoomTo(scale / 1.25)} disabled={scale <= MIN} aria-label={l.zoomOut}>
                <Minus className="size-5" />
              </button>
              <span className="hidden w-14 text-center text-xs font-semibold text-white/70 tabular-nums sm:inline">
                {Math.round(scale * 100)} %
              </span>
              <button type="button" className={btn} onClick={() => zoomTo(scale * 1.25)} disabled={scale >= MAX} aria-label={l.zoomIn}>
                <Plus className="size-5" />
              </button>
              <button type="button" className={btn} onClick={reset} disabled={scale === 1} aria-label={l.reset}>
                <RotateCcw className="size-4" />
              </button>
              {allowDownload && (
                <a href={item.src.src} download className={btn} aria-label={l.download}>
                  <Download className="size-4" />
                </a>
              )}
              <button ref={closeRef} type="button" className={cn(btn, "ml-2 bg-white text-forest-900 hover:bg-gold-100")} onClick={onClose} aria-label={l.close}>
                <X className="size-5" />
              </button>
            </div>
          </div>

          {/* Image */}
          <div
            className={cn(
              "relative flex min-h-0 flex-1 touch-none items-center justify-center overflow-hidden select-none",
              scale > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in",
            )}
            ref={stageRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onDoubleClick={() => (scale > 1 ? reset() : zoomTo(2.5))}
            onClick={(e) => {
              if (e.target === e.currentTarget && scale === 1) onClose();
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- résolution d'origine, sans recompression */}
            <img
              key={item.src.src}
              src={item.src.src}
              width={item.src.width}
              height={item.src.height}
              alt={item.alt}
              draggable={false}
              className="max-h-full max-w-full object-contain px-2 will-change-transform sm:px-16"
              style={{
                transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${scale})`,
                transition: moving ? "none" : "transform 200ms ease-out",
              }}
            />

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  className={cn(btn, "absolute top-1/2 left-3 -translate-y-1/2 sm:left-6")}
                  aria-label={l.prev}
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  className={cn(btn, "absolute top-1/2 right-3 -translate-y-1/2 sm:right-6")}
                  aria-label={l.next}
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
          </div>

          {/* Légende */}
          <div className="px-4 pt-3 pb-5 text-center sm:px-6">
            {item.caption && <p className="mx-auto max-w-3xl text-sm leading-relaxed text-white/85">{item.caption}</p>}
            <p className="mt-1.5 text-[0.6875rem] text-white/40">{l.hint}</p>
          </div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
