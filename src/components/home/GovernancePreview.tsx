import { leaders } from "@/content/leaders";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { LeaderCard } from "@/components/governance/LeaderCard";

export function GovernancePreview() {
  const [lead, ...others] = leaders;
  return (
    <Section tone="sand" aria-labelledby="gouvernance-title">
      <Container>
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Gouvernance"
            title={<span id="gouvernance-title">Les responsables du projet</span>}
            intro="Une équipe dirigeante réunissant direction générale, expertise financière et conseil stratégique."
          />
          <ButtonLink href="/gouvernance" variant="secondary" arrow className="self-start lg:self-auto">
            Découvrir la gouvernance
          </ButtonLink>
        </Reveal>

        <Reveal className="mt-14">
          <LeaderCard leader={lead} featured href={`/gouvernance#${lead.id}`} />
        </Reveal>

        <RevealGroup className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((l) => (
            <RevealItem key={l.id} className="h-full">
              <LeaderCard leader={l} href={`/gouvernance#${l.id}`} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
