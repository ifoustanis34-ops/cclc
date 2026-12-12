import type { Metadata } from "next";
import { Box, Check, Cpu, Layers, Ruler } from "lucide-react";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { site } from "@/content/site";
import { ButtonLink, Container, JsonLd, Notice, Section, SectionHeading } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { CtaBand } from "@/components/home/CtaBand";
import { ZoomableFigure } from "@/components/media/ZoomableFigure";
import { architecturePlan, housingTypologies, lagoonFacilities, lagoonProjectName } from "@/content/institutional";
import { getLinks } from "@/content/links";
import { localePath, type Localized } from "@/i18n/config";
import { resolveLocale, type LangParams } from "@/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("architecture", await resolveLocale(params));
}

const copy: Localized<{
  hero: { eyebrow: string; title: string; intro: string; crumb: string };
  plan: { eyebrow: string; title: string; intro: string };
  typo: { eyebrow: string; title: string; units: string; total: string; lagoon: string; lagoonUnit: string };
  facilities: { eyebrow: string; title: string };
  bim: { eyebrow: string; title: string; text: string; points: { title: string; text: string }[] };
  notice: string;
}> = {
  fr: {
    hero: {
      eyebrow: "Conception et ingénierie",
      title: "Architecture et conception technique",
      intro:
        "Des plans pensés pour la ville de demain : typologies de logements, équipements et aménagements, conçus avec méthode avant la première pierre.",
      crumb: "Architecture",
    },
    plan: {
      eyebrow: "Référentiel architectural",
      title: `${lagoonProjectName} : typologies et équipements`,
      intro:
        "Cliquez sur le plan pour l’ouvrir en grand format, puis zoomez (molette, pincement ou boutons) pour en lire chaque détail.",
    },
    typo: {
      eyebrow: "Typologies",
      title: "Quatre typologies de villas",
      units: "unités",
      total: "villas au total",
      lagoon: "Lagon central",
      lagoonUnit: "ha",
    },
    facilities: { eyebrow: "Équipements", title: "Un cadre de vie complet" },
    bim: {
      eyebrow: "Méthode",
      title: "Le BIM au cœur de notre stratégie de construction",
      text: "CCLC S.A. place la modélisation des informations du bâtiment (BIM) au cœur de son modèle de construction, et développe les concepts de smart building, smart energy et d’urbanisme durable.",
      points: [
        { title: "Conception maîtrisée", text: "Une maquette numérique partagée par tous les intervenants du projet." },
        { title: "Coordination des études", text: "Architecture, structure et réseaux coordonnés avant le chantier." },
        { title: "Qualité, délais, budget", text: "Construire intelligemment et durablement, dans la qualité, les délais et le budget donné." },
      ],
    },
    notice:
      "Plans et perspectives d’illustration fournis par CCLC S.A. Ils présentent un projet en conception : les visuels ne représentent pas des constructions achevées et peuvent évoluer au cours des études.",
  },
  en: {
    hero: {
      eyebrow: "Design and engineering",
      title: "Architecture and technical design",
      intro:
        "Plans designed for the city of tomorrow: house types, facilities and landscaping, methodically designed before the first stone is laid.",
      crumb: "Architecture",
    },
    plan: {
      eyebrow: "Architectural reference",
      title: `${lagoonProjectName}: house types and facilities`,
      intro: "Click on the plan to open it full size, then zoom (scroll, pinch or buttons) to read every detail.",
    },
    typo: {
      eyebrow: "House types",
      title: "Four villa types",
      units: "units",
      total: "villas in total",
      lagoon: "Central lagoon",
      lagoonUnit: "ha",
    },
    facilities: { eyebrow: "Facilities", title: "A complete living environment" },
    bim: {
      eyebrow: "Method",
      title: "BIM at the heart of our construction strategy",
      text: "CCLC S.A. places building information modelling (BIM) at the heart of its construction model, and develops smart building, smart energy and sustainable urban planning concepts.",
      points: [
        { title: "Controlled design", text: "A digital model shared by everyone involved in the project." },
        { title: "Coordinated studies", text: "Architecture, structure and networks coordinated before construction." },
        { title: "Quality, time, budget", text: "Building smartly and sustainably, with quality, on time and within budget." },
      ],
    },
    notice:
      "Illustrative plans and renderings provided by CCLC S.A. They present a project at the design stage: the images do not show completed buildings and may change during the design studies.",
  },
};

const bimIcons = [Box, Layers, Ruler];

export default async function ArchitecturePage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const t = copy[locale];
  const plan = architecturePlan[locale];
  const typologies = housingTypologies[locale];
  const total = typologies.reduce((n, x) => n + x.units, 0);
  const links = getLinks(locale);
  const en = locale === "en";

  const image = {
    "@type": "ImageObject",
    contentUrl: `${site.url}${plan.src.src}`,
    caption: plan.caption,
    width: plan.src.width,
    height: plan.src.height,
  };

  return (
    <>
      <JsonLd data={webPageJsonLd("architecture", locale, { primaryImageOfPage: image })} />
      <PageHero
        locale={locale}
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        breadcrumb={[{ name: t.hero.crumb, path: "/architecture" }]}
      />

      {/* Plan principal */}
      <Section tone="paper" aria-labelledby="referentiel-title">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading eyebrow={t.plan.eyebrow} title={<span id="referentiel-title">{t.plan.title}</span>} intro={t.plan.intro} />
            </Reveal>
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-gold-500/40 bg-gold-100 px-3 py-1 text-[0.6875rem] font-bold tracking-[0.08em] text-ink uppercase lg:self-end">
              <span aria-hidden className="size-1.5 rounded-full bg-gold-500" />
              {en ? "Design stage" : "Projet en conception"}
            </span>
          </div>
          <Reveal className="mt-12">
            <ZoomableFigure item={plan} locale={locale} priority showCaption={false} frameClassName="bg-white p-2 sm:p-3 shadow-[0_40px_80px_-50px_rgba(4,25,13,0.5)]" />
          </Reveal>
        </Container>
      </Section>

      {/* Typologies */}
      <Section tone="white" aria-labelledby="typologies-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <SectionHeading eyebrow={t.typo.eyebrow} title={<span id="typologies-title">{t.typo.title}</span>} />
              <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-sm bg-line ring-1 ring-line">
                <div className="bg-forest-900 p-6 text-white">
                  <p className="font-display text-4xl font-extrabold">{total}</p>
                  <p className="mt-1 text-xs text-white/65">{t.typo.total}</p>
                </div>
                <div className="bg-forest-900 p-6 text-white">
                  <p className="font-display text-4xl font-extrabold">
                    {en ? "8.3" : "8,3"} <span className="text-base text-gold-400">{t.typo.lagoonUnit}</span>
                  </p>
                  <p className="mt-1 text-xs text-white/65">{t.typo.lagoon}</p>
                </div>
              </div>
            </Reveal>
            <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {typologies.map((ty, i) => (
                <RevealItem key={ty.name} className="relative overflow-hidden rounded-sm border border-line bg-paper p-7">
                  <span className="font-display text-xs font-bold tracking-[0.16em] text-forest-600/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-bold">{ty.name}</h3>
                  <p className="mt-6 font-display text-5xl font-extrabold tracking-tight text-forest-800">
                    {ty.units}
                    <span className="ml-2 text-sm font-bold text-muted">{t.typo.units}</span>
                  </p>
                  <div aria-hidden className="mt-5 h-1.5 overflow-hidden rounded-full bg-line">
                    <div className="h-full rounded-full bg-forest-600" style={{ width: `${(ty.units / typologies[0].units) * 100}%` }} />
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <div className="mt-20 border-t border-line pt-12">
            <Reveal>
              <SectionHeading eyebrow={t.facilities.eyebrow} title={t.facilities.title} as="h3" />
            </Reveal>
            <RevealGroup className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {lagoonFacilities[locale].map((f) => (
                <RevealItem key={f} className="flex gap-3 border-b border-line pb-4 text-sm text-ink-soft">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-forest-600" />
                  {f}
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </Section>

      {/* BIM */}
      <section aria-labelledby="bim-title" className="relative isolate overflow-hidden bg-forest-900 py-20 text-white sm:py-24 lg:py-28">
        <div aria-hidden className="blueprint-grid absolute inset-0 -z-10" />
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Cpu aria-hidden className="mb-6 size-8 text-gold-400" strokeWidth={1.25} />
              <SectionHeading dark eyebrow={t.bim.eyebrow} title={<span id="bim-title">{t.bim.title}</span>} intro={t.bim.text} />
            </Reveal>
            <RevealGroup className="grid gap-4 lg:col-span-7">
              {t.bim.points.map((p, i) => {
                const Icon = bimIcons[i];
                return (
                  <RevealItem key={p.title} className="flex gap-5 rounded-sm bg-white/5 p-6 ring-1 ring-white/10">
                    <Icon aria-hidden className="size-6 shrink-0 text-gold-400" strokeWidth={1.5} />
                    <div>
                      <h3 className="font-bold">{p.title}</h3>
                      <p className="mt-1 text-sm text-white/65">{p.text}</p>
                    </div>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>
        </Container>
      </section>

      <Section tone="paper" className="py-14! sm:py-16!">
        <Container>
          <Notice className="max-w-4xl">{t.notice}</Notice>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={localePath(locale, "/vision-et-objectifs")} arrow>
              {en ? "Watch the project film" : "Voir le film du projet"}
            </ButtonLink>
            <ButtonLink href={localePath(locale, "/realisations")} variant="secondary">
              {en ? "Our work" : "Nos réalisations"}
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <RelatedLinks locale={locale} items={[links.vision, links.realisations, links.housing]} tone="white" />
      <CtaBand locale={locale} />
    </>
  );
}
