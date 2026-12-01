// airmail / states/delhi.js: Delhi, the traveller's HOME (the most-visited state). A warm, crowded city in paper on a
// late afternoon: a broad ceremonial avenue (the leading line) lined with neem trees and trimmed lawns, traffic of
// green-and-yellow autos and red DTC buses, an elevated metro crossing on pillars, pastel old-Delhi blocks with
// jharokha balconies and black water tanks on the roofs, chai stalls, fruit carts, kite-flying kids, a Lodhi-garden
// tomb, the Qutub Minar on the far side, and INDIA GATE across the avenue: the plane dips and flies through it.
//
// PALETTE  ground #e2d5b8 (dusty buff paper), lawns #c3c38c; lead red sandstone #b9603f / #cf7a52; accents auto
//          green #3e7a4c + canopy yellow #e6c43a, gulmohar #e0562e, DTC red #c4483a; pastel blocks #e9b8a6 #e9d08e
//          #9fc0c4; cream #f4e6c8; ink #3a2216. Shadow leak #9a5530 (warm smog-gold); haze #dcbf90.
// LIGHT    a warm, low-ish late-afternoon key #ffd29a 3.2, a soft peach fill; the golden haze of the city.
// TYPES    trees: crosses; vehicles, stalls, carts, people, critters: cards; blocks and the tomb: prism folds (flat lid,
//          octagon with dome slices on its lid); metro: platforms (deck on pillars) with a train card on the deck;
//          India Gate: two parallel big cards (an arch whose opening runs to the base); Qutub Minar: a tall cross.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { prismFold, platform } from 'papercraft/lib/paperkit-3d.js';
import { D, crownOutline, mound, flower, speckle, pickW, cellSeed } from '../kit.js';
import { broken, mel } from '../audio.js';

const C = {
  ground: '#e2d5b8', lawn: '#c3c38c', lawnDeep: '#aab27a', road: '#cdbfa6', roadDark: '#b5a78e', kerbA: '#b9603f', kerbB: '#efe3c6',
  sand: '#b9603f', sandLight: '#cf7a52', sandDeep: '#93452f', marble: '#efe6d4', cream: '#f4e6c8', ink: '#3a2216',
  neem: '#6f8442', neemDeep: '#4f6332', neemLight: '#9aa75c', gulmohar: '#e0562e', gulDeep: '#b8401f', leaf: '#7d8c46',
  autoG: '#3e7a4c', autoY: '#e6c43a', bus: '#c4483a', busDeep: '#9a3326', glass: '#9fbcc4', tyre: '#3a2e28',
  pastel: ['#e9b8a6', '#e9d08e', '#9fc0c4', '#d9a3b8', '#e5c39b'], teal: '#3f8a86', tank: '#3b3530', tarp: '#4f7fa8',
  steel: '#b8b4ac', metro: '#d9d4c8', metroStripe: '#c4483a', pigeon: '#8a8c96', marigold: '#e8922a', skin: '#c98a5e',
  shirt: ['#d9563a', '#3f6fa8', '#e6c43a', '#7a5aa0'], kite: ['#e0562e', '#e6c43a', '#3f8a86', '#d9a3b8', '#7a5aa0'],
};

// ---- prints --------------------------------------------------------------------------------------------------------
const paintNeem = (P) => {
  const { box, r } = P, top = box.y1, trunkTop = box.h * 0.32;
  P.gradient(P2.shade(C.neem, 0.12), P2.shade(C.neem, -0.14), 0.6); P.felt(0.9);
  const T = box.w * 0.12, sy = trunkTop + box.h * 0.08;
  P.layer((g) => {
    P2.fillLimb(g, 0, -0.2, 0, sy * 0.6, (r() - 0.5) * T * 0.3, sy, T, T * 0.55);
    for (let i = 0; i < 6; i++) { const a = (i / 5 - 0.5) * 2.2, ex = Math.sin(a) * box.w * 0.4, ey = sy + Math.cos(a) * (top - sy) * 0.62; P2.fillLimb(g, 0, sy, ex * 0.3, sy + (ey - sy) * 0.7, ex, ey, T * 0.34, T * 0.09); }
  }, '#5e3f28', { lip: 0.8 });
  // neem: many small pinnate leaflets in sprays (two greens), the creamy-yellow fruit clusters as the accent
  const ry = (top - trunkTop) / 2, cy = trunkTop + ry, sprays = [];
  for (let guard = 0; sprays.length < 16 && guard < 500; guard++) {
    const a = r() * Math.PI * 2, rr = Math.sqrt(r()) * 0.84, x = Math.cos(a) * box.w * 0.44 * rr, y = cy + Math.sin(a) * ry * rr;
    if (sprays.some(([qx, qy]) => Math.hypot(qx - x, qy - y) < box.w * 0.16)) continue; sprays.push([x, y, a]);
  }
  const L = box.w * 0.09;
  P.layer((g) => sprays.forEach(([x, y, a], i) => {
    g.fillStyle = i % 3 === 2 ? C.neemLight : P2.shade(C.neemDeep, 0.08);
    for (let k = -2; k <= 2; k++) P2.fillLeaf(g, x + Math.cos(a) * k * L * 0.45, y + Math.sin(a) * k * L * 0.45, L, a + (k % 2 ? 0.9 : -0.9), 0.36);
  }), C.neemDeep, { lip: 0.7, depth: 0.8 });
  P.layer((g) => sprays.forEach(([x, y], i) => { if (i % 2) return; g.fillStyle = i % 4 ? '#e9d27a' : '#f2e6b0'; for (let k = 0; k < 4; k++) D.ell(g, x + (k - 1.5) * L * 0.25, y - L * 0.5 - (k % 2) * L * 0.2, L * 0.13, L * 0.15); }), '#e9d27a', { lip: 0.6, depth: 0.6 });
  P.innerShade(P2.shade(C.neemDeep, -0.5), { alpha: 0.32, blurPx: 10 });
};
const paintGulmohar = (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(C.leaf, 0.12), P2.shade(C.leaf, -0.12), 0.6); P.felt(0.8);
  const T = box.w * 0.08, sy = box.h * 0.36;
  P.layer((g) => { P2.fillLimb(g, 0, -0.2, 0.1, sy * 0.6, 0, sy, T, T * 0.6); for (let i = 0; i < 7; i++) { const a = (i / 6 - 0.5) * 2.8, ex = Math.sin(a) * box.w * 0.44, ey = sy + Math.cos(a) * box.h * 0.32; P2.fillLimb(g, 0, sy, ex * 0.4, sy + (ey - sy) * 0.4, ex, ey, T * 0.4, T * 0.1); } }, '#5e3f28', { lip: 0.8 });
  // a flat umbrella crown: fern-green with big clusters of red-orange blooms (the accent) and a few cream stamens
  const blooms = [];
  for (let guard = 0; blooms.length < 20 && guard < 600; guard++) {
    const x = (r() - 0.5) * box.w * 0.9, y = box.h * (0.5 + r() * 0.44), u = x / (box.w * 0.48), lim = box.h * (0.5 + 0.48 * Math.sqrt(Math.max(0, 1 - u * u)));
    if (y > lim || blooms.some(([qx, qy]) => Math.hypot(qx - x, qy - y) < box.w * 0.1)) continue; blooms.push([x, y]);
  }
  const R = box.w * 0.035;
  P.layer((g) => blooms.forEach(([x, y], i) => { flower(g, x, y, R * (0.9 + (i % 3) * 0.15), i % 3 ? C.gulmohar : C.gulDeep, null); }), C.gulmohar, { lip: 0.7, depth: 0.8 });
  P.draw((g) => { g.fillStyle = P2.rgba('#f6e3a0', 0.9); blooms.forEach(([x, y]) => { g.beginPath(); g.arc(x, y, R * 0.4, 0, 7); g.fill(); }); });
  P.innerShade(P2.shade(C.leaf, -0.55), { alpha: 0.3, blurPx: 9 });
};
// an umbrella crown outline: a wide flat dome on a slim trunk
function umbrellaOutline(r, w, h) {
  const p = [[0.22, 0]], n = 36, y0 = h * 0.46;
  for (let i = 0; i <= n; i++) { const t = i / n, x = w / 2 - t * w, u = x / (w / 2), k = 1 + 0.06 * Math.abs(Math.sin(t * Math.PI * 7)); p.push([x * k, y0 + (h - y0) * Math.sqrt(Math.max(0, 1 - u * u)) * k]); }
  p.splice(1, 0, [w / 2, y0]); p.push([-w / 2, y0], [-0.22, 0]);
  return P2.roughen(p.map(([x, y], i) => (i === 1 ? [w * 0.48, y0 - 0.2] : i === p.length - 2 ? [-w * 0.48, y0 - 0.2] : [x, y])), r);
}
const paintSandstone = (col, { band = true, arch = 0, jali = false } = {}) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.12), 0.5); P.felt(0.7);
  P.marks('brick', { color: P2.shade(col, -0.35), alpha: 0.35, size: 0.12, units: true });
  if (band) P.layer((g) => { g.fillStyle = C.marble; D.rect(g, box.x0 - 0.1, box.y1 - box.h * 0.12, box.w + 0.2, box.h * 0.05); D.rect(g, box.x0 - 0.1, box.y0 + box.h * 0.12, box.w + 0.2, box.h * 0.04); }, C.marble, { lip: 0.7 });
  for (let k = 0; k < arch; k++) {
    const cx = box.x0 + box.w * (k + 0.5) / arch, w = box.w / arch * 0.5, h = box.h * 0.5;
    P.layer((g) => { g.fillStyle = P2.shade(col, -0.32); g.beginPath(); g.moveTo(cx - w / 2, box.y0 + box.h * 0.18); g.lineTo(cx - w / 2, box.y0 + box.h * 0.18 + h - w / 2); g.arc(cx, box.y0 + box.h * 0.18 + h - w / 2, w / 2, Math.PI, 0); g.lineTo(cx + w / 2, box.y0 + box.h * 0.18); g.closePath(); g.fill(); }, col, { lip: 0.6 });
    if (jali) P.draw((g) => { g.strokeStyle = P2.rgba(C.marble, 0.6); g.lineWidth = 0.05; for (let q = -2; q <= 2; q++) { g.beginPath(); g.moveTo(cx + q * w * 0.2, box.y0 + box.h * 0.2); g.lineTo(cx + q * w * 0.2, box.y0 + box.h * 0.6); g.stroke(); } });
  }
  P.innerShade(P2.shade(col, -0.55), { alpha: 0.25, blurPx: 9 });
};
// an old-Delhi block: pastel plaster, a sandstone plinth, a jharokha balcony with lit windows, shutters, a shop shutter
const paintBlock = (wall, { shop = true, balcony = true } = {}) => (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(wall, 0.07), P2.shade(wall, -0.12), 0.5); P.felt(0.7);
  P.marks('dab', { color: P2.shade(wall, -0.22), alpha: 0.3, size: 0.07, density: 0.3 });
  P.layer((g) => { g.fillStyle = C.sand; D.rect(g, box.x0 - 0.1, -0.05, box.w + 0.2, 0.45, 0.04); }, C.sand, { lip: 0.7 });
  const cols = Math.max(1, Math.round(box.w / 1.5));
  for (let k = 0; k < cols; k++) {
    const cx = box.x0 + box.w * (k + 0.5) / cols;
    for (let fl = 0; fl < Math.floor((box.h - 1.2) / 1.6); fl++) {
      const cy = 1.9 + fl * 1.6;
      P.layer((g) => { g.fillStyle = C.teal; D.rect(g, cx - 0.4, cy - 0.45, 0.8, 0.9, 0.3); }, C.teal, { lip: 0.6 });
      P.layer((g) => { g.fillStyle = '#f3c36a'; D.rect(g, cx - 0.24, cy - 0.32, 0.48, 0.64, 0.22); }, '#f3c36a', { lip: 0, shadow: 0.5 });
      P.glow((g) => { g.fillStyle = '#fff'; D.rect(g, cx - 0.24, cy - 0.32, 0.48, 0.64, 0.22); });
    }
  }
  if (balcony) {
    const bx = box.x0 + box.w * (0.3 + r() * 0.4), by = box.h * 0.62;
    P.layer((g) => { g.fillStyle = C.sandLight; D.rect(g, bx - 0.75, by - 0.6, 1.5, 1.25, 0.1); g.beginPath(); g.moveTo(bx - 0.85, by + 0.65); g.lineTo(bx, by + 1.05); g.lineTo(bx + 0.85, by + 0.65); g.fill(); }, C.sandLight, { lip: 0.8, shadow: 1.3 });
    P.draw((g) => { g.fillStyle = P2.rgba(C.sandDeep, 0.8); for (let q = 0; q < 4; q++) D.rect(g, bx - 0.6 + q * 0.38, by - 0.45, 0.18, 0.5, 0.06); });
  }
  if (shop) {
    const sx = box.x0 + box.w * 0.25;
    P.layer((g) => { g.fillStyle = C.steel; D.rect(g, sx - 0.7, 0.4, 1.4, 1.3, 0.04); }, C.steel, { lip: 0.6 });
    P.draw((g) => { g.strokeStyle = P2.rgba('#6a645a', 0.6); g.lineWidth = 0.05; for (let y = 0.55; y < 1.7; y += 0.16) { g.beginPath(); g.moveTo(sx - 0.68, y); g.lineTo(sx + 0.68, y); g.stroke(); } });
    P.layer((g) => { g.fillStyle = C.pastel[Math.floor(r() * 5)]; D.rect(g, sx - 0.85, 1.75, 1.7, 0.38, 0.05); }, C.cream, { lip: 0.7 });
  }
  P.layer((g) => { g.fillStyle = P2.shade(wall, 0.12); D.rect(g, box.x0 - 0.1, box.y1 - 0.35, box.w + 0.2, 0.35, 0.03); }, wall, { lip: 0.8 });   // the parapet
  P.innerShade(P2.shade(wall, -0.55), { alpha: 0.22, blurPx: 10 });
};
const paintRoof = (wall) => (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(wall, 0.12), P2.shade(wall, -0.06), 0.5); P.felt(0.6);
  // the black water tank on every Delhi roof, a satellite dish, washing on a line
  const tx = box.x0 + box.w * (0.25 + r() * 0.5), ty = box.y0 + box.h * (0.3 + r() * 0.4);
  P.layer((g) => { g.fillStyle = C.tank; g.beginPath(); g.arc(tx, ty, Math.min(box.w, box.h) * 0.16, 0, 7); g.fill(); }, C.tank, { lip: 0.6, shadow: 1.6 });
  P.draw((g) => { g.strokeStyle = P2.rgba('#8a8478', 0.7); g.lineWidth = 0.05; g.beginPath(); g.arc(tx, ty, Math.min(box.w, box.h) * 0.1, 0, 7); g.stroke(); });
  P.layer((g) => { const y = box.y0 + box.h * 0.8; for (let k = 0; k < 4; k++) { g.fillStyle = C.shirt[k]; D.rect(g, box.x0 + box.w * (0.15 + k * 0.17), y - 0.3, box.w * 0.12, 0.42, 0.04); } }, C.cream, { lip: 0.6, shadow: 1 });
  P.innerShade(P2.shade(wall, -0.5), { alpha: 0.2, blurPx: 8 });
};
const paintPlain = (c, { marks = 'dab' } = {}) => (P) => { P.gradient(P2.shade(c, 0.1), P2.shade(c, -0.12), 0.5); P.felt(0.6); if (marks) P.marks(marks, { color: P2.shade(c, -0.3), alpha: 0.3, size: 0.06, density: 0.3 }); P.innerShade(P2.shade(c, -0.55), { alpha: 0.25, blurPx: 8 }); };

// ---- the kinds (each maker(r) -> [pts, paint]) ----------------------------------------------------------------------
const K = {
  neem: (r) => { const h = 6.2 + r() * 1.4, w = h * (0.78 + r() * 0.1); return [P2.roughen(crownOutline(r, { w, h, trunk: 0.32, tw: w * 0.13, lobes: 9, depth: 0.12 }), r), paintNeem]; },
  gulmohar: (r) => { const w = 6.4 + r() * 1.2, h = w * 0.82; return [umbrellaOutline(r, w, h), paintGulmohar]; },
  auto: (r) => { const body = r() < 0.7 ? C.autoG : '#2f6a8a'; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.tyre); D.ell(g, -0.62, 0.22, 0.24, 0.24); D.ell(g, 0.72, 0.22, 0.24, 0.24);
    g.fillStyle = ink(body); D.poly(g, [[-0.95, 0.25], [1.05, 0.25], [1.05, 0.95], [0.75, 1.25], [-0.95, 1.25]]);
    g.fillStyle = ink(C.autoY); D.poly(g, [[-1.05, 1.2], [0.85, 1.2], [1.1, 1.5], [0.95, 1.95], [-1.0, 1.95]]);
    g.fillStyle = ink(C.ink, 'print'); D.rect(g, 0.35, 1.0, 0.55, 0.2, 0.05);
    g.fillStyle = ink(C.cream, 'print'); D.rect(g, -0.8, 0.55, 1.0, 0.1); D.ell(g, 0.95, 0.75, 0.08, 0.08);
    g.fillStyle = ink(C.autoY, 'print'); D.rect(g, -0.95, 0.3, 2.0, 0.12);
  }, { w: 2.4, h: 2.1, name: 'auto' }); },
  bus: (r) => { const body = r() < 0.6 ? C.bus : '#4f8a4c'; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.tyre); D.ell(g, -1.4, 0.26, 0.28, 0.28); D.ell(g, 1.3, 0.26, 0.28, 0.28);
    g.fillStyle = ink(body); D.rect(g, -2.2, 0.25, 4.4, 1.85, 0.25);
    g.fillStyle = ink(C.glass); for (let k = 0; k < 5; k++) D.rect(g, -1.95 + k * 0.78, 1.15, 0.64, 0.6, 0.08);
    g.fillStyle = ink(C.cream, 'print'); D.rect(g, -2.2, 0.75, 4.4, 0.16);
    g.fillStyle = ink(P2.shade(body, -0.25), 'print'); D.rect(g, 1.45, 0.4, 0.5, 0.65, 0.05);
    g.fillStyle = ink(C.autoY, 'print'); D.ell(g, 2.05, 0.6, 0.09, 0.09);
  }, { w: 4.8, h: 2.3, name: 'bus' }); },
  chai: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#6e4a2e'); D.rect(g, -1.15, 0, 0.12, 2.0); D.rect(g, 1.03, 0, 0.12, 2.0);
    g.fillStyle = ink(C.tarp); D.poly(g, [[-1.4, 1.9], [1.4, 1.9], [1.2, 2.45], [-1.2, 2.45]]);
    g.fillStyle = ink('#8a5a34'); D.rect(g, -1.1, 0, 2.2, 0.95, 0.05);
    g.fillStyle = ink(C.marigold, 'print'); D.rect(g, -1.1, 0.75, 2.2, 0.12);
    g.fillStyle = ink(C.steel); D.ell(g, -0.35, 1.2, 0.3, 0.26); D.rect(g, -0.08, 1.25, 0.3, 0.06);
    g.fillStyle = ink('#f3e2c0'); for (let k = 0; k < 4; k++) D.rect(g, 0.25 + k * 0.18, 0.95, 0.12, 0.22, 0.03);
    g.fillStyle = ink(C.cream, 'print'); for (let k = 0; k < 5; k++) D.rect(g, -1.2 + k * 0.55, 2.0, 0.25, 0.4);
  }, { w: 3.0, h: 2.6, name: 'chai stall' }),
  cart: (r) => { const fruit = r() < 0.5 ? ['#e8922a', '#e6c43a', '#c4483a'] : ['#6fa04a', '#e6c43a', '#d9563a']; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.tyre); D.ell(g, -0.75, 0.3, 0.3, 0.3); D.ell(g, 0.75, 0.3, 0.3, 0.3);
    g.fillStyle = ink('#9a6a3e'); D.rect(g, -1.1, 0.45, 2.2, 0.35, 0.05); D.rect(g, 1.05, 0.55, 0.6, 0.08);
    for (let row = 0; row < 3; row++) for (let k = 0; k < 6 - row * 2; k++) { g.fillStyle = ink(fruit[(k + row) % 3]); D.ell(g, -0.75 + row * 0.25 + k * 0.3, 0.95 + row * 0.24, 0.17, 0.16); }
    g.fillStyle = ink('#6e4a2e'); D.rect(g, -0.04, 0.8, 0.08, 1.4);
    g.fillStyle = ink(C.kite[Math.floor(r() * 5)]); D.poly(g, [[-0.9, 2.15], [0, 2.55], [0.9, 2.15]]);
  }, { w: 3.4, h: 2.7, name: 'fruit cart' }); },
  kid: (r) => { const shirt = C.shirt[Math.floor(r() * 4)], kite = C.kite[Math.floor(r() * 5)]; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#3a3a5a'); D.rect(g, -0.2, 0, 0.17, 0.62, 0.05); D.rect(g, 0.03, 0, 0.17, 0.62, 0.05);
    g.fillStyle = ink(shirt); D.rect(g, -0.28, 0.55, 0.56, 0.7, 0.12);
    g.fillStyle = ink(C.skin); D.ell(g, 0, 1.45, 0.22, 0.24); D.poly(g, [[0.2, 1.1], [0.3, 1.05], [0.62, 1.62], [0.52, 1.68]]);
    g.fillStyle = ink('#2a1a10', 'print'); D.ell(g, 0, 1.6, 0.22, 0.1);
    g.fillStyle = ink('#f4e6c8'); D.poly(g, [[0.55, 1.6], [1.3, 2.4], [1.36, 2.36], [0.6, 1.55]]);   // the string, a fat paper strip
    g.fillStyle = ink(kite); D.poly(g, [[1.35, 1.9], [1.85, 2.4], [1.35, 2.9], [0.85, 2.4]]);
    g.fillStyle = ink(C.cream, 'print'); D.rect(g, 1.32, 1.95, 0.06, 0.9); D.rect(g, 0.9, 2.37, 0.9, 0.06);
  }, { w: 4.0, h: 3.0, name: 'kite kid' }); },
  lamp: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#3e3a34'); D.rect(g, -0.08, 0, 0.16, 3.0); D.rect(g, -0.22, 0, 0.44, 0.22, 0.05);
    g.fillStyle = ink('#3e3a34'); D.rect(g, -0.6, 2.85, 1.2, 0.1);
    g.fillStyle = ink('#f3d07a'); D.ell(g, -0.55, 2.75, 0.15, 0.2); D.ell(g, 0.55, 2.75, 0.15, 0.2);
  }, { w: 1.5, h: 3.1, name: 'lamp' }),
  hedge: (r) => { const w = 3.2 + r() * 1.2; return [P2.roughen(P2.shape.roundedRect(w, 0.95, 0.4), r, { amp: 0.03 }), (P) => { const { box } = P; P.gradient(P2.shade(C.neemDeep, 0.2), P2.shade(C.neemDeep, -0.05), 0.4); P.felt(0.8); P.layer((g) => { g.fillStyle = P2.shade(C.neem, 0.12); D.rect(g, box.x0 + 0.1, box.y1 - 0.32, box.w - 0.2, 0.22, 0.1); }, C.neem, { lip: 0.7 }); P.layer((g) => { for (let k = 0; k < 6; k++) flower(g, box.x0 + box.w * (0.1 + k * 0.16), 0.35, 0.1, k % 2 ? C.marigold : '#e35f8a', null); }, C.marigold, { lip: 0.6 }); P.innerShade('#2a3a1a', { alpha: 0.3, blurPx: 6 }); }]; },
  bed: (r) => [P2.roughen(mound(r, 2.6, 0.9, 7, 0.25), r), (P) => { P.gradient(P2.shade(C.lawnDeep, 0.1), P2.shade(C.lawnDeep, -0.15), 0.5); P.layer((g) => { for (let k = 0; k < 9; k++) flower(g, P.box.x0 + P.box.w * (0.08 + r() * 0.84), 0.25 + r() * 0.5, 0.12, [C.marigold, '#e35f8a', '#f4e6c8'][k % 3], '#c4483a'); }, C.marigold, { lip: 0.6 }); }],
  pigeons: () => P2.drawnPiece((g, ink) => {
    const rr = P2.rng(4);
    g.fillStyle = ink(P2.shade(C.ground, -0.12)); D.rect(g, -1.3, 0, 2.6, 0.12, 0.05);
    for (let k = 0; k < 4; k++) { const x = -1 + k * 0.6 + rr() * 0.15; g.fillStyle = ink(k % 2 ? C.pigeon : P2.shade(C.pigeon, -0.15)); D.ell(g, x, 0.32, 0.26, 0.2); D.ell(g, x + 0.2, 0.5, 0.11, 0.11); g.fillStyle = ink('#6a7a8a', 'print'); D.ell(g, x + 0.2, 0.42, 0.06, 0.05); g.fillStyle = ink('#c4483a'); D.rect(g, x - 0.02, 0, 0.05, 0.16); }
  }, { w: 2.6, h: 0.7, name: 'pigeons' }),
  dog: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#b88a5a'); for (const x of [-0.42, -0.25, 0.28, 0.45]) D.rect(g, x - 0.07, 0, 0.14, 0.5, 0.05);
    D.ell(g, 0, 0.62, 0.62, 0.22); D.ell(g, 0.62, 0.85, 0.2, 0.18); D.poly(g, [[0.55, 0.95], [0.62, 1.15], [0.72, 0.98]]); D.poly(g, [[-0.6, 0.65], [-0.9, 0.95], [-0.82, 0.98], [-0.55, 0.72]]);
    g.fillStyle = ink(C.ink, 'print'); D.ell(g, 0.68, 0.88, 0.035, 0.035); D.ell(g, 0.8, 0.8, 0.04, 0.03);
    g.fillStyle = ink(C.cream, 'print'); D.ell(g, 0.15, 0.52, 0.22, 0.1);
  }, { w: 2.0, h: 1.3, name: 'dog' }),
  bollard: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink(C.sandDeep); D.rect(g, -1.1, 0, 2.2, 0.14, 0.04); for (let k = 0; k < 3; k++) { g.fillStyle = ink(C.sand); D.rect(g, -1 + k * 0.8, 0, 0.32, 0.8, 0.12); g.fillStyle = ink(C.marble, 'print'); D.rect(g, -1 + k * 0.8, 0.5, 0.32, 0.12); } }, { w: 2.4, h: 0.9, name: 'bollards' }),
  tuft: (r) => [P2.shape.mound(r, { w: 1.8, h: 0.9, lobes: 7, depth: 0.42 }), (P) => { P.gradient(P2.shade(C.lawnDeep, 0.1), P2.shade(C.lawnDeep, -0.2), 0.5); P.marks('tick', { color: P2.shade(C.lawnDeep, -0.4), alpha: 0.4, size: 0.06, angle: 1.4 }); }],
  vendor: (r) => { const shirt = C.shirt[Math.floor(r() * 4)]; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#f1e7d0'); D.rect(g, -0.24, 0, 0.48, 0.95, 0.08);
    g.fillStyle = ink(shirt); D.rect(g, -0.32, 0.85, 0.64, 0.75, 0.14);
    g.fillStyle = ink(C.skin); D.ell(g, 0, 1.82, 0.22, 0.24);
    g.fillStyle = ink('#f4e6c8'); D.ell(g, 0, 2.02, 0.3, 0.1);
    g.fillStyle = ink('#a07040'); D.ell(g, 0, 2.16, 0.52, 0.14);
    g.fillStyle = ink(C.marigold); for (let k = 0; k < 5; k++) D.ell(g, -0.36 + k * 0.18, 2.3, 0.1, 0.09);
  }, { w: 1.3, h: 2.5, name: 'vendor' }); },
};

// ---- the leading line, the lawns and the city's ground ---------------------------------------------------------------
function paintGround(t, W, span) {
  const { g, ppu, X, Z, rnd, torn, band, ribbon, drifts } = t, z0 = span.zFar - 2, z1 = span.zNear + 3;
  // the lawns either side of the avenue, torn strips of trimmed green with darker mowing stripes and flower dots
  for (const sd of [-1, 1]) {
    torn(band((z) => W.laneX(z) + sd * 6.4, () => 3.4, z0, z1), P2.rgba(C.lawn, 0.92));
    for (let z = z0; z < z1; z += 1.4) { g.fillStyle = P2.rgba(C.lawnDeep, 0.35); const x = W.laneX(z) + sd * 6.4; g.fillRect(X(x - 3), Z(z), 6 * ppu, 0.55 * ppu); }
  }
  // the avenue: a broad band of road paper, kerbs striped red sandstone and cream, cream lane dashes, wear and grit
  torn(band(W.laneX, () => 3.0, z0, z1), C.road, 'rgba(255,248,232,0.6)');
  for (const sd of [-1, 1]) {
    for (let z = z0; z < z1; z += 0.7) { const x = W.laneX(z) + sd * 2.85; g.fillStyle = Math.floor((z - z0) / 0.7) % 2 ? C.kerbA : C.kerbB; g.fillRect(X(x - 0.16), Z(z), 0.32 * ppu, 0.7 * ppu); }
  }
  for (const off of [-1, 1]) for (let z = z0; z < z1; z += 2.2) { const x = W.laneX(z) + off; g.fillStyle = P2.rgba('#f6edd6', 0.85); g.fillRect(X(x - 0.1), Z(z), 0.2 * ppu, 1.1 * ppu); }
  ribbon(W.laneX, 0.9, P2.rgba(C.roadDark, 0.35), z0, z1, 0.2);
  for (let k = 0, n = Math.round(14 * (z1 - z0)); k < n; k++) { const z = z0 + rnd() * (z1 - z0), x = W.laneX(z) + (rnd() - 0.5) * 5.4, rr = (0.05 + rnd() * 0.05) * ppu; g.fillStyle = rnd() < 0.6 ? P2.rgba(C.roadDark, 0.6) : P2.rgba('#f4ead4', 0.7); g.beginPath(); g.arc(X(x), Z(z), rr, 0, 7); g.fill(); }
  // the plaza round India Gate: a pale sandstone square with a cross-hatched pavement
  const IZ = IG_Z, IX = W.routeX(IZ);
  torn([[IX - 11, IZ - 6], [IX + 11, IZ - 6], [IX + 11, IZ + 5], [IX - 11, IZ + 5]], P2.rgba('#e9d9b4', 0.95));
  g.strokeStyle = P2.rgba('#c9b38a', 0.6); g.lineWidth = 0.06 * ppu;
  for (let x = IX - 10.5; x < IX + 10.5; x += 1.2) { g.beginPath(); g.moveTo(X(x), Z(IZ - 5.6)); g.lineTo(X(x), Z(IZ + 4.6)); g.stroke(); }
  for (let z = IZ - 5.6; z < IZ + 4.6; z += 1.2) { g.beginPath(); g.moveTo(X(IX - 10.5), Z(z)); g.lineTo(X(IX + 10.5), Z(z)); g.stroke(); }
  // the old city's lanes: a few torn pale streets off the avenue, and dust, litter-paper, marigold petals in drifts
  for (let k = 0; k < 7; k++) {
    const z = z0 + 6 + k * 13 + rnd() * 4, sd = k % 2 ? 1 : -1, x0 = W.laneX(z) + sd * 9, x1 = x0 + sd * (16 + rnd() * 10);
    torn([[x0, z - 0.9], [x1, z - 0.9 + (rnd() - 0.5) * 3], [x1, z + 0.9 + (rnd() - 0.5) * 3], [x0, z + 0.9]], P2.rgba('#ead9b6', 0.9));
  }
  drifts((px, py) => {
    const c = rnd();
    if (c < 0.6) { g.fillStyle = P2.rgba(P2.shade(C.ground, -0.18), 0.6); g.beginPath(); g.ellipse(px, py, 2, 1.3, rnd() * 3, 0, 7); g.fill(); }
    else if (c < 0.85) { g.fillStyle = P2.rgba(C.marigold, 0.8); g.beginPath(); g.arc(px, py, 1.6, 0, 7); g.fill(); }
    else { g.fillStyle = P2.rgba('#f4ead4', 0.85); g.fillRect(px, py, 3, 2); }
  }, { n: 30000 });
}
const IG_Z = -268;

// ---- the landmark: India Gate, an arch across the avenue -------------------------------------------------------------
function indiaGate() {
  const OW = 6.8, IW = 3.7, IH = 10.6, spring = IH - IW, H0 = 13.2, out = [[-OW, 0]];
  // the attic and cornice steps of the top, the shoulders cut square
  out.push([-OW, H0 - 1.6], [-OW + 0.5, H0 - 1.6], [-OW + 0.5, H0 - 0.6], [-OW + 1.7, H0 - 0.6], [-OW + 1.7, H0], [OW - 1.7, H0], [OW - 1.7, H0 - 0.6], [OW - 0.5, H0 - 0.6], [OW - 0.5, H0 - 1.6], [OW, H0 - 1.6], [OW, 0], [IW, 0], [IW, spring]);
  for (let i = 1; i < 24; i++) { const a = (i / 24) * Math.PI; out.push([Math.cos(a) * IW, spring + Math.sin(a) * IW]); }
  out.push([-IW, spring], [-IW, 0]);
  const paint = (col) => (P) => {
    const { box } = P;
    P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.1), 0.5); P.felt(0.7);
    P.marks('brick', { color: P2.shade(col, -0.35), alpha: 0.35, size: 0.5, units: true });
    // cornices: pale bands; the arch's moulded rim; the attic's carved panel with INDIA lettering blocks; small lamp urns
    P.layer((g) => { g.fillStyle = C.marble; D.rect(g, box.x0 - 0.1, H0 - 1.75, box.w + 0.2, 0.32); D.rect(g, box.x0 - 0.1, spring + IW + 0.3, box.w + 0.2, 0.28); D.rect(g, box.x0 - 0.1, 1.2, box.w + 0.2, 0.28); }, C.marble, { lip: 0.8 });
    P.layer((g) => { g.fillStyle = P2.shade(col, 0.14); g.beginPath(); g.arc(0, spring, IW + 0.55, Math.PI, 0); g.arc(0, spring, IW, 0, Math.PI, true); g.closePath(); g.fill(); }, col, { lip: 0.8 });
    P.layer((g) => { g.fillStyle = P2.shade(col, -0.2); D.rect(g, -3.6, H0 - 1.25, 7.2, 1.0, 0.08); }, col, { lip: 0.6 });
    P.draw((g) => { g.fillStyle = P2.rgba(C.marble, 0.85); for (let k = 0; k < 5; k++) D.rect(g, -2.6 + k * 1.15, H0 - 1.05, 0.7, 0.6, 0.05); });
    for (const sd of [-1, 1]) P.layer((g) => { g.fillStyle = P2.shade(col, -0.25); D.rect(g, sd * (IW + 1.4) - 0.6, 2.2, 1.2, spring - 1.5, 0.3); }, col, { lip: 0.6 });   // the side niches
    P.innerShade(P2.shade(col, -0.55), { alpha: 0.25, blurPx: 12 });
  };
  return { out, paint };
}

export default {
  id: 'delhi', name: 'Delhi', short: 'Delhi', town: 'New Delhi',
  line: 'Home: down the great avenue between the neem trees, over the autos and the metro, and through India Gate.',
  stamp: { color: '#b9603f', svg: '<svg viewBox="0 0 20 24"><path d="M3 22V7h1V5h12v2h1v15h-5v-8a2 2 0 0 0-4 0v8z" fill="#f4e7c9"/></svg>' },
  ground: C.ground, wash: ['#dcceb0', '#e6dac0', '#d8c7a4', '#e8d9b8'],
  light: { key: '#ffe2bc', ki: 3.1, fill: '#e6d8c6', fi: 0.82, sky: '#fff0dc', skyG: '#a89a80', si: 0.44, leak: '#8c5a36',
    post: { haze: '#e2d0ac', shadowTint: '#341c0e', aoTint: '#523018', greenDesat: 0.2, saturation: 0.98, exposure: 0.83, tint: [1.01, 0.995, 0.985] } },
  alt: 8.8,
  altAt(z, span, base) { const k = Math.exp(-(((z - IG_Z) / 11) ** 2)); return base + (6.0 - base) * k; },
  thread: [{ z: IG_Z, w: 8 }],
  paintGround,
  *build(W, span) {
    const { H, routeX, laneX } = W;
    const Zn = span.zNear - 3, Zf = span.zFar + 3, inSpan = (z) => z < Zn && z > Zf;
    const S = {};
    for (const [k, n, cross] of [['neem', 5, true], ['gulmohar', 4, true], ['auto', 3, false], ['bus', 2, false], ['chai', 1, false], ['cart', 2, false], ['kid', 3, false], ['lamp', 1, false], ['hedge', 3, false], ['bed', 3, false], ['pigeons', 1, false], ['dog', 1, false], ['bollard', 1, false], ['tuft', 2, false], ['vendor', 3, false]]) {
      S[k] = W.stamp(K[k], n, { cross, salt: 900 + k.length * 37 + n }); yield;
    }
    // India Gate across the avenue: two parallel big cards, the plane flies through the opening (the engine dips it)
    {
      const x = routeX(IG_Z), { out, paint } = indiaGate(), yaw = Math.atan2(routeX(IG_Z) - x, 39);
      const front = W.put([out, paint(C.sand)], x, IG_Z, { yaw, edge: 0.1 });
      W.put([out.map(([px, py]) => [px * 1.04, py * 1.03]), paint(C.sandDeep)], x, IG_Z - 1.4, { yaw });
      W.landmark({ x, z: IG_Z, hinge: front, burst: [C.kite[0], C.kite[1], C.kite[2], C.kite[3], C.cream] });
      W.mark(x, IG_Z, 9);
      // the canopy (chhatri) beyond it on the axis, and lamp posts round the plaza
      const cz = IG_Z - 11;
      W.put([P2.fromDrawing((g) => { D.rect(g, -1.6, 0, 0.35, 3.0); D.rect(g, 1.25, 0, 0.35, 3.0); D.rect(g, -2.0, 2.9, 4.0, 0.45, 0.05); g.beginPath(); g.moveTo(-1.8, 3.3); g.quadraticCurveTo(0, 5.6, 1.8, 3.3); g.fill(); D.rect(g, -0.08, 4.4, 0.16, 0.7); }, { w: 4.2, h: 5.2, name: 'chhatri' }), paintSandstone(C.sandLight, { band: false })], routeX(cz), cz, { cross: 'half' });
      for (const [dx, dz] of [[-9, 3], [9, 3], [-9, -5], [9, -5]]) W.place(S.lamp, x + dx, IG_Z + dz, { scale: 1.2 });
      yield;
    }
    // the avenue's formal rows: neem trees both sides, regular as a boulevard (jittered a little: no stamp twins)
    for (let z = Zn - 2; z > Zf; z -= 7) {
      if (Math.abs(z - IG_Z) < 9) continue;
      for (const sd of [-1, 1]) { const x = laneX(z) + sd * 6.6; if (W.free(x, z, 1.5)) W.place(S.neem, x, z, { cross: true, sway: 0.6, scale: 0.88 + ((z * 7) & 3) * 0.05 }); }
      yield;
    }
    // traffic on the avenue: autos and buses in both lanes, low enough for the plane to skim
    for (let z = Zn - 5, k = 0; z > Zf; z -= 5.5 + ((k * 37) % 5), k++) {
      if (Math.abs(z - IG_Z) < 6) continue;
      const r = W.rng(cellSeed(0, z, 61)), sd = k % 2 ? 1 : -1, kind = r() < 0.3 ? 'bus' : 'auto';
      W.place(S[kind], laneX(z) + sd * 1.3, z, { scale: kind === 'bus' ? 0.95 : 1, yaw: Math.atan2(routeX(z) - laneX(z), 39) + sd * 0.25, r });
      if (k % 3 === 0) yield;
    }
    // the metro: an elevated viaduct crossing the avenue on pillars (built open), a train on its deck
    {
      const MZ = -238, segs = 6, SW = 9;
      const pillarsFace = (w, h) => P2.fromDrawing((g) => { D.rect(g, -w / 2, h - 0.75, w, 0.75); for (const px of [-w / 2 + 1.2, w / 2 - 1.2]) { D.rect(g, px - 0.45, 0, 0.9, h); D.poly(g, [[px - 1.0, h - 0.7], [px + 1.0, h - 0.7], [px + 0.45, h - 1.4], [px - 0.45, h - 1.4]]); } }, { w: w + 0.1, h: h + 0.05, name: 'viaduct' });
      const concrete = (P) => { const { box } = P; P.gradient('#ddd6c8', '#bcb4a4', 0.4); P.felt(0.5); P.layer((g) => { g.fillStyle = C.metroStripe; D.rect(g, box.x0 - 0.1, box.y1 - 0.5, box.w + 0.2, 0.18); }, C.metroStripe, { lip: 0.6 }); P.innerShade('#5a5040', { alpha: 0.25, blurPx: 8 }); };
      const deckPaint = (P) => { const { box } = P; P.gradient('#cfc8b8', '#b8b0a0', 0.5); P.draw((g) => { g.fillStyle = P2.rgba('#7a7468', 0.7); for (let x = box.x0; x < box.x1; x += 0.45) g.fillRect(x, box.y0 + 0.3, 0.18, box.h - 0.6); g.fillStyle = P2.rgba('#5a5448', 0.8); g.fillRect(box.x0, box.y0 + box.h * 0.35, box.w, 0.1); g.fillRect(box.x0, box.y0 + box.h * 0.62, box.w, 0.1); }); };
      for (let k = 0; k < segs; k++) {
        const x = routeX(MZ) + (k - (segs - 1) / 2) * SW;
        const node = platform({ w: SW, d: 2.2, h: 4.4, paper: H.paper, seed: 1301 + k * 7, facePts: pillarsFace(SW, 4.4), supportPts: pillarsFace(SW * 0.9, 4.4).map(([px, py]) => [px, py - 4.4]), paints: { face: concrete, deck: deckPaint, support: concrete }, print: H.cardOpts(x, MZ) });
        const h = W.node(node, x, MZ, { height: 4.4, yaw: 0 });
        if (k === 2 || k === 3) {
          // the train: two coaches on the deck, steel with the red stripe and lit windows
          H.popup(...P2.drawnPiece((g, ink) => { g.fillStyle = ink(C.metro); D.rect(g, -4.2, 0, 8.4, 1.5, 0.35); g.fillStyle = ink('#7fa3b0'); for (let q = 0; q < 8; q++) D.rect(g, -3.8 + q * 0.98, 0.65, 0.66, 0.55, 0.08); g.fillStyle = ink(C.metroStripe, 'print'); D.rect(g, -4.2, 0.35, 8.4, 0.14); g.fillStyle = ink('#5a5a5a', 'print'); D.rect(g, -0.04, 0, 0.08, 1.5); }, { w: 8.8, h: 1.6, name: 'metro train' }), { parent: node.userData.deck, x: 0, z: 1.0, order: h.order + 0.5 });
        }
        if (k % 2) yield;
      }
      W.mark(routeX(MZ), MZ, 3);
    }
    // the old city: pastel blocks with flat roofs either side, beyond the lawns, in rows along little lanes
    let bi = 0;
    for (let z = Zn - 4; z > Zf; z -= 6.5) {
      for (const sd of [-1, 1]) for (let col = 0; col < 3; col++) {
        const r = W.rng(cellSeed(sd * 10 + col, z, 71)), x = laneX(z) + sd * (13 + col * 6.2 + (r() - 0.5) * 1.5), zz = z + (r() - 0.5) * 2;
        if (r() < 0.28 || !W.free(x, zz, 3.4) || Math.abs(zz - IG_Z) < 12 || Math.abs(zz + 238) < 4) continue;
        const w = 3.4 + r() * 1.8, d = 3 + r() * 1.2, h = 3.4 + Math.floor(r() * 3) * 1.6, wall = C.pastel[Math.floor(r() * 5)];
        const node = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'flat', center: true, paper: H.paper, seed: 1400 + bi * 11, print: H.cardOpts(x, zz),
          paints: { wall: [paintBlock(wall), paintBlock(P2.shade(wall, -0.06), { shop: false }), paintBlock(wall, { balcony: false }), paintBlock(P2.shade(wall, -0.06), { shop: false, balcony: false })], roof: paintRoof(wall) } });
        const hh = W.node(node, x, zz, { height: h, yaw: W.yawFor(x, zz) + (r() - 0.5) * 0.4, solid: 2 });
        H.glowing(hh.group); W.mark(x, zz, Math.max(w, d) * 0.62); bi++;
        if (r() < 0.55) W.group(x + sd * -1.8, zz + d / 2 + 1.3, [['chai', 'vendor', 'dog'], ['cart', 'pigeons'], ['vendor', 'bed', 'kid'], ['chai', 'cart', 'pigeons']][bi % 4], S, 0.7);
        yield;
      }
    }
    // the Lodhi-garden tomb: an octagonal sandstone drum with arched niches and a dome of parallel slices on its lid
    {
      const z = -232, x = laneX(z) + 21;
      if (W.free(x, z, 3)) {
        const node = prismFold(P2.shape.ngon(8, 3.2), { h: 4.6, roof: 'flat', center: true, paper: H.paper, seed: 1501, print: H.cardOpts(x, z), paints: { wall: paintSandstone('#c48a5e', { arch: 1, jali: true }), roof: paintPlain('#c48a5e') } });
        const top = node.userData.top;
        if (top) for (let k = 0; k < 4; k++) {   // the dome: parallel slices, the middle one widest
          const d = (k - 1.5) * 0.7, kk = Math.sqrt(Math.max(0.1, 1 - (d / 2.4) ** 2)), w = 2.6 * kk, hh = 2.6 * kk;
          const pts = []; for (let s = 0; s <= 18; s++) { const a = Math.PI * s / 18; pts.push([-Math.cos(a) * w, Math.sin(a) * hh]); }
          const card = W.card(pts, paintPlain(P2.shade('#d9b08a', -0.08 + k * 0.05), { marks: null }), 1510 + k, { folds: ['bottom'] });
          card.position.set(0, 0.02, d); top.add(card);   // the lid frame is level (y up): the slices stand on it
        }
        W.node(node, x, z, { height: 7.5, yaw: W.yawFor(x, z), solid: 3 }); W.mark(x, z, 5.5);
        W.group(x - 4, z + 4, ['bed', 'hedge', 'pigeons', 'tuft'], S, 0.9);
        yield;
      }
    }
    // the Qutub Minar on the far side: a tall fluted tower with balcony rings (a slotted cross: round and upright)
    {
      const z = -301, x = laneX(z) - 19;
      const pts = []; const Ht = 15.5, w0 = 1.9, w1 = 0.8;
      for (let s = 0; s <= 10; s++) { const y = Ht * s / 10, w = w0 + (w1 - w0) * (s / 10); pts.push([w, y]); if (s > 0 && s < 10 && s % 2 === 0) { pts.push([w + 0.45, y], [w + 0.45, y + 0.35], [w, y + 0.35]); } }
      pts.push([0.55, Ht + 0.9], [0.25, Ht + 1.4]);
      const outline = [...pts, ...pts.slice().reverse().map(([px, py]) => [-px, py])];
      const minar = (P) => {
        const { box } = P;
        P.gradient('#c9744e', '#9f4c33', 0.5); P.felt(0.7);
        P.draw((g) => { g.strokeStyle = P2.rgba('#7a3422', 0.55); g.lineWidth = 0.09; for (let x = -1.7; x <= 1.7; x += 0.38) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x * 0.42, box.y1); g.stroke(); } });
        P.layer((g) => { g.fillStyle = C.marble; for (let s = 2; s < 10; s += 2) D.rect(g, -2.5, Ht * s / 10 - 0.05, 5, 0.4); }, C.marble, { lip: 0.8 });
        P.layer((g) => { g.fillStyle = '#e8d6b0'; D.rect(g, -1.0, Ht * 0.82, 2.0, Ht * 0.18); }, '#e8d6b0', { lip: 0.6 });
        P.innerShade('#4a1e10', { alpha: 0.25, blurPx: 10 });
      };
      if (W.free(x, z, 3)) { W.put([outline, minar], x, z, { cross: true, yaw: W.yawFor(x, z, true) }); W.mark(x, z, 4); }
      yield;
    }
    // the fill: trees where the noise is high, small street scenes in between, low tufts and flower beds after
    const ph = [0.9, 2.1, 3.7];
    const lush = (x, z) => 0.5 + 0.28 * Math.sin(x * 0.13 + ph[0]) * Math.sin(z * 0.11 + ph[1]) + 0.18 * Math.sin(x * 0.07 - z * 0.19 + ph[2]);
    const KINDS = [['chai', 1.2], ['cart', 1.4], ['vendor', 1.6], ['kid', 1.6], ['pigeons', 1], ['dog', 0.7], ['bed', 1.5], ['hedge', 1.4], ['bollard', 0.8], ['lamp', 0.8]];
    const placed = [];
    for (let gz = Zn; gz >= Zf; gz -= 3.4) {
      for (let gx = -34; gx <= 34; gx += 3.4) {
        const r = W.rng(cellSeed(gx, gz, 77)), x = routeX(gz) + gx + (r() - 0.5) * 2.6, z = gz + (r() - 0.5) * 2.6, l = lush(x, z);
        if (!inSpan(z) || l < 0.3 || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 3.2) || !W.free(x, z, 0.8)) continue;
        placed.push([x, z]);
        if (l > 0.62 && W.free(x, z, 3.6)) W.place(r() < 0.55 ? S.gulmohar : S.neem, x, z, { cross: true, sway: 0.7, scale: 0.85 + r() * 0.2, r });
        else { const kinds = []; for (let g2 = 0; kinds.length < 2 + Math.floor(r() * 3) && g2 < 30; g2++) { const k = pickW(r, KINDS); if (!kinds.includes(k)) kinds.push(k); } W.group(x, z, kinds, S, 0.9, { sway: ['hedge', 'bed'] }); }
      }
      yield;
    }
    for (let gz = Zn; gz >= Zf; gz -= 2.6) {
      for (let gx = -32; gx <= 32; gx += 2.6) {
        const r = W.rng(cellSeed(gx, gz, 79)), x = routeX(gz) + gx + (r() - 0.5) * 1.6, z = gz + (r() - 0.5) * 1.6;
        if (!inSpan(z) || r() < 0.45 || !W.free(x, z, 0.3) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 2.2)) continue;
        placed.push([x, z]); W.place(S[r() < 0.6 ? 'tuft' : 'bed'], x, z, { scale: 0.6 + r() * 0.3, sway: 0.4, r });
      }
      yield;
    }
  },
  life(L, W, span) {
    const m = (span.zNear + span.zFar) / 2, kites = [];
    for (let k = 0; k < 8; k++) kites.push([W.routeX(m) + (k - 4) * 7, m + (k % 3 - 1) * 20]);
    return [
      L.flock({ size: 7, height: 3.4, colors: ['#8a8c96', '#a7a9b2', '#6f7280'], every: 14 }),                       // pigeons
      L.flyers({ count: 9, cut: 'confetti', colors: C.kite, size: 0.42, roam: 3.5, height: [3.5, 5.5], flap: 2, anchors: kites }),   // kites high in the wind
      L.motes({ count: 55, colors: ['#e8cfa0', '#dcbf8a'], size: [0.04, 0.07], speed: [0.3, 0.7], height: [0.3, 3.2] }),       // the golden dust
      L.cloudShadows({ count: 2, alpha: 0.08 }),
    ];
  },
  // Raag Yaman feel (C D E F# G A B: the raised fourth), lively 84 bpm, broken chords under a rising melody
  score: { bpm: 84, gain: 0.46, wet: 0.28, reverbDuration: 1.8, seed: 31, bars: [
    { bass: broken([36, 43, 52, 55]), melody: mel([[0, 64], [1, 66], [2, 67], [3, 69, 0.85]]) },     // C
    { bass: broken([36, 45, 50, 54]), melody: mel([[0, 71], [1.5, 69, 0.85], [2.5, 66, 0.8]]) },     // D/C
    { bass: broken([40, 47, 52, 55]), melody: mel([[0, 67], [2, 64, 0.85]]) },                       // Em
    { bass: broken([38, 45, 50, 54]), melody: mel([[0, 66], [1, 67], [2, 69], [3, 71, 0.85]]) },     // D
    { bass: broken([36, 43, 52, 55]), melody: mel([[0, 72, 0.9], [2, 71], [3, 69, 0.8]]) },          // C
    { bass: broken([33, 45, 48, 52]), melody: mel([[0, 69], [1.5, 66, 0.85], [2.5, 64, 0.8]]) },     // Am
    { bass: broken([38, 45, 50, 54]), melody: mel([[0, 66], [2, 62, 0.85]]) },                       // D
    { bass: broken([35, 43, 50, 55]), melody: mel([[0, 62], [1, 64], [2, 66], [3, 64, 0.8]]) },      // G/B
  ] },
  air: { type: 'bandpass', freq: 380, q: 0.5, level: 0.014 },          // the city's low hum
  accent: { kind: 'harp', notes: [83, 86], pair: 0.01, every: [5, 10], vel: 0.04, dur: 0.35 },   // a cycle-rickshaw's bell: ting-ting
  chime: [60, 64, 66, 71],
};
