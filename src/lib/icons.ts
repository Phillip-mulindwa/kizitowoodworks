import { cloudPath } from './cloud';

/**
 * Technical icon set. 24 × 24 grid, 1.5 px stroke, no fills (docs/BRIEF.md section 7).
 * Each value is SVG markup drawn inside <svg viewBox="0 0 24 24">.
 */
export const icons = {
  'arrow-right': '<path d="M4 12H20M14 6l6 6-6 6"/>',
  'arrow-left': '<path d="M20 12H4M10 6l-6 6 6 6"/>',
  'arrow-down': '<path d="M12 4V20M6 14l6 6 6-6"/>',
  'arrow-up-right': '<path d="M7 17L17 7M9 7h8v8"/>',
  phone: '<path d="M8.5 3.5H5.5a1.5 1.5 0 0 0-1.5 1.6A15.5 15.5 0 0 0 18.9 20a1.5 1.5 0 0 0 1.6-1.5v-3l-4-1.5-2 2a11 11 0 0 1-5-5l2-2Z"/>',
  mail: '<path d="M3 5.5H21V18.5H3Z"/><path d="M3 6l9 7 9-7"/>',
  message: '<path d="M4 4.5H20V16H11l-5 4v-4H4Z"/><path d="M8 9h8M8 12h5"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11.25a6.5 6.5 0 0 1 13 0C18.5 15 12 21 12 21Z"/><circle cx="12" cy="9.75" r="2.25"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
  plus: '<path d="M12 4V20M4 12H20"/>',
  minus: '<path d="M4 12H20"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  menu: '<path d="M3 8.5H21M3 15.5H21"/>',
  check: '<path d="M4.5 12.5l5 5 10-11"/>',
  download: '<path d="M12 3.5V15M7 10l5 5 5-5M4.5 20H19.5"/>',
  play: '<path d="M7.5 4.5v15l12-7.5Z"/>',
  grid: '<path d="M3.5 3.5H20.5V20.5H3.5Z"/><path d="M9.17 3.5V20.5M14.83 3.5V20.5M3.5 9.17H20.5M3.5 14.83H20.5"/>',
  layers: '<path d="M12 3.5l9 4.5-9 4.5-9-4.5Z"/><path d="M3 12l9 4.5 9-4.5M3 16l9 4.5 9-4.5"/>',
  tape: '<path d="M2.5 8H21.5V16H2.5Z"/><path d="M6.5 8v3M10.5 8v4.5M14.5 8v3M18.5 8v4.5"/>',
  dimension: '<path d="M3 12H21M3 7.5v9M21 7.5v9M6 10l-3 2 3 2M18 10l3 2-3 2"/>',
  section: '<circle cx="12" cy="12" r="6"/><path d="M6 12H18M1.5 12H6M18 12h4.5M12 6l3.5-3.5"/>',
  level: '<path d="M2.5 16.5H21.5M8.5 9.5l3.5 7 3.5-7Z"/><path d="M12 3.5v3"/>',
  revision: `<path d="${cloudPath(4.5, 6.5, 15, 11, 2.5)}"/>`,
} as const;

export type IconName = keyof typeof icons;
