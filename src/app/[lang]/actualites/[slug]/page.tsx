import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { buildMetadata, seoIds } from "@/lib/seo";
import { site } from "@/content/site";
import { categoryPath, getArticle, news, newsCategories, type ArticleBlock } from "@/content/news";
import { getLinks, type InternalLink } from "@/content/links";
import { PageHero } from "@/components/ui/PageHero";
import { Container, JsonLd, Section } from "@/components/ui/primitives";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { formatDate } from "@/components/news/NewsCard";
import { localePath } from "@/i18n/config";
import { resolveLocale } from "@/i18n/page";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { lang: string } }) {
  return news.filter((n) => n.locale === params.lang).map((n) => ({ slug: n.slug }));
}

async function load(params: Props["params"]) {
  const locale = await resolveLocale(params);
  return { locale, article: getArticle(locale, (await params).slug) };
}

const imageUrl = (src: unknown) => (typeof src === "string" ? src : (src as { src: string }).src);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, article: a } = await load(params);
  if (!a) return {};
  return buildMetadata({
    locale,
    singleLanguage: true,
    title: a.seoTitle ?? a.title,
    useTemplate: true,
    description: a.description,
    path: `/actualites/${a.slug}`,
    type: "article",
    publishedTime: a.date,
    modifiedTime: a.updated ?? a.date,
    images: a.image ? [{ url: imageUrl(a.image.src), alt: a.image.alt }] : undefined,
  });
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-12 text-2xl font-bold text-ink sm:text-3xl">{block.text}</h2>;
    case "h3":
      return <h3 className="mt-8 text-xl font-bold text-ink">{block.text}</h3>;
    case "ul":
      return (
        <ul className="mt-5 list-disc space-y-2 pl-6 text-ink-soft marker:text-forest-600">
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    default:
      return <p className="mt-5 leading-[1.8] text-ink-soft">{block.text}</p>;
  }
}

export default async function ArticlePage({ params }: Props) {
  const { locale, article: a } = await load(params);
  if (!a) notFound();
  const en = locale === "en";
  const links = getLinks(locale);
  const cat = newsCategories[locale][a.category];
  const url = seoIds.absL(locale, `/actualites/${a.slug}`);
  const related: InternalLink[] = (a.related ?? ["/notre-projet", "/nos-logements", "/financement"])
    .map((href) => Object.values(links).find((l) => l.href === href))
    .filter((l): l is InternalLink => Boolean(l));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": a.official ? "NewsArticle" : "Article",
          "@id": `${url}#article`,
          headline: a.title,
          description: a.description,
          datePublished: a.date,
          dateModified: a.updated ?? a.date,
          inLanguage: locale,
          articleSection: cat.label,
          author: { "@type": "Organization", name: a.author.name, url: site.url },
          publisher: { "@id": seoIds.ORG_ID },
          isPartOf: { "@id": seoIds.WEBSITE_ID },
          mainEntityOfPage: url,
          ...(a.image ? { image: `${site.url}${imageUrl(a.image.src)}` } : {}),
        }}
      />
      <PageHero
        locale={locale}
        eyebrow={cat.label}
        title={a.title}
        breadcrumb={[
          { name: en ? "News" : "Actualités", path: "/actualites" },
          { name: a.title, path: `/actualites/${a.slug}` },
        ]}
      >
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/65">
          <span>
            {en ? "Published on" : "Publié le"} <time dateTime={a.date}>{formatDate(a.date, locale)}</time>
          </span>
          {a.updated && a.updated !== a.date && (
            <span>
              {en ? "Updated on" : "Mis à jour le"} <time dateTime={a.updated}>{formatDate(a.updated, locale)}</time>
            </span>
          )}
          <span>
            {en ? "By" : "Par"} {a.author.name}
            {a.author.role ? `, ${a.author.role}` : ""}
          </span>
        </p>
      </PageHero>

      <Section tone="paper">
        <Container className="max-w-3xl!">
          {a.image && (
            <PhotoSlot locale={locale} image={a.image} aspect="aspect-[16/9]" priority sizes="(min-width: 768px) 768px, 100vw" className="mb-12" />
          )}
          <article>
            <p className="font-display text-xl leading-relaxed font-medium text-ink">{a.intro}</p>
            {a.body.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </article>
          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-8">
            <Link
              href={localePath(locale, "/actualites")}
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] text-forest-700 uppercase hover:text-forest-900"
            >
              <ArrowLeft aria-hidden className="size-4" />
              {en ? "All news" : "Toutes les actualités"}
            </Link>
            <Link href={localePath(locale, categoryPath(a.category))} className="text-sm font-semibold text-forest-700 underline underline-offset-4">
              {en ? "Section:" : "Rubrique :"} {cat.label}
            </Link>
          </div>
        </Container>
      </Section>
      {related.length > 0 && <RelatedLinks locale={locale} items={related} tone="white" />}
    </>
  );
}
