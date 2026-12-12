import type { Metadata } from "next";
import { Building2, Check, Home, Landmark } from "lucide-react";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { site } from "@/content/site";
import { ButtonLink, Container, JsonLd, Notice, Section, SectionHeading } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { CtaBand } from "@/components/home/CtaBand";
import { Gallery } from "@/components/media/Gallery";
import { constructionFields, housesBuilt, realisationCategories, realisations, type RealisationCategory } from "@/content/institutional";
import { getLinks } from "@/content/links";
import { localePath, type Localized } from "@/i18n/config";
import { resolveLocale, type LangParams } from "@/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("realisations", await resolveLocale(params));
}

const copy: Localized<{
  hero: { eyebrow: string; title: string; intro: string; crumb: string };
  gallery: { eyebrow: string; title: string; intro: string };
  houses: { eyebrow: string; title: string; intro: string };
  fields: { eyebrow: string; title: string; private: string; public: string };
  approach: { quote: string; text: string };
  notice: string;
  cta: { title: string; text: string };
}> = {
  fr: {
    hero: {
      eyebrow: "Savoir-faire et fiabilité",
      title: "Nos réalisations",
      intro:
        "Maisons modernes et autonomes, design d’intérieur et aménagements extérieurs : un aperçu concret de la capacité technique et opérationnelle de CCLC S.A.",
      crumb: "Nos réalisations",
    },
    gallery: {
      eyebrow: "Galerie",
      title: "Des réalisations soignées, du gros œuvre aux finitions",
      intro: "Cliquez sur une image pour l’agrandir et la parcourir en plein écran.",
    },
    houses: {
      eyebrow: "Maisons construites",
      title: "Des maisons modernes et autonomes",
      intro: "Exemples de maisons présentées dans le press-book de CCLC S.A.",
    },
    fields: {
      eyebrow: "Domaines d’intervention",
      title: "Construire pour la vie",
      private: "Constructions privées et d’entreprise",
      public: "Constructions publiques",
    },
    approach: {
      quote: "« Construire intelligemment et durablement, dans la qualité, les délais et le budget donné. »",
      text: "Les fondamentaux de la stratégie de CCLC S.A.",
    },
    notice:
      "Visuels et légendes issus du press-book officiel de CCLC S.A. (rubriques « Nos réalisations », « Design d’intérieur » et « Aménagement extérieur »). Ils illustrent le savoir-faire de l’entreprise et ne représentent pas les logements du programme de 100 000 logements, dont la construction n’a pas encore débuté.",
    cta: {
      title: "Un projet de construction ?",
      text: "Maison individuelle, immeuble, bâtiment public ou aménagement : présentez votre projet aux équipes de CCLC S.A.",
    },
  },
  en: {
    hero: {
      eyebrow: "Expertise and reliability",
      title: "Our work",
      intro:
        "Modern self-sufficient houses, interior design and landscaping: a concrete overview of the technical and operational capacity of CCLC S.A.",
      crumb: "Our work",
    },
    gallery: {
      eyebrow: "Gallery",
      title: "Carefully executed work, from structure to finishes",
      intro: "Click on an image to enlarge it and browse in full screen.",
    },
    houses: {
      eyebrow: "Houses built",
      title: "Modern, self-sufficient houses",
      intro: "Examples of houses presented in the CCLC S.A. press book.",
    },
    fields: {
      eyebrow: "Fields of work",
      title: "Building for life",
      private: "Private and corporate buildings",
      public: "Public buildings",
    },
    approach: {
      quote: "“Building smartly and sustainably, with quality, on time and within budget.”",
      text: "The fundamentals of CCLC S.A.’s strategy.",
    },
    notice:
      "Images and captions taken from the official CCLC S.A. press book (“Our work”, “Interior design” and “Landscaping” sections). They illustrate the company’s expertise and do not show homes from the 100,000-home programme, whose construction has not yet started.",
    cta: {
      title: "A construction project?",
      text: "Detached house, building, public facility or landscaping: present your project to the CCLC S.A. teams.",
    },
  },
};

const order: RealisationCategory[] = ["maisons", "interieur", "exterieur"];

export default async function RealisationsPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const t = copy[locale];
  const cats = realisationCategories[locale];
  const fields = constructionFields[locale];
  const links = getLinks(locale);

  const items = realisations.map((r) => ({
    id: r.id,
    category: r.category,
    src: r.image,
    alt: r.alt[locale],
    caption: r.caption?.[locale],
  }));

  const gallery = {
    "@type": "ImageGallery",
    name: t.hero.title,
    image: realisations.map((r) => ({
      "@type": "ImageObject",
      contentUrl: `${site.url}${r.image.src}`,
      description: r.caption?.[locale] ?? r.alt[locale],
      width: r.image.width,
      height: r.image.height,
    })),
  };

  return (
    <>
      <JsonLd data={webPageJsonLd("realisations", locale, { mainEntity: gallery })} />
      <PageHero
        locale={locale}
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        breadcrumb={[{ name: t.hero.crumb, path: "/realisations" }]}
      >
        <ul className="flex flex-wrap gap-2">
          {order.map((c) => (
            <li key={c} className="rounded-sm border border-white/20 px-4 py-2 text-xs font-semibold text-white/80">
              {cats[c].title}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Galerie */}
      <Section tone="paper" aria-labelledby="galerie-title">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={t.gallery.eyebrow} title={<span id="galerie-title">{t.gallery.title}</span>} intro={t.gallery.intro} />
          </Reveal>
          <div className="mt-12">
            <Gallery items={items} categories={order.map((k) => ({ key: k, label: cats[k].title }))} locale={locale} />
          </div>
          <Notice className="mt-10 max-w-4xl">{t.notice}</Notice>
        </Container>
      </Section>

      {/* Maisons construites */}
      <Section tone="white" aria-labelledby="maisons-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionHeading eyebrow={t.houses.eyebrow} title={<span id="maisons-title">{t.houses.title}</span>} intro={t.houses.intro} />
            </Reveal>
            <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {housesBuilt[locale].map((h) => (
                <RevealItem key={h} className="flex gap-4 rounded-sm border border-line bg-paper p-6">
                  <Home aria-hidden className="mt-0.5 size-5 shrink-0 text-forest-600" strokeWidth={1.5} />
                  <p className="font-semibold text-ink">{h}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </Section>

      {/* Domaines */}
      <section aria-labelledby="domaines-title" className="relative isolate overflow-hidden bg-forest-900 py-20 text-white sm:py-24 lg:py-28">
        <div aria-hidden className="blueprint-grid absolute inset-0 -z-10" />
        <Container>
          <Reveal>
            <SectionHeading dark eyebrow={t.fields.eyebrow} title={<span id="domaines-title">{t.fields.title}</span>} />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              { title: t.fields.private, list: fields.private, Icon: Building2 },
              { title: t.fields.public, list: fields.public, Icon: Landmark },
            ].map(({ title, list, Icon }, i) => (
              <Reveal key={title} delay={i * 0.1} className="rounded-sm bg-white/5 p-8 ring-1 ring-white/10">
                <Icon aria-hidden className="size-6 text-gold-400" strokeWidth={1.5} />
                <h3 className="mt-4 text-xl font-bold">{title}</h3>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {list.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm text-white/75">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-gold-400" />
                      {f}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 border-t border-white/10 pt-10">
            <p className="max-w-3xl font-display text-xl leading-snug font-semibold sm:text-2xl">{t.approach.quote}</p>
            <p className="mt-3 text-sm text-white/55">{t.approach.text}</p>
            <ButtonLink href={localePath(locale, "/architecture")} variant="light" arrow className="mt-8">
              {locale === "en" ? "Architecture and plans" : "Architecture et plans"}
            </ButtonLink>
          </Reveal>
        </Container>
      </section>

      <RelatedLinks locale={locale} items={[links.architecture, links.partners, links.about]} tone="paper" />
      <CtaBand locale={locale} title={t.cta.title} text={t.cta.text} />
    </>
  );
}
