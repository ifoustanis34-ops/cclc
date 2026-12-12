import type { Localized } from "@/i18n/config";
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

export const keyFigures: Localized<KeyFigure[]> = {
  fr: [
    { value: 100000, grouped: true, label: "Logements visés par le programme.", status: "objectif" },
    { value: 10, unit: "milliards USD", label: "Coût prévisionnel global du programme.", status: "estimation" },
    {
      value: 870,
      unit: "millions USD",
      label: "Première tranche de financement évoquée en 2025 avec Vitala Group.",
      status: "annonce",
    },
    { value: 2027, from: 2018, label: "Horizon fixé pour la concrétisation visible sur le terrain.", status: "horizon" },
  ],
  en: [
    { value: 100000, grouped: true, label: "Housing units targeted by the programme.", status: "objectif" },
    { value: 10, unit: "billion USD", label: "Overall provisional cost of the programme.", status: "estimation" },
    {
      value: 870,
      unit: "million USD",
      label: "First financing tranche mentioned in 2025 with Vitala Group.",
      status: "annonce",
    },
    { value: 2027, from: 2018, label: "Target horizon for visible progress on the ground.", status: "horizon" },
  ],
};

export const keyFiguresDisclaimer: Localized<string> = {
  fr: "Données communiquées dans le cadre du projet. Elles ne constituent ni des financements effectivement décaissés, ni des réalisations déjà accomplies.",
  en: "Figures communicated as part of the project. They represent neither funds actually disbursed nor work already completed.",
};

/* ------------------------------------------------------------------------- */
/* Piliers du programme                                                        */
/* ------------------------------------------------------------------------- */
type Pillar = { key: string; title: string; text: string };

export const programmePillars: Localized<Pillar[]> = {
  fr: [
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
  ],
  en: [
    {
      key: "deficit",
      title: "Addressing the housing shortage",
      text: "Cameroon faces a significant need for decent housing, particularly in its major cities. The programme aims to provide a structured, large-scale response.",
    },
    {
      key: "propriete",
      title: "Making home ownership accessible",
      text: "Enabling Cameroonian households to become homeowners through purchase options suited to their income.",
    },
    {
      key: "foncier",
      title: "Securing land tenure",
      text: "Building on land with a secure legal status, an essential condition for lasting, transferable ownership.",
    },
    {
      key: "viabilisation",
      title: "Servicing the land",
      text: "Preparing sites in advance — roads, water and electricity networks, sanitation — so that neighbourhoods are functional from handover.",
    },
    {
      key: "revenus",
      title: "Building for every income level",
      text: "Offering homes suited to different income levels, from social and affordable housing to higher-end ranges.",
    },
    {
      key: "cles",
      title: "Turnkey delivery",
      text: "Handing over finished, ready-to-live-in homes to buyers, in fully developed neighbourhoods.",
    },
  ],
};

/* ------------------------------------------------------------------------- */
/* Vision et ambition                                                          */
/* ------------------------------------------------------------------------- */
export type AmbitionKey = "deficit" | "propriete" | "infra" | "fonctionnaires" | "diaspora" | "urbain";
type Ambition = { key: AmbitionKey; title: string; text: string };

export const ambitions: Localized<Ambition[]> = {
  fr: [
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
  ],
  en: [
    { key: "deficit", title: "Reducing the housing shortage", text: "Sustainably increasing the supply of decent housing." },
    { key: "propriete", title: "Making ownership accessible", text: "Opening home ownership to as many households as possible." },
    { key: "infra", title: "Developing modern infrastructure", text: "Equipped, serviced neighbourhoods designed to last." },
    {
      key: "fonctionnaires",
      title: "Housing civil servants and employees",
      text: "Improving access to housing for public servants and salaried workers.",
    },
    { key: "diaspora", title: "Supporting the diaspora", text: "Offering Cameroonians abroad a secure way to buy a home in Cameroon." },
    { key: "urbain", title: "Contributing to urban development", text: "Supporting orderly, planned urban growth." },
  ],
};

/* ------------------------------------------------------------------------- */
/* Notre projet — données foncières et cadrage                                */
/* ------------------------------------------------------------------------- */
type LandFigure = { value: string; unit: string; label: string; status: InfoStatus };

export const projectLandFigures: Localized<LandFigure[]> = {
  fr: [
    { value: "10 000", unit: "hectares", label: "Emprise foncière globale évoquée pour le programme.", status: "evoque" },
    { value: "≈ 400", unit: "hectares", label: "Première assiette foncière évoquée.", status: "evoque" },
    { value: "≈ 14 500", unit: "logements", label: "Capacité envisagée sur cette première emprise.", status: "envisage" },
  ],
  en: [
    { value: "10,000", unit: "hectares", label: "Overall land area mentioned for the programme.", status: "evoque" },
    { value: "≈ 400", unit: "hectares", label: "First land parcel mentioned.", status: "evoque" },
    { value: "≈ 14,500", unit: "homes", label: "Capacity envisaged on this first parcel.", status: "envisage" },
  ],
};

/* ------------------------------------------------------------------------- */
/* Contexte national — d'après la présentation générale de CCLC S.A.          */
/* Sources citées dans le document : INS, Stratégie nationale de              */
/* développement 2020-2030 (SND30). Données de contexte, pas des résultats.   */
/* ------------------------------------------------------------------------- */
type ContextFigure = { value: string; label: string };

export const housingNeed: Localized<{ value: string; unit: string; label: string; cities: string[] }> = {
  fr: {
    value: "4 000 000",
    unit: "logements sociaux",
    label: "Besoin en logements sociaux sur l’ensemble du territoire, selon l’Institut national de la statistique (INS).",
    cities: ["Yaoundé", "Douala", "Maroua", "Garoua", "Kribi"],
  },
  en: {
    value: "4,000,000",
    unit: "social housing units",
    label: "Social housing need across the whole country, according to the National Institute of Statistics (NIS).",
    cities: ["Yaoundé", "Douala", "Maroua", "Garoua", "Kribi"],
  },
};

export const nationalContext: Localized<ContextFigure[]> = {
  fr: [
    { value: "27,9 millions", label: "d’habitants au Cameroun en 2022 (27 914 536)." },
    { value: "58,7 %", label: "taux d’urbanisation de la population totale en 2022." },
    { value: "16,4 millions", label: "de citadins en 2022, soit 53,6 % de la population urbaine de la CEMAC." },
    { value: "3,43 %", label: "croissance annuelle attendue de la population urbaine entre 2020 et 2025." },
    { value: "73 %", label: "part de la population urbaine attendue à l’horizon 2050." },
    { value: "+ de 40 %", label: "du PIB et 60 % des réserves de change de la zone CEMAC." },
  ],
  en: [
    { value: "27.9 million", label: "inhabitants in Cameroon in 2022 (27,914,536)." },
    { value: "58.7%", label: "urbanisation rate of the total population in 2022." },
    { value: "16.4 million", label: "urban residents in 2022, i.e. 53.6% of the CEMAC urban population." },
    { value: "3.43%", label: "expected annual growth of the urban population between 2020 and 2025." },
    { value: "73%", label: "expected share of the urban population by 2050." },
    { value: "Over 40%", label: "of CEMAC GDP and 60% of the region’s foreign exchange reserves." },
  ],
};

/** Orientations de la SND30 (point 919) en matière de logement — reformulation fidèle. */
export const snd30Measures: Localized<string[]> = {
  fr: [
    "l’aménagement et la mise à disposition de 10 000 hectares de parcelles constructibles sur l’ensemble du territoire, avec une responsabilisation accrue des collectivités territoriales ;",
    "l’intensification de la production et de la promotion des matériaux locaux ;",
    "la fixation de normes minimales de construction en milieu urbain ;",
    "la facilitation de l’accès au foncier et au crédit hypothécaire ;",
    "l’encouragement à la création de sociétés immobilières privées.",
  ],
  en: [
    "developing and providing 10,000 hectares of building plots across the country, with greater accountability of local authorities in their use;",
    "intensifying the production and promotion of local materials;",
    "setting minimum construction standards in urban areas;",
    "facilitating access to land and mortgage loans;",
    "encouraging the establishment of private real estate companies.",
  ],
};

/* ------------------------------------------------------------------------- */
/* Partenaire financier                                                        */
/* ------------------------------------------------------------------------- */
export const financialPartner: Localized<{
  name: string;
  ceo: string;
  ceoTitle: string;
  firstTranche: string;
  totalCost: string;
}> = {
  fr: {
    name: "Vitala Group",
    ceo: "Dr Wolf Volgan",
    ceoTitle: "CEO de Vitala Group",
    firstTranche: "870 millions USD",
    totalCost: "10 milliards USD",
  },
  en: {
    name: "Vitala Group",
    ceo: "Dr Wolf Volgan",
    ceoTitle: "CEO of Vitala Group",
    firstTranche: "USD 870 million",
    totalCost: "USD 10 billion",
  },
};
