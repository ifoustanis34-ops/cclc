import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { links } from "@/content/links";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Notice, Section, SectionHeading, StatusBadge } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { WhatsAppButton } from "@/components/ui/whatsapp";
import { FinancialPartner } from "@/components/home/FinancialPartner";
import { AcquisitionMechanisms, FinancingFlow } from "@/components/finance/FinancingDiagram";
import { CtaBand } from "@/components/home/CtaBand";
import type { InfoStatus } from "@/content/status";

export const metadata: Metadata = pageMetadata("financing");

const statusLegend: { status: InfoStatus; text: string }[] = [
  { status: "objectif", text: "Cible fixée par le programme." },
  { status: "estimation", text: "Montant prévisionnel, susceptible d’évoluer." },
  { status: "annonce", text: "Information rendue publique, non encore matérialisée." },
  { status: "envisage", text: "Mécanisme à l’étude, non encore conventionné." },
  { status: "realise", text: "Fait accompli et vérifiable." },
];

const journey = [
  { title: "Information", text: "Prise de connaissance du programme et des catégories de logements." },
  { title: "Constitution du dossier", text: "Dépôt des pièces justificatives selon les modalités qui seront publiées." },
  { title: "Choix de la formule", text: "Crédit immobilier, location-vente ou autre mécanisme disponible." },
  { title: "Validation du financement", text: "Étude du dossier par l’établissement concerné." },
  { title: "Remise des clés", text: "Livraison du logement clés en main." },
];

export default function FinancingPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd("financing")} />
      <PageHero
        eyebrow="Financement du programme immobilier de CCLC S.A."
        title="Un modèle de financement structuré autour du projet"
        intro="Le programme repose sur une architecture de financement associant un partenaire financier, des mécanismes bancaires et des formules d’acquisition adaptées aux revenus des ménages."
        breadcrumb={[{ name: "Financement", path: "/financement" }]}
      />

      {/* Légende de statuts */}
      <Section tone="paper" className="py-14! sm:py-16!">
        <Container>
          <Reveal className="rounded-sm border border-line bg-white p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-forest-600" strokeWidth={1.5} />
              <div>
                <h2 className="text-base font-bold">Lire les informations de cette page</h2>
                <p className="mt-1 text-sm text-muted">
                  Par souci de transparence, chaque information est accompagnée de son statut réel. Toutes les conventions
                  et tous les financements mentionnés ne sont pas, à ce jour, signés ni opérationnels.
                </p>
              </div>
            </div>
            <ul className="mt-6 grid gap-4 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-5">
              {statusLegend.map((s) => (
                <li key={s.status}>
                  <StatusBadge status={s.status} />
                  <p className="mt-2 text-xs leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>

      <FinancialPartner withCta={false} />

      <Section tone="sand" aria-labelledby="architecture-title">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Architecture du programme"
              title={<span id="architecture-title">Du financement à la livraison des logements</span>}
              intro="Le partenaire financier accompagne CCLC S.A., qui coordonne l’aménagement des terrains et la construction des logements jusqu’à leur remise aux acquéreurs."
            />
          </Reveal>
          <Reveal className="mt-12">
            <FinancingFlow />
          </Reveal>
        </Container>
      </Section>

      <Section tone="white" aria-labelledby="acquisition-title">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Accès à la propriété"
              title={<span id="acquisition-title">Des mécanismes d’acquisition adaptés aux revenus</span>}
              intro="Pour permettre au plus grand nombre de devenir propriétaire, plusieurs mécanismes de financement sont envisagés, en lien avec des établissements bancaires et financiers."
            />
          </Reveal>
          <Reveal className="mt-12">
            <AcquisitionMechanisms />
          </Reveal>

          <div className="mt-20 grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h3 className="text-2xl font-bold">Parcours indicatif d’un acquéreur</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Les modalités précises (conditions d’éligibilité, pièces à fournir, calendrier) seront publiées
                officiellement par CCLC S.A.
              </p>
              <WhatsAppButton
                className="mt-8"
                label="Me tenir informé"
                message="Bonjour CCLC S.A., je souhaite être informé(e) des modalités d’acquisition et de financement des logements du programme de 100 000 logements."
              />
            </Reveal>
            <div className="lg:col-span-8">
              <ol className="relative border-l border-line-strong">
                {journey.map((j, i) => (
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
          <Notice>
            Les opérations financières du programme ont vocation à s’inscrire dans le respect de la réglementation en
            vigueur, notamment celle de la BEAC. Les montants et mécanismes présentés sur cette page sont communiqués à
            titre d’information et seront confirmés au fur et à mesure de la signature des conventions correspondantes.
          </Notice>
        </Container>
      </Section>

      <RelatedLinks items={[links.faq, links.housing, links.project]} tone="white" />
      <CtaBand
        title="Institution financière, banque ou investisseur ?"
        text="CCLC S.A. est ouverte aux échanges avec les partenaires souhaitant contribuer au financement du programme."
        whatsappMessage="Bonjour CCLC S.A., je représente une institution / un investisseur et je souhaite échanger au sujet du financement du programme de 100 000 logements."
      />
    </>
  );
}
