import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Container, JsonLd } from "./primitives";
import { RingsMotif } from "./RingsMotif";
import { breadcrumbJsonLd } from "@/lib/seo";
import { localePath, type Locale } from "@/i18n/config";

/** En-tête des pages intérieures : fond vert profond, fil d'Ariane, titre. */
export function PageHero({
  locale,
  eyebrow,
  title,
  intro,
  breadcrumb,
  children,
}: {
  locale: Locale;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  breadcrumb: { name: string; path: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-900 pt-36 pb-20 text-white sm:pt-44 sm:pb-24">
      <JsonLd data={breadcrumbJsonLd(locale, breadcrumb)} />
      <div aria-hidden className="blueprint-grid absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(5,149,28,0.22),transparent_60%)]"
      />
      <RingsMotif className="absolute top-1/2 -right-40 -z-10 hidden w-[620px] -translate-y-1/2 opacity-[0.12] lg:block" />

      <Container>
        <nav aria-label={locale === "en" ? "Breadcrumb" : "Fil d’Ariane"} className="mb-10">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/55">
            <li>
              <Link href={localePath(locale, "/")} className="hover:text-white">
                {locale === "en" ? "Home" : "Accueil"}
              </Link>
            </li>
            {breadcrumb.map((b, i) => (
              <li key={b.path} className="flex items-center gap-1.5">
                <ChevronRight aria-hidden className="size-3" />
                {i === breadcrumb.length - 1 ? (
                  <span aria-current="page" className="text-white/85">
                    {b.name}
                  </span>
                ) : (
                  <Link href={localePath(locale, b.path)} className="hover:text-white">
                    {b.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="animate-rise max-w-4xl">
          {/* Le sur-titre fait partie du H1 : il porte l'expression ciblée par la page
              (ex. « À propos de CCLC S.A. ») sans changer la mise en forme. */}
          <h1>
            <span className="eyebrow mb-6 flex items-center gap-3 text-gold-400">
              <span aria-hidden className="tricolor-rule w-10" />
              {eyebrow}
            </span>
            <span className="sr-only"> — </span>
            <span className="block text-[2.125rem] leading-[1.08] font-extrabold sm:text-5xl lg:text-[3.5rem]">{title}</span>
          </h1>
          {intro && <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{intro}</p>}
          {children && <div className="mt-10">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
