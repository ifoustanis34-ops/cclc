import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { newsCategories, type NewsArticle } from "@/content/news";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { intlLocale, localePath, type Locale } from "@/i18n/config";

export function formatDate(iso: string, locale: Locale = "fr") {
  return new Intl.DateTimeFormat(intlLocale[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}

export function NewsCard({ article }: { article: NewsArticle }) {
  const locale = article.locale;
  const en = locale === "en";
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-line bg-white transition-shadow duration-500 hover:shadow-[0_24px_48px_-28px_rgba(4,25,13,0.3)]">
      <PhotoSlot
        image={article.image}
        aspect="aspect-[16/10]"
        rounded="rounded-none"
        className="border-0 border-b"
        locale={locale}
        label={en ? "Illustration coming soon" : "Illustration à venir"}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />
      <div className="flex flex-1 flex-col p-7">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-sm bg-forest-50 px-2 py-1 font-semibold text-forest-700">
            {newsCategories[locale][article.category].label}
          </span>
          <time dateTime={article.date} className="text-muted">
            {formatDate(article.date, locale)}
          </time>
        </div>
        <h2 className="mt-4 text-lg leading-snug font-bold text-ink">
          <Link href={localePath(locale, `/actualites/${article.slug}`)} className="after:absolute after:inset-0 hover:text-forest-700">
            {article.title}
          </Link>
        </h2>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{article.description}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-xs font-bold tracking-[0.1em] text-forest-700 uppercase">
          {en ? "Read more" : "Lire la suite"}
          <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
