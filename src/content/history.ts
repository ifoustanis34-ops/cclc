/** Chronologie de CCLC — contenu à faire valider par CCLC S.A. avant publication. */
export type Milestone = {
  period: string;
  title: string;
  text: string;
  items?: string[];
  note?: string;
};

export const milestones: Milestone[] = [
  {
    period: "2018",
    title: "Les débuts",
    text: "CCLC démarre sous la forme d’une petite structure entrepreneuriale. L’entreprise développe ses premières activités dans plusieurs domaines complémentaires.",
    items: [
      "Construction de bâtiments",
      "Marchés publics",
      "Fourniture de matériels",
      "Fourniture de machines et d’engins",
    ],
  },
  {
    period: "Premières expériences",
    title: "Un parcours au contact des grands acteurs",
    text: "Au fil de ses premières années, CCLC a acquis une expérience de terrain à travers des interventions et des coopérations impliquant différents acteurs et projets.",
    items: [
      "MAGZI",
      "Complexe d’Olembé",
      "Arab Contractors",
      "Samcrete",
      "Mapiti Group",
      "Shelter Afrique",
      "Projets de logements sociaux à Batouri",
    ],
    note: "Expériences et coopérations mentionnées dans le parcours de l’entreprise. Ces organisations ne sont pas présentées comme des partenaires contractuels actuels de CCLC S.A.",
  },
  {
    period: "2022 – 2024",
    title: "La transformation en Société Anonyme",
    text: "CCLC opère sa mutation vers le statut de Société Anonyme. Cette évolution traduit la volonté de renforcer la structuration juridique, organisationnelle et financière de l’entreprise, afin de porter des projets d’envergure nationale.",
  },
  {
    period: "Aujourd’hui",
    title: "Porteur du programme 100 000 logements",
    text: "CCLC S.A. porte le projet présidentiel de construction de 100 000 logements sociaux au Cameroun, sous la coordination générale de son PDG.",
  },
];

export const values = [
  { title: "Transparence", text: "Communiquer chaque information selon son statut réel : objectif, annonce, projet ou réalisation." },
  { title: "Rigueur", text: "Structurer chaque opération sur les plans juridique, technique et financier." },
  { title: "Engagement national", text: "Contribuer à l’amélioration durable des conditions de logement des Camerounais." },
  { title: "Durabilité", text: "Construire des logements et des quartiers conçus pour durer et pour être transmis." },
];
