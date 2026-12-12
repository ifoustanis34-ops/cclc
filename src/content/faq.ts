import type { Localized } from "@/i18n/config";
import type { FaqItem } from "@/components/ui/Faq";

/**
 * Questions fréquentes des futurs acquéreurs.
 * Réponses factuelles : aucune condition, aucun prix ni délai n'est inventé.
 * Les liens sont des chemins de route (version française) : ils sont localisés à l'affichage.
 */
export const buyerFaq: Localized<FaqItem[]> = {
  fr: [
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
  ],
  en: [
    {
      question: "How can I buy a home through the 100,000-home programme in Cameroon?",
      answer:
        "The purchase terms (eligibility criteria, required documents, timetable) will be officially published by CCLC S.A. You can already register your interest through the contact form or on WhatsApp to be informed when applications open.",
      link: { href: "/contact", label: "Register your interest with CCLC S.A." },
    },
    {
      question: "Will the homes be delivered turnkey?",
      answer:
        "Yes, this is one of the programme’s principles: building on secure, serviced land, then handing over finished, ready-to-live-in homes to buyers. The homes presented on this website are, at this stage, part of the project and have not yet been built.",
    },
    {
      question: "Can civil servants and salaried employees access a home?",
      answer:
        "Improving access to housing for civil servants and salaried employees is one of the programme’s ambitions, with purchase options suited to income. Precise criteria will be announced when the official terms are published.",
    },
    {
      question: "Can members of the Cameroonian diaspora buy a home?",
      answer:
        "Supporting the diaspora is one of the programme’s ambitions, so that Cameroonians living abroad can buy a home in Cameroon securely. Remote procedures will be specified together with the official terms.",
      link: { href: "/contact", label: "Ask a question from abroad" },
    },
    {
      question: "What mortgage solutions are planned?",
      answer:
        "Several mechanisms are under consideration: mortgage loans under banking agreements, a potential role for Crédit Foncier du Cameroun (CFC), rent-to-own schemes and repayments suited to income. Not all of these mechanisms have yet been formalised or become operational.",
      link: { href: "/financement", label: "See the financing model" },
    },
    {
      question: "What are the prices and floor areas of the homes?",
      answer:
        "Unit types, floor areas and prices have not yet been published. They will be announced once officially approved by CCLC S.A. Any price information circulating through other channels should be checked with CCLC S.A.",
    },
    {
      question: "Where will the homes be built?",
      answer:
        "The programme plans to deploy in Yaoundé in particular. The precise location of the land will be shown on the official site map, once approved.",
      link: { href: "/notre-projet#terrains", label: "Land and urban development" },
    },
  ],
};
