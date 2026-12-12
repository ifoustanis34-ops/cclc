import type { Locale, Localized } from "@/i18n/config";
import { media, type MediaImage } from "./media";

export type Leader = {
  id: string;
  civility: string;
  lastName: string;
  firstNames?: string;
  role: string;
  group: "direction" | "expertise" | "team";
  summary: string;
  biography: string[];
  responsibilities: string[];
  photo: MediaImage | null;
  photoFull?: MediaImage | null;
};

const withAlt = (img: MediaImage | null, alt: string): MediaImage | null => (img ? { ...img, alt } : null);

const photos = {
  tsiouri: { photo: media.leaders.tsiouri, photoFull: media.leaders.tsiouriFull },
  bana: { photo: media.leaders.bana },
  owona: { photo: media.leaders.owona },
  boutiba: { photo: media.leaders.boutiba },
};

/** Mêmes photographies, textes alternatifs en anglais. */
const photosEn = {
  tsiouri: {
    photo: withAlt(media.leaders.tsiouri, "Mr TSIOURI NDTOUNGOU Thierry Landry, Chairman and CEO of CCLC S.A."),
    photoFull: withAlt(
      media.leaders.tsiouriFull,
      "Mr TSIOURI NDTOUNGOU Thierry Landry, Chairman and CEO of CCLC S.A. and General Coordinator of the project, in his office",
    ),
  },
  bana: { photo: withAlt(media.leaders.bana, "Mr BANA Charles René, Deputy Managing Director of CCLC S.A.") },
  owona: { photo: media.leaders.owona },
  boutiba: { photo: media.leaders.boutiba },
};

const leadersByLocale: Localized<Leader[]> = {
  fr: [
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
      ...photos.tsiouri,
    },
    {
      id: "bana",
      civility: "M.",
      lastName: "BANA",
      firstNames: "Charles René",
      role: "Directeur Général Adjoint",
      group: "direction",
      summary: "Pionnier de la première heure, il coordonne la mise en œuvre stratégique et l’exécution opérationnelle du projet.",
      biography: ["Pionnier de la première heure, M. BANA coordonne la mise en œuvre stratégique et l’exécution opérationnelle du projet."],
      responsibilities: ["Mise en œuvre stratégique", "Exécution opérationnelle du projet"],
      ...photos.bana,
    },
    {
      id: "owona",
      civility: "M.",
      lastName: "OWONA",
      role: "Expert Financier et Conseiller Stratégique",
      group: "expertise",
      summary: "Premier conseiller du PDG, il intervient dans l’architecture financière et l’ingénierie des projets.",
      biography: ["Premier conseiller du PDG, M. OWONA intervient dans l’architecture financière et l’ingénierie des projets."],
      responsibilities: ["Conseil stratégique auprès du PDG", "Architecture financière", "Ingénierie des projets"],
      ...photos.owona,
    },
    {
      id: "boutiba",
      civility: "M.",
      lastName: "BOUTIBA",
      role: "Expert Financier et Immobilier",
      group: "expertise",
      summary: "Il intervient dans la structuration financière, les opérations foncières et le développement immobilier.",
      biography: ["M. BOUTIBA intervient dans la structuration financière, les opérations foncières et le développement immobilier."],
      responsibilities: ["Structuration financière", "Opérations foncières", "Développement immobilier"],
      ...photos.boutiba,
    },
  ],
  en: [
    {
      id: "tsiouri-ndtoungou",
      civility: "Mr",
      lastName: "TSIOURI NDTOUNGOU",
      firstNames: "Thierry Landry",
      role: "Chairman and CEO of CCLC S.A., General Coordinator of the project",
      group: "direction",
      summary:
        "Founder and promoter of CCLC, he leads the company’s strategy and provides overall coordination of the 100,000-home programme.",
      biography: [
        "Founder and promoter of CCLC, Mr TSIOURI NDTOUNGOU Thierry Landry created the company in 2018 as an entrepreneurial business active in building construction, public procurement and the supply of materials, machinery and equipment.",
        "Under his leadership, the company became a Société Anonyme (public limited company) to strengthen its legal, organisational and financial structure. He now heads CCLC S.A. and coordinates the presidential project to build 100,000 social housing units.",
      ],
      responsibilities: ["General management of CCLC S.A.", "Overall coordination of the programme", "Strategic direction and institutional relations"],
      ...photosEn.tsiouri,
    },
    {
      id: "bana",
      civility: "Mr",
      lastName: "BANA",
      firstNames: "Charles René",
      role: "Deputy Managing Director",
      group: "direction",
      summary: "One of the company’s earliest members, he coordinates the strategic implementation and operational delivery of the project.",
      biography: ["One of the company’s earliest members, Mr BANA coordinates the strategic implementation and operational delivery of the project."],
      responsibilities: ["Strategic implementation", "Operational delivery of the project"],
      ...photosEn.bana,
    },
    {
      id: "owona",
      civility: "Mr",
      lastName: "OWONA",
      role: "Financial Expert and Strategic Adviser",
      group: "expertise",
      summary: "Senior adviser to the Chairman and CEO, he works on the financial architecture and engineering of projects.",
      biography: ["Senior adviser to the Chairman and CEO, Mr OWONA works on the financial architecture and engineering of projects."],
      responsibilities: ["Strategic advice to the Chairman and CEO", "Financial architecture", "Project engineering"],
      ...photosEn.owona,
    },
    {
      id: "boutiba",
      civility: "Mr",
      lastName: "BOUTIBA",
      role: "Financial and Real Estate Expert",
      group: "expertise",
      summary: "He works on financial structuring, land operations and real estate development.",
      biography: ["Mr BOUTIBA works on financial structuring, land operations and real estate development."],
      responsibilities: ["Financial structuring", "Land operations", "Real estate development"],
      ...photosEn.boutiba,
    },
  ],
};


/** Équipe administrative (press-book officiel : « Notre équipe administrative »). Fonctions reprises du press-book. */
type TeamSeed = { id: string; key: keyof typeof media.leaders; civ: [string, string]; last: string; first?: string; role: [string, string] };
const team: TeamSeed[] = [
  { id: "anding-elingui", key: "anding", civ: ["Mme", "Ms"], last: "ANDING ELINGUI", first: "Gwladys Alida", role: ["Conseillère chargée de la Stratégie", "Strategy Adviser"] },
  { id: "ndzana", key: "ndzana", civ: ["M.", "Mr"], last: "NDZANA", first: "Joseph", role: ["Directeur des Affaires Juridiques et du Contentieux", "Director of Legal Affairs and Litigation"] },
  { id: "tahina-maminjanahary", key: "tahina", civ: ["M.", "Mr"], last: "TAHINA MAMINJANAHARY", first: "R.", role: ["Chef de Projets", "Project Manager"] },
  { id: "linant", key: "linant", civ: ["M.", "Mr"], last: "LINANT", first: "Eric", role: ["Directeur des Ventes et du Marketing", "Sales and Marketing Director"] },
  { id: "belinga-belinga", key: "belinga", civ: ["M.", "Mr"], last: "BELINGA BELINGA", first: "Philippe", role: ["Responsable des Opérations et des Relations Publiques", "Head of Operations and Public Relations"] },
  { id: "amayene-balondona", key: "amayene", civ: ["M.", "Mr"], last: "AMAYENE BALONDONA", first: "Jean Joël", role: ["Directeur Technique et des Opérations", "Technical and Operations Director"] },
  { id: "amougou-mba", key: "amougou", civ: ["M.", "Mr"], last: "AMOUGOU MBA", first: "Thomas Calvin", role: ["Directeur de la Logistique et des Transports", "Logistics and Transport Director"] },
  { id: "moussong", key: "moussong", civ: ["Mme", "Ms"], last: "MOUSSONG", first: "Syéphanie Laure", role: ["Attachée en Communication auprès du PDG", "Communications Officer to the Chairman and CEO"] },
];

const teamFor = (locale: Locale): Leader[] =>
  team.map((m) => {
    const i = locale === "en" ? 1 : 0;
    const img = media.leaders[m.key] as MediaImage | null;
    const name = [m.civ[i], m.last, m.first].filter(Boolean).join(" ");
    return {
      id: m.id,
      civility: m.civ[i],
      lastName: m.last,
      firstNames: m.first,
      role: m.role[i],
      group: "team" as const,
      summary: m.role[i],
      biography: [],
      responsibilities: [],
      photo: img ? { ...img, alt: locale === "en" ? `${name}, ${m.role[1]} of CCLC S.A.` : img.alt } : null,
    };
  });

export function getLeaders(locale: Locale): Leader[] {
  return [...leadersByLocale[locale], ...teamFor(locale)];
}

export function leaderFullName(l: Leader) {
  return [l.civility, l.lastName, l.firstNames].filter(Boolean).join(" ");
}

/** Nom sans civilité (données structurées). */
export function leaderPlainName(l: Leader) {
  return [l.lastName, l.firstNames].filter(Boolean).join(" ");
}
