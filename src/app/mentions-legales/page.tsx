import type { Metadata } from "next";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { LegalBody, LegalSection, Pending } from "@/components/ui/LegalPage";

export const metadata: Metadata = pageMetadata("legal");

const V = ({ v }: { v: string | null }) => (v ? <>{v}</> : <Pending />);

export default function LegalNoticePage() {
  const l = site.legal;
  return (
    <>
      <JsonLd data={webPageJsonLd("legal")} />
      <PageHero eyebrow="Informations légales" title="Mentions légales" breadcrumb={[{ name: "Mentions légales", path: "/mentions-legales" }]} />
      <LegalBody updated="décembre 2026">
        <LegalSection title="Éditeur du site">
          <p>
            <strong>{site.legalName}</strong> ({site.name}), société anonyme de droit camerounais.
          </p>
          <p>
            Siège social : <V v={l.headOffice} />
            <br />
            Capital social : <V v={l.capital} />
            <br />
            RCCM : <V v={l.rccm} />
            <br />
            NIU : <V v={l.niu} />
            <br />
            Contact : WhatsApp {site.contact.whatsapp.display}
            {site.contact.email ? ` — ${site.contact.email}` : ""}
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
            Les organisations citées dans l’historique de l’entreprise le sont au titre d’expériences passées et ne sont pas
            présentées comme des partenaires contractuels actuels, sauf mention expresse.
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
            {site.name} s’efforce d’assurer l’exactitude des informations diffusées et se réserve le droit de les modifier à
            tout moment. Les liens externes (notamment vers WhatsApp) relèvent de la responsabilité de leurs éditeurs.
          </p>
        </LegalSection>
      </LegalBody>
    </>
  );
}
