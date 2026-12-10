import type { FaqItem } from "@/components/ui/Faq";

/**
 * Questions fréquentes des futurs acquéreurs.
 * Réponses factuelles : aucune condition, aucun prix ni délai n'est inventé.
 * À enrichir dès que CCLC S.A. publie les modalités officielles.
 */
export const buyerFaq: FaqItem[] = [
  {
    question: "Comment acheter une maison dans le cadre du programme de 100 000 logements au Cameroun ?",
    answer:
      "Les modalités d’acquisition (conditions d’éligibilité, pièces à fournir, calendrier) seront publiées officiellement par CCLC S.A. Vous pouvez dès à présent vous faire connaître via le formulaire de contact ou sur WhatsApp afin d’être informé de l’ouverture des procédures.",
    link: { href: "/contact", label: "Se faire connaître auprès de CCLC S.A." },
  },
  {
    question: "Les logements seront-ils livrés clés en main ?",
    answer:
      "Oui, c’est l’un des principes du programme : construire sur des terrains sécurisés et viabilisés, puis remettre aux acquéreurs des logements achevés, prêts à être habités. Les logements présentés sur ce site relèvent à ce stade du projet et ne sont pas encore construits.",
  },
  {
    question: "Les fonctionnaires et les salariés peuvent-ils accéder à un logement ?",
    answer:
      "Favoriser l’accès au logement des fonctionnaires et des salariés figure parmi les ambitions du programme, avec des formules d’acquisition adaptées aux revenus. Les critères précis seront communiqués lors de la publication des modalités officielles.",
  },
  {
    question: "Les Camerounais de la diaspora peuvent-ils acquérir un logement ?",
    answer:
      "Accompagner la diaspora est l’une des ambitions du programme, afin de permettre aux Camerounais de l’étranger de mener un projet d’acquisition sécurisé au pays. Les démarches à distance seront précisées avec les modalités officielles.",
    link: { href: "/contact", label: "Poser une question depuis l’étranger" },
  },
  {
    question: "Quelles solutions de crédit immobilier sont prévues ?",
    answer:
      "Plusieurs mécanismes sont envisagés : crédit immobilier dans le cadre de conventions bancaires, rôle potentiel du Crédit Foncier du Cameroun (CFC), location-vente et remboursements adaptés aux revenus. Ces mécanismes ne sont pas encore tous conventionnés ni opérationnels.",
    link: { href: "/financement", label: "Voir le modèle de financement" },
  },
  {
    question: "Quels sont les prix et les superficies des logements ?",
    answer:
      "Les typologies, superficies et prix n’ont pas encore été publiés. Ils seront communiqués après validation officielle par CCLC S.A. Toute information de prix circulant par d’autres canaux doit être vérifiée auprès de CCLC S.A.",
  },
  {
    question: "Où seront construits les logements ?",
    answer:
      "Le programme prévoit un déploiement notamment à Yaoundé. La localisation précise des terrains sera présentée sur la carte officielle des sites, après validation.",
    link: { href: "/notre-projet#terrains", label: "Terrains et développement urbain" },
  },
];
