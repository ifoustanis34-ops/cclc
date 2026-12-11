import { programmePillars } from "@/content/programme";
import { media } from "@/content/media";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";

export function ProjectIntro() {
  return (
    <Section tone="paper" aria-labelledby="projet-title">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow="Le programme"
              title={<span id="projet-title">Construire aujourd’hui les villes de demain</span>}
            />
            <div className="prose-institutional mt-8">
              <p>
                Le Cameroun connaît un déficit important de logements décents, particulièrement dans ses grandes villes.
                Pour de nombreux ménages, l’accès à la propriété reste difficile : coût du foncier, insécurité juridique
                des terrains, absence de viabilisation et financements inadaptés.
              </p>
              <p>
                Le projet présidentiel de construction de 100&nbsp;000 logements sociaux, porté par CCLC S.A. (Cameroun Construction Logistique Consulting S.A.), propose une
                réponse globale : sécuriser le foncier, viabiliser les terrains, construire des logements adaptés aux
                différents revenus et les livrer clés en main. Son déploiement est prévu notamment à Yaoundé.
              </p>
            </div>
            <ButtonLink href="/notre-projet" variant="primary" arrow className="mt-10">
              En savoir plus
            </ButtonLink>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-6">
            <PhotoSlot
              image={media.projectOverview}
              aspect="aspect-[5/4]"
              label="Visuel du programme à venir"
              caption="Emplacement réservé à une photographie officielle du projet"
            />
          </Reveal>
        </div>

        <RevealGroup className="mt-20 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:mt-28 lg:grid-cols-3">
          {programmePillars.map((p, i) => (
            <RevealItem key={p.key} className="group bg-paper p-8 transition-colors duration-500 hover:bg-white lg:p-10">
              <span className="font-display text-xs font-bold tracking-[0.16em] text-forest-600/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-bold text-ink">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
              <span
                aria-hidden
                className="mt-6 block h-0.5 w-8 bg-forest-600/30 transition-all duration-500 group-hover:w-16 group-hover:bg-forest-600"
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
