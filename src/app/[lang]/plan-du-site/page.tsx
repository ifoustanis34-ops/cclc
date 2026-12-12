import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { flatNavigation } from "@/content/site";
import { housingCategories } from "@/content/housing";
import { getLeaders, leaderFullName } from "@/content/leaders";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/primitives";
import { localePath, type Locale } from "@/i18n/config";
import { resolveLocale, type LangParams } from "@/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("sitemap", await resolveLocale(params));
}

function childrenFor(locale: Locale): Record<string, { label: string; href: string }[]> {
  const en = locale === "en";
  return {
    "/notre-projet": [
      { label: en ? "Context and rationale" : "Contexte et justification", href: "/notre-projet#contexte" },
      { label: en ? "Land and urban development" : "Terrains et développement urbain", href: "/notre-projet#terrains" },
    ],
    "/nos-logements": housingCategories[locale].map((c) => ({ label: c.title, href: `/nos-logements#${c.slug}` })),
    "/financement": [{ label: en ? "Partners in discussion" : "Partenaires en discussion", href: "/financement#partenaires" }],
    "/vision-et-objectifs": [
      { label: en ? "Presentation film" : "Film de présentation", href: "/vision-et-objectifs#film" },
      { label: en ? "Master plan" : "Plan de masse", href: "/vision-et-objectifs#plan-de-masse" },
    ],
    "/gouvernance": getLeaders(locale).map((l) => ({ label: leaderFullName(l), href: `/gouvernance#${l.id}` })),
  };
}

export default async function SitemapPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const en = locale === "en";
  const children = childrenFor(locale);
  const title = en ? "Site map" : "Plan du site";
  const items = [
    ...flatNavigation(locale),
    { label: en ? "Legal notice" : "Mentions légales", href: "/mentions-legales" },
    { label: en ? "Privacy policy" : "Politique de confidentialité", href: "/politique-de-confidentialite" },
  ];

  return (
    <>
      <JsonLd data={webPageJsonLd("sitemap", locale)} />
      <PageHero locale={locale} eyebrow="Navigation" title={title} breadcrumb={[{ name: title, path: "/plan-du-site" }]} />
      <Section tone="paper">
        <Container>
          <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <li key={item.href} className="border-t-2 border-forest-700 pt-5">
                <Link href={localePath(locale, item.href)} className="font-display text-lg font-bold hover:text-forest-700">
                  {item.label}
                </Link>
                {children[item.href] && (
                  <ul className="mt-3 space-y-2">
                    {children[item.href].map((c) => (
                      <li key={c.href}>
                        <Link href={localePath(locale, c.href)} className="text-sm text-muted hover:text-forest-700">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
