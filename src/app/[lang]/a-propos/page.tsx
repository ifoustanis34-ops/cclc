import type { Metadata } from "next";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { getLinks } from "@/content/links";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { values } from "@/content/history";
import { media } from "@/content/media";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { Timeline } from "@/components/about/Timeline";
import { CtaBand } from "@/components/home/CtaBand";
import type { Localized } from "@/i18n/config";
import { resolveLocale, type LangParams } from "@/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("about", await resolveLocale(params));
}

const copy: Localized<{
  hero: { eyebrow: string; title: string; intro: string; crumb: string };
  who: { eyebrow: string; title: string; paragraphs: string[] };
  chrono: { eyebrow: string; title: string };
  values: { eyebrow: string; title: string; slotLabel: string; slotCaption: string };
}> = {
  fr: {
    hero: {
      eyebrow: "À propos de CCLC S.A.",
      title: "Une entreprise bâtie sur l’expérience et l’ambition",
      intro:
        "Fondée en 2018, Cameroun Construction Logistique Consulting a grandi au contact des chantiers, des marchés publics et des grands acteurs de la construction, avant de se structurer en Société Anonyme pour porter un programme d’envergure nationale.",
      crumb: "À propos",
    },
    who: {
      eyebrow: "Qui sommes-nous",
      title: "Construction, logistique et conseil au service de l’habitat",
      paragraphs: [
        "CCLC S.A. (également écrite CCLC SA) — Cameroun Construction Logistique Consulting — est une société anonyme camerounaise. Elle réunit des compétences en construction de bâtiments, en logistique de chantier et de fourniture, ainsi qu’en conseil et en ingénierie de projets.",
        "Jeune entreprise privée déjà relativement connue, CCLC S.A. évolue dans un secteur largement dominé par des entreprises étrangères. Elle entend contribuer, à son échelle, au développement de l’immobilier national.",
        "Forte de cette expérience, l’entreprise porte aujourd’hui le projet présidentiel de construction de 100 000 logements sociaux au Cameroun, avec l’ambition de faciliter durablement l’accès des Camerounais à la propriété.",
      ],
    },
    chrono: { eyebrow: "Chronologie", title: "Les grandes étapes de CCLC" },
    values: {
      eyebrow: "Nos engagements",
      title: "Des principes au service de la confiance",
      slotLabel: "Photographie institutionnelle à venir",
      slotCaption: "Équipes, siège ou chantier de CCLC S.A.",
    },
  },
  en: {
    hero: {
      eyebrow: "About CCLC S.A.",
      title: "A company built on experience and ambition",
      intro:
        "Founded in 2018, Cameroun Construction Logistique Consulting grew through construction sites, public procurement and work alongside major construction players, before becoming a public limited company (Société Anonyme) to lead a programme of national scale.",
      crumb: "About",
    },
    who: {
      eyebrow: "Who we are",
      title: "Construction, logistics and consulting for housing",
      paragraphs: [
        "CCLC S.A. (also written CCLC SA) — Cameroun Construction Logistique Consulting — is a Cameroonian public limited company. It brings together expertise in building construction, site and supply logistics, and project consulting and engineering.",
        "A young private company that is already relatively well known, CCLC S.A. operates in a sector largely dominated by foreign companies. It intends to contribute, at its own scale, to the development of the national real estate sector.",
        "Building on this experience, the company now leads the presidential project to build 100,000 social housing units in Cameroon, with the ambition of making home ownership sustainably accessible to Cameroonians.",
      ],
    },
    chrono: { eyebrow: "Timeline", title: "Key milestones of CCLC" },
    values: {
      eyebrow: "Our commitments",
      title: "Principles that build trust",
      slotLabel: "Institutional photograph coming soon",
      slotCaption: "CCLC S.A. teams, head office or construction site",
    },
  },
};

export default async function AboutPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const t = copy[locale];
  const links = getLinks(locale);

  return (
    <>
      <JsonLd data={webPageJsonLd("about", locale)} />
      <PageHero
        locale={locale}
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        breadcrumb={[{ name: t.hero.crumb, path: "/a-propos" }]}
      />

      <Section tone="paper">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <SectionHeading eyebrow={t.who.eyebrow} title={t.who.title} />
            </Reveal>
            <Reveal delay={0.1} className="prose-institutional lg:col-span-7 lg:pt-12">
              {t.who.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="sand" aria-labelledby="chronologie-title">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow={t.chrono.eyebrow}
              title={<span id="chronologie-title">{t.chrono.title}</span>}
              className="mb-16 lg:mb-24"
            />
          </Reveal>
          <div className="mx-auto max-w-5xl">
            <Timeline locale={locale} />
          </div>
        </Container>
      </Section>

      <Section tone="white" aria-labelledby="valeurs-title">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <SectionHeading eyebrow={t.values.eyebrow} title={<span id="valeurs-title">{t.values.title}</span>} />
              <PhotoSlot
                className="mt-10"
                locale={locale}
                aspect="aspect-[4/3]"
                label={t.values.slotLabel}
                caption={t.values.slotCaption}
                image={media.aboutInstitutional}
              />
            </Reveal>
            <RevealGroup className="grid gap-px self-start overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:col-span-7">
              {values[locale].map((v, i) => (
                <RevealItem key={v.title} className="bg-white p-8 lg:p-10">
                  <span className="font-display text-xs font-bold tracking-[0.16em] text-forest-600/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{v.text}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </Section>

      <RelatedLinks locale={locale} items={[links.governance, links.promoter, links.project]} tone="paper" />
      <CtaBand locale={locale} />
    </>
  );
}
