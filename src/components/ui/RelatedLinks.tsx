import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { InternalLink } from "@/content/links";
import { Container } from "./primitives";
import { cn } from "@/lib/cn";
import { localePath, type Locale } from "@/i18n/config";

/** Bloc « Pour aller plus loin » : maillage interne contextuel entre les pages. */
export function RelatedLinks({
  locale,
  items,
  title = locale === "en" ? "Find out more" : "Pour aller plus loin",
  tone = "paper",
}: {
  locale: Locale;
  items: InternalLink[];
  title?: string;
  tone?: "paper" | "white" | "sand";
}) {
  return (
    <section
      aria-labelledby="related-title"
      className={cn("py-16 sm:py-20", tone === "paper" ? "bg-paper" : tone === "white" ? "bg-white" : "bg-sand")}
    >
      <Container>
        <h2 id="related-title" className="eyebrow mb-8 flex items-center gap-3 text-forest-600">
          <span aria-hidden className="h-px w-8 bg-forest-600/60" />
          {title}
        </h2>
        <ul className={cn("grid gap-4 sm:grid-cols-2", items.length >= 3 && "lg:grid-cols-3")}>
          {items.map((l) => (
            <li key={l.href}>
              <Link
                href={localePath(locale, l.href)}
                className="group flex h-full flex-col rounded-sm border border-line bg-white p-6 transition-colors hover:border-forest-600"
              >
                <span className="flex items-start justify-between gap-4 font-display text-base font-bold text-ink group-hover:text-forest-700">
                  {l.label}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 shrink-0 text-forest-600/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-muted">{l.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
