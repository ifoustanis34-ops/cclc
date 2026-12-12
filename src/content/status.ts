import type { Localized } from "@/i18n/config";

/**
 * Statut réel d'une information publiée.
 * Exigence de crédibilité : distinguer objectifs, annonces, mécanismes envisagés
 * et réalisations effectives. Chaque donnée sensible porte l'un de ces statuts.
 */
export type InfoStatus = "objectif" | "estimation" | "annonce" | "envisage" | "evoque" | "horizon" | "realise";

export const statusLabels: Localized<Record<InfoStatus, string>> = {
  fr: {
    objectif: "Objectif du programme",
    estimation: "Estimation prévisionnelle",
    annonce: "Annonce",
    envisage: "Envisagé",
    evoque: "Donnée évoquée",
    horizon: "Horizon visé",
    realise: "Réalisé",
  },
  en: {
    objectif: "Programme target",
    estimation: "Provisional estimate",
    annonce: "Announcement",
    envisage: "Under consideration",
    evoque: "Reported figure",
    horizon: "Target horizon",
    realise: "Completed",
  },
};
