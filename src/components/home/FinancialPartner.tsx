import { financialPartner } from "@/content/programme";
import { media } from "@/content/media";
import { ButtonLink, Container, Notice, Section, SectionHeading, StatusBadge } from "@/components/ui/primitives";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/motion";

export function FinancialPartner({ withCta = true }: { withCta?: boolean }) {
  const p = financialPartner;
  return (
    <Section tone="white" aria-labelledby="partenaire-title">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow="Partenaire financier"
              title={<span id="partenaire-title">{p.name.toUpperCase()}</span>}
            />
            <div className="mt-4">
              <StatusBadge status="annonce" />
            </div>
            <div className="prose-institutional mt-8">
              <p>
                CCLC S.A. a annoncé un partenariat financier avec {p.name} dans le cadre du projet présidentiel de
                construction de 100&nbsp;000 logements sociaux. Une première tranche de financement de {p.firstTranche} a
                été évoquée en 2025, pour un coût prévisionnel global du programme estimé à {p.totalCost}.
              </p>
              <p>
                Ce partenariat s’inscrit dans une architecture de financement plus large, combinant mécanismes bancaires
                et formules d’acquisition adaptées aux revenus des ménages.
              </p>
            </div>

            <dl className="mt-10 grid grid-cols-2 border-y border-line">
              <div className="py-6 pr-6">
                <dt className="text-xs leading-snug text-muted">Première tranche évoquée (2025)</dt>
                <dd className="mt-2 font-display text-2xl font-extrabold text-forest-800 sm:text-3xl">{p.firstTranche}</dd>
              </div>
              <div className="border-l border-line py-6 pl-6">
                <dt className="text-xs leading-snug text-muted">Coût prévisionnel global</dt>
                <dd className="mt-2 font-display text-2xl font-extrabold text-forest-800 sm:text-3xl">{p.totalCost}</dd>
              </div>
            </dl>
            <Notice className="mt-6">
              Montants annoncés et prévisionnels, communiqués dans le cadre du projet. Ils ne correspondent pas à des fonds
              d’ores et déjà décaissés.
            </Notice>
            {withCta && (
              <ButtonLink href="/financement" variant="secondary" arrow className="mt-10">
                Le modèle de financement
              </ButtonLink>
            )}
          </Reveal>

          <Reveal delay={0.15} className="grid grid-cols-2 content-start gap-4 sm:gap-6 lg:col-span-6">
            <div className="col-span-2">
              <PhotoSlot
                image={media.partners.vitalaLogo}
                aspect="aspect-[16/7]"
                label={`Logo officiel ${p.name}`}
                caption="Emplacement réservé — identité visuelle fournie par le partenaire"
              />
            </div>
            <PhotoSlot
              image={media.partners.vitalaCeoPortrait}
              aspect="aspect-[4/5]"
              label="Portrait officiel à venir"
              sizes="(min-width: 1024px) 25vw, 50vw"
            />
            <div className="flex flex-col justify-end border-l-2 border-forest-600 pb-2 pl-4 sm:pl-6">
              <p className="eyebrow text-[0.625rem] text-forest-600">Direction de {p.name}</p>
              <p className="mt-3 font-display text-xl font-bold text-ink sm:text-2xl">{p.ceo}</p>
              <p className="mt-1 text-sm text-muted">{p.ceoTitle}</p>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
