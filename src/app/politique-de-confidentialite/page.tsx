import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { LegalBody, LegalSection } from "@/components/ui/LegalPage";

export const metadata: Metadata = pageMetadata("privacy");

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd("privacy")} />
      <PageHero
        eyebrow="Données personnelles"
        title="Politique de confidentialité"
        breadcrumb={[{ name: "Politique de confidentialité", path: "/politique-de-confidentialite" }]}
      />
      <LegalBody updated="décembre 2026">
        <LegalSection title="Responsable du traitement">
          <p>
            Les données collectées sur ce site sont traitées par {site.legalName} ({site.name}), conformément à la
            législation camerounaise applicable en matière de protection des données personnelles.
          </p>
        </LegalSection>
        <LegalSection title="Données collectées">
          <p>
            Via le <Link href="/contact" className="font-semibold text-forest-700 underline">formulaire de contact</Link> :
            nom et prénom, numéro de téléphone, adresse e-mail, objet de la demande et message. Ces données sont fournies
            volontairement par l’utilisateur.
          </p>
          <p>
            À des fins de sécurité (prévention des abus et des envois automatisés), l’adresse IP et le type de navigateur
            peuvent être enregistrés temporairement lors de l’envoi d’un message.
          </p>
        </LegalSection>
        <LegalSection title="Finalités">
          <p>
            Les données sont utilisées exclusivement pour répondre aux demandes adressées à {site.name} et assurer le suivi
            de la relation avec les personnes intéressées par le programme. Elles ne sont ni vendues, ni cédées à des tiers
            à des fins commerciales.
          </p>
        </LegalSection>
        <LegalSection title="Durée de conservation">
          <p>
            Les données sont conservées pendant la durée nécessaire au traitement de la demande et au suivi de la relation,
            puis supprimées ou archivées conformément aux obligations légales.
          </p>
        </LegalSection>
        <LegalSection title="WhatsApp">
          <p>
            Les boutons WhatsApp ouvrent une conversation sur un service édité par un tiers (WhatsApp / Meta). Les échanges
            réalisés sur cette messagerie sont soumis à la politique de confidentialité de ce service.
          </p>
        </LegalSection>
        <LegalSection title="Cookies et mesure d’audience">
          {site.gaId ? (
            <>
              <p>
                Avec votre accord, ce site utilise Google Analytics 4 (Google Ireland Ltd) pour mesurer sa fréquentation :
                pages consultées, provenance géographique approximative, sources de trafic, clics vers WhatsApp et envois du
                formulaire de contact. Les adresses IP sont anonymisées et aucune donnée n’est utilisée à des fins
                publicitaires.
              </p>
              <p>
                Aucun cookie de mesure n’est déposé avant votre consentement. Vous pouvez modifier votre choix à tout
                moment via le lien « Gestion des cookies » en bas de chaque page. Les cookies de mesure ont une durée de vie
                maximale de 13 mois.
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
            Vous pouvez demander l’accès, la rectification ou la suppression de vos données en contactant {site.name} via la{" "}
            <Link href="/contact" className="font-semibold text-forest-700 underline">page Contact</Link> ou sur WhatsApp au{" "}
            {site.contact.whatsapp.display}.
          </p>
        </LegalSection>
      </LegalBody>
    </>
  );
}
