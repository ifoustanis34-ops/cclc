import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { categoryPath, getCategoriesWithArticles, getSortedNews, newsCategories, type NewsCategoryKey } from "@/content/news";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/primitives";
import { NewsCard } from "@/components/news/NewsCard";
import type { Locale } from "@/i18n/config";
import { isLocale } from "@/i18n/config";

type Props = { params: Promise<{ lang: string; categorie: string }> };

/** Seules les rubriques contenant au moins un article sont générées : aucune page vide indexée. */
export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  return isLocale(params.lang) ? getCategoriesWithArticles(params.lang).map((c) => ({ categorie: c.slug })) : [];
}

async function load(params: Props["params"]) {
  const { lang, categorie } = await params;
  const locale: Locale = isLocale(lang) ? lang : "fr";
  const cats = newsCategories[locale];
  const c = categorie in cats ? { slug: categorie as NewsCategoryKey, ...cats[categorie as NewsCategoryKey] } : null;
  return { locale, c };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, c } = await load(params);
  if (!c) return {};
  return buildMetadata({
    locale,
    singleLanguage: true,
    title: `${c.label} — ${locale === "en" ? "News" : "Actualités"}`,
    useTemplate: true,
    description: c.description,
    path: categoryPath(c.slug),
  });
}

export default async function CategoryPage({ params }: Props) {
  const { locale, c } = await load(params);
  if (!c) notFound();
  const articles = getSortedNews(locale).filter((n) => n.category === c.slug);

  return (
    <>
      <PageHero
        locale={locale}
        eyebrow={locale === "en" ? "Section" : "Rubrique"}
        title={c.label}
        intro={c.description}
        breadcrumb={[
          { name: locale === "en" ? "News" : "Actualités", path: "/actualites" },
          { name: c.label, path: categoryPath(c.slug) },
        ]}
      />
      <Section tone="paper">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <NewsCard key={a.slug} article={a} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
