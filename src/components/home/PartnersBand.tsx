import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/primitives";
import { PartnerMarquee } from "@/components/partners/PartnerMarquee";
import { localePath, type Locale } from "@/i18n/config";

/** Bande des partenaires sur l'accueil : sobre, avec accès à la page dédiée. */
export function PartnersBand({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <section aria-labelledby="partenaires-band-title" className="border-y border-line bg-paper py-14 sm:py-16">
      <Container className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow mb-3 text-forest-600">{en ? "Partners" : "Partenaires"}</p>
          <h2 id="partenaires-band-title" className="text-2xl font-bold sm:text-3xl">
            {en ? "Our institutional and strategic partners" : "Nos partenaires institutionnels et stratégiques"}
          </h2>
        </div>
        <Link
          href={localePath(locale, "/partenaires")}
          className="group inline-flex shrink-0 items-center gap-2 text-xs font-bold tracking-[0.1em] text-forest-700 uppercase hover:text-forest-900"
        >
          {en ? "Discover our partners" : "Découvrir nos partenaires"}
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </Container>
      <PartnerMarquee locale={locale} />
    </section>
  );
}
