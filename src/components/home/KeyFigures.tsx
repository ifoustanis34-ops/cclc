import { keyFigures, keyFiguresDisclaimer } from "@/content/programme";
import { Container, Notice, StatusBadge } from "@/components/ui/primitives";
import { Counter, RevealGroup, RevealItem } from "@/components/ui/motion";
import type { Locale } from "@/i18n/config";

export function KeyFigures({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <section id="chiffres-cles" aria-labelledby="chiffres-cles-title" className="relative bg-white py-20 sm:py-24">
      <Container>
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-3 text-forest-600">
              <span aria-hidden className="h-px w-8 bg-forest-600/60" />
              {en ? "Key figures" : "Chiffres clés"}
            </p>
            <h2 id="chiffres-cles-title" className="text-2xl font-bold sm:text-3xl">
              {en ? "The programme at a glance" : "Le programme en quelques repères"}
            </h2>
          </div>
          <Notice className="max-w-md">{keyFiguresDisclaimer[locale]}</Notice>
        </div>

        <RevealGroup className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {keyFigures[locale].map((f, i) => (
            <RevealItem
              key={f.label}
              className={[
                "flex flex-col border-b border-line py-10 sm:px-8",
                i % 2 === 1 ? "sm:border-l" : "",
                i > 0 ? "lg:border-l" : "lg:pl-0",
                "lg:border-b-0",
              ].join(" ")}
            >
              <p className="font-display text-forest-800">
                <Counter
                  value={f.value}
                  from={f.from}
                  grouped={f.grouped}
                  locale={locale}
                  className="text-5xl font-extrabold tracking-[-0.03em] tabular-nums lg:text-[3.5rem]"
                />
                {f.unit && (
                  <span className="mt-2 block text-sm font-bold tracking-[0.12em] text-forest-600 uppercase">{f.unit}</span>
                )}
              </p>
              <p className="mt-4 mb-6 max-w-[16rem] text-sm leading-relaxed text-muted">{f.label}</p>
              <StatusBadge status={f.status} locale={locale} className="mt-auto self-start" />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
