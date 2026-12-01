// airmail / states/himachal.js: HIMACHAL PRADESH, green and lush on a crisp cool morning.
// PALETTE  ground #cdd6b2 (pale hill green); lead deodar blue-greens #2e5a52 / #4b7a6b and orchard greens #6f8f45;
//          accents apple red #c8322a, rhododendron red #b8263a, Kath-Kuni timber #6b4128 against slate #8c939a and
//          stone #b9b3a2; the church's cream #efe2bd + mustard #c99a3a; ink #2a2a22; leak #4a6a6a (cool teal shadows).
// LIGHT    a cool clear morning: key #fff0dc, fill #c8d2e6 (cool), shadows teal-grey.
// GROUND   contour terraces (torn green strips), the winding hill road (the leading line) with milestone dots, the
//          toy train's narrow-gauge track on a spur to a little station, orchard plots.
// LAYOUT   the village of Kath-Kuni houses near the top, terraced orchards both sides, the toy train at its station,
//          Christ Church (the landmark) beside the road, deodar forests where the noise is high, ridge sails at the edges.
// TYPES    deodars / apple trees: crosses; houses / church nave: box folds; clock tower: square prism with a spire;
//          people, goats, crates, train carriages, terrace walls, rhododendrons: cards; ridges: stacks of sails.
// LIFE     mist sheets, eagles, drifting deodar needles, chimney smoke, grazing goats.
// SOUND    a lilting 3/4 folk tune in D major, 80 bpm; a mountain breeze; a soft cowbell now and then.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { boxFold, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { D, crownOutline, mound, sail, flower, speckle, pickW, cellSeed, smooth } from '../kit.js';
import { mel } from '../audio.js';

const C = {
  ground: '#cdd6b2', wash: ['#c2cfa4', '#d3dab8', '#b9c99c', '#d6d6b4'],
  deodar: '#2e5a52', deodarLight: '#4b7a6b', needle: '#89a89a', bark: '#5a3a26',
  leaf: '#6f8f45', leafDeep: '#4e6c34', leafLight: '#a3b86a', apple: '#c8322a', appleLight: '#f0a27a',
  rhodo: '#b8263a', rhodoLeaf: '#3f5a3a',
  stone: '#b9b3a2', stoneDark: '#8c8676', timber: '#6b4128', timberLight: '#9a6a44', slate: '#8c939a', slateDark: '#6a7178',
  cream: '#efe2bd', mustard: '#c99a3a', glassA: '#f2b64a', glassB: '#5d86b8',
  road: '#d6ccb3', roadEdge: '#9a9b7a', rail: '#5a4a3c', terraceA: '#b7c890', terraceB: '#a6bb84', terraceEdge: '#7f8f5e',
  shawl: '#efe6d0', shawlRed: '#b8303a', shawlGreen: '#3f7a4a', shawlGold: '#d9a63a', dress: '#7a2f45', skin: '#e6c29a',
  cap: '#8a8f94', capBand: '#c8423a', coat: '#e9e2d2', goatW: '#efe8dc', goatB: '#3a302a', crate: '#b07a46',
  train: '#7a2b2b', trainCream: '#f0e3c4', trainEngine: '#2f4a6a', ink: '#2a2a22', ridge: '#5f8a80', snow: '#f2f4f2',
};

// ---- prints --------------------------------------------------------------------------------------------------------
// the deodar: 5-6 drooping tiers, each a glued layer (bottom up), pale needle dashes, the trunk below
function deodar(r) {
  const h = 9 + r() * 2.2, w = h * (0.48 + r() * 0.06), n = 6, base = h * 0.1, tw = 0.5;
  const tiers = Array.from({ length: n }, (_, i) => { const t = i / n, y0 = base + (h - base) * t * 0.92; return { y0, y1: y0 + (h - base) * 0.3, w: w * (1 - t * 0.78) }; });
  const right = [];
  for (const T of tiers) right.push([T.w / 2, T.y0], [T.w * 0.2, T.y0 + (T.y1 - T.y0) * 0.55]);
  right.push([0.05, h]);
  const pts = [[tw / 2, 0], [tw / 2, base], ...right, ...right.slice(0, -1).reverse().map(([x, y]) => [-x, y]), [-tw / 2, base], [-tw / 2, 0]];
  const paint = (P) => {
    P.gradient(P2.shade(C.deodar, 0.08), P2.shade(C.deodar, -0.1), 0.6); P.felt(0.8);
    P.layer((g) => { g.fillStyle = C.bark; D.rect(g, -tw / 2, -0.1, tw, base + 0.6, 0.06); }, C.bark, { lip: 0.7 });
    tiers.forEach((T, i) => {
      const c = i % 2 ? C.deodarLight : P2.mix(C.deodar, C.deodarLight, 0.45);
      P.layer((g) => { g.fillStyle = c; g.beginPath(); g.moveTo(-T.w / 2 * 0.96, T.y0 + 0.05); g.quadraticCurveTo(0, T.y0 + (T.y1 - T.y0) * 0.25, T.w / 2 * 0.96, T.y0 + 0.05); g.lineTo(T.w * 0.14, T.y1); g.lineTo(-T.w * 0.14, T.y1); g.closePath(); g.fill(); }, c, { lip: 0.7, rim: 0.5 });
      P.draw((g) => { g.strokeStyle = P2.rgba(C.needle, 0.6); g.lineWidth = 0.06; g.lineCap = 'round'; for (let k = 0; k < 7; k++) { const x = (k / 6 - 0.5) * T.w * 0.75, y = T.y0 + 0.25 + Math.abs(x) * 0.12; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.18 * Math.sign(x || 1), y - 0.22); g.stroke(); } });
    });
    P.innerShade(P2.shade(C.deodar, -0.6), { alpha: 0.35, blurPx: 9 });
  };
  return [pts, paint];
}
// the apple tree: a round green crown, branch fan, two-tone leaves and many red apples
function appleTree(r) {
  const h = 5.2 + r() * 1.0, w = h * (0.92 + r() * 0.1);
  const pts = P2.roughen(crownOutline(r, { w, h, trunk: 0.3, tw: w * 0.12, lobes: 8, depth: 0.1 }), r);
  const paint = (P) => {
    const { box, r: pr } = P, top = box.y1, trunkTop = box.h * 0.3, T = box.w * 0.11, sy = trunkTop + box.h * 0.08;
    P.gradient(P2.shade(C.leaf, 0.12), P2.shade(C.leaf, -0.12), 0.6); P.felt(0.9);
    P.layer((g) => { P2.fillLimb(g, 0, -0.2, 0, sy * 0.6, 0, sy, T, T * 0.55); for (let i = 0; i < 5; i++) { const a = (i / 4 - 0.5) * 2.2, ex = Math.sin(a) * box.w * 0.38, ey = sy + Math.cos(a) * (top - sy) * 0.62; P2.fillLimb(g, 0, sy, ex * 0.3, sy + (ey - sy) * 0.7, ex, ey, T * 0.34, T * 0.1); } }, C.timber, { lip: 0.8 });
    const ry = (top - trunkTop) / 2, cyc = trunkTop + ry, Lb = box.w * 0.15, lv = [];
    for (let guard = 0; lv.length < 18 && guard < 500; guard++) { const a = pr() * 6.28, rr = Math.sqrt(pr()) * 0.85, x = Math.cos(a) * box.w * 0.44 * rr, y = cyc + Math.sin(a) * ry * rr; if (lv.some((q) => Math.hypot(q.x - x, q.y - y) < Lb * 0.85)) continue; lv.push({ x, y, a: Math.atan2(y - sy, x) + (pr() - 0.5) * 1.2 }); }
    P.layer((g) => lv.forEach((q, i) => { g.fillStyle = i % 3 ? C.leafDeep : C.leafLight; P2.fillLeaf(g, q.x, q.y, Lb, q.a); }), C.leafDeep, { lip: 0.7, depth: 0.85 });
    const ap = []; for (let guard = 0; ap.length < 15 && guard < 400; guard++) { const a = pr() * 6.28, rr = Math.sqrt(pr()) * 0.85, x = Math.cos(a) * box.w * 0.42 * rr, y = cyc + Math.sin(a) * ry * rr * 0.95; if (ap.some(([qx, qy]) => Math.hypot(qx - x, qy - y) < box.w * 0.11)) continue; ap.push([x, y]); }
    const ar = box.w * 0.05;
    P.layer((g) => { g.fillStyle = C.apple; for (const [x, y] of ap) { g.beginPath(); g.arc(x, y, ar, 0, 7); g.fill(); } }, C.apple, { lip: 0.8, depth: 0.9 });
    P.draw((g) => { for (const [x, y] of ap) { g.fillStyle = P2.rgba(C.appleLight, 0.85); g.beginPath(); g.arc(x - ar * 0.35, y + ar * 0.35, ar * 0.3, 0, 7); g.fill(); g.fillStyle = P2.rgba(C.leafDeep, 0.9); D.rect(g, x - 0.02, y + ar * 0.8, 0.05, ar * 0.5); } });
    P.innerShade(P2.shade(C.leafDeep, -0.5), { alpha: 0.3, blurPx: 10 });
  };
  return [pts, paint];
}
const rhodo = (r) => { const w = 3.4 + r() * 1.2; return [P2.roughen(mound(r, w, w * 0.55, 6, 0.2), r), (P) => {
  const { box, r: pr } = P;
  P.gradient(P2.shade(C.rhodoLeaf, 0.14), P2.shade(C.rhodoLeaf, -0.08), 0.5); P.felt(0.7);
  P.layer((g) => { g.fillStyle = P2.shade(C.rhodoLeaf, 0.2); for (let k = 0; k < 10; k++) P2.fillLeaf(g, box.x0 + box.w * (0.08 + pr() * 0.84), box.h * (0.2 + pr() * 0.55), box.w * 0.16, pr() * 6.28, 0.34); }, C.rhodoLeaf, { lip: 0.6 });
  P.layer((g) => { for (let k = 0; k < 6; k++) { const x = box.x0 + box.w * (0.12 + k * 0.15 + (pr() - 0.5) * 0.05), y = box.h * (0.5 + pr() * 0.35); for (let q = 0; q < 5; q++) { const a = q / 5 * 6.28; g.fillStyle = q % 2 ? C.rhodo : P2.shade(C.rhodo, 0.15); g.beginPath(); g.arc(x + Math.cos(a) * 0.17, y + Math.sin(a) * 0.17, 0.17, 0, 7); g.fill(); } } }, C.rhodo, { lip: 0.8 });
  P.draw((g) => { g.fillStyle = P2.rgba('#f6e2b0', 0.9); for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(box.x0 + box.w * (0.12 + k * 0.15), box.h * 0.66, 0.06, 0, 7); g.fill(); } });
  P.innerShade('#1c2a1c', { alpha: 0.3, blurPx: 7 });
}]; };
// a Pahari woman in a pattu shawl and a Kullu cap, a conical kilta basket on her back
const woman = (r) => { const dress = r() < 0.5 ? C.dress : '#3f5a7a'; return P2.drawnPiece((g, ink) => { g.save(); g.scale(1.4, 1.4);
  g.fillStyle = ink('#a8783e'); D.poly(g, [[0.18, 1.0], [0.72, 1.0], [0.62, 2.05], [0.3, 2.05]]);                  // the kilta
  g.fillStyle = ink(P2.shade('#a8783e', -0.25), 'print'); for (let k = 0; k < 4; k++) D.rect(g, 0.2, 1.15 + k * 0.22, 0.5, 0.05);
  g.fillStyle = ink(dress); D.poly(g, [[-0.42, 0], [0.42, 0], [0.3, 1.3], [-0.3, 1.3]]);
  g.fillStyle = ink(C.shawl); D.poly(g, [[-0.42, 1.0], [0.42, 1.0], [0.36, 1.75], [-0.36, 1.75]]);
  g.fillStyle = ink(C.shawlRed, 'print'); D.rect(g, -0.42, 1.0, 0.84, 0.1); g.fillStyle = ink(C.shawlGreen, 'print'); D.rect(g, -0.42, 1.12, 0.84, 0.06);
  g.fillStyle = ink(C.shawlGold, 'print'); for (let k = 0; k < 5; k++) D.poly(g, [[-0.35 + k * 0.16, 1.2], [-0.29 + k * 0.16, 1.28], [-0.23 + k * 0.16, 1.2]]);
  g.fillStyle = ink(C.skin); D.ell(g, 0, 1.95, 0.22, 0.25);
  g.fillStyle = ink(C.cap); D.rect(g, -0.25, 2.1, 0.5, 0.26, 0.08); g.fillStyle = ink(C.capBand, 'print'); D.rect(g, -0.25, 2.12, 0.5, 0.08);
  g.fillStyle = ink('#2a1a12', 'print'); D.ell(g, -0.08, 1.98, 0.03, 0.035); D.ell(g, 0.08, 1.98, 0.03, 0.035);
  g.restore(); }, { w: 1.6 * 1.4, h: 2.45 * 1.4, name: 'pahari woman' }); };
const shepherd = () => P2.drawnPiece((g, ink) => { g.save(); g.scale(1.4, 1.4);
  g.fillStyle = ink(C.timber); D.poly(g, [[0.55, 0], [0.65, 0], [0.75, 2.6], [0.65, 2.62]]);                       // the staff
  g.fillStyle = ink('#3a3026'); D.rect(g, -0.28, 0, 0.2, 0.7, 0.06); D.rect(g, 0.08, 0, 0.2, 0.7, 0.06);
  g.fillStyle = ink(C.coat); D.poly(g, [[-0.45, 0.6], [0.45, 0.6], [0.36, 1.7], [-0.36, 1.7]]);                    // the white chola coat
  g.fillStyle = ink('#2a2420', 'print'); D.rect(g, -0.44, 1.0, 0.88, 0.1);                                           // the black rope belt
  g.fillStyle = ink(C.coat); D.poly(g, [[0.3, 1.55], [0.68, 1.3], [0.72, 1.42], [0.36, 1.68]]);                      // the arm to the staff
  g.fillStyle = ink(C.skin); D.ell(g, 0, 1.92, 0.22, 0.25);
  g.fillStyle = ink('#5a4a3a', 'print'); D.rect(g, -0.16, 1.75, 0.32, 0.12, 0.05);
  g.fillStyle = ink(C.cap); D.rect(g, -0.25, 2.07, 0.5, 0.26, 0.08); g.fillStyle = ink('#3f7a4a', 'print'); D.rect(g, -0.25, 2.09, 0.5, 0.08);
  g.restore(); }, { w: 1.7 * 1.4, h: 2.7 * 1.4, name: 'shepherd' });
// Gaddi goats: long-haired, black or white, curved horns
const goat = (r) => { const dark = r() < 0.45, c = dark ? C.goatB : C.goatW; return P2.drawnPiece((g, ink) => { g.save(); g.scale(1.4, 1.4);
  g.fillStyle = ink(P2.shade(c, -0.15)); for (const x of [-0.45, -0.22, 0.25, 0.45]) D.rect(g, x - 0.08, 0, 0.16, 0.55, 0.06);
  g.fillStyle = ink(c); D.ell(g, 0, 0.78, 0.68, 0.32);
  g.fillStyle = ink(P2.shade(c, dark ? 0.18 : -0.12), 'print'); for (let k = 0; k < 6; k++) D.poly(g, [[-0.55 + k * 0.2, 0.62], [-0.48 + k * 0.2, 0.46], [-0.42 + k * 0.2, 0.62]]);   // the long fringe
  g.fillStyle = ink(c); D.poly(g, [[0.5, 0.82], [0.72, 1.2], [0.98, 1.1], [0.75, 0.72]]);
  g.fillStyle = ink(P2.shade(c, -0.25)); D.poly(g, [[0.7, 1.08], [0.58, 1.5], [0.66, 1.52], [0.82, 1.12]]);           // a horn
  g.fillStyle = ink(dark ? '#efe6d6' : '#2a2018', 'print'); D.ell(g, 0.86, 1.1, 0.04, 0.04);
  g.fillStyle = ink(c); D.poly(g, [[-0.62, 0.9], [-0.86, 1.06], [-0.78, 0.84]]);
  g.restore(); }, { w: 2.1 * 1.4, h: 1.6 * 1.4, name: 'goat' }); };
const crates = () => P2.drawnPiece((g, ink) => { g.save(); g.scale(1.4, 1.4);
  const box = (x, y, w, h) => { g.fillStyle = ink(C.crate); D.rect(g, x, y, w, h, 0.04); g.fillStyle = ink(P2.shade(C.crate, -0.25), 'print'); for (let k = 1; k < 3; k++) D.rect(g, x, y + h * k / 3, w, 0.05); D.rect(g, x + 0.05, y, 0.07, h); D.rect(g, x + w - 0.12, y, 0.07, h); };
  box(-1.0, 0, 0.95, 0.7); box(0.05, 0, 0.95, 0.7); box(-0.5, 0.7, 0.95, 0.7);
  g.fillStyle = ink(C.apple); for (let k = 0; k < 5; k++) D.ell(g, -0.38 + k * 0.18, 1.48, 0.12, 0.12);
  g.fillStyle = ink(C.appleLight, 'print'); for (let k = 0; k < 5; k++) D.ell(g, -0.42 + k * 0.18, 1.52, 0.035, 0.035);
  g.restore(); }, { w: 2.2 * 1.4, h: 1.7 * 1.4, name: 'apple crates' });
// a dry-stone terrace wall with grass along its top: rows of them read as the terraced hillside
const terraceWall = (r) => { const w = 3.0 + r() * 1.0; return [P2.roughen(P2.shape.roundedRect(w, 0.95, 0.18), r, { amp: 0.02 }), (P) => {
  const { box, r: pr } = P;
  P.gradient(P2.shade(C.stone, 0.12), P2.shade(C.stone, -0.12), 0.4);
  P.layer((g) => { for (let row = 0; row < 3; row++) for (let x = box.x0 + (row % 2) * 0.25; x < box.x1; x += 0.5) { g.fillStyle = [C.stone, P2.shade(C.stone, -0.12), P2.mix(C.stone, '#c9b88f', 0.3)][Math.floor(pr() * 3)]; D.rect(g, x + 0.03, 0.04 + row * 0.27, 0.44, 0.22, 0.07); } }, C.stone, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = C.leaf; for (let k = 0; k < 9; k++) P2.fillLeaf(g, box.x0 + box.w * (0.05 + k * 0.11), box.y1 - 0.1, 0.5, Math.PI / 2 + (pr() - 0.5) * 0.8, 0.3); }, C.leaf, { lip: 0.6 });
  P.innerShade('#3a3a2a', { alpha: 0.3, blurPx: 6 });
}]; };
const rock = (r) => { const w = 1.8 + r() * 1.4; return [P2.roughen(mound(r, w, w * 0.6, 4, 0.12), r), (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.stoneDark, 0.2), P2.shade(C.stoneDark, -0.1), 0.4); P.felt(0.5);
  P.layer((g) => { g.fillStyle = P2.shade(C.stoneDark, -0.15); D.poly(g, [[box.x0 + box.w * 0.55, box.y1 + 0.1], [box.x1 + 0.1, 0], [box.x0 + box.w * 0.45, 0]]); }, C.stoneDark, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = '#c9c46a'; for (let k = 0; k < 3; k++) D.ell(g, box.x0 + box.w * (0.2 + k * 0.22), box.h * (0.55 + (k % 2) * 0.2), 0.16, 0.1); }, '#c9c46a', { lip: 0.5 });   // lichen
  speckle(P, C.stoneDark); P.innerShade('#22261e', { alpha: 0.3, blurPx: 6 });
}]; };
const fern = (r) => [P2.shape.mound(r, { w: 2.0, h: 1.3, lobes: 7, depth: 0.45 }), (P) => {
  P.gradient(P2.shade('#5f8a4a', 0.14), P2.shade('#5f8a4a', -0.14), 0.5);
  P.layer((g) => { g.fillStyle = '#86a85a'; for (let k = 0; k < 5; k++) P2.fillLeaf(g, P.box.x0 + P.box.w * (0.15 + k * 0.18), 0.1, 0.95, Math.PI / 2 + (k - 2) * 0.35, 0.26); }, '#86a85a', { lip: 0.6 });
  P.innerShade('#22301c', { alpha: 0.3, blurPx: 5 });
}];
// the toy train: a little blue engine and maroon-and-cream carriages, in profile
const engine = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#2a2622'); for (const x of [-0.8, -0.2, 0.5]) D.ell(g, x, 0.22, 0.22, 0.22);
  g.fillStyle = ink(C.trainEngine); D.rect(g, -1.1, 0.3, 2.2, 0.85, 0.08); D.rect(g, -1.05, 1.1, 0.8, 0.55, 0.06); D.rect(g, 0.55, 1.1, 0.18, 0.5);
  g.fillStyle = ink(C.capBand); D.rect(g, -1.16, 0.3, 0.12, 0.3); D.rect(g, 1.04, 0.3, 0.12, 0.3);
  g.fillStyle = ink(C.trainCream, 'print'); D.rect(g, -1.1, 0.75, 2.2, 0.08); D.rect(g, -0.95, 1.25, 0.5, 0.25, 0.04);
  g.fillStyle = ink(C.mustard, 'print'); D.ell(g, 1.0, 0.8, 0.07, 0.07);
}, { w: 2.5, h: 1.75, name: 'toy train engine' });
const carriage = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#2a2622'); for (const x of [-0.8, 0.8]) D.ell(g, x, 0.2, 0.2, 0.2);
  g.fillStyle = ink(C.train); D.rect(g, -1.2, 0.3, 2.4, 1.15, 0.08);
  g.fillStyle = ink(C.trainCream); D.rect(g, -1.25, 1.4, 2.5, 0.16, 0.06);
  g.fillStyle = ink(C.trainCream, 'print'); D.rect(g, -1.2, 0.36, 2.4, 0.2); for (let k = 0; k < 5; k++) D.rect(g, -1.0 + k * 0.42, 0.75, 0.28, 0.4, 0.04);
  g.fillStyle = ink('#3a2a22', 'print'); for (let k = 0; k < 5; k++) D.rect(g, -0.97 + k * 0.42, 0.78, 0.22, 0.2, 0.03);
}, { w: 2.6, h: 1.65, name: 'toy train carriage' });
const milestone = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#f0eadc'); D.rect(g, -0.25, 0, 0.5, 0.55, 0.04); D.ell(g, 0, 0.55, 0.25, 0.2);
  g.fillStyle = ink('#e0b23a', 'print'); D.ell(g, 0, 0.62, 0.25, 0.14); g.fillStyle = ink('#3a3a3a', 'print'); D.rect(g, -0.12, 0.25, 0.24, 0.05);
}, { w: 0.6, h: 0.8, name: 'milestone' });

// Kath-Kuni house walls: stone courses banded with timber beams, a carved wooden balcony band, small lit windows
const kathKuniWall = (gable = false) => (P) => {
  const { box, r } = P, W = box.w, Hh = box.h;
  P.gradient(P2.shade(C.stone, 0.06), P2.shade(C.stone, -0.1), 0.5); P.felt(0.6);
  const top = gable ? Math.min(Hh, 4.0) : Hh;
  for (let y = 0.0, k = 0; y < top - 0.1; y += 0.62, k++) {
    P.layer((g) => { for (let x = box.x0 + (k % 2) * 0.22; x < box.x1; x += 0.44) { g.fillStyle = [C.stone, P2.shade(C.stone, -0.1), P2.shade(C.stone, 0.08)][Math.floor(r() * 3)]; D.rect(g, x + 0.02, y + 0.03, 0.4, 0.38, 0.06); } }, C.stone, { lip: 0.5, shadow: 0.6 });
    P.layer((g) => { g.fillStyle = k % 2 ? C.timber : C.timberLight; D.rect(g, box.x0 - 0.1, y + 0.43, W + 0.2, 0.16); }, C.timber, { lip: 0.7 });
  }
  if (!gable) {
    // the upper storey's carved wooden balcony
    P.layer((g) => { g.fillStyle = C.timber; D.rect(g, box.x0 - 0.15, Hh * 0.62, W + 0.3, Hh * 0.3, 0.04); }, C.timber, { lip: 0.8 });
    P.draw((g) => { g.strokeStyle = P2.rgba(C.timberLight, 0.85); g.lineWidth = 0.06; for (let x = box.x0 + 0.15; x < box.x1; x += 0.28) { g.beginPath(); g.moveTo(x, Hh * 0.64); g.lineTo(x + 0.14, Hh * 0.76); g.lineTo(x, Hh * 0.88); g.stroke(); } });
    const win = (cx, cy) => { P.layer((g) => { g.fillStyle = '#3a2618'; D.rect(g, cx - 0.32, cy - 0.32, 0.64, 0.64, 0.04); }, '#3a2618', { lip: 0.6 }); P.layer((g) => { g.fillStyle = '#ffc45a'; D.rect(g, cx - 0.2, cy - 0.2, 0.4, 0.4, 0.03); }, '#ffc45a', { lip: 0 }); P.glow((g) => { g.fillStyle = '#fff'; D.rect(g, cx - 0.2, cy - 0.2, 0.4, 0.4, 0.03); }); };
    win(box.x0 + W * 0.3, Hh * 0.77); win(box.x0 + W * 0.7, Hh * 0.77); win(box.x0 + W * 0.72, Hh * 0.32);
    P.layer((g) => { g.fillStyle = '#4a2c1a'; D.rect(g, box.x0 + W * 0.22, 0, 0.62, 1.3, 0.05); }, '#4a2c1a', { lip: 0.7 });
    P.draw((g) => { g.fillStyle = P2.rgba(C.mustard, 0.9); g.beginPath(); g.arc(box.x0 + W * 0.22 + 0.48, 0.65, 0.05, 0, 7); g.fill(); });
    // marigold strings over the door and a red rhododendron pot
    P.layer((g) => { for (let k = 0; k < 7; k++) flower(g, box.x0 + W * 0.2 + k * 0.12, 1.45 - Math.sin(k / 6 * Math.PI) * 0.12, 0.06, '#f0a02a', null); }, '#f0a02a', { lip: 0.5 });
  } else {
    P.layer((g) => { g.fillStyle = C.timber; D.poly(g, [[box.x0, top], [box.x1, top], [(box.x0 + box.x1) / 2, Hh]]); }, C.timber, { lip: 0.7 });
    P.draw((g) => { g.strokeStyle = P2.rgba(C.timberLight, 0.8); g.lineWidth = 0.06; for (let k = 1; k < 4; k++) { const y = top + (Hh - top) * k / 4; g.beginPath(); g.moveTo(box.x0 + (box.w / 2) * k / 4, y); g.lineTo(box.x1 - (box.w / 2) * k / 4, y); g.stroke(); } });
  }
  P.innerShade(P2.shade(C.stone, -0.55), { alpha: 0.22, blurPx: 10 });
};
// slate roofs: rows of grey stone slabs, each row a glued layer with a pale lower edge, laid from the eave up
const slateRoof = (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(C.slate, 0.08), P2.shade(C.slate, -0.12), 0.5);
  for (let y = box.y0, k = 0; y < box.y1; y += 0.42, k++) P.layer((g) => { for (let x = box.x0 - (k % 2) * 0.28; x < box.x1; x += 0.56) { g.fillStyle = [C.slate, C.slateDark, P2.shade(C.slate, 0.1)][Math.floor(r() * 3)]; D.rect(g, x + 0.02, y, 0.52, 0.5, 0.05); } }, C.slate, { lip: 0.6, shadow: 0.7 });
  P.innerShade('#2a2e34', { alpha: 0.25, blurPx: 8 });
};
// Christ Church: cream walls, mustard trim and buttresses, lancet windows of stained glass, a clock on the tower
const churchWall = (tower = false) => (P) => {
  const { box } = P, W = box.w, Hh = box.h;
  P.gradient(P2.shade(C.cream, 0.05), P2.shade(C.cream, -0.1), 0.5); P.felt(0.5);
  P.layer((g) => { g.fillStyle = C.mustard; D.rect(g, box.x0 - 0.1, -0.05, W + 0.2, 0.5); D.rect(g, box.x0, 0, 0.22, Hh); D.rect(g, box.x1 - 0.22, 0, 0.22, Hh); if (!tower) for (let x = box.x0 + W / 3; x < box.x1 - 0.3; x += W / 3) D.rect(g, x - 0.11, 0, 0.22, Hh * 0.9); }, C.mustard, { lip: 0.7 });
  const lancet = (cx, y0, w, h) => {
    const arch = (g, ww) => { g.beginPath(); g.moveTo(cx - ww / 2, y0); g.lineTo(cx - ww / 2, y0 + h - ww * 0.6); g.quadraticCurveTo(cx - ww / 2, y0 + h, cx, y0 + h + ww * 0.15); g.quadraticCurveTo(cx + ww / 2, y0 + h, cx + ww / 2, y0 + h - ww * 0.6); g.lineTo(cx + ww / 2, y0); g.closePath(); g.fill(); };
    P.layer((g) => { g.fillStyle = C.mustard; arch(g, w + 0.18); }, C.mustard, { lip: 0.7 });
    P.layer((g) => { g.fillStyle = C.glassA; arch(g, w); }, C.glassA, { lip: 0, shadow: 0.6 });
    P.draw((g) => { g.fillStyle = P2.rgba(C.glassB, 0.85); D.rect(g, cx - w / 2, y0 + h * 0.4, w, h * 0.18); g.fillStyle = P2.rgba('#b8303a', 0.8); D.ell(g, cx, y0 + h * 0.78, w * 0.22, w * 0.22); });
    P.glow((g) => { g.fillStyle = '#fff'; arch(g, w); });
  };
  if (tower) {
    lancet(0, Hh * 0.2, 0.55, 1.6);
    P.layer((g) => { g.fillStyle = C.mustard; g.beginPath(); g.arc(0, Hh * 0.78, 0.62, 0, 7); g.fill(); }, C.mustard, { lip: 0.7 });
    P.layer((g) => { g.fillStyle = '#f8f2e2'; g.beginPath(); g.arc(0, Hh * 0.78, 0.5, 0, 7); g.fill(); }, '#f8f2e2', { lip: 0.5 });
    P.draw((g) => { g.strokeStyle = '#2a2420'; g.lineWidth = 0.07; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, Hh * 0.78); g.lineTo(0.05, Hh * 0.78 + 0.36); g.moveTo(0, Hh * 0.78); g.lineTo(0.28, Hh * 0.78 - 0.05); g.stroke(); g.fillStyle = '#2a2420'; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.28; g.beginPath(); g.arc(Math.cos(a) * 0.42, Hh * 0.78 + Math.sin(a) * 0.42, 0.03, 0, 7); g.fill(); } });
    P.layer((g) => { g.fillStyle = '#3a3428'; for (const dx of [-0.35, 0.35]) { g.beginPath(); g.moveTo(dx - 0.18, Hh * 0.88); g.lineTo(dx - 0.18, Hh * 0.95); g.quadraticCurveTo(dx, Hh * 0.99, dx + 0.18, Hh * 0.95); g.lineTo(dx + 0.18, Hh * 0.88); g.fill(); } }, '#3a3428', { lip: 0.4 });   // the belfry
  } else {
    for (let k = 0; k < 3; k++) lancet(box.x0 + W * (k + 0.5) / 3, 1.0, 0.5, 2.0);
  }
  P.innerShade(P2.shade(C.cream, -0.55), { alpha: 0.2, blurPx: 10 });
};
const churchGable = (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.cream, 0.02), P2.shade(C.cream, -0.14), 0.5); P.felt(0.5);
  P.layer((g) => { g.fillStyle = C.mustard; D.rect(g, box.x0 - 0.1, -0.05, box.w + 0.2, 0.5); }, C.mustard, { lip: 0.7 });
  const cx = (box.x0 + box.x1) / 2;
  P.layer((g) => { g.fillStyle = C.mustard; g.beginPath(); g.arc(cx, box.h * 0.68, 0.55, 0, 7); g.fill(); }, C.mustard, { lip: 0.7 });
  P.layer((g) => { g.fillStyle = C.glassB; g.beginPath(); g.arc(cx, box.h * 0.68, 0.42, 0, 7); g.fill(); }, C.glassB, { lip: 0 });
  P.draw((g) => { g.strokeStyle = P2.rgba(C.glassA, 0.9); g.lineWidth = 0.05; for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI; g.beginPath(); g.moveTo(cx - Math.cos(a) * 0.42, box.h * 0.68 - Math.sin(a) * 0.42); g.lineTo(cx + Math.cos(a) * 0.42, box.h * 0.68 + Math.sin(a) * 0.42); g.stroke(); } });
  P.glow((g) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, box.h * 0.68, 0.42, 0, 7); g.fill(); });
  P.innerShade(P2.shade(C.cream, -0.55), { alpha: 0.22, blurPx: 10 });
};
const spireRoof = (P) => { P.gradient(P2.shade(C.slateDark, 0.12), P2.shade(C.slateDark, -0.1), 0.5); P.marks('scale', { color: P2.shade(C.slateDark, -0.3), alpha: 0.5, size: 0.12 }); P.innerShade('#22262c', { alpha: 0.25, blurPx: 6 }); };
// a far ridge sail: blue-green forest slopes, a snow cap on the back ones, a darker band of deodars at the foot
const ridgePaint = (k, snowy) => (P) => {
  const { box } = P, c = P2.shade(C.ridge, -0.22 + k * 0.1);
  P.gradient(P2.shade(c, 0.08), P2.shade(c, -0.1), 0.5); P.felt(0.6);
  if (snowy) P.layer((g) => { g.fillStyle = C.snow; g.beginPath(); g.moveTo(box.x0, box.h * 0.66); for (let t = 0; t <= 1.001; t += 0.06) g.lineTo(box.x0 + t * box.w, box.h * (0.64 + 0.08 * Math.sin(t * 17))); g.lineTo(box.x1, box.y1 + 1); g.lineTo(box.x0, box.y1 + 1); g.fill(); }, C.snow, { lip: 0.8 });
  P.layer((g) => { g.fillStyle = P2.shade(C.deodar, -0.05 + k * 0.05); for (let x = box.x0 + 0.3; x < box.x1; x += 0.55) { g.beginPath(); g.moveTo(x - 0.28, 0); g.lineTo(x, 0.9 + Math.sin(x * 3) * 0.25); g.lineTo(x + 0.28, 0); g.fill(); } }, C.deodar, { lip: 0.6 });
  P.innerShade(P2.shade(c, -0.5), { alpha: 0.22, blurPx: 9 });
};

// ---- the state ---------------------------------------------------------------------------------------------------
const lifeAt = { chimneys: [], goats: [] };
let churchZ = -175;

export default {
  id: 'himachal', name: 'Himachal Pradesh', short: 'Himachal',
  line: 'Deodar slopes and apple terraces, the toy train climbing, and Christ Church on the ridge at Shimla.',
  town: 'Shimla',
  stamp: { color: '#3f6f62', svg: '<svg viewBox="0 0 20 24"><path d="M10 2 15 9h-3l4 6h-4l3 5H5l3-5H4l4-6H5z" fill="#f4ecd6"/><circle cx="15.5" cy="18" r="2" fill="#e85a4a"/></svg>' },
  ground: C.ground, wash: C.wash,
  light: { key: '#fff0dc', ki: 3.0, fill: '#c8d2e6', fi: 0.85, sky: '#eef3ff', skyG: '#8a9a7a', si: 0.45, leak: '#4a6a6a',
    post: { haze: '#b9c9c4', shadowTint: '#1c2a26', aoTint: '#2a3a30', greenDesat: 0.15, saturation: 0.95, exposure: 0.84 } },
  alt: 9.4,
  altAt(z, span, base) { return base + 1.4 * Math.exp(-(((z - churchZ) / 10) ** 2)); },   // a little lift past the church tower

  paintGround(t, W, span) {
    const { g, ppu, X, Z, rnd, torn, band, ribbon, drifts } = t, { zNear, zFar } = span;
    const z0 = zFar - 2, z1 = zNear + 4;
    // contour terraces: wavy torn strips across the slopes either side of the road, two greens, a darker step line
    for (const side of [-1, 1]) for (let k = 0; k < 16; k++) {
      const zc = zNear - 4 - k * ((zNear - zFar) / 16) - rnd() * 2, ph = rnd() * 6;
      const x0 = W.laneX(zc) + side * (4.5 + rnd() * 2), x1 = x0 + side * (14 + rnd() * 16), pts = [], pts2 = [];
      for (let s = 0; s <= 1.001; s += 0.05) { const x = x0 + (x1 - x0) * s, zz = zc + Math.sin(s * 5 + ph) * 1.2 + s * side * 0.8; pts.push([x, zz]); pts2.unshift([x, zz + 1.6 + Math.sin(s * 7 + ph) * 0.2]); }
      torn([...pts, ...pts2], P2.rgba(k % 2 ? C.terraceA : C.terraceB, 0.75), 'rgba(250,248,232,0.4)');
      g.strokeStyle = P2.rgba(C.terraceEdge, 0.55); g.lineWidth = 0.18 * ppu; g.beginPath(); pts2.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z)))); g.stroke();
      // orchard rows on some terraces: dark green dots
      if (k % 3 === 1) for (let s = 0.1; s < 0.95; s += 0.08) { const x = x0 + (x1 - x0) * s; g.fillStyle = P2.rgba(C.leafDeep, 0.55); g.beginPath(); g.arc(X(x), Z(zc + 0.8 + Math.sin(s * 5 + ph) * 1.2), 0.32 * ppu, 0, 7); g.fill(); }
    }
    // the hill road: a torn strip of pale grey-buff, a darker verge, milestone dots
    torn(band(W.laneX, (z) => 1.45 + Math.sin(z * 0.4) * 0.1, z0, z1), C.road);
    for (const sd of [-1, 1]) ribbon((z) => W.laneX(z) + sd * 1.65, 0.3, P2.rgba(C.roadEdge, 0.4), z0, z1, 0.12);
    ribbon(W.laneX, 0.12, P2.rgba('#f4efe2', 0.7), z0, z1, 0.05);
    for (let z = z1; z > z0; z -= 0.45) { const x = W.laneX(z) + (rnd() - 0.5) * 2.2; g.fillStyle = P2.rgba(P2.shade(C.road, -0.25), 0.4); g.beginPath(); g.arc(X(x), Z(z), 0.06 * ppu, 0, 7); g.fill(); }
    // the narrow-gauge track: beside the road, then a spur across to the station
    const trackX = (z) => W.laneX(z) + 2.6;
    const st = zNear - 52, spur = []; for (let s = 0; s <= 1.001; s += 0.05) spur.push([trackX(st + 4) + s * 18, st + 4 - Math.sin(s * Math.PI * 0.5) * 3]);
    const rails = (pts) => { g.strokeStyle = P2.rgba(C.rail, 0.35); g.lineWidth = 0.55 * ppu; g.beginPath(); pts.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z)))); g.stroke(); g.strokeStyle = P2.rgba(C.rail, 0.8); g.lineWidth = 0.08 * ppu; for (const o of [-0.22, 0.22]) { g.beginPath(); pts.forEach(([x, z], i) => (i ? g.lineTo(X(x + o * 0.3), Z(z + o)) : g.moveTo(X(x + o * 0.3), Z(z + o)))); g.stroke(); } };
    const main = []; for (let z = z1; z >= z0; z -= 0.5) main.push([trackX(z), z]);
    rails(main); rails(spur);
    // the station platform: a torn strip of pale stone along the spur
    torn([[spur[4][0], st + 1], [spur[19][0], st - 1.5], [spur[19][0], st + 0.2], [spur[4][0], st + 2.6]], P2.rgba('#e2dccb', 0.9));
    drifts((px, py) => { if (rnd() < 0.6) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#6f5a3a' : '#4f6a3a', 0.6); g.lineWidth = 1.3; g.beginPath(); g.moveTo(px, py); g.lineTo(px + (rnd() - 0.5) * 4, py - 2 - rnd() * 3); g.stroke(); } else { g.fillStyle = rnd() < 0.5 ? P2.rgba(C.rhodo, 0.8) : P2.rgba('#f4efe0', 0.85); g.beginPath(); g.arc(px, py, 1.6, 0, 7); g.fill(); } }, { n: 30000 });
  },

  *build(W, span) {
    const { H, routeX, laneX } = W, { zNear, zFar } = span;
    lifeAt.chimneys.length = 0; lifeAt.goats.length = 0;
    churchZ = zNear - 45;
    const S = {};
    for (const [k, mk, n, cross] of [['deodar', deodar, 5, true], ['apple', appleTree, 5, true], ['rhodo', rhodo, 3, false], ['woman', woman, 3, false], ['shepherd', shepherd, 1, false], ['goat', goat, 3, false], ['crates', crates, 1, false], ['terrace', terraceWall, 3, false], ['rock', rock, 3, false], ['fern', fern, 2, false], ['milestone', milestone, 1, false]]) {
      S[k] = W.stamp(mk, n, { cross, salt: 600 + k.length * 37 + n }); yield;
    }
    // milestones along the road
    for (let z = zNear - 6; z > zFar + 4; z -= 17) { const x = laneX(z) - 2.1; W.place(S.milestone, x, z, { scale: 1.2 }); W.mark(x, z, 0.8); }
    yield;
    // the village: Kath-Kuni houses either side of the road, each with a small scene at its door
    const homes = [[zNear - 14, -7.2, 0.3], [zNear - 19, 7.8, -0.35], [zNear - 25, -9.5, 0.2], [zNear - 29, 8.5, -0.25]];
    for (const [i, [z, off, yaw]] of homes.entries()) {
      const x = laneX(z) + off, dims = { w: 3.8 + (i % 2) * 0.5, d: 3.4, wallH: 4.0 + (i % 2) * 0.4, roofH: 1.9 };
      const node = boxFold({ ...dims, overhang: 0.35, paper: H.paper, seed: 1200 + i * 17, print: H.cardOpts(x, z), paints: { front: kathKuniWall(false), gable: kathKuniWall(true), roof: slateRoof } });
      const ch = W.card(P2.shape.roundedRect(0.5, 1.0, 0.06), (P) => { P.gradient(P2.shade(C.stone, 0.1), P2.shade(C.stone, -0.15), 0.4); P.marks('brick', { color: P2.shade(C.stone, -0.45), alpha: 0.55, size: 0.16 }); }, 1231 + i);
      ch.position.set(-dims.w * 0.25, -0.2, -0.05); node.userData.ridge.add(ch);
      const top = new H.THREE.Object3D(); top.position.set(0, 1.1, 0); ch.add(top); lifeAt.chimneys.push({ object: top, offset: [0, 0, 0] });
      const h = W.node(node, x, z, { height: dims.wallH + dims.roofH, yaw: W.yawFor(x, z) + yaw * 0.6, solid: 3 });
      H.glowing(h.group); W.mark(x, z, 3.9);
      const sx = x + Math.sign(off) * (dims.w / 2 + 1.1), sz = z + dims.d / 2 + 1.0;
      const got = W.group(sx, sz, [['woman', 'crates', 'fern'], ['goat', 'rhodo'], ['crates', 'woman', 'rock'], ['shepherd', 'goat', 'fern']][i], S, 0.8, { sway: ['fern', 'rhodo'] });
      for (const [k, hh] of got) if (k === 'goat') lifeAt.goats.push(hh);
      W.mark(sx, sz, 2.2);
      yield;
    }
    // the toy train at its station on the spur: engine and three carriages in profile, a few passengers
    {
      const st = zNear - 52, x0 = laneX(st + 4) + 2.6;
      const parts = [engine(), carriage(), carriage(), carriage()];
      parts.forEach((p, k) => { const s = 3 + k * 2.75, x = x0 + s + 0.6, z = st + 4 - Math.sin((s / 18) * Math.PI * 0.5) * 3 - 0.2; W.put(p, x, z, { yaw: Math.atan2(routeX(z) - x, 39) * 0.5 }); });
      W.mark(x0 + 9, st + 2, 7);
      const pz = st + 0.6; W.group(x0 + 6, pz, ['woman', 'crates'], S, 0.7);
      yield;
    }
    // CHRIST CHURCH: a cream nave (box fold) and its clock tower with a slate spire (square prism), beside the road
    {
      const z = churchZ, side = routeX(z) - laneX(z) > 0 ? -1 : 1, x = laneX(z) + side * 9.5, yaw = W.yawFor(x, z) + side * 0.25;
      const nave = boxFold({ w: 5.4, d: 7.0, wallH: 4.4, roofH: 3.0, overhang: 0.3, paper: H.paper, seed: 1301, print: H.cardOpts(x, z), paints: { front: churchWall(false), gable: churchGable, roof: slateRoof } });
      const nh = W.node(nave, x, z - 1.5, { height: 7.4, yaw, solid: 3.5 }); H.glowing(nh.group);
      const tx = x - side * 3.4, tz = z + 1.6;
      const tower = prismFold([[-1.2, 0], [1.2, 0], [1.2, -2.4], [-1.2, -2.4]], { h: 9.6, roof: 'pyramid', roofH: 3.6, center: true, paper: H.paper, seed: 1311, print: H.cardOpts(tx, tz), paints: { wall: [churchWall(true), churchWall(true), churchWall(true), churchWall(true)], roof: spireRoof } });
      const th = W.node(tower, tx, tz, { height: 13.2, yaw, solid: 1.8 }); H.glowing(th.group);
      W.landmark({ x: tx, z: tz, hinge: th, burst: [C.cream, C.mustard, C.apple, C.glassB, '#f4efe0'] });
      W.mark(x, z, 6.5); W.mark(tx, tz, 2.5);
      W.group(x + side * 4.5, z + 5, ['woman', 'rhodo', 'fern'], S, 0.8, { sway: ['rhodo', 'fern'] }); W.mark(x + side * 4.5, z + 5, 2);
      yield;
    }
    // ridge sails: nested blue-green slopes at the frame's sides, snow on the back ones
    for (const [z, off, w, h] of [[zNear - 8, -24, 14, 7], [zNear - 36, 26, 16, 8], [zNear - 60, -27, 15, 7.5], [zNear - 80, 24, 14, 7], [zNear - 48, -36, 18, 9]]) {
      const x = laneX(z) + off, r = P2.rng(cellSeed(x, z, 41));
      H.stack(x, z, [0, 1, 2, 3].map((k) => ({ pts: P2.roughen(sail(w * (1 - k * 0.13), h * (1 - k * 0.2), { lean: k % 2 ? 0.2 : -0.15, r }), r, { amp: 0.04 }), d: k * 0.8, dx: (k - 1.5) * 0.7, paint: ridgePaint(k, k < 2) })), { yaw: W.yawFor(x, z), solid: w * 0.3 });
      W.mark(x, z, w * 0.5);
      yield;
    }
    // the fill: deodar forests where the noise is high, terraced orchards in the middle, open slopes where it is low
    const ph = [2.1, 0.6, 3.7, 1.4];
    const lush = (x, z) => 0.5 + 0.26 * Math.sin(x * 0.12 + ph[0]) * Math.sin(z * 0.11 + ph[1]) + 0.15 * Math.sin(x * 0.21 + z * 0.13 + ph[2]) + 0.1 * Math.sin(x * 0.06 - z * 0.3 + ph[3]);
    const placed = [], trees = [];
    const KINDS = [['rhodo', 3], ['woman', 0.6], ['goat', 2], ['crates', 0.8], ['terrace', 0.8], ['rock', 1.5], ['fern', 2.5], ['shepherd', 0.3]];
    for (let gz = zNear - 3; gz >= zFar + 2; gz -= 3.3) {
      for (let gx = -36; gx <= 36; gx += 3.3) {
        const r = P2.rng(cellSeed(gx, gz, 131)), x = routeX(gz) + gx + (r() - 0.5) * 2.6, z = gz + (r() - 0.5) * 2.6, l = lush(x, z);
        if (l < 0.27 || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 3.1) || !W.free(x, z, 0.8)) continue;
        placed.push([x, z]);
        if (l > 0.55 && trees.every(([tx, tz]) => Math.hypot(x - tx, z - tz) > 3.8) && W.free(x, z, 3.6)) {
          trees.push([x, z]);
          const forest = l > 0.66;
          W.place(forest ? S.deodar : S.apple, x, z, { cross: true, sway: forest ? 0.45 : 0.7, scale: 0.9 + r() * 0.2, r });
        } else if (l > 0.42 && r() < 0.16) {
          // a terrace: two or three wall cards in a row along the contour, an apple tree behind
          for (let k = 0; k < 2; k++) { const xx = x + (k - 0.5) * 3.3, zz = z + Math.sin(k + x) * 0.4; if (W.free(xx, zz, 0.2)) W.place(S.terrace, xx, zz, { yaw: W.yawFor(xx, zz) * 0.6, r }); }
          if (W.free(x, z - 2.5, 3.6)) W.place(S.apple, x + (r() - 0.5) * 3, z - 2.5, { cross: true, sway: 0.7, scale: 0.85, r });
        } else {
          const n = 2 + Math.floor(r() * 3), kinds = [];
          for (let guard = 0; kinds.length < n && guard < 40; guard++) { const k = pickW(r, KINDS); if (!kinds.includes(k)) kinds.push(k); }
          for (const [k, hh] of W.group(x, z, kinds, S, 0.95, { sway: ['rhodo', 'fern'] })) if (k === 'goat') lifeAt.goats.push(hh);
        }
      }
      yield;
    }
    for (let gz = zNear - 3; gz >= zFar + 2; gz -= 2.4) {
      for (let gx = -34; gx <= 34; gx += 2.4) {
        const r = P2.rng(cellSeed(gx, gz, 151)), x = routeX(gz) + gx + (r() - 0.5) * 1.8, z = gz + (r() - 0.5) * 1.8;
        if (lush(x, z) < 0.4 || r() < 0.45 || !W.free(x, z, 0.3) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 2.3)) continue;
        placed.push([x, z]);
        W.place(S[pickW(r, [['fern', 3], ['rock', 1.5], ['rhodo', 1]])], x, z, { scale: 0.6 + r() * 0.25, sway: 0.5, r });
      }
      yield;
    }
  },

  life(L) {
    const kinds = [
      L.mist({ count: 6, size: [6, 9], y: 1.2, alpha: 0.12, color: '#eef2f0' }),
      L.flock({ size: 3, height: 6.5, colors: ['#5a4434', '#6a5040'], every: 24, wing: 0.5, flap: 3.5 }),
      L.fallers({ count: 34, cut: 'streak', colors: ['#6a8a6a', '#8a7a52'], size: [0.12, 0.18], fall: [0.5, 0.9], land: 7 }),
      L.puffs({ at: lifeAt.chimneys, perEmitter: 3, life: 5, rise: 0.4, size: [0.13, 0.28], colors: ['#e8ecec', '#dde2e2'] }),
      L.cloudShadows({ count: 3, alpha: 0.12 }),
    ];
    for (const h of lifeAt.goats) L.critter(h.group, { behaviour: 'graze', roam: 1.0 });
    return kinds;
  },

  // a lilting 3/4 folk tune in D major: oom-pah-pah under a stepping melody
  score: {
    bpm: 80, gain: 0.48, wet: 0.3, reverbDuration: 2.4, seed: 101,
    bars: [
      [[38, 50, 54], [[0, 66], [1, 69, 0.85], [2, 71, 0.8]]],      // D
      [[38, 50, 54], [[0, 74], [2, 71, 0.85]]],                    // D
      [[43, 50, 55], [[0, 71], [1, 69, 0.85], [2, 67, 0.8]]],      // G
      [[45, 52, 57], [[0, 69], [2, 64, 0.8]]],                     // A
      [[38, 50, 54], [[0, 66], [1, 67, 0.85], [2, 69, 0.85]]],     // D
      [[47, 50, 54], [[0, 71], [1.5, 69, 0.85]]],                  // Bm
      [[43, 50, 55], [[0, 67], [1, 66, 0.85], [2, 64, 0.8]]],      // G
      [[45, 52, 57], [[0, 62, 0.9], [1, 64, 0.8], [2, 61, 0.75]]], // A -> D
    ].map(([[b, t1, t2], m]) => ({ beats: 3, bass: [[0, b, 0.28], [1, t1, 0.14], [2, t2, 0.13]], melody: mel(m, 0.2) })),
  },
  air: { type: 'bandpass', freq: 720, q: 0.45, level: 0.009 },
  accent: { kind: 'bell', notes: [79, 74], every: [9, 16], vel: 0.035, dur: 1.4 },
  chime: [62, 66, 69, 74],
};
void smooth;
