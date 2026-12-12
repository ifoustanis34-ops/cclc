import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { statusLabels, type InfoStatus } from "@/content/status";
import type { Locale } from "@/i18n/config";

/* Conteneur ---------------------------------------------------------------- */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-(--container-site) px-5 sm:px-8 lg:px-10", className)} {...props} />;
}

/* Section ------------------------------------------------------------------ */
type Tone = "paper" | "sand" | "white" | "forest";
const toneClass: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  sand: "bg-sand text-ink",
  white: "bg-white text-ink",
  forest: "bg-forest-900 text-white",
};

export function Section({
  tone = "paper",
  className,
  children,
  ...props
}: ComponentProps<"section"> & { tone?: Tone }) {
  return (
    <section className={cn("relative py-20 sm:py-24 lg:py-32", toneClass[tone], className)} {...props}>
      {children}
    </section>
  );
}

/* Titre de section --------------------------------------------------------- */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  dark = false,
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "eyebrow mb-5 flex items-center gap-3",
            align === "center" && "justify-center",
            dark ? "text-gold-400" : "text-forest-600",
          )}
        >
          <span aria-hidden className={cn("h-px w-8", dark ? "bg-gold-400/70" : "bg-forest-600/60")} />
          {eyebrow}
        </p>
      )}
      <Tag
        className={cn(
          "text-3xl leading-[1.12] font-bold sm:text-4xl lg:text-[2.75rem]",
          dark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </Tag>
      {intro && (
        <p className={cn("mt-6 text-base leading-relaxed sm:text-lg", dark ? "text-white/70" : "text-muted")}>
          {intro}
        </p>
      )}
    </div>
  );
}

/* Boutons ------------------------------------------------------------------ */
type Variant = "primary" | "secondary" | "light" | "ghost-light" | "text";
const variantClass: Record<Variant, string> = {
  primary: "bg-forest-700 text-white hover:bg-forest-800 shadow-sm shadow-forest-900/10",
  secondary: "border border-forest-700/25 text-forest-800 hover:border-forest-700 hover:bg-forest-50",
  light: "bg-white text-forest-900 hover:bg-gold-100",
  "ghost-light": "border border-white/30 text-white hover:border-white hover:bg-white/5",
  text: "px-0! py-0! text-forest-700 hover:text-forest-900",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-sm px-6 py-3.5 text-[0.8125rem] font-semibold tracking-[0.08em] text-center uppercase sm:whitespace-nowrap transition-colors duration-300 ease-(--ease-institutional)",
    variantClass[variant],
    className,
  );
}

export function ButtonLink({
  variant = "primary",
  arrow = false,
  className,
  children,
  href,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; arrow?: boolean }) {
  return (
    <Link href={href} className={buttonClass(variant, className)} {...props}>
      {children}
      {arrow && (
        <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </Link>
  );
}

/* Badge de statut ---------------------------------------------------------- */
export function StatusBadge({
  status,
  locale,
  dark = false,
  className,
}: {
  status: InfoStatus;
  locale: Locale;
  dark?: boolean;
  className?: string;
}) {
  const realised = status === "realise";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wide uppercase",
        dark
          ? "border-white/15 bg-white/5 text-white/75"
          : realised
            ? "border-forest-600/30 bg-forest-50 text-forest-700"
            : "border-line-strong bg-white text-muted",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn("size-1.5 rounded-full", realised ? "bg-brand-green" : dark ? "bg-gold-400" : "bg-gold-500")}
      />
      {statusLabels[locale][status]}
    </span>
  );
}

/* Filet tricolore ---------------------------------------------------------- */
export function TricolorRule({ className }: { className?: string }) {
  return <div aria-hidden className={cn("tricolor-rule w-16", className)} />;
}

/* Note de conformité ------------------------------------------------------- */
export function Notice({ children, dark = false, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <p
      className={cn(
        "border-l-2 pl-4 text-sm leading-relaxed",
        dark ? "border-gold-400/60 text-white/60" : "border-gold-500 text-muted",
        className,
      )}
    >
      {children}
    </p>
  );
}

/* JSON-LD ------------------------------------------------------------------ */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // Données générées côté serveur à partir de constantes : on neutralise « < » par précaution.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
