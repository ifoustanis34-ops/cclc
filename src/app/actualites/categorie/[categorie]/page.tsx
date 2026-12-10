import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { categoryPath, getCategoriesWithArticles, getSortedNews, newsCategories, type NewsCategoryKey } from "@/content/news";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/primitives";
import { NewsCard } from "@/components/news/NewsCard";

type Props = { params: Promise<{ categorie: string }> };

/** Seules les rubriques contenant au moins un article sont générées : aucune page vide indexée. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getCategoriesWithArticles().map((c) => ({ categorie: c.slug }));
}

const getCategory = (slug: string) =>
  slug in newsCategories ? { slug: slug as NewsCategoryKey, ...newsCategories[slug as NewsCategoryKey] } : null;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).categorie);
  if (!c) return {};
  return buildMetadata({ title: `${c.label} — Actualités`, useTemplate: true, description: c.description, path: categoryPath(c.slug) });
}

export default async function CategoryPage({ params }: Props) {
  const c = getCategory((await params).categorie);
  if (!c) notFound();
  const articles = getSortedNews().filter((n) => n.category === c.slug);

  return (
    <>
      <PageHero
        eyebrow="Rubrique"
        title={c.label}
        intro={c.description}
        breadcrumb={[
          { name: "Actualités", path: "/actualites" },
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
