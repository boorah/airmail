// airmail / states/assam.js: chapter I, Assam. The Brahmaputra runs under the route as the leading line, tea gardens
// in clipped rows either side, bamboo stilt houses (chang ghar), a Kaziranga grass corner with a rhino and an
// elephant, areca and banana palms, bamboo clumps, and the landmark: the Kamakhya temple's beehive dome on Nilachal
// hill. Palette: tea greens and river silt; the accents are gamosa red and cream, and the temple's ochre.
//
// PALETTE  ground #d1d6a0 (pale tea-country green), lead family: tea greens #4f7a3e / #6f9448 / #a8c46a (bud tips),
//          river silt #9fb2a6 / #7d978e, sandbars #e6dab4; accents gamosa red #b8382f + cream #f4ead2, temple ochre
//          #c9853f, thatch #c9a464, ink #2e2a14; leak #5f6a34 (olive), haze #c4cba0.
// LIGHT    soft humid green-gold key #ffe6c2 2.9, fill #dfe0c8 0.85, olive shadows.
// LAYOUT   the river under the route (z 50..-58); tea gardens either side; the village of stilt houses ~z 12..-6;
//          Kaziranga grass with rhino + elephant ~z 0..-14 right bank; Kamakhya on its hill left of the route ~z -34.
// LIFE     egrets (a white flock), butterflies over the gardens, low mist, cloud shadows, rhino + elephant grazing.
// TYPES    palms / banana / bamboo / shade trees: crosses; tea bushes, pickers, grass, animals, boats: cards; houses:
//          box folds on posts; the temple: an 8-sided prism with dome slices on its lid; Nilachal: a stack of sails.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { boxFold, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { D, mound, sail, flower, speckle, pickW, cellSeed } from '../kit.js';
import { broken, mel } from '../audio.js';

const C = {
  ground: '#d1d6a0', wash: ['#c6cf92', '#d8daa8', '#bccb8a', '#d4d0a0'],
  tea: '#4f7a3e', teaMid: '#6f9448', bud: '#b4cc6e', river: '#9fb2a6', riverDeep: '#7d978e', sand: '#e6dab4', foam: '#eef0e2',
  red: '#b8382f', cream: '#f4ead2', ochre: '#c9853f', ochreDeep: '#9c5a2a', stone: '#b9a487', thatch: '#c9a464', bamboo: '#b8a25e',
  bambooDeep: '#8a7a3a', wood: '#8a5a34', woodDark: '#5c3a22', palm: '#5f7f3c', palmLight: '#9cb05c', banana: '#7a9c48',
  bananaLight: '#b0c672', bud2: '#7a2f4a', grass: '#a4a05a', grassDeep: '#7d7c3e', plume: '#ece0bc', rhino: '#7f7b74',
  rhinoDeep: '#5f5b55', elephant: '#8c8781', saree: ['#b8382f', '#d9a33a', '#c75a8a', '#3f7f86'], skin: '#a8714a', ink: '#2e2a14',
  hill: '#7c9a5a', areca: '#d9822e',
};

// the tea gardens: patches either side of the river, shared by the ground print and the build (seeded)
let GARDENS = null;
function gardens(W) {
  if (GARDENS) return GARDENS;
  const r = P2.rng(4401), out = [];
  for (let z = 44; z > -54; z -= 10 + r() * 5) for (const s of [-1, 1]) {
    if (r() < 0.3) continue;
    const off = s * (9 + r() * 13), x = W.laneX(z) + off, w = 9 + r() * 6, d = 6 + r() * 3, a = (r() - 0.5) * 0.5;
    if ((z < 6 && z > -16 && s > 0) || (z < -24 && z > -46 && s < 0)) continue;     // Kaziranga's grass and Nilachal stay open
    if (out.some((f) => Math.hypot(f.x - x, f.z - z) < (f.w + w) * 0.5)) continue;
    out.push({ x, z, w, d, a });
  }
  return (GARDENS = out);
}
const KAMAKHYA = { z: -35, dx: -10.5 };
const KAZ = { z: -6, dx: 13 };

// ---- prints -------------------------------------------------------------------------------------------------------
const paintTeaBush = (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(C.tea, 0.1), P2.shade(C.tea, -0.16), 0.5); P.felt(0.7);
  // rows of glossy leaves, then the new flush (two leaves and a bud) along the clipped top: the accent
  P.layer((g) => { for (let k = 0; k < 16; k++) { g.fillStyle = k % 3 ? C.teaMid : P2.shade(C.tea, 0.18); P2.fillLeaf(g, box.x0 + box.w * (0.04 + (k % 8) * 0.13), box.h * (0.25 + Math.floor(k / 8) * 0.3), box.w * 0.13, Math.PI / 2 + (r() - 0.5) * 1.6, 0.42); } }, C.teaMid, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = C.bud; for (let k = 0; k < 9; k++) { const x = box.x0 + box.w * (0.08 + k * 0.105); P2.fillLeaf(g, x, box.h * 0.84, box.h * 0.3, Math.PI / 2 - 0.35, 0.4); P2.fillLeaf(g, x + 0.05, box.h * 0.84, box.h * 0.26, Math.PI / 2 + 0.4, 0.4); } }, C.bud, { lip: 0.7 });
  P.innerShade(P2.shade(C.tea, -0.6), { alpha: 0.35, blurPx: 7 });
};
const paintCrown = (col, accents, { leaves = 14, fruit = null } = {}) => (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(col, 0.12), P2.shade(col, -0.14), 0.6); P.felt(0.8);
  P.layer((g) => { for (let k = 0; k < leaves; k++) { g.fillStyle = accents[k % accents.length]; const a = r() * 6.28, rr = Math.sqrt(r()) * 0.85; P2.fillLeaf(g, Math.cos(a) * box.w * 0.42 * rr, box.y1 - box.h * 0.5 + Math.sin(a) * box.h * 0.38 * rr, box.w * 0.15, a, 0.36); } }, accents[0], { lip: 0.7 });
  if (fruit) P.layer((g) => { g.fillStyle = fruit; for (let k = 0; k < 7; k++) D.ell(g, (r() - 0.5) * box.w * 0.6, box.y1 - box.h * (0.3 + r() * 0.4), box.w * 0.035, box.w * 0.035); }, fruit, { lip: 0.6 });
  P.innerShade(P2.shade(col, -0.55), { alpha: 0.3, blurPx: 9 });
};
const paintWeave = (wall, { door = false, window = true, gamosa = true } = {}) => (P) => {
  const { box, g } = P;
  P.gradient(P2.shade(wall, 0.08), P2.shade(wall, -0.12), 0.5); P.felt(0.5);
  P.draw(() => { g.strokeStyle = P2.rgba(P2.shade(wall, -0.35), 0.45); g.lineWidth = 0.06; for (let x = box.x0 - box.h; x < box.x1; x += 0.32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + box.h, box.h); g.stroke(); g.beginPath(); g.moveTo(x + box.h, 0); g.lineTo(x, box.h); g.stroke(); } });   // the bamboo weave
  P.layer((g2) => { g2.fillStyle = C.bambooDeep; D.rect(g2, box.x0 - 0.1, -0.05, box.w + 0.2, 0.22); D.rect(g2, box.x0 - 0.1, box.h - 0.2, box.w + 0.2, 0.22); D.rect(g2, box.x0, 0, 0.18, box.h); D.rect(g2, box.x1 - 0.18, 0, 0.18, box.h); }, C.bambooDeep, { lip: 0.7 });
  if (window) {
    const cx = door ? box.x0 + box.w * 0.72 : (box.x0 + box.x1) / 2, cy = box.h * 0.55;
    P.layer((g2) => { g2.fillStyle = C.woodDark; D.rect(g2, cx - 0.42, cy - 0.38, 0.84, 0.76, 0.05); }, C.woodDark, { lip: 0.6 });
    P.layer((g2) => { g2.fillStyle = '#ffc45a'; D.rect(g2, cx - 0.3, cy - 0.26, 0.6, 0.52, 0.04); }, '#ffc45a', { lip: 0, shadow: 0.6 });
    P.glow((g2) => { g2.fillStyle = '#fff'; D.rect(g2, cx - 0.3, cy - 0.26, 0.6, 0.52, 0.04); });
  }
  if (door) P.layer((g2) => { g2.fillStyle = C.wood; D.rect(g2, box.x0 + box.w * 0.22, 0.05, 0.8, box.h * 0.78, 0.06); }, C.wood, { lip: 0.8 });
  // a gamosa (white cloth, red border and woven motifs) hung along the front: the accent
  if (gamosa) {
    P.layer((g2) => { g2.fillStyle = C.cream; D.rect(g2, box.x0 + box.w * 0.15, box.h - 0.75, box.w * 0.7, 0.5, 0.03); }, C.cream, { lip: 0.7 });
    P.draw((g2) => { g2.fillStyle = C.red; D.rect(g2, box.x0 + box.w * 0.15, box.h - 0.75, box.w * 0.7, 0.1); D.rect(g2, box.x0 + box.w * 0.15, box.h - 0.35, box.w * 0.7, 0.1); for (let x = box.x0 + box.w * 0.2; x < box.x0 + box.w * 0.82; x += 0.4) { g2.beginPath(); g2.moveTo(x, box.h - 0.5); g2.lineTo(x + 0.1, box.h - 0.42); g2.lineTo(x + 0.2, box.h - 0.5); g2.lineTo(x + 0.1, box.h - 0.58); g2.fill(); } });
  }
  P.innerShade(P2.shade(wall, -0.5), { alpha: 0.22, blurPx: 9 });
};
const paintThatch = (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.thatch, 0.12), P2.shade(C.thatch, -0.14), 0.5);
  for (let k = 0; k < 4; k++) {
    const y = box.y0 + box.h * (k / 4);
    P.layer((g) => { g.fillStyle = P2.shade(C.thatch, k % 2 ? 0.08 : -0.06); g.beginPath(); g.moveTo(box.x0 - 0.2, y); for (let x = box.x0 - 0.2; x <= box.x1 + 0.2; x += 0.25) g.lineTo(x, y + box.h * 0.27 + Math.sin(x * 7 + k) * 0.05); g.lineTo(box.x1 + 0.2, y); g.fill(); }, C.thatch, { lip: 0.7 });
  }
  P.marks('hatch', { color: P2.shade(C.thatch, -0.4), alpha: 0.45, size: 0.05, angle: 1.45 });
  P.innerShade(P2.shade(C.thatch, -0.55), { alpha: 0.25, blurPx: 8 });
};
const paintStoneTemple = (variant) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.ochre, 0.12), P2.shade(C.ochre, -0.1), 0.5); P.felt(0.6);
  P.layer((g) => { g.fillStyle = C.stone; D.rect(g, box.x0 - 0.1, -0.05, box.w + 0.2, 0.6, 0.04); }, C.stone, { lip: 0.7 });
  // carved friezes: two bands of niches and lotus scallops
  for (const y of [box.h * 0.45, box.h * 0.82]) {
    P.layer((g) => { g.fillStyle = C.ochreDeep; D.rect(g, box.x0 - 0.1, y - 0.18, box.w + 0.2, 0.36); }, C.ochreDeep, { lip: 0.7 });
    P.layer((g) => { g.fillStyle = C.cream; for (let x = box.x0 + 0.2; x < box.x1 - 0.1; x += 0.5) { g.beginPath(); g.arc(x, y - 0.12, 0.17, 0, Math.PI); g.fill(); } }, C.cream, { lip: 0.6 });
  }
  if (variant === 0) {
    const cx = (box.x0 + box.x1) / 2;
    P.layer((g) => { g.fillStyle = C.ochreDeep; g.beginPath(); g.moveTo(cx - 0.55, 0); g.lineTo(cx - 0.55, 1.4); g.arc(cx, 1.4, 0.55, Math.PI, 0); g.lineTo(cx + 0.55, 0); g.fill(); }, C.ochreDeep, { lip: 0.8 });
    P.layer((g) => { g.fillStyle = C.red; g.beginPath(); g.moveTo(cx - 0.36, 0); g.lineTo(cx - 0.36, 1.35); g.arc(cx, 1.35, 0.36, Math.PI, 0); g.lineTo(cx + 0.36, 0); g.fill(); }, C.red, { lip: 0.6 });
    P.glow((g) => { g.fillStyle = '#fff'; D.ell(g, cx, 0.7, 0.12, 0.18); });
  }
  P.innerShade(P2.shade(C.ochre, -0.55), { alpha: 0.25, blurPx: 10 });
};
// the beehive dome: horizontal ribbed rings stepping in to a point, each ring a glued band
const paintBeehive = (shadeK) => (P) => {
  const { box } = P, col = P2.shade('#d99a52', shadeK);
  P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.14), 0.5); P.felt(0.6);
  for (let k = 0; k < 7; k++) {
    const y = box.h * (k / 7);
    P.layer((g) => { g.fillStyle = k % 2 ? P2.shade(col, -0.12) : P2.shade(col, 0.08); D.rect(g, box.x0 - 0.2, y + box.h * 0.02, box.w + 0.4, box.h * 0.09, 0.05); }, col, { lip: 0.7 });
  }
  P.layer((g) => { g.fillStyle = C.cream; for (let k = 0; k < 6; k++) { const y = box.h * (0.12 + k * 0.142); g.beginPath(); g.arc(0, y, 0.12, 0, 7); g.fill(); } }, C.cream, { lip: 0.6 });
  P.innerShade(P2.shade(col, -0.55), { alpha: 0.3, blurPx: 10 });
};

// ---- the kinds (maker(r) -> [pts, paint]) ---------------------------------------------------------------------------
const K = {
  teaBush: (r) => { const w = 2.6 + r() * 0.8; return [P2.roughen(mound(r, w, 1.15, 9, 0.08), r), paintTeaBush]; },
  picker: (r) => { const sc = C.saree[Math.floor(r() * 4)]; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#c79a54'); D.poly(g, [[-0.55, 1.0], [-0.05, 1.0], [0.0, 2.3], [-0.75, 2.25]]);                // the conical basket on her back
    g.fillStyle = ink(P2.shade('#c79a54', -0.3), 'print'); for (let k = 0; k < 4; k++) D.rect(g, -0.7 + k * 0.03, 1.2 + k * 0.28, 0.65 - k * 0.04, 0.05);
    g.fillStyle = ink(sc); D.poly(g, [[-0.35, 0], [0.45, 0], [0.3, 1.55], [-0.2, 1.55]]);                         // the mekhela-sador
    g.fillStyle = ink(C.cream, 'print'); D.rect(g, -0.35, 0.1, 0.8, 0.12); D.rect(g, -0.22, 1.3, 0.5, 0.08);
    g.fillStyle = ink(C.skin); D.ell(g, 0.05, 1.85, 0.25, 0.28); D.poly(g, [[0.25, 1.35], [0.75, 1.0], [0.82, 1.1], [0.32, 1.5]]);   // head, the plucking arm
    g.fillStyle = ink('#2a1a12'); D.ell(g, -0.05, 1.98, 0.27, 0.2);
    g.fillStyle = ink(C.bud); D.ell(g, 0.85, 1.05, 0.12, 0.08);
  }, { w: 2.2, h: 2.5, name: 'tea picker' }); },
  shade: (r) => { const h = 7.2 + r() * 1.2; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodDark); P2.fillLimb(g, 0, 0, 0.1, h * 0.5, 0, h * 0.78, 0.42, 0.22); P2.fillLimb(g, 0, h * 0.62, -1, h * 0.75, -1.8, h * 0.83, 0.2, 0.1); P2.fillLimb(g, 0, h * 0.66, 1.1, h * 0.76, 1.9, h * 0.84, 0.2, 0.1);
    g.fillStyle = ink('#6d8c46'); D.ell(g, 0, h * 0.88, 3.0, 0.75); D.ell(g, -1.4, h * 0.84, 1.4, 0.55); D.ell(g, 1.5, h * 0.85, 1.4, 0.55);   // the flat umbrella crown of a shade tree
    g.fillStyle = ink(C.palmLight, 'print'); for (let k = 0; k < 9; k++) D.ell(g, -2.4 + k * 0.6, h * 0.9 + Math.sin(k * 2) * 0.2, 0.22, 0.14);
  }, { w: 6.4, h: h + 0.8, name: 'shade tree' }); },
  areca: (r) => { const h = 8.4 + r() * 1.2, lean = (r() - 0.5) * 0.5; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#9a8a6a'); P2.fillLimb(g, 0, 0, lean * 0.4, h * 0.5, lean, h, 0.34, 0.24);
    g.fillStyle = ink('#7a6c50', 'print'); for (let k = 1; k < 14; k++) { const [x, y] = P2.limbPoint(0, 0, lean * 0.4, h * 0.5, lean, h, k / 14); D.rect(g, x - 0.17, y, 0.34, 0.05); }
    g.fillStyle = ink(C.areca); for (let k = 0; k < 6; k++) D.ell(g, lean - 0.25 + (k % 3) * 0.2, h - 0.35 - Math.floor(k / 3) * 0.2, 0.12, 0.12);   // the nuts
    for (let k = 0; k < 7; k++) { const a = Math.PI * (0.08 + 0.84 * k / 6); g.fillStyle = ink(k % 2 ? C.palm : C.palmLight); P2.fillLeaf(g, lean, h, 1.9, a + (Math.cos(a) > 0 ? -0.4 : 0.4), 0.24); }
  }, { w: 4.4, h: h + 1.9, name: 'areca' }); },
  banana: () => P2.drawnPiece((g, ink) => {
    const rr = P2.rng(23);
    g.fillStyle = ink('#8a9a52'); D.rect(g, -0.28, 0, 0.56, 2.4, 0.1);
    for (let k = 0; k < 6; k++) { const a = Math.PI * (0.12 + 0.76 * k / 5) + (rr() - 0.5) * 0.15; g.fillStyle = ink(k % 2 ? C.banana : C.bananaLight); P2.fillLeaf(g, 0, 2.3, 2.6, a, 0.36); }
    g.fillStyle = ink(C.bud2); D.ell(g, 0.5, 1.9, 0.22, 0.34);                                                   // the purple flower bud
    g.fillStyle = ink('#c9c36a'); for (let k = 0; k < 4; k++) D.ell(g, 0.4 + k * 0.06, 2.25 + k * 0.12, 0.2, 0.08, 0.4);
    g.fillStyle = ink(P2.shade(C.banana, -0.35), 'print'); for (let k = 0; k < 6; k++) { const a = Math.PI * (0.12 + 0.76 * k / 5); D.rect(g, Math.cos(a) * 0.9 - 0.02, 2.3 + Math.sin(a) * 0.9, 0.05, 0.05); }
  }, { w: 5.4, h: 5.0, name: 'banana' }),
  bamboo: (r) => { const h = 6.6 + r() * 1.4; return P2.drawnPiece((g, ink) => {
    const rr = P2.rng(31);
    g.fillStyle = ink('#7f8a46'); D.ell(g, 0, 0.35, 1.55, 0.42);                                               // the clump's leafy base joins the culms
    for (let k = 0; k < 6; k++) { const x = -1.1 + k * 0.44, top = h * (0.8 + rr() * 0.2), lean = (k - 2.5) * 0.18; g.fillStyle = ink(k % 2 ? C.bamboo : P2.shade(C.bamboo, 0.12)); P2.fillLimb(g, x, 0, x + lean * 0.3, top * 0.5, x + lean, top, 0.26, 0.16);
      g.fillStyle = ink(C.bambooDeep, 'print'); for (let j = 1; j < 6; j++) { const [px, py] = P2.limbPoint(x, 0, x + lean * 0.3, top * 0.5, x + lean, top, j / 6); D.rect(g, px - 0.14, py, 0.28, 0.06); } }
    for (let k = 0; k < 14; k++) { const ci = k % 6, cx = -1.1 + ci * 0.44 + (ci - 2.5) * 0.18 * 0.6, cy = h * (0.5 + Math.floor(k / 6) * 0.17) + rr() * 0.3; g.fillStyle = ink(k % 2 ? '#7f9a4a' : '#a4b860'); P2.fillLeaf(g, cx, cy, 1.25, Math.PI * (ci < 3 ? 0.82 : 0.18) + (rr() - 0.5) * 0.3, 0.3); }
  }, { w: 6.4, h: h + 1.6, name: 'bamboo' }); },
  grass: (r) => { const w = 3 + r(); return [P2.shape.mound(r, { w, h: 2.6 + r() * 0.8, lobes: 9, depth: 0.55 }), (P) => { const { box } = P; P.gradient(P2.shade(C.grass, 0.12), P2.shade(C.grassDeep, -0.05), 0.5); P.felt(0.6); P.layer((g) => { g.fillStyle = P2.shade(C.grass, 0.16); for (let k = 0; k < 9; k++) P2.fillLeaf(g, box.x0 + box.w * (0.08 + k * 0.105), 0.1, box.h * 0.85, Math.PI / 2 + (k - 4) * 0.12, 0.16); }, C.grass, { lip: 0.6 }); P.layer((g) => { g.fillStyle = C.plume; for (let k = 0; k < 6; k++) P2.fillLeaf(g, box.x0 + box.w * (0.12 + k * 0.15), box.h * 0.78, box.h * 0.3, Math.PI / 2 + (k - 2.5) * 0.15, 0.3); }, C.plume, { lip: 0.6 }); P.innerShade(P2.shade(C.grassDeep, -0.5), { alpha: 0.3, blurPx: 6 }); }]; },
  rhino: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.rhinoDeep); for (const x of [-0.95, -0.6, 0.55, 0.9]) D.rect(g, x - 0.17, 0, 0.34, 0.75, 0.08);
    g.fillStyle = ink(C.rhino); D.ell(g, 0, 1.05, 1.35, 0.6); D.ell(g, 1.35, 0.85, 0.55, 0.42, -0.3);
    g.fillStyle = ink(P2.shade(C.rhino, -0.15), 'print'); D.rect(g, -0.25, 0.5, 0.08, 1.1); D.rect(g, 0.6, 0.5, 0.08, 1.0); D.ell(g, -0.6, 1.1, 0.06, 0.06); D.ell(g, -0.2, 1.3, 0.06, 0.06); D.ell(g, 0.25, 1.15, 0.06, 0.06);   // the armour folds and studs
    g.fillStyle = ink(C.cream); D.poly(g, [[1.6, 1.0], [1.85, 1.0], [1.72, 1.45]]);                               // the one horn
    g.fillStyle = ink(C.rhinoDeep); D.ell(g, 1.05, 1.32, 0.12, 0.2, -0.3);
    g.fillStyle = ink('#1e1a14', 'print'); D.ell(g, 1.45, 1.02, 0.05, 0.05);
  }, { w: 4.0, h: 1.8, name: 'rhino' }),
  elephant: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(P2.shade(C.elephant, -0.15)); for (const x of [-1.0, -0.55, 0.55, 0.95]) D.rect(g, x - 0.23, 0, 0.46, 1.2, 0.1);
    g.fillStyle = ink(C.elephant); D.ell(g, 0, 1.75, 1.45, 0.85); D.ell(g, 1.4, 2.0, 0.6, 0.6); P2.fillLimb(g, 1.75, 1.8, 2.1, 1.2, 1.95, 0.35, 0.3, 0.16);
    g.fillStyle = ink(P2.shade(C.elephant, -0.1)); D.ell(g, 1.1, 2.05, 0.4, 0.55);                              // the ear
    g.fillStyle = ink(C.red); D.rect(g, -0.6, 2.0, 1.2, 0.72, 0.1);                                               // a gamosa-red cloth: the accent
    g.fillStyle = ink(C.cream, 'print'); D.rect(g, -0.6, 2.0, 1.2, 0.1); for (let k = 0; k < 4; k++) D.ell(g, -0.4 + k * 0.27, 2.4, 0.07, 0.07);
    g.fillStyle = ink(C.cream); D.poly(g, [[1.6, 1.55], [1.95, 1.35], [1.62, 1.42]]);
    g.fillStyle = ink('#1e1a14', 'print'); D.ell(g, 1.55, 2.15, 0.05, 0.05);
  }, { w: 4.6, h: 2.8, name: 'elephant' }),
  boat: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodDark); D.poly(g, [[-2.1, 0.6], [-1.5, 0.05], [1.5, 0.05], [2.1, 0.6], [1.2, 0.45], [-1.2, 0.45]]);
    g.fillStyle = ink(C.red, 'print'); D.rect(g, -1.6, 0.25, 3.2, 0.1);
    g.fillStyle = ink('#a88a50'); g.beginPath(); g.moveTo(-1.0, 0.45); g.quadraticCurveTo(0, 1.9, 1.0, 0.45); g.closePath(); g.fill();   // the woven bamboo canopy
    g.fillStyle = ink(P2.shade('#a88a50', -0.3), 'print'); for (let k = 0; k < 5; k++) D.rect(g, -0.75 + k * 0.36, 0.5, 0.06, 0.7);
    g.fillStyle = ink(C.woodDark); D.rect(g, 1.5, 0.45, 0.1, 1.5); D.poly(g, [[1.55, 1.9], [1.62, 1.9], [0.8, 0.9], [0.74, 0.95]]);   // the boatman's pole
  }, { w: 4.5, h: 2.1, name: 'country boat' }),
  gamosaLine: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.bambooDeep); D.rect(g, -1.6, 0, 0.14, 2.3); D.rect(g, 1.46, 0, 0.14, 2.3); D.rect(g, -1.6, 2.15, 3.2, 0.1);
    for (const [x, w] of [[-1.3, 1.1], [0.05, 1.15]]) { g.fillStyle = ink(C.cream); D.rect(g, x, 1.0, w, 1.2, 0.02); g.fillStyle = ink(C.red, 'print'); D.rect(g, x, 1.0, w, 0.16); D.rect(g, x, 1.75, w, 0.08); for (let k = 0; k < 3; k++) D.poly(g, [[x + 0.2 + k * 0.33, 1.4], [x + 0.32 + k * 0.33, 1.52], [x + 0.44 + k * 0.33, 1.4], [x + 0.32 + k * 0.33, 1.28]]); }
  }, { w: 3.4, h: 2.4, name: 'gamosa line' }),
  xorai: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#b8892e'); D.poly(g, [[-0.5, 0], [0.5, 0], [0.2, 0.3], [0.12, 0.9], [0.65, 1.1], [0.7, 1.25], [-0.7, 1.25], [-0.65, 1.1], [-0.12, 0.9], [-0.2, 0.3]]);
    g.fillStyle = ink('#e0b85a', 'print'); D.rect(g, -0.6, 1.12, 1.2, 0.06); D.rect(g, -0.4, 0.05, 0.8, 0.06);
    g.fillStyle = ink(C.red); D.poly(g, [[-0.35, 1.25], [0.35, 1.25], [0, 1.7]]);                               // a red cloth cone on the bell-metal stand
  }, { w: 1.6, h: 1.8, name: 'xorai' }),
  dhol: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#8a5a30'); D.rect(g, -0.55, 0.05, 1.1, 0.8, 0.3);
    g.fillStyle = ink(C.cream); D.ell(g, -0.55, 0.45, 0.14, 0.4); D.ell(g, 0.55, 0.45, 0.14, 0.4);
    g.fillStyle = ink(C.red, 'print'); for (let k = 0; k < 5; k++) D.poly(g, [[-0.45 + k * 0.22, 0.1], [-0.34 + k * 0.22, 0.8], [-0.3 + k * 0.22, 0.8], [-0.41 + k * 0.22, 0.1]]);
  }, { w: 1.5, h: 1.0, name: 'dhol' }),
  fern: (r) => [P2.shape.mound(r, { w: 2.2, h: 1.3, lobes: 8, depth: 0.45 }), (P) => { P.gradient(P2.shade('#6f9448', 0.14), P2.shade('#4f7a3e', -0.1), 0.5); P.layer((g) => { g.fillStyle = '#a8c46a'; for (let k = 0; k < 6; k++) P2.fillLeaf(g, P.box.x0 + P.box.w * (0.1 + k * 0.16), 0.1, 0.9, Math.PI / 2 + (k - 2.5) * 0.3, 0.26); }, '#a8c46a', { lip: 0.6 }); P.innerShade('#25300e', { alpha: 0.3, blurPx: 6 }); }],
  lily: (r) => [P2.roughen(mound(r, 2.4, 0.8, 6, 0.2), r), (P) => { P.gradient(P2.shade('#5f8a5a', 0.1), P2.shade('#5f8a5a', -0.1), 0.5); P.layer((g) => { for (let k = 0; k < 5; k++) flower(g, P.box.x0 + P.box.w * (0.12 + k * 0.19), 0.55, 0.13, '#b9a2d4', '#e9c94a'); }, '#b9a2d4', { lip: 0.6 }); }],   // water hyacinth at the bank
};

// a bamboo stilt house: a box fold raised on a front and a back card of posts and a ladder, one hinge
function changGhar(W, x, z, i) {
  const { H } = W, dims = { w: 4.4 + (i % 2) * 0.6, d: 3.2, wallH: 2.2, roofH: 2.0 }, lift = 1.5;
  const house = boxFold({ ...dims, overhang: 0.4, paper: H.paper, seed: 4500 + i * 17, print: H.cardOpts(x, z),
    paints: { front: paintWeave(i % 2 ? '#d8c48a' : '#cdb57a', { door: true, gamosa: i % 3 !== 2 }), gable: paintWeave('#c9b278', { window: i % 2 === 0, gamosa: false }), roof: paintThatch } });
  house.position.y = lift;
  const posts = (w) => P2.fromDrawing((g) => { const n = 4; for (let k = 0; k <= n; k++) D.rect(g, -w / 2 + k * (w - 0.24) / n, 0, 0.24, lift + 0.1); D.rect(g, -w / 2, lift - 0.25, w, 0.25); }, { w: w + 0.2, h: lift + 0.2, name: 'stilts' });
  const woodPaint = (P) => { P.gradient(P2.shade(C.bambooDeep, 0.15), P2.shade(C.bambooDeep, -0.1), 0.5); P.marks('hatch', { color: P2.shade(C.bambooDeep, -0.4), alpha: 0.4, size: 0.05, angle: 1.5 }); };
  const front = W.card(posts(dims.w), woodPaint, 4600 + i); front.position.z = 0.1;
  const back = W.card(posts(dims.w), woodPaint, 4610 + i); back.position.z = -dims.d + 0.1;
  const ladder = W.card(P2.fromDrawing((g) => { D.rect(g, -0.35, 0, 0.12, lift + 0.3); D.rect(g, 0.23, 0, 0.12, lift + 0.3); for (let k = 0; k < 4; k++) D.rect(g, -0.35, 0.25 + k * 0.38, 0.7, 0.1); }, { w: 0.8, h: lift + 0.4, name: 'ladder' }), woodPaint, 4620 + i);
  ladder.position.set(-dims.w * 0.22, 0, 0.6); ladder.rotation.x = -0.35;
  const g = new H.THREE.Group(); g.add(back, house, front, ladder);
  g.userData.follow = (p) => house.userData.follow(p);
  return W.node(g, x, z, { height: dims.wallH + dims.roofH + lift, yaw: W.yawFor(x, z) + (i % 2 ? 0.35 : -0.3), solid: 2.6 });
}

// Kamakhya: an 8-sided carved stone drum with the beehive dome on its lid (parallel slices), a kalash and red flag on
// top, and a smaller pyramid-roofed porch in front
function kamakhya(W, x, z) {
  const { H } = W, R = 2.7, Hd = 3.2;
  const base = prismFold(P2.shape.ngon(8, R), { h: Hd, roof: 'flat', center: true, paper: H.paper, seed: 4701, print: H.cardOpts(x, z),
    paints: { wall: [paintStoneTemple(0), paintStoneTemple(1), paintStoneTemple(2), paintStoneTemple(1)], roof: (P) => { P.gradient(P2.shade(C.stone, 0.1), P2.shade(C.stone, -0.1), 0.5); P.marks('brick', { color: P2.shade(C.stone, -0.4), alpha: 0.4, size: 0.12 }); } } });
  const top = base.userData.top, n = 5, DR = R * 0.82, DH = 5.4;
  for (let k = 0; k < n; k++) {
    const d = -DR + (2 * k + 1) * DR / n, kk = Math.sqrt(Math.max(0, 1 - (d / DR) ** 2)), w = DR * kk, hh = DH * (0.35 + 0.65 * kk), pts = [];
    for (let s = 0; s <= 22; s++) { const t = s / 22, a = Math.PI * t; const ex = Math.cos(a), ey = Math.sin(a); pts.push([-ex * w * (1 + 0.06 * Math.sin(t * Math.PI * 7)), Math.pow(ey, 0.75) * hh]); }
    const slice = W.card(pts, paintBeehive(-0.14 + k * 0.07), 4710 + k);
    slice.position.set(0, 0, d); top.add(slice);
  }
  const fin = W.card(P2.fromDrawing((g) => { D.rect(g, -0.08, 0, 0.16, 1.9); D.ell(g, 0, 0.35, 0.3, 0.26); D.poly(g, [[0.08, 1.9], [0.95, 1.65], [0.08, 1.35]]); }, { w: 2.1, h: 2.0, name: 'kalash and flag' }),
    (P) => { const { g } = P; P.fill('#c99a3a'); P.draw(() => { g.fillStyle = C.red; g.beginPath(); g.moveTo(0.08, 1.9); g.lineTo(0.95, 1.65); g.lineTo(0.08, 1.35); g.fill(); }); }, 4730);
  fin.position.set(0, DH - 0.25, 0.05); top.add(fin);
  const g = new H.THREE.Group(); g.add(base);
  g.userData.follow = (p) => base.userData.follow(p);
  const h = W.node(g, x, z, { height: Hd + DH + 1.8, yaw: W.yawFor(x, z) + 0.2, solid: 3.2 });
  H.glowing(h.group);
  return h;
}

export default {
  id: 'assam', name: 'Assam', short: 'Assam',
  line: "Down the Brahmaputra, over tea gardens and stilt houses, past Kaziranga's rhinos to Kamakhya on its hill.",
  town: 'Guwahati',
  stamp: { color: '#3f7a5a', svg: '<svg viewBox="0 0 20 24"><path d="M3 21h14v-2H3z" fill="#f4ead2"/><path d="M5 19c0-6 2-11 5-13 3 2 5 7 5 13z" fill="#f4ead2"/><path d="M10 6V2l4 1.5L10 5" fill="#e9a08f"/></svg>' },
  ground: C.ground, wash: C.wash,
  light: { key: '#ffe6c2', ki: 2.9, fill: '#dfe0c8', fi: 0.85, sky: '#f4f2dc', skyG: '#9aa47a', si: 0.48, leak: '#5f6a34',
    post: { haze: '#c4cba0', shadowTint: '#25280e', aoTint: '#3a3c18', greenDesat: 0.16, saturation: 0.97, exposure: 0.82 } },
  alt: 8.6,

  paintGround(t, W, span) {
    const { g, ppu, X, Z, rnd, torn, band, ribbon, drifts } = t;
    // the tea gardens: torn patches of clipped rows (each row a chain of round bush tops, two greens), shade paths
    for (const f of gardens(W)) {
      const ca = Math.cos(f.a), sa = Math.sin(f.a), at = (u, v) => [f.x + u * ca - v * sa, f.z + u * sa + v * ca];
      torn([[-f.w / 2, -f.d / 2], [f.w / 2, -f.d / 2], [f.w / 2, f.d / 2], [-f.w / 2, f.d / 2]].map(([u, v]) => at(u, v)), P2.rgba('#b9c78a', 0.9));
      for (let v = -f.d / 2 + 0.55; v < f.d / 2 - 0.3; v += 0.85) {
        for (let u = -f.w / 2 + 0.5; u < f.w / 2 - 0.4; u += 0.42) {
          const [x, z] = at(u + Math.sin(v * 3) * 0.1, v + Math.sin(u * 2.1) * 0.08);
          g.fillStyle = rnd() < 0.75 ? P2.rgba(C.tea, 0.7) : P2.rgba(C.teaMid, 0.75); g.beginPath(); g.arc(X(x), Z(z), 0.3 * ppu, 0, 7); g.fill();
          if (rnd() < 0.3) { g.fillStyle = P2.rgba(C.bud, 0.85); g.beginPath(); g.arc(X(x) - 0.08 * ppu, Z(z) - 0.12 * ppu, 0.09 * ppu, 0, 7); g.fill(); }
        }
      }
    }
    // the Brahmaputra under the route: a torn pale bank, the silty water, a deeper channel, sandbars and ripples
    const z0 = span.zFar - 4, z1 = span.zNear + 4;
    torn(band(W.laneX, (z) => 4.6 + Math.sin(z * 0.3) * 0.5, z0, z1), '#e9e0c0');
    torn(band(W.laneX, (z) => 3.8 + Math.sin(z * 0.27 + 1) * 0.45, z0, z1), C.river, 'rgba(250,246,230,0.4)');
    ribbon((z) => W.laneX(z) + Math.sin(z * 0.2) * 1.1, 1.6, P2.rgba(C.riverDeep, 0.5), z0, z1, 0.3);
    for (let z = z1 - 6; z > z0 + 4; z -= 11 + rnd() * 6) {   // sandbars: torn pale islands mid-river
      const x = W.laneX(z) + (rnd() - 0.5) * 3, l = 2.6 + rnd() * 2.4, w = 0.6 + rnd() * 0.5, pts = [];
      for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; pts.push([x + Math.sin(a) * w * (1 + 0.15 * Math.sin(a * 3)), z + Math.cos(a) * l]); }
      torn(pts, P2.rgba(C.sand, 0.95), 'rgba(255,250,236,0.6)');
    }
    for (let k = 0, n = Math.round(3 * (z1 - z0)); k < n; k++) {
      const z = z0 + rnd() * (z1 - z0), x = W.laneX(z) + (rnd() - 0.5) * 6.4, l = (0.5 + rnd() * 0.9) * ppu;
      g.strokeStyle = k % 3 ? P2.rgba(C.foam, 0.75) : P2.rgba(C.riverDeep, 0.6); g.lineWidth = 0.1 * ppu;
      g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.quadraticCurveTo(X(x), Z(z) - 0.1 * ppu, X(x) + l / 2, Z(z)); g.stroke();
    }
    // Kaziranga: tall-grass country printed in tawny drifts on the right bank
    { const zc = KAZ.z, xc = W.laneX(zc) + KAZ.dx, pts = []; for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2; pts.push([xc + Math.cos(a) * 10 * (1 + 0.1 * Math.sin(a * 4)), zc + Math.sin(a) * 9]); } torn(pts, P2.rgba('#c9c086', 0.85)); }
    // Nilachal hill's foot: a darker green patch under the temple
    { const zc = KAMAKHYA.z, xc = W.laneX(zc) + KAMAKHYA.dx, pts = []; for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2; pts.push([xc + Math.cos(a) * 9 * (1 + 0.08 * Math.sin(a * 5)), zc + Math.sin(a) * 7]); } torn(pts, P2.rgba('#a9b878', 0.85)); }
    drifts((x, y) => {
      if (rnd() < 0.7) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#6f8a48' : '#8fa25a', 0.7); g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 3, y - 5 - rnd() * 5); g.stroke(); }
      else flower(g, x, y, 1.5, rnd() < 0.5 ? C.cream : '#e9c94a', null);
    }, { n: 30000 });
  },

  *build(W, span) {
    const { H, routeX, laneX } = W;
    const S = {};
    for (const [k, n, cross] of [['teaBush', 4, false], ['picker', 3, false], ['shade', 3, false], ['areca', 3, true], ['banana', 2, true], ['bamboo', 3, true], ['grass', 3, false], ['rhino', 1, false], ['elephant', 1, false], ['boat', 1, false], ['gamosaLine', 1, false], ['xorai', 1, false], ['dhol', 1, false], ['fern', 3, false], ['lily', 2, false]]) { S[k] = W.stamp(K[k], n, { cross, salt: 4400 + k.length * 13 + n }); yield; }
    const wet = (x, z) => W.laneDist(x, z) < 5.2;                    // the river and its bank: nothing stands there
    const ok = (x, z, m = 0) => W.free(x, z, m) && !wet(x, z) && z < span.zNear - 1 && z > span.zFar + 2;

    // the landmark: Kamakhya on Nilachal hill, the hill as nested green sails behind it
    {
      const z = KAMAKHYA.z, x = laneX(z) + KAMAKHYA.dx;
      const r = P2.rng(4777);
      H.stack(x - 1, z - 3.2, [0, 1, 2].map((k) => ({ pts: P2.roughen(sail(15 - k * 2.2, 6.5 - k * 1.5, { lean: k % 2 ? 0.15 : -0.1, r }), r), d: k * 0.7, dx: (k - 1) * 0.8,
        paint: (P) => { const c = P2.shade(C.hill, -0.18 + k * 0.11); P.gradient(P2.shade(c, 0.08), P2.shade(c, -0.1), 0.5); P.felt(0.6); P.layer((g) => { for (let q = 0; q < 8; q++) { g.fillStyle = q % 3 ? P2.shade(C.tea, 0.05 * k) : C.palmLight; D.ell(g, P.box.x0 + P.box.w * (0.1 + q * 0.11), P.box.h * (0.25 + 0.25 * Math.sin(q * 1.7) ** 2), 0.55, 0.42); } }, C.tea, { lip: 0.6 }); } })), { yaw: W.yawFor(x, z), solid: 4 });
      yield;
      const h = kamakhya(W, x, z);
      W.landmark({ x, z, hinge: h, burst: [C.red, C.cream, '#e9a83a', '#d9798c'] });
      W.mark(x, z, 7.5);
      W.put(K.xorai(), x + 3.6, z + 3.2, {}); W.put(K.gamosaLine(), x - 3.8, z + 3.4, {});
      yield;
    }
    // the village of stilt houses either side of the river, each with a small scene at its door
    const homes = [[14, -9.5], [9, 10], [3, -11], [-2, 9.5], [21, 10.5]];
    for (const [i, [z, off]] of homes.entries()) {
      const x = laneX(z) + off;
      changGhar(W, x, z, i); W.mark(x, z, 4.2);
      const sx = x + Math.sign(off) * 3.2, sz = z + 2.6;
      W.group(sx, sz, [['banana', 'dhol', 'fern'], ['gamosaLine', 'fern'], ['xorai', 'banana', 'fern'], ['dhol', 'lily'], ['banana', 'gamosaLine']][i], S, 0.8, { sway: ['fern', 'banana'] }); W.mark(sx, sz, 2.4);
      yield;
    }
    // Kaziranga's corner: tall elephant grass, a rhino and an elephant
    {
      const z = KAZ.z, x = laneX(z) + KAZ.dx;
      const rh = W.place(S.rhino, x - 1.5, z + 1.5, { scale: 1.1 }), el = W.place(S.elephant, x + 4, z - 2.5, { scale: 1.15 });
      this._critters = [[rh, 'graze'], [el, 'graze']];
      for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28, gx = x + Math.cos(a) * (5 + (k % 3)), gz = z + Math.sin(a) * 5; if (ok(gx, gz, 0.5)) W.place(S.grass, gx, gz, { sway: 0.7, scale: 0.9 + (k % 3) * 0.12 }); }
      W.mark(x, z, 8); yield;
    }
    // boats on the river
    for (const [z, dx] of [[30, 1.6], [6, -1.8], [-20, 1.4], [-47, -1.5]]) { W.place(S.boat, laneX(z) + dx, z, { yaw: W.yawFor(laneX(z), z) + (dx > 0 ? 0.3 : -0.3), scale: 0.9 }); }
    // water hyacinth along the banks
    for (let z = span.zNear - 6; z > span.zFar + 3; z -= 5.5) for (const s of [-1, 1]) { const x = laneX(z) + s * (5.6 + Math.sin(z) * 0.4); if (W.free(x, z, 0)) W.place(S.lily, x, z, { scale: 0.75, sway: 0.4 }); }
    yield;
    // pickers and tea bushes in the gardens, shade trees standing over them
    for (const f of gardens(W)) {
      const r = P2.rng(cellSeed(f.x, f.z, 41)), ca = Math.cos(f.a), sa = Math.sin(f.a), at = (u, v) => [f.x + u * ca - v * sa, f.z + u * sa + v * ca];
      for (let k = 0; k < 6; k++) { const [x, z] = at((r() - 0.5) * (f.w - 2), (r() - 0.5) * (f.d - 1.5)); if (ok(x, z, 0)) W.place(S.teaBush, x, z, { r, scale: 0.9 + r() * 0.2 }); }
      for (let k = 0; k < 2; k++) { const [x, z] = at((r() - 0.5) * (f.w - 3), (r() - 0.5) * (f.d - 2)); if (ok(x, z, 0.2)) W.place(S.picker, x, z, { r }); }
      { const [x, z] = at((r() - 0.5) * f.w * 0.6, -f.d * 0.3); if (ok(x, z, 3.6)) W.place(S.shade, x, z, { sway: 0.4, r }); }
      W.mark(f.x, f.z, Math.min(f.w, f.d) * 0.4);
      yield;
    }
    // the fill: a slow noise decides groves (areca, banana, bamboo), groups (middle) and clearings (low)
    const ph = [0.9, 2.3, 4.1, 1.6];
    const lush = (x, z) => 0.5 + 0.25 * Math.sin(x * 0.12 + ph[0]) * Math.sin(z * 0.13 + ph[1]) + 0.15 * Math.sin(x * 0.2 + z * 0.15 + ph[2]) + 0.1 * Math.sin(x * 0.05 - z * 0.3 + ph[3]);
    const placed = [], trees = [];
    const KINDS = [['teaBush', 3], ['fern', 3], ['banana', 2], ['picker', 1], ['grass', 1.5], ['lily', 0.6], ['dhol', 0.5], ['xorai', 0.4]];
    for (let gz = span.zNear - 4; gz >= span.zFar + 2; gz -= 3.3) {
      for (let gx = -36; gx <= 36; gx += 3.3) {
        const r = P2.rng(cellSeed(gx, gz, 4423)), x = routeX(gz) + gx + (r() - 0.5) * 2.6, z = gz + (r() - 0.5) * 2.6, l = lush(x, z);
        if (l < 0.3 || !ok(x, z, 0.6) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 3.1)) continue;
        placed.push([x, z]);
        if (l > 0.56 && ok(x, z, 3.6) && trees.every(([tx, tz]) => Math.hypot(x - tx, z - tz) > 4.4)) {
          trees.push([x, z]);
          const k = pickW(r, [['areca', 3], ['bamboo', 2.5], ['banana', 2], ['shade', 1.2]]);
          W.place(S[k], x, z, { cross: k !== 'shade', sway: k === 'bamboo' ? 0.8 : 0.5, scale: 0.9 + r() * 0.2, r });
        } else {
          const n = 2 + Math.floor(r() * 3), kinds = [];
          for (let guard = 0; kinds.length < n && guard < 40; guard++) { const k = pickW(r, KINDS); if (!kinds.includes(k)) kinds.push(k); }
          W.group(x, z, kinds, S, 0.95, { sway: ['fern', 'banana', 'grass'] });
        }
      }
      yield;
    }
    // low ferns between the groups
    for (let gz = span.zNear - 4; gz >= span.zFar + 2; gz -= 2.4) {
      for (let gx = -34; gx <= 34; gx += 2.4) {
        const r = P2.rng(cellSeed(gx, gz, 4431)), x = routeX(gz) + gx + (r() - 0.5) * 1.6, z = gz + (r() - 0.5) * 1.6;
        if (lush(x, z) < 0.42 || r() < 0.4 || !ok(x, z, 0.2) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 2.2)) continue;
        placed.push([x, z]); W.place(S.fern, x, z, { scale: 0.6 + r() * 0.3, sway: 0.5, r });
      }
      yield;
    }
  },

  life(L, W) {
    const kinds = [
      L.flock({ size: 6, height: 3.4, colors: ['#f6f3ea', '#ece8dc'], every: 16 }),                      // egrets
      L.flyers({ count: 10, colors: ['#f0d24a', '#f6efe0', '#e98a3a'], anchors: gardens(W).map((f) => [f.x, f.z]).slice(0, 10), roam: 1.8 }),
      L.mist({ count: 6, y: 0.7, alpha: 0.08, color: '#eef0e2' }),
      L.cloudShadows({ count: 3, alpha: 0.12 }),
    ];
    for (const [h, b] of this._critters || []) L.critter(h.group, { behaviour: b, roam: 0.8 });
    return kinds;
  },

  // G major pentatonic, 72 bpm: gentle, a river song
  score: { bpm: 72, gain: 0.5, wet: 0.34, reverbDuration: 2.4, seed: 71, bars: [
    { bass: broken([43, 50, 55, 59]), melody: mel([[0, 71], [1.5, 74, 0.85], [3, 76, 0.75]]) },     // G
    { bass: broken([40, 47, 52, 55]), melody: mel([[0, 74], [2, 71, 0.9]]) },                        // Em
    { bass: broken([36, 43, 48, 52]), melody: mel([[0, 69], [1.5, 67, 0.85], [2.5, 64, 0.8]]) },     // C
    { bass: broken([38, 45, 50, 54]), melody: mel([[0, 67], [2, 69, 0.9]]) },                        // D
    { bass: broken([43, 50, 55, 59]), melody: mel([[0, 74], [1, 76, 0.85], [2, 79, 0.8]]) },         // G
    { bass: broken([40, 47, 52, 55]), melody: mel([[0, 76], [2, 74, 0.9]]) },                        // Em
    { bass: broken([36, 43, 48, 52]), melody: mel([[0, 71], [1.5, 69, 0.85], [2.5, 67, 0.8]]) },     // C
    { bass: broken([38, 45, 50, 54]), melody: mel([[0, 69], [2, 67, 0.85], [3, 67, 0.7]]) },         // D -> G
  ] },
  air: { type: 'bandpass', freq: 620, q: 0.45, level: 0.012 },
  accent: { kind: 'harp', notes: [79, 81, 83, 86], pair: 2, every: [7, 14], vel: 0.045, dur: 0.6 },
  chime: [67, 71, 74, 79],
};
