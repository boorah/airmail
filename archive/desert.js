// airmail / desert.js: chapter II, the desert. Its own palette (terracotta, rust and ochre leading on a pale sand
// ground; teal tiles and doors as the cool contrast; cream and a deep red as accents), its pieces and their layout:
// dune fields, an oasis with a caravanserai, a camel caravan on the track, a canyon of rock spires and the great
// rock arch the plane flies through.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { prismFold } from 'papercraft/lib/paperkit-3d.js';
import { D, mound, peak, sail, flower, speckle, pickW, cellSeed, curveDist } from './kit.js';

export const DC = {
  sand: '#ecdcb4', wash: ['#e6d3a6', '#efe0bd', '#e0c898', '#f0dcb4'], sandDeep: '#d9bf8e', ochrePatch: '#dfb57f', track: '#c8a473',
  terracotta: '#c96d45', rust: '#a9532f', ochre: '#d89a46', plaster: ['#e2b98a', '#d9a273', '#ecc9a0'], teal: '#3f8f8c', tealLight: '#7dbab0',
  palm: '#6f7f3e', palmDeep: '#566331', palmLight: '#a2ad62', bark: '#8a5c36', date: '#c4622c',
  tentA: '#b8433a', tentB: '#f2e3c4', camel: '#cf9f60', camelDeep: '#a87a43', blanket: '#b8433a', cream: '#f4e7c9',
  rock: '#bb6a48', rockLight: '#d99a6c', shrub: '#8e9567', flowerPink: '#d97c8e', jar: '#c47448', ink: '#3d2414',
  water: ['#6fb4ad', '#4d948f'], reed: '#7d8a48', snow: '#eef0f2', snowShade: '#b7bdd6',
};

const paintSpire = (col) => (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(col, 0.16), P2.shade(col, -0.1), 0.5); P.felt(0.6);
  // strata: horizontal glued bands in three tones, a darker facet turned from the key, a pale cap of sand
  for (let k = 0; k < 4; k++) {
    const y = box.h * (0.12 + k * 0.21), c = [P2.shade(col, 0.1), P2.mix(col, DC.ochre, 0.4), P2.shade(col, -0.12), P2.mix(col, DC.cream, 0.25)][k];
    P.layer((g) => { g.fillStyle = c; g.beginPath(); g.moveTo(box.x0 - 0.2, y); for (let t = 0; t <= 1.001; t += 0.1) g.lineTo(box.x0 + t * box.w, y + Math.sin(t * 9 + k) * 0.12); g.lineTo(box.x1 + 0.2, y + box.h * 0.09); g.lineTo(box.x0 - 0.2, y + box.h * 0.09); g.fill(); }, c, { lip: 0.6 });
  }
  P.layer((g) => { g.fillStyle = P2.shade(col, -0.26); g.beginPath(); g.moveTo(box.x0 + box.w * 0.56, box.y1 + 0.1); g.lineTo(box.x1 + 0.2, box.y0 - 0.1); g.lineTo(box.x0 + box.w * 0.5, box.y0 - 0.1); g.closePath(); g.fill(); }, P2.shade(col, -0.26), { lip: 0.6 });
  P.marks('tick', { color: P2.shade(col, -0.45), alpha: 0.35, size: 0.05, angle: 1.1 });
  speckle(P, col);
  P.innerShade(P2.shade(col, -0.55), { alpha: 0.3, blurPx: 9 });
  void r;
};
const paintDuneSail = (c, k) => (P) => {
  const { box, g } = P;
  P.gradient(P2.shade(c, 0.1), P2.shade(c, -0.1), 0.35); P.felt(0.5);
  P.layer((gg) => { gg.fillStyle = P2.shade(c, 0.16); gg.beginPath(); gg.moveTo(box.x0, 0); for (let t = 0; t <= 1.001; t += 0.04) { const x = box.x0 + t * box.w, u = x / (box.w / 2); gg.lineTo(x, box.h * 0.86 * Math.max(0, 1 - u * u) ** 0.8); } gg.lineTo(box.x1, box.y1 + 1); gg.lineTo(box.x0, box.y1 + 1); gg.fill(); }, c, { lip: 0.8 });
  P.draw(() => { g.strokeStyle = P2.rgba(P2.shade(c, -0.25), 0.4); g.lineWidth = 0.07; for (let y = 0.4; y < box.h * 0.7; y += 0.45) { g.beginPath(); for (let t = 0.05; t <= 0.95; t += 0.05) { const x = box.x0 + t * box.w; g.lineTo(x, y + Math.sin(t * 12 + k + y) * 0.1); } g.stroke(); } });
  P.innerShade(P2.shade(c, -0.45), { alpha: 0.22, blurPx: 9 });
};
const paintPlasterWall = (wall, { door = false, windows = 1, beams = true } = {}) => (P) => {
  const { box, r } = P, W = box.w, Hh = box.h;
  P.gradient(P2.shade(wall, 0.07), P2.shade(wall, -0.1), 0.5); P.felt(0.7);
  P.marks('dab', { color: P2.shade(wall, -0.2), alpha: 0.3, size: 0.07, density: 0.3 });
  P.layer((g) => { g.fillStyle = P2.shade(wall, -0.14); D.rect(g, box.x0 - 0.1, -0.05, W + 0.2, 0.5, 0.04); }, wall, { lip: 0.7 });       // the plinth band
  P.layer((g) => { g.fillStyle = P2.shade(wall, 0.12); for (let x = box.x0; x < box.x1 - 0.2; x += 0.7) D.rect(g, x + 0.05, Hh - 0.42, 0.5, 0.5, 0.06); }, wall, { lip: 0.8 });   // the crenellated parapet
  if (beams) P.layer((g) => { g.fillStyle = DC.bark; for (let x = box.x0 + 0.4; x < box.x1 - 0.2; x += 0.9) D.ell(g, x, Hh - 0.75, 0.11, 0.11); }, DC.bark, { lip: 0.6 });   // roof beams poking out
  const win = (cx, cy) => {
    P.layer((g) => { g.fillStyle = DC.teal; D.rect(g, cx - 0.36, cy - 0.42, 0.72, 0.84, 0.18); }, DC.teal, { lip: 0.7 });
    P.layer((g) => { g.fillStyle = '#f3c36a'; D.rect(g, cx - 0.22, cy - 0.28, 0.44, 0.56, 0.14); }, '#f3c36a', { lip: 0, shadow: 0.6 });
    P.glow((g) => { g.fillStyle = '#fff'; D.rect(g, cx - 0.22, cy - 0.28, 0.44, 0.56, 0.14); });
    P.draw((g) => { g.strokeStyle = P2.rgba(DC.ink, 0.6); g.lineWidth = 0.05; for (const d of [-0.08, 0.08]) { g.beginPath(); g.moveTo(cx + d, cy - 0.28); g.lineTo(cx + d, cy + 0.28); g.stroke(); } });
  };
  for (let k = 0; k < windows; k++) win(box.x0 + W * (windows === 1 ? (door ? 0.72 : 0.5) : 0.25 + k * 0.5), Hh * 0.55);
  if (door) {
    const dx = box.x0 + W * 0.3;
    P.layer((g) => { g.fillStyle = DC.cream; g.beginPath(); g.moveTo(dx - 0.55, 0); g.lineTo(dx - 0.55, 1.3); g.arc(dx, 1.3, 0.55, Math.PI, 0); g.lineTo(dx + 0.55, 0); g.closePath(); g.fill(); }, DC.cream, { lip: 0.8 });
    P.layer((g) => { g.fillStyle = DC.teal; g.beginPath(); g.moveTo(dx - 0.4, 0); g.lineTo(dx - 0.4, 1.3); g.arc(dx, 1.3, 0.4, Math.PI, 0); g.lineTo(dx + 0.4, 0); g.closePath(); g.fill(); }, DC.teal, { lip: 0.7 });
    P.draw((g) => { g.fillStyle = P2.rgba(DC.ochre, 0.9); for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) { g.beginPath(); g.arc(dx - 0.16 + j * 0.32, 0.4 + k * 0.42, 0.05, 0, 7); g.fill(); } });
  }
  P.layer((g) => { g.fillStyle = DC.tealLight; for (let x = box.x0 + 0.2; x < box.x1 - 0.2; x += 0.45) { g.beginPath(); g.moveTo(x, Hh * 0.86); g.lineTo(x + 0.2, Hh * 0.86 - 0.22); g.lineTo(x + 0.4, Hh * 0.86); g.lineTo(x + 0.2, Hh * 0.86 + 0.22); g.closePath(); g.fill(); } }, DC.tealLight, { lip: 0.6 });   // a tiled band
  P.innerShade(P2.shade(wall, -0.5), { alpha: 0.22, blurPx: 10 });
  void r;
};
const paintFlatRoof = (wall) => (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(wall, 0.12), P2.shade(wall, -0.04), 0.5); P.felt(0.6);
  P.layer((g) => { g.fillStyle = DC.blanket; D.rect(g, box.x0 + box.w * 0.2, box.y0 + box.h * 0.25, box.w * 0.45, box.h * 0.4, 0.05); }, DC.blanket, { lip: 0.7 });   // a rug drying on the roof
  P.draw((g) => { g.fillStyle = P2.rgba(DC.cream, 0.85); for (let k = 0; k < 4; k++) D.rect(g, box.x0 + box.w * 0.2, box.y0 + box.h * (0.3 + k * 0.08), box.w * 0.45, box.h * 0.025); });
  P.layer((g) => { g.fillStyle = DC.jar; for (let k = 0; k < 3; k++) D.ell(g, box.x0 + box.w * (0.75 + (r() - 0.5) * 0.1), box.y0 + box.h * (0.25 + k * 0.2), 0.22, 0.22); }, DC.jar, { lip: 0.7, shadow: 1.2 });
  P.innerShade(P2.shade(wall, -0.5), { alpha: 0.2, blurPx: 8 });
};

export const DK = {
  palm: (r) => { const lean = (r() - 0.5) * 1.1, hh = 6.4 + r() * 1.5; return P2.drawnPiece((g, ink) => {
    const rr = P2.rng(57), cx = lean, cy = hh;
    // a smooth tapered trunk that curves with the lean, ring bands printed on it
    g.fillStyle = ink(DC.bark); P2.fillLimb(g, 0, 0, lean * 0.1, hh * 0.55, cx, cy, 0.62, 0.36);
    g.fillStyle = ink(P2.shade(DC.bark, -0.25), 'print');
    for (let k = 1; k < 11; k++) { const t = k / 11, [x, y] = P2.limbPoint(0, 0, lean * 0.1, hh * 0.55, cx, cy, t), w = 0.31 - t * 0.12; D.poly(g, [[x - w, y - 0.05], [x + w, y + 0.06], [x + w, y + 0.13], [x - w, y + 0.02]]); }
    // dates hanging under the crown
    g.fillStyle = ink(DC.date); for (let k = 0; k < 9; k++) D.ell(g, cx - 0.45 + (k % 5) * 0.22, cy - 0.3 - Math.floor(k / 5) * 0.24, 0.15, 0.15);
    // fronds: 11 fat arching blades fanned from the crown (up, out, then drooping), three greens
    for (let k = 0; k < 11; k++) {
      const u = k / 10, a0 = Math.PI * (0.02 + 0.96 * u) + (rr() - 0.5) * 0.08, s = Math.cos(a0) >= 0 ? 1 : -1;
      const L = 2.3 + rr() * 0.5 + (1 - Math.abs(u - 0.5) * 2) * -0.3;
      g.fillStyle = ink([DC.palm, DC.palmDeep, DC.palmLight][k % 3]);
      let x = cx, y = cy, a = a0;
      for (let seg = 0; seg < 3; seg++) {
        const l = L * [0.55, 0.5, 0.42][seg];
        P2.fillLeaf(g, x, y, l * 1.25, a, 0.34 - seg * 0.04);
        x += Math.cos(a) * l; y += Math.sin(a) * l; a -= s * (0.35 + seg * 0.25);   // droop toward the tip
      }
    }
    g.fillStyle = ink(DC.palmDeep); D.ell(g, cx, cy, 0.42, 0.34);
  }, { w: 9.6, h: hh + 3.6, name: 'palm' }); },
  spire: (r) => { const h = 5 + r() * 3.5, w = h * (0.42 + r() * 0.14); return [P2.roughen(peak(w, h, 0.25 + r() * 0.2), r), paintSpire(P2.shade(DC.rock, (r() - 0.5) * 0.14))]; },
  tent: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(DC.tentB); D.poly(g, [[-1.8, 0], [1.8, 0], [0.1, 2.9], [-0.1, 2.9]]);
    g.fillStyle = ink(DC.tentA, 'print'); for (let k = 0; k < 5; k++) { const x = -1.6 + k * 0.8; D.poly(g, [[x, 0], [x + 0.36, 0], [0.04 + k * 0.01 - 0.02, 2.85], [-0.02 + k * 0.01 - 0.02, 2.85]]); }
    g.fillStyle = ink(DC.ink); D.poly(g, [[-0.45, 0], [0.45, 0], [0, 1.4]]);
    g.fillStyle = ink(DC.bark); D.rect(g, -0.05, 2.7, 0.1, 0.6);
    g.fillStyle = ink(DC.teal); D.poly(g, [[0.04, 3.28], [0.6, 3.15], [0.04, 3.0]]);
  }, { w: 3.8, h: 3.4, name: 'tent' }),
  camel: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(DC.camelDeep); for (const x of [-0.72, -0.42, 0.42, 0.72]) D.rect(g, x - 0.11, 0, 0.22, 1.18, 0.07);
    g.fillStyle = ink(DC.camel); D.ell(g, 0, 1.4, 1.0, 0.45); D.ell(g, -0.05, 1.85, 0.48, 0.35);
    g.fillStyle = ink(DC.camel); D.poly(g, [[0.75, 1.35], [1.0, 1.4], [1.4, 2.25], [1.2, 2.35]]); D.ell(g, 1.42, 2.35, 0.3, 0.16, -0.2);
    g.fillStyle = ink(DC.blanket); D.rect(g, -0.6, 1.25, 1.1, 0.62, 0.08);
    g.fillStyle = ink(DC.cream, 'print'); for (let k = 0; k < 5; k++) D.rect(g, -0.55 + k * 0.22, 1.27, 0.1, 0.12);
    g.fillStyle = ink(DC.teal, 'print'); D.rect(g, -0.6, 1.55, 1.1, 0.08);
    g.fillStyle = ink(DC.ink, 'print'); D.ell(g, 1.5, 2.4, 0.04, 0.04);
    g.fillStyle = ink(DC.camelDeep); D.poly(g, [[-0.95, 1.5], [-1.2, 1.0], [-1.1, 0.98], [-0.9, 1.3]]);
  }, { w: 3.4, h: 2.7, name: 'camel' }),
  jars: () => P2.drawnPiece((g, ink) => {
    const jar = (x, s, c) => { g.fillStyle = ink(c); D.ell(g, x, 0.55 * s, 0.42 * s, 0.55 * s); D.rect(g, x - 0.16 * s, 0.95 * s, 0.32 * s, 0.32 * s, 0.04); D.ell(g, x, 1.28 * s, 0.24 * s, 0.07 * s); g.fillStyle = ink(DC.teal, 'print'); D.rect(g, x - 0.4 * s, 0.6 * s, 0.8 * s, 0.1 * s); g.fillStyle = ink(DC.cream, 'print'); D.rect(g, x - 0.38 * s, 0.75 * s, 0.76 * s, 0.05 * s); };
    jar(-0.55, 1.0, DC.jar); jar(0.35, 1.2, P2.shade(DC.jar, -0.1)); jar(1.05, 0.75, DC.ochre);
  }, { w: 2.8, h: 1.7, name: 'jars' }),
  shrub: (r) => { const w = 2.4 + r() * 1.0; return [P2.roughen(mound(r, w, w * 0.5, 7, 0.22), r), (P) => { P.gradient(P2.shade(DC.shrub, 0.12), P2.shade(DC.shrub, -0.14), 0.5); P.felt(0.7); P.layer((g) => { g.fillStyle = P2.shade(DC.shrub, 0.16); for (let k = 0; k < 7; k++) P2.fillLeaf(g, P.box.x0 + P.box.w * (0.1 + k * 0.13), P.box.h * 0.35, P.box.w * 0.18, Math.PI / 2 + (k - 3) * 0.3, 0.3); }, DC.shrub, { lip: 0.6 }); P.layer((g) => { for (let k = 0; k < 6; k++) flower(g, P.box.x0 + P.box.w * (0.12 + r() * 0.76), P.box.h * (0.45 + r() * 0.4), 0.09, DC.flowerPink, DC.cream); }, DC.flowerPink, { lip: 0.6 }); P.innerShade(P2.shade(DC.shrub, -0.5), { alpha: 0.3, blurPx: 7 }); }]; },
  agave: () => P2.drawnPiece((g, ink) => {
    for (let k = 0; k < 7; k++) { const a = Math.PI * (0.15 + 0.7 * k / 6); g.fillStyle = ink(k % 2 ? '#8ea58c' : '#a7b89b'); P2.fillLeaf(g, 0, 0.1, 1.3 + (k % 3) * 0.2, a, 0.3); }
    g.fillStyle = ink(DC.cream, 'print'); for (let k = 0; k < 7; k++) { const a = Math.PI * (0.15 + 0.7 * k / 6); D.ell(g, Math.cos(a) * 1.1, 0.1 + Math.sin(a) * 1.1, 0.05, 0.05); }
  }, { w: 3.2, h: 1.9, name: 'agave' }),
  rock: (r) => { const w = 2.0 + r() * 1.6; return [P2.roughen(mound(r, w, w * 0.6, 4, 0.12), r), paintSpire(DC.rockLight)]; },
  pebbles: (r) => [P2.roughen(mound(r, 1.8, 0.7, 4, 0.3), r), (P) => { P.gradient(P2.shade('#c9a27a', 0.1), P2.shade('#c9a27a', -0.15), 0.4); speckle(P, '#c9a27a'); P.innerShade('#5a3018', { alpha: 0.3, blurPx: 5 }); }],
  dryTuft: (r) => [P2.shape.mound(r, { w: 2.0, h: 1.1, lobes: 7, depth: 0.45 }), (P) => { P.gradient(P2.shade('#b8a565', 0.12), P2.shade('#b8a565', -0.12), 0.5); P.marks('hatch', { color: P2.shade('#b8a565', -0.4), alpha: 0.4, size: 0.06, angle: 1.4 }); P.innerShade('#5a4018', { alpha: 0.3, blurPx: 5 }); }],
  cairn: () => P2.drawnPiece((g, ink) => { const rr = P2.rng(5); for (let k = 0; k < 5; k++) { g.fillStyle = ink(k % 2 ? DC.rockLight : '#c9a27a'); D.ell(g, (rr() - 0.5) * 0.12, 0.2 + k * 0.34, 0.55 - k * 0.08, 0.22); } }, { w: 1.3, h: 1.9, name: 'cairn' }),
  stall: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(DC.bark); D.rect(g, -1.5, 0, 0.14, 2.4); D.rect(g, 1.36, 0, 0.14, 2.4);
    g.fillStyle = ink(DC.cream); D.poly(g, [[-1.8, 2.3], [1.8, 2.3], [1.6, 2.9], [-1.6, 2.9]]);
    g.fillStyle = ink(DC.teal, 'print'); for (let k = 0; k < 6; k++) D.poly(g, [[-1.75 + k * 0.6, 2.3], [-1.45 + k * 0.6, 2.3], [-1.3 + k * 0.6, 2.9], [-1.55 + k * 0.6, 2.9]]);
    g.fillStyle = ink(DC.teal); for (let k = 0; k < 6; k++) D.ell(g, -1.5 + k * 0.6, 2.3, 0.3, 0.16);
    g.fillStyle = ink(P2.shade(DC.bark, 0.15)); D.rect(g, -1.4, 0, 2.8, 1.0, 0.05);
    g.fillStyle = ink(DC.ochre); for (let k = 0; k < 7; k++) D.ell(g, -1.15 + k * 0.38, 1.08, 0.18, 0.16);
    g.fillStyle = ink(DC.date); for (let k = 0; k < 6; k++) D.ell(g, -0.95 + k * 0.38, 1.26, 0.16, 0.14);
  }, { w: 3.8, h: 3.0, name: 'stall' }),
  reeds: (r) => [P2.shape.mound(r, { w: 2.2, h: 2.4, lobes: 8, depth: 0.5 }), (P) => { P.gradient(P2.shade(DC.reed, 0.12), P2.shade(DC.reed, -0.12), 0.5); P.layer((g) => { g.fillStyle = DC.bark; for (let k = 0; k < 4; k++) D.rect(g, P.box.x0 + P.box.w * (0.2 + k * 0.2), P.box.h * (0.6 + (k % 2) * 0.15), 0.12, 0.45, 0.05); }, DC.bark, { lip: 0.6 }); P.innerShade('#3a3a18', { alpha: 0.3, blurPx: 5 }); }],
};

/** buildDesert(W): the seam's dunes, the oasis and its caravanserai, the caravan, the canyon and the arch. */
export function buildDesert(W) {
  const { H, routeX, laneX } = W;
  const Z0 = -99, Z1 = -222;
  const S = {};
  for (const [k, n, cross] of [['palm', 5, true], ['spire', 5, false], ['tent', 1, true], ['camel', 1, false], ['jars', 1, false], ['shrub', 4, false], ['agave', 1, false], ['rock', 4, false], ['pebbles', 3, false], ['dryTuft', 3, false], ['cairn', 1, false], ['stall', 1, false], ['reeds', 3, false]]) S[k] = W.stamp(DK[k], n, { cross, salt: k.length * 47 + n });

  const dune = (x, z, w, h, n = 3) => {
    const r = P2.rng(cellSeed(x, z, 9));
    H.stack(x, z, Array.from({ length: n }, (_, k) => ({ pts: P2.roughen(sail(w * (1 - k * 0.14), h * (1 - k * 0.22), { lean: k % 2 ? 0.25 : -0.15, r }), r, { amp: 0.04 }), d: k * 0.7, dx: (k - 1) * 0.8,
      paint: paintDuneSail(P2.shade(k % 2 ? DC.ochre : DC.sandDeep, -0.12 + k * 0.1), k) })), { yaw: W.yawFor(x, z) + (r() - 0.5) * 0.3, solid: w * 0.3 });
    W.mark(x, z, w * 0.55);
  };
  // the dune field past the seam: big nested sails either side of the track
  for (const [z, off, w, h] of [[-108, -13, 11, 4.2], [-114, 15, 12, 4.6], [-124, -21, 10, 3.8], [-129, 11, 9, 3.4], [-203, 15, 11, 4.0], [-212, -14, 12, 4.4], [-110, 28, 10, 3.6], [-120, -32, 11, 4]]) dune(laneX(z) + off, z, w, h);

  // the oasis: a pool printed into the page (W.oasis, painted with the ground), palms and reeds round its rim
  const O = W.oasis;
  for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2 + 0.3, x = O.x + Math.cos(a) * O.rx * 1.25, z = O.z + Math.sin(a) * O.rz * 1.35; W.place(S.palm, x, z, { cross: true, sway: 0.5, scale: 0.95 + (k % 3) * 0.08, r: P2.rng(k + 3) }); W.mark(x, z, 2.2); }
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + 0.8, x = O.x + Math.cos(a) * O.rx * 1.02, z = O.z + Math.sin(a) * O.rz * 1.05; W.place(S.reeds, x, z, { sway: 0.6, scale: 0.8, r: P2.rng(k + 9) }); }
  W.mark(O.x, O.z, Math.max(O.rx, O.rz) * 1.1);

  // the caravanserai: flat-roofed mud-brick houses (prism folds) either side of the track, a market stall, jars
  const homes = [[-141, 7.5, 5.2, 4.0, 3.4], [-147, -8.5, 4.4, 3.6, 4.2], [-154, 8.8, 4.8, 3.8, 3.0], [-160, -7.2, 5.6, 4.2, 3.6], [-137, -18, 4.2, 3.4, 3.2]];
  homes.forEach(([z, off, w, d, h], i) => {
    const x = laneX(z) + off, wall = DC.plaster[i % 3];
    const fp = [[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]];
    const node = prismFold(fp, { h, roof: 'flat', center: true, paper: H.paper, seed: 900 + i * 13, print: H.cardOpts(x, z),
      paints: { wall: [paintPlasterWall(wall, { door: true, windows: 1 }), paintPlasterWall(P2.shade(wall, -0.06), { windows: 1, beams: false }), paintPlasterWall(wall, { windows: 2 }), paintPlasterWall(P2.shade(wall, -0.06), { windows: 1, beams: false })], roof: paintFlatRoof(wall) } });
    const hh = W.node(node, x, z, { height: h, yaw: W.yawFor(x, z) + (i % 2 ? 0.3 : -0.3), solid: 2.8 });
    H.glowing(hh.group); W.mark(x, z, Math.max(w, d) * 0.75);
    const sx = x + Math.sign(off) * (w / 2 + 1.1), sz = z + d / 2 + 0.9;
    W.group(sx, sz, [['jars', 'agave'], ['stall', 'pebbles'], ['jars', 'shrub', 'cairn'], ['stall', 'jars'], ['agave', 'rock']][i], S, 0.75); W.mark(sx, sz, 2.2);
  });
  // tents by a campfire (its smoke) and a caravan of camels walking the track
  for (const [z, off] of [[-132, 9], [-134.5, 13.5], [-164, 12]]) { const x = laneX(z) + off; W.place(S.tent, x, z, { cross: true, r: P2.rng(Math.round(z)) }); W.mark(x, z, 2.4); }
  W.LIFE.fires.push([laneX(-133) + 11.2, 0.3, -131]);
  const caravan = [];
  for (let k = 0; k < 4; k++) { const z = -166 - k * 2.6, x = laneX(z) - 2.6 + Math.sin(k) * 0.3; caravan.push(W.place(S.camel, x, z, { yaw: W.yawFor(x, z) + 0.15, scale: 1.0 + (k % 2) * 0.08 })); W.mark(x, z, 1.4); }
  W.LIFE.critters.push(...caravan.map((h) => [h, 'graze']));

  // the canyon: outcrops of tall slanted rock spires flanking the route, and THE ARCH the plane flies through
  const AZ = -186, AX = routeX(AZ);
  for (const [z, off, n] of [[-171, -9, 4], [-176, 10, 5], [-181, -14, 3], [-191, 9.5, 4], [-194, -10, 5], [-199, 16, 3], [-178, 21, 3], [-188, -23, 4]]) {
    const x = AX + off, zz = z, r = P2.rng(cellSeed(x, z, 77));
    for (let k = 0; k < n; k++) {
      const v = S.spire[Math.floor(r() * S.spire.length)];
      W.place([v], x + (k - (n - 1) / 2) * 2.0 + (r() - 0.5) * 0.6, zz + (k % 2) * 0.9 - k * 0.2, { scale: 0.9 + r() * 0.5, yaw: W.yawFor(x, zz) + (r() - 0.5) * 0.5, solid: 1 });
    }
    W.mark(x, zz, n * 1.3);
  }
  {
    // the arch: one big card whose opening runs down to the base (so it is part of the outline), and a darker,
    // slightly larger copy behind it: depth from layered card. 17 wide, 13.5 tall, an opening 9.4 wide and 11 high
    const r = P2.rng(1234), outer = [], OW = 8.6, IW = 4.7, IH = 11.2, spring = IH - IW;
    outer.push([-OW, 0]);
    for (let i = 1; i < 30; i++) { const t = i / 30, x = -OW + t * 2 * OW, u = x / OW; outer.push([x, (13.6 - 4.5 * u ** 4) * (1 + 0.025 * Math.sin(t * 17) + (r() - 0.5) * 0.02)]); }
    outer.push([OW, 0], [IW, 0], [IW, spring]);
    for (let i = 1; i < 24; i++) { const a = (i / 24) * Math.PI; outer.push([Math.cos(a) * IW, spring + Math.sin(a) * IW]); }
    outer.push([-IW, spring], [-IW, 0]);
    const yaw = Math.atan2(W.camX(AZ) - AX, 39);
    const front = W.put([outer, paintSpire(DC.rock)], AX, AZ, { yaw, edge: 0.1 });
    const back = W.put([outer.map(([x, y]) => [x * 1.05, y * 1.04]), paintSpire(P2.shade(DC.rust, -0.05))], AX - Math.sin(yaw) * 1.3, AZ - Math.cos(yaw) * 1.3, { yaw });
    for (const h of [front, back]) h.isArch = true;
    W.landmarks.push({ z: AZ, kind: 'arch', hinge: front, x: AX });
    W.spots.arch = [AX, AZ];
    W.mark(AX, AZ, 3);
  }
  // a tease of the next chapter at the far end: snowy peaks as layered backdrop flats beyond the dunes
  for (const [dx, h, w, k] of [[-12, 13, 15, 0], [3, 16, 17, 0], [16, 12, 14, 0], [-6, 10, 13, 1], [9, 11, 12, 1]]) {
    const x = laneX(-226) + dx, z = -226 + k * 2.5, r = P2.rng(dx * 7 + 300);
    W.put([P2.roughen(peak(w, h, (r() - 0.5) * 0.4), r), (P) => { const { box } = P; const c = k ? DC.snowShade : '#c9cde0'; P.gradient(P2.shade(c, 0.08), P2.shade(c, -0.1), 0.5); P.felt(0.5); P.layer((g) => { g.fillStyle = DC.snow; g.beginPath(); g.moveTo(box.x0, box.h * 0.55); for (let t = 0; t <= 1.001; t += 0.08) g.lineTo(box.x0 + t * box.w, box.h * (0.55 + 0.08 * Math.sin(t * 13))); g.lineTo(box.x1, box.y1 + 1); g.lineTo(box.x0, box.y1 + 1); g.fill(); }, DC.snow, { lip: 0.8 }); P.innerShade('#5a6088', { alpha: 0.25, blurPx: 10 }); }], x, z, { yaw: W.yawFor(x, z) });
  }

  // ---- the fill: groups of desert pieces, palms where the noise is high, open sand where it is low -------------
  const ph = [0.4, 2.7, 1.1, 3.3];
  const dry = (x, z) => 0.5 + 0.25 * Math.sin(x * 0.1 + ph[0]) * Math.sin(z * 0.12 + ph[1]) + 0.15 * Math.sin(x * 0.19 + z * 0.13 + ph[2]) + 0.1 * Math.sin(x * 0.06 - z * 0.27 + ph[3]);
  const placed = [], palms = [];
  const KINDS = [['shrub', 3], ['rock', 3], ['pebbles', 2], ['dryTuft', 3], ['agave', 2], ['cairn', 1], ['jars', 1]];
  for (let gz = Z0 - 2; gz >= Z1; gz -= 3.4) for (let gx = -36; gx <= 36; gx += 3.4) {
    const r = P2.rng(cellSeed(gx, gz, 31)), x = routeX(gz) + gx + (r() - 0.5) * 2.8, z = gz + (r() - 0.5) * 2.8, l = dry(x, z);
    if (l < 0.34 || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 3.3) || !W.free(x, z, 0.8)) continue;
    placed.push([x, z]);
    const nearOasis = Math.hypot((x - O.x) / 1.6, z - O.z) < 22;
    if ((l > 0.66 || (nearOasis && l > 0.5)) && palms.every(([tx, tz]) => Math.hypot(x - tx, z - tz) > 5) && W.free(x, z, 3.6) && z > -168) {
      palms.push([x, z]); W.place(S.palm, x, z, { cross: true, sway: 0.5, scale: 0.9 + r() * 0.2, r });
    } else if (z < -167 && z > -205 && r() < 0.45) {
      W.place(S.spire, x, z, { scale: 0.7 + r() * 0.4, r, solid: 0.8 });   // the canyon floor: lone spires
    } else {
      const n = 2 + Math.floor(r() * 3), kinds = [];
      for (let guard = 0; kinds.length < n && guard < 40; guard++) { const k = pickW(r, KINDS); if (!kinds.includes(k)) kinds.push(k); }
      W.group(x, z, kinds, S, 0.95);
    }
  }
  for (let gz = Z0 - 2; gz >= Z1; gz -= 2.4) for (let gx = -34; gx <= 34; gx += 2.4) {
    const r = P2.rng(cellSeed(gx, gz, 83)), x = routeX(gz) + gx + (r() - 0.5) * 1.8, z = gz + (r() - 0.5) * 1.8;
    if (dry(x, z) < 0.42 || !W.free(x, z, 0.3) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 2.1)) continue;
    placed.push([x, z]);
    W.place(S[pickW(r, [['dryTuft', 3], ['pebbles', 2]])], x, z, { scale: 0.6 + r() * 0.3, sway: 0.3, r });
  }
  void curveDist;
  return { Z0, Z1 };
}

// ---- the printed ground of this chapter -----------------------------------------------------------------------------
export const seamZ = (x) => -100 + 2.6 * Math.sin(x * 0.21) + 1.3 * Math.sin(x * 0.53 + 1);

/** Paint the desert over the meadow's end: a torn sand sheet from the seam on, ochre patches, ripples in drifts,
 *  the caravan track with its footprints, and the oasis pool. */
export function paintDesertGround(t, W) {
  const { g, ppu, X, Z, rnd, torn, ribbon, washes, drifts, water } = t, B = W.H.bounds;
  const edge = []; for (let x = B.x1; x >= B.x0; x -= 0.6) edge.push([x, seamZ(x)]);
  const sheet = [...edge, [B.x0, B.z0 - 1], [B.x1, B.z0 - 1]];
  torn(sheet, DC.sand, 'rgba(255,248,232,0.85)');
  // washes only on the sand (clipped to the sheet)
  g.save(); g.beginPath(); sheet.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z)))); g.closePath(); g.clip();
  washes(DC.wash);
  // a darker, warmer shadow of the meadow sheet's torn edge on the sand (the meadow page lies on top of it)
  g.restore();
  for (let k = 0; k < 14; k++) {
    const x = W.laneX(-115 - k * 7) + (rnd() - 0.5) * 50, z = -112 - k * 7.5 + (rnd() - 0.5) * 4, w = 5 + rnd() * 6, d = 3 + rnd() * 3, a = (rnd() - 0.5) * 0.8;
    const ca = Math.cos(a), sa = Math.sin(a);
    torn([[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([u, v]) => [x + u * ca - v * sa, z + u * sa + v * ca]), P2.rgba(DC.ochrePatch, 0.55), 'rgba(255,244,222,0.5)');
  }
  // the caravan track: a band of trodden darker sand, footprint pairs down its middle
  const z0 = B.z0, z1 = -98;
  ribbon(W.laneX, 2.6, P2.rgba(DC.track, 0.35), z0, z1, 0.25);
  for (let z = z1; z > z0; z -= 0.55) { const x = W.laneX(z) + Math.sin(z * 1.3) * 0.25; g.fillStyle = P2.rgba(P2.shade(DC.track, -0.25), 0.55); for (const s of [-1, 1]) { g.beginPath(); g.ellipse(X(x + s * 0.32), Z(z + (s > 0 ? 0.27 : 0)), 0.13 * ppu, 0.18 * ppu, 0, 0, 7); g.fill(); } }
  // the oasis pool
  const O = W.oasis, pts = Array.from({ length: 36 }, (_, i) => { const a = i / 36 * Math.PI * 2, k = 1 + 0.08 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 5); return [O.x + Math.cos(a) * O.rx * k, O.z + Math.sin(a) * O.rz * k]; });
  water(pts, { colors: DC.water, rim: '#efe1c0' });
  // ripple marks in the sand, gathered in drifts (only on the desert's side of the seam)
  drifts((px, py) => {
    const x = B.x0 + px / ppu, z = B.z0 + py / ppu; if (z > seamZ(x) - 1) return;
    if (Math.hypot((x - O.x) / O.rx, (z - O.z) / O.rz) < 1.3) return;
    g.strokeStyle = P2.rgba(rnd() < 0.6 ? P2.shade(DC.sand, -0.2) : '#fff3dc', 0.6); g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(px - 6, py); g.quadraticCurveTo(px, py - 3, px + 6, py); g.stroke();
  }, { n: 12000 });
}
