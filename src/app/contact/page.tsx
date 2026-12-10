import type { Metadata } from "next";
import { Building2, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { links } from "@/content/links";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { WhatsAppButton, WhatsAppIcon } from "@/components/ui/whatsapp";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = pageMetadata("contact");

function InfoRow({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string | null }) {
  return (
    <div className="flex gap-4 border-t border-white/10 py-5">
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-gold-400" strokeWidth={1.5} />
      <div>
        <p className="text-xs font-semibold tracking-[0.12em] text-white/50 uppercase">{label}</p>
        {value ? (
          <p className="mt-1 text-sm text-white">{value}</p>
        ) : (
          <p className="mt-1 text-sm text-white/45 italic">Communiqué prochainement</p>
        )}
      </div>
    </div>
  );
}

export default function ContactPage() {
  const c = site.contact;
  return (
    <>
      <JsonLd data={webPageJsonLd("contact")} />
      <PageHero
        eyebrow="Contacter CCLC S.A."
        title="Échanger avec CCLC S.A."
        intro="Une question sur le programme, un projet d’acquisition, une proposition de partenariat ? Écrivez-nous via le formulaire ou directement sur WhatsApp."
        breadcrumb={[{ name: "Contact", path: "/contact" }]}
      />

      <Section tone="paper">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Coordonnées */}
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-sm bg-forest-900 p-8 text-white sm:p-10">
                <span aria-hidden className="tricolor-rule absolute inset-x-0 top-0 w-full" />
                <div className="flex items-center gap-3">
                  <Building2 aria-hidden className="size-6 text-gold-400" strokeWidth={1.5} />
                  <h2 className="text-xl font-bold">{site.name}</h2>
                </div>
                <p className="mt-2 text-sm text-white/60">{site.legalName}</p>

                <div className="mt-8 rounded-sm bg-white/5 p-6 ring-1 ring-white/10">
                  <p className="text-xs font-semibold tracking-[0.12em] text-white/50 uppercase">WhatsApp officiel</p>
                  <a
                    href={`https://wa.me/${c.whatsapp.international}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex items-center gap-3 font-display text-2xl font-bold hover:text-gold-400"
                  >
                    <WhatsAppIcon className="size-6 text-[#25D366]" />
                    {c.whatsapp.display}
                  </a>
                  <WhatsAppButton variant="light" label="Démarrer la conversation" className="mt-6 w-full" />
                </div>

                <div className="mt-8">
                  <InfoRow icon={MapPin} label="Adresse du siège" value={c.address} />
                  <InfoRow icon={Phone} label="Téléphone fixe" value={c.landline} />
                  <InfoRow icon={Mail} label="Adresse électronique" value={c.email} />
                  <InfoRow icon={Clock} label="Horaires d’ouverture" value={c.openingHours} />
                </div>
              </div>
            </Reveal>

            {/* Formulaire */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-sm border border-line bg-white p-6 sm:p-10">
                <h2 className="text-2xl font-bold sm:text-3xl">Envoyer un message</h2>
                <p className="mt-2 mb-8 text-sm text-muted">
                  Toutes les demandes sont traitées de manière confidentielle par les équipes de CCLC S.A.
                </p>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
      <RelatedLinks items={[links.home, links.project, links.faq]} tone="white" />
    </>
  );
}
