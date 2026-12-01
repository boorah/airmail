// airmail / kit.js: outline helpers and small print helpers shared by both territories (no subject in here: every
// piece's design lives in meadow.js / desert.js). Shape units = world units (the plane is 4.4 long; a cottage ~6 tall).
import * as P2 from 'papercraft/lib/paperkit-2d.js';

export const D = P2.draw2;
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/** A crowned outline: a trunk from (+-tw/2, 0) into a lobed crown (convex scallops, cusps between them), flat base. */
export function crownOutline(r, { w = 5, h = 7, trunk = 0.28, tw = 0.6, lobes = 8, depth = 0.1, n = 70 } = {}) {
  const ry = (h * (1 - trunk)) / 2, rx = w / 2, cy = h - ry;
  const a0 = -Math.PI / 2 + Math.asin(Math.min(0.9, tw / 2 / rx)), a1 = 3 * Math.PI / 2 - Math.asin(Math.min(0.9, tw / 2 / rx));
  const ph = r() * 3;
  const pts = [[tw / 2, 0]];
  for (let i = 0; i <= n; i++) {
    const a = a0 + (a1 - a0) * (i / n), k = 1 + depth * (Math.abs(Math.sin((a - a0) / (a1 - a0) * Math.PI * lobes * 0.5 + ph * 0)) - 0.6);
    pts.push([Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  pts.push([-tw / 2, 0]);
  // the crown's lowest points must stay above the base (a simple polygon)
  return pts.map(([x, y], i) => (i === 0 || i === pts.length - 1 ? [x, y] : [x, Math.max(y, 0.4)]));
}

/** A tall flame (poplar, cypress): a narrow pointed crown on a short trunk. */
export function flameOutline(r, { w = 2.4, h = 9, trunk = 0.12, tw = 0.4, n = 26 } = {}) {
  const base = h * trunk, ph = r() * 6, side = [];
  for (let i = 0; i <= n; i++) {
    const s = i / n, half = (w / 2) * Math.pow(Math.sin(Math.PI * Math.pow(s, 0.75)), 0.75) * (1 + 0.05 * Math.sin(s * 19 + ph));
    side.push([Math.max(tw / 2 + 0.06, half), base * 0.4 + (h - base * 0.4) * s]);
  }
  side[n][0] = 0.05;                                         // the tip
  return [[tw / 2, 0], ...side, ...side.slice(0, n).reverse().map(([x, y], i) => [-x * (1 + 0.03 * Math.sin(i * 1.7 + ph)), y]), [-tw / 2, 0]];
}

/** A low lobed mound on a flat base (bushes, hedges, rocks, shrubs). */
export const mound = (r, w, h, lobes = 6, depth = 0.18) => P2.shape.mound(r, { w, h, lobes, depth });

/** A peak (a rock spire, a ridge), leaning: its apex at lean * w/2 off centre. */
export function peak(w, h, lean = 0.15, n = 28) {
  const p = [[w / 2, 0]];
  for (let i = 1; i < n; i++) { const t = i / n, x = w / 2 - t * w, k = Math.min(1, Math.abs(x / (w / 2) - lean)); p.push([x, h * (1 - Math.pow(k, 1.7)) * (0.95 + 0.05 * Math.sin(t * 11))]); }
  p.push([-w / 2, 0]);
  return p;
}

/** A soft hill sail: a wide flat-based crest (dunes, meadow hills). */
export function sail(w, h, { lean = 0, bumps = 1, r = Math.random } = {}) {
  const p = [[w / 2, 0]], n = 40, ph = r() * 6;
  for (let i = 1; i < n; i++) {
    const t = i / n, x = w / 2 - t * w, u = x / (w / 2) - lean;
    const y = h * Math.max(0, 1 - u * u) ** 0.8 * (1 + 0.06 * Math.sin(t * Math.PI * 2 * bumps + ph));
    p.push([x, Math.max(0.05, y)]);
  }
  p.push([-w / 2, 0]);
  return p;
}

/** Five round petals round a centre (a printed or glued flower). */
export function flower(g, x, y, r, petal, centre) {
  g.fillStyle = petal;
  for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 + 0.3; g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.78, 0, Math.PI * 2); g.fill(); }
  if (centre) { g.fillStyle = centre; g.beginPath(); g.arc(x, y, r * 0.55, 0, Math.PI * 2); g.fill(); }
}

/** Speckle in two tones (the base of every print). */
export function speckle(P, base, { n = 1, size = 0.025 } = {}) {
  P.marks('dot', { color: P2.shade(base, -0.3), alpha: 0.35, size, density: 0.5 * n });
  P.marks('dot', { color: P2.shade(base, 0.35), alpha: 0.35, size: size * 0.8, density: 0.35 * n });
}

/** Weighted pick from [[item, weight], ...]. */
export function pickW(r, list) {
  const tot = list.reduce((s, [, w]) => s + w, 0); let u = r() * tot;
  for (const [it, w] of list) { if ((u -= w) <= 0) return it; }
  return list[list.length - 1][0];
}

/** Distance from (x, z) to a curve x = f(z), measured across the curve. */
export function curveDist(f, x, z, span = 6) { let d = 1e9; for (let s = -span; s <= span; s += 0.3) d = Math.min(d, Math.hypot(x - f(z + s), s)); return d; }

/** Cell seed for seeded, frame-independent fills. */
export const cellSeed = (gx, gz, salt) => (Math.imul(Math.round(gx * 10), 73856093) ^ Math.imul(Math.round(gz * 10), 19349663) ^ Math.imul(salt, 83492791)) >>> 0;
