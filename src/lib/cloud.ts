/**
 * Revision cloud: a scalloped outline drawn around a rectangle, the mark an
 * architect uses to flag a change on a drawing. Returns SVG path data.
 * Arcs are spaced evenly along each side so corners stay clean.
 */
export function cloudPath(x: number, y: number, w: number, h: number, bump = 8): string {
  const pts: [number, number][] = [];
  const side = (x0: number, y0: number, x1: number, y1: number) => {
    const len = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.max(1, Math.round(len / (bump * 2)));
    for (let i = 0; i < n; i++) pts.push([x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n]);
  };
  side(x, y, x + w, y);
  side(x + w, y, x + w, y + h);
  side(x + w, y + h, x, y + h);
  side(x, y + h, x, y);
  const r = (a: [number, number], b: [number, number]) => (Math.hypot(b[0] - a[0], b[1] - a[1]) / 2) * 1.08;
  const f = (n: number) => +n.toFixed(2);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const rr = f(r(a, b));
    d += `A${rr} ${rr} 0 0 1 ${f(b[0])} ${f(b[1])}`;
  }
  return d + 'Z';
}
