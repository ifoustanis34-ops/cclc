"use client";

import Image from "next/image";
import { useState } from "react";
import { Download, Eye, FileText, ShieldCheck } from "lucide-react";
import { Lightbox } from "./Lightbox";
import type { LegalDocument } from "@/content/institutional";
import { intlLocale, type Locale } from "@/i18n/config";

const fmt = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(intlLocale[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );

/** Cartes de documents légaux : aperçu, consultation plein écran (zoom) et téléchargement du PDF. */
export function LegalDocuments({ documents, locale }: { documents: LegalDocument[]; locale: Locale }) {
  const en = locale === "en";
  const [active, setActive] = useState<{ doc: number; page: number } | null>(null);
  const doc = active ? documents[active.doc] : null;

  return (
    <>
      <ul className="grid gap-6 md:grid-cols-2">
        {documents.map((d, i) => (
          <li key={d.id} className="group flex flex-col overflow-hidden rounded-sm border border-line bg-white transition-shadow duration-500 hover:shadow-[0_30px_60px_-36px_rgba(4,25,13,0.45)] sm:flex-row">
            <button
              type="button"
              onClick={() => setActive({ doc: i, page: 0 })}
              className="relative aspect-[3/4] w-full shrink-0 cursor-zoom-in overflow-hidden border-b border-line bg-sand sm:w-48 sm:border-r sm:border-b-0 lg:w-56"
              aria-label={`${en ? "View" : "Consulter"} — ${d.title[locale]}`}
            >
              <Image
                src={d.pages[0]}
                alt={`${en ? "Preview" : "Aperçu"} — ${d.title[locale]}`}
                fill
                placeholder="blur"
                sizes="(min-width: 640px) 224px, 100vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              {d.pages.length > 1 && (
                <span className="absolute top-3 right-3 rounded-sm bg-forest-950/85 px-2 py-1 text-[0.625rem] font-bold tracking-[0.1em] text-white uppercase">
                  {d.pages.length} pages
                </span>
              )}
            </button>
            <div className="flex flex-1 flex-col p-6 lg:p-7">
              <p className="flex items-center gap-2 text-[0.625rem] font-bold tracking-[0.16em] text-forest-600 uppercase">
                <ShieldCheck aria-hidden className="size-3.5" />
                {en ? "Official document" : "Document officiel"}
              </p>
              <h3 className="mt-3 text-lg leading-snug font-bold">{d.title[locale]}</h3>
              <dl className="mt-4 space-y-2 text-sm">
                <div>
                  <dt className="text-xs text-muted">{en ? "Issued by" : "Autorité émettrice"}</dt>
                  <dd className="text-ink-soft">{d.authority[locale]}</dd>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-2">
                  <div>
                    <dt className="text-xs text-muted">{en ? "Reference" : "Référence"}</dt>
                    <dd className="font-semibold text-ink">{d.reference}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Date</dt>
                    <dd className="font-semibold text-ink">
                      <time dateTime={d.date}>{fmt(d.date, locale)}</time>
                    </dd>
                  </div>
                </div>
              </dl>
              {d.note && <p className="mt-4 text-xs leading-relaxed text-muted">{d.note[locale]}</p>}
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                <button
                  type="button"
                  onClick={() => setActive({ doc: i, page: 0 })}
                  className="inline-flex items-center gap-2 rounded-sm bg-forest-700 px-4 py-2.5 text-[0.6875rem] font-bold tracking-[0.1em] text-white uppercase transition-colors hover:bg-forest-800"
                >
                  <Eye aria-hidden className="size-4" />
                  {en ? "View" : "Consulter"}
                </button>
                <a
                  href={d.file}
                  download
                  className="inline-flex items-center gap-2 rounded-sm border border-forest-700/25 px-4 py-2.5 text-[0.6875rem] font-bold tracking-[0.1em] text-forest-800 uppercase transition-colors hover:border-forest-700 hover:bg-forest-50"
                >
                  <Download aria-hidden className="size-4" />
                  PDF · {d.sizeKb} {en ? "KB" : "Ko"}
                </a>
                <a
                  href={d.file}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 px-2 py-2.5 text-[0.6875rem] font-bold tracking-[0.1em] text-forest-700 uppercase underline-offset-4 hover:underline"
                >
                  <FileText aria-hidden className="size-4" />
                  {en ? "Open" : "Ouvrir"}
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <Lightbox
        items={
          doc
            ? doc.pages.map((p, n) => ({
                src: p,
                alt: `${doc.title[locale]}${doc.pages.length > 1 ? ` — page ${n + 1}` : ""}`,
                caption: `${doc.title[locale]} — ${doc.reference}${doc.pages.length > 1 ? ` (page ${n + 1}/${doc.pages.length})` : ""}`,
              }))
            : []
        }
        index={active ? active.page : null}
        onClose={() => setActive(null)}
        onIndexChange={(page) => setActive((a) => (a ? { ...a, page } : a))}
        locale={locale}
      />
    </>
  );
}
