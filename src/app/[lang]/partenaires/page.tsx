import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { ButtonLink, Container, JsonLd, Notice, Section, SectionHeading } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { CtaBand } from "@/components/home/CtaBand";
import { PartnerMarquee } from "@/components/partners/PartnerMarquee";
import { partnerGroups, partners, type PartnerGroup } from "@/content/institutional";
import { getLinks } from "@/content/links";
import { localePath, type Localized } from "@/i18n/config";
import { resolveLocale, type LangParams } from "@/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("partners", await resolveLocale(params));
}

const order: PartnerGroup[] = ["institutional", "industrial", "financial"];

const copy: Localized<{
  hero: { eyebrow: string; title: string; intro: string; crumb: string };
  band: string;
  groups: { eyebrow: string; title: string; intro: string };
  vitala: { text: string; link: string };
  notice: string;
  cta: { title: string; text: string; message: string };
}> = {
  fr: {
    hero: {
      eyebrow: "Un réseau au service du programme",
      title: "Nos partenaires institutionnels et stratégiques",
      intro:
        "Institutions publiques, industriels de la construction et groupes financiers : CCLC S.A. s’entoure d’acteurs de référence pour concevoir, financer et réaliser ses projets.",
      crumb: "Nos partenaires",
    },
    band: "Ils accompagnent CCLC S.A.",
    groups: {
      eyebrow: "Par domaine",
      title: "Des compétences complémentaires",
      intro: "Les partenaires de CCLC S.A. couvrent l’ensemble de la chaîne de valeur d’un projet immobilier d’envergure.",
    },
    vitala: { text: "Partenaire financier du programme.", link: "Voir le financement" },
    notice:
      "Partenaires présentés dans le press-book officiel de CCLC S.A. Les logos sont reproduits dans leurs couleurs et proportions d’origine et restent la propriété de leurs titulaires respectifs. Les modalités de chaque partenariat sont précisées au fur et à mesure de leur formalisation.",
    cta: {
      title: "Devenir partenaire de CCLC S.A.",
      text: "Institutions, industriels, banques et investisseurs : échangeons sur votre contribution au programme.",
      message: "Bonjour CCLC S.A., je souhaite échanger au sujet d’un partenariat avec votre entreprise.",
    },
  },
  en: {
    hero: {
      eyebrow: "A network serving the programme",
      title: "Our institutional and strategic partners",
      intro:
        "Public institutions, construction industry leaders and financial groups: CCLC S.A. works with leading players to design, finance and deliver its projects.",
      crumb: "Our partners",
    },
    band: "They support CCLC S.A.",
    groups: {
      eyebrow: "By field",
      title: "Complementary expertise",
      intro: "CCLC S.A.’s partners cover the entire value chain of a large-scale real estate project.",
    },
    vitala: { text: "Financial partner of the programme.", link: "See financing" },
    notice:
      "Partners presented in the official CCLC S.A. press book. Logos are reproduced in their original colours and proportions and remain the property of their respective owners. The terms of each partnership are specified as they are formalised.",
    cta: {
      title: "Become a partner of CCLC S.A.",
      text: "Institutions, manufacturers, banks and investors: let’s discuss your contribution to the programme.",
      message: "Hello CCLC S.A., I would like to discuss a partnership with your company.",
    },
  },
};

export default async function PartnersPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const t = copy[locale];
  const g = partnerGroups[locale];
  const links = getLinks(locale);

  const itemList = {
    "@type": "ItemList",
    name: t.hero.title,
    itemListElement: partners.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Organization", name: p.name } })),
  };

  return (
    <>
      <JsonLd data={webPageJsonLd("partners", locale, { mainEntity: itemList })} />
      <PageHero
        locale={locale}
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        breadcrumb={[{ name: t.hero.crumb, path: "/partenaires" }]}
      />

      {/* Bande défilante */}
      <section aria-label={t.band} className="border-b border-line bg-white py-12 sm:py-14">
        <Container>
          <p className="eyebrow mb-6 flex items-center justify-center gap-3 text-center text-forest-600">
            <span aria-hidden className="h-px w-8 bg-forest-600/50" />
            {t.band}
            <span aria-hidden className="h-px w-8 bg-forest-600/50" />
          </p>
        </Container>
        <PartnerMarquee locale={locale} />
      </section>

      {/* Par catégorie */}
      <Section tone="paper" aria-labelledby="domaines-title">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={t.groups.eyebrow} title={<span id="domaines-title">{t.groups.title}</span>} intro={t.groups.intro} />
          </Reveal>
          <div className="mt-16 space-y-16">
            {order.map((key) => {
              const list = partners.filter((p) => p.group === key);
              return (
                <div key={key} className="grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-12">
                  <Reveal className="lg:col-span-4">
                    <h2 className="text-2xl font-bold">{g[key].title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{g[key].text}</p>
                  </Reveal>
                  <RevealGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-8">
                    {list.map((p) => (
                      <RevealItem key={p.id}>
                        <figure className="group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:border-forest-600/40 hover:shadow-[0_24px_48px_-30px_rgba(4,25,13,0.45)]">
                          <div className="flex h-32 items-center justify-center p-6">
                            {p.logo ? (
                              <Image
                                src={p.logo}
                                alt={p.name}
                                sizes="220px"
                                className="h-auto max-h-20 w-auto max-w-full object-contain"
                              />
                            ) : (
                              <span className="text-center font-display text-xl font-extrabold tracking-[0.18em] text-forest-900 uppercase">
                                {p.name}
                              </span>
                            )}
                          </div>
                          <figcaption className="mt-auto border-t border-line px-4 py-3 text-xs font-semibold text-ink-soft">
                            {p.name}
                            {p.id === "vitala" && (
                              <span className="mt-1 block font-normal text-muted">
                                {t.vitala.text}{" "}
                                <a href={localePath(locale, "/financement")} className="font-semibold text-forest-700 underline underline-offset-2">
                                  {t.vitala.link}
                                </a>
                              </span>
                            )}
                          </figcaption>
                        </figure>
                      </RevealItem>
                    ))}
                  </RevealGroup>
                </div>
              );
            })}
          </div>
          <Notice className="mt-16 max-w-4xl">{t.notice}</Notice>
          <div className="mt-10">
            <ButtonLink href={localePath(locale, "/documents-legaux")} variant="secondary" arrow>
              {locale === "en" ? "Legal documents" : "Documents légaux"}
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <RelatedLinks locale={locale} items={[links.financing, links.realisations, links.legalDocs]} tone="white" />
      <CtaBand locale={locale} title={t.cta.title} text={t.cta.text} whatsappMessage={t.cta.message} />
    </>
  );
}
