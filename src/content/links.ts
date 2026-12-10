/**
 * MAILLAGE INTERNE
 * Bibliothèque de liens contextuels. Les ancres sont descriptives (jamais « cliquez ici »)
 * et reprennent les expressions ciblées par la page de destination.
 */
export type InternalLink = { href: string; label: string; text: string };

export const links = {
  project: {
    href: "/notre-projet",
    label: "Le projet de 100 000 logements au Cameroun",
    text: "Origine, ambition et déploiement du programme, notamment à Yaoundé.",
  },
  land: {
    href: "/notre-projet#terrains",
    label: "Terrains et développement urbain à Yaoundé",
    text: "Emprise foncière évoquée et approche d’aménagement des sites.",
  },
  housing: {
    href: "/nos-logements",
    label: "Les catégories de logements",
    text: "Du logement social et économique au haut standing, livrés clés en main.",
  },
  faq: {
    href: "/nos-logements#questions-frequentes",
    label: "Acheter un logement : questions fréquentes",
    text: "Fonctionnaires, salariés, diaspora : comment accéder à la propriété.",
  },
  financing: {
    href: "/financement",
    label: "Financement et crédit immobilier",
    text: "Partenariat annoncé avec Vitala Group, crédit immobilier et location-vente envisagés.",
  },
  governance: {
    href: "/gouvernance",
    label: "La gouvernance de CCLC S.A.",
    text: "Le promoteur, la direction générale et les experts du projet.",
  },
  promoter: {
    href: "/gouvernance#tsiouri-ndtoungou",
    label: "Le promoteur de CCLC S.A.",
    text: "M. TSIOURI NDTOUNGOU Thierry Landry, PDG et Coordonnateur Général du projet.",
  },
  about: {
    href: "/a-propos",
    label: "L’histoire de CCLC S.A.",
    text: "De la structure entrepreneuriale de 2018 à la Société Anonyme.",
  },
  news: {
    href: "/actualites",
    label: "Actualités et articles",
    text: "Les communications officielles et les articles sur le logement au Cameroun.",
  },
  contact: {
    href: "/contact",
    label: "Contacter CCLC S.A.",
    text: "Formulaire de contact et WhatsApp officiel.",
  },
  home: {
    href: "/",
    label: "Accueil — Un Camerounais, un logement",
    text: "Le programme en quelques repères : chiffres clés, vision et responsables.",
  },
} satisfies Record<string, InternalLink>;
