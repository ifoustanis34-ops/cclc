import type { Metadata } from "next";
import { Check, Users } from "lucide-react";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { links } from "@/content/links";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { housingCategories, housingPendingNote } from "@/content/housing";
import { media } from "@/content/media";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink, Container, Notice, Section } from "@/components/ui/primitives";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/motion";
import { WhatsAppButton } from "@/components/ui/whatsapp";
import { CtaBand } from "@/components/home/CtaBand";
import { Faq } from "@/components/ui/Faq";
import { buyerFaq } from "@/content/faq";
import { cn } from "@/lib/cn";

export const metadata: Metadata = pageMetadata("housing");

export default function HousingPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd("housing")} />
      <PageHero
        eyebrow="Logements sociaux et maisons clés en main au Cameroun"
        title="Des logements adaptés à chaque niveau de revenu"
        intro="Le programme se décline en quatre catégories, du logement social et économique jusqu’aux biens d’exception, toutes réalisées sur des terrains sécurisés et viabilisés."
        breadcrumb={[{ name: "Nos logements", path: "/nos-logements" }]}
      >
        <nav aria-label="Catégories de logements" className="flex flex-wrap gap-2">
          {housingCategories.map((c) => (
            <a
              key={c.slug}
              href={`#${c.slug}`}
              className="rounded-sm border border-white/20 px-4 py-2 text-xs font-semibold text-white/80 transition-colors hover:border-white hover:text-white"
            >
              {c.index} · {c.shortTitle}
            </a>
          ))}
        </nav>
      </PageHero>

      <Section tone="paper" className="py-12! sm:py-16!">
        <Container>
          <Notice>{housingPendingNote} Aucun logement présenté sur cette page n’est, à ce stade, présenté comme déjà construit.</Notice>
        </Container>
      </Section>

      {housingCategories.map((c, i) => {
        const reverse = i % 2 === 1;
        return (
          <section
            key={c.slug}
            id={c.slug}
            aria-labelledby={`${c.slug}-title`}
            className={cn("py-16 sm:py-20 lg:py-24", i % 2 === 0 ? "bg-white" : "bg-sand")}
          >
            <Container>
              <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
                <Reveal className={cn("lg:col-span-6", reverse && "lg:order-2")}>
                  <PhotoSlot
                    image={media.housing[c.slug]}
                    aspect="aspect-[4/3]"
                    label="Photographie ou perspective officielle à venir"
                    caption={c.title}
                  />
                </Reveal>
                <Reveal delay={0.1} className={cn("lg:col-span-6", reverse && "lg:order-1")}>
                  <p className="font-display text-sm font-extrabold tracking-[0.16em] text-forest-600">CATÉGORIE {c.index}</p>
                  <h2 id={`${c.slug}-title`} className="mt-3 text-3xl leading-tight font-bold uppercase sm:text-4xl">
                    {c.title}
                  </h2>
                  <p className="mt-6 leading-relaxed text-ink-soft">{c.description}</p>

                  <div className="mt-8 flex gap-3 rounded-sm border border-line bg-paper p-5">
                    <Users aria-hidden className="mt-0.5 size-5 shrink-0 text-forest-600" strokeWidth={1.5} />
                    <p className="text-sm text-ink-soft">
                      <span className="font-semibold text-ink">Public visé : </span>
                      {c.audience}
                    </p>
                  </div>

                  <h3 className="eyebrow mt-8 mb-4 text-[0.6875rem] text-forest-600">Caractéristiques</h3>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {c.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm text-ink-soft">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-forest-600" />
                        {f}
                      </li>
                    ))}
                    <li className="flex gap-2.5 text-sm text-muted italic">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-500" />
                      Typologies, superficies et prix : à venir
                    </li>
                  </ul>

                  <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <ButtonLink href="/contact" arrow>
                      Être informé
                    </ButtonLink>
                    <WhatsAppButton
                      label="Question sur WhatsApp"
                      message={`Bonjour CCLC S.A., je souhaite obtenir des informations sur les logements de la catégorie « ${c.title} » du projet de 100 000 logements.`}
                    />
                  </div>
                </Reveal>
              </div>
            </Container>
          </section>
        );
      })}

      <section id="questions-frequentes" aria-labelledby="faq-title" className="scroll-mt-24 bg-paper py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-5 flex items-center gap-3 text-forest-600">
                <span aria-hidden className="h-px w-8 bg-forest-600/60" />
                Questions fréquentes
              </p>
              <h2 id="faq-title" className="text-3xl leading-tight font-bold sm:text-4xl">
                Accéder à la propriété au Cameroun
              </h2>
              <p className="mt-5 leading-relaxed text-muted">
                Acheter une maison, devenir propriétaire en tant que fonctionnaire, salarié ou membre de la diaspora : les
                réponses aux questions les plus fréquentes sur le programme.
              </p>
            </div>
            <div className="lg:col-span-8">
              <Faq items={buyerFaq} />
            </div>
          </div>
        </Container>
      </section>
      <RelatedLinks items={[links.financing, links.project, links.contact]} tone="white" />
      <CtaBand
        title="Un projet d’acquisition ?"
        text="Fonctionnaires, salariés, membres de la diaspora : faites-vous connaître pour être informés de l’ouverture des procédures d’acquisition."
      />
    </>
  );
}
