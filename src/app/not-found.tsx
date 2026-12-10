import type { Metadata } from "next";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { RingsMotif } from "@/components/ui/RingsMotif";

export const metadata: Metadata = { title: "Page introuvable", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-forest-900 pt-32 pb-20 text-white">
      <div aria-hidden className="blueprint-grid absolute inset-0 -z-10" />
      <RingsMotif className="absolute top-1/2 -right-40 -z-10 w-[560px] -translate-y-1/2 opacity-[0.12]" />
      <Container>
        <p className="eyebrow text-gold-400">Erreur 404</p>
        <h1 className="mt-5 max-w-2xl text-4xl font-extrabold sm:text-5xl">Cette page est introuvable</h1>
        <p className="mt-5 max-w-xl text-white/70">
          La page que vous recherchez n’existe pas ou a été déplacée. Vous pouvez revenir à l’accueil ou découvrir le
          programme de 100&nbsp;000 logements.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" variant="light" arrow>
            Retour à l’accueil
          </ButtonLink>
          <ButtonLink href="/notre-projet" variant="ghost-light">
            Notre projet
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
