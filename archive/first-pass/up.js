// airmail / states/up.js: Uttar Pradesh at dawn. The Ganga is the leading line: the plane flies up the river past
// the stone ghats of Varanasi (stepped stone blocks, shikhara temples, riverside havelis, cane parasols, aarti lamps,
// marigold sellers, wooden boats with saffron canopies), mustard fields and a mango grove on the far bank with
// garlanded cows, and the TAJ MAHAL rising white beside the river above its reflecting pool.
//
// PALETTE  ground #e9dcc2 (pale dawn sand); river #a9bdb8 / deep #8aa7a6 with a rose rim; lead saffron #d8662a and
//          marigold #e8922a; sandstone ghats #c9a27a; marble #f1ebe0 shaded lilac #cbc2d6; red sandstone #b35a3e;
//          mango #55703a, mustard #dcc33c; cream #f6ead2; ink #3a2218. Shadow leak #8a5a6a (rose-lilac dawn).
// LIGHT    a low pink-gold dawn key #ffd6c0 2.8, lilac fill; haze #e8cfc8.
// TYPES    temples: prism folds with tall pyramid roofs (shikhara); havelis and the Taj: prism folds (flat lids; the
//          Taj's onion dome as parallel slices on its lid); minarets, parasols, mango and cypress trees: crosses;
//          ghats: stacks of stepped cards; boats, cows, people, stalls: cards; the river and fields: printed.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { prismFold } from 'papercraft/lib/paperkit-3d.js';
import { D, crownOutline, flameOutline, mound, flower, speckle, pickW, cellSeed } from '../kit.js';
import { drone, mel } from '../audio.js';

const C = {
  ground: '#e9dcc2', river: '#a9bdb8', riverDeep: '#8aa7a6', rim: '#f0d9cc', saffron: '#d8662a', marigold: '#e8922a', marigoldY: '#efbe3a',
  ghat: '#c9a27a', ghatDeep: '#a9805a', ghatLight: '#e0c39c', marble: '#f1ebe0', marbleShade: '#cbc2d6', redstone: '#b35a3e',
  mango: '#55703a', mangoLight: '#86a050', mangoFruit: '#efb23a', mustard: '#dcc33c', mustardLeaf: '#7f9a48', cream: '#f6ead2', ink: '#3a2218',
  boat: '#8a5a34', boatBlue: '#4f78a0', cow: '#f1ebe0', haveli: ['#e5b98a', '#e9a98f', '#e8cf9a', '#d9b8c4'], teal: '#4f8a88', cypress: '#3f5a36', kans: '#efe6d6',
};

// ---- the river (the leading line): its banks follow the lane --------------------------------------------------------
const bankL = (W, z) => W.laneX(z) - 5.4 - 0.7 * Math.sin(z * 0.21);
const bankR = (W, z) => W.laneX(z) + 4.8 + 0.8 * Math.sin(z * 0.17 + 1);
const TAJ_Z = -362;

// ---- prints --------------------------------------------------------------------------------------------------------
const paintMarble = (P, { arch = true, inlay = true } = {}) => {
  const { box } = P;
  P.gradient(P2.shade(C.marble, 0.03), P2.mix(C.marble, C.marbleShade, 0.55), 0.5); P.felt(0.4);
  if (arch) {   // the pishtaq: a tall framed arch with a pointed niche, two small niches either side
    const cx = (box.x0 + box.x1) / 2, w = box.w * 0.42, h = box.h * 0.72;
    P.layer((g) => { g.fillStyle = P2.mix(C.marble, C.marbleShade, 0.3); D.rect(g, cx - w / 2 - 0.25, 0.2, w + 0.5, h + 0.6, 0.05); }, C.marble, { lip: 0.7 });
    P.layer((g) => { g.fillStyle = C.marbleShade; g.beginPath(); g.moveTo(cx - w / 2, 0.3); g.lineTo(cx - w / 2, h * 0.7); g.quadraticCurveTo(cx - w / 2, h * 0.95, cx, h + 0.2); g.quadraticCurveTo(cx + w / 2, h * 0.95, cx + w / 2, h * 0.7); g.lineTo(cx + w / 2, 0.3); g.closePath(); g.fill(); }, C.marbleShade, { lip: 0.6 });
    for (const sd of [-1, 1]) P.layer((g) => { g.fillStyle = P2.mix(C.marble, C.marbleShade, 0.7); const x = cx + sd * (w / 2 + box.w * 0.15); D.rect(g, x - box.w * 0.07, box.h * 0.12, box.w * 0.14, box.h * 0.26, 0.2); D.rect(g, x - box.w * 0.07, box.h * 0.48, box.w * 0.14, box.h * 0.26, 0.2); }, C.marbleShade, { lip: 0.6 });
  }
  if (inlay) P.draw((g) => { g.strokeStyle = P2.rgba('#7a8a5a', 0.6); g.lineWidth = 0.07; g.strokeRect(box.x0 + 0.25, box.y0 + 0.15, box.w - 0.5, box.h - 0.3); g.fillStyle = P2.rgba('#b35a3e', 0.55); for (let x = box.x0 + 0.5; x < box.x1 - 0.3; x += 0.6) { g.beginPath(); g.arc(x, box.y1 - 0.35, 0.08, 0, 7); g.fill(); } });
  P.innerShade('#6a5a7a', { alpha: 0.18, blurPx: 10 });
};
const paintRedstone = (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.redstone, 0.1), P2.shade(C.redstone, -0.12), 0.5); P.felt(0.6);
  P.layer((g) => { g.fillStyle = P2.shade(C.redstone, -0.25); for (let x = box.x0 + 0.4; x < box.x1 - 0.5; x += 1.1) { g.beginPath(); g.moveTo(x, 0.15); g.lineTo(x, box.h * 0.55); g.arc(x + 0.35, box.h * 0.55, 0.35, Math.PI, 0); g.lineTo(x + 0.7, 0.15); g.fill(); } }, C.redstone, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = C.marble; D.rect(g, box.x0 - 0.1, box.y1 - 0.18, box.w + 0.2, 0.18); }, C.marble, { lip: 0.7 });
  P.innerShade('#3a1408', { alpha: 0.25, blurPx: 8 });
};
const paintPavement = (P) => { const { box, g } = P; P.gradient('#efe7da', '#ddd2c4', 0.5); P.draw(() => { for (let x = box.x0; x < box.x1; x += 0.9) for (let y = box.y0; y < box.y1; y += 0.9) { if (((x + y) / 0.9 | 0) % 2) { g.fillStyle = P2.rgba(C.redstone, 0.25); g.fillRect(x, y, 0.9, 0.9); } } }); P.innerShade('#6a5a7a', { alpha: 0.15, blurPx: 8 }); };
const paintSandstone = (col) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.12), 0.5); P.felt(0.7);
  // treads: pale stone edges and dark risers stepping down the card, so each block reads as a flight of steps
  for (let y = box.y0 + 0.28; y < box.y1 - 0.1; y += 0.36) P.layer((g) => { g.fillStyle = C.ghatLight; D.rect(g, box.x0 - 0.1, y, box.w + 0.2, 0.12); }, C.ghatLight, { lip: 0.6, shadow: 0.8 });
  P.layer((g) => { g.fillStyle = C.saffron; D.rect(g, box.x0 + box.w * 0.62, box.y1 - 0.55, 0.5, 0.42, 0.05); }, C.saffron, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = C.ghatLight; D.rect(g, box.x0 - 0.1, box.y1 - 0.2, box.w + 0.2, 0.2); }, C.ghatLight, { lip: 0.8 });   // the worn pale tread edge
  P.innerShade(P2.shade(col, -0.55), { alpha: 0.25, blurPx: 8 });
};
// a shikhara: sandstone walls with a doorway; the tall roof ribbed in tiers with a saffron band and a gold finial
const paintTempleWall = (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.ghat, 0.12), P2.shade(C.ghat, -0.1), 0.5); P.felt(0.6);
  P.layer((g) => { g.fillStyle = C.saffron; D.rect(g, box.x0 - 0.1, box.y1 - 0.5, box.w + 0.2, 0.3); }, C.saffron, { lip: 0.7 });
  P.layer((g) => { const cx = (box.x0 + box.x1) / 2; g.fillStyle = '#5a3820'; g.beginPath(); g.moveTo(cx - 0.4, 0); g.lineTo(cx - 0.4, 1.2); g.arc(cx, 1.2, 0.4, Math.PI, 0); g.lineTo(cx + 0.4, 0); g.fill(); }, C.ghatDeep, { lip: 0.6 });
  P.glow((g) => { const cx = (box.x0 + box.x1) / 2; g.fillStyle = '#fff'; D.ell(g, cx, 0.7, 0.14, 0.2); });
  P.innerShade('#4a2a14', { alpha: 0.25, blurPx: 8 });
};
const paintShikhara = (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.ghatLight, 0.06), P2.shade(C.ghat, -0.08), 0.4); P.felt(0.6);
  for (let k = 0; k < 6; k++) P.layer((g) => { g.fillStyle = k % 2 ? C.ghat : C.ghatLight; D.rect(g, box.x0 - 1, box.y0 + box.h * (k / 6), box.w + 2, box.h * 0.07); }, C.ghat, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = C.saffron; D.rect(g, box.x0 - 1, box.y0 + box.h * 0.4, box.w + 2, box.h * 0.05); }, C.saffron, { lip: 0.6 });
  P.innerShade('#4a2a14', { alpha: 0.22, blurPx: 8 });
};
const paintHaveli = (wall) => (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(wall, 0.08), P2.shade(wall, -0.12), 0.5); P.felt(0.7);
  P.marks('dab', { color: P2.shade(wall, -0.25), alpha: 0.3, size: 0.07, density: 0.3 });
  P.layer((g) => { g.fillStyle = C.ghat; D.rect(g, box.x0 - 0.1, -0.05, box.w + 0.2, 1.0, 0.04); }, C.ghat, { lip: 0.7 });
  const cols = Math.max(2, Math.round(box.w / 1.2));
  for (let fl = 0; fl < Math.floor((box.h - 1.4) / 1.7); fl++) for (let k = 0; k < cols; k++) {
    const cx = box.x0 + box.w * (k + 0.5) / cols, cy = 2.0 + fl * 1.7;
    P.layer((g) => { g.fillStyle = P2.shade(wall, -0.35); g.beginPath(); g.moveTo(cx - 0.3, cy - 0.45); g.lineTo(cx - 0.3, cy + 0.1); g.arc(cx, cy + 0.1, 0.3, Math.PI, 0); g.lineTo(cx + 0.3, cy - 0.45); g.fill(); }, wall, { lip: 0.6 });
    if ((k + fl) % 3 === 0) { P.layer((g) => { g.fillStyle = '#f3c36a'; D.ell(g, cx, cy - 0.05, 0.16, 0.24); }, '#f3c36a', { lip: 0 }); P.glow((g) => { g.fillStyle = '#fff'; D.ell(g, cx, cy - 0.05, 0.16, 0.24); }); }
  }
  // a small chhatri balcony on the top corner, a saffron flag line
  const bx = box.x0 + box.w * (0.25 + r() * 0.5);
  P.layer((g) => { g.fillStyle = C.ghatLight; g.beginPath(); g.moveTo(bx - 0.8, box.y1 - 1.2); g.lineTo(bx + 0.8, box.y1 - 1.2); g.lineTo(bx + 0.7, box.y1 - 0.4); g.quadraticCurveTo(bx, box.y1 + 0.1, bx - 0.7, box.y1 - 0.4); g.fill(); }, C.ghatLight, { lip: 0.8, shadow: 1.2 });
  P.innerShade(P2.shade(wall, -0.55), { alpha: 0.22, blurPx: 10 });
};
const paintRoofTerrace = (wall) => (P) => { const { box } = P; P.gradient(P2.shade(wall, 0.12), P2.shade(wall, -0.04), 0.5); P.felt(0.6); P.layer((g) => { g.fillStyle = C.saffron; D.rect(g, box.x0 + box.w * 0.2, box.y0 + box.h * 0.35, box.w * 0.5, box.h * 0.25, 0.05); }, C.saffron, { lip: 0.7 }); P.innerShade(P2.shade(wall, -0.5), { alpha: 0.2, blurPx: 8 }); };

// ---- the kinds ------------------------------------------------------------------------------------------------------
const K = {
  mango: (r) => { const h = 5.8 + r() * 1.3, w = h * (0.92 + r() * 0.1); return [P2.roughen(crownOutline(r, { w, h, trunk: 0.24, tw: w * 0.14, lobes: 9, depth: 0.08 }), r), (P) => {
    const { box } = P, top = box.y1, trunkTop = box.h * 0.24;
    P.gradient(P2.shade(C.mango, 0.12), P2.shade(C.mango, -0.16), 0.6); P.felt(1);
    const T = box.w * 0.12, sy = trunkTop + box.h * 0.1;
    P.layer((g) => { P2.fillLimb(g, 0, -0.2, 0, sy * 0.6, 0, sy, T, T * 0.6); for (let i = 0; i < 5; i++) { const a = (i / 4 - 0.5) * 2, ex = Math.sin(a) * box.w * 0.34, ey = sy + Math.cos(a) * (top - sy) * 0.55; P2.fillLimb(g, 0, sy, ex * 0.3, sy + (ey - sy) * 0.7, ex, ey, T * 0.32, T * 0.1); } }, '#5a3a24', { lip: 0.8 });
    // long dark lance leaves in clusters, the hanging mangoes (gold-orange) as the accent
    const ry = (top - trunkTop) / 2, cy = trunkTop + ry, lv = [];
    for (let guard = 0; lv.length < 22 && guard < 600; guard++) { const a = r() * 6.28, rr = Math.sqrt(r()) * 0.86, x = Math.cos(a) * box.w * 0.45 * rr, y = cy + Math.sin(a) * ry * rr; if (lv.some(([qx, qy]) => Math.hypot(qx - x, qy - y) < box.w * 0.12)) continue; lv.push([x, y, r() * 6.28]); }
    P.layer((g) => lv.forEach(([x, y, a], i) => { g.fillStyle = i % 3 ? P2.shade(C.mango, -0.12) : C.mangoLight; P2.fillLeaf(g, x, y, box.w * 0.16, a, 0.26); P2.fillLeaf(g, x, y, box.w * 0.14, a + 1.1, 0.26); }), C.mango, { lip: 0.7, depth: 0.85 });
    P.layer((g) => lv.forEach(([x, y], i) => { if (i % 3) return; g.fillStyle = i % 2 ? C.mangoFruit : '#e08a3a'; D.ell(g, x + 0.1, y - 0.25, box.w * 0.04, box.w * 0.055, 0.3); }), C.mangoFruit, { lip: 0.6 });
    P.innerShade('#1e2a10', { alpha: 0.32, blurPx: 10 });
  }]; },
  cypress: (r) => { const h = 4.6 + r() * 0.8; return [P2.roughen(flameOutline(r, { w: h * 0.24, h, tw: 0.3 }), r), (P) => { P.gradient(P2.shade(C.cypress, 0.14), P2.shade(C.cypress, -0.12), 0.5); P.felt(0.8); P.marks('scallop', { color: P2.shade(C.cypress, 0.2), alpha: 0.5, size: 0.14 }); P.innerShade('#142010', { alpha: 0.3, blurPx: 6 }); }]; },
  parasol: (r) => { const trim = r() < 0.5 ? C.saffron : '#b8433a'; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#6a4a2e'); D.rect(g, -0.08, 0, 0.16, 2.6);
    g.fillStyle = ink('#e6d3a8'); g.beginPath(); g.moveTo(-1.9, 2.3); g.quadraticCurveTo(0, 3.7, 1.9, 2.3); g.closePath(); g.fill();
    g.fillStyle = ink(trim); for (let k = 0; k < 7; k++) { const x = -1.8 + k * 0.6; D.ell(g, x, 2.3, 0.3, 0.14); }
    g.fillStyle = ink('#b8a070', 'print'); for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(0, 3.0); g.lineTo(k * 0.55, 2.38); g.lineTo(k * 0.55 + 0.06, 2.38); g.closePath(); g.fill(); }
    g.fillStyle = ink(C.marigoldY); D.ell(g, 0, 3.0, 0.12, 0.12);
  }, { w: 4.2, h: 3.8, name: 'parasol' }); },
  boat: (r) => { const canopy = r() < 0.6 ? C.saffron : C.marigoldY; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.boat); D.poly(g, [[-2.2, 0.55], [2.4, 0.55], [1.9, 0.05], [-1.8, 0.05]]);
    g.fillStyle = ink(C.boatBlue, 'print'); D.rect(g, -2.0, 0.3, 4.2, 0.12);
    g.fillStyle = ink('#6a4a2e'); D.rect(g, -1.1, 0.5, 0.1, 1.2); D.rect(g, 0.9, 0.5, 0.1, 1.2);
    g.fillStyle = ink(canopy); D.poly(g, [[-1.35, 1.65], [1.15, 1.65], [1.0, 2.0], [-1.2, 2.0]]);
    g.fillStyle = ink(C.cream, 'print'); for (let k = 0; k < 5; k++) D.ell(g, -1.1 + k * 0.5, 1.68, 0.08, 0.08);
    g.fillStyle = ink('#e9e2d4'); D.rect(g, 1.6, 0.5, 0.36, 0.7, 0.12); g.fillStyle = ink('#c98a5e'); D.ell(g, 1.78, 1.36, 0.16, 0.17);
    g.fillStyle = ink('#6a4a2e'); D.poly(g, [[1.95, 1.0], [2.05, 1.0], [2.6, -0.1], [2.5, -0.1]]);
  }, { w: 5.4, h: 2.2, name: 'boat' }); },
  cow: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#d8cfc0'); for (const x of [-0.75, -0.48, 0.5, 0.76]) D.rect(g, x - 0.1, 0, 0.2, 0.72, 0.06);
    g.fillStyle = ink(C.cow); D.ell(g, 0, 0.98, 1.0, 0.42); D.ell(g, -0.25, 1.32, 0.3, 0.16);
    g.fillStyle = ink(C.cow); D.ell(g, 1.05, 1.12, 0.3, 0.26); D.poly(g, [[0.98, 1.3], [0.85, 1.62], [0.95, 1.62], [1.08, 1.34]]); D.poly(g, [[1.18, 1.3], [1.3, 1.62], [1.4, 1.6], [1.25, 1.3]]);
    g.fillStyle = ink(C.marigold); for (let k = 0; k < 6; k++) D.ell(g, 0.7 + k * 0.07, 0.78 + Math.sin(k) * 0.05 + k * 0.05, 0.08, 0.08);
    g.fillStyle = ink(C.ink, 'print'); D.ell(g, 1.12, 1.16, 0.04, 0.04);
    g.fillStyle = ink('#e6a09a', 'print'); D.ell(g, 1.28, 1.02, 0.08, 0.06);
    g.fillStyle = ink('#d8cfc0'); D.poly(g, [[-0.98, 1.05], [-1.2, 0.5], [-1.1, 0.48], [-0.9, 0.9]]);
  }, { w: 2.9, h: 1.75, name: 'cow' }),
  mustard: (r) => P2.drawnPiece((g, ink) => {
    const rr = P2.rng(13);
    g.fillStyle = ink(C.mustardLeaf); D.ell(g, 0, 0.3, 1.2, 0.3);
    for (let k = 0; k < 6; k++) { const x = -1 + k * 0.4 + (rr() - 0.5) * 0.1, h = 0.9 + rr() * 0.5; g.fillStyle = ink(C.mustardLeaf); D.rect(g, x - 0.05, 0.2, 0.1, h, 0.04); g.fillStyle = ink(k % 2 ? C.mustard : P2.shade(C.mustard, 0.12)); D.ell(g, x, h + 0.25, 0.25, 0.2); D.ell(g, x + 0.12, h + 0.05, 0.16, 0.14); }
    void r;
  }, { w: 2.8, h: 1.8, name: 'mustard' }),
  seller: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#a07a48'); D.ell(g, -0.6, 0.35, 0.65, 0.35); D.ell(g, 0.75, 0.3, 0.55, 0.3);
    g.fillStyle = ink(C.marigold); for (let k = 0; k < 7; k++) D.ell(g, -1.05 + k * 0.15, 0.62 + (k % 2) * 0.08, 0.13, 0.12);
    g.fillStyle = ink(C.marigoldY); for (let k = 0; k < 6; k++) D.ell(g, 0.4 + k * 0.14, 0.55 + (k % 2) * 0.07, 0.12, 0.11);
    g.fillStyle = ink('#d9563a'); D.rect(g, -0.25, 0.1, 0.5, 0.85, 0.14); g.fillStyle = ink('#c98a5e'); D.ell(g, 0, 1.12, 0.2, 0.22);
    g.fillStyle = ink(C.marigold, 'print'); for (let k = 0; k < 6; k++) D.ell(g, -0.2 + k * 0.08, 0.6 - Math.sin(k / 5 * Math.PI) * 0.18, 0.05, 0.05);
  }, { w: 2.8, h: 1.45, name: 'marigold seller' }),
  aarti: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#b8862e'); D.rect(g, -0.1, 0, 0.2, 2.6); D.rect(g, -0.35, 0, 0.7, 0.18, 0.05);
    for (let k = 0; k < 4; k++) { const y = 0.9 + k * 0.5, w = 0.8 - k * 0.15; g.fillStyle = ink('#c9962e'); D.rect(g, -w, y, w * 2, 0.12, 0.05); g.fillStyle = ink('#ffcf6a'); for (let q = -1; q <= 1; q++) D.ell(g, q * w * 0.8, y + 0.24, 0.07, 0.13); }
  }, { w: 1.9, h: 2.8, name: 'aarti lamp' }),
  pilgrim: (r) => { const cloth = r() < 0.5 ? C.saffron : '#f1e7d0'; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(cloth); D.poly(g, [[-0.32, 0], [0.32, 0], [0.26, 1.3], [-0.26, 1.3]]);
    g.fillStyle = ink(r() < 0.5 ? C.saffron : '#e9d2a8'); D.poly(g, [[-0.35, 1.25], [0.35, 1.25], [0.2, 0.7], [-0.4, 0.5]]);
    g.fillStyle = ink('#c98a5e'); D.ell(g, 0, 1.5, 0.2, 0.22);
    g.fillStyle = ink('#f1e7d0', 'print'); D.rect(g, -0.15, 1.6, 0.3, 0.05);
  }, { w: 0.9, h: 1.8, name: 'pilgrim' }); },
  kans: (r) => [P2.shape.mound(r, { w: 2.2, h: 1.9, lobes: 7, depth: 0.5 }), (P) => { P.gradient(P2.shade('#b8b07a', 0.1), P2.shade('#a49a64', -0.1), 0.5); P.layer((g) => { g.fillStyle = C.kans; for (let k = 0; k < 6; k++) P2.fillLeaf(g, P.box.x0 + P.box.w * (0.12 + k * 0.15), P.box.h * 0.55, P.box.h * 0.5, Math.PI / 2 + (k - 2.5) * 0.18, 0.22); }, C.kans, { lip: 0.6 }); P.innerShade('#4a3a18', { alpha: 0.25, blurPx: 5 }); }],
  stone: (r) => { const w = 1.6 + r() * 1; return [P2.roughen(mound(r, w, w * 0.45, 4, 0.12), r), (P) => { P.gradient(P2.shade(C.ghat, 0.12), P2.shade(C.ghat, -0.16), 0.4); speckle(P, C.ghat); P.innerShade('#4a2a14', { alpha: 0.3, blurPx: 6 }); }]; },
  diyas: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#9a6a3e'); D.rect(g, -0.95, 0, 1.9, 0.1, 0.04); for (let k = 0; k < 5; k++) { const x = -0.8 + k * 0.4; g.fillStyle = ink('#b86a3a'); D.ell(g, x, 0.12, 0.17, 0.12); g.fillStyle = ink('#ffcf6a'); D.ell(g, x, 0.32, 0.07, 0.14); } }, { w: 2.0, h: 0.6, name: 'diyas' }),
};

function paintGround(t, W, span) {
  const { g, ppu, X, Z, rnd, torn, water, band, ribbon, drifts } = t, z0 = span.zFar - 3, z1 = span.zNear + 4;
  // mustard fields upstream on the right bank: torn yellow patches with green rows
  for (let k = 0; k < 9; k++) {
    const z = z1 - 6 - k * 6.5 - rnd() * 2, x = bankR(W, z) + 5 + (k % 3) * 8 + rnd() * 3, w = 6 + rnd() * 3, d = 4 + rnd() * 2, a = (rnd() - 0.5) * 0.5;
    if (Math.abs(z - TAJ_Z) < 16 && x < bankR(W, z) + 24) continue;
    const ca = Math.cos(a), sa = Math.sin(a), at = (u, v) => [x + u * ca - v * sa, z + u * sa + v * ca];
    torn([[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([u, v]) => at(u, v)), P2.rgba(k % 3 === 1 ? '#c9c07a' : C.mustard, 0.85));
    g.save(); g.translate(X(x), Z(z)); g.rotate(a); g.strokeStyle = P2.rgba(C.mustardLeaf, 0.5); g.lineWidth = 0.18 * ppu;
    for (let v = -d / 2 + 0.5; v < d / 2 - 0.3; v += 0.7) { g.beginPath(); g.moveTo((-w / 2 + 0.4) * ppu, v * ppu); g.lineTo((w / 2 - 0.4) * ppu, v * ppu); g.stroke(); }
    g.restore();
  }
  // the ghats on the left bank: long stepped stone bands parallel to the water, pale treads and darker risers
  for (let s = 0; s < 6; s++) {
    const off = 0.6 + s * 0.75;
    torn(band((z) => bankL(W, z) - off, () => 0.42, -352, z1), s % 2 ? C.ghatLight : C.ghat, 'rgba(255,246,228,0.5)');
  }
  // the Taj's garden: a long reflecting pool between paths, framed by lawn (printed), in front of the mausoleum
  const TX = bankR(W, TAJ_Z) + 10.5;
  torn([[TX - 6.5, TAJ_Z + 3], [TX + 6.5, TAJ_Z + 3], [TX + 6.5, TAJ_Z + 22], [TX - 6.5, TAJ_Z + 22]], P2.rgba('#b8c08a', 0.92));
  torn([[TX - 2.4, TAJ_Z + 4.5], [TX + 2.4, TAJ_Z + 4.5], [TX + 2.4, TAJ_Z + 21], [TX - 2.4, TAJ_Z + 21]], '#e7dccb');
  water([[TX - 1.4, TAJ_Z + 5], [TX + 1.4, TAJ_Z + 5], [TX + 1.4, TAJ_Z + 20.5], [TX - 1.4, TAJ_Z + 20.5]], { colors: ['#b7cccb', '#97b4b6'], rim: null, edge: 'cut', marks: 'none' });
  // the Ganga: a broad band with a rose dawn rim, a deeper channel and drifting ripple marks
  const L = [], R = [], Lr = [], Rr = [], Ld = [], Rd = [];
  for (let z = z1; z >= z0; z -= 0.8) { L.push([bankL(W, z), z]); R.push([bankR(W, z), z]); Lr.push([bankL(W, z) - 0.55, z]); Rr.push([bankR(W, z) + 0.55, z]); Ld.push([W.laneX(z) - 2.2, z]); Rd.push([W.laneX(z) + 1.9, z]); }
  water([...L, ...R.reverse()], { colors: [C.river, C.riverDeep], rim: C.rim, rimPts: [...Lr, ...Rr.reverse()], deepPts: [...Ld, ...Rd.reverse()], flow: Math.PI / 2, markColor: 'rgba(255,236,226,0.75)', density: 1.2 });
  // a pink path of dawn light on the water, broken strokes
  for (let k = 0; k < 160; k++) { const z = z0 + rnd() * (z1 - z0), x = W.laneX(z) + 1.5 + (rnd() - 0.5) * 2.2, l = (0.4 + rnd() * 0.8) * ppu; g.strokeStyle = P2.rgba('#f4c4b4', 0.7); g.lineWidth = 0.12 * ppu; g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.lineTo(X(x) + l / 2, Z(z)); g.stroke(); }
  // marigold petals, sand ripples and grass ticks gathered in drifts, off the water
  drifts((px, py) => {
    const x = W.H.bounds.x0 + px / ppu, z = W.H.bounds.z0 + py / ppu; if (x > bankL(W, z) - 0.6 && x < bankR(W, z) + 0.6) return;
    const c = rnd();
    if (c < 0.35) { g.fillStyle = P2.rgba(c < 0.18 ? C.marigold : C.marigoldY, 0.8); g.beginPath(); g.arc(px, py, 1.6, 0, 7); g.fill(); }
    else { g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#a9a06a' : P2.shade(C.ground, -0.2), 0.6); g.lineWidth = 1.5; g.beginPath(); g.moveTo(px, py); g.lineTo(px + (rnd() - 0.5) * 3, py - 4 - rnd() * 4); g.stroke(); }
  }, { n: 30000 });
  void ribbon;
}

export default {
  id: 'up', name: 'Uttar Pradesh', short: 'U.P.', town: 'Agra',
  line: 'Dawn on the Ganga: up the river past the ghats and the boats, to the Taj Mahal white above its pool.',
  stamp: { color: '#d8662a', svg: '<svg viewBox="0 0 20 24"><path d="M10 3q-1 2-3 3.5Q4.5 8 5 11h10q.5-3-2-4.5Q11 5 10 3zM4 22V12h12v10h-4v-5a2 2 0 0 0-4 0v5z" fill="#f4e7c9"/><path d="M1.5 22V9h1.4v13zM17.1 22V9h1.4v13z" fill="#f4e7c9"/></svg>' },
  ground: C.ground, wash: ['#e4d6bb', '#efe2c9', '#e6d3c0', '#e8dcc8'],
  light: { key: '#ffd2b4', ki: 2.9, fill: '#d9c9e0', fi: 0.9, sky: '#ffe9e0', skyG: '#b8a090', si: 0.48, leak: '#8a5a6a',
    post: { haze: '#e8cfc8', shadowTint: '#3a2030', aoTint: '#4a2a3a', greenDesat: 0.15, saturation: 1.07, exposure: 0.81, contrast: 1.24 } },
  alt: 8.0,
  paintGround,
  *build(W, span) {
    const { H, routeX, laneX } = W;
    const Zn = span.zNear - 3, Zf = span.zFar + 3, inSpan = (z) => z < Zn && z > Zf;
    const offRiver = (x, z, m = 0) => x < bankL(W, z) - 0.8 - m || x > bankR(W, z) + 0.8 + m;
    const ok = (x, z, m = 0) => inSpan(z) && offRiver(x, z, m) && W.free(x, z, m);
    const S = {};
    for (const [k, n, cross] of [['mango', 5, true], ['cypress', 3, true], ['parasol', 3, false], ['boat', 3, false], ['cow', 1, false], ['mustard', 3, false], ['seller', 1, false], ['aarti', 1, false], ['pilgrim', 4, false], ['kans', 3, false], ['stone', 3, false], ['diyas', 1, false]]) {
      S[k] = W.stamp(K[k], n, { cross, salt: 1700 + k.length * 41 + n }); yield;
    }
    // the Taj Mahal beside the river: a red-sandstone plinth, the marble mausoleum (an octagonal prism) with its
    // onion dome of parallel slices on the lid, four minarets (slotted crosses) at the plinth's corners
    {
      const z = TAJ_Z, x = bankR(W, z) + 10.5, yaw = W.yawFor(x, z) * 0.5, cy = Math.cos(yaw), sy = Math.sin(yaw);
      const at = (dx, dz) => [x + dx * cy + dz * sy, z - dx * sy + dz * cy];
      const plinth = prismFold([[-7.5, 0], [7.5, 0], [7.5, -10], [-7.5, -10]], { h: 1.1, roof: 'flat', center: true, paper: H.paper, seed: 1801, print: H.cardOpts(x, z), paints: { wall: paintRedstone, roof: paintPavement } });
      W.node(plinth, x, z, { height: 1.1, yaw, solid: 5 });
      yield;
      const oct = P2.shape.ngon(8, 4.3);
      const main = prismFold(oct, { h: 6.4, roof: 'flat', center: true, paper: H.paper, seed: 1811, print: H.cardOpts(x, z), paints: { wall: [(P) => paintMarble(P), (P) => paintMarble(P, { arch: false }), (P) => paintMarble(P), (P) => paintMarble(P, { arch: false })], roof: (P) => paintMarble(P, { arch: false, inlay: false }) } });
      const top = main.userData.top;
      if (top) {
        // the onion dome: 5 parallel slices; a drum ring, then the bulb swelling wider than its base, a gold finial
        const onion = (k) => { const s = Math.sqrt(Math.max(0.12, 1 - (k / 2.6) ** 2)), pts = [], R = 2.5 * s, Hh = 4.6 * s;
          for (let i = 0; i <= 24; i++) { const t = i / 24, a = Math.PI * t; const bulge = Math.sin(a) ** 0.8 * (1 + 0.28 * Math.sin(Math.PI * Math.min(1, t * 1.6))); pts.push([-Math.cos(a) * R * (t < 0.5 ? 1 : 1) * (0.62 + 0.38 * bulge), 0]); }
          const out = [[-R * 0.62, 0]];
          for (let i = 1; i <= 20; i++) { const t = i / 20, w = R * (0.62 + 0.55 * Math.sin(Math.PI * Math.min(1, t * 1.25)) * (1 - t * 0.85)), y = Hh * t; out.push([-w, y]); }
          out.push([-0.12, Hh + 0.2], [0, Hh + 0.9 * s]); for (let i = out.length - 2; i >= 0; i--) out.push([-out[i][0], out[i][1]]);
          return out.filter((p, i, a) => i === 0 || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1]); };
        for (let k = 0; k < 5; k++) {
          const d = (k - 2) * 0.85, pts = onion(d), c = W.card(pts, (P) => { P.gradient(P2.shade(C.marble, 0.04), P2.mix(C.marble, C.marbleShade, 0.6 - k * 0.08), 0.45); P.felt(0.4); P.layer((g) => { g.fillStyle = '#d9b24a'; D.rect(g, -0.15, P.box.y1 - 0.9, 0.3, 0.9, 0.08); }, '#d9b24a', { lip: 0.6 }); P.innerShade('#6a5a7a', { alpha: 0.2, blurPx: 10 }); }, 1820 + k, { folds: ['bottom'] });
          c.position.set(0, 0.02, d); top.add(c);
        }
        for (const [dx, dz] of [[-3.2, 2.2], [3.2, 2.2]]) {   // two small chhatris on the roof's front corners
          const c = W.card(P2.fromDrawing((g) => { D.rect(g, -0.6, 0, 0.18, 1.0); D.rect(g, 0.42, 0, 0.18, 1.0); g.beginPath(); g.moveTo(-0.75, 0.95); g.quadraticCurveTo(0, 2.2, 0.75, 0.95); g.fill(); }, { w: 1.6, h: 2.2, name: 'roof chhatri' }), (P) => paintMarble(P, { arch: false }), 1830 + dx, { folds: ['bottom'] });
          c.position.set(dx, 0.02, dz); top.add(c);
        }
      }
      const mh = W.node(main, x, z - 5, { height: 11, yaw, solid: 4 });
      H.glowing(mh.group);
      W.landmark({ x, z: z - 5, hinge: mh, burst: [C.marble, C.marigold, C.saffron, '#e9a98f', C.marigoldY] });
      yield;
      const minaret = P2.fromDrawing((g) => { D.poly(g, [[-0.85, 0], [0.85, 0], [0.62, 8.6], [-0.62, 8.6]]); for (const y of [2.8, 5.6, 8.4]) D.rect(g, -1.05, y, 2.1, 0.36, 0.06); for (const sd of [-1, 1]) D.rect(g, sd * 0.7 - 0.12, 8.6, 0.24, 0.9); D.rect(g, -0.95, 9.4, 1.9, 0.24); g.beginPath(); g.moveTo(-0.95, 9.55); g.quadraticCurveTo(0, 11.1, 0.95, 9.55); g.fill(); D.rect(g, -0.07, 10.6, 0.14, 0.55); }, { w: 2.3, h: 11.3, name: 'minaret' });
      const minPaint = (P) => { const { box } = P; P.gradient(P2.shade(C.marble, 0.04), P2.mix(C.marble, C.marbleShade, 0.5), 0.5); P.felt(0.4); P.draw((g) => { g.strokeStyle = P2.rgba('#9a8a9a', 0.5); g.lineWidth = 0.05; for (let y = 0.6; y < 8.4; y += 0.6) { g.beginPath(); g.moveTo(-0.55, y); g.lineTo(0.55, y); g.stroke(); } }); P.layer((g) => { g.fillStyle = '#d9b24a'; D.rect(g, -0.08, box.y1 - 0.6, 0.16, 0.6); }, '#d9b24a', { lip: 0.6 }); P.innerShade('#6a5a7a', { alpha: 0.2, blurPx: 8 }); };
      for (const [dx, dz] of [[-6.6, -0.6], [6.6, -0.6], [-6.6, -9.4], [6.6, -9.4]]) { const [mx, mz] = at(dx, dz); W.put([minaret, minPaint], mx, mz, { cross: true, yaw: Math.atan2(routeX(mz) - mx, 39) + 0.62 }); }
      // the garden's cypress rows along the pool
      for (let k = 0; k < 6; k++) for (const sd of [-1, 1]) { const [cx, cz] = at(sd * 3.4, 5 + k * 3); W.place(S.cypress, cx, cz, { cross: true, scale: 0.8 + (k % 2) * 0.1, sway: 0.3 }); }
      W.mark(x, z, 12); W.mark(x, z + 13, 7);
      yield;
    }
    // Varanasi: the ghats on the left bank, upstream of the Taj: stepped stone blocks facing the river's walkers,
    // shikhara temples behind them, tall havelis behind those; parasols, aarti lamps, pilgrims and sellers on the steps
    let hv = 0;
    for (let z = Zn - 2; z > -352; z -= 7.5) {
      const xb = bankL(W, z) - 2.2;
      if (!inSpan(z)) continue;
      const r = W.rng(cellSeed(1, z, 91));
      H.stack(xb, z, [0, 1, 2].map((k) => ({ pts: P2.roughen(P2.shape.rect(5.6 - k * 0.3, 2.5 - k * 0.75), r, { amp: 0.02 }), d: k * 0.85, paint: paintSandstone(P2.shade(C.ghatLight, -0.16 + k * 0.08)) })), { yaw: W.yawFor(xb, z) });
      W.mark(xb, z, 3);
      W.group(xb + 0.8, z + 3.2, [['parasol', 'pilgrim', 'aarti'], ['seller', 'pilgrim', 'diyas'], ['parasol', 'aarti', 'stone'], ['pilgrim', 'seller', 'parasol']][Math.floor(r() * 4)], S, 0.8);
      yield;
      // a shikhara temple on the steps' head
      const tx = xb - 6.5, tz = z - 2;
      if (ok(tx, tz, 2)) {
        const node = prismFold([[-1.4, 0], [1.4, 0], [1.4, -2.8], [-1.4, -2.8]], { h: 2.4, roof: 'pyramid', roofH: 4.6, center: true, paper: H.paper, seed: 1900 + hv * 7, print: H.cardOpts(tx, tz), paints: { wall: paintTempleWall, roof: paintShikhara } });
        const th = W.node(node, tx, tz, { height: 7, yaw: W.yawFor(tx, tz), solid: 1.6 }); H.glowing(th.group); W.mark(tx, tz, 2.6);
      }
      // a riverside haveli behind
      const hx = xb - 12 - r() * 3, hz = z + (r() - 0.5) * 3;
      if (ok(hx, hz, 3)) {
        const w = 4 + r() * 2, d = 3.4, h = 5 + Math.floor(r() * 3) * 1.7, wall = C.haveli[hv % 4];
        const node = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'flat', center: true, paper: H.paper, seed: 1950 + hv * 13, print: H.cardOpts(hx, hz), paints: { wall: paintHaveli(wall), roof: paintRoofTerrace(wall) } });
        const nh = W.node(node, hx, hz, { height: h, yaw: W.yawFor(hx, hz), solid: 2.2 }); H.glowing(nh.group); W.mark(hx, hz, Math.max(w, d) * 0.65);
      }
      hv++;
      yield;
    }
    // boats on the river, moored by the ghats and drifting mid-stream (low cards: the plane skims them)
    for (let z = Zn - 3, k = 0; z > Zf; z -= 4.4 + (k % 3), k++) {
      const r = W.rng(cellSeed(2, z, 93)), x = k % 3 === 0 ? bankL(W, z) + 1.3 : laneX(z) + (r() - 0.5) * 5;
      W.place(S.boat, x, z, { scale: 0.85 + r() * 0.2, sway: 0.35, r, yaw: W.yawFor(x, z) + (r() - 0.5) * 0.6 });
      if (k % 2) yield;
    }
    // the right bank: the mango grove downstream of the fields, garlanded cows, mustard, kans grass on the sand
    const ph = [1.7, 0.4, 2.9];
    const lush = (x, z) => 0.5 + 0.28 * Math.sin(x * 0.12 + ph[0]) * Math.sin(z * 0.14 + ph[1]) + 0.16 * Math.sin(x * 0.2 - z * 0.1 + ph[2]);
    const placed = [];
    for (let gz = Zn; gz >= Zf; gz -= 3.4) {
      for (let gx = -34; gx <= 34; gx += 3.4) {
        const r = W.rng(cellSeed(gx, gz, 97)), x = routeX(gz) + gx + (r() - 0.5) * 2.6, z = gz + (r() - 0.5) * 2.6, l = lush(x, z);
        if (l < 0.22 || !ok(x, z, 0.8) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 3.0)) continue;
        placed.push([x, z]);
        const right = x > bankR(W, z);
        if ((l > 0.58 || (right && z < TAJ_Z - 8 && l > 0.45)) && ok(x, z, 3.6)) W.place(S.mango, x, z, { cross: true, sway: 0.6, scale: 0.85 + r() * 0.25, r });
        else {
          const pool = right ? [['mustard', 2.5], ['cow', 1], ['kans', 1.5], ['stone', 0.8], ['pilgrim', 0.6]] : [['kans', 1.5], ['stone', 1.2], ['pilgrim', 1], ['seller', 0.7], ['parasol', 0.8], ['cow', 0.8]];
          const kinds = []; for (let g2 = 0; kinds.length < 2 + Math.floor(r() * 3) && g2 < 30; g2++) { const k = pickW(r, pool); if (!kinds.includes(k)) kinds.push(k); }
          for (const [k, h] of W.group(x, z, kinds, S, 0.95, { sway: ['mustard', 'kans'] })) if (k === 'cow') cows.push(h);
        }
      }
      yield;
    }
    for (let gz = Zn; gz >= Zf; gz -= 2.5) {
      for (let gx = -32; gx <= 32; gx += 2.5) {
        const r = W.rng(cellSeed(gx, gz, 99)), x = routeX(gz) + gx + (r() - 0.5) * 1.6, z = gz + (r() - 0.5) * 1.6;
        if (r() < 0.25 || !ok(x, z, 0.3) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 2.0)) continue;
        placed.push([x, z]); W.place(S[x > bankR(W, z) ? (r() < 0.6 ? 'mustard' : 'kans') : (r() < 0.6 ? 'kans' : 'stone')], x, z, { scale: 0.6 + r() * 0.3, sway: 0.5, r });
      }
      yield;
    }
  },
  life(L, W, span) {
    const m = (span.zNear + span.zFar) / 2;
    const out = [
      L.mist({ count: 6, color: '#f2e4e4', alpha: 0.12, y: 0.6, size: [6, 9] }),                                            // dawn mist on the river
      L.flock({ size: 5, height: 3.8, colors: ['#f6f1e8', '#efe8dc'], every: 16 }),                                         // egrets
      L.motes({ count: 26, colors: ['#ffc85a', '#ffb04a'], cut: 'disc', size: [0.07, 0.1], speed: [0.05, 0.15], height: [0.15, 0.4], glow: 1.4 }),   // floating diyas
      L.puffs({ at: incense(W, span), perEmitter: 3, life: 5, rise: 0.4, size: [0.1, 0.22], colors: ['#ece4dc', '#e0d6cc'] }),   // incense
    ];
    for (const h of cows) L.critter(h.group, { behaviour: 'graze', roam: 0.8 });
    void m;
    return out;
  },
  // dawn raga feel (Bhairav: C Db E F G Ab B), slow 62 bpm over a drone, a long hall
  score: { bpm: 62, gain: 0.46, wet: 0.4, reverbDuration: 3.0, seed: 47, bars: [
    { bass: drone([36, 43, 48, 52]), melody: mel([[0, 67], [2, 68, 0.9], [3, 67, 0.75]]) },          // C
    { bass: drone([37, 44, 49, 53]), melody: mel([[0, 65], [1, 64, 0.85], [2, 61, 0.9]]) },          // Db
    { bass: drone([36, 43, 48, 52]), melody: mel([[0, 60], [2, 64, 0.9], [3, 65, 0.8]]) },           // C
    { bass: drone([41, 48, 53, 56]), melody: mel([[0, 68], [1.5, 67, 0.85], [3, 65, 0.8]]) },        // Fm
    { bass: drone([44, 51, 56, 60]), melody: mel([[0, 72, 0.9], [2, 71, 0.85], [3, 68, 0.75]]) },    // Ab
    { bass: drone([37, 44, 49, 53]), melody: mel([[0, 68], [1.5, 65, 0.85], [2.5, 64, 0.8]]) },      // Db
    { bass: drone([36, 43, 48, 52]), melody: mel([[0, 67], [2, 71, 0.85]]) },                        // C (B: the leading tone)
    { bass: drone([36, 43, 48, 52]), melody: mel([[0, 64], [1, 61, 0.85], [2, 60, 0.9]]) },          // C
  ] },
  air: { type: 'lowpass', freq: 300, q: 0.6, level: 0.012 },          // the hush of the river at dawn
  accent: { kind: 'bell', notes: [60, 55], every: [9, 16], vel: 0.06, dur: 3.6 },   // a temple bell across the water
  chime: [60, 64, 67, 72],
};

// the cows the build placed (their life is a gentle graze) and the incense at the aarti lamps' places
const cows = [];
function incense(W, span) { const out = []; for (let z = span.zNear - 6; z > -352; z -= 7.5) out.push([bankL(W, z) - 1.2, 1.8, z + 3]); return out; }
