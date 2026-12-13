"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";
import { Play } from "lucide-react";
import type { Locale } from "@/i18n/config";

/**
 * Lecteur vidéo : miniature légère affichée d'abord, la vidéo n'est chargée qu'au clic
 * (aucun téléchargement inutile). Lecture native sur ordinateur, tablette et smartphone.
 */
export function VideoPlayer({
  src,
  poster,
  title,
  subtitle,
  duration,
  locale,
  endAt,
  compact = false,
}: {
  src: string;
  poster: StaticImageData;
  title: string;
  subtitle?: string;
  duration: string;
  locale: Locale;
  /** Arrête la lecture à cette seconde (fin du contenu utile). */
  endAt?: number;
  /** Variante pour grille (titre plus petit). */
  compact?: boolean;
}) {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const en = locale === "en";

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-forest-950 shadow-[0_40px_80px_-40px_rgba(4,25,13,0.6)] ring-1 ring-white/10">
      {started ? (
        <video
          ref={ref}
          src={endAt ? `${src}#t=0,${endAt}` : src}
          poster={poster.src}
          onTimeUpdate={
            endAt
              ? (e) => {
                  const v = e.currentTarget;
                  if (v.currentTime >= endAt) {
                    v.pause();
                    v.currentTime = endAt;
                  }
                }
              : undefined
          }
          controls
          autoPlay
          playsInline
          preload="metadata"
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          onContextMenu={(e) => e.preventDefault()}
          className="absolute inset-0 size-full bg-black object-contain"
          aria-label={title}
        >
          {en ? "Your browser cannot play this video." : "Votre navigateur ne peut pas lire cette vidéo."}
        </video>
      ) : (
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="group absolute inset-0 block size-full text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold-400"
          aria-label={`${en ? "Play the video" : "Lire la vidéo"} — ${title} (${duration})`}
        >
          <Image src={poster} alt="" fill placeholder="blur" sizes={compact ? "(min-width: 1024px) 33vw, 100vw" : "(min-width: 1280px) 1200px, 100vw"} className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.03]" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/35 to-forest-950/20" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className={compact ? "relative flex size-14 items-center justify-center rounded-full bg-white text-forest-900 shadow-2xl transition-transform duration-300 group-hover:scale-110 sm:size-16" : "relative flex size-20 items-center justify-center rounded-full bg-white text-forest-900 shadow-2xl transition-transform duration-300 group-hover:scale-110 sm:size-24"}>
              <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-white/30 [animation-duration:2.4s]" />
              <Play aria-hidden className={compact ? "relative ml-1 size-6 fill-current" : "relative ml-1 size-8 fill-current sm:size-9"} />
            </span>
          </span>
          <span className={compact ? "absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5" : "absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-8"}>
            <span>
              <span className="block text-[0.625rem] font-bold tracking-[0.18em] text-gold-400 uppercase sm:text-[0.6875rem]">
                {en ? "Project film" : "Film de présentation"}
              </span>
              <span className={compact ? "mt-1 block font-display text-base leading-snug font-bold text-white sm:text-lg" : "mt-1 block font-display text-lg font-bold text-white sm:text-2xl"}>{title}</span>
              {subtitle && !compact && <span className="mt-1 hidden text-sm text-white/70 sm:block">{subtitle}</span>}
            </span>
            <span className="text-xs font-semibold text-white/70 tabular-nums">{duration}</span>
          </span>
        </button>
      )}
    </div>
  );
}
