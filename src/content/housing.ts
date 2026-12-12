import type { Localized } from "@/i18n/config";

/**
 * Catégories de logements.
 * IMPORTANT : aucun prix ni aucune superficie n'est indiqué tant qu'ils ne sont pas
 * officiellement validés par CCLC S.A. Les caractéristiques ci-dessous sont qualitatives.
 */
export type HousingSlug = "sociaux-economiques" | "moyen-standing" | "haut-standing-luxe" | "super-luxe-hyper-luxe";

export type HousingCategory = {
  slug: HousingSlug;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  audience: string;
  features: string[];
};

export const housingCategories: Localized<HousingCategory[]> = {
  fr: [
    {
      slug: "sociaux-economiques",
      index: "01",
      title: "Logements sociaux et économiques",
      shortTitle: "Sociaux et économiques",
      summary: "Le cœur du programme : des logements décents et accessibles pour le plus grand nombre de ménages.",
      description:
        "Cette catégorie constitue le fondement du programme « Un Camerounais, un logement ». Elle vise à permettre aux ménages à revenus modestes et intermédiaires d’accéder à un logement sécurisé, viabilisé et livré clés en main, avec des modalités d’acquisition adaptées à leurs capacités de remboursement.",
      audience: "Ménages à revenus modestes et intermédiaires, fonctionnaires, salariés.",
      features: ["Logement sécurisé sur foncier viabilisé", "Livraison clés en main", "Modalités d’acquisition adaptées aux revenus"],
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
  ],
  en: [
    {
      slug: "sociaux-economiques",
      index: "01",
      title: "Social and affordable housing",
      shortTitle: "Social and affordable",
      summary: "The heart of the programme: decent, affordable homes for as many households as possible.",
      description:
        "This category is the foundation of the “One Cameroonian, one home” programme. It aims to give low- and middle-income households access to secure, serviced, turnkey homes, with purchase terms suited to their repayment capacity.",
      audience: "Low- and middle-income households, civil servants, salaried employees.",
      features: ["Secure home on serviced land", "Turnkey delivery", "Purchase terms suited to income"],
    },
    {
      slug: "moyen-standing",
      index: "02",
      title: "Mid-range housing",
      shortTitle: "Mid-range",
      summary: "Comfortable homes for managers, professionals and growing families.",
      description:
        "Mid-range housing meets the expectations of households looking for more space and comfort, in developed and equipped neighbourhoods, while keeping home ownership within reach.",
      audience: "Managers, professionals, families, diaspora.",
      features: ["Developed, equipped neighbourhoods", "Quality finishes", "Support throughout the purchase"],
    },
    {
      slug: "haut-standing-luxe",
      index: "03",
      title: "High-end and luxury",
      shortTitle: "High-end and luxury",
      summary: "Residences with superior specifications, designed for a discerning clientele.",
      description:
        "High-end and luxury homes offer superior specifications, careful architectural design and a high-quality residential environment within the programme’s developed sites.",
      audience: "Senior executives, investors, diaspora.",
      features: ["Careful architectural design", "Superior specifications", "High-quality residential environment"],
    },
    {
      slug: "super-luxe-hyper-luxe",
      index: "04",
      title: "Super-luxury and ultra-luxury",
      shortTitle: "Super- and ultra-luxury",
      summary: "Exceptional properties built to the highest standards.",
      description:
        "The super-luxury and ultra-luxury segment is aimed at buyers seeking exceptional properties, designed to the highest standards of architecture, materials and services.",
      audience: "Investors, international clients, diaspora.",
      features: ["Exceptional properties", "Premium materials and fittings", "Dedicated residential services"],
    },
  ],
};

export const housingPendingNote: Localized<string> = {
  fr: "Typologies, superficies, prix et conditions d’acquisition seront communiqués après validation officielle par CCLC S.A.",
  en: "Unit types, floor areas, prices and purchase terms will be published once officially approved by CCLC S.A.",
};
