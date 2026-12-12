import Image from "next/image";
import { financialPartner } from "@/content/programme";
import { media } from "@/content/media";
import { ButtonLink, Container, Notice, Section, SectionHeading, StatusBadge } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { PhotoMosaic } from "@/components/media/PhotoMosaic";
import { fundersMeeting } from "@/content/institutional";
import { localePath, type Locale, type Localized } from "@/i18n/config";

const copy: Localized<{
  eyebrow: string;
  p1: (p: { name: string; firstTranche: string; totalCost: string }) => string;
  p2: (name: string) => string;
  p3: string;
  tranche: string;
  total: string;
  notice: string;
  cta: string;
  logoLabel: (name: string) => string;
  logoCaption: string;
  portrait: string;
  management: (name: string) => string;
  meetingEyebrow: string;
  meetingTitle: (name: string) => string;
  meetingText: string;
}> = {
  fr: {
    eyebrow: "Partenaire financier",
    p1: (p) =>
      `CCLC S.A. a annoncé un partenariat financier avec ${p.name} dans le cadre du projet présidentiel de construction de 100\u00a0000 logements sociaux. Une première tranche de financement de ${p.firstTranche} a été évoquée en 2025, pour un coût prévisionnel global du programme estimé à ${p.totalCost}.`,
    p2: (name) =>
      `L’entreprise recherche actuellement le financement du programme par l’intermédiaire de ${name}. Cette démarche l’a conduite à engager plusieurs réformes internes afin de se conformer aux standards exigés par ce groupe.`,
    p3: "Ce partenariat s’inscrit dans une architecture de financement plus large, combinant mécanismes bancaires et formules d’acquisition adaptées aux revenus des ménages.",
    tranche: "Première tranche évoquée (2025)",
    total: "Coût prévisionnel global",
    notice:
      "Montants annoncés et prévisionnels, communiqués dans le cadre du projet. Ils ne correspondent pas à des fonds d’ores et déjà décaissés.",
    cta: "Le modèle de financement",
    logoLabel: (name) => `Logo officiel ${name}`,
    logoCaption: "Emplacement réservé — identité visuelle fournie par le partenaire",
    portrait: "Portrait officiel à venir",
    management: (name) => `Direction de ${name}`,
    meetingEyebrow: "Meeting bailleurs de fonds",
    meetingTitle: (name) => `Rencontre entre CCLC S.A. et ${name}`,
    meetingText: "Séances de travail et échanges avec les bailleurs de fonds. Cliquez sur une photo pour l’agrandir.",
  },
  en: {
    eyebrow: "Financial partner",
    p1: (p) =>
      `CCLC S.A. has announced a financial partnership with ${p.name} for the presidential project to build 100,000 social housing units. A first financing tranche of ${p.firstTranche} was mentioned in 2025, for an overall provisional programme cost estimated at ${p.totalCost}.`,
    p2: (name) =>
      `The company is currently seeking financing for the programme through ${name}. This process has led it to undertake several internal reforms in order to meet the standards required by the group.`,
    p3: "This partnership is part of a broader financing architecture combining banking mechanisms and purchase options suited to household incomes.",
    tranche: "First tranche mentioned (2025)",
    total: "Overall provisional cost",
    notice: "Announced and provisional amounts, communicated as part of the project. They do not correspond to funds already disbursed.",
    cta: "The financing model",
    logoLabel: (name) => `Official ${name} logo`,
    logoCaption: "Reserved space — visual identity provided by the partner",
    portrait: "Official portrait coming soon",
    management: (name) => `${name} management`,
    meetingEyebrow: "Meeting with funders",
    meetingTitle: (name) => `Meeting between CCLC S.A. and ${name}`,
    meetingText: "Working sessions and discussions with the funders. Click on a photo to enlarge it.",
  },
};

export function FinancialPartner({ locale, withCta = true }: { locale: Locale; withCta?: boolean }) {
  const p = financialPartner[locale];
  const t = copy[locale];
  return (
    <Section tone="white" aria-labelledby="partenaire-title">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow={t.eyebrow}
              title={<span id="partenaire-title">{p.name.toUpperCase()}</span>}
            />
            <div className="mt-4">
              <StatusBadge status="annonce" locale={locale} />
            </div>
            <div className="prose-institutional mt-8">
              <p>{t.p1(p)}</p>
              <p>{t.p2(p.name)}</p>
              <p>{t.p3}</p>
            </div>

            <dl className="mt-10 grid grid-cols-2 border-y border-line">
              <div className="py-6 pr-6">
                <dt className="text-xs leading-snug text-muted">{t.tranche}</dt>
                <dd className="mt-2 font-display text-2xl font-extrabold text-forest-800 sm:text-3xl">{p.firstTranche}</dd>
              </div>
              <div className="border-l border-line py-6 pl-6">
                <dt className="text-xs leading-snug text-muted">{t.total}</dt>
                <dd className="mt-2 font-display text-2xl font-extrabold text-forest-800 sm:text-3xl">{p.totalCost}</dd>
              </div>
            </dl>
            <Notice className="mt-6">{t.notice}</Notice>
            {withCta && (
              <ButtonLink href={localePath(locale, "/financement")} variant="secondary" arrow className="mt-10">
                {t.cta}
              </ButtonLink>
            )}
          </Reveal>

          <Reveal delay={0.15} className="grid grid-cols-2 content-start gap-4 sm:gap-6 lg:col-span-6">
            <div className="col-span-2 flex aspect-[16/7] items-center justify-center rounded-sm border border-line bg-white p-8 sm:p-12">
              {media.partners.vitalaLogo ? (
                <Image
                  src={media.partners.vitalaLogo.src}
                  alt={media.partners.vitalaLogo.alt}
                  sizes="(min-width: 1024px) 30vw, 70vw"
                  className="h-auto w-full max-w-[340px] object-contain"
                />
              ) : (
                <span className="font-display text-2xl font-extrabold tracking-[0.18em] text-forest-900 uppercase">{p.name}</span>
              )}
            </div>
            {media.partners.vitalaCeoPortrait && (
              <PhotoSlot
                locale={locale}
                image={media.partners.vitalaCeoPortrait}
                aspect="aspect-square"
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="ring-1 ring-line"
              />
            )}
            <div
              className={
                media.partners.vitalaCeoPortrait
                  ? "flex flex-col justify-end border-l-2 border-forest-600 pb-2 pl-4 sm:pl-6"
                  : "col-span-2 flex flex-col justify-end border-l-2 border-forest-600 pb-2 pl-4 sm:pl-6"
              }
            >
              <p className="eyebrow text-[0.625rem] text-forest-600">{t.management(p.name)}</p>
              <p className="mt-3 font-display text-xl font-bold text-ink sm:text-2xl">{p.ceo}</p>
              <p className="mt-1 text-sm text-muted">{p.ceoTitle}</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-20 border-t border-line pt-12 lg:mt-24">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-3 text-forest-600">{t.meetingEyebrow}</p>
              <h3 className="text-2xl font-bold sm:text-3xl">{t.meetingTitle(p.name)}</h3>
            </div>
            <p className="max-w-md text-sm text-muted">{t.meetingText}</p>
          </div>
          <PhotoMosaic
            items={fundersMeeting.map((m) => ({ src: m.src, alt: m.alt[locale] }))}
            locale={locale}
            caption={t.meetingTitle(p.name)}
          />
        </Reveal>
      </Container>
    </Section>
  );
}
