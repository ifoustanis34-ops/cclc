/**
 * Carte ILLUSTRATIVE et non géographique de Yaoundé.
 * Elle ne représente ni les limites réelles de la ville, ni la localisation des terrains du projet :
 * aucune coordonnée n'est inventée. Elle sera remplacée par la carte officielle des sites
 * (voir media.officialSitesMap).
 */
import type { Locale } from "@/i18n/config";

export function YaoundeMap({ locale, className }: { locale: Locale; className?: string }) {
  const en = locale === "en";
  return (
    <figure className={className}>
      <div className="relative overflow-hidden rounded-sm border border-white/10 bg-forest-950">
        <svg viewBox="0 0 640 480" role="img" aria-labelledby="map-title map-desc" className="block h-auto w-full">
          <title id="map-title">{en ? "Illustrative representation of Yaoundé" : "Représentation illustrative de Yaoundé"}</title>
          <desc id="map-desc">
            {en
              ? "Decorative diagram centred on Yaoundé. It does not show the location of the project’s land, which will be specified on the official map."
              : "Schéma décoratif centré sur Yaoundé. Il ne figure pas l’emplacement des terrains du projet, qui sera précisé par la carte officielle."}
          </desc>
          <defs>
            <pattern id="map-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M32 0H0V32" fill="none" stroke="#ffffff" strokeOpacity="0.05" />
            </pattern>
            <radialGradient id="map-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#05951c" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#05951c" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="480" fill="url(#map-grid)" />
          <circle cx="320" cy="240" r="220" fill="url(#map-glow)" />

          {/* Courbes de relief stylisées (collines de Yaoundé, non géoréférencées) */}
          <g fill="none" stroke="#ffffff" strokeOpacity="0.09">
            <path d="M60 120c60-40 140-30 180 10s40 100-20 120-160-10-180-50 0-60 20-80Z" />
            <path d="M85 135c45-28 105-20 135 8s30 72-15 86-120-8-135-36 0-44 15-58Z" />
            <path d="M430 330c50-30 130-20 160 20s10 90-50 100-130-20-140-60 10-45 30-60Z" />
            <path d="M455 345c36-20 95-14 117 14s7 64-36 71-95-14-102-42 7-32 21-43Z" />
            <path d="M440 70c40-20 110-10 130 25s-10 70-60 70-90-30-90-60 5-25 20-35Z" />
          </g>

          {/* Axes structurants schématiques */}
          <g stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round">
            <path d="M320 240 L40 300" />
            <path d="M320 240 L600 140" />
            <path d="M320 240 L250 20" />
            <path d="M320 240 L420 470" />
            <path d="M320 240 L60 60" />
            <path d="M320 240 L620 400" />
          </g>

          {/* Anneaux concentriques — écho au logo */}
          <g fill="none">
            <circle cx="320" cy="240" r="150" stroke="#05951c" strokeOpacity="0.55" strokeDasharray="4 6" />
            <circle cx="320" cy="240" r="100" stroke="#ed0006" strokeOpacity="0.5" strokeDasharray="4 6" />
            <circle cx="320" cy="240" r="52" stroke="#fefa13" strokeOpacity="0.55" strokeDasharray="4 6" />
          </g>

          {/* Repère central : Yaoundé */}
          <circle cx="320" cy="240" r="7" fill="#fefa13" />
          <circle cx="320" cy="240" r="14" fill="none" stroke="#fefa13" strokeOpacity="0.5" />
          <text x="320" y="282" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="700" letterSpacing="3" fontFamily="inherit">
            YAOUNDÉ
          </text>

          {/* Rose des vents */}
          <g transform="translate(588 56)" fill="#ffffff" fillOpacity="0.6">
            <path d="M0 -20 L5 0 L0 -4 L-5 0 Z" />
            <text y="18" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="inherit">N</text>
          </g>
        </svg>
        <span className="absolute top-4 left-4 rounded-sm bg-white/10 px-2.5 py-1 text-[0.625rem] font-semibold tracking-[0.14em] text-white/75 uppercase backdrop-blur">
          {en ? "Non-binding illustration" : "Illustration non contractuelle"}
        </span>
      </div>
      <figcaption className="mt-3 text-xs leading-relaxed text-white/55">
        {en
          ? "Schematic representation. The location of the project’s land will be shown on the official site map."
          : "Représentation schématique. La localisation des terrains du projet sera présentée sur la carte officielle des sites."}
      </figcaption>
    </figure>
  );
}
