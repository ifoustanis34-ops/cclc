import type { Metadata } from "next";
import { Building2, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { getLinks } from "@/content/links";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { WhatsAppButton, WhatsAppIcon } from "@/components/ui/whatsapp";
import { ContactForm } from "@/components/contact/ContactForm";
import type { Localized } from "@/i18n/config";
import { resolveLocale, type LangParams } from "@/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("contact", await resolveLocale(params));
}

const copy: Localized<{
  hero: { eyebrow: string; title: string; intro: string; crumb: string };
  whatsapp: string;
  start: string;
  address: string;
  landline: string;
  email: string;
  hours: string;
  pending: string;
  formTitle: string;
  formText: string;
}> = {
  fr: {
    hero: {
      eyebrow: "Contacter CCLC S.A.",
      title: "Échanger avec CCLC S.A.",
      intro:
        "Une question sur le programme, un projet d’acquisition, une proposition de partenariat ? Écrivez-nous via le formulaire, par courriel ou directement sur WhatsApp.",
      crumb: "Contact",
    },
    whatsapp: "WhatsApp officiel",
    start: "Démarrer la conversation",
    address: "Adresse du siège",
    landline: "Téléphone fixe",
    email: "Adresse électronique",
    hours: "Horaires d’ouverture",
    pending: "Communiqué prochainement",
    formTitle: "Envoyer un message",
    formText: "Toutes les demandes sont traitées de manière confidentielle par les équipes de CCLC S.A.",
  },
  en: {
    hero: {
      eyebrow: "Contact CCLC S.A.",
      title: "Get in touch with CCLC S.A.",
      intro:
        "A question about the programme, a plan to buy, a partnership proposal? Write to us using the form, by e-mail or directly on WhatsApp.",
      crumb: "Contact",
    },
    whatsapp: "Official WhatsApp",
    start: "Start the conversation",
    address: "Head office address",
    landline: "Landline",
    email: "E-mail address",
    hours: "Opening hours",
    pending: "To be announced",
    formTitle: "Send a message",
    formText: "All enquiries are handled confidentially by the CCLC S.A. teams.",
  },
};

function InfoRow({
  icon: Icon,
  label,
  value,
  href,
  pending,
}: {
  icon: LucideIcon;
  label: string;
  value: string | null;
  href?: string;
  pending: string;
}) {
  return (
    <div className="flex gap-4 border-t border-white/10 py-5">
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-gold-400" strokeWidth={1.5} />
      <div>
        <p className="text-xs font-semibold tracking-[0.12em] text-white/50 uppercase">{label}</p>
        {value ? (
          href ? (
            <a href={href} className="mt-1 block text-sm break-all text-white underline-offset-4 hover:text-gold-400 hover:underline">
              {value}
            </a>
          ) : (
            <p className="mt-1 text-sm text-white">{value}</p>
          )
        ) : (
          <p className="mt-1 text-sm text-white/45 italic">{pending}</p>
        )}
      </div>
    </div>
  );
}

export default async function ContactPage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  const t = copy[locale];
  const links = getLinks(locale);
  const c = site.contact;
  return (
    <>
      <JsonLd data={webPageJsonLd("contact", locale)} />
      <PageHero
        locale={locale}
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        breadcrumb={[{ name: t.hero.crumb, path: "/contact" }]}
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
                  <p className="text-xs font-semibold tracking-[0.12em] text-white/50 uppercase">{t.whatsapp}</p>
                  <a
                    href={`https://wa.me/${c.whatsapp.international}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex items-center gap-3 font-display text-2xl font-bold hover:text-gold-400"
                  >
                    <WhatsAppIcon className="size-6 text-[#25D366]" />
                    {c.whatsapp.display}
                  </a>
                  <WhatsAppButton locale={locale} variant="light" label={t.start} className="mt-6 w-full" />
                </div>

                <div className="mt-8">
                  <InfoRow
                    icon={Mail}
                    label={t.email}
                    value={c.email}
                    href={c.email ? `mailto:${c.email}` : undefined}
                    pending={t.pending}
                  />
                  <InfoRow icon={MapPin} label={t.address} value={c.address} pending={t.pending} />
                  <InfoRow icon={Phone} label={t.landline} value={c.landline} pending={t.pending} />
                  <InfoRow icon={Clock} label={t.hours} value={c.openingHours} pending={t.pending} />
                </div>
              </div>
            </Reveal>

            {/* Formulaire */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-sm border border-line bg-white p-6 sm:p-10">
                <h2 className="text-2xl font-bold sm:text-3xl">{t.formTitle}</h2>
                <p className="mt-2 mb-8 text-sm text-muted">{t.formText}</p>
                <ContactForm locale={locale} />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
      <RelatedLinks locale={locale} items={[links.home, links.project, links.faq]} tone="white" />
    </>
  );
}
