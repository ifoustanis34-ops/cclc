"use client";

import { animate, m, useInView, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Apparition progressive au défilement (une seule fois). */
export function Reveal({
  delay = 0,
  y = 24,
  children,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.8, ease, delay }}
      {...props}
    >
      {children}
    </m.div>
  );
}

/** Conteneur dont les enfants <RevealItem> apparaissent en cascade. */
export function RevealGroup({ children, stagger = 0.08, ...props }: HTMLMotionProps<"div"> & { stagger?: number }) {
  return (
    <m.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
      {...props}
    >
      {children}
    </m.div>
  );
}

export function RevealItem({ children, ...props }: HTMLMotionProps<"div">) {
  return (
    <m.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
      }}
      {...props}
    >
      {children}
    </m.div>
  );
}

/** Compteur animé — affiche directement la valeur finale si l'utilisateur réduit les animations. */
export function Counter({
  value,
  from = 0,
  grouped = false,
  locale = "fr",
  duration = 2,
  className,
}: {
  value: number;
  from?: number;
  grouped?: boolean;
  /** Séparateur de milliers : espace insécable (fr) ou virgule (en). */
  locale?: "fr" | "en";
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduce = useReducedMotion();
  const format = (n: number) =>
    grouped
      ? new Intl.NumberFormat(locale === "en" ? "en-GB" : "fr-FR").format(Math.round(n)).replace(/\s/g, "\u00a0")
      : String(Math.round(n));
  const [display, setDisplay] = useState(() => format(value));

  useEffect(() => {
    // Rendu serveur = valeur finale (SEO, sans JavaScript). Côté client, on repart de `from`.
    if (reduce) {
      setDisplay(format(value));
      return;
    }
    if (!inView) {
      setDisplay(format(from));
      return;
    }
    const controls = animate(from, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(format(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value, from, duration]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden>{display}</span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
}
