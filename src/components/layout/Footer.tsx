import Link from "next/link";
import { Mail } from "lucide-react";
import { navigation, site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/primitives";
import { WhatsAppNumber } from "@/components/ui/whatsapp";
import { ConsentSettingsLink } from "@/components/analytics/Analytics";
import { localePath, type Locale, type Localized } from "@/i18n/config";

type FooterLink = { label: string; href: string };

const copy: Localized<{
  intro: string;
  columns: { navigation: string; project: string; governance: string; contact: string };
  projectLinks: FooterLink[];
  governanceLinks: FooterLink[];
  contactForm: string;
  news: string;
  rights: string;
  legal: string;
  privacy: string;
  sitemap: string;
}> = {
  fr: {
    intro: `Fondée en ${site.foundingYear}, ${site.legalName} (CCLC SA) porte le projet présidentiel de construction de 100 000 logements sociaux au Cameroun.`,
    columns: { navigation: "L’entreprise", project: "Le projet", governance: "Gouvernance", contact: "Contact" },
    projectLinks: [
      { label: "Le programme 100 000 logements", href: "/notre-projet" },
      { label: "Contexte national", href: "/notre-projet#contexte" },
      { label: "Vision et objectifs", href: "/vision-et-objectifs" },
      { label: "Architecture et plans", href: "/architecture" },
      { label: "Catégories de logements", href: "/nos-logements" },
      { label: "Financement et partenariats", href: "/financement" },
    ],
    governanceLinks: [
      { label: "Le promoteur", href: "/gouvernance#tsiouri-ndtoungou" },
      { label: "Direction générale", href: "/gouvernance#direction" },
      { label: "Expertise financière", href: "/gouvernance#expertise" },
      { label: "Histoire de CCLC", href: "/a-propos" },
    ],
    contactForm: "Formulaire de contact",
    news: "Actualités",
    rights: "© 2026 Cameroun Construction Logistique Consulting S.A. Tous droits réservés.",
    legal: "Mentions légales",
    privacy: "Politique de confidentialité",
    sitemap: "Plan du site",
  },
  en: {
    intro: `Founded in ${site.foundingYear}, ${site.legalName} (CCLC SA) leads the presidential project to build 100,000 social housing units in Cameroon.`,
    columns: { navigation: "Company", project: "The project", governance: "Governance", contact: "Contact" },
    projectLinks: [
      { label: "The 100,000-home programme", href: "/notre-projet" },
      { label: "National context", href: "/notre-projet#contexte" },
      { label: "Vision and objectives", href: "/vision-et-objectifs" },
      { label: "Architecture and plans", href: "/architecture" },
      { label: "Housing categories", href: "/nos-logements" },
      { label: "Financing and partnerships", href: "/financement" },
    ],
    governanceLinks: [
      { label: "The promoter", href: "/gouvernance#tsiouri-ndtoungou" },
      { label: "General management", href: "/gouvernance#direction" },
      { label: "Financial expertise", href: "/gouvernance#expertise" },
      { label: "History of CCLC", href: "/a-propos" },
    ],
    contactForm: "Contact form",
    news: "News",
    rights: "© 2026 Cameroun Construction Logistique Consulting S.A. All rights reserved.",
    legal: "Legal notice",
    privacy: "Privacy policy",
    sitemap: "Sitemap",
  },
};

function FooterColumn({ locale, title, links }: { locale: Locale; title: string; links: readonly FooterLink[] }) {
  return (
    <div>
      <h2 className="eyebrow mb-5 text-gold-400">{title}</h2>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={localePath(locale, l.href)} className="text-sm text-white/65 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const L = (path: string) => localePath(locale, path);
  return (
    <footer className="relative bg-forest-950 text-white">
      <div aria-hidden className="tricolor-rule w-full" />
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo locale={locale} dark size={56} priority={false} />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">{t.intro}</p>
            <p className="mt-6 font-display text-sm font-bold tracking-[0.12em] text-white/90 uppercase">
              « {site.slogan[locale]} »
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            <FooterColumn locale={locale} title={t.columns.navigation} links={navigation[locale].find((i) => i.href === "/a-propos")?.children ?? []} />
            <FooterColumn locale={locale} title={t.columns.project} links={t.projectLinks} />
            <FooterColumn locale={locale} title={t.columns.governance} links={t.governanceLinks} />
            <div>
              <h2 className="eyebrow mb-5 text-gold-400">{t.columns.contact}</h2>
              <ul className="space-y-3 text-sm text-white/65">
                <li>
                  <WhatsAppNumber locale={locale} className="text-white" />
                </li>
                {site.contact.email && (
                  <li>
                    <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-2 break-all transition-colors hover:text-white">
                      <Mail aria-hidden className="size-4 shrink-0 text-gold-400" strokeWidth={1.5} />
                      {site.contact.email}
                    </a>
                  </li>
                )}
                <li>
                  <Link href={L("/contact")} className="transition-colors hover:text-white">
                    {t.contactForm}
                  </Link>
                </li>
                <li>
                  <Link href={L("/actualites")} className="transition-colors hover:text-white">
                    {t.news}
                  </Link>
                </li>
                {site.contact.address && <li>{site.contact.address}</li>}
              </ul>
              {site.socials.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-3">
                  {site.socials.map((s) => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-white/65 underline-offset-4 hover:text-white hover:underline"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-4 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>{t.rights}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href={L("/mentions-legales")} className="hover:text-white">
                {t.legal}
              </Link>
            </li>
            <li>
              <Link href={L("/politique-de-confidentialite")} className="hover:text-white">
                {t.privacy}
              </Link>
            </li>
            <li>
              <Link href={L("/plan-du-site")} className="hover:text-white">
                {t.sitemap}
              </Link>
            </li>
            <li>
              <ConsentSettingsLink locale={locale} className="hover:text-white" />
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
