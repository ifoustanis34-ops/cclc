import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { leaderFullName, type Leader } from "@/content/leaders";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { cn } from "@/lib/cn";

export function LeaderCard({ leader, featured = false, href }: { leader: Leader; featured?: boolean; href?: string }) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-white transition-shadow duration-500 hover:shadow-[0_24px_48px_-28px_rgba(4,25,13,0.3)]",
        featured && "lg:flex-row",
      )}
    >
      <div className={cn("relative", featured && "lg:w-[24rem] lg:shrink-0")}>
        <PhotoSlot
          image={leader.photo}
          aspect="aspect-[4/5]"
          rounded="rounded-none"
          className="border-0"
          label="Photographie officielle à venir"
          sizes={featured ? "(min-width: 1024px) 384px, 100vw" : "(min-width: 1024px) 22vw, (min-width: 640px) 50vw, 100vw"}
        />
      </div>
      <div className={cn("flex flex-1 flex-col p-7", featured && "lg:justify-center lg:p-12")}>
        <span aria-hidden className="tricolor-rule mb-6 w-10" />
        <h3 className={cn("font-bold text-ink", featured ? "text-2xl lg:text-[1.75rem]" : "text-lg")}>
          {leaderFullName(leader)}
        </h3>
        <p className="mt-2 text-sm font-semibold text-forest-700">{leader.role}</p>
        <p className={cn("mt-4 leading-relaxed text-muted", featured ? "text-base" : "text-sm")}>{leader.summary}</p>
        {href && (
          <Link
            href={href}
            className="mt-auto inline-flex items-center gap-2 pt-7 text-xs font-bold tracking-[0.1em] text-forest-700 uppercase hover:text-forest-900"
            aria-label={`Voir le profil de ${leaderFullName(leader)}`}
          >
            Voir le profil
            <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </article>
  );
}
