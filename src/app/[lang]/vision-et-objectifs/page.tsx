import type { Metadata } from "next";
import { Compass, Leaf, Lightbulb, ShieldCheck, Target, Users } from "lucide-react";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { site } from "@/content/site";
import { ButtonLink, Container, JsonLd, Notice, Section, SectionHeading } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { CtaBand } from "@/components/home/CtaBand";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { ZoomableFigure } from "@/components/media/ZoomableFigure";
import { citeDesAngesFilms, lagoonProjectName, masterPlan, projectVideo } from "@/content/institutional";
import { getLinks } from "@/content/links";
import { localePath, type Localized } from "@/i18n/config";
import { resolveLocale, type LangParams } from "@/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("vision", await resolveLocale(params));
}

const copy: Localized<{
  hero: { eyebrow: string; title: string; intro: string; crumb: string };
  vision: { eyebrow: string; title: string; text: string; mission: string; missionText: string };
  film: { eyebrow: string; title: string; intro: string; subtitle: string };
  cite: { eyebrow: string; title: string; intro: string; note: string };
  plan: { eyebrow: string; title: string; intro: string };
  objectives: { eyebrow: string; title: string; items: { title: string; text: string }[] };
  notice: string;
}> = {
  fr: {
    hero: {
      eyebrow: "Notre vision et nos objectifs",
      title: "Bâtir la ville de demain, plus intelligente et plus durable",
      intro:
        "Découvrez en images l’ambition de CCLC S.A. : le film de présentation et le plan de masse du projet Ossoungou Lagoon Residences & Resort.",
      crumb: "Vision et objectifs",
    },
    vision: {
      eyebrow: "Notre vision",
      title: "Un acteur incontournable de la construction intelligente et durable",
      text: "Notre vision est de devenir un acteur incontournable de la construction intelligente et durable au Cameroun et en Afrique. Nous voulons nous imposer comme précurseurs, toujours à la pointe en termes de techniques et de technologies constructives, et donner un jour nouveau à la construction, dans une optique plus smart, plus durable et plus responsable.",
      mission: "Notre mission",
      missionText:
        "Fournir des infrastructures modernes, autonomes, intelligentes et modulables, correspondant aux besoins évolutifs au cours d’une vie, avec une empreinte carbone faible.",
    },
    film: {
      eyebrow: "Film de présentation",
      title: "Le projet en mouvement",
      intro: "Une minute pour découvrir l’ambition et la portée du projet : lagon central, villas, équipements et cadre de vie.",
      subtitle: "Présentation du projet par Cameroun Construction Logistique & Consulting S.A.",
    },
    cite: {
      eyebrow: "Films de projet",
      title: "La Cité des Anges",
      intro: "Complexe hôtelier, villas super luxe, supermarché et restaurant : découvrez en vidéo les espaces imaginés pour La Cité des Anges.",
      note: "Vidéos de présentation (perspectives animées) fournies par CCLC S.A. Elles illustrent un projet en conception et ne représentent pas des constructions achevées.",
    },
    plan: {
      eyebrow: "Plan de masse",
      title: "Le plan du projet à réaliser",
      intro: "Vue d’ensemble du site : lagon central, villas, équipements sportifs, club-house et voiries. Cliquez pour agrandir et zoomer.",
    },
    objectives: {
      eyebrow: "Nos objectifs",
      title: "Des engagements au service des habitants",
      items: [
        { title: "Construire pour la vie", text: "Des bâtiments performants, élégants et parfaitement intégrés à la ville." },
        { title: "Innovation", text: "Smart building, smart energy et urbanisme durable pour optimiser le rendement des bâtiments." },
        { title: "Environnement", text: "Consommer moins d’énergie tout en préservant le plus possible la nature." },
        { title: "Accessibilité", text: "Associer les clients à la création de leur espace de vie, à un prix abordable." },
        { title: "Sécurité", text: "Une priorité absolue pour nos collaborateurs, nos partenaires et nos clients." },
        { title: "Économie locale", text: "Privilégier les fournisseurs et les ressources locales dans l’ensemble de nos projets." },
      ],
    },
    notice:
      "Le film et le plan de masse sont des visuels de présentation fournis par CCLC S.A. Ils illustrent un projet en conception et ne représentent pas des constructions achevées. Les textes de vision, de mission et d’objectifs sont repris du press-book officiel de l’entreprise.",
  },
  en: {
    hero: {
      eyebrow: "Our vision and objectives",
      title: "Building the city of tomorrow, smarter and more sustainable",
      intro:
        "Discover CCLC S.A.’s ambition in pictures: the presentation film and master plan of the Ossoungou Lagoon Residences & Resort project.",
      crumb: "Vision and objectives",
    },
    vision: {
      eyebrow: "Our vision",
      title: "A leading player in smart, sustainable construction",
      text: "Our vision is to become a leading player in smart, sustainable construction in Cameroon and in Africa. We aim to be pioneers, always at the forefront of building techniques and technologies, and to bring a new dawn to construction — smarter, more sustainable and more responsible.",
      mission: "Our mission",
      missionText:
        "To provide modern, self-sufficient, smart and modular infrastructure that meets needs as they evolve over a lifetime, with a low carbon footprint.",
    },
    film: {
      eyebrow: "Presentation film",
      title: "The project in motion",
      intro: "One minute to discover the ambition and scope of the project: central lagoon, villas, facilities and living environment.",
      subtitle: "Project presentation by Cameroun Construction Logistique & Consulting S.A.",
    },
    cite: {
      eyebrow: "Project films",
      title: "La Cité des Anges",
      intro: "Hotel complex, super-luxury villas, supermarket and restaurant: discover on video the spaces designed for La Cité des Anges.",
      note: "Presentation videos (animated renderings) provided by CCLC S.A. They illustrate a project at the design stage and do not show completed buildings. The films are in French.",
    },
    plan: {
      eyebrow: "Master plan",
      title: "The plan of the project to be built",
      intro: "Overview of the site: central lagoon, villas, sports facilities, club house and roads. Click to enlarge and zoom.",
    },
    objectives: {
      eyebrow: "Our objectives",
      title: "Commitments that serve residents",
      items: [
        { title: "Building for life", text: "High-performance, elegant buildings that blend perfectly into the city." },
        { title: "Innovation", text: "Smart building, smart energy and sustainable urban planning to optimise building performance." },
        { title: "Environment", text: "Using less energy while preserving nature as much as possible." },
        { title: "Accessibility", text: "Involving clients in creating their living space, at an affordable price." },
        { title: "Safety", text: "An absolute priority for our employees, partners and clients." },
        { title: "Local economy", text: "Favouring local suppliers and resources in all our projects." },
      ],
    },
    notice:
      "The film and master plan are presentation visuals provided by CCLC S.A. They illustrate a project at the design stage and do not show completed buildings. The vision, mission and objectives are taken from the company’s official press book. The film is in French.",
  },
};

const icons = [Target, Lightbulb, Leaf, Users, ShieldCheck, Compass];

export default async function VisionPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const t = copy[locale];
  const plan = masterPlan[locale];
  const links = getLinks(locale);
  const en = locale === "en";

  const video = {
    "@type": "VideoObject",
    name: lagoonProjectName,
    description: t.film.intro,
    thumbnailUrl: `${site.url}${projectVideo.poster.src}`,
    contentUrl: `${site.url}${projectVideo.src}`,
    uploadDate: "2026-12-12",
    duration: `PT${projectVideo.durationSeconds}S`,
    publisher: { "@type": "Organization", name: site.legalName },
  };

  const films = citeDesAngesFilms.map((f) => ({
    "@type": "VideoObject",
    name: f.title[locale],
    description: t.cite.intro,
    thumbnailUrl: `${site.url}${f.poster.src}`,
    contentUrl: `${site.url}${f.src}`,
    uploadDate: "2026-12-13",
    duration: `PT${f.durationSeconds}S`,
    publisher: { "@type": "Organization", name: site.legalName },
  }));

  return (
    <>
      <JsonLd data={webPageJsonLd("vision", locale, { mainEntity: video, video: [video, ...films] })} />
      <PageHero
        locale={locale}
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        breadcrumb={[{ name: t.hero.crumb, path: "/vision-et-objectifs" }]}
      />

      {/* Vision et mission */}
      <Section tone="paper" aria-labelledby="vision-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <SectionHeading eyebrow={t.vision.eyebrow} title={<span id="vision-title">{t.vision.title}</span>} />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 lg:pt-12">
              <p className="text-lg leading-relaxed text-ink-soft">{t.vision.text}</p>
              <div className="mt-10 border-l-2 border-gold-500 pl-6">
                <p className="eyebrow text-[0.6875rem] text-forest-600">{t.vision.mission}</p>
                <p className="mt-3 font-display text-xl leading-snug font-semibold text-ink">{t.vision.missionText}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Film */}
      <section
        id="film"
        aria-labelledby="film-title"
        className="relative isolate scroll-mt-20 overflow-hidden bg-forest-950 py-20 text-white sm:py-24 lg:py-28"
      >
        <div aria-hidden className="blueprint-grid absolute inset-0 -z-10 opacity-60" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(5,149,28,0.25),transparent_60%)]" />
        <Container>
          <Reveal>
            <SectionHeading align="center" dark eyebrow={t.film.eyebrow} title={<span id="film-title">{t.film.title}</span>} intro={t.film.intro} />
          </Reveal>
          <Reveal delay={0.1} className="mx-auto mt-12 max-w-5xl">
            <VideoPlayer
              src={projectVideo.src}
              poster={projectVideo.poster}
              title={lagoonProjectName}
              subtitle={t.film.subtitle}
              duration={`1 min ${String(projectVideo.durationSeconds - 60).padStart(2, "0")}`}
              locale={locale}
            />
          </Reveal>
        </Container>
      </section>

      {/* La Cité des Anges — films */}
      <section
        id="cite-des-anges"
        aria-labelledby="cite-title"
        className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/5 bg-forest-950 pb-20 text-white sm:pb-24 lg:pb-28"
      >
        <div aria-hidden className="blueprint-grid absolute inset-0 -z-10 opacity-40" />
        <Container>
          <Reveal className="flex flex-col gap-4 pt-16 lg:flex-row lg:items-end lg:justify-between lg:pt-20">
            <SectionHeading dark eyebrow={t.cite.eyebrow} title={<span id="cite-title">{t.cite.title}</span>} intro={t.cite.intro} />
          </Reveal>
          <RevealGroup className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {citeDesAngesFilms.map((f) => (
              <RevealItem key={f.id}>
                <VideoPlayer
                  src={f.src}
                  poster={f.poster}
                  title={f.title[locale]}
                  duration={`${Math.floor(f.durationSeconds / 60)} min ${String(f.durationSeconds % 60).padStart(2, "0")}`}
                  endAt={f.endAt}
                  locale={locale}
                  compact
                />
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-white/50">{t.cite.note}</p>
        </Container>
      </section>

      {/* Plan de masse */}
      <Section tone="sand" id="plan-de-masse" aria-labelledby="plan-title" className="scroll-mt-20">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={t.plan.eyebrow} title={<span id="plan-title">{t.plan.title}</span>} intro={t.plan.intro} />
          </Reveal>
          <Reveal className="mt-12">
            <ZoomableFigure item={plan} locale={locale} frameClassName="bg-white p-2 sm:p-3 shadow-[0_40px_80px_-50px_rgba(4,25,13,0.5)]" />
          </Reveal>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={localePath(locale, "/architecture")} arrow>
              {en ? "Architecture and plans" : "Architecture et plans"}
            </ButtonLink>
            <ButtonLink href={localePath(locale, "/notre-projet")} variant="secondary">
              {en ? "The 100,000-home programme" : "Le programme 100 000 logements"}
            </ButtonLink>
          </div>
        </Container>
      </Section>

      {/* Objectifs */}
      <Section tone="white" aria-labelledby="objectifs-title">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={t.objectives.eyebrow} title={<span id="objectifs-title">{t.objectives.title}</span>} />
          </Reveal>
          <RevealGroup className="mt-12 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {t.objectives.items.map((o, i) => {
              const Icon = icons[i];
              return (
                <RevealItem key={o.title} className="bg-white p-8">
                  <Icon aria-hidden className="size-6 text-forest-600" strokeWidth={1.5} />
                  <h3 className="mt-5 text-lg font-bold">{o.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{o.text}</p>
                </RevealItem>
              );
            })}
          </RevealGroup>
          <Notice className="mt-10 max-w-4xl">{t.notice}</Notice>
        </Container>
      </Section>

      <RelatedLinks locale={locale} items={[links.architecture, links.project, links.realisations]} tone="paper" />
      <CtaBand locale={locale} />
    </>
  );
}
