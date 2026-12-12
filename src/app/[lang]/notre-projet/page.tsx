import type { Metadata } from "next";
import { MapPin, Scale } from "lucide-react";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { getLinks } from "@/content/links";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { media } from "@/content/media";
import { housingNeed, nationalContext, programmePillars, projectLandFigures, snd30Measures } from "@/content/programme";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink, Container, Notice, Section, SectionHeading, StatusBadge } from "@/components/ui/primitives";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { WhatsAppButton } from "@/components/ui/whatsapp";
import { YaoundeMap } from "@/components/project/YaoundeMap";
import { CtaBand } from "@/components/home/CtaBand";
import { localePath, type Localized } from "@/i18n/config";
import { resolveLocale, type LangParams } from "@/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("project", await resolveLocale(params));
}

const copy: Localized<{
  hero: { eyebrow: string; title: string; intro: string; crumb: string };
  origin: { eyebrow: string; title: string; p1: string; p2: string };
  initial: { label: string; caption: string };
  framing: { label: string; caption: string };
  context: {
    eyebrow: string;
    title: string;
    intro: string;
    needCities: string;
    figuresTitle: string;
    snd30Title: string;
    snd30Intro: string;
    pppTitle: string;
    ppp: string[];
    source: string;
  };
  approach: { eyebrow: string; title: string; intro: string };
  steps: { title: string; text: string }[];
  land: { eyebrow: string; title: string; intro: string; notice: string; slotLabel: string; slotCaption: string };
  cta: { title: string; text: string; button: string; whatsapp: string };
}> = {
  fr: {
    hero: {
      eyebrow: "Projet de 100 000 logements au Cameroun",
      title: "100 000 logements pour transformer durablement l’habitat au Cameroun",
      intro:
        "Un programme national de logements conçu pour répondre au déficit d’habitat, sécuriser l’accès à la propriété et accompagner le développement urbain du pays.",
      crumb: "Notre projet",
    },
    origin: {
      eyebrow: "Origine du projet",
      title: "Un constat partagé, une réponse structurée",
      p1: "Le Cameroun fait face à un déficit important de logements décents. Dans les grandes agglomérations, la croissance démographique et l’urbanisation rapide accentuent la pression sur l’offre d’habitat, tandis que l’accès à la propriété reste difficile pour une large part des ménages.",
      p2: "C’est pour répondre à ce constat qu’est né le projet présidentiel de construction de logements sociaux, autour d’une conviction simple résumée par sa devise : « Un Camerounais, un logement ».",
    },
    initial: { label: "Ambition initiale", caption: "logements évoqués lors de la conception du programme" },
    framing: { label: "Cadrage du programme", caption: "logements : objectif retenu pour le programme" },
    context: {
      eyebrow: "Contexte et justification",
      title: "Un besoin en logements sociaux considérable",
      intro:
        "L’offre actuelle de logements reste insuffisante, alors que la demande n’a cessé de croître au fil des années. Ce besoin se vérifie dans les grandes villes du pays comme dans la quasi-totalité des régions.",
      needCities: "Un besoin observé notamment à",
      figuresTitle: "Le Cameroun en quelques indicateurs",
      snd30Title: "Une priorité de la Stratégie nationale de développement 2020-2030",
      snd30Intro:
        "Document de référence pour un développement inclusif au Cameroun, la SND30 (point 919) engage le Gouvernement à promouvoir l’accès au logement par :",
      pppTitle: "Pourquoi un partenariat public-privé",
      ppp: [
        "Si la volonté d’améliorer le logement social est réelle et constante au niveau gouvernemental, sa condition essentielle reste la mobilisation de ressources financières, l’État ne disposant pas toujours des moyens de répondre à des attentes multiples.",
        "D’où la nécessité de mutualiser les compétences et de créer des synergies entre institutions et entreprises privées, dans le cadre de partenariats public-privé, en s’appuyant sur des mécanismes de garantie et des mesures incitatives, pour apporter des solutions durables aux besoins de la population.",
      ],
      source:
        "Données de contexte citées dans la présentation générale de CCLC S.A. (sources mentionnées : Institut national de la statistique, SND30). Elles décrivent la situation du pays et ne constituent pas des résultats du programme.",
    },
    approach: {
      eyebrow: "Notre démarche",
      title: "Du foncier sécurisé au logement livré",
      intro: "Une chaîne de valeur maîtrisée, de la sécurisation des terrains à la remise des clés.",
    },
    steps: [
      { title: "Sécurisation foncière", text: "Identification et sécurisation juridique des terrains d’assiette du programme." },
      { title: "Viabilisation", text: "Aménagement des sites : voiries, réseaux, assainissement et équipements." },
      { title: "Construction", text: "Réalisation de logements adaptés aux différentes catégories de revenus." },
      { title: "Livraison clés en main", text: "Remise aux acquéreurs de logements achevés, prêts à être habités." },
    ],
    land: {
      eyebrow: "Terrains et développement urbain",
      title: "Un déploiement prévu notamment à Yaoundé",
      intro:
        "Le programme prévoit un déploiement progressif, notamment dans la capitale. Les données foncières ci-dessous ont été évoquées dans le cadre du projet et restent soumises à validation officielle.",
      notice: "Aucune coordonnée géographique ni localisation précise des terrains n’est communiquée à ce stade.",
      slotLabel: "Carte officielle des sites du projet",
      slotCaption: "Emplacement réservé — publication après validation",
    },
    cta: {
      title: "Découvrir les catégories de logements",
      text: "Du logement social et économique au super luxe : une offre adaptée à chaque niveau de revenu.",
      button: "Nos logements",
      whatsapp: "Poser une question",
    },
  },
  en: {
    hero: {
      eyebrow: "100,000-home project in Cameroon",
      title: "100,000 homes to transform housing in Cameroon for the long term",
      intro:
        "A national housing programme designed to address the housing shortage, secure access to home ownership and support the country’s urban development.",
      crumb: "Our project",
    },
    origin: {
      eyebrow: "Origins of the project",
      title: "A shared observation, a structured response",
      p1: "Cameroon faces a significant shortage of decent housing. In major cities, population growth and rapid urbanisation are increasing pressure on the housing supply, while home ownership remains out of reach for a large share of households.",
      p2: "The presidential social housing project was created in response, built around a simple conviction summed up in its motto: “One Cameroonian, one home”.",
    },
    initial: { label: "Initial ambition", caption: "homes mentioned when the programme was first designed" },
    framing: { label: "Programme scope", caption: "homes: the target adopted for the programme" },
    context: {
      eyebrow: "Context and rationale",
      title: "A considerable need for social housing",
      intro:
        "The current housing supply remains insufficient, while demand has kept growing over the years. This need is visible in the country’s major cities and in almost every region.",
      needCities: "A need observed in particular in",
      figuresTitle: "Cameroon in a few indicators",
      snd30Title: "A priority of the National Development Strategy 2020-2030",
      snd30Intro:
        "The reference document for inclusive development in Cameroon, the SND30 (point 919) commits the Government to promoting access to housing through:",
      pppTitle: "Why a public-private partnership",
      ppp: [
        "While the government’s commitment to improving social housing is genuine and constant, the essential condition for achieving it remains financial resources, as the State does not always have the means to meet the many expectations it faces.",
        "Hence the need to pool expertise and create synergies between institutions and private companies through public-private partnerships, relying on guarantee mechanisms and incentives to deliver sustainable solutions to the population’s needs.",
      ],
      source:
        "Context data cited in the general presentation of CCLC S.A. (sources mentioned: National Institute of Statistics, SND30). They describe the country’s situation and are not results of the programme.",
    },
    approach: {
      eyebrow: "Our approach",
      title: "From secure land to delivered homes",
      intro: "A fully managed value chain, from securing land to handing over the keys.",
    },
    steps: [
      { title: "Securing land", text: "Identifying the programme’s land and securing its legal status." },
      { title: "Servicing", text: "Site development: roads, networks, sanitation and facilities." },
      { title: "Construction", text: "Building homes suited to different income categories." },
      { title: "Turnkey delivery", text: "Handing over finished, ready-to-live-in homes to buyers." },
    ],
    land: {
      eyebrow: "Land and urban development",
      title: "Deployment planned notably in Yaoundé",
      intro:
        "The programme plans a gradual deployment, notably in the capital. The land data below were mentioned as part of the project and remain subject to official approval.",
      notice: "No geographic coordinates or precise location of the land are disclosed at this stage.",
      slotLabel: "Official map of the project sites",
      slotCaption: "Reserved space — to be published after approval",
    },
    cta: {
      title: "Discover the housing categories",
      text: "From social and affordable housing to super-luxury: homes suited to every income level.",
      button: "Our homes",
      whatsapp: "Ask a question",
    },
  },
};

export default async function ProjectPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const t = copy[locale];
  const links = getLinks(locale);
  const need = housingNeed[locale];

  return (
    <>
      <JsonLd data={webPageJsonLd("project", locale)} />
      <PageHero
        locale={locale}
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        breadcrumb={[{ name: t.hero.crumb, path: "/notre-projet" }]}
      />

      {/* Origine & constat */}
      <Section tone="paper" aria-labelledby="origine-title">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <SectionHeading eyebrow={t.origin.eyebrow} title={<span id="origine-title">{t.origin.title}</span>} />
            </Reveal>
            <Reveal delay={0.1} className="prose-institutional lg:col-span-7 lg:pt-12">
              <p>{t.origin.p1}</p>
              <p>{t.origin.p2}</p>
            </Reveal>
          </div>

          {/* Ambition → cadrage */}
          <Reveal className="mt-20 grid gap-6 lg:mt-28 lg:grid-cols-2">
            <div className="rounded-sm border border-line bg-white p-8 lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <p className="eyebrow text-[0.6875rem] text-muted">{t.initial.label}</p>
                <StatusBadge status="evoque" locale={locale} />
              </div>
              <p className="mt-6 font-display text-5xl font-extrabold tracking-tight text-ink/40 lg:text-6xl">
                {locale === "en" ? "500,000" : "500 000"}
              </p>
              <p className="mt-2 text-sm text-muted">{t.initial.caption}</p>
              <div aria-hidden className="mt-8 grid grid-cols-5 gap-1.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="h-2 rounded-full bg-line-strong" />
                ))}
              </div>
            </div>
            <div className="rounded-sm border border-forest-700 bg-forest-900 p-8 text-white lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <p className="eyebrow text-[0.6875rem] text-gold-400">{t.framing.label}</p>
                <StatusBadge status="objectif" locale={locale} dark />
              </div>
              <p className="mt-6 font-display text-5xl font-extrabold tracking-tight lg:text-6xl">
                {locale === "en" ? "100,000" : "100 000"}
              </p>
              <p className="mt-2 text-sm text-white/65">{t.framing.caption}</p>
              <div aria-hidden className="mt-8 grid grid-cols-5 gap-1.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={i === 0 ? "h-2 rounded-full bg-gold-400" : "h-2 rounded-full bg-white/10"} />
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Contexte et justification — présentation générale de CCLC S.A. */}
      <Section tone="sand" id="contexte" aria-labelledby="contexte-title" className="scroll-mt-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionHeading eyebrow={t.context.eyebrow} title={<span id="contexte-title">{t.context.title}</span>} intro={t.context.intro} />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-sm border border-forest-700 bg-forest-900 p-8 text-white sm:p-10">
                <span aria-hidden className="tricolor-rule absolute inset-x-0 top-0 w-full" />
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <p className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">{need.value}</p>
                  <StatusBadge status="evoque" locale={locale} dark />
                </div>
                <p className="mt-2 text-sm font-bold tracking-[0.12em] text-gold-400 uppercase">{need.unit}</p>
                <p className="mt-5 max-w-xl text-white/75">{need.label}</p>
                <p className="mt-8 flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-white/50 uppercase">
                  <MapPin aria-hidden className="size-4 text-gold-400" strokeWidth={1.5} />
                  {t.context.needCities}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {need.cities.map((c) => (
                    <li key={c} className="rounded-sm bg-white/10 px-3 py-1.5 text-sm font-semibold text-white">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <h3 className="mt-20 font-display text-xl font-bold text-ink">{t.context.figuresTitle}</h3>
          <RevealGroup className="mt-6 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {nationalContext[locale].map((f) => (
              <RevealItem key={f.label} className="bg-white p-7 lg:p-8">
                <p className="font-display text-3xl font-extrabold tracking-tight text-forest-800">{f.value}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.label}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal className="rounded-sm border border-line bg-white p-8 lg:p-10">
              <h3 className="text-xl font-bold text-ink">{t.context.snd30Title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">{t.context.snd30Intro}</p>
              <ol className="mt-5 space-y-3">
                {snd30Measures[locale].map((m, i) => (
                  <li key={m} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-forest-50 font-display text-xs font-bold text-forest-700">
                      {i + 1}
                    </span>
                    {m}
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={0.1} className="rounded-sm border border-line bg-white p-8 lg:p-10">
              <Scale aria-hidden className="size-6 text-forest-600" strokeWidth={1.5} />
              <h3 className="mt-4 text-xl font-bold text-ink">{t.context.pppTitle}</h3>
              <div className="prose-institutional mt-4 text-[0.9375rem]">
                {t.context.ppp.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>
          <Notice className="mt-8 max-w-3xl">{t.context.source}</Notice>
        </Container>
      </Section>

      {/* Démarche */}
      <Section tone="white" aria-labelledby="demarche-title">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={t.approach.eyebrow} title={<span id="demarche-title">{t.approach.title}</span>} intro={t.approach.intro} />
          </Reveal>
          <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {t.steps.map((s, i) => (
              <RevealItem key={s.title} className="relative border-t-2 border-forest-700 pt-6">
                <span className="font-display text-4xl font-extrabold text-forest-100">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <div className="mt-16 grid gap-x-12 gap-y-6 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {programmePillars[locale].map((p) => (
              <div key={p.key}>
                <h3 className="text-sm font-bold text-forest-800">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Terrains & développement urbain */}
      <section
        id="terrains"
        aria-labelledby="terrains-title"
        className="relative isolate overflow-hidden bg-forest-900 py-20 text-white sm:py-24 lg:py-32"
      >
        <div aria-hidden className="blueprint-grid absolute inset-0 -z-10" />
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionHeading dark eyebrow={t.land.eyebrow} title={<span id="terrains-title">{t.land.title}</span>} intro={t.land.intro} />
              <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
                {projectLandFigures[locale].map((f) => (
                  <li key={f.label} className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-display text-3xl font-extrabold">
                        {f.value} <span className="text-base font-bold text-gold-400">{f.unit}</span>
                      </p>
                      <p className="mt-1 text-sm text-white/60">{f.label}</p>
                    </div>
                    <StatusBadge status={f.status} locale={locale} dark className="self-start sm:self-auto" />
                  </li>
                ))}
              </ul>
              <Notice dark className="mt-6">
                {t.land.notice}
              </Notice>
            </Reveal>

            <Reveal delay={0.15} className="space-y-6 lg:col-span-7">
              <YaoundeMap locale={locale} />
              <PhotoSlot
                dark
                locale={locale}
                image={media.officialSitesMap}
                aspect="aspect-[16/6]"
                label={t.land.slotLabel}
                caption={t.land.slotCaption}
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <Section tone="paper">
        <Container>
          <Reveal className="flex flex-col items-start gap-8 rounded-sm border border-line bg-white p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold sm:text-3xl">{t.cta.title}</h2>
              <p className="mt-3 text-muted">{t.cta.text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={localePath(locale, "/nos-logements")} arrow>
                {t.cta.button}
              </ButtonLink>
              <WhatsAppButton locale={locale} label={t.cta.whatsapp} />
            </div>
          </Reveal>
        </Container>
      </Section>

      <RelatedLinks locale={locale} items={[links.housing, links.financing, links.governance]} tone="white" />
      <CtaBand locale={locale} />
    </>
  );
}
