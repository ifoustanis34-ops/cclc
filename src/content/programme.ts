import type { InfoStatus } from "./status";

/* ------------------------------------------------------------------------- */
/* Chiffres clés — données communiquées dans le cadre du projet               */
/* ------------------------------------------------------------------------- */
export type KeyFigure = {
  value: number;
  /** Valeur de départ du compteur animé. */
  from?: number;
  /** Formatage avec séparateur de milliers. */
  grouped?: boolean;
  unit?: string;
  label: string;
  status: InfoStatus;
};

export const keyFigures: KeyFigure[] = [
  { value: 100000, grouped: true, label: "Logements visés par le programme.", status: "objectif" },
  { value: 10, unit: "milliards USD", label: "Coût prévisionnel global du programme.", status: "estimation" },
  {
    value: 870,
    unit: "millions USD",
    label: "Première tranche de financement évoquée en 2025 avec Vitala Group.",
    status: "annonce",
  },
  { value: 2027, from: 2018, label: "Horizon fixé pour la concrétisation visible sur le terrain.", status: "horizon" },
];

export const keyFiguresDisclaimer =
  "Données communiquées dans le cadre du projet. Elles ne constituent ni des financements effectivement décaissés, ni des réalisations déjà accomplies.";

/* ------------------------------------------------------------------------- */
/* Piliers du programme                                                        */
/* ------------------------------------------------------------------------- */
export const programmePillars = [
  {
    key: "deficit",
    title: "Répondre au déficit de logements",
    text: "Le Cameroun fait face à un besoin important en logements décents, en particulier dans les grandes villes. Le programme entend apporter une réponse structurée et à grande échelle.",
  },
  {
    key: "propriete",
    title: "Faciliter l’accès à la propriété",
    text: "Permettre aux ménages camerounais de devenir propriétaires grâce à des formules d’acquisition adaptées à leurs revenus.",
  },
  {
    key: "foncier",
    title: "Sécuriser le foncier",
    text: "Bâtir sur des terrains dont la situation juridique est sécurisée, condition essentielle d’une propriété durable et transmissible.",
  },
  {
    key: "viabilisation",
    title: "Viabiliser les terrains",
    text: "Aménager les sites en amont : voiries, réseaux d’eau et d’électricité, assainissement, pour des quartiers fonctionnels dès leur livraison.",
  },
  {
    key: "revenus",
    title: "Construire pour tous les revenus",
    text: "Proposer des logements adaptés aux différents niveaux de revenus, du logement social et économique jusqu’aux gammes supérieures.",
  },
  {
    key: "cles",
    title: "Livrer clés en main",
    text: "Remettre aux acquéreurs des logements achevés, prêts à être habités, dans des quartiers aménagés.",
  },
] as const;

/* ------------------------------------------------------------------------- */
/* Vision et ambition                                                          */
/* ------------------------------------------------------------------------- */
export const ambitions = [
  { key: "deficit", title: "Réduire le déficit de logements", text: "Augmenter durablement l’offre de logements décents." },
  { key: "propriete", title: "Faciliter l’accès à la propriété", text: "Ouvrir la propriété au plus grand nombre de ménages." },
  { key: "infra", title: "Développer des infrastructures modernes", text: "Des quartiers équipés, viabilisés et pensés pour durer." },
  {
    key: "fonctionnaires",
    title: "Loger fonctionnaires et salariés",
    text: "Favoriser l’accès au logement des agents publics et des salariés.",
  },
  { key: "diaspora", title: "Accompagner la diaspora", text: "Offrir aux Camerounais de l’étranger un projet d’acquisition sécurisé au pays." },
  { key: "urbain", title: "Participer au développement urbain", text: "Contribuer à une croissance urbaine ordonnée et planifiée." },
] as const;

/* ------------------------------------------------------------------------- */
/* Notre projet — données foncières et cadrage                                */
/* ------------------------------------------------------------------------- */
export const projectLandFigures: { value: string; unit: string; label: string; status: InfoStatus }[] = [
  { value: "10 000", unit: "hectares", label: "Emprise foncière globale évoquée pour le programme.", status: "evoque" },
  { value: "≈ 400", unit: "hectares", label: "Première assiette foncière évoquée.", status: "evoque" },
  {
    value: "≈ 14 500",
    unit: "logements",
    label: "Capacité envisagée sur cette première emprise.",
    status: "envisage",
  },
];

/* ------------------------------------------------------------------------- */
/* Partenaire financier                                                        */
/* ------------------------------------------------------------------------- */
export const financialPartner = {
  name: "Vitala Group",
  ceo: "Dr Wolf Volgan",
  ceoTitle: "CEO de Vitala Group",
  firstTranche: "870 millions USD",
  totalCost: "10 milliards USD",
};
