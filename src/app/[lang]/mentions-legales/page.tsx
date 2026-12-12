import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { LegalBody, LegalSection, Pending } from "@/components/ui/LegalPage";
import { intlLocale, type Locale } from "@/i18n/config";
import { resolveLocale, type LangParams } from "@/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("legal", await resolveLocale(params));
}

function formatIsoDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(intlLocale[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}

export default async function LegalNoticePage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const en = locale === "en";
  const l = site.legal;
  const V = ({ v }: { v: string | null }): ReactNode => (v ? <>{v}</> : <Pending locale={locale} />);
  const rccm = l.rccm ? (
    <>
      {l.rccm}
      {l.rccmDate ? ` (${en ? "dated" : "du"} ${formatIsoDate(l.rccmDate, locale)})` : ""}
    </>
  ) : (
    <Pending locale={locale} />
  );
  const email = site.contact.email ? (
    <>
      {" — "}
      <a href={`mailto:${site.contact.email}`} className="font-semibold text-forest-700 underline">
        {site.contact.email}
      </a>
    </>
  ) : null;

  return (
    <>
      <JsonLd data={webPageJsonLd("legal", locale)} />
      <PageHero
        locale={locale}
        eyebrow={en ? "Legal information" : "Informations légales"}
        title={en ? "Legal notice" : "Mentions légales"}
        breadcrumb={[{ name: en ? "Legal notice" : "Mentions légales", path: "/mentions-legales" }]}
      />
      <LegalBody locale={locale} updated={en ? "December 2026" : "décembre 2026"}>
        {en ? (
          <>
            <LegalSection title="Publisher">
              <p>
                <strong>{site.legalName}</strong> ({site.name}), a public limited company (société anonyme) incorporated under
                Cameroonian law.
              </p>
              <p>
                Registered office: <V v={l.headOffice} />
                <br />
                Share capital: <V v={l.capital} />
                <br />
                Trade and Personal Property Credit Register (RCCM): {rccm}
                <br />
                Taxpayer identification number (NIU): <V v={l.niu} />
                <br />
                Contact: WhatsApp {site.contact.whatsapp.display}
                {email}
              </p>
              <p>
                Publication director: <V v={l.publicationDirector} />
              </p>
            </LegalSection>
            <LegalSection title="Hosting">
              <p>
                <V v={l.host} />
              </p>
            </LegalSection>
            <LegalSection title="Nature of the information published">
              <p>
                The information on this website relates to a housing programme under development. Figures, amounts, land data
                and financing mechanisms are provided for information, according to their actual status (target, estimate,
                announcement, mechanism under consideration), and constitute neither a contractual offer, nor a commitment to
                sell, nor proof of disbursed financing or completed projects.
              </p>
              <p>
                Organisations mentioned in the company’s history are cited as past experience and are not presented as
                current contractual partners, unless expressly stated.
              </p>
              <p>
                The English version of this website is a translation provided for convenience; in case of discrepancy, the
                French version prevails.
              </p>
            </LegalSection>
            <LegalSection title="Intellectual property">
              <p>
                The logo, texts, photographs and all graphic elements of this website are the property of {site.name} or of
                their respective owners. Any reproduction, in whole or in part, without prior written permission is
                prohibited.
              </p>
            </LegalSection>
            <LegalSection title="Liability">
              <p>
                {site.name} strives to ensure the accuracy of the information published and reserves the right to change it at
                any time. External links (notably to WhatsApp) are the responsibility of their publishers.
              </p>
            </LegalSection>
          </>
        ) : (
          <>
            <LegalSection title="Éditeur du site">
              <p>
                <strong>{site.legalName}</strong> ({site.name}), société anonyme de droit camerounais.
              </p>
              <p>
                Siège social : <V v={l.headOffice} />
                <br />
                Capital social : <V v={l.capital} />
                <br />
                RCCM : {rccm}
                <br />
                NIU : <V v={l.niu} />
                <br />
                Contact : WhatsApp {site.contact.whatsapp.display}
                {email}
              </p>
              <p>
                Directeur de la publication : <V v={l.publicationDirector} />
              </p>
            </LegalSection>
            <LegalSection title="Hébergement">
              <p>
                <V v={l.host} />
              </p>
            </LegalSection>
            <LegalSection title="Nature des informations publiées">
              <p>
                Les informations présentées sur ce site concernent un programme de logements en cours de développement. Les
                chiffres, montants, données foncières et mécanismes de financement sont communiqués à titre informatif, selon
                leur statut réel (objectif, estimation, annonce, mécanisme envisagé), et ne constituent ni une offre
                contractuelle, ni un engagement de vente, ni la preuve de financements décaissés ou de réalisations achevées.
              </p>
              <p>
                Les organisations citées dans l’historique de l’entreprise le sont au titre d’expériences passées et ne sont
                pas présentées comme des partenaires contractuels actuels, sauf mention expresse.
              </p>
            </LegalSection>
            <LegalSection title="Propriété intellectuelle">
              <p>
                Le logo, les textes, les photographies et l’ensemble des éléments graphiques de ce site sont la propriété de{" "}
                {site.name} ou de leurs titulaires respectifs. Toute reproduction, totale ou partielle, sans autorisation
                préalable écrite est interdite.
              </p>
            </LegalSection>
            <LegalSection title="Responsabilité">
              <p>
                {site.name} s’efforce d’assurer l’exactitude des informations diffusées et se réserve le droit de les modifier
                à tout moment. Les liens externes (notamment vers WhatsApp) relèvent de la responsabilité de leurs éditeurs.
              </p>
            </LegalSection>
          </>
        )}
      </LegalBody>
    </>
  );
}
