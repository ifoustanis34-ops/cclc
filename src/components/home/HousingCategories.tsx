import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { housingCategories, housingPendingNote } from "@/content/housing";
import { Container, Notice, Section, SectionHeading } from "@/components/ui/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { localePath, type Locale } from "@/i18n/config";

export function HousingCategories({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <Section tone="sand" aria-labelledby="logements-title">
      <Container>
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={en ? "Our homes" : "Nos logements"}
            title={<span id="logements-title">{en ? "Homes designed for every income level" : "Une offre pensée pour chaque niveau de revenu"}</span>}
            intro={
              en
                ? "Four housing categories to meet the diverse needs of Cameroonian households and the diaspora."
                : "Quatre catégories de logements pour répondre à la diversité des besoins des ménages camerounais et de la diaspora."
            }
          />
          <Notice className="max-w-sm lg:mb-2">{housingPendingNote[locale]}</Notice>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {housingCategories[locale].map((c) => (
            <RevealItem key={c.slug} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-white transition-all duration-500 ease-(--ease-institutional) hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(4,25,13,0.25)]">
                <div className="flex items-center justify-between border-b border-line bg-forest-900 px-7 py-5">
                  <span className="font-display text-3xl font-extrabold tracking-tight text-white">{c.index}</span>
                  <span aria-hidden className="tricolor-rule w-12" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-lg leading-snug font-bold text-ink uppercase">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{c.summary}</p>
                  <div className="mt-6 border-t border-line pt-5">
                    <p className="eyebrow mb-3 text-[0.625rem] text-forest-600">{en ? "Features" : "Caractéristiques"}</p>
                    <ul className="space-y-2">
                      {c.features.map((f) => (
                        <li key={f} className="flex gap-2.5 text-sm text-ink-soft">
                          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-forest-600" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={localePath(locale, `/nos-logements#${c.slug}`)}
                    className="mt-auto inline-flex items-center gap-2 pt-8 text-xs font-bold tracking-[0.1em] text-forest-700 uppercase hover:text-forest-900"
                    aria-label={en ? `Learn more about the ${c.title} category` : `En savoir plus sur la catégorie ${c.title}`}
                  >
                    {en ? "Learn more" : "En savoir plus"}
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
