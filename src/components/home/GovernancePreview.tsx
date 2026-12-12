import Link from "next/link";
import { getLeaders } from "@/content/leaders";
import { localePath, type Locale } from "@/i18n/config";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { LeaderCard } from "@/components/governance/LeaderCard";
import { TeamGrid } from "@/components/governance/TeamGrid";

export function GovernancePreview({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const [lead, ...others] = getLeaders(locale);
  const withPhotos = others.filter((l) => l.photo);
  return (
    <Section tone="sand" aria-labelledby="gouvernance-title">
      <Container>
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={en ? "Governance" : "Gouvernance"}
            title={<span id="gouvernance-title">{en ? "The project’s leadership" : "Les responsables du projet"}</span>}
            intro={
              en
                ? "A management team combining general management, financial expertise and strategic advice."
                : "Une équipe dirigeante réunissant direction générale, expertise financière et conseil stratégique."
            }
          />
          <ButtonLink href={localePath(locale, "/gouvernance")} variant="secondary" arrow className="self-start lg:self-auto">
            {en ? "Discover our governance" : "Découvrir la gouvernance"}
          </ButtonLink>
        </Reveal>

        <Reveal className="mt-14">
          <LeaderCard locale={locale} leader={lead} featured href={localePath(locale, `/gouvernance#${lead.id}`)} />
        </Reveal>

        <TeamGrid members={withPhotos} locale={locale} className="mt-6" />

        {others.some((l) => !l.photo) && (
          <Reveal className="mt-8 rounded-sm border border-line bg-white p-6">
            <p className="eyebrow mb-3 text-[0.625rem] text-forest-600">{en ? "Expertise and advice" : "Expertise et conseil"}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {others
                .filter((l) => !l.photo)
                .map((l) => (
                  <li key={l.id} className="text-sm text-ink-soft">
                    <Link href={localePath(locale, `/gouvernance#${l.id}`)} className="font-semibold text-ink hover:text-forest-700">
                      {l.civility} {l.lastName}
                    </Link>{" "}
                    — {l.role}
                  </li>
                ))}
            </ul>
          </Reveal>
        )}
      </Container>
    </Section>
  );
}
