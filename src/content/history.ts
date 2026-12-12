import type { Localized } from "@/i18n/config";

/** Chronologie de CCLC — contenu à faire valider par CCLC S.A. avant publication. */
export type Milestone = {
  id: string;
  period: string;
  title: string;
  text: string;
  items?: string[];
  note?: string;
};

export const milestones: Localized<Milestone[]> = {
  fr: [
    {
      id: "debuts",
      period: "2018",
      title: "Les débuts",
      text: "CCLC démarre sous la forme d’une petite structure entrepreneuriale. L’entreprise développe ses premières activités dans plusieurs domaines complémentaires.",
      items: ["Construction de bâtiments", "Marchés publics", "Fourniture de matériels", "Fourniture de machines et d’engins"],
    },
    {
      id: "experiences",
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
      id: "sa",
      period: "2022 – 2025",
      title: "La transformation en Société Anonyme",
      text: "CCLC opère sa mutation vers le statut de Société Anonyme, immatriculée au RCCM de Yaoundé en avril 2025. Cette évolution traduit la volonté de renforcer la structuration juridique, organisationnelle et financière de l’entreprise, afin de porter des projets d’envergure nationale.",
    },
    {
      id: "aujourdhui",
      period: "Aujourd’hui",
      title: "Porteur du programme 100 000 logements",
      text: "CCLC S.A. porte le projet présidentiel de construction de 100 000 logements sociaux au Cameroun, sous la coordination générale de son PDG.",
    },
  ],
  en: [
    {
      id: "debuts",
      period: "2018",
      title: "The beginnings",
      text: "CCLC started out as a small entrepreneurial business, developing its first activities across several complementary fields.",
      items: ["Building construction", "Public procurement", "Supply of materials", "Supply of machinery and equipment"],
    },
    {
      id: "experiences",
      period: "Early experience",
      title: "Working alongside major players",
      text: "During its early years, CCLC gained hands-on experience through assignments and cooperation involving various organisations and projects.",
      items: [
        "MAGZI",
        "Olembé Complex",
        "Arab Contractors",
        "Samcrete",
        "Mapiti Group",
        "Shelter Afrique",
        "Social housing projects in Batouri",
      ],
      note: "Experience and cooperation mentioned in the company’s track record. These organisations are not presented as current contractual partners of CCLC S.A.",
    },
    {
      id: "sa",
      period: "2022 – 2025",
      title: "Becoming a public limited company",
      text: "CCLC converted into a Société Anonyme (public limited company), registered with the Yaoundé Trade and Personal Property Credit Register (RCCM) in April 2025. This step reflects the company’s determination to strengthen its legal, organisational and financial structure in order to carry projects of national scale.",
    },
    {
      id: "aujourdhui",
      period: "Today",
      title: "Leading the 100,000-home programme",
      text: "CCLC S.A. leads the presidential project to build 100,000 social housing units in Cameroon, under the overall coordination of its Chairman and CEO.",
    },
  ],
};

type Value = { title: string; text: string };

export const values: Localized<Value[]> = {
  fr: [
    { title: "Transparence", text: "Communiquer chaque information selon son statut réel : objectif, annonce, projet ou réalisation." },
    { title: "Rigueur", text: "Structurer chaque opération sur les plans juridique, technique et financier." },
    { title: "Engagement national", text: "Contribuer à l’amélioration durable des conditions de logement des Camerounais." },
    { title: "Durabilité", text: "Construire des logements et des quartiers conçus pour durer et pour être transmis." },
  ],
  en: [
    { title: "Transparency", text: "Communicating every piece of information according to its actual status: target, announcement, project or completed work." },
    { title: "Rigour", text: "Structuring every operation from a legal, technical and financial standpoint." },
    { title: "National commitment", text: "Contributing to a lasting improvement in housing conditions for Cameroonians." },
    { title: "Sustainability", text: "Building homes and neighbourhoods designed to last and to be passed on." },
  ],
};
