import type { ReactNode } from "react";
import { Container, Section } from "./primitives";
import type { Locale } from "@/i18n/config";

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-10 first:border-t-0 first:pt-0">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="prose-institutional mt-4 text-[0.9375rem]">{children}</div>
    </section>
  );
}

export function Pending({ locale = "fr", children = locale === "en" ? "To be completed" : "À compléter" }: { locale?: Locale; children?: ReactNode }) {
  return <span className="rounded-sm bg-gold-100 px-1.5 py-0.5 text-sm font-medium text-ink">{children}</span>;
}

export function LegalBody({ children, updated, locale }: { children: ReactNode; updated: string; locale: Locale }) {
  return (
    <Section tone="paper">
      <Container className="max-w-3xl!">
        <p className="mb-12 text-sm text-muted">
          {locale === "en" ? "Last updated:" : "Dernière mise à jour :"} {updated}
        </p>
        {children}
      </Container>
    </Section>
  );
}
