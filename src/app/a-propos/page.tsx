import type { Metadata } from "next";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { links } from "@/content/links";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { values } from "@/content/history";
import { media } from "@/content/media";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { Timeline } from "@/components/about/Timeline";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = pageMetadata("about");

export default function AboutPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd("about")} />
      <PageHero
        eyebrow="À propos de CCLC S.A."
        title="Une entreprise bâtie sur l’expérience et l’ambition"
        intro="Fondée en 2018, Cameroun Construction Logistique Consulting a grandi au contact des chantiers, des marchés publics et des grands acteurs de la construction, avant de se structurer en Société Anonyme pour porter un programme d’envergure nationale."
        breadcrumb={[{ name: "À propos", path: "/a-propos" }]}
      />

      <Section tone="paper">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <SectionHeading eyebrow="Qui sommes-nous" title="Construction, logistique et conseil au service de l’habitat" />
            </Reveal>
            <Reveal delay={0.1} className="prose-institutional lg:col-span-7 lg:pt-12">
              <p>
                CCLC S.A. (également écrite CCLC SA) — Cameroun Construction Logistique Consulting — est une société
                anonyme camerounaise. Elle réunit
                des compétences en construction de bâtiments, en logistique de chantier et de fourniture, ainsi qu’en
                conseil et en ingénierie de projets.
              </p>
              <p>
                Forte de cette expérience, l’entreprise porte aujourd’hui le projet présidentiel de construction de
                100&nbsp;000 logements sociaux au Cameroun, avec l’ambition de faciliter durablement l’accès des Camerounais
                à la propriété.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="sand" aria-labelledby="chronologie-title">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Chronologie"
              title={<span id="chronologie-title">Les grandes étapes de CCLC</span>}
              className="mb-16 lg:mb-24"
            />
          </Reveal>
          <div className="mx-auto max-w-5xl">
            <Timeline />
          </div>
        </Container>
      </Section>

      <Section tone="white" aria-labelledby="valeurs-title">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <SectionHeading eyebrow="Nos engagements" title={<span id="valeurs-title">Des principes au service de la confiance</span>} />
              <PhotoSlot
                className="mt-10"
                aspect="aspect-[4/3]"
                label="Photographie institutionnelle à venir"
                caption="Équipes, siège ou chantier de CCLC S.A."
                image={media.aboutInstitutional}
              />
            </Reveal>
            <RevealGroup className="grid gap-px self-start overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:col-span-7">
              {values.map((v, i) => (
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

      <RelatedLinks items={[links.governance, links.promoter, links.project]} tone="paper" />
      <CtaBand />
    </>
  );
}
