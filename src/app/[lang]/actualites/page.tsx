import type { Metadata } from "next";
import { Newspaper } from "lucide-react";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { getLinks } from "@/content/links";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import Link from "next/link";
import { categoryPath, getSortedNews, newsCategories, type NewsCategoryKey } from "@/content/news";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink, Container, Section } from "@/components/ui/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { WhatsAppButton } from "@/components/ui/whatsapp";
import { NewsCard } from "@/components/news/NewsCard";
import { localePath, type Localized } from "@/i18n/config";
import { resolveLocale, type LangParams } from "@/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("news", await resolveLocale(params));
}

const copy: Localized<{
  hero: { eyebrow: string; title: string; intro: string; crumb: string };
  nav: string;
  empty: { title: string; text: string; discover: string; write: string };
  sections: { title: string; text: string };
}> = {
  fr: {
    hero: {
      eyebrow: "Actualités CCLC et articles sur le logement au Cameroun",
      title: "Suivre l’avancement du programme",
      intro:
        "Avancées du projet, rencontres institutionnelles, partenariats et annonces officielles : retrouvez ici les communications validées par CCLC S.A.",
      crumb: "Actualités",
    },
    nav: "Rubriques",
    empty: {
      title: "Les premières communications officielles seront publiées prochainement",
      text: "Cette rubrique accueillera les informations validées par CCLC S.A. sur l’avancement du programme de 100\u00a0000 logements. Pour toute information dans l’intervalle, nos équipes restent à votre disposition.",
      discover: "Découvrir le projet",
      write: "Nous écrire",
    },
    sections: {
      title: "Les rubriques",
      text: "Les communications officielles de CCLC S.A. et des articles d’information sur le logement, l’immobilier et l’accession à la propriété au Cameroun.",
    },
  },
  en: {
    hero: {
      eyebrow: "CCLC news and articles on housing in Cameroon",
      title: "Follow the programme’s progress",
      intro:
        "Project milestones, institutional meetings, partnerships and official announcements: find here the communications approved by CCLC S.A.",
      crumb: "News",
    },
    nav: "Sections",
    empty: {
      title: "The first official announcements will be published soon",
      text: "This section will host information approved by CCLC S.A. on the progress of the 100,000-home programme. In the meantime, our teams remain available for any enquiry.",
      discover: "Discover the project",
      write: "Write to us",
    },
    sections: {
      title: "Sections",
      text: "Official announcements from CCLC S.A. and informative articles on housing, real estate and home ownership in Cameroon.",
    },
  },
};

export default async function NewsPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const t = copy[locale];
  const links = getLinks(locale);
  const articles = getSortedNews(locale);
  const categories = (Object.keys(newsCategories[locale]) as NewsCategoryKey[]).map((slug) => ({
    slug,
    ...newsCategories[locale][slug],
    count: articles.filter((n) => n.category === slug).length,
  }));

  return (
    <>
      <JsonLd data={webPageJsonLd("news", locale)} />
      <PageHero
        locale={locale}
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        breadcrumb={[{ name: t.hero.crumb, path: "/actualites" }]}
      />

      <Section tone="paper">
        <Container>
          <nav aria-label={t.nav} className="mb-14">
            <ul className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <li key={c.slug}>
                  {c.count > 0 ? (
                    <Link
                      href={localePath(locale, categoryPath(c.slug))}
                      className="block rounded-sm border border-line bg-white px-3.5 py-2 text-xs font-medium text-ink-soft hover:border-forest-600 hover:text-forest-700"
                    >
                      {c.label} ({c.count})
                    </Link>
                  ) : (
                    <span className="block rounded-sm border border-line bg-white px-3.5 py-2 text-xs font-medium text-ink-soft">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {articles.length > 0 ? (
            <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((a) => (
                <RevealItem key={a.slug} className="relative h-full">
                  <NewsCard article={a} />
                </RevealItem>
              ))}
            </RevealGroup>
          ) : (
            <Reveal className="relative overflow-hidden rounded-sm border border-line bg-white px-6 py-20 text-center sm:px-12 sm:py-24">
              <span aria-hidden className="tricolor-rule absolute inset-x-0 top-0 w-full" />
              <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-forest-700/15 bg-forest-50 text-forest-700">
                <Newspaper aria-hidden className="size-6" strokeWidth={1.5} />
              </span>
              <h2 className="mx-auto mt-8 max-w-xl text-2xl font-bold sm:text-3xl">{t.empty.title}</h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">{t.empty.text}</p>
              <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href={localePath(locale, "/notre-projet")} arrow>
                  {t.empty.discover}
                </ButtonLink>
                <WhatsAppButton locale={locale} label={t.empty.write} />
              </div>
            </Reveal>
          )}
        </Container>
      </Section>
      <Section tone="white" aria-labelledby="rubriques-title" className="py-16! sm:py-20!">
        <Container>
          <h2 id="rubriques-title" className="text-2xl font-bold sm:text-3xl">
            {t.sections.title}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">{t.sections.text}</p>
          <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <div key={c.slug} className="border-t border-line pt-4">
                <dt className="font-display font-bold text-ink">{c.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{c.description}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>
      <RelatedLinks locale={locale} items={[links.project, links.housing, links.financing]} tone="paper" />
    </>
  );
}
