import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { media } from "@/content/media";
import { site } from "@/content/site";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { RingsMotif } from "@/components/ui/RingsMotif";
import logo from "../../../public/brand/cclc-logo.png";
import { localePath, type Locale, type Localized } from "@/i18n/config";

const copy: Localized<Record<string, string>> = {
  fr: {
    eyebrow: "Programme national de logements",
    line1: "Un Camerounais,",
    line2: "un logement",
    subtitle: "Projet présidentiel de construction de 100\u00a0000 logements sociaux au Cameroun.",
    text: "Construire durablement, faciliter l’accès à la propriété et offrir aux Camerounais des logements sécurisés, viabilisés et livrés clés en main.",
    discover: "Découvrir le projet",
    contact: "Contacter CCLC",
    since: "Depuis",
    scroll: "Faire défiler vers les chiffres clés",
    scrollLabel: "Découvrir",
  },
  en: {
    eyebrow: "National housing programme",
    line1: "One Cameroonian,",
    line2: "one home",
    subtitle: "Presidential project to build 100,000 social housing units in Cameroon.",
    text: "Building sustainably, making home ownership accessible and offering Cameroonians secure, serviced, turnkey homes.",
    discover: "Discover the project",
    contact: "Contact CCLC",
    since: "Since",
    scroll: "Scroll to key figures",
    scrollLabel: "Discover",
  },
};

export function Hero({ locale }: { locale: Locale }) {
  const panorama = media.heroPanorama;
  const t = copy[locale];

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-forest-900 pt-28 pb-24 text-white lg:pt-32"
    >
      {/* Arrière-plan : photographie panoramique officielle si disponible, sinon composition graphique sobre. */}
      {panorama ? (
        <>
          <Image
            src={panorama.src}
            alt={panorama.alt}
            fill
            priority
            sizes="100vw"
            placeholder={typeof panorama.src === "string" ? "empty" : "blur"}
            quality={80}
            className="-z-20 object-cover"
            style={{ objectPosition: panorama.position ?? "50% 50%" }}
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/95 via-forest-950/80 to-forest-900/45" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-forest-950/90 to-transparent" />
          <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-forest-950/70 to-transparent" />
        </>
      ) : (
        <>
          <div aria-hidden className="blueprint-grid absolute inset-0 -z-10" />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_45%,rgba(5,149,28,0.28),transparent_55%)]"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-forest-950/70 to-transparent" />
        </>
      )}

      <Container className="grid items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="animate-rise lg:col-span-7">
          <p className="eyebrow mb-8 flex items-center gap-3 text-gold-400">
            <span aria-hidden className="tricolor-rule w-10" />
            {t.eyebrow}
          </p>
          {/* H1 complet : slogan + intitulé du programme (même rendu visuel qu'auparavant). */}
          <h1 id="hero-title">
            <span className="block text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.03em] uppercase sm:text-6xl lg:text-[4.75rem]">
              {t.line1}{" "}
              <br aria-hidden />
              <span className="text-gold-400">{t.line2}</span>
            </span>
            <span className="sr-only"> — </span>
            <span className="mt-8 block max-w-xl font-display text-lg leading-snug font-semibold tracking-normal text-white sm:text-xl">
              {t.subtitle}
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-[1.0625rem]">
            {t.text}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={localePath(locale, "/notre-projet")} variant="light" arrow>
              {t.discover}
            </ButtonLink>
            <ButtonLink href={localePath(locale, "/contact")} variant="ghost-light">
              {t.contact}
            </ButtonLink>
          </div>
        </div>

        {(
          <div aria-hidden className="relative order-first lg:order-none lg:col-span-5">
            <div className="animate-page-in relative aspect-square w-full max-w-[230px] sm:max-w-[300px] lg:mx-auto lg:max-w-[520px] [animation-delay:200ms]">
              <RingsMotif className={panorama ? "absolute inset-0 h-full w-full opacity-60" : "absolute inset-0 h-full w-full opacity-40"} />
              <div className="absolute inset-[17%] rounded-full sm:inset-[22%] lg:inset-[25%] bg-forest-950/40 p-[6%] shadow-2xl shadow-black/40 ring-1 ring-white/15 backdrop-blur-sm">
                <Image src={logo} alt="" className="h-full w-full rounded-full" sizes="(min-width: 1024px) 220px, 160px" priority />
              </div>
              <div className="absolute right-0 bottom-[6%] left-0 hidden text-center lg:block">
                <p className="eyebrow text-[0.625rem] text-white/60">CCLC S.A. · {t.since} {site.foundingYear}</p>
              </div>
            </div>
          </div>
        )}
      </Container>

      <a
        href="#chiffres-cles"
        aria-label={t.scroll}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/50 transition-colors hover:text-white sm:flex"
      >
        <span className="eyebrow text-[0.625rem]">{t.scrollLabel}</span>
        <ArrowDown className="size-4 animate-bounce [animation-duration:2.4s] motion-reduce:animate-none" />
      </a>
    </section>
  );
}
