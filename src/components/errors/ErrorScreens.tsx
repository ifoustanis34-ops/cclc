"use client";

import { usePathname } from "next/navigation";
import { ButtonLink, Container, buttonClass } from "@/components/ui/primitives";
import { RingsMotif } from "@/components/ui/RingsMotif";
import { localePath, type Locale } from "@/i18n/config";

/** La langue est déduite de l'URL affichée (les pages françaises n'ont pas de préfixe). */
function useLocaleFromPath(): Locale {
  const pathname = usePathname() ?? "/";
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
}

const notFoundCopy = {
  fr: {
    eyebrow: "Erreur 404",
    title: "Cette page est introuvable",
    text: "La page que vous recherchez n’existe pas ou a été déplacée. Vous pouvez revenir à l’accueil ou découvrir le programme de 100 000 logements.",
    home: "Retour à l’accueil",
    project: "Notre projet",
  },
  en: {
    eyebrow: "Error 404",
    title: "This page cannot be found",
    text: "The page you are looking for does not exist or has been moved. You can return to the home page or discover the 100,000-home programme.",
    home: "Back to home",
    project: "Our project",
  },
};

export function NotFoundScreen() {
  const locale = useLocaleFromPath();
  const t = notFoundCopy[locale];
  return (
    <section
      lang={locale}
      className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-forest-900 pt-32 pb-20 text-white"
    >
      <div aria-hidden className="blueprint-grid absolute inset-0 -z-10" />
      <RingsMotif className="absolute top-1/2 -right-40 -z-10 w-[560px] -translate-y-1/2 opacity-[0.12]" />
      <Container>
        <p className="eyebrow text-gold-400">{t.eyebrow}</p>
        <h1 className="mt-5 max-w-2xl text-4xl font-extrabold sm:text-5xl">{t.title}</h1>
        <p className="mt-5 max-w-xl text-white/70">{t.text}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={localePath(locale, "/")} variant="light" arrow>
            {t.home}
          </ButtonLink>
          <ButtonLink href={localePath(locale, "/notre-projet")} variant="ghost-light">
            {t.project}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

const errorCopy = {
  fr: {
    eyebrow: "Incident technique",
    title: "Une erreur est survenue",
    text: "Nous vous prions de nous excuser pour ce désagrément. Veuillez réessayer dans quelques instants.",
    retry: "Réessayer",
    home: "Retour à l’accueil",
  },
  en: {
    eyebrow: "Technical issue",
    title: "An error has occurred",
    text: "We apologise for the inconvenience. Please try again in a few moments.",
    retry: "Try again",
    home: "Back to home",
  },
};

export function ErrorScreen({ reset }: { reset: () => void }) {
  const locale = useLocaleFromPath();
  const t = errorCopy[locale];
  return (
    <section lang={locale} className="flex min-h-[80svh] items-center bg-forest-900 pt-32 pb-20 text-white">
      <Container>
        <p className="eyebrow text-gold-400">{t.eyebrow}</p>
        <h1 className="mt-5 max-w-2xl text-4xl font-extrabold sm:text-5xl">{t.title}</h1>
        <p className="mt-5 max-w-xl text-white/70">{t.text}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={reset} className={buttonClass("light")}>
            {t.retry}
          </button>
          <a href={localePath(locale, "/")} className={buttonClass("ghost-light")}>
            {t.home}
          </a>
        </div>
      </Container>
    </section>
  );
}
