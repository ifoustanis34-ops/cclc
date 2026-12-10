"use client";

import { useEffect } from "react";
import { Container, buttonClass } from "@/components/ui/primitives";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[80svh] items-center bg-forest-900 pt-32 pb-20 text-white">
      <Container>
        <p className="eyebrow text-gold-400">Incident technique</p>
        <h1 className="mt-5 max-w-2xl text-4xl font-extrabold sm:text-5xl">Une erreur est survenue</h1>
        <p className="mt-5 max-w-xl text-white/70">
          Nous vous prions de nous excuser pour ce désagrément. Veuillez réessayer dans quelques instants.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={reset} className={buttonClass("light")}>
            Réessayer
          </button>
          <a href="/" className={buttonClass("ghost-light")}>
            Retour à l’accueil
          </a>
        </div>
      </Container>
    </section>
  );
}
