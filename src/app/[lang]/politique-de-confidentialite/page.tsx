import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { LegalBody, LegalSection } from "@/components/ui/LegalPage";
import { localePath } from "@/i18n/config";
import { resolveLocale, type LangParams } from "@/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("privacy", await resolveLocale(params));
}

const linkClass = "font-semibold text-forest-700 underline";

export default async function PrivacyPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const en = locale === "en";
  const contactHref = localePath(locale, "/contact");
  const title = en ? "Privacy policy" : "Politique de confidentialité";

  return (
    <>
      <JsonLd data={webPageJsonLd("privacy", locale)} />
      <PageHero
        locale={locale}
        eyebrow={en ? "Personal data" : "Données personnelles"}
        title={title}
        breadcrumb={[{ name: title, path: "/politique-de-confidentialite" }]}
      />
      <LegalBody locale={locale} updated={en ? "December 2026" : "décembre 2026"}>
        {en ? (
          <>
            <LegalSection title="Data controller">
              <p>
                Data collected on this website is processed by {site.legalName} ({site.name}), in accordance with the
                Cameroonian legislation applicable to the protection of personal data.
              </p>
            </LegalSection>
            <LegalSection title="Data collected">
              <p>
                Through the{" "}
                <Link href={contactHref} className={linkClass}>
                  contact form
                </Link>
                : first and last name, phone number, e-mail address, subject of the enquiry and message. This data is provided
                voluntarily by the user.
              </p>
              <p>
                For security purposes (preventing abuse and automated submissions), the IP address and browser type may be
                recorded temporarily when a message is sent.
              </p>
            </LegalSection>
            <LegalSection title="Purposes">
              <p>
                The data is used solely to respond to enquiries sent to {site.name} and to follow up with people interested in
                the programme. It is neither sold nor transferred to third parties for commercial purposes.
              </p>
            </LegalSection>
            <LegalSection title="Retention period">
              <p>
                The data is kept for as long as necessary to handle the enquiry and follow up the relationship, then deleted or
                archived in accordance with legal obligations.
              </p>
            </LegalSection>
            <LegalSection title="WhatsApp">
              <p>
                The WhatsApp buttons open a conversation on a service operated by a third party (WhatsApp / Meta). Exchanges on
                this messaging service are subject to that service’s privacy policy.
              </p>
            </LegalSection>
            <LegalSection title="Cookies and audience measurement">
              {site.gaId ? (
                <>
                  <p>
                    With your consent, this website uses Google Analytics 4 (Google Ireland Ltd) to measure its traffic: pages
                    viewed, approximate geographic origin, traffic sources, clicks to WhatsApp and contact form submissions. IP
                    addresses are anonymised and no data is used for advertising purposes.
                  </p>
                  <p>
                    No measurement cookie is set before you consent. You can change your choice at any time using the “Cookie
                    settings” link at the bottom of each page. Measurement cookies last no longer than 13 months.
                  </p>
                </>
              ) : (
                <p>
                  This website uses no advertising cookies or audience measurement tools. Only technical elements strictly
                  necessary for its operation may be used.
                </p>
              )}
            </LegalSection>
            <LegalSection title="Your rights">
              <p>
                You can request access to, correction or deletion of your data by contacting {site.name} via the{" "}
                <Link href={contactHref} className={linkClass}>
                  Contact page
                </Link>{" "}
                or on WhatsApp at {site.contact.whatsapp.display}.
              </p>
            </LegalSection>
          </>
        ) : (
          <>
            <LegalSection title="Responsable du traitement">
              <p>
                Les données collectées sur ce site sont traitées par {site.legalName} ({site.name}), conformément à la
                législation camerounaise applicable en matière de protection des données personnelles.
              </p>
            </LegalSection>
            <LegalSection title="Données collectées">
              <p>
                Via le{" "}
                <Link href={contactHref} className={linkClass}>
                  formulaire de contact
                </Link>{" "}
                : nom et prénom, numéro de téléphone, adresse e-mail, objet de la demande et message. Ces données sont
                fournies volontairement par l’utilisateur.
              </p>
              <p>
                À des fins de sécurité (prévention des abus et des envois automatisés), l’adresse IP et le type de navigateur
                peuvent être enregistrés temporairement lors de l’envoi d’un message.
              </p>
            </LegalSection>
            <LegalSection title="Finalités">
              <p>
                Les données sont utilisées exclusivement pour répondre aux demandes adressées à {site.name} et assurer le
                suivi de la relation avec les personnes intéressées par le programme. Elles ne sont ni vendues, ni cédées à
                des tiers à des fins commerciales.
              </p>
            </LegalSection>
            <LegalSection title="Durée de conservation">
              <p>
                Les données sont conservées pendant la durée nécessaire au traitement de la demande et au suivi de la
                relation, puis supprimées ou archivées conformément aux obligations légales.
              </p>
            </LegalSection>
            <LegalSection title="WhatsApp">
              <p>
                Les boutons WhatsApp ouvrent une conversation sur un service édité par un tiers (WhatsApp / Meta). Les
                échanges réalisés sur cette messagerie sont soumis à la politique de confidentialité de ce service.
              </p>
            </LegalSection>
            <LegalSection title="Cookies et mesure d’audience">
              {site.gaId ? (
                <>
                  <p>
                    Avec votre accord, ce site utilise Google Analytics 4 (Google Ireland Ltd) pour mesurer sa fréquentation :
                    pages consultées, provenance géographique approximative, sources de trafic, clics vers WhatsApp et envois
                    du formulaire de contact. Les adresses IP sont anonymisées et aucune donnée n’est utilisée à des fins
                    publicitaires.
                  </p>
                  <p>
                    Aucun cookie de mesure n’est déposé avant votre consentement. Vous pouvez modifier votre choix à tout
                    moment via le lien « Gestion des cookies » en bas de chaque page. Les cookies de mesure ont une durée de
                    vie maximale de 13 mois.
                  </p>
                </>
              ) : (
                <p>
                  Ce site n’utilise aucun cookie publicitaire ni outil de mesure d’audience. Seuls des éléments techniques
                  strictement nécessaires à son fonctionnement peuvent être utilisés.
                </p>
              )}
            </LegalSection>
            <LegalSection title="Vos droits">
              <p>
                Vous pouvez demander l’accès, la rectification ou la suppression de vos données en contactant {site.name} via
                la{" "}
                <Link href={contactHref} className={linkClass}>
                  page Contact
                </Link>{" "}
                ou sur WhatsApp au {site.contact.whatsapp.display}.
              </p>
            </LegalSection>
          </>
        )}
      </LegalBody>
    </>
  );
}
