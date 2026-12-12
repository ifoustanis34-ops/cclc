import { Briefcase, Building2, Globe, KeyRound, LandPlot, TrendingDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ambitions, type AmbitionKey } from "@/content/programme";
import type { Locale } from "@/i18n/config";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { RingsMotif } from "@/components/ui/RingsMotif";

const icons: Record<AmbitionKey, LucideIcon> = {
  deficit: TrendingDown,
  propriete: KeyRound,
  infra: Building2,
  fonctionnaires: Briefcase,
  diaspora: Globe,
  urbain: LandPlot,
};

export function Vision({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <Section tone="forest" className="isolate overflow-hidden" aria-labelledby="vision-title">
      <div aria-hidden className="blueprint-grid absolute inset-0 -z-10" />
      <RingsMotif className="absolute -bottom-64 -left-64 -z-10 w-[640px] opacity-[0.08]" />
      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              dark
              eyebrow={en ? "Vision and ambition" : "Vision et ambition"}
              title={<span id="vision-title">{en ? "A transformative programme for Cameroon’s future" : "Un programme structurant pour l’avenir du Cameroun"}</span>}
              intro={
                en
                  ? "Beyond building homes, the programme aims to bring lasting change to living conditions and to support the development of Cameroonian cities."
                  : "Au-delà de la construction de logements, le programme vise à transformer durablement les conditions d’habitat et à accompagner le développement des villes camerounaises."
              }
            />
          </Reveal>
          <RevealGroup className="grid gap-px overflow-hidden rounded-sm bg-white/10 sm:grid-cols-2 lg:col-span-7">
            {ambitions[locale].map((a) => {
              const Icon = icons[a.key];
              return (
                <RevealItem key={a.key} className="bg-forest-900 p-8 transition-colors duration-500 hover:bg-forest-800">
                  <Icon aria-hidden className="size-6 text-gold-400" strokeWidth={1.5} />
                  <h3 className="mt-5 text-base font-bold text-white">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{a.text}</p>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </Container>
    </Section>
  );
}
