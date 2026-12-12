import type { Metadata } from "next";
import { Check, Users } from "lucide-react";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { getLinks } from "@/content/links";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { housingCategories, housingPendingNote } from "@/content/housing";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink, Container, Notice, Section } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { WhatsAppButton } from "@/components/ui/whatsapp";
import { CtaBand } from "@/components/home/CtaBand";
import { Faq } from "@/components/ui/Faq";
import { buyerFaq } from "@/content/faq";
import { cn } from "@/lib/cn";
import { localePath, type Localized } from "@/i18n/config";
import { resolveLocale, type LangParams } from "@/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("housing", await resolveLocale(params));
}

const copy: Localized<{
  hero: { eyebrow: string; title: string; intro: string; crumb: string; nav: string };
  notBuilt: string;
  slotLabel: string;
  category: string;
  audience: string;
  features: string;
  pending: string;
  inform: string;
  ask: string;
  message: (title: string) => string;
  faq: { eyebrow: string; title: string; intro: string };
  cta: { title: string; text: string };
}> = {
  fr: {
    hero: {
      eyebrow: "Logements sociaux et maisons clés en main au Cameroun",
      title: "Des logements adaptés à chaque niveau de revenu",
      intro:
        "Le programme se décline en quatre catégories, du logement social et économique jusqu’aux biens d’exception, toutes réalisées sur des terrains sécurisés et viabilisés.",
      crumb: "Nos logements",
      nav: "Catégories de logements",
    },
    notBuilt: "Aucun logement présenté sur cette page n’est, à ce stade, présenté comme déjà construit.",
    slotLabel: "Photographie ou perspective officielle à venir",
    category: "CATÉGORIE",
    audience: "Public visé : ",
    features: "Caractéristiques",
    pending: "Typologies, superficies et prix : à venir",
    inform: "Être informé",
    ask: "Question sur WhatsApp",
    message: (title) =>
      `Bonjour CCLC S.A., je souhaite obtenir des informations sur les logements de la catégorie « ${title} » du projet de 100 000 logements.`,
    faq: {
      eyebrow: "Questions fréquentes",
      title: "Accéder à la propriété au Cameroun",
      intro:
        "Acheter une maison, devenir propriétaire en tant que fonctionnaire, salarié ou membre de la diaspora : les réponses aux questions les plus fréquentes sur le programme.",
    },
    cta: {
      title: "Un projet d’acquisition ?",
      text: "Fonctionnaires, salariés, membres de la diaspora : faites-vous connaître pour être informés de l’ouverture des procédures d’acquisition.",
    },
  },
  en: {
    hero: {
      eyebrow: "Social housing and turnkey homes in Cameroon",
      title: "Homes suited to every income level",
      intro:
        "The programme comprises four categories, from social and affordable housing to exceptional properties, all built on secure, serviced land.",
      crumb: "Our homes",
      nav: "Housing categories",
    },
    notBuilt: "None of the homes shown on this page is presented as already built at this stage.",
    slotLabel: "Official photograph or rendering coming soon",
    category: "CATEGORY",
    audience: "Intended for: ",
    features: "Features",
    pending: "Layouts, floor areas and prices: to be announced",
    inform: "Stay informed",
    ask: "Ask on WhatsApp",
    message: (title) =>
      `Hello CCLC S.A., I would like information about homes in the “${title}” category of the 100,000-home project.`,
    faq: {
      eyebrow: "Frequently asked questions",
      title: "Becoming a homeowner in Cameroon",
      intro:
        "Buying a house, becoming a homeowner as a civil servant, employee or member of the diaspora: answers to the most frequent questions about the programme.",
    },
    cta: {
      title: "Planning to buy?",
      text: "Civil servants, employees, members of the diaspora: get in touch to be informed when the purchase procedures open.",
    },
  },
};

export default async function HousingPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const t = copy[locale];
  const links = getLinks(locale);
  const categories = housingCategories[locale];

  return (
    <>
      <JsonLd data={webPageJsonLd("housing", locale)} />
      <PageHero
        locale={locale}
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        breadcrumb={[{ name: t.hero.crumb, path: "/nos-logements" }]}
      >
        <nav aria-label={t.hero.nav} className="flex flex-wrap gap-2">
          {categories.map((c) => (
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
          <Notice>
            {housingPendingNote[locale]} {t.notBuilt}
          </Notice>
        </Container>
      </Section>

      {categories.map((c, i) => {
        return (
          <section
            key={c.slug}
            id={c.slug}
            aria-labelledby={`${c.slug}-title`}
            className={cn("py-16 sm:py-20 lg:py-24", i % 2 === 0 ? "bg-white" : "bg-sand")}
          >
            <Container>
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-20">
                <Reveal className="lg:col-span-5">
                  <p
                    aria-hidden
                    className="font-display text-7xl leading-none font-extrabold tracking-tight text-forest-100 sm:text-8xl"
                  >
                    {c.index}
                  </p>
                  <p className="mt-6 font-display text-sm font-extrabold tracking-[0.16em] text-forest-600">
                    {t.category} {c.index}
                  </p>
                  <h2 id={`${c.slug}-title`} className="mt-3 text-3xl leading-tight font-bold uppercase sm:text-4xl">
                    {c.title}
                  </h2>
                  <span aria-hidden className="tricolor-rule mt-6 block w-16" />
                </Reveal>
                <Reveal delay={0.1} className="lg:col-span-7 lg:pt-4">
                  <p className="leading-relaxed text-ink-soft">{c.description}</p>

                  <div className="mt-8 flex gap-3 rounded-sm border border-line bg-paper p-5">
                    <Users aria-hidden className="mt-0.5 size-5 shrink-0 text-forest-600" strokeWidth={1.5} />
                    <p className="text-sm text-ink-soft">
                      <span className="font-semibold text-ink">{t.audience}</span>
                      {c.audience}
                    </p>
                  </div>

                  <h3 className="eyebrow mt-8 mb-4 text-[0.6875rem] text-forest-600">{t.features}</h3>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {c.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm text-ink-soft">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-forest-600" />
                        {f}
                      </li>
                    ))}
                    <li className="flex gap-2.5 text-sm text-muted italic">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-500" />
                      {t.pending}
                    </li>
                  </ul>

                  <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <ButtonLink href={localePath(locale, "/contact")} arrow>
                      {t.inform}
                    </ButtonLink>
                    <WhatsAppButton
                      locale={locale}
                      label={t.ask}
                      message={t.message(c.title)}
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
                {t.faq.eyebrow}
              </p>
              <h2 id="faq-title" className="text-3xl leading-tight font-bold sm:text-4xl">
                {t.faq.title}
              </h2>
              <p className="mt-5 leading-relaxed text-muted">{t.faq.intro}</p>
            </div>
            <div className="lg:col-span-8">
              <Faq items={buyerFaq[locale]} locale={locale} />
            </div>
          </div>
        </Container>
      </section>
      <RelatedLinks locale={locale} items={[links.financing, links.project, links.contact]} tone="white" />
      <CtaBand locale={locale} title={t.cta.title} text={t.cta.text} />
    </>
  );
}
