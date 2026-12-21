/** Motion tokens. Mirrors the CSS custom properties in src/styles/tokens.css. */
export const dur = { fast: 0.3, base: 0.7, slow: 1.2 } as const;
export const ease = {
  craft: 'power3.out', // default: decisive start, soft landing
  draft: 'none', // line drawing scrubbed to scroll: mechanical and exact
  settle: 'expo.out', // marquee deceleration, velocity settling
} as const;
export const stagger = { lines: 0.08 } as const;
export const distance = { reveal: 24 } as const;

/** Breakpoints used by gsap.matchMedia(). Pinning only above 1024 px. */
export const mq = {
  motion: '(prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
  desktop: '(min-width: 1025px) and (prefers-reduced-motion: no-preference)',
  fine: '(hover: hover) and (pointer: fine)',
} as const;
