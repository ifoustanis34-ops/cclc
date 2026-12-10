import type { Metadata } from "next";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { links } from "@/content/links";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { media } from "@/content/media";
import { programmePillars, projectLandFigures } from "@/content/programme";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink, Container, Notice, Section, SectionHeading, StatusBadge } from "@/components/ui/primitives";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { WhatsAppButton } from "@/components/ui/whatsapp";
import { YaoundeMap } from "@/components/project/YaoundeMap";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = pageMetadata("project");

const steps = [
  { title: "Sécurisation foncière", text: "Identification et sécurisation juridique des terrains d’assiette du programme." },
  { title: "Viabilisation", text: "Aménagement des sites : voiries, réseaux, assainissement et équipements." },
  { title: "Construction", text: "Réalisation de logements adaptés aux différentes catégories de revenus." },
  { title: "Livraison clés en main", text: "Remise aux acquéreurs de logements achevés, prêts à être habités." },
];

export default function ProjectPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd("project")} />
      <PageHero
        eyebrow="Projet de 100 000 logements au Cameroun"
        title="100 000 logements pour transformer durablement l’habitat au Cameroun"
        intro="Un programme national de logements conçu pour répondre au déficit d’habitat, sécuriser l’accès à la propriété et accompagner le développement urbain du pays."
        breadcrumb={[{ name: "Notre projet", path: "/notre-projet" }]}
      />

      {/* Origine & constat */}
      <Section tone="paper" aria-labelledby="origine-title">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <SectionHeading eyebrow="Origine du projet" title={<span id="origine-title">Un constat partagé, une réponse structurée</span>} />
            </Reveal>
            <Reveal delay={0.1} className="prose-institutional lg:col-span-7 lg:pt-12">
              <p>
                Le Cameroun fait face à un déficit important de logements décents. Dans les grandes agglomérations, la
                croissance démographique et l’urbanisation rapide accentuent la pression sur l’offre d’habitat, tandis que
                l’accès à la propriété reste difficile pour une large part des ménages.
              </p>
              <p>
                C’est pour répondre à ce constat qu’est né le projet présidentiel de construction de logements sociaux,
                autour d’une conviction simple résumée par sa devise : « Un Camerounais, un logement ».
              </p>
            </Reveal>
          </div>

          {/* Ambition → cadrage */}
          <Reveal className="mt-20 grid gap-6 lg:mt-28 lg:grid-cols-2">
            <div className="rounded-sm border border-line bg-white p-8 lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <p className="eyebrow text-[0.6875rem] text-muted">Ambition initiale</p>
                <StatusBadge status="evoque" />
              </div>
              <p className="mt-6 font-display text-5xl font-extrabold tracking-tight text-ink/40 lg:text-6xl">500&nbsp;000</p>
              <p className="mt-2 text-sm text-muted">logements évoqués lors de la conception du programme</p>
              <div aria-hidden className="mt-8 grid grid-cols-5 gap-1.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="h-2 rounded-full bg-line-strong" />
                ))}
              </div>
            </div>
            <div className="rounded-sm border border-forest-700 bg-forest-900 p-8 text-white lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <p className="eyebrow text-[0.6875rem] text-gold-400">Cadrage du programme</p>
                <StatusBadge status="objectif" dark />
              </div>
              <p className="mt-6 font-display text-5xl font-extrabold tracking-tight lg:text-6xl">100&nbsp;000</p>
              <p className="mt-2 text-sm text-white/65">logements : objectif retenu pour le programme</p>
              <div aria-hidden className="mt-8 grid grid-cols-5 gap-1.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={i === 0 ? "h-2 rounded-full bg-gold-400" : "h-2 rounded-full bg-white/10"} />
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Démarche */}
      <Section tone="white" aria-labelledby="demarche-title">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Notre démarche"
              title={<span id="demarche-title">Du foncier sécurisé au logement livré</span>}
              intro="Une chaîne de valeur maîtrisée, de la sécurisation des terrains à la remise des clés."
            />
          </Reveal>
          <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <RevealItem key={s.title} className="relative border-t-2 border-forest-700 pt-6">
                <span className="font-display text-4xl font-extrabold text-forest-100">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <div className="mt-16 grid gap-x-12 gap-y-6 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {programmePillars.map((p) => (
              <div key={p.key}>
                <h3 className="text-sm font-bold text-forest-800">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Terrains & développement urbain */}
      <section id="terrains" aria-labelledby="terrains-title" className="relative isolate overflow-hidden bg-forest-900 py-20 text-white sm:py-24 lg:py-32">
        <div aria-hidden className="blueprint-grid absolute inset-0 -z-10" />
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                dark
                eyebrow="Terrains et développement urbain"
                title={<span id="terrains-title">Un déploiement prévu notamment à Yaoundé</span>}
                intro="Le programme prévoit un déploiement progressif, notamment dans la capitale. Les données foncières ci-dessous ont été évoquées dans le cadre du projet et restent soumises à validation officielle."
              />
              <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
                {projectLandFigures.map((f) => (
                  <li key={f.label} className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-display text-3xl font-extrabold">
                        {f.value} <span className="text-base font-bold text-gold-400">{f.unit}</span>
                      </p>
                      <p className="mt-1 text-sm text-white/60">{f.label}</p>
                    </div>
                    <StatusBadge status={f.status} dark className="self-start sm:self-auto" />
                  </li>
                ))}
              </ul>
              <Notice dark className="mt-6">
                Aucune coordonnée géographique ni localisation précise des terrains n’est communiquée à ce stade.
              </Notice>
            </Reveal>

            <Reveal delay={0.15} className="space-y-6 lg:col-span-7">
              <YaoundeMap />
              <PhotoSlot
                dark
                image={media.officialSitesMap}
                aspect="aspect-[16/6]"
                label="Carte officielle des sites du projet"
                caption="Emplacement réservé — publication après validation"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <Section tone="paper">
        <Container>
          <Reveal className="flex flex-col items-start gap-8 rounded-sm border border-line bg-white p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold sm:text-3xl">Découvrir les catégories de logements</h2>
              <p className="mt-3 text-muted">
                Du logement social et économique au super luxe : une offre adaptée à chaque niveau de revenu.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/nos-logements" arrow>
                Nos logements
              </ButtonLink>
              <WhatsAppButton label="Poser une question" />
            </div>
          </Reveal>
        </Container>
      </Section>

      <RelatedLinks items={[links.housing, links.financing, links.governance]} tone="white" />
      <CtaBand />
    </>
  );
}
