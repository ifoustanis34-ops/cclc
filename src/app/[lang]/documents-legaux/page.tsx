import type { Metadata } from "next";
import { Download, FileCheck2, Landmark, ShieldCheck } from "lucide-react";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { Container, JsonLd, Notice, Section, SectionHeading } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/motion";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { CtaBand } from "@/components/home/CtaBand";
import { LegalDocuments } from "@/components/media/LegalDocuments";
import { legalDocuments, legalDossier } from "@/content/institutional";
import { getLinks } from "@/content/links";
import { site } from "@/content/site";
import { seoIds } from "@/lib/seo";
import type { Localized } from "@/i18n/config";
import { resolveLocale, type LangParams } from "@/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("legalDocs", await resolveLocale(params));
}

const copy: Localized<{
  hero: { eyebrow: string; title: string; intro: string; crumb: string };
  identity: { eyebrow: string; title: string; intro: string; rows: [string, string][] };
  docs: { eyebrow: string; title: string; intro: string };
  dossier: { title: string; text: string; button: string };
  pillars: { title: string; text: string }[];
  notice: string;
}> = {
  fr: {
    hero: {
      eyebrow: "Transparence et conformité",
      title: "Documents légaux et institutionnels",
      intro:
        "Une société régulièrement constituée, immatriculée et à jour de ses obligations fiscales. Consultez les justificatifs officiels de Cameroun Construction Logistique Consulting S.A.",
      crumb: "Documents légaux",
    },
    identity: {
      eyebrow: "Fiche d’identité légale",
      title: "CCLC S.A. en quelques références",
      intro: "Informations reprises des documents officiels présentés sur cette page.",
      rows: [
        ["Dénomination", "Cameroun Construction Logistique et Consulting, en abrégé « CCLC » S.A."],
        ["Forme juridique", "Société anonyme pluripersonnelle de droit camerounais"],
        ["Capital social", "10 000 000 FCFA"],
        ["Siège social", "Yaoundé — B.P. 32013"],
        ["RCCM", "RC/YAO/2025/B/792 — 2 avril 2025"],
        ["Numéro identifiant unique (NIU)", "M032517683599U"],
        ["Centre des impôts", "CDI Yaoundé 3 — impôt général synthétique"],
        ["Fichier des importateurs", "IF066673"],
      ],
    },
    docs: {
      eyebrow: "Justificatifs officiels",
      title: "Consulter et télécharger les documents",
      intro:
        "Chaque document peut être consulté en grand format, avec zoom, ou téléchargé au format PDF. Les pages sont reproduites à l’identique, sans aucune modification.",
    },
    dossier: {
      title: "Dossier légal complet",
      text: "L’ensemble des justificatifs réunis en un seul fichier PDF.",
      button: "Télécharger le dossier",
    },
    pillars: [
      { title: "Existence légale", text: "Immatriculation au Registre du Commerce et du Crédit Mobilier de Yaoundé." },
      { title: "Identification fiscale", text: "Numéro identifiant unique délivré par la Direction Générale des Impôts." },
      { title: "Conformité administrative", text: "Attestation de conformité fiscale et inscription au fichier des importateurs." },
    ],
    notice:
      "Documents extraits, sans modification, du press-book officiel de CCLC S.A. Seules les pièces justifiant l’existence légale et la conformité administrative de la société sont publiées : aucune donnée personnelle des associés n’est diffusée. Les informations peuvent être vérifiées auprès des administrations émettrices.",
  },
  en: {
    hero: {
      eyebrow: "Transparency and compliance",
      title: "Legal and institutional documents",
      intro:
        "A duly incorporated company, registered and up to date with its tax obligations. View the official documents of Cameroun Construction Logistique Consulting S.A.",
      crumb: "Legal documents",
    },
    identity: {
      eyebrow: "Legal identity",
      title: "CCLC S.A. at a glance",
      intro: "Information taken from the official documents presented on this page.",
      rows: [
        ["Company name", "Cameroun Construction Logistique et Consulting, abbreviated “CCLC” S.A."],
        ["Legal form", "Public limited company (société anonyme) with several shareholders, under Cameroonian law"],
        ["Share capital", "XAF 10,000,000"],
        ["Registered office", "Yaoundé — P.O. Box 32013"],
        ["RCCM", "RC/YAO/2025/B/792 — 2 April 2025"],
        ["Taxpayer number (NIU)", "M032517683599U"],
        ["Tax centre", "CDI Yaoundé 3 — general synthetic tax"],
        ["Importer’s file", "IF066673"],
      ],
    },
    docs: {
      eyebrow: "Official documents",
      title: "View and download the documents",
      intro:
        "Each document can be viewed full size with zoom, or downloaded as a PDF. Pages are reproduced exactly as issued, without any modification.",
    },
    dossier: {
      title: "Complete legal file",
      text: "All supporting documents in a single PDF file.",
      button: "Download the file",
    },
    pillars: [
      { title: "Legal existence", text: "Registration with the Trade and Personal Property Credit Register in Yaoundé." },
      { title: "Tax identification", text: "Unique identification number issued by the Directorate General of Taxation." },
      { title: "Administrative compliance", text: "Tax compliance certificate and registration in the importers’ file." },
    ],
    notice:
      "Documents extracted, without modification, from the official CCLC S.A. press book. Only the documents proving the company’s legal existence and administrative compliance are published: no personal data of the shareholders is disclosed. Information can be verified with the issuing authorities. Documents are in French, as issued.",
  },
};

const icons = [Landmark, FileCheck2, ShieldCheck];

export default async function LegalDocumentsPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const t = copy[locale];
  const links = getLinks(locale);
  const en = locale === "en";

  const itemList = {
    "@type": "ItemList",
    name: t.hero.title,
    itemListElement: legalDocuments.map((d, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "DigitalDocument",
        name: d.title[locale],
        identifier: d.reference,
        dateCreated: d.date,
        encodingFormat: "application/pdf",
        url: `${site.url}${d.file}`,
        inLanguage: "fr",
        about: { "@id": seoIds.ORG_ID },
      },
    })),
  };

  return (
    <>
      <JsonLd data={webPageJsonLd("legalDocs", locale, { mainEntity: itemList })} />
      <PageHero
        locale={locale}
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        breadcrumb={[{ name: t.hero.crumb, path: "/documents-legaux" }]}
      >
        <ul className="grid max-w-4xl gap-px overflow-hidden rounded-sm bg-white/10 ring-1 ring-white/10 sm:grid-cols-3">
          {t.pillars.map((p, i) => {
            const Icon = icons[i];
            return (
              <li key={p.title} className="bg-forest-900/60 p-5 backdrop-blur">
                <Icon aria-hidden className="size-5 text-gold-400" strokeWidth={1.5} />
                <p className="mt-3 text-sm font-bold text-white">{p.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-white/60">{p.text}</p>
              </li>
            );
          })}
        </ul>
      </PageHero>

      {/* Fiche d'identité */}
      <Section tone="paper" aria-labelledby="identite-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <SectionHeading eyebrow={t.identity.eyebrow} title={<span id="identite-title">{t.identity.title}</span>} intro={t.identity.intro} />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-8">
              <dl className="overflow-hidden rounded-sm border border-line bg-white">
                {t.identity.rows.map(([k, v]) => (
                  <div key={k} className="grid gap-1 border-b border-line px-6 py-4 last:border-b-0 sm:grid-cols-[14rem_1fr] sm:gap-6">
                    <dt className="text-xs font-semibold tracking-[0.08em] text-muted uppercase sm:pt-0.5">{k}</dt>
                    <dd className="font-semibold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Documents */}
      <Section tone="sand" aria-labelledby="documents-title">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading eyebrow={t.docs.eyebrow} title={<span id="documents-title">{t.docs.title}</span>} intro={t.docs.intro} />
            </Reveal>
            <Reveal delay={0.1} className="shrink-0">
              <a
                href={legalDossier.file}
                download
                className="group flex items-center gap-4 rounded-sm bg-forest-900 p-5 text-white transition-colors hover:bg-forest-800"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-gold-400 text-forest-950">
                  <Download aria-hidden className="size-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold">{t.dossier.title}</span>
                  <span className="block text-xs text-white/60">
                    {t.dossier.text} · PDF {legalDossier.sizeKb} {en ? "KB" : "Ko"}
                  </span>
                </span>
              </a>
            </Reveal>
          </div>
          <RevealGroup className="mt-12">
            <RevealItem>
              <LegalDocuments documents={legalDocuments} locale={locale} />
            </RevealItem>
          </RevealGroup>
          <Notice className="mt-10 max-w-4xl">{t.notice}</Notice>
        </Container>
      </Section>

      <RelatedLinks locale={locale} items={[links.about, links.governance, links.partners]} tone="white" />
      <CtaBand locale={locale} />
    </>
  );
}
