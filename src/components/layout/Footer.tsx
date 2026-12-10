import Link from "next/link";
import { navigation, site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/primitives";
import { WhatsAppNumber } from "@/components/ui/whatsapp";
import { ConsentSettingsLink } from "@/components/analytics/Analytics";

const projectLinks = [
  { label: "Le programme 100 000 logements", href: "/notre-projet" },
  { label: "Terrains et développement urbain", href: "/notre-projet#terrains" },
  { label: "Catégories de logements", href: "/nos-logements" },
  { label: "Financement et partenariats", href: "/financement" },
];

const governanceLinks = [
  { label: "Le promoteur", href: "/gouvernance#tsiouri-ndtoungou" },
  { label: "Direction générale", href: "/gouvernance#direction" },
  { label: "Expertise financière", href: "/gouvernance#expertise" },
  { label: "Histoire de CCLC", href: "/a-propos" },
];

function FooterColumn({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="eyebrow mb-5 text-gold-400">{title}</h2>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-white/65 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-forest-950 text-white">
      <div aria-hidden className="tricolor-rule w-full" />
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo dark size={56} priority={false} />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              Fondée en {site.foundingYear}, {site.legalName} (CCLC SA) porte le projet présidentiel de construction de
              100&nbsp;000 logements sociaux au Cameroun.
            </p>
            <p className="mt-6 font-display text-sm font-bold tracking-[0.12em] text-white/90 uppercase">
              « {site.slogan} »
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            <FooterColumn title="Navigation" links={navigation.slice(0, 4)} />
            <FooterColumn title="Notre projet" links={projectLinks} />
            <FooterColumn title="Gouvernance" links={governanceLinks} />
            <div>
              <h2 className="eyebrow mb-5 text-gold-400">Contact</h2>
              <ul className="space-y-3 text-sm text-white/65">
                <li>
                  <WhatsAppNumber className="text-white" />
                </li>
                <li>
                  <Link href="/contact" className="transition-colors hover:text-white">
                    Formulaire de contact
                  </Link>
                </li>
                <li>
                  <Link href="/actualites" className="transition-colors hover:text-white">
                    Actualités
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
          <p>© 2026 Cameroun Construction Logistique Consulting S.A. Tous droits réservés.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/mentions-legales" className="hover:text-white">
                Mentions légales
              </Link>
            </li>
            <li>
              <Link href="/politique-de-confidentialite" className="hover:text-white">
                Politique de confidentialité
              </Link>
            </li>
            <li>
              <Link href="/plan-du-site" className="hover:text-white">
                Plan du site
              </Link>
            </li>
            <li>
              <ConsentSettingsLink className="hover:text-white" />
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
