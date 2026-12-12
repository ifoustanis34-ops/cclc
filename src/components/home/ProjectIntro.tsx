import { programmePillars } from "@/content/programme";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { ZoomableFigure } from "@/components/media/ZoomableFigure";
import { architecturePlan } from "@/content/institutional";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { localePath, type Locale, type Localized } from "@/i18n/config";

const copy: Localized<{ eyebrow: string; title: string; p1: string; p2: string; more: string; slotLabel: string; slotCaption: string }> = {
  fr: {
    eyebrow: "Le programme",
    title: "Construire aujourd’hui les villes de demain",
    p1: "Le Cameroun connaît un déficit important de logements décents, particulièrement dans ses grandes villes : selon l’Institut national de la statistique, le besoin en logements sociaux est estimé à 4 millions d’unités sur l’ensemble du territoire. Pour de nombreux ménages, l’accès à la propriété reste difficile : coût du foncier, insécurité juridique des terrains, absence de viabilisation et financements inadaptés.",
    p2: "Le projet présidentiel de construction de 100 000 logements sociaux, porté par CCLC S.A. (Cameroun Construction Logistique Consulting S.A.), propose une réponse globale : sécuriser le foncier, viabiliser les terrains, construire des logements adaptés aux différents revenus et les livrer clés en main. Son déploiement est prévu notamment à Yaoundé.",
    more: "En savoir plus",
    slotLabel: "Visuel du programme à venir",
    slotCaption: "Référentiel architectural (perspectives d’illustration) : typologies de villas, lagon central et équipements. Cliquez pour agrandir.",
  },
  en: {
    eyebrow: "The programme",
    title: "Building tomorrow’s cities today",
    p1: "Cameroon faces a significant shortage of decent housing, especially in its major cities: according to the National Institute of Statistics, the need for social housing is estimated at 4 million units nationwide. For many households, home ownership remains out of reach because of land costs, insecure land tenure, unserviced plots and unsuitable financing.",
    p2: "The presidential project to build 100,000 social housing units, led by CCLC S.A. (Cameroun Construction Logistique Consulting S.A.), offers a comprehensive response: securing land, servicing plots, building homes suited to different incomes and delivering them turnkey. Deployment is planned notably in Yaoundé.",
    more: "Learn more",
    slotLabel: "Programme visual coming soon",
    slotCaption: "Architectural reference (illustrative renderings): villa types, central lagoon and facilities. Click to enlarge.",
  },
};

export function ProjectIntro({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <Section tone="paper" aria-labelledby="projet-title">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-6">
            <SectionHeading eyebrow={t.eyebrow} title={<span id="projet-title">{t.title}</span>} />
            <div className="prose-institutional mt-8">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
            </div>
            <ButtonLink href={localePath(locale, "/notre-projet")} variant="primary" arrow className="mt-10">
              {t.more}
            </ButtonLink>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-6">
            <ZoomableFigure
              item={architecturePlan[locale]}
              locale={locale}
              showCaption={false}
              sizes="(min-width: 1024px) 50vw, 100vw"
              frameClassName="bg-white p-1.5 shadow-[0_32px_64px_-40px_rgba(4,25,13,0.5)]"
            />
            <p className="mt-4 text-xs leading-relaxed text-muted">{t.slotCaption}</p>
          </Reveal>
        </div>

        <RevealGroup className="mt-20 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:mt-28 lg:grid-cols-3">
          {programmePillars[locale].map((p, i) => (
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
