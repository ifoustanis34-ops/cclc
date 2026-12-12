import Link from "next/link";
import { Plus } from "lucide-react";
import { JsonLd } from "./primitives";
import { faqJsonLd } from "@/lib/seo";
import { localePath, type Locale } from "@/i18n/config";

export type FaqItem = { question: string; answer: string; link?: { href: string; label: string } };

/**
 * Questions fréquentes, rendues côté serveur (<details>) : le contenu est lisible
 * par les robots même replié, et accompagné du balisage FAQPage.
 */
export function Faq({ items, locale }: { items: FaqItem[]; locale: Locale }) {
  return (
    <>
      <JsonLd data={faqJsonLd(items)} />
      <div className="divide-y divide-line border-y border-line">
        {items.map((f) => (
          <details key={f.question} className="group py-1 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-base font-bold text-ink hover:text-forest-700 sm:text-lg">
              <h3>{f.question}</h3>
              <Plus
                aria-hidden
                className="size-5 shrink-0 text-forest-600 transition-transform duration-300 group-open:rotate-45"
              />
            </summary>
            <div className="pb-6 text-[0.9375rem] leading-relaxed text-ink-soft">
              <p>{f.answer}</p>
              {f.link && (
                <Link href={localePath(locale, f.link.href)} className="mt-3 inline-block text-sm font-semibold text-forest-700 underline underline-offset-4">
                  {f.link.label}
                </Link>
              )}
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
