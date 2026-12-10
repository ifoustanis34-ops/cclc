"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { navigation, site, whatsappUrl } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/whatsapp";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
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
  useEffect(() => setOpen(false), [pathname]);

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
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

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
        <Logo dark={!solid} className="shrink-0" />

        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative block px-3 py-2 text-[0.8125rem] font-medium whitespace-nowrap transition-colors",
                      solid ? "text-ink-soft hover:text-forest-700" : "text-white/80 hover:text-white",
                      active && (solid ? "text-forest-700!" : "text-white!"),
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-3 -bottom-0.5 h-0.5 origin-left transition-transform duration-300",
                        solid ? "bg-forest-600" : "bg-gold-400",
                        active ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className={cn(
              "hidden shrink-0 items-center gap-2 rounded-sm px-5 py-3 text-xs font-bold tracking-[0.1em] whitespace-nowrap uppercase transition-colors duration-300 sm:inline-flex",
              solid ? "bg-forest-700 text-white hover:bg-forest-800" : "bg-white text-forest-900 hover:bg-gold-100",
            )}
          >
            Nous contacter
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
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
            <nav aria-label="Navigation mobile" className="mx-auto max-w-(--container-site) px-5 py-6 sm:px-8">
              <ul className="divide-y divide-line">
                {navigation.map((item, i) => (
                  <m.li
                    key={item.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-4 font-display text-lg font-semibold",
                        isActive(item.href) ? "text-forest-700" : "text-ink",
                      )}
                    >
                      {item.label}
                      <ArrowRight aria-hidden className="size-4 text-forest-600/60" />
                    </Link>
                  </m.li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-sm bg-forest-700 px-6 py-4 text-xs font-bold tracking-[0.1em] text-white uppercase"
                >
                  Nous contacter
                </Link>
                <a
                  href={whatsappUrl()}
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
