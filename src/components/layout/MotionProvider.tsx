"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

/**
 * - LazyMotion + domAnimation : seules les fonctionnalités d'animation utilisées
 *   sont chargées (composants `m.*`), ce qui allège le JavaScript initial.
 * - reducedMotion="user" : respecte la préférence système « réduire les animations ».
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
