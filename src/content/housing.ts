/**
 * Catégories de logements.
 * IMPORTANT : aucun prix ni aucune superficie n'est indiqué tant qu'ils ne sont pas
 * officiellement validés par CCLC S.A. Les caractéristiques ci-dessous sont qualitatives.
 */
export type HousingCategory = {
  slug: "sociaux-economiques" | "moyen-standing" | "haut-standing-luxe" | "super-luxe-hyper-luxe";
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  audience: string;
  features: string[];
};

export const housingCategories: HousingCategory[] = [
  {
    slug: "sociaux-economiques",
    index: "01",
    title: "Logements sociaux et économiques",
    shortTitle: "Sociaux et économiques",
    summary: "Le cœur du programme : des logements décents et accessibles pour le plus grand nombre de ménages.",
    description:
      "Cette catégorie constitue le fondement du programme « Un Camerounais, un logement ». Elle vise à permettre aux ménages à revenus modestes et intermédiaires d’accéder à un logement sécurisé, viabilisé et livré clés en main, avec des modalités d’acquisition adaptées à leurs capacités de remboursement.",
    audience: "Ménages à revenus modestes et intermédiaires, fonctionnaires, salariés.",
    features: [
      "Logement sécurisé sur foncier viabilisé",
      "Livraison clés en main",
      "Modalités d’acquisition adaptées aux revenus",
    ],
  },
  {
    slug: "moyen-standing",
    index: "02",
    title: "Moyen standing",
    shortTitle: "Moyen standing",
    summary: "Des logements confortables pour les cadres, professions intermédiaires et familles en croissance.",
    description:
      "Le moyen standing répond aux attentes des ménages qui recherchent davantage d’espace et de confort, dans des quartiers aménagés et équipés, tout en restant dans une logique d’accession à la propriété maîtrisée.",
    audience: "Cadres, professions intermédiaires, familles, diaspora.",
    features: ["Quartiers aménagés et équipés", "Finitions de qualité", "Accompagnement à l’acquisition"],
  },
  {
    slug: "haut-standing-luxe",
    index: "03",
    title: "Haut standing et luxe",
    shortTitle: "Haut standing et luxe",
    summary: "Des résidences aux prestations supérieures, pensées pour une clientèle exigeante.",
    description:
      "Les logements de haut standing et de luxe proposent des prestations supérieures, une conception architecturale soignée et un environnement résidentiel de qualité, au sein des sites aménagés du programme.",
    audience: "Cadres supérieurs, investisseurs, diaspora.",
    features: ["Conception architecturale soignée", "Prestations supérieures", "Environnement résidentiel de qualité"],
  },
  {
    slug: "super-luxe-hyper-luxe",
    index: "04",
    title: "Super luxe et hyper luxe",
    shortTitle: "Super luxe et hyper luxe",
    summary: "Des réalisations d’exception aux standards les plus élevés.",
    description:
      "Le segment super luxe et hyper luxe s’adresse à une clientèle recherchant des biens d’exception, conçus selon les standards les plus élevés en matière d’architecture, de matériaux et de services.",
    audience: "Investisseurs, clientèle internationale, diaspora.",
    features: ["Biens d’exception", "Matériaux et équipements haut de gamme", "Services résidentiels dédiés"],
  },
];

export const housingPendingNote =
  "Typologies, superficies, prix et conditions d’acquisition seront communiqués après validation officielle par CCLC S.A.";
