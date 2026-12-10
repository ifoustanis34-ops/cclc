import { media, type MediaImage } from "./media";

export type Leader = {
  id: string;
  civility: string;
  lastName: string;
  firstNames?: string;
  role: string;
  group: "direction" | "expertise";
  summary: string;
  biography: string[];
  responsibilities: string[];
  photo: MediaImage | null;
  photoFull?: MediaImage | null;
};

export const leaders: Leader[] = [
  {
    id: "tsiouri-ndtoungou",
    civility: "M.",
    lastName: "TSIOURI NDTOUNGOU",
    firstNames: "Thierry Landry",
    role: "PDG de CCLC S.A. et Coordonnateur Général du projet",
    group: "direction",
    summary:
      "Promoteur de CCLC, il conduit la stratégie de l’entreprise et assure la coordination générale du programme de 100 000 logements.",
    biography: [
      "Fondateur et promoteur de CCLC, M. TSIOURI NDTOUNGOU Thierry Landry est à l’origine de l’entreprise, créée en 2018 sous la forme d’une structure entrepreneuriale intervenant dans la construction de bâtiments, les marchés publics et la fourniture de matériels, de machines et d’engins.",
      "Sous sa direction, l’entreprise a évolué vers le statut de Société Anonyme afin de renforcer sa structuration juridique, organisationnelle et financière. Il assure aujourd’hui la direction de CCLC S.A. et la coordination générale du projet présidentiel de construction de 100 000 logements sociaux.",
    ],
    responsibilities: [
      "Direction générale de CCLC S.A.",
      "Coordination générale du programme",
      "Pilotage stratégique et relations institutionnelles",
    ],
    photo: media.leaders.tsiouri,
    photoFull: media.leaders.tsiouriFull,
  },
  {
    id: "bahana",
    civility: "M.",
    lastName: "BAHANA",
    role: "Directeur Général Adjoint",
    group: "direction",
    summary:
      "Pionnier de la première heure, il coordonne la mise en œuvre stratégique et l’exécution opérationnelle du projet.",
    biography: [
      "Pionnier de la première heure, M. BAHANA coordonne la mise en œuvre stratégique et l’exécution opérationnelle du projet.",
    ],
    responsibilities: ["Mise en œuvre stratégique", "Exécution opérationnelle du projet"],
    photo: media.leaders.bahana,
  },
  {
    id: "owona",
    civility: "M.",
    lastName: "OWONA",
    role: "Expert Financier et Conseiller Stratégique",
    group: "expertise",
    summary:
      "Premier conseiller du PDG, il intervient dans l’architecture financière et l’ingénierie des projets.",
    biography: [
      "Premier conseiller du PDG, M. OWONA intervient dans l’architecture financière et l’ingénierie des projets.",
    ],
    responsibilities: ["Conseil stratégique auprès du PDG", "Architecture financière", "Ingénierie des projets"],
    photo: media.leaders.owona,
  },
  {
    id: "boutiba",
    civility: "M.",
    lastName: "BOUTIBA",
    role: "Expert Financier et Immobilier",
    group: "expertise",
    summary:
      "Il intervient dans la structuration financière, les opérations foncières et le développement immobilier.",
    biography: [
      "M. BOUTIBA intervient dans la structuration financière, les opérations foncières et le développement immobilier.",
    ],
    responsibilities: ["Structuration financière", "Opérations foncières", "Développement immobilier"],
    photo: media.leaders.boutiba,
  },
];

export function leaderFullName(l: Leader) {
  return [l.civility, l.lastName, l.firstNames].filter(Boolean).join(" ");
}

export function leaderInitials(l: Leader) {
  return l.lastName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
}
