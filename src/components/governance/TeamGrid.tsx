import { leaderFullName, type Leader } from "@/content/leaders";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { RevealGroup, RevealItem } from "@/components/ui/motion";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

/** Grille des responsables : photo, nom et fonction visibles directement (sans clic). */
export function TeamGrid({ members, locale, className }: { members: Leader[]; locale: Locale; className?: string }) {
  return (
    <RevealGroup stagger={0.05} className={cn("flex flex-wrap justify-center gap-4 lg:gap-5", className)}>
      {members.map((l) => (
        <RevealItem key={l.id} className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.667rem)] lg:w-[calc(20%-1rem)]">
          <article
            id={`equipe-${l.id}`}
            className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-sm border border-line bg-white transition-shadow duration-500 hover:shadow-[0_24px_48px_-28px_rgba(4,25,13,0.3)]"
          >
            <div className="overflow-hidden">
              <PhotoSlot
                locale={locale}
                image={l.photo}
                aspect="aspect-[4/5]"
                rounded="rounded-none"
                className="border-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
              />
            </div>
            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <span aria-hidden className="tricolor-rule mb-3 w-8" />
              <h3 className="text-sm leading-snug font-bold text-ink sm:text-[0.9375rem]">{leaderFullName(l)}</h3>
              <p className="mt-1.5 text-xs leading-snug font-semibold text-forest-700">{l.role}</p>
            </div>
          </article>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
