import { milestones } from "@/content/history";
import { Notice } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/config";

export function Timeline({ locale }: { locale: Locale }) {
  const items = milestones[locale];
  return (
    <ol className="relative">
      {/* Axe vertical */}
      <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-line-strong md:left-1/2 md:-translate-x-px" />
      {items.map((m, i) => {
        const right = i % 2 === 1;
        return (
          <li key={m.id} className="relative pb-16 pl-10 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
            <span
              aria-hidden
              className={cn(
                "absolute top-1.5 left-0 size-[15px] rounded-full border-[3px] border-paper ring-1 md:left-1/2 md:-translate-x-1/2",
                i === items.length - 1 ? "bg-brand-green ring-brand-green" : "bg-forest-700 ring-forest-700/40",
              )}
            />
            <Reveal className={cn(right ? "md:col-start-2" : "md:col-start-1 md:text-right")}>
              <p className="font-display text-sm font-extrabold tracking-[0.14em] text-forest-600 uppercase">{m.period}</p>
              <h3 className="mt-2 text-2xl font-bold text-ink">{m.title}</h3>
              <p className="mt-4 leading-relaxed text-ink-soft">{m.text}</p>
              {m.items && (
                <ul className={cn("mt-6 flex flex-wrap gap-2", !right && "md:justify-end")}>
                  {m.items.map((it) => (
                    <li key={it} className="rounded-sm border border-line bg-white px-3 py-1.5 text-sm text-ink-soft">
                      {it}
                    </li>
                  ))}
                </ul>
              )}
              {m.note && (
                <Notice className={cn("mt-6 text-xs", !right && "md:ml-auto md:max-w-md md:border-r-2 md:border-l-0 md:pr-4 md:pl-0")}>
                  {m.note}
                </Notice>
              )}
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
