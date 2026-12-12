import type { StaticImageData } from "next/image";
import promoterPortrait from "../../public/images/gouvernance/tsiouri-ndtoungou-thierry-landry-portrait.jpg";
import promoterFull from "../../public/images/gouvernance/tsiouri-ndtoungou-thierry-landry.jpg";
import portraitBana from "../../public/images/gouvernance/bana-charles-rene.jpg";
import portraitAmayene from "../../public/images/gouvernance/amayene-balondona-jean-joel.jpg";
import portraitNdzana from "../../public/images/gouvernance/ndzana-joseph.jpg";
import portraitTahina from "../../public/images/gouvernance/tahina-maminjanahary.jpg";
import portraitBelinga from "../../public/images/gouvernance/belinga-belinga-philippe.jpg";
import portraitAnding from "../../public/images/gouvernance/anding-elingui-gwladys-alida.jpg";
import portraitMoussong from "../../public/images/gouvernance/moussong-syephanie-laure.jpg";
import portraitLinant from "../../public/images/gouvernance/eric-linant.jpg";
import portraitAmougou from "../../public/images/gouvernance/amougou-mba-thomas-calvin.jpg";
import vitalaCeo from "../../public/images/financement/vitala-dirigeant.jpg";
import heroMasterPlan from "../../public/images/vision/plan-de-masse-projet.jpg";
import architectureReference from "../../public/images/architecture/referentiel-architectural-typologies.png";
import vitalaLogo from "../../public/images/partenaires/vitala-group.png";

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
  heroPanorama: {
    src: heroMasterPlan,
    alt: "Vue aérienne d’illustration du plan de masse du projet Ossoungou Lagoon Residences & Resort",
    position: "50% 50%",
  } as MediaImage | null,
  /** Visuel de présentation du programme. */
  projectOverview: {
    src: architectureReference,
    alt: "Référentiel architectural de CCLC S.A. : villas, lagon central et équipements",
  } as MediaImage | null,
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
    /** Logo officiel (source : vitalagroup.com). */
    vitalaLogo: { src: vitalaLogo, alt: "Logo de The Vitala Group" } as MediaImage | null,
    vitalaCeoPortrait: { src: vitalaCeo, alt: "Dr Wolf Volgan, CEO de The Vitala Group", position: "50% 30%" } as MediaImage | null,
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
    bana: { src: portraitBana, alt: "M. BANA Charles René, Directeur Général Adjoint de CCLC S.A.", position: "50% 25%" } as MediaImage | null,
    amayene: { src: portraitAmayene, alt: "M. AMAYENE BALONDONA Jean Joël, Directeur Technique et des Opérations de CCLC S.A.", position: "50% 25%" } as MediaImage | null,
    ndzana: { src: portraitNdzana, alt: "M. NDZANA Joseph, Directeur des Affaires Juridiques et du Contentieux de CCLC S.A.", position: "50% 25%" } as MediaImage | null,
    tahina: { src: portraitTahina, alt: "M. TAHINA MAMINJANAHARY R., Chef de Projets de CCLC S.A.", position: "50% 25%" } as MediaImage | null,
    belinga: { src: portraitBelinga, alt: "M. BELINGA BELINGA Philippe, Responsable des Opérations et des Relations Publiques de CCLC S.A.", position: "50% 25%" } as MediaImage | null,
    anding: { src: portraitAnding, alt: "Mme ANDING ELINGUI Gwladys Alida, Conseillère chargée de la Stratégie de CCLC S.A.", position: "50% 25%" } as MediaImage | null,
    linant: { src: portraitLinant, alt: "M. Eric LINANT, Directeur des Ventes et du Marketing de CCLC S.A.", position: "50% 25%" } as MediaImage | null,
    amougou: { src: portraitAmougou, alt: "M. AMOUGOU MBA Thomas Calvin, Directeur de la Logistique et des Transports de CCLC S.A.", position: "50% 25%" } as MediaImage | null,
    moussong: { src: portraitMoussong, alt: "Mme MOUSSONG Syéphanie Laure, Attachée en Communication auprès du PDG de CCLC S.A.", position: "50% 25%" } as MediaImage | null,
    owona: null as MediaImage | null,
    boutiba: null as MediaImage | null,
  },
};
