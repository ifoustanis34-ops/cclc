import type { Metadata } from "next";
import { Check } from "lucide-react";
import { leadersItemListJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { getLinks } from "@/content/links";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { getLeaders, leaderFullName, type Leader } from "@/content/leaders";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { CtaBand } from "@/components/home/CtaBand";
import { TeamGrid } from "@/components/governance/TeamGrid";
import { cn } from "@/lib/cn";
import type { Locale, Localized } from "@/i18n/config";
import { resolveLocale, type LangParams } from "@/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("governance", await resolveLocale(params));
}

const copy: Localized<{
  responsibilities: string;
  photoPending: string;
  orgLabel: string;
  hero: { eyebrow: string; title: string; intro: string; crumb: string };
  promoter: string;
  org: { eyebrow: string; title: string };
  direction: { eyebrow: string; title: string };
  expertise: { eyebrow: string; title: string };
  team: { eyebrow: string; title: string; intro: string };
  cta: { title: string; text: string };
}> = {
  fr: {
    responsibilities: "Responsabilités",
    photoPending: "Photographie officielle à venir",
    orgLabel: "Organigramme de la gouvernance du projet",
    hero: {
      eyebrow: "Direction et gouvernance de CCLC S.A.",
      title: "Une gouvernance structurée au service du programme",
      intro:
        "Direction générale, coordination opérationnelle, expertise financière et conseil stratégique : les responsables qui portent le projet de 100 000 logements.",
      crumb: "Gouvernance",
    },
    promoter: "Le promoteur",
    org: { eyebrow: "Organisation", title: "L’équipe dirigeante du projet" },
    direction: { eyebrow: "Direction générale", title: "Mise en œuvre et exécution" },
    expertise: { eyebrow: "Expertise et conseil", title: "Experts financiers et conseillers stratégiques" },
    team: {
      eyebrow: "Notre équipe administrative",
      title: "Les responsables du projet",
      intro: "Direction générale adjointe, stratégie, affaires juridiques, projets, ventes, opérations, technique, logistique et communication : l’équipe qui entoure le PDG.",
    },
    cta: {
      title: "Prendre contact avec la direction du projet",
      text: "Pour toute demande institutionnelle, partenariale ou presse, adressez-vous à CCLC S.A.",
    },
  },
  en: {
    responsibilities: "Responsibilities",
    photoPending: "Official photograph coming soon",
    orgLabel: "Organisation chart of the project’s governance",
    hero: {
      eyebrow: "Management and governance of CCLC S.A.",
      title: "Structured governance serving the programme",
      intro:
        "General management, operational coordination, financial expertise and strategic advice: the people leading the 100,000-home project.",
      crumb: "Governance",
    },
    promoter: "The promoter",
    org: { eyebrow: "Organisation", title: "The project’s leadership team" },
    direction: { eyebrow: "General management", title: "Implementation and delivery" },
    expertise: { eyebrow: "Expertise and advice", title: "Financial experts and strategic advisers" },
    team: {
      eyebrow: "Our administrative team",
      title: "The project’s managers",
      intro: "Deputy management, strategy, legal affairs, projects, sales, operations, engineering, logistics and communication: the team around the Chairman and CEO.",
    },
    cta: {
      title: "Contact the project’s management",
      text: "For any institutional, partnership or press enquiry, please contact CCLC S.A.",
    },
  },
};

function Responsibilities({ items, locale, dark = false }: { items: string[]; locale: Locale; dark?: boolean }) {
  return (
    <div>
      <p className={cn("eyebrow mb-4 text-[0.6875rem]", dark ? "text-gold-400" : "text-forest-600")}>{copy[locale].responsibilities}</p>
      <ul className="space-y-2.5">
        {items.map((r) => (
          <li key={r} className={cn("flex gap-2.5 text-sm", dark ? "text-white/80" : "text-ink-soft")}>
            <Check aria-hidden className={cn("mt-0.5 size-4 shrink-0", dark ? "text-gold-400" : "text-forest-600")} />
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Profile({ leader, locale }: { leader: Leader; locale: Locale }) {
  return (
    <article id={leader.id} className="grid scroll-mt-28 gap-8 border-t border-line pt-10 sm:grid-cols-[minmax(0,15rem)_1fr] lg:gap-12">
      <PhotoSlot
        locale={locale}
        image={leader.photo}
        aspect="aspect-[4/5]"
        label={copy[locale].photoPending}
        sizes="(min-width: 640px) 240px, 100vw"
        className="max-w-[18rem] sm:max-w-none"
      />
      <div>
        <h3 className="text-2xl font-bold">{leaderFullName(leader)}</h3>
        <p className="mt-2 font-semibold text-forest-700">{leader.role}</p>
        <div className="prose-institutional mt-5">
          {leader.biography.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-8">
          <Responsibilities items={leader.responsibilities} locale={locale} />
        </div>
      </div>
    </article>
  );
}

function OrgChart({ leaders, locale }: { leaders: Leader[]; locale: Locale }) {
  const core = leaders.filter((l) => l.group !== "team");
  const team = leaders.filter((l) => l.group === "team");
  const [pdg, dga, ...experts] = core;
  const Box = ({ l, strong = false }: { l: Leader; strong?: boolean }) => (
    <a
      href={l.group === "team" ? `#equipe-${l.id}` : `#${l.id}`}
      className={cn(
        "block rounded-sm border px-5 py-4 text-center transition-colors",
        strong ? "border-forest-700 bg-forest-900 text-white hover:bg-forest-800" : "border-line bg-white hover:border-forest-600",
      )}
    >
      <span className={cn("block font-display text-sm font-bold", strong ? "text-white" : "text-ink")}>
        {l.civility} {l.lastName}
      </span>
      <span className={cn("mt-1 block text-xs leading-snug", strong ? "text-white/65" : "text-muted")}>{l.role}</span>
    </a>
  );
  return (
    <figure aria-label={copy[locale].orgLabel} className="mx-auto max-w-4xl">
      <div className="mx-auto max-w-sm">
        <Box l={pdg} strong />
      </div>
      <div aria-hidden className="mx-auto h-8 w-px bg-line-strong" />
      <div className="relative grid gap-4 sm:grid-cols-3">
        <span aria-hidden className="absolute -top-px right-[16.66%] left-[16.66%] hidden h-px bg-line-strong sm:block" />
        {[dga, ...experts].map((l) => (
          <div key={l.id} className="relative sm:pt-8">
            <span aria-hidden className="absolute top-0 left-1/2 hidden h-8 w-px bg-line-strong sm:block" />
            <Box l={l} />
          </div>
        ))}
      </div>
      {team.length > 0 && (
        <>
          <div aria-hidden className="mx-auto h-8 w-px bg-line-strong" />
          <div className="grid gap-3 border-t border-line-strong pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((l) => (
              <Box key={l.id} l={l} />
            ))}
          </div>
        </>
      )}
    </figure>
  );
}

export default async function GovernancePage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const t = copy[locale];
  const links = getLinks(locale);
  const leaders = getLeaders(locale);
  const lead = leaders[0];
  const direction = leaders.filter((l) => l.group === "direction" && l.id !== lead.id);
  const expertise = leaders.filter((l) => l.group === "expertise");
  // Tous les responsables disposant d'une photographie, affichés directement sous le PDG.
  const withPhotos = leaders.filter((l) => l.id !== lead.id && l.photo);

  return (
    <>
      <JsonLd data={webPageJsonLd("governance", locale, { mainEntity: leadersItemListJsonLd(locale) })} />
      <PageHero
        locale={locale}
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        breadcrumb={[{ name: t.hero.crumb, path: "/gouvernance" }]}
      />

      {/* Le promoteur */}
      <section id={lead.id} aria-labelledby="promoteur-title" className="scroll-mt-20 bg-white py-20 sm:py-24 lg:py-32">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <div className="relative">
                <span aria-hidden className="absolute -top-4 -left-4 hidden h-full w-full rounded-sm border border-forest-600/30 sm:block" />
                <PhotoSlot
                  locale={locale}
                  image={lead.photoFull ?? lead.photo}
                  aspect="aspect-[3/4]"
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="relative shadow-[0_32px_64px_-32px_rgba(4,25,13,0.45)]"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="eyebrow mb-5 flex items-center gap-3 text-forest-600">
                <span aria-hidden className="tricolor-rule w-10" />
                {t.promoter}
              </p>
              <h2 id="promoteur-title" className="text-3xl leading-tight font-bold sm:text-4xl">
                {leaderFullName(lead)}
              </h2>
              <p className="mt-3 text-lg font-semibold text-forest-700">{lead.role}</p>
              <div className="prose-institutional mt-8">
                {lead.biography.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-10 rounded-sm border border-line bg-paper p-6 sm:p-8">
                <Responsibilities items={lead.responsibilities} locale={locale} />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Équipe : toutes les photographies, directement sous le PDG */}
      <Section tone="paper" id="equipe" aria-labelledby="equipe-title" className="scroll-mt-16">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow={t.team.eyebrow}
              title={<span id="equipe-title">{t.team.title}</span>}
              intro={t.team.intro}
              className="mb-12"
            />
          </Reveal>
          <TeamGrid members={withPhotos} locale={locale} />
        </Container>
      </Section>

      {/* Organigramme */}
      <Section tone="sand" aria-labelledby="organigramme-title">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow={t.org.eyebrow}
              title={<span id="organigramme-title">{t.org.title}</span>}
              className="mb-14"
            />
            <OrgChart leaders={leaders} locale={locale} />
          </Reveal>
        </Container>
      </Section>

      {/* Direction */}
      <Section tone="white" id="direction" aria-labelledby="direction-title" className="scroll-mt-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <SectionHeading eyebrow={t.direction.eyebrow} title={<span id="direction-title">{t.direction.title}</span>} />
            </Reveal>
            <div className="space-y-12 lg:col-span-8">
              {direction.map((l) => (
                <Reveal key={l.id}>
                  <Profile leader={l} locale={locale} />
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Expertise */}
      <Section tone="paper" id="expertise" aria-labelledby="expertise-title" className="scroll-mt-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <SectionHeading
                eyebrow={t.expertise.eyebrow}
                title={<span id="expertise-title">{t.expertise.title}</span>}
              />
            </Reveal>
            <div className="space-y-12 lg:col-span-8">
              {expertise.map((l) => (
                <Reveal key={l.id}>
                  <Profile leader={l} locale={locale} />
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <RelatedLinks locale={locale} items={[links.about, links.project, links.financing]} tone="white" />
      <CtaBand locale={locale} title={t.cta.title} text={t.cta.text} />
    </>
  );
}
