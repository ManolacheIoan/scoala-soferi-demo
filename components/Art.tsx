/** Iconițe line-art inspirate de indicatoare rutiere (desen propriu, nu copii ale semnelor oficiale). Decorative. */
type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const SignCurve = ({ className = "h-16 w-16" }: P) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true" {...base}>
    <path d="M32 6 59 54H5z" /><path d="M26 46c0-8 12-8 12-16 0-4-3-7-6-8" /><path d="M29 18l4 3-4 3" />
  </svg>
);
export const SignRound = ({ className = "h-16 w-16" }: P) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true" {...base}>
    <circle cx="32" cy="32" r="26" /><circle cx="32" cy="32" r="20" strokeDasharray="3 5" /><path d="M24 40l16-16M30 24h10v10" />
  </svg>
);
export const SignDiamond = ({ className = "h-16 w-16" }: P) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true" {...base}>
    <path d="M32 4 60 32 32 60 4 32z" /><path d="M32 14 50 32 32 50 14 32z" />
  </svg>
);
export const SignOctagon = ({ className = "h-16 w-16" }: P) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true" {...base}>
    <path d="M22 5h20l17 17v20L42 59H22L5 42V22z" /><path d="M20 32h24" />
  </svg>
);

/** Siluetă line-art pentru instructori (placeholder, nu o persoană reală). */
export const Silhouette = ({ className = "h-full w-full" }: P) => (
  <svg viewBox="0 0 200 200" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <circle cx="100" cy="76" r="30" />
    <path d="M44 176c4-34 28-56 56-56s52 22 56 56" />
    <path d="M78 132l22 22 22-22" strokeDasharray="4 6" />
    <circle cx="100" cy="100" r="92" strokeOpacity=".25" strokeDasharray="2 8" />
  </svg>
);
