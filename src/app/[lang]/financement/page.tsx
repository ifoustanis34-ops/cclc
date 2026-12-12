import type { Metadata } from "next";
import { Handshake, ShieldCheck } from "lucide-react";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { getLinks } from "@/content/links";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Notice, Section, SectionHeading, StatusBadge } from "@/components/ui/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { WhatsAppButton } from "@/components/ui/whatsapp";
import { FinancialPartner } from "@/components/home/FinancialPartner";
import { AcquisitionMechanisms, FinancingFlow } from "@/components/finance/FinancingDiagram";
import { CtaBand } from "@/components/home/CtaBand";
import type { InfoStatus } from "@/content/status";
import type { Localized } from "@/i18n/config";
import { resolveLocale, type LangParams } from "@/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("financing", await resolveLocale(params));
}

type Step = { title: string; text: string };

const copy: Localized<{
  hero: { eyebrow: string; title: string; intro: string; crumb: string };
  legend: { title: string; text: string; items: { status: InfoStatus; text: string }[] };
  partners: { eyebrow: string; title: string; intro: string; items: Step[]; note: string };
  architecture: { eyebrow: string; title: string; intro: string };
  acquisition: { eyebrow: string; title: string; intro: string };
  journey: { title: string; text: string; button: string; message: string; steps: Step[] };
  notice: string;
  cta: { title: string; text: string; message: string };
}> = {
  fr: {
    hero: {
      eyebrow: "Financement du programme immobilier de CCLC S.A.",
      title: "Un modèle de financement structuré autour du projet",
      intro:
        "Le programme repose sur une architecture de financement associant un partenaire financier, des mécanismes bancaires et des formules d’acquisition adaptées aux revenus des ménages.",
      crumb: "Financement",
    },
    legend: {
      title: "Lire les informations de cette page",
      text: "Par souci de transparence, chaque information est accompagnée de son statut réel. Toutes les conventions et tous les financements mentionnés ne sont pas, à ce jour, signés ni opérationnels.",
      items: [
        { status: "objectif", text: "Cible fixée par le programme." },
        { status: "estimation", text: "Montant prévisionnel, susceptible d’évoluer." },
        { status: "annonce", text: "Information rendue publique, non encore matérialisée." },
        { status: "envisage", text: "Mécanisme à l’étude, non encore conventionné." },
        { status: "realise", text: "Fait accompli et vérifiable." },
      ],
    },
    partners: {
      eyebrow: "Partenaires en discussion",
      title: "Un partenaire financier et un partenaire technique pressentis",
      intro:
        "Pour la mise en œuvre du programme, CCLC S.A. indique être en discussion avec deux partenaires étrangers. Leur identité et les modalités de leur intervention seront communiquées une fois les accords formalisés.",
      items: [
        {
          title: "Un partenaire financier anglo-américain",
          text: "Appelé à contribuer au financement de la mise en œuvre du programme.",
        },
        {
          title: "Un partenaire technique turc",
          text: "Appelé à apporter son expertise technique à la réalisation des logements.",
        },
      ],
      note: "Les modalités de ces partenariats sont en cours d’élaboration : aucune convention n’est signée à ce jour.",
    },
    architecture: {
      eyebrow: "Architecture du programme",
      title: "Du financement à la livraison des logements",
      intro:
        "Le partenaire financier accompagne CCLC S.A., qui coordonne l’aménagement des terrains et la construction des logements jusqu’à leur remise aux acquéreurs.",
    },
    acquisition: {
      eyebrow: "Accès à la propriété",
      title: "Des mécanismes d’acquisition adaptés aux revenus",
      intro:
        "Pour permettre au plus grand nombre de devenir propriétaire, plusieurs mécanismes de financement sont envisagés, en lien avec des établissements bancaires et financiers.",
    },
    journey: {
      title: "Parcours indicatif d’un acquéreur",
      text: "Les modalités précises (conditions d’éligibilité, pièces à fournir, calendrier) seront publiées officiellement par CCLC S.A.",
      button: "Me tenir informé",
      message:
        "Bonjour CCLC S.A., je souhaite être informé(e) des modalités d’acquisition et de financement des logements du programme de 100 000 logements.",
      steps: [
        { title: "Information", text: "Prise de connaissance du programme et des catégories de logements." },
        { title: "Constitution du dossier", text: "Dépôt des pièces justificatives selon les modalités qui seront publiées." },
        { title: "Choix de la formule", text: "Crédit immobilier, location-vente ou autre mécanisme disponible." },
        { title: "Validation du financement", text: "Étude du dossier par l’établissement concerné." },
        { title: "Remise des clés", text: "Livraison du logement clés en main." },
      ],
    },
    notice:
      "Les opérations financières du programme ont vocation à s’inscrire dans le respect de la réglementation en vigueur, notamment celle de la BEAC. Les montants et mécanismes présentés sur cette page sont communiqués à titre d’information et seront confirmés au fur et à mesure de la signature des conventions correspondantes.",
    cta: {
      title: "Institution financière, banque ou investisseur ?",
      text: "CCLC S.A. est ouverte aux échanges avec les partenaires souhaitant contribuer au financement du programme.",
      message:
        "Bonjour CCLC S.A., je représente une institution / un investisseur et je souhaite échanger au sujet du financement du programme de 100 000 logements.",
    },
  },
  en: {
    hero: {
      eyebrow: "Financing the CCLC S.A. housing programme",
      title: "A financing model structured around the project",
      intro:
        "The programme relies on a financing structure combining a financial partner, banking mechanisms and purchase schemes suited to household incomes.",
      crumb: "Financing",
    },
    legend: {
      title: "How to read this page",
      text: "For transparency, each piece of information is shown with its actual status. Not all of the agreements and financing mentioned have been signed or are operational to date.",
      items: [
        { status: "objectif", text: "Target set by the programme." },
        { status: "estimation", text: "Provisional amount, subject to change." },
        { status: "annonce", text: "Made public, not yet materialised." },
        { status: "envisage", text: "Mechanism under study, no agreement yet." },
        { status: "realise", text: "Completed and verifiable." },
      ],
    },
    partners: {
      eyebrow: "Partners in discussion",
      title: "A prospective financial partner and technical partner",
      intro:
        "For the implementation of the programme, CCLC S.A. states that it is in discussion with two foreign partners. Their identity and the terms of their involvement will be announced once the agreements are formalised.",
      items: [
        {
          title: "An Anglo-American financial partner",
          text: "Expected to contribute to financing the implementation of the programme.",
        },
        {
          title: "A Turkish technical partner",
          text: "Expected to provide technical expertise for building the homes.",
        },
      ],
      note: "The terms of these partnerships are currently being worked out: no agreement has been signed to date.",
    },
    architecture: {
      eyebrow: "Programme structure",
      title: "From financing to the delivery of homes",
      intro:
        "The financial partner supports CCLC S.A., which coordinates land development and construction of the homes until they are handed over to buyers.",
    },
    acquisition: {
      eyebrow: "Access to home ownership",
      title: "Purchase schemes suited to incomes",
      intro:
        "To allow as many people as possible to become homeowners, several financing mechanisms are under consideration, in partnership with banks and financial institutions.",
    },
    journey: {
      title: "Indicative buyer journey",
      text: "The precise terms (eligibility conditions, required documents, timetable) will be officially published by CCLC S.A.",
      button: "Keep me informed",
      message:
        "Hello CCLC S.A., I would like to be kept informed about the purchase and financing terms for homes in the 100,000-home programme.",
      steps: [
        { title: "Information", text: "Learning about the programme and the housing categories." },
        { title: "Application", text: "Submitting supporting documents according to the terms to be published." },
        { title: "Choice of scheme", text: "Mortgage, rent-to-own or another available mechanism." },
        { title: "Financing approval", text: "Review of the application by the institution concerned." },
        { title: "Handover of keys", text: "Delivery of the turnkey home." },
      ],
    },
    notice:
      "The programme’s financial operations are intended to comply with applicable regulations, in particular those of the BEAC. The amounts and mechanisms presented on this page are provided for information and will be confirmed as the corresponding agreements are signed.",
    cta: {
      title: "Financial institution, bank or investor?",
      text: "CCLC S.A. is open to discussions with partners wishing to contribute to financing the programme.",
      message:
        "Hello CCLC S.A., I represent an institution / an investor and would like to discuss financing for the 100,000-home programme.",
    },
  },
};

export default async function FinancingPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const t = copy[locale];
  const links = getLinks(locale);

  return (
    <>
      <JsonLd data={webPageJsonLd("financing", locale)} />
      <PageHero
        locale={locale}
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        breadcrumb={[{ name: t.hero.crumb, path: "/financement" }]}
      />

      {/* Légende de statuts */}
      <Section tone="paper" className="py-14! sm:py-16!">
        <Container>
          <Reveal className="rounded-sm border border-line bg-white p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-forest-600" strokeWidth={1.5} />
              <div>
                <h2 className="text-base font-bold">{t.legend.title}</h2>
                <p className="mt-1 text-sm text-muted">{t.legend.text}</p>
              </div>
            </div>
            <ul className="mt-6 grid gap-4 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-5">
              {t.legend.items.map((s) => (
                <li key={s.status}>
                  <StatusBadge status={s.status} locale={locale} />
                  <p className="mt-2 text-xs leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>

      <FinancialPartner locale={locale} withCta={false} />

      {/* Partenaires en discussion (présentation générale de CCLC S.A.) */}
      <Section tone="white" id="partenaires" aria-labelledby="partenaires-title" className="scroll-mt-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionHeading eyebrow={t.partners.eyebrow} title={<span id="partenaires-title">{t.partners.title}</span>} intro={t.partners.intro} />
            </Reveal>
            <div className="lg:col-span-7">
              <RevealGroup className="grid gap-6 sm:grid-cols-2">
                {t.partners.items.map((p) => (
                  <RevealItem key={p.title} className="flex flex-col rounded-sm border border-line bg-paper p-7">
                    <div className="flex items-start justify-between gap-4">
                      <Handshake aria-hidden className="size-6 text-forest-600" strokeWidth={1.5} />
                      <StatusBadge status="envisage" locale={locale} />
                    </div>
                    <h3 className="mt-5 text-lg font-bold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                  </RevealItem>
                ))}
              </RevealGroup>
              <Notice className="mt-6">{t.partners.note}</Notice>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="sand" aria-labelledby="architecture-title">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={t.architecture.eyebrow}
              title={<span id="architecture-title">{t.architecture.title}</span>}
              intro={t.architecture.intro}
            />
          </Reveal>
          <Reveal className="mt-12">
            <FinancingFlow locale={locale} />
          </Reveal>
        </Container>
      </Section>

      <Section tone="white" aria-labelledby="acquisition-title">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={t.acquisition.eyebrow}
              title={<span id="acquisition-title">{t.acquisition.title}</span>}
              intro={t.acquisition.intro}
            />
          </Reveal>
          <Reveal className="mt-12">
            <AcquisitionMechanisms locale={locale} />
          </Reveal>

          <div className="mt-20 grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h3 className="text-2xl font-bold">{t.journey.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t.journey.text}</p>
              <WhatsAppButton locale={locale} className="mt-8" label={t.journey.button} message={t.journey.message} />
            </Reveal>
            <div className="lg:col-span-8">
              <ol className="relative border-l border-line-strong">
                {t.journey.steps.map((j, i) => (
                  <li key={j.title} className="relative pb-8 pl-8 last:pb-0">
                    <span className="absolute top-0 -left-[13px] flex size-[26px] items-center justify-center rounded-full bg-forest-700 font-display text-[0.6875rem] font-bold text-white ring-4 ring-white">
                      {i + 1}
                    </span>
                    <Reveal delay={i * 0.06}>
                      <p className="font-display font-bold">{j.title}</p>
                      <p className="mt-1 text-sm text-muted">{j.text}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="paper" className="py-14! sm:py-16!">
        <Container>
          <Notice>{t.notice}</Notice>
        </Container>
      </Section>

      <RelatedLinks locale={locale} items={[links.faq, links.housing, links.project]} tone="white" />
      <CtaBand locale={locale} title={t.cta.title} text={t.cta.text} whatsappMessage={t.cta.message} />
    </>
  );
}
