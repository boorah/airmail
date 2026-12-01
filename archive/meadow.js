// airmail / meadow.js: chapter I, the spring meadow. Its own palette (blossom pinks leading; slate-blue roofs and
// butter-yellow as the contrasting notes; muted paper greens; cream, never white), its own pieces and their layout.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { layeredCard, boxFold, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { D, crownOutline, flameOutline, mound, sail, flower, speckle, pickW, cellSeed } from './kit.js';

export const MC = {
  ground: '#d2d4a4', wash: ['#c6cb94', '#d8d7aa', '#bfc68c', '#dcd3a8'], lane: '#f1e6c6', laneEdge: '#a9ad74',
  tulipRows: ['#e48c8c', '#efd27c', '#b8a2cf', '#f0b9a8'], fallow: '#cdbb8c', meadowPatch: '#bccb88',
  blossom: '#e9a3b1', blossomDeep: '#c95f7b', petal: '#fbefe4', gold: '#e9bf4e',
  leaf: '#8a9d5a', leafDeep: '#5e7744', poplar: '#62804b', sage: '#9fb07a',
  trunk: '#6d4a33', wall: ['#f0e3c7', '#f3d6cc', '#efe0b0'], roof: '#5e7898', roofB: '#4d6a8c', stone: '#b8ad94',
  door: ['#c95f7b', '#4f7f86', '#d98b3a'], shutter: '#d9798c', window: '#ffc45a', wood: '#a7744a', woodDark: '#7a5233',
  wool: '#f3eadb', face: '#3d2c27', hive: '#d9a84a', ink: '#3a2618', cloth: ['#b8a2cf', '#e9a3b1', '#f3e6c8', '#8fb0c4'],
  thatch: '#c9a25a', mill: '#f1e8d4',
};

// ---- prints ----------------------------------------------------------------------------------------------------
const paintBlossomTree = ({ crown = MC.blossom, deep = MC.blossomDeep } = {}) => (P) => {
  const { box, r } = P, cx = 0, top = box.y1, trunkTop = box.h * 0.3;
  P.gradient(P2.shade(crown, 0.12), P2.shade(crown, -0.12), 0.6); P.felt(0.8);
  // the branch tree: a fat trunk splitting low in the crown into limbs (one cut layer)
  const T = box.w * 0.13, sy = trunkTop + box.h * 0.12, tips = [];
  P.layer((g) => {
    P2.fillLimb(g, cx, -0.2, cx, sy * 0.6, cx + (r() - 0.5) * T * 0.4, sy, T, T * 0.55);
    for (let i = 0; i < 6; i++) {
      const a = (i / 5 - 0.5) * 2.3 + (r() - 0.5) * 0.2, len = 0.72 + r() * 0.12;
      const ex = cx + Math.sin(a) * box.w * 0.42 * len, ey = sy + Math.cos(a) * (top - sy) * 0.82 * len;
      P2.fillLimb(g, cx, sy, cx + (ex - cx) * 0.3, sy + (ey - sy) * 0.7, ex, ey, T * 0.36, T * 0.1); tips.push([ex, ey]);
    }
  }, MC.trunk, { lip: 0.8 });
  // blossom clusters: big five-petal flowers, cream and deep rose, at every limb tip and spread to the rim
  const fl = [...tips]; const ry = (top - trunkTop) / 2, cyc = trunkTop + ry;
  for (let guard = 0; fl.length < 22 && guard < 600; guard++) {
    const a = r() * Math.PI * 2, rr = Math.sqrt(r()) * 0.88, x = Math.cos(a) * box.w * 0.46 * rr, y = cyc + Math.sin(a) * ry * rr;
    if (fl.some(([qx, qy]) => Math.hypot(qx - x, qy - y) < box.w * 0.13)) continue; fl.push([x, y]);
  }
  const fr = box.w * 0.045;
  P.layer((g) => fl.forEach(([x, y], i) => { if (i % 3 !== 2) flower(g, x, y, fr * (0.9 + r() * 0.3), i % 3 === 0 ? MC.petal : deep, null); }), MC.petal, { lip: 0.7, depth: 0.8 });
  // a few fresh leaves (the contrasting green) and gold centres printed
  P.layer((g) => { g.fillStyle = MC.sage; fl.forEach(([x, y], i) => { if (i % 3 === 2) { P2.fillLeaf(g, x, y, fr * 2.6, r() * 6.28); P2.fillLeaf(g, x, y, fr * 2.2, r() * 6.28); } }); }, MC.sage, { lip: 0.6, depth: 0.7 });
  P.draw((g) => { g.fillStyle = P2.rgba(MC.gold, 0.9); fl.forEach(([x, y], i) => { if (i % 3 !== 2) { g.beginPath(); g.arc(x, y, fr * 0.42, 0, 7); g.fill(); } }); });
  P.innerShade(P2.shade(deep, -0.5), { alpha: 0.3, blurPx: 10 });
};

const paintOrchard = () => (P) => {
  const { box, r } = P, top = box.y1, trunkTop = box.h * 0.3;
  P.gradient(P2.shade(MC.leaf, 0.12), P2.shade(MC.leaf, -0.12), 0.6); P.felt(0.9);
  const T = box.w * 0.12, sy = trunkTop + box.h * 0.1;
  P.layer((g) => { P2.fillLimb(g, 0, -0.2, 0, sy * 0.6, 0, sy, T, T * 0.55); for (let i = 0; i < 5; i++) { const a = (i / 4 - 0.5) * 2.0, ex = Math.sin(a) * box.w * 0.36, ey = sy + Math.cos(a) * (top - sy) * 0.6; P2.fillLimb(g, 0, sy, ex * 0.3, sy + (ey - sy) * 0.7, ex, ey, T * 0.34, T * 0.1); } }, MC.trunk, { lip: 0.8 });
  const ry = (top - trunkTop) / 2, cyc = trunkTop + ry, Lb = box.w * 0.15, lv = [];
  for (let guard = 0; lv.length < 20 && guard < 600; guard++) {
    const a = r() * Math.PI * 2, rr = Math.sqrt(r()) * 0.86, x = Math.cos(a) * box.w * 0.44 * rr, y = cyc + Math.sin(a) * ry * rr;
    if (lv.some((q) => Math.hypot(q.x - x, q.y - y) < Lb * 0.85)) continue; lv.push({ x, y, a: Math.atan2(y - sy, x) + (r() - 0.5) * 1.2 });
  }
  const tones = [P2.shade(MC.leafDeep, 0.05), MC.sage, P2.shade(MC.leaf, -0.25)];
  P.layer((g) => lv.forEach((q, i) => { g.fillStyle = tones[i % 10 < 6 ? 0 : i % 10 < 9 ? 1 : 2]; P2.fillLeaf(g, q.x, q.y, Lb, q.a); }), MC.leafDeep, { lip: 0.7, depth: 0.85 });
  // cream blossom and butter-yellow buds: the accents that contrast with the green crown
  P.layer((g) => lv.forEach((q, i) => { if (i % 2 === 0) flower(g, q.x + Math.cos(q.a) * Lb * 0.7, q.y + Math.sin(q.a) * Lb * 0.7, Lb * 0.22, i % 4 ? MC.petal : MC.gold, null); }), MC.petal, { lip: 0.7, depth: 0.7 });
  P.innerShade(P2.shade(MC.leafDeep, -0.5), { alpha: 0.32, blurPx: 10 });
};

const paintPoplar = () => (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(MC.poplar, 0.14), P2.shade(MC.poplar, -0.14), 0.55); P.felt(0.9);
  // tiers of leaf scallops from the bottom up, each overlapping the one below, alternating two greens
  for (let k = 0; k < 6; k++) {
    const y0 = box.h * (0.14 + k * 0.13), col = k % 2 ? P2.shade(MC.poplar, 0.1) : P2.mix(MC.poplar, MC.sage, 0.45);
    P.layer((g) => { g.fillStyle = col; for (let x = box.x0 - 0.2; x < box.x1 + 0.2; x += box.w * 0.22) { g.beginPath(); g.ellipse(x + (k % 2) * box.w * 0.11, y0, box.w * 0.15, box.h * 0.055, 0, 0, Math.PI * 2); g.fill(); } }, col, { lip: 0.6, depth: 0.6 });
  }
  P.layer((g) => { g.fillStyle = MC.trunk; D.rect(g, -0.18, -0.1, 0.36, box.h * 0.16, 0.08); }, MC.trunk, { lip: 0.7 });
  P.marks('tick', { color: P2.shade(MC.poplar, -0.4), alpha: 0.4, size: 0.06, angle: 1.3 });
  P.innerShade(P2.shade(MC.poplar, -0.55), { alpha: 0.35, blurPx: 9 });
  void r;
};

const paintHedge = (col, { flowers = MC.petal, accent = MC.blossomDeep } = {}) => (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.12), 0.5); P.felt(0.8);
  P.layer((g) => { g.fillStyle = P2.shade(col, 0.12); for (let i = 0; i < 9; i++) P2.fillLeaf(g, box.x0 + box.w * (0.08 + i * 0.105), box.y0 + box.h * (0.35 + r() * 0.4), box.w * 0.12, Math.PI / 2 + (r() - 0.5) * 1.2); }, col, { lip: 0.6, depth: 0.7 });
  P.layer((g) => { for (let i = 0; i < 10; i++) flower(g, box.x0 + box.w * (0.06 + r() * 0.88), box.y0 + box.h * (0.3 + r() * 0.55), box.w * 0.028, i % 3 ? flowers : accent, null); }, flowers, { lip: 0.6, depth: 0.6 });
  P.innerShade(P2.shade(col, -0.5), { alpha: 0.3, blurPx: 8 });
};

const paintRock = (col) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(col, 0.14), P2.shade(col, -0.16), 0.4); P.felt(0.6);
  P.layer((g) => { g.fillStyle = P2.shade(col, -0.18); g.beginPath(); g.moveTo(box.x0 + box.w * 0.55, box.y1 + 0.1); g.lineTo(box.x1 + 0.1, box.y0); g.lineTo(box.x0 + box.w * 0.45, box.y0); g.closePath(); g.fill(); }, col, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = MC.sage; D.ell(g, box.x0 + box.w * 0.35, box.y1 - box.h * 0.05, box.w * 0.28, box.h * 0.16); }, MC.sage, { lip: 0.7 });   // a moss cap
  speckle(P, col);
  P.innerShade(P2.shade(col, -0.55), { alpha: 0.3, blurPx: 8 });
};

const paintWood = (wood, { planks = 1, vertical = false } = {}) => (P) => {
  const { box, g } = P;
  P.gradient(P2.shade(wood, 0.1), P2.shade(wood, -0.12), 0.5); P.felt(0.5);
  P.draw(() => { g.strokeStyle = P2.rgba(P2.shade(wood, -0.45), 0.5); g.lineWidth = 0.05; for (let k = 1; k < planks; k++) { g.beginPath(); if (vertical) { const x = box.x0 + box.w * k / planks; g.moveTo(x, box.y0); g.lineTo(x, box.y1); } else { const y = box.y0 + box.h * k / planks; g.moveTo(box.x0, y); g.lineTo(box.x1, y); } g.stroke(); } });
  P.marks('hatch', { color: P2.shade(wood, -0.35), alpha: 0.3, size: 0.05, angle: vertical ? 1.5 : 0.05 });
  P.innerShade(P2.shade(wood, -0.6), { alpha: 0.3, blurPx: 6 });
};

// cottage walls: pastel plaster, a stone plinth, framed lit windows with rose shutters and a flower box, an arched
// door with a pale cut edge, a climbing rose at one corner
const paintCottageFront = (wall, door, { doorAt = 0.25, windows = 2 } = {}) => (P) => {
  const { box, r } = P, W = box.w, Hh = box.h;
  P.gradient(P2.shade(wall, 0.06), P2.shade(wall, -0.1), 0.5); P.felt(0.6);
  P.marks('dab', { color: P2.shade(wall, -0.18), alpha: 0.3, size: 0.06, density: 0.25 });
  P.layer((g) => { g.fillStyle = MC.stone; for (let x = box.x0; x < box.x1; x += 0.55) D.rect(g, x + 0.02, -0.05, 0.5, 0.42 + r() * 0.08, 0.08); }, MC.stone, { lip: 0.7 });
  const win = (cx, cy, w, h) => {
    P.layer((g) => { g.fillStyle = MC.shutter; D.rect(g, cx - w / 2 - w * 0.42, cy - h / 2, w * 0.38, h, 0.05); D.rect(g, cx + w / 2 + w * 0.04, cy - h / 2, w * 0.38, h, 0.05); }, MC.shutter, { lip: 0.7 });
    P.layer((g) => { g.fillStyle = MC.woodDark; D.rect(g, cx - w / 2, cy - h / 2, w, h, 0.06); }, MC.woodDark, { lip: 0.6 });
    const pane = (g) => { const pw = w * 0.36, ph = h * 0.36; for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) D.rect(g, cx + dx * w * 0.21 - pw / 2, cy + dy * h * 0.21 - ph / 2, pw, ph, 0.03); };
    P.layer((g) => { g.fillStyle = MC.window; pane(g); }, MC.window, { lip: 0, shadow: 0.6 });
    P.glow((g) => { g.fillStyle = '#fff'; pane(g); });
    P.layer((g) => { g.fillStyle = MC.wood; D.rect(g, cx - w * 0.62, cy - h / 2 - 0.26, w * 1.24, 0.26, 0.04); for (let k = 0; k < 5; k++) flower(g, cx - w * 0.5 + k * w * 0.25, cy - h / 2 - 0.02, 0.11, k % 2 ? MC.blossomDeep : MC.gold, null); }, MC.wood, { lip: 0.7 });
  };
  const dx = box.x0 + W * doorAt, slots = [];
  for (let k = 0; k < windows; k++) slots.push(box.x0 + W * (windows === 1 ? 0.7 : 0.55 + k * 0.28));
  for (const x of slots) win(x, Hh * 0.6, 0.62, 0.72);
  P.layer((g) => { g.fillStyle = door; g.beginPath(); g.moveTo(dx - 0.42, 0); g.lineTo(dx - 0.42, 1.35); g.arc(dx, 1.35, 0.42, Math.PI, 0); g.lineTo(dx + 0.42, 0); g.closePath(); g.fill(); }, door, { lip: 0.8, rim: 0.6 });
  P.draw((g) => { g.strokeStyle = P2.rgba(P2.shade(door, -0.4), 0.6); g.lineWidth = 0.05; for (const x of [-0.14, 0.14]) { g.beginPath(); g.moveTo(dx + x, 0.1); g.lineTo(dx + x, 1.55); g.stroke(); } g.fillStyle = MC.gold; g.beginPath(); g.arc(dx + 0.25, 0.8, 0.06, 0, 7); g.fill(); });
  // the climbing rose at the right corner: leaves up the wall, pink flowers
  P.layer((g) => { g.fillStyle = MC.leafDeep; for (let k = 0; k < 9; k++) P2.fillLeaf(g, box.x1 - 0.25 - r() * 0.3, 0.4 + k * Hh * 0.09, 0.34, Math.PI / 2 + (r() - 0.5) * 1.6); }, MC.leafDeep, { lip: 0.6 });
  P.layer((g) => { for (let k = 0; k < 5; k++) flower(g, box.x1 - 0.3 - r() * 0.25, 0.6 + k * Hh * 0.16, 0.1, MC.blossom, MC.gold); }, MC.blossom, { lip: 0.6 });
  P.innerShade(P2.shade(wall, -0.5), { alpha: 0.2, blurPx: 10 });
};
const paintGable = (wall) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(wall, 0.02), P2.shade(wall, -0.14), 0.5); P.felt(0.6);
  P.layer((g) => { g.fillStyle = MC.stone; for (let x = box.x0; x < box.x1; x += 0.55) D.rect(g, x + 0.02, -0.05, 0.5, 0.44, 0.08); }, MC.stone, { lip: 0.7 });
  const cx = (box.x0 + box.x1) / 2, cy = box.h * 0.66;
  P.layer((g) => { g.fillStyle = MC.woodDark; g.beginPath(); g.arc(cx, cy, 0.36, 0, 7); g.fill(); }, MC.woodDark, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = MC.window; g.beginPath(); g.arc(cx, cy, 0.25, 0, 7); g.fill(); }, MC.window, { lip: 0, shadow: 0.6 });
  P.glow((g) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, cy, 0.25, 0, 7); g.fill(); });
  P.innerShade(P2.shade(wall, -0.5), { alpha: 0.25, blurPx: 10 });
};
const paintSlate = (roof) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(roof, 0.1), P2.shade(roof, -0.12), 0.5);
  P2.scallopTiles(P, { x0: box.x0, y0: box.y0, x1: box.x1, y1: box.y1, w: box.w, h: box.h }, { color: roof, rows: 6 });
  P.innerShade(P2.shade(roof, -0.5), { alpha: 0.25, blurPx: 8 });
};

// ---- outlines + prints by kind (each maker(r) -> [pts, paint]) ------------------------------------------------------
export const MK = {
  blossom: (r) => { const h = 6.4 + r() * 1.4, w = h * (0.82 + r() * 0.1); return [P2.roughen(crownOutline(r, { w, h, trunk: 0.3, tw: w * 0.14, lobes: 7 + Math.floor(r() * 3), depth: 0.12 }), r), paintBlossomTree({ crown: r() < 0.6 ? MC.blossom : P2.mix(MC.blossom, MC.petal, 0.35) })]; },
  orchard: (r) => { const h = 5.6 + r() * 1.2, w = h * (0.85 + r() * 0.12); return [P2.roughen(crownOutline(r, { w, h, trunk: 0.28, tw: w * 0.13, lobes: 8, depth: 0.1 }), r), paintOrchard()]; },
  poplar: (r) => { const h = 8.2 + r() * 1.6; return [P2.roughen(flameOutline(r, { w: h * 0.28, h, tw: 0.36 }), r), paintPoplar()]; },
  hedgeBack: (r) => { const w = 4.6 + r() * 1.4; return [P2.roughen(mound(r, w, w * 0.36, 6, 0.2), r), paintHedge(P2.shade(MC.leafDeep, -0.05), { flowers: MC.petal })]; },
  tulips: (r) => {
    const cols = [MC.tulipRows[Math.floor(r() * 4)], MC.tulipRows[Math.floor(r() * 4)]];
    return P2.drawnPiece((g, ink) => {
      const rr = P2.rng(91);
      g.fillStyle = ink(MC.leaf); D.ell(g, 0, 0.45, 1.55, 0.45);
      for (let k = 0; k < 5; k++) {
        const x = -1.2 + k * 0.6 + (rr() - 0.5) * 0.1, hh = 0.75 + rr() * 0.3;
        g.fillStyle = ink(MC.leafDeep); D.rect(g, x - 0.08, 0.1, 0.16, hh, 0.06);
        g.fillStyle = ink(MC.sage); P2.fillLeaf(g, x, 0.2, 0.75, Math.PI / 2 + (k % 2 ? 0.45 : -0.45), 0.38);
        g.fillStyle = ink(cols[k % 2]); const c = 0.3;
        g.beginPath(); g.moveTo(x - c, hh + 0.05); g.lineTo(x - c - 0.03, hh + 0.55); g.lineTo(x - c * 0.45, hh + 0.4); g.lineTo(x, hh + 0.62); g.lineTo(x + c * 0.45, hh + 0.4); g.lineTo(x + c + 0.03, hh + 0.55); g.lineTo(x + c, hh + 0.05); g.quadraticCurveTo(x, hh - 0.2, x - c, hh + 0.05); g.fill();
        g.fillStyle = ink(P2.shade(cols[k % 2], -0.25), 'print'); D.rect(g, x - 0.03, hh + 0.05, 0.06, 0.4);
      }
    }, { w: 3.6, h: 2.0, name: 'tulips' });
  },
  sheep: () => P2.drawnPiece((g, ink) => {
    const rr = P2.rng(17);
    g.fillStyle = ink(MC.face); for (const x of [-0.45, -0.18, 0.28, 0.52]) D.rect(g, x - 0.1, 0, 0.2, 0.52, 0.07);
    g.fillStyle = ink(MC.wool); for (let k = 0; k < 9; k++) D.ell(g, -0.55 + (k % 5) * 0.27 + rr() * 0.05, 0.62 + Math.floor(k / 5) * 0.22 + rr() * 0.05, 0.24, 0.22);
    g.fillStyle = ink(P2.shade(MC.wool, -0.08), 'print'); for (let k = 0; k < 6; k++) D.ell(g, -0.45 + k * 0.2, 0.62 + rr() * 0.25, 0.07, 0.06);
    g.fillStyle = ink(MC.face); D.ell(g, 0.82, 0.78, 0.2, 0.24, -0.4); D.ell(g, 0.68, 0.92, 0.12, 0.06, 0.6);
    g.fillStyle = ink('#f6ead8', 'print'); D.ell(g, 0.88, 0.84, 0.04, 0.04);
    g.fillStyle = ink(MC.wool); D.ell(g, 0.72, 0.98, 0.14, 0.11);
  }, { w: 2.2, h: 1.4, name: 'sheep' }),
  hive: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(MC.woodDark); D.rect(g, -0.55, 0, 0.12, 0.45); D.rect(g, 0.43, 0, 0.12, 0.45); D.rect(g, -0.7, 0.4, 1.4, 0.14, 0.04);
    for (let k = 0; k < 4; k++) { g.fillStyle = ink(k % 2 ? MC.hive : P2.shade(MC.hive, -0.12)); D.ell(g, 0, 0.62 + k * 0.24, 0.62 - k * 0.12, 0.17); }
    g.fillStyle = ink(MC.hive); D.ell(g, 0, 1.4, 0.18, 0.12);
    g.fillStyle = ink('#3a2618', 'print'); D.ell(g, 0, 0.62, 0.12, 0.08);
  }, { w: 1.6, h: 1.6, name: 'hive' }),
  fence: () => [P2.fromDrawing((g) => { D.rect(g, -2.4, 0.55, 4.8, 0.18); D.rect(g, -2.4, 1.15, 4.8, 0.18); for (let k = 0; k < 7; k++) { const x = -2.3 + k * 0.76; D.poly(g, [[x - 0.13, 0], [x + 0.13, 0], [x + 0.13, 1.45], [x, 1.62], [x - 0.13, 1.45]]); } }, { w: 5, h: 1.7, name: 'fence' }), paintWood('#c49a6a', { planks: 1, vertical: true })],
  washing: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(MC.woodDark); D.rect(g, -1.9, 0, 0.16, 2.5); D.rect(g, 1.74, 0, 0.16, 2.5);
    g.fillStyle = ink(P2.shade(MC.woodDark, 0.2)); D.rect(g, -1.85, 2.26, 3.7, 0.08);
    g.fillStyle = ink(MC.cloth[0]); D.poly(g, [[-1.5, 2.3], [-0.6, 2.3], [-0.55, 1.95], [-0.75, 1.95], [-0.75, 1.2], [-1.35, 1.2], [-1.35, 1.95], [-1.55, 1.95]]);
    g.fillStyle = ink(MC.cloth[2]); D.rect(g, -0.45, 1.05, 1.15, 1.27, 0.03);
    g.fillStyle = ink(MC.cloth[1], 'print'); for (let k = 0; k < 4; k++) D.rect(g, -0.45, 1.15 + k * 0.3, 1.15, 0.08);
    g.fillStyle = ink(MC.cloth[3]); D.poly(g, [[0.85, 2.3], [1.15, 2.3], [1.15, 1.75], [1.4, 1.62], [1.32, 1.5], [0.95, 1.62], [0.85, 1.8]]);
  }, { w: 4.1, h: 2.6, name: 'washing' }),
  wall: (r) => { const w = 3.6 + r() * 1.2; return [P2.roughen(mound(r, w, 1.05, 5, 0.08), r), (P) => { P.gradient(P2.shade(MC.stone, 0.1), P2.shade(MC.stone, -0.14), 0.4); P.marks('brick', { color: P2.shade(MC.stone, -0.45), alpha: 0.5, size: 0.14 }); P.layer((g) => { g.fillStyle = MC.sage; for (let k = 0; k < 4; k++) P2.fillLeaf(g, P.box.x0 + P.box.w * (0.15 + k * 0.22), P.box.y1 - 0.12, 0.45, 0.2 * k); }, MC.sage, { lip: 0.6 }); P.innerShade(P2.shade(MC.stone, -0.6), { alpha: 0.3, blurPx: 6 }); }]; },
  rock: (r) => { const w = 2.2 + r() * 1.2; return [P2.roughen(mound(r, w, w * 0.55, 4, 0.1), r), paintRock('#b3a68a')]; },
  tuft: (r) => [P2.shape.mound(r, { w: 2.4, h: 1.5, lobes: 7, depth: 0.42 }), (P) => { P.gradient(P2.shade(MC.leaf, 0.14), P2.shade(MC.leaf, -0.14), 0.5); P.layer((g) => { g.fillStyle = MC.sage; for (let k = 0; k < 6; k++) P2.fillLeaf(g, P.box.x0 + P.box.w * (0.1 + k * 0.16), 0.1, 0.9, Math.PI / 2 + (k - 2.5) * 0.25, 0.22); }, MC.sage, { lip: 0.6 }); P.innerShade(P2.shade(MC.leaf, -0.5), { alpha: 0.3, blurPx: 6 }); }],
  daisies: (r) => [P2.roughen(mound(r, 2.6, 1.0, 8, 0.25), r), (P) => { P.gradient(P2.shade(MC.leafDeep, 0.2), P2.shade(MC.leafDeep, -0.05), 0.5); P.layer((g) => { for (let k = 0; k < 9; k++) flower(g, P.box.x0 + P.box.w * (0.08 + r() * 0.84), 0.25 + r() * 0.6, 0.11, k % 4 ? MC.petal : MC.gold, k % 4 ? MC.gold : null); }, MC.petal, { lip: 0.6 }); }],
  scarecrow: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(MC.woodDark); D.rect(g, -0.1, 0, 0.2, 3.6); D.rect(g, -1.2, 2.5, 2.4, 0.18);
    g.fillStyle = ink('#8fb0c4'); D.poly(g, [[-0.95, 2.75], [0.95, 2.75], [0.65, 1.55], [-0.65, 1.55]]);
    g.fillStyle = ink(MC.blossomDeep, 'print'); D.rect(g, 0.15, 1.85, 0.36, 0.34, 0.03);
    g.fillStyle = ink(MC.thatch); for (const s of [-1, 1]) D.poly(g, [[s * 0.95, 2.55], [s * 1.35, 2.35], [s * 1.3, 2.75]]);
    g.fillStyle = ink('#efdcb3'); D.ell(g, 0, 3.1, 0.36, 0.4);
    g.fillStyle = ink('#3a2618', 'print'); D.ell(g, -0.13, 3.15, 0.05, 0.05); D.ell(g, 0.13, 3.15, 0.05, 0.05); D.rect(g, -0.12, 2.95, 0.24, 0.04);
    g.fillStyle = ink(MC.wood); D.ell(g, 0, 3.45, 0.7, 0.13); D.rect(g, -0.32, 3.45, 0.64, 0.42, 0.1);
    g.fillStyle = ink(MC.blossomDeep, 'print'); D.rect(g, -0.32, 3.5, 0.64, 0.1);
  }, { w: 2.8, h: 4.0, name: 'scarecrow' }),
  signpost: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(MC.woodDark); D.rect(g, -0.1, 0, 0.2, 2.9);
    g.fillStyle = ink('#e6c48a'); D.poly(g, [[-0.15, 2.3], [1.4, 2.3], [1.75, 2.55], [1.4, 2.8], [-0.15, 2.8]]);
    g.fillStyle = ink('#d9b07a'); D.poly(g, [[0.15, 1.6], [-1.4, 1.6], [-1.75, 1.85], [-1.4, 2.1], [0.15, 2.1]]);
    g.fillStyle = ink('#5a3a24', 'print'); for (let k = 0; k < 5; k++) { D.rect(g, 0.05 + k * 0.26, 2.5, 0.16, 0.08); D.rect(g, -1.35 + k * 0.26, 1.8, 0.16, 0.08); }
  }, { w: 3.6, h: 3.0, name: 'signpost' }),
};

const millSails = () => P2.drawnPiece((g, ink) => {
  // four lattice blades on a hub, drawn around the origin (the card's hub sits at (0, 2.6) and spins about it)
  for (let k = 0; k < 4; k++) {
    g.save(); g.translate(0, 2.6); g.rotate(k * Math.PI / 2 + 0.2);
    g.fillStyle = ink(MC.woodDark); D.rect(g, -0.08, 0, 0.16, 2.5);
    g.fillStyle = ink(MC.mill); D.rect(g, 0.08, 0.55, 0.62, 1.9, 0.04);
    g.fillStyle = ink(P2.shade(MC.wood, -0.1), 'print'); for (let j = 0; j < 5; j++) D.rect(g, 0.08, 0.7 + j * 0.38, 0.62, 0.06); D.rect(g, 0.36, 0.55, 0.06, 1.9);
    g.restore();
  }
  g.fillStyle = ink(MC.blossomDeep); D.ell(g, 0, 2.6, 0.3, 0.3);
}, { w: 5.4, h: 5.4, name: 'mill sails' });

// ---- the layout ----------------------------------------------------------------------------------------------
/** buildMeadow(W): landmarks by hand (the village, the windmill, the signpost at the seam), then the fill. */
export function buildMeadow(W) {
  const { H, routeX, laneX } = W;
  const Z0 = 34, Z1 = -101;                     // this chapter's stretch of the page (the seam is at ~ -100)
  // print once, stamp many (three-js.md section 9): 4-6 seeded variants of every common kind
  const S = {};
  for (const [k, n, cross] of [['blossom', 5, true], ['orchard', 5, true], ['poplar', 4, true], ['hedgeBack', 4, false], ['tulips', 4, false], ['sheep', 1, false], ['hive', 1, false], ['fence', 1, false], ['washing', 1, false], ['wall', 4, false], ['rock', 4, false], ['tuft', 3, false], ['daisies', 3, false], ['scarecrow', 1, false]]) S[k] = W.stamp(MK[k], n, { cross, salt: k.length * 31 + n });

  // the village: box-fold cottages either side of the lane around z -38, each with a small scene at its door
  const homes = [[-26, -6.5, 0.35], [-31, 7.2, -0.3], [-38.5, -8, 0.25], [-44, 6.8, -0.45], [-50, -6.2, 0.4], [-19, 8, -0.2]];
  homes.forEach(([z, off, yaw], i) => {
    const x = laneX(z) + off, wall = MC.wall[i % 3], door = MC.door[i % 3];
    const dims = { w: 4.4 + (i % 3) * 0.5, d: 3.4 + (i % 2) * 0.4, wallH: 3.2 + (i % 2) * 0.3, roofH: 2.3 };
    const node = boxFold({ ...dims, overhang: 0.25, paper: H.paper, seed: 700 + i * 11, print: H.cardOpts(x, z),
      paints: { front: paintCottageFront(wall, door, { doorAt: i % 2 ? 0.3 : 0.7, windows: 1 + (i % 2) }), gable: paintGable(wall), roof: paintSlate(i % 2 ? MC.roof : MC.roofB) } });
    // a chimney on the ridge (it rides the roof and folds with it); smoke comes from its top
    const ch = W.card(P2.shape.roundedRect(0.6, 1.3, 0.08), (P) => { P.gradient(P2.shade(MC.stone, 0.1), P2.shade(MC.stone, -0.15), 0.4); P.marks('brick', { color: P2.shade(MC.stone, -0.45), alpha: 0.55, size: 0.16 }); }, 731 + i);
    ch.position.set(dims.w * 0.28, -0.2, -0.05); node.userData.ridge.add(ch);
    const top = new H.THREE.Object3D(); top.position.set(0, 1.4, 0); ch.add(top); W.LIFE.chimneys.push({ object: top, offset: [0, 0, 0] });
    const h = W.node(node, x, z, { height: dims.wallH + dims.roofH, yaw: W.yawFor(x, z) + yaw * 0.6, solid: 3 });
    H.glowing(h.group); W.mark(x, z, 4.2);
    // the door scene: 2-3 different small pieces at the front corner away from the lane
    const sx = x + Math.sign(off) * (dims.w / 2 + 1.0), sz = z + dims.d / 2 + 1.0;
    const scenes = [['washing', 'tuft'], ['hive', 'daisies', 'rock'], ['tulips', 'fence'], ['daisies', 'wall'], ['washing', 'tulips'], ['hive', 'tuft', 'daisies']];
    W.group(sx, sz, scenes[i], S, 0.75); W.mark(sx, sz, 2.2);
  });
  // the windmill: the chapter's landmark beside the lane (its sails turn; the plane passes them close)
  {
    const z = -74, x = routeX(z) - 8.5;
    const fp = P2.shape.ngon(8, 2.2);
    const wallPaint = (variant) => (P) => {
      const { box } = P;
      P.gradient(P2.shade(MC.mill, 0.04), P2.shade(MC.mill, -0.12), 0.5); P.felt(0.6);
      P.draw((g) => { g.strokeStyle = P2.rgba(P2.shade(MC.mill, -0.35), 0.5); g.lineWidth = 0.05; for (let x2 = box.x0 + 0.3; x2 < box.x1; x2 += 0.3) { g.beginPath(); g.moveTo(x2, 0); g.lineTo(x2, box.y1); g.stroke(); } });
      P.layer((g) => { g.fillStyle = MC.stone; D.rect(g, box.x0 - 0.1, -0.05, box.w + 0.2, 0.7, 0.05); }, MC.stone, { lip: 0.7 });
      if (variant === 0) P.layer((g) => { g.fillStyle = MC.door[1]; g.beginPath(); g.moveTo(-0.38 + box.w / 2, 0); g.lineTo(-0.38 + box.w / 2, 1.3); g.arc(box.w / 2, 1.3, 0.38, Math.PI, 0); g.lineTo(0.38 + box.w / 2, 0); g.closePath(); g.fill(); }, MC.door[1], { lip: 0.8 });
      if (variant === 1 || variant === 0) {
        const cy = variant ? 4.2 : 5.4, cx = box.w / 2;
        P.layer((g) => { g.fillStyle = MC.woodDark; D.rect(g, cx - 0.32, cy - 0.4, 0.64, 0.8, 0.05); }, MC.woodDark, { lip: 0.6 });
        P.layer((g) => { g.fillStyle = MC.window; D.rect(g, cx - 0.22, cy - 0.3, 0.44, 0.6, 0.03); }, MC.window, { lip: 0 });
        P.glow((g) => { g.fillStyle = '#fff'; D.rect(g, cx - 0.22, cy - 0.3, 0.44, 0.6, 0.03); });
      }
      P.innerShade(P2.shade(MC.mill, -0.5), { alpha: 0.22, blurPx: 10 });
    };
    const roofPaint = (P) => { const { box } = P; P.gradient(P2.shade(MC.thatch, 0.1), P2.shade(MC.thatch, -0.15), 0.5); P.marks('hatch', { color: P2.shade(MC.thatch, -0.4), alpha: 0.45, size: 0.06, angle: 1.4 }); P.marks('hatch', { color: P2.shade(MC.thatch, 0.3), alpha: 0.35, size: 0.08, angle: 1.7 }); P.layer((g) => { g.fillStyle = P2.shade(MC.thatch, -0.2); D.rect(g, box.x0 - 0.1, -0.05, box.w + 0.2, 0.35); }, MC.thatch, { lip: 0.6 }); };
    const node = prismFold(fp, { h: 7.2, roof: 'pyramid', roofH: 3.0, center: true, paper: H.paper, seed: 801, print: H.cardOpts(x, z), paints: { wall: [wallPaint(0), wallPaint(2), wallPaint(1), wallPaint(2)], roof: roofPaint } });
    // the sails, on a hub at the front of the cap: a card that spins about its own centre (rotation only)
    const [sp, spaint] = millSails();
    const sails = W.card(sp, spaint, 811, { folds: [] }); sails.position.y = -2.6;   // its hub on the spinner's axis
    const spin = new H.THREE.Group(); spin.add(sails);
    const hub = new H.THREE.Group(); hub.position.set(0, 7.4, 2.35); hub.add(spin); node.add(hub);
    const h = W.node(node, x, z, { height: 10.2, yaw: W.yawFor(x, z) + 0.3, solid: 2.4 });
    H.glowing(h.group); W.mark(x, z, 5.5);
    W.spinners.push({ obj: spin, rate: 0.55, hinge: h });
    W.spots.windmill = [x, z];
    W.landmarks.push({ z, kind: 'windmill', hinge: h, x });
    W.group(x + 4.2, z + 3.2, ['tulips', 'fence', 'sheep'], S, 0.9); W.mark(x + 4.2, z + 3.2, 3);
  }
  // the signpost at the seam: one arrow back to the meadow, one on to the desert
  { const z = -93, x = laneX(z) + 3.2; W.put(MK.signpost(), x, z, { yaw: W.yawFor(x, z) + 0.15 }); W.mark(x, z, 1.5); }
  // scarecrows in the tulip fields (W.fields: the printed patches)
  for (const f of W.fields.filter((f) => f.kind === 'tulip').slice(0, 3)) { W.place(S.scarecrow, f.x + 1, f.z + 0.5, { scale: 1 }); W.mark(f.x + 1, f.z + 0.5, 1.5); }
  // nested meadow hills in the open middle ground: 3-4 curved sails stepped lighter toward the front
  for (const [z, off, w] of [[12, -17, 9], [-12, 19, 10], [-58, 18, 9], [-84, -19, 8.5]]) {
    const x = laneX(z) + off; if (!W.free(x, z, 1)) continue;
    const r = P2.rng(cellSeed(x, z, 5));
    H.stack(x, z, [0, 1, 2, 3].map((k) => ({ pts: P2.roughen(sail(w * (1 - k * 0.12), 4.6 * (1 - k * 0.2), { lean: (k % 2 ? 0.12 : -0.1), r }), r), d: k * 0.6, dx: (k - 1.5) * 0.5,
      paint: (P) => { const c = P2.shade('#93a868', -0.18 + k * 0.1); P.gradient(P2.shade(c, 0.08), P2.shade(c, -0.1), 0.5); P.felt(0.6); P.layer((g) => { g.fillStyle = P2.shade(c, 0.12); g.beginPath(); for (let t = 0; t <= 1.001; t += 0.05) { const xx = P.box.x0 + t * P.box.w; g.lineTo(xx, P.box.h * 0.82 * Math.max(0, 1 - ((xx / (P.box.w / 2)) ** 2)) ** 0.8 + 0.05); } g.lineTo(P.box.x1, P.box.y1 + 1); g.lineTo(P.box.x0, P.box.y1 + 1); g.fill(); }, c, { lip: 0.8 }); P.layer((g) => { for (let q = 0; q < 6; q++) { g.fillStyle = q % 2 ? MC.leafDeep : MC.blossomDeep; D.ell(g, P.box.x0 + P.box.w * (0.15 + q * 0.13), P.box.h * 0.3 + Math.sin(q * 2.1) * 0.25, 0.32, 0.22); } }, MC.leafDeep, { lip: 0.6 }); } })),
      { yaw: W.yawFor(x, z), solid: w * 0.3 });
    W.mark(x, z, w * 0.55);
  }

  // ---- the fill: a slow noise decides orchards (high), groups (middle) and clearings (low) --------------------------
  const ph = [1.3, 4.1, 2.2, 0.7];
  const lush = (x, z) => 0.5 + 0.26 * Math.sin(x * 0.11 + ph[0]) * Math.sin(z * 0.13 + ph[1]) + 0.16 * Math.sin(x * 0.2 + z * 0.14 + ph[2]) + 0.1 * Math.sin(x * 0.05 - z * 0.29 + ph[3]);
  const trees = [], placed = [];
  const KINDS = [['hedgeBack', 3], ['tulips', 2.5], ['rock', 1], ['wall', 1.5], ['tuft', 1.5], ['daisies', 2.5], ['sheep', 1.5], ['hive', 1], ['fence', 1]];
  for (let gz = Z0; gz >= Z1; gz -= 3.2) for (let gx = -36; gx <= 36; gx += 3.2) {
    const r = P2.rng(cellSeed(gx, gz, 23)), x = routeX(gz) + gx + (r() - 0.5) * 2.6, z = gz + (r() - 0.5) * 2.6, l = lush(x, z);
    if (l < 0.28 || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 3.1) || !W.free(x, z, 0.8)) continue;
    placed.push([x, z]);
    if (l > 0.56 && trees.every(([tx, tz]) => Math.hypot(x - tx, z - tz) > 4.6) && W.free(x, z, 3.6)) {
      trees.push([x, z]);
      const k = pickW(r, [['blossom', 4], ['orchard', 3.5], ['poplar', 2.5]]);
      W.place(S[k], x, z, { cross: true, sway: k === 'poplar' ? 0.5 : 0.8, scale: 0.9 + r() * 0.22, r });
    } else {
      const n = 3 + Math.floor(r() * 3), kinds = [];
      for (let guard = 0; kinds.length < n && guard < 40; guard++) { const k = pickW(r, KINDS); if (!kinds.includes(k)) kinds.push(k); }
      W.group(x, z, kinds, S, 1.0);
    }
  }
  // low fillers between the groups, never in the clearings
  for (let gz = Z0; gz >= Z1; gz -= 2.1) for (let gx = -34; gx <= 34; gx += 2.1) {
    const r = P2.rng(cellSeed(gx, gz, 71)), x = routeX(gz) + gx + (r() - 0.5) * 1.6, z = gz + (r() - 0.5) * 1.6, l = lush(x, z);
    if (l < 0.4 || r() < 0.35 || !W.free(x, z, 0.3) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 2.4)) continue;
    placed.push([x, z]);
    W.place(S[pickW(r, [['tuft', 2], ['daisies', 3], ['rock', 0.6]])], x, z, { scale: 0.6 + r() * 0.25, sway: 0.5, r });
  }
  W.LIFE.flowerAt.push(...W.fields.filter((f) => f.kind === 'tulip').map((f) => [f.x, f.z]));
  return { Z0, Z1 };
}

// ---- the printed ground of this chapter -----------------------------------------------------------------------------
/** The field patches either side of the lane (printed; scarecrows and butterflies use them): seeded, deterministic. */
export function meadowFields(W) {
  const r = P2.rng(404), out = [];
  for (let z = 26; z > -96; z -= 9 + r() * 5) for (const side of [-1, 1]) {
    if (r() < 0.25) continue;
    const off = side * (7.5 + r() * 12), x = W.laneX(z) + off, w = 7 + r() * 5, d = 5 + r() * 3.5, a = (r() - 0.5) * 0.7;
    if (out.some((f) => Math.hypot(f.x - x, f.z - z) < (f.w + w) * 0.45)) continue;
    const kind = pickW(r, [['tulip', 4], ['fallow', 2], ['meadow', 2]]);
    out.push({ x, z, w, d, a, kind, rows: [MC.tulipRows[Math.floor(r() * 4)], MC.tulipRows[Math.floor(r() * 4)], MC.tulipRows[Math.floor(r() * 4)]] });
  }
  return out;
}

/** Paint the meadow: washes, the patchwork of torn field patches, the lane (the leading line), grass in drifts. */
export function paintMeadowGround(t, W) {
  const { g, ppu, X, Z, rnd, washes, torn, band, ribbon, drifts } = t;
  washes(MC.wash);
  for (const f of W.fields) {
    const ca = Math.cos(f.a), sa = Math.sin(f.a), at = (u, v) => [f.x + u * ca - v * sa, f.z + u * sa + v * ca];
    const quad = [[-f.w / 2, -f.d / 2], [f.w / 2, -f.d / 2], [f.w / 2, f.d / 2], [-f.w / 2, f.d / 2]].map(([u, v]) => at(u, v));
    if (f.kind === 'tulip') {
      torn(quad, P2.rgba('#a9b878', 0.9));
      // rows of tulip colour (the Dutch-field stripes), each a torn strip of its own
      const n = Math.floor(f.d / 0.9);
      for (let k = 0; k < n; k++) {
        const v0 = -f.d / 2 + 0.35 + k * 0.9, col = f.rows[k % 3];
        torn([at(-f.w / 2 + 0.4, v0), at(f.w / 2 - 0.4, v0), at(f.w / 2 - 0.4, v0 + 0.5), at(-f.w / 2 + 0.4, v0 + 0.5)], P2.rgba(col, 0.85), 'rgba(255,246,228,0.35)');
      }
    } else if (f.kind === 'fallow') {
      torn(quad, P2.rgba(MC.fallow, 0.85));
      g.save(); g.translate(X(f.x), Z(f.z)); g.rotate(f.a); g.strokeStyle = P2.rgba(P2.shade(MC.fallow, -0.3), 0.45); g.lineWidth = 0.2 * ppu;
      for (let v = -f.d / 2 + 0.5; v < f.d / 2 - 0.3; v += 0.7) { g.beginPath(); g.moveTo((-f.w / 2 + 0.5) * ppu, v * ppu); g.lineTo((f.w / 2 - 0.5) * ppu, (v + 0.15) * ppu); g.stroke(); }
      g.restore();
    } else {
      torn(quad, P2.rgba(MC.meadowPatch, 0.8));
      for (let k = 0; k < f.w * f.d * 2.2; k++) { const u = (rnd() - 0.5) * (f.w - 0.8), v = (rnd() - 0.5) * (f.d - 0.8), [x, z] = at(u, v); g.fillStyle = rnd() < 0.5 ? P2.rgba(MC.petal, 0.8) : P2.rgba(MC.gold, 0.7); g.beginPath(); g.arc(X(x), Z(z), 0.09 * ppu, 0, 7); g.fill(); }
    }
  }
  // the lane: a torn strip of pale paper winding under the plane's route, a darker fringe, ruts and grit
  const z0 = -104, z1 = W.H.bounds.z1;
  torn(band(W.laneX, (z) => 1.5 + Math.sin(z * 0.45) * 0.12, z0, z1), MC.lane);
  for (const sd of [-1, 1]) ribbon((z) => W.laneX(z) + sd * (1.7 + Math.sin(z * 0.45) * 0.12), 0.34, P2.rgba(MC.laneEdge, 0.32), z0, z1, 0.15);
  for (const sd of [-1, 1]) ribbon((z) => W.laneX(z) + sd * 0.55, 0.22, P2.rgba(P2.shade(MC.lane, -0.12), 0.6), z0, z1, 0.1);
  for (let k = 0, n = Math.round(18 * (z1 - z0)); k < n; k++) {
    const z = z0 + rnd() * (z1 - z0), x = W.laneX(z) + (rnd() - 0.5) * 2.4, rr = (0.05 + rnd() * 0.06) * ppu;
    g.fillStyle = rnd() < 0.6 ? P2.rgba(P2.shade(MC.lane, -0.3), 0.5) : P2.rgba('#fff6e2', 0.7); g.beginPath(); g.ellipse(X(x), Z(z), rr * 1.3, rr, rnd() * 3, 0, 7); g.fill();
  }
  drifts((x, y) => {
    if (rnd() < 0.7) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#76884c' : '#93a15e', 0.7); g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 3, y - 5 - rnd() * 5); g.stroke(); }
    else { const c = rnd(); flower(g, x, y, 1.6, c < 0.5 ? MC.petal : c < 0.8 ? MC.blossom : MC.gold, c < 0.5 ? MC.gold : null); }
  });
}
