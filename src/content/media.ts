import type { StaticImageData } from "next/image";
import promoterPortrait from "../../public/images/gouvernance/tsiouri-ndtoungou-thierry-landry-portrait.jpg";
import promoterFull from "../../public/images/gouvernance/tsiouri-ndtoungou-thierry-landry.jpg";

/**
 * REGISTRE DES PHOTOGRAPHIES
 * ---------------------------------------------------------------------------
 * Règle : aucune photo générique ou inventée ne doit représenter CCLC S.A.
 * Un emplacement à `null` affiche un cadre photographique élégant et vide.
 *
 * Pour ajouter une photographie officielle :
 *   1. Déposer le fichier dans /public/images/<rubrique>/
 *   2. Remplacer `null` par { src: "/images/<rubrique>/<fichier>.jpg", alt: "Description précise" }
 *      (ou par un import statique, comme pour le promoteur, pour bénéficier du flou de chargement).
 */
export type MediaImage = { src: string | StaticImageData; alt: string; position?: string };

export const media = {
  /** Photographie architecturale panoramique du projet (section d'accueil). */
  heroPanorama: null as MediaImage | null,
  /** Visuel de présentation du programme. */
  projectOverview: null as MediaImage | null,
  /** Photographie institutionnelle (équipes, siège, chantier) — page À propos. */
  aboutInstitutional: null as MediaImage | null,
  /** Carte officielle des sites du projet (page Notre projet). */
  officialSitesMap: null as MediaImage | null,

  housing: {
    "sociaux-economiques": null as MediaImage | null,
    "moyen-standing": null as MediaImage | null,
    "haut-standing-luxe": null as MediaImage | null,
    "super-luxe-hyper-luxe": null as MediaImage | null,
  },

  partners: {
    vitalaLogo: null as MediaImage | null,
    vitalaCeoPortrait: null as MediaImage | null,
  },

  leaders: {
    tsiouri: {
      src: promoterPortrait,
      alt: "M. TSIOURI NDTOUNGOU Thierry Landry, PDG de CCLC S.A.",
      position: "50% 30%",
    } as MediaImage | null,
    tsiouriFull: {
      src: promoterFull,
      alt: "M. TSIOURI NDTOUNGOU Thierry Landry, PDG de CCLC S.A. et Coordonnateur Général du projet, à son bureau",
      position: "50% 28%",
    } as MediaImage | null,
    bahana: null as MediaImage | null,
    owona: null as MediaImage | null,
    boutiba: null as MediaImage | null,
  },
};
