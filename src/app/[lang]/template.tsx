/**
 * Transition douce entre les pages (CSS : le contenu reste visible même avant
 * l'hydratation JavaScript, ce qui préserve le LCP et l'indexation).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
