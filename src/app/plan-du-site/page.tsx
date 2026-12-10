import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { navigation } from "@/content/site";
import { housingCategories } from "@/content/housing";
import { leaders, leaderFullName } from "@/content/leaders";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/primitives";

export const metadata: Metadata = pageMetadata("sitemap");

const children: Record<string, { label: string; href: string }[]> = {
  "/notre-projet": [{ label: "Terrains et développement urbain", href: "/notre-projet#terrains" }],
  "/nos-logements": housingCategories.map((c) => ({ label: c.title, href: `/nos-logements#${c.slug}` })),
  "/gouvernance": leaders.map((l) => ({ label: leaderFullName(l), href: `/gouvernance#${l.id}` })),
};

export default function SitemapPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd("sitemap")} />
      <PageHero eyebrow="Navigation" title="Plan du site" breadcrumb={[{ name: "Plan du site", path: "/plan-du-site" }]} />
      <Section tone="paper">
        <Container>
          <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {[...navigation, { label: "Mentions légales", href: "/mentions-legales" }, { label: "Politique de confidentialité", href: "/politique-de-confidentialite" }].map(
              (item) => (
                <li key={item.href} className="border-t-2 border-forest-700 pt-5">
                  <Link href={item.href} className="font-display text-lg font-bold hover:text-forest-700">
                    {item.label}
                  </Link>
                  {children[item.href] && (
                    <ul className="mt-3 space-y-2">
                      {children[item.href].map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="text-sm text-muted hover:text-forest-700">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ),
            )}
          </ul>
        </Container>
      </Section>
    </>
  );
}
