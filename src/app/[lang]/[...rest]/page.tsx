import { notFound } from "next/navigation";

/** Toute URL inconnue affiche la page 404 localisée (dans le layout de la langue). */
export default function CatchAll() {
  notFound();
}
