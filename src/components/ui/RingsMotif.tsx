/**
 * Motif graphique décoratif : anneaux concentriques en filet,
 * écho discret aux trois anneaux du logo (vert, rouge, jaune).
 */
export function RingsMotif({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" fill="none" aria-hidden className={className}>
      <circle cx="300" cy="300" r="296" stroke="#05951c" strokeWidth="1.5" />
      <circle cx="300" cy="300" r="250" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="300" cy="300" r="204" stroke="#ed0006" strokeWidth="1.5" />
      <circle cx="300" cy="300" r="158" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="300" cy="300" r="112" stroke="#fefa13" strokeWidth="1.5" />
      <circle cx="300" cy="300" r="66" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1" />
      <line x1="300" y1="0" x2="300" y2="600" stroke="#ffffff" strokeOpacity="0.25" strokeDasharray="2 8" />
      <line x1="0" y1="300" x2="600" y2="300" stroke="#ffffff" strokeOpacity="0.25" strokeDasharray="2 8" />
    </svg>
  );
}
