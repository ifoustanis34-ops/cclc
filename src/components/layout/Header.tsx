"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { navigation, site, whatsappUrl, type NavItem } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/whatsapp";
import { cn } from "@/lib/cn";
import { languageName, localePath, stripLocale, type Locale } from "@/i18n/config";

/** Sélecteur de langue : renvoie vers la même page dans l'autre langue. */
function LanguageSwitch({ locale, path, solid, className }: { locale: Locale; path: string; solid: boolean; className?: string }) {
  return (
    <div
      role="group"
      aria-label={locale === "en" ? "Choose language" : "Choisir la langue"}
      className={cn(
        "flex shrink-0 items-center rounded-sm border text-[0.6875rem] font-bold tracking-[0.1em]",
        solid ? "border-line" : "border-white/25",
        className,
      )}
    >
      {(["fr", "en"] as const).map((l) => {
        const active = l === locale;
        return (
          <Link
            key={l}
            href={localePath(l, path)}
            hrefLang={l}
            lang={l}
            aria-current={active ? "true" : undefined}
            aria-label={languageName[l]}
            className={cn(
              "px-2.5 py-2 uppercase transition-colors first:rounded-l-sm last:rounded-r-sm",
              active
                ? solid
                  ? "bg-forest-700 text-white"
                  : "bg-white text-forest-900"
                : solid
                  ? "text-ink-soft hover:text-forest-700"
                  : "text-white/75 hover:text-white",
            )}
          >
            {l}
          </Link>
        );
      })}
    </div>
  );
}

function ActiveBar({ solid, active }: { solid: boolean; active: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute inset-x-3 -bottom-0.5 h-0.5 origin-left transition-transform duration-300",
        solid ? "bg-forest-600" : "bg-gold-400",
        active ? "scale-x-100" : "scale-x-0",
      )}
    />
  );
}

/** Sous-menu du bureau : ouverture au survol, au clic et au clavier (Échap pour fermer). */
function NavDropdown({
  item,
  locale,
  solid,
  active,
  isActive,
  path,
}: {
  item: NavItem;
  locale: Locale;
  solid: boolean;
  active: boolean;
  isActive: (href: string) => boolean;
  path: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const id = `submenu-${item.href.replace(/\W/g, "")}`;

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const enter = () => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(true);
  };
  const leave = () => {
    timer.current = setTimeout(() => setOpen(false), 160);
  };

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={enter}
      onMouseLeave={leave}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "relative flex items-center gap-1 px-3 py-2 text-[0.8125rem] font-medium whitespace-nowrap transition-colors",
          solid ? "text-ink-soft hover:text-forest-700" : "text-white/80 hover:text-white",
          active && (solid ? "text-forest-700!" : "text-white!"),
        )}
      >
        {item.label}
        <ChevronDown aria-hidden className={cn("size-3.5 transition-transform duration-300", open && "rotate-180")} />
        <ActiveBar solid={solid} active={active} />
      </button>
      <AnimatePresence>
        {open && (
          <m.div
            id={id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-1/2 z-10 w-80 -translate-x-1/2 pt-3"
          >
            <div className="overflow-hidden rounded-sm border border-line bg-white shadow-[0_30px_60px_-30px_rgba(4,25,13,0.45)]">
              <span aria-hidden className="tricolor-rule block w-full" />
              <ul className="p-2">
              {item.children!.map((c) => (
                <li key={c.href}>
                  <Link
                    href={localePath(locale, c.href)}
                    aria-current={isActive(c.href) ? "page" : undefined}
                    className={cn(
                      "group/item flex items-start justify-between gap-4 rounded-sm px-4 py-3 transition-colors hover:bg-forest-50",
                      isActive(c.href) && "bg-forest-50",
                    )}
                  >
                    <span>
                      <span className={cn("block text-sm font-semibold", isActive(c.href) ? "text-forest-700" : "text-ink")}>{c.label}</span>
                      {c.text && <span className="mt-0.5 block text-xs text-muted">{c.text}</span>}
                    </span>
                    <ArrowRight aria-hidden className="mt-0.5 size-4 shrink-0 text-forest-600/0 transition-colors group-hover/item:text-forest-600" />
                  </Link>
                </li>
              ))}
              </ul>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function Header({ locale }: { locale: Locale }) {
  // Chemin sans préfixe de langue : identique côté serveur (/fr/…) et navigateur (/…).
  const path = stripLocale(usePathname() ?? "/");
  const en = locale === "en";
  const nav = navigation[locale];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ferme le menu à chaque changement de page.
  useEffect(() => setOpen(false), [path]);

  // Verrouille le défilement et gère la touche Échap quand le menu mobile est ouvert.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500",
        solid
          ? "border-b border-line bg-white/95 shadow-[0_1px_24px_-12px_rgba(4,25,13,0.25)]"
          : "border-b border-white/10 bg-transparent",
        // backdrop-filter crée un bloc conteneur pour les éléments `fixed` :
        // on le désactive quand le menu mobile est ouvert pour que le panneau occupe tout l'écran.
        solid && !open && "backdrop-blur-md",
        open && "bg-white",
      )}
    >
      <div aria-hidden className={cn("tricolor-rule w-full transition-opacity", solid ? "opacity-100" : "opacity-0")} />
      <div className="mx-auto flex h-[4.5rem] max-w-(--container-site) items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-10">
        <Logo locale={locale} dark={!solid} className="shrink-0" />

        <nav aria-label={en ? "Main navigation" : "Navigation principale"} className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {nav.map((item) =>
              item.children ? (
                <NavDropdown
                  key={item.label}
                  item={item}
                  locale={locale}
                  solid={solid}
                  active={item.children.some((c) => isActive(c.href))}
                  isActive={isActive}
                  path={path}
                />
              ) : (
                <li key={item.href}>
                  <Link
                    href={localePath(locale, item.href)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative block px-3 py-2 text-[0.8125rem] font-medium whitespace-nowrap transition-colors",
                      solid ? "text-ink-soft hover:text-forest-700" : "text-white/80 hover:text-white",
                      isActive(item.href) && (solid ? "text-forest-700!" : "text-white!"),
                    )}
                  >
                    {item.label}
                    <ActiveBar solid={solid} active={isActive(item.href)} />
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitch locale={locale} path={path} solid={solid} />
          <Link
            href={localePath(locale, "/contact")}
            className={cn(
              "hidden shrink-0 items-center gap-2 rounded-sm px-5 py-3 text-xs font-bold tracking-[0.1em] whitespace-nowrap uppercase transition-colors duration-300 sm:inline-flex",
              solid ? "bg-forest-700 text-white hover:bg-forest-800" : "bg-white text-forest-900 hover:bg-gold-100",
            )}
          >
            {en ? "Contact us" : "Nous contacter"}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? (en ? "Close menu" : "Fermer le menu") : en ? "Open menu" : "Ouvrir le menu"}
            className={cn(
              "flex size-11 items-center justify-center rounded-sm border transition-colors xl:hidden",
              solid ? "border-line text-forest-900 hover:bg-sand" : "border-white/25 text-white hover:bg-white/10",
            )}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="menu-mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[calc(4.5rem+3px)] bottom-0 overflow-y-auto border-t border-line bg-white lg:top-[calc(5rem+3px)] xl:hidden"
          >
            <nav aria-label={en ? "Mobile navigation" : "Navigation mobile"} className="mx-auto max-w-(--container-site) px-5 py-6 sm:px-8">
              <ul className="divide-y divide-line">
                {nav.map((item, i) => (
                  <m.li
                    key={item.label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i, duration: 0.3 }}
                  >
                    {item.children ? (
                      <div className="py-4">
                        <p className="eyebrow text-[0.625rem] text-forest-600">{item.label}</p>
                        <ul className="mt-2">
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link
                                href={localePath(locale, c.href)}
                                aria-current={isActive(c.href) ? "page" : undefined}
                                className={cn(
                                  "flex items-center justify-between py-2.5 font-display text-base font-semibold",
                                  isActive(c.href) ? "text-forest-700" : "text-ink",
                                )}
                              >
                                {c.label}
                                <ArrowRight aria-hidden className="size-4 text-forest-600/60" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <Link
                        href={localePath(locale, item.href)}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between py-4 font-display text-lg font-semibold",
                          isActive(item.href) ? "text-forest-700" : "text-ink",
                        )}
                      >
                        {item.label}
                        <ArrowRight aria-hidden className="size-4 text-forest-600/60" />
                      </Link>
                    )}
                  </m.li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <Link
                  href={localePath(locale, "/contact")}
                  className="inline-flex items-center justify-center rounded-sm bg-forest-700 px-6 py-4 text-xs font-bold tracking-[0.1em] text-white uppercase"
                >
                  {en ? "Contact us" : "Nous contacter"}
                </Link>
                <a
                  href={whatsappUrl(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-forest-700/25 px-6 py-4 text-xs font-bold tracking-[0.1em] text-forest-800 uppercase"
                >
                  <WhatsAppIcon className="size-4 text-brand-green" />
                  WhatsApp {site.contact.whatsapp.display}
                </a>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
