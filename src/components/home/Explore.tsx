import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileCheck2 } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { architecturePlan, legalDocuments, masterPlan, realisations } from "@/content/institutional";
import { localePath, type Locale } from "@/i18n/config";

/** Accès aux rubriques institutionnelles : vision, architecture, réalisations, documents légaux. */
export function Explore({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const cards = [
    {
      href: "/vision-et-objectifs",
      eyebrow: en ? "Vision and objectives" : "Vision et objectifs",
      title: en ? "The project film and master plan" : "Le film du projet et son plan de masse",
      image: masterPlan[locale].src,
      alt: masterPlan[locale].alt,
    },
    {
      href: "/architecture",
      eyebrow: "Architecture",
      title: en ? "Plans and technical design" : "Plans et conception technique",
      image: architecturePlan[locale].src,
      alt: architecturePlan[locale].alt,
    },
    {
      href: "/realisations",
      eyebrow: en ? "Our work" : "Nos réalisations",
      title: en ? "Houses, interiors and landscaping" : "Maisons, intérieurs et aménagements",
      image: realisations[0].image,
      alt: realisations[0].alt[locale],
    },
  ];

  return (
    <Section tone="white" aria-labelledby="explorer-title">
      <Container>
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={en ? "Discover CCLC S.A." : "Découvrir CCLC S.A."}
            title={<span id="explorer-title">{en ? "A structured, documented project" : "Un projet structuré et documenté"}</span>}
            intro={
              en
                ? "Vision, plans, completed work and official documents: everything you need to assess the company and its project."
                : "Vision, plans, réalisations et documents officiels : tout pour apprécier le sérieux de l’entreprise et la portée de son projet."
            }
          />
        </Reveal>
        <RevealGroup className="mt-12 grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <RevealItem key={c.href}>
              <Link
                href={localePath(locale, c.href)}
                className="group relative block aspect-[4/5] overflow-hidden rounded-sm bg-forest-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500 sm:aspect-[4/3] md:aspect-[3/4] lg:aspect-[4/5]"
              >
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-950/95 via-forest-950/40 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-6">
                  <span className="block text-[0.625rem] font-bold tracking-[0.18em] text-gold-400 uppercase">{c.eyebrow}</span>
                  <span className="mt-2 flex items-end justify-between gap-4">
                    <span className="font-display text-xl leading-snug font-bold text-white">{c.title}</span>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-forest-900 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      <ArrowUpRight aria-hidden className="size-4" />
                    </span>
                  </span>
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-5">
          <Link
            href={localePath(locale, "/documents-legaux")}
            className="group flex flex-col gap-4 rounded-sm border border-line bg-paper p-6 transition-colors hover:border-forest-600/40 sm:flex-row sm:items-center sm:justify-between sm:p-7"
          >
            <span className="flex items-center gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-forest-700 text-white">
                <FileCheck2 aria-hidden className="size-5" />
              </span>
              <span>
                <span className="block font-display text-lg font-bold">{en ? "Legal and institutional documents" : "Documents légaux et institutionnels"}</span>
                <span className="block text-sm text-muted">
                  {legalDocuments.map((d) => d.reference).join(" · ")}
                </span>
              </span>
            </span>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] text-forest-700 uppercase">
              {en ? "View the documents" : "Consulter les documents"}
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}
