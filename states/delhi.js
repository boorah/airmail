// airmail / states/delhi.js: DELHI, the traveller's HOME (the most-visited state), on a warm, hazy afternoon.
// Old city meets avenue, in route order: first the CHAOS of Old Delhi / Chandni Chowk (a narrow lane between packed
// havelis with jharokhas, shop boards and AC boxes, tangled overhead wires strung across the lane on poles, cycle
// rickshaws, green-and-yellow autos, marigold and vegetable carts, a cow, pigeons); then the long red-sandstone RED
// FORT wall, crenellated, with the Lahori Gate and its white-domed chhatris and the tricolour; then the elevated
// METRO crossing on pillars with a train; then the calm green AVENUE (Kartavya Path: lawns, long canals, rows of neem
// and jamun, lamps, ice-cream carts and balloon sellers) culminating in INDIA GATE, pale buff, which the plane dips
// and flies THROUGH (altAt + thread), its empty canopy (chhatri) on the axis beyond.
//
// PALETTE  ground #e4d4b4 (dusty warm buff); lead the city's warm reds and buffs: Red Fort sandstone #b4553a /
//          #cf7656, India Gate buff #dcc69c / #c2a878; faded haveli pastels #e7b3a0 #e6cd8c #9fc0c4 #d6a3b6 #c9d6a8;
//          accents auto green #3e7a4c + yellow #e6c43a, marigold #ec8f22, tricolour saffron #ee8a2e / green #2f7a3a;
//          lawns #bfc488, canal #93b8c0; ink #3a2216. Shadows warm umber (#3a1e10), haze golden #e6cfa6.
// LIGHT    a warm, hazy afternoon: key #ffd9a8 from the side, peach fill, golden haze; nothing cool here.
// TYPES    havelis, the Lahori Gate, its towers: prism folds (with hinged chhatris and the flag on their lids); the fort
//          wall: long crenellated cards in two layers; wires: cards strung across the lane on their poles; metro:
//          platforms (deck on pillars) with a train on the deck; India Gate: two parallel big cards with the arch cut to
//          the base; trees: crosses; vehicles, carts, people, animals, lamps, hedges: cards.
// LIFE     pigeon flocks, kites in the sky, golden dust motes, cloud shadows.
// SOUND    Raag Yaman feel (raised fourth), 84 bpm, broken chords; the city's low hum; a cycle-rickshaw bell.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { prismFold, platform } from 'papercraft/lib/paperkit-3d.js';
import { D, crownOutline, mound, flower, pickW, cellSeed } from '../kit.js';
import { broken, mel } from '../audio.js';

const C = {
  ground: '#e4d4b4', lane: '#d2c3a4', laneDark: '#b6a586', lawn: '#bfc488', lawnDeep: '#a7b077', canal: '#93b8c0', canalDeep: '#6f9aa6',
  walk: '#d9a68a', fort: '#b4553a', fortLight: '#cf7656', fortDeep: '#8c3c28', marble: '#f2eadb', ig: '#dcc69c', igDeep: '#c2a878', igPale: '#efe3c6',
  neem: '#6f8442', neemDeep: '#4f6332', neemLight: '#9aa75c', jamun: '#3f6a3e', jamunLight: '#5f8a52', jamunFruit: '#4a2a5a',
  autoG: '#3e7a4c', autoY: '#e6c43a', tyre: '#3a2e28', steel: '#b8b4ac', metro: '#d9d4c8', metroStripe: '#c4483a',
  pastel: ['#e7b3a0', '#e6cd8c', '#9fc0c4', '#d6a3b6', '#c9d6a8', '#e5c39b'], shutter: '#3f8a76', tank: '#3b3530',
  board: ['#c4483a', '#e6c43a', '#3f6fa8', '#2f7a3a', '#e07a2a'], wire: '#2e2622',
  marigold: '#ec8f22', marigoldY: '#f2c230', saffron: '#ee8a2e', flagGreen: '#2f7a3a', navy: '#2a3a7a',
  skin: '#c98a5e', cream: '#f4e6c8', ink: '#3a2216',
  cloth: ['#d9563a', '#3f6fa8', '#e6c43a', '#7a5aa0', '#2f8a7a', '#e35f8a'],
};
const IG_Z = -302;   // India Gate across the avenue
const FORT_Z = -261, METRO_Z = -276, OLD_END = -255;

// ---- trees -----------------------------------------------------------------------------------------------------------
const paintNeem = (P) => {
  const { box, r } = P, top = box.y1, trunkTop = box.h * 0.32;
  P.gradient(P2.shade(C.neem, 0.12), P2.shade(C.neem, -0.14), 0.6); P.felt(0.9);
  const T = box.w * 0.12, sy = trunkTop + box.h * 0.08;
  P.layer((g) => { P2.fillLimb(g, 0, -0.2, 0, sy * 0.6, (r() - 0.5) * T * 0.3, sy, T, T * 0.55); for (let i = 0; i < 6; i++) { const a = (i / 5 - 0.5) * 2.2, ex = Math.sin(a) * box.w * 0.4, ey = sy + Math.cos(a) * (top - sy) * 0.62; P2.fillLimb(g, 0, sy, ex * 0.3, sy + (ey - sy) * 0.7, ex, ey, T * 0.34, T * 0.09); } }, '#5e3f28', { lip: 0.8 });
  const ry = (top - trunkTop) / 2, cy = trunkTop + ry, sprays = [];
  for (let guard = 0; sprays.length < 16 && guard < 500; guard++) { const a = r() * Math.PI * 2, rr = Math.sqrt(r()) * 0.84, x = Math.cos(a) * box.w * 0.44 * rr, y = cy + Math.sin(a) * ry * rr; if (sprays.some(([qx, qy]) => Math.hypot(qx - x, qy - y) < box.w * 0.16)) continue; sprays.push([x, y, a]); }
  const L = box.w * 0.09;
  P.layer((g) => sprays.forEach(([x, y, a], i) => { g.fillStyle = i % 3 === 2 ? C.neemLight : P2.shade(C.neemDeep, 0.08); for (let k = -2; k <= 2; k++) P2.fillLeaf(g, x + Math.cos(a) * k * L * 0.45, y + Math.sin(a) * k * L * 0.45, L, a + (k % 2 ? 0.9 : -0.9), 0.36); }), C.neemDeep, { lip: 0.7, depth: 0.8 });
  P.layer((g) => sprays.forEach(([x, y], i) => { if (i % 2) return; g.fillStyle = i % 4 ? '#e9d27a' : '#f2e6b0'; for (let k = 0; k < 4; k++) D.ell(g, x + (k - 1.5) * L * 0.25, y - L * 0.5 - (k % 2) * L * 0.2, L * 0.14, L * 0.16); }), '#e9d27a', { lip: 0.6, depth: 0.6 });
  P.innerShade(P2.shade(C.neemDeep, -0.5), { alpha: 0.32, blurPx: 10 });
};
// jamun: a tall dense dome of dark glossy leaves, pale leaf highlights, purple-black fruit clusters
const paintJamun = (P) => {
  const { box, r } = P, top = box.y1, trunkTop = box.h * 0.26;
  P.gradient(P2.shade(C.jamun, 0.12), P2.shade(C.jamun, -0.14), 0.6); P.felt(0.8);
  const T = box.w * 0.12, sy = trunkTop + box.h * 0.06;
  P.layer((g) => { P2.fillLimb(g, 0, -0.2, 0, sy * 0.6, 0, sy, T, T * 0.6); for (let i = 0; i < 4; i++) { const a = (i / 3 - 0.5) * 1.8, ex = Math.sin(a) * box.w * 0.34, ey = sy + Math.cos(a) * (top - sy) * 0.5; P2.fillLimb(g, 0, sy, ex * 0.3, sy + (ey - sy) * 0.7, ex, ey, T * 0.36, T * 0.1); } }, '#4e3424', { lip: 0.8 });
  const ry = (top - trunkTop) / 2, cy = trunkTop + ry, lv = [], Lb = box.w * 0.14;
  for (let guard = 0; lv.length < 20 && guard < 600; guard++) { const a = r() * 6.28, rr = Math.sqrt(r()) * 0.86, x = Math.cos(a) * box.w * 0.44 * rr, y = cy + Math.sin(a) * ry * rr; if (lv.some((q) => Math.hypot(q[0] - x, q[1] - y) < Lb * 0.8)) continue; lv.push([x, y, a]); }
  P.layer((g) => lv.forEach(([x, y, a], i) => { g.fillStyle = i % 3 ? P2.shade(C.jamun, -0.08) : C.jamunLight; P2.fillLeaf(g, x, y, Lb, a + 1.2, 0.42); }), C.jamun, { lip: 0.7, depth: 0.8 });
  P.layer((g) => lv.forEach(([x, y], i) => { if (i % 3) return; g.fillStyle = C.jamunFruit; for (let k = 0; k < 3; k++) D.ell(g, x + (k - 1) * Lb * 0.22, y - Lb * 0.35 - (k % 2) * Lb * 0.12, Lb * 0.12, Lb * 0.15); }), C.jamunFruit, { lip: 0.6 });
  P.innerShade(P2.shade(C.jamun, -0.55), { alpha: 0.32, blurPx: 10 });
};

// ---- the old city: havelis -------------------------------------------------------------------------------------------
// a haveli face: faded plaster, a shop at the foot (shutter or open goods), a bright signboard, arched windows with
// green shutters, a jharokha balcony, an AC box, wires along the wall, a parapet
const haveliWall = (wall, { shop = true, balcony = true, board = 0, goods = 0 } = {}) => (P) => {
  const { box, r } = P, W = box.w, Hh = box.h;
  P.gradient(P2.shade(wall, 0.06), P2.shade(wall, -0.14), 0.5); P.felt(0.7);
  P.marks('dab', { color: P2.shade(wall, -0.25), alpha: 0.35, size: 0.08, density: 0.35 });                    // weathering
  if (shop) {
    const sx = box.x0 + W * 0.5;
    P.layer((g) => { g.fillStyle = P2.shade(wall, -0.35); D.rect(g, sx - W * 0.42, 0, W * 0.84, 1.9, 0.04); }, wall, { lip: 0.6 });
    if (goods % 2) P.layer((g) => { for (let k = 0; k < 8; k++) { g.fillStyle = C.cloth[(k + goods) % C.cloth.length]; D.rect(g, sx - W * 0.38 + k * W * 0.095, 0.15, W * 0.08, 1.5, 0.04); } }, C.cloth[0], { lip: 0.6 });
    else { P.layer((g) => { g.fillStyle = C.steel; D.rect(g, sx - W * 0.38, 0.1, W * 0.76, 1.65, 0.04); }, C.steel, { lip: 0.6 }); P.layer((g) => { g.fillStyle = P2.shade(C.steel, -0.18); for (let y = 0.25; y < 1.7; y += 0.24) D.rect(g, sx - W * 0.38, y, W * 0.76, 0.08); }, C.steel, { lip: 0.3 }); }
    P.layer((g) => { g.fillStyle = C.board[board % C.board.length]; D.rect(g, box.x0 + 0.15, 1.95, W - 0.3, 0.75, 0.06); }, C.board[0], { lip: 0.8, shadow: 1.2 });
    P.layer((g) => { g.fillStyle = C.cream; for (let k = 0; k < Math.floor((W - 1) / 0.45); k++) if (k % 4 !== 3) D.rect(g, box.x0 + 0.5 + k * 0.45, 2.15, 0.3, 0.35, 0.05); }, C.cream, { lip: 0.4 });
  }
  const cols = Math.max(1, Math.round(W / 1.5));
  for (let fl = 0; fl < Math.floor((Hh - 3.0) / 1.7); fl++) for (let k = 0; k < cols; k++) {
    const cx = box.x0 + W * (k + 0.5) / cols, cy = 3.7 + fl * 1.7;
    P.layer((g) => { g.fillStyle = P2.shade(wall, 0.15); D.rect(g, cx - 0.5, cy - 0.6, 1.0, 1.2, 0.4); }, wall, { lip: 0.7 });
    P.layer((g) => { g.fillStyle = (k + fl) % 3 ? C.shutter : '#f3c36a'; D.rect(g, cx - 0.34, cy - 0.46, 0.68, 0.9, 0.3); }, C.shutter, { lip: 0.4, shadow: 0.6 });
  }
  if (balcony) {
    const bx = box.x0 + W * (0.3 + r() * 0.4), by = Math.min(Hh - 1.4, 4.4);
    P.layer((g) => { g.fillStyle = P2.shade(wall, -0.12); D.rect(g, bx - 0.85, by - 0.7, 1.7, 1.4, 0.12); g.beginPath(); g.moveTo(bx - 0.95, by + 0.7); g.lineTo(bx, by + 1.15); g.lineTo(bx + 0.95, by + 0.7); g.fill(); }, wall, { lip: 0.8, shadow: 1.4 });
    P.layer((g) => { g.fillStyle = C.cream; for (let q = 0; q < 4; q++) D.rect(g, bx - 0.7 + q * 0.4, by - 0.55, 0.2, 0.55, 0.08); D.rect(g, bx - 0.9, by - 0.75, 1.8, 0.16); }, C.cream, { lip: 0.6 });
  }
  // the AC box and the wires along the wall
  P.layer((g) => { g.fillStyle = '#d8d4cc'; D.rect(g, box.x1 - 1.2, Hh * 0.55, 0.85, 0.55, 0.06); }, '#d8d4cc', { lip: 0.7, shadow: 1.2 });
  P.layer((g) => { g.fillStyle = C.wire; for (let k = 0; k < 3; k++) { const y = 2.95 + k * 0.16; g.beginPath(); g.moveTo(box.x0, y); for (let x = box.x0; x <= box.x1; x += 0.3) g.lineTo(x, y - 0.12 * Math.sin((x - box.x0) / W * Math.PI)); for (let x = box.x1; x >= box.x0; x -= 0.3) g.lineTo(x, y + 0.12 - 0.12 * Math.sin((x - box.x0) / W * Math.PI)); g.fill(); } }, C.wire, { lip: 0.2, shadow: 1 });
  P.layer((g) => { g.fillStyle = P2.shade(wall, 0.14); D.rect(g, box.x0 - 0.1, Hh - 0.4, W + 0.2, 0.4, 0.03); }, wall, { lip: 0.8 });
  P.innerShade(P2.shade(wall, -0.6), { alpha: 0.24, blurPx: 10 });
};
const haveliRoof = (wall, seed) => (P) => {
  const { box } = P, r = P2.rng(seed), m = Math.min(box.w, box.h);
  P.gradient(P2.shade(wall, 0.02), P2.shade(wall, -0.12), 0.5); P.felt(0.6);
  // the parapet round the terrace, a stair kiosk in one corner, the black tank on its stand in another, a washing line
  P.layer((g) => { g.fillStyle = P2.shade(wall, 0.16); D.rect(g, box.x0, box.y0, box.w, 0.3); D.rect(g, box.x0, box.y1 - 0.3, box.w, 0.3); D.rect(g, box.x0, box.y0, 0.3, box.h); D.rect(g, box.x1 - 0.3, box.y0, 0.3, box.h); }, wall, { lip: 0.8, shadow: 1 });
  const kx = r() < 0.5 ? box.x0 + 0.35 : box.x1 - 0.35 - m * 0.42;
  P.layer((g) => { g.fillStyle = P2.shade(wall, -0.2); D.rect(g, kx, box.y0 + 0.35, m * 0.42, m * 0.36, 0.06); }, wall, { lip: 0.7, shadow: 1.6 });
  const tx = kx < box.x0 + box.w / 2 ? box.x1 - 0.4 - m * 0.18 : box.x0 + 0.4 + m * 0.18, ty = box.y1 - 0.4 - m * 0.18, tr = m * 0.17;
  P.layer((g) => { g.fillStyle = C.tank; g.beginPath(); g.arc(tx, ty, tr, 0, 7); g.fill(); }, C.tank, { lip: 0.6, shadow: 1.8 });
  P.layer((g) => { g.fillStyle = '#6a625a'; D.rect(g, tx - tr * 0.5, ty - 0.06, tr, 0.12); }, C.tank, { lip: 0.3 });
  P.layer((g) => { const y0 = box.y0 + box.h * 0.6, x0 = box.x0 + 0.5, x1 = box.x1 - 0.5; g.fillStyle = '#6a625a'; D.rect(g, x0, y0, x1 - x0, 0.07); for (let k = 0; k < 3; k++) { g.fillStyle = C.cloth[(k * 2 + Math.floor(r() * 6)) % 6]; const x = x0 + (x1 - x0) * (0.15 + k * 0.3); D.poly(g, [[x, y0], [x + 0.55, y0], [x + 0.5, y0 - 0.55], [x + 0.05, y0 - 0.5]]); } }, C.cream, { lip: 0.5, shadow: 0.9 });
  P.innerShade(P2.shade(wall, -0.5), { alpha: 0.2, blurPx: 8 });
};

// ---- the old city's street: cards -------------------------------------------------------------------------------------
const K = {
  neem: (r) => { const h = 6.0 + r() * 1.4, w = h * (0.78 + r() * 0.1); return [P2.roughen(crownOutline(r, { w, h, trunk: 0.32, tw: w * 0.13, lobes: 9, depth: 0.12 }), r), paintNeem]; },
  jamun: (r) => { const h = 6.6 + r() * 1.2, w = h * (0.66 + r() * 0.08); return [P2.roughen(crownOutline(r, { w, h, trunk: 0.26, tw: w * 0.14, lobes: 10, depth: 0.08 }), r), paintJamun]; },
  auto: (r) => { const body = r() < 0.75 ? C.autoG : '#2f6a8a'; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.tyre); D.ell(g, -0.62, 0.24, 0.26, 0.26); D.ell(g, 0.72, 0.24, 0.26, 0.26);
    g.fillStyle = ink(body); D.poly(g, [[-0.95, 0.25], [1.05, 0.25], [1.05, 0.95], [0.75, 1.25], [-0.95, 1.25]]);
    g.fillStyle = ink(C.autoY); D.poly(g, [[-1.05, 1.2], [0.85, 1.2], [1.1, 1.5], [0.95, 1.95], [-1.0, 1.95]]);
    g.fillStyle = ink(C.ink, 'print'); D.rect(g, 0.35, 1.0, 0.55, 0.22, 0.05);
    g.fillStyle = ink(C.cream, 'print'); D.rect(g, -0.8, 0.55, 1.0, 0.12); D.ell(g, 0.95, 0.75, 0.09, 0.09);
    g.fillStyle = ink(C.autoY, 'print'); D.rect(g, -0.95, 0.3, 2.0, 0.13);
  }, { w: 2.4, h: 2.1, name: 'auto' }); },
  // a cycle rickshaw in profile: big wheels, the hooded passenger seat, the rider pedalling up front
  rickshaw: (r) => { const hood = [C.navy, '#8a2a3a', '#2f6a5a'][Math.floor(r() * 3)], shirt = C.cloth[Math.floor(r() * 6)]; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.tyre); D.ell(g, -0.75, 0.5, 0.5, 0.5); D.ell(g, 1.05, 0.38, 0.38, 0.38);
    g.fillStyle = ink('#d8cfc0', 'print'); D.ell(g, -0.75, 0.5, 0.3, 0.3); D.ell(g, 1.05, 0.38, 0.2, 0.2);
    g.fillStyle = ink(C.tyre, 'print'); D.ell(g, -0.75, 0.5, 0.1, 0.1); D.ell(g, 1.05, 0.38, 0.08, 0.08);
    g.fillStyle = ink('#5a4a3a'); D.poly(g, [[-0.9, 0.85], [1.1, 0.4], [1.15, 0.55], [-0.8, 1.0]]);
    g.fillStyle = ink(P2.shade(hood, 0.2)); D.rect(g, -1.15, 0.95, 0.95, 0.4, 0.06);                               // the seat
    g.fillStyle = ink(hood); D.poly(g, [[-1.25, 1.3], [-1.2, 2.25], [-0.6, 2.4], [-0.15, 1.95], [-0.2, 1.3]]);      // the hood
    g.fillStyle = ink(C.cream, 'print'); for (let k = 0; k < 3; k++) D.rect(g, -1.2, 1.5 + k * 0.28, 0.95, 0.08);
    g.fillStyle = ink(C.skin); D.ell(g, 0.65, 2.15, 0.2, 0.22);
    g.fillStyle = ink(shirt); D.poly(g, [[0.4, 1.15], [0.9, 1.15], [0.85, 1.95], [0.45, 1.95]]);
    g.fillStyle = ink('#e8e0cc'); D.poly(g, [[0.45, 1.15], [0.85, 1.15], [0.95, 0.55], [0.75, 0.5]]);
    g.fillStyle = ink(C.cream, 'print'); D.rect(g, 0.45, 2.3, 0.42, 0.1);
  }, { w: 2.9, h: 2.55, name: 'cycle rickshaw' }); },
  // a handcart heaped with marigolds, garlands hanging from its frame
  marigold: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.tyre); D.ell(g, -0.75, 0.32, 0.32, 0.32); D.ell(g, 0.75, 0.32, 0.32, 0.32);
    g.fillStyle = ink('#9a6a3e'); D.rect(g, -1.2, 0.5, 2.4, 0.4, 0.05); D.rect(g, 1.15, 0.6, 0.6, 0.1);
    for (let row = 0; row < 3; row++) for (let k = 0; k < 7 - row * 2; k++) { g.fillStyle = ink((k + row) % 2 ? C.marigold : C.marigoldY); D.ell(g, -0.9 + row * 0.3 + k * 0.3, 1.05 + row * 0.26, 0.19, 0.17); }
    g.fillStyle = ink('#6e4a2e'); D.rect(g, -1.15, 0.8, 0.12, 1.6); D.rect(g, 1.03, 0.8, 0.12, 1.6); D.rect(g, -1.15, 2.3, 2.3, 0.12);
    g.fillStyle = ink(C.marigold); for (const x of [-0.7, -0.15, 0.45]) for (let k = 0; k < 4; k++) D.ell(g, x, 2.2 - k * 0.2, 0.11, 0.11);
    g.fillStyle = ink('#c4483a', 'print'); for (const x of [-0.7, -0.15, 0.45]) D.ell(g, x, 1.6, 0.07, 0.07);
  }, { w: 3.2, h: 2.6, name: 'marigold cart' }),
  veg: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.tyre); D.ell(g, -0.75, 0.32, 0.32, 0.32); D.ell(g, 0.75, 0.32, 0.32, 0.32);
    g.fillStyle = ink('#9a6a3e'); D.rect(g, -1.2, 0.5, 2.4, 0.4, 0.05);
    const veg = ['#4f8a3a', '#c4483a', '#f1ead6', '#6a3a7a', '#e6a23a'];
    for (let k = 0; k < 5; k++) { g.fillStyle = ink(veg[k]); D.ell(g, -0.9 + k * 0.45, 1.1, 0.27, 0.24 + (k % 2) * 0.06); }
    g.fillStyle = ink('#3f7a3a'); for (let k = 0; k < 3; k++) D.ell(g, -0.6 + k * 0.6, 1.45, 0.25, 0.2);
    g.fillStyle = ink(P2.shade(veg[0], 0.25), 'print'); D.ell(g, -0.9, 1.15, 0.1, 0.08); g.fillStyle = ink('#f6e9c0', 'print'); D.ell(g, 0.0, 1.15, 0.1, 0.1);
    g.fillStyle = ink('#6e4a2e'); D.rect(g, -0.05, 0.9, 0.1, 1.5);
    g.fillStyle = ink('#3f6fa8'); D.poly(g, [[-1.1, 2.3], [0, 2.75], [1.1, 2.3]]);
    g.fillStyle = ink(C.cream, 'print'); D.poly(g, [[-0.5, 2.48], [0, 2.75], [0.5, 2.48]]);
  }, { w: 3.0, h: 2.85, name: 'vegetable cart' }),
  cow: () => P2.drawnPiece((g, ink) => {
    const c = '#efe8da';
    g.fillStyle = ink(P2.shade(c, -0.12)); for (const x of [-0.7, -0.48, 0.45, 0.68]) D.rect(g, x - 0.09, 0, 0.18, 0.98, 0.06);
    g.fillStyle = ink(c); D.ell(g, 0, 1.05, 0.95, 0.42); D.ell(g, -0.3, 1.45, 0.3, 0.18);                            // body + hump
    g.fillStyle = ink(c); D.poly(g, [[0.8, 1.15], [1.05, 1.5], [1.4, 1.35], [1.25, 0.95]]);
    g.fillStyle = ink('#b88a5a'); D.poly(g, [[1.0, 1.3], [0.95, 1.75], [1.06, 1.78], [1.18, 1.32]]);
    g.fillStyle = ink(c); D.poly(g, [[-0.9, 1.15], [-1.2, 0.6], [-1.12, 0.58], [-0.85, 1.0]]);
    g.fillStyle = ink('#c4483a', 'print'); D.rect(g, 0.85, 1.1, 0.12, 0.32); g.fillStyle = ink(C.ink, 'print'); D.ell(g, 1.2, 1.3, 0.04, 0.04);
    g.fillStyle = ink(P2.shade(c, -0.2), 'print'); D.ell(g, 0.15, 0.95, 0.35, 0.18);
  }, { w: 2.8, h: 1.9, name: 'cow' }),
  pigeons: () => P2.drawnPiece((g, ink) => {
    const rr = P2.rng(4);
    g.fillStyle = ink(P2.shade(C.ground, -0.12)); D.rect(g, -1.3, 0, 2.6, 0.12, 0.05);
    for (let k = 0; k < 4; k++) { const x = -1 + k * 0.6 + rr() * 0.15; g.fillStyle = ink(k % 2 ? '#8a8c96' : '#757884'); D.ell(g, x, 0.32, 0.26, 0.2); D.ell(g, x + 0.2, 0.5, 0.11, 0.11); g.fillStyle = ink('#6a8a7a', 'print'); D.ell(g, x + 0.2, 0.42, 0.06, 0.05); g.fillStyle = ink('#c4483a'); D.rect(g, x - 0.02, 0, 0.06, 0.16); }
  }, { w: 2.6, h: 0.7, name: 'pigeons' }),
  chai: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#6e4a2e'); D.rect(g, -1.15, 0, 0.14, 2.0); D.rect(g, 1.01, 0, 0.14, 2.0);
    g.fillStyle = ink('#4f7fa8'); D.poly(g, [[-1.4, 1.9], [1.4, 1.9], [1.2, 2.45], [-1.2, 2.45]]);
    g.fillStyle = ink('#8a5a34'); D.rect(g, -1.1, 0, 2.2, 0.95, 0.05);
    g.fillStyle = ink(C.marigold, 'print'); D.rect(g, -1.1, 0.75, 2.2, 0.12);
    g.fillStyle = ink(C.steel); D.ell(g, -0.35, 1.2, 0.3, 0.26);
    g.fillStyle = ink('#f3e2c0'); for (let k = 0; k < 4; k++) D.rect(g, 0.25 + k * 0.18, 0.95, 0.13, 0.24, 0.03);
    g.fillStyle = ink(C.cream, 'print'); for (let k = 0; k < 5; k++) D.rect(g, -1.2 + k * 0.55, 2.0, 0.25, 0.4);
  }, { w: 3.0, h: 2.6, name: 'chai stall' }),
  // townsfolk: a man in a kurta, a woman in salwar kameez and dupatta, a porter with a bundle on his head
  person: (r) => { const kind = Math.floor(r() * 3), c1 = C.cloth[Math.floor(r() * 6)], c2 = C.cloth[Math.floor(r() * 6)]; return P2.drawnPiece((g, ink) => {
    if (kind === 1) { g.fillStyle = ink(c2); D.poly(g, [[-0.32, 0], [0.32, 0], [0.26, 0.6], [-0.26, 0.6]]); g.fillStyle = ink(c1); D.poly(g, [[-0.4, 0.45], [0.4, 0.45], [0.32, 1.65], [-0.32, 1.65]]); g.fillStyle = ink(P2.shade(c2, 0.2)); D.poly(g, [[-0.42, 1.55], [0.42, 1.55], [0.5, 0.9], [0.32, 0.85]]); }
    else { g.fillStyle = ink('#f1e7d0'); D.rect(g, -0.25, 0, 0.5, 0.8, 0.08); g.fillStyle = ink(kind === 2 ? '#e8dcc0' : c1); D.rect(g, -0.34, 0.65, 0.68, 1.0, 0.14); }
    g.fillStyle = ink(C.skin); D.ell(g, 0, 1.85, 0.22, 0.24);
    g.fillStyle = ink('#2a1a10', 'print'); D.ell(g, 0, 2.0, 0.22, 0.1);
    if (kind === 2) { g.fillStyle = ink(c2); D.rect(g, -0.55, 2.02, 1.1, 0.55, 0.15); g.fillStyle = ink(C.cream, 'print'); D.rect(g, -0.55, 2.2, 1.1, 0.1); }
  }, { w: 1.2, h: 2.6, name: 'townsfolk' }); },
  // the old city's wires: two poles and the sagging, tangled bundle across the lane, dangling loops, a junction box
  wires: (r) => { const span = 9.6 + r() * 1.2, ph = r() * 3; return P2.drawnPiece((g, ink) => {
    const H = 5.4, xs = span / 2;
    g.fillStyle = ink('#5a5650'); D.rect(g, -xs - 0.17, 0, 0.34, H + 0.4, 0.04); D.rect(g, xs - 0.17, 0, 0.34, H + 0.3, 0.04);
    const sag = (x, s) => H - s * (1 - (x / xs) ** 2);
    g.fillStyle = ink(C.wire); g.beginPath();
    for (let x = -xs; x <= xs + 0.01; x += 0.2) g.lineTo(x, sag(x, 1.1) + 0.32 + 0.06 * Math.sin(x * 3 + ph));
    for (let x = xs; x >= -xs - 0.01; x -= 0.2) g.lineTo(x, sag(x, 1.5) - 0.22 + 0.05 * Math.sin(x * 2.4 + ph));
    g.closePath(); g.fill();
    for (const lx of [-xs * 0.55, xs * 0.2, xs * 0.65]) { const y = sag(lx, 1.5) - 0.1; D.poly(g, [[lx - 0.12, y], [lx + 0.12, y], [lx + 0.18, y - 0.7], [lx - 0.06, y - 0.75]]); D.ell(g, lx + 0.06, y - 0.78, 0.18, 0.14); }
    g.fillStyle = ink('#8a8478'); D.rect(g, -xs - 0.4, H - 1.6, 0.8, 0.9, 0.08);
    for (const [c, dy] of [['#c4483a', 0.05], ['#e6c43a', -0.15], ['#3f6fa8', 0.2]]) { g.fillStyle = ink(c, 'print'); g.beginPath(); for (let x = -xs; x <= xs + 0.01; x += 0.2) g.lineTo(x, sag(x, 1.3) + dy + 0.05); for (let x = xs; x >= -xs - 0.01; x -= 0.2) g.lineTo(x, sag(x, 1.3) + dy - 0.05); g.closePath(); g.fill(); }
  }, { w: span + 1.2, h: 6.0, name: 'overhead wires' }); },
  // a bazaar stall at a shop front: a striped awning on poles over a counter of goods (saris, bangles, sweets, brass)
  stall: (r) => { const aw = [C.board[2], C.board[0], C.board[3], '#e6c43a'][Math.floor(r() * 4)], goods = Math.floor(r() * 4); return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#6e4a2e'); D.rect(g, -1.25, 0, 0.14, 2.2); D.rect(g, 1.11, 0, 0.14, 2.2);
    g.fillStyle = ink(aw); D.poly(g, [[-1.5, 2.05], [1.5, 2.05], [1.3, 2.7], [-1.3, 2.7]]);
    g.fillStyle = ink(C.cream, 'print'); for (let k = 0; k < 5; k++) D.poly(g, [[-1.45 + k * 0.6, 2.05], [-1.15 + k * 0.6, 2.05], [-1.0 + k * 0.56, 2.7], [-1.22 + k * 0.56, 2.7]]);
    g.fillStyle = ink('#8a5a34'); D.rect(g, -1.2, 0, 2.4, 0.9, 0.05);
    if (goods === 0) for (let k = 0; k < 6; k++) { g.fillStyle = ink(C.cloth[k]); D.rect(g, -1.1 + k * 0.37, 0.85, 0.3, 1.0, 0.05); }
    else if (goods === 1) for (let k = 0; k < 7; k++) { g.fillStyle = ink(C.cloth[(k + 2) % 6]); D.ell(g, -1.0 + k * 0.33, 1.2, 0.16, 0.3); }
    else if (goods === 2) for (let row = 0; row < 2; row++) for (let k = 0; k < 5 - row; k++) { g.fillStyle = ink(['#f2c230', '#f4e6c8', '#ec8f22'][(k + row) % 3]); D.ell(g, -0.9 + row * 0.22 + k * 0.45, 1.05 + row * 0.3, 0.2, 0.17); }
    else for (let k = 0; k < 4; k++) { g.fillStyle = ink('#d9a63a'); D.ell(g, -0.85 + k * 0.56, 1.15, 0.24, 0.24); D.rect(g, -0.95 + k * 0.56, 0.85, 0.2, 0.2); }
    g.fillStyle = ink(C.marigold, 'print'); D.rect(g, -1.2, 0.7, 2.4, 0.1);
  }, { w: 3.1, h: 2.8, name: 'bazaar stall' }); },
  // the avenue
  icecream: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.tyre); D.ell(g, -0.7, 0.3, 0.3, 0.3); D.ell(g, 0.7, 0.3, 0.3, 0.3);
    g.fillStyle = ink('#f4efe4'); D.rect(g, -1.15, 0.45, 2.3, 1.3, 0.12);
    g.fillStyle = ink('#c4483a', 'print'); D.rect(g, -1.15, 1.25, 2.3, 0.22); g.fillStyle = ink('#3f6fa8', 'print'); D.ell(g, 0, 0.85, 0.32, 0.28);
    g.fillStyle = ink('#6e6a62'); D.rect(g, -0.05, 1.7, 0.1, 1.0);
    g.fillStyle = ink('#e35f6a'); D.poly(g, [[-1.2, 2.55], [0, 3.0], [1.2, 2.55]]);
    g.fillStyle = ink(C.cream, 'print'); D.poly(g, [[-0.6, 2.78], [0, 3.0], [0.6, 2.78]]);
  }, { w: 2.6, h: 3.1, name: 'ice-cream cart' }),
  balloons: (r) => { const ph = r(); return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#f1e7d0'); D.rect(g, -0.25, 0, 0.5, 0.8, 0.08); g.fillStyle = ink(C.cloth[Math.floor(ph * 6)]); D.rect(g, -0.34, 0.65, 0.68, 1.0, 0.14);
    g.fillStyle = ink(C.skin); D.ell(g, 0, 1.85, 0.22, 0.24);
    g.fillStyle = ink('#8a7a5a'); D.rect(g, 0.32, 1.0, 0.12, 2.0);
    const bl = [[0.38, 3.2], [-0.15, 3.0], [0.9, 3.0], [0.1, 3.65], [0.7, 3.6], [-0.35, 3.5], [1.05, 3.45]];
    bl.forEach(([x, y], i) => { g.fillStyle = ink(['#e35f6a', '#f2c230', '#3f8ac4', '#8acb4a', '#c46ad8', '#ec8f22', '#e8e0f0'][i]); D.ell(g, x, y, 0.3, 0.36); });
    g.fillStyle = ink('#ffffff', 'print'); bl.forEach(([x, y]) => D.ell(g, x - 0.1, y + 0.12, 0.06, 0.08));
  }, { w: 3.0, h: 4.2, name: 'balloon seller' }); },
  family: (r) => { const a = C.cloth[Math.floor(r() * 6)], b = C.cloth[Math.floor(r() * 6)]; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(P2.shade(C.lawn, -0.25)); D.rect(g, -1.15, 0, 2.3, 0.16, 0.06);
    g.fillStyle = ink('#f1e7d0'); D.rect(g, -0.85, 0, 0.45, 0.8, 0.08); g.fillStyle = ink(a); D.rect(g, -0.95, 0.65, 0.65, 1.0, 0.14); g.fillStyle = ink(C.skin); D.ell(g, -0.62, 1.85, 0.22, 0.24);
    g.fillStyle = ink(b); D.poly(g, [[0.05, 0], [0.65, 0], [0.58, 1.6], [0.12, 1.6]]); g.fillStyle = ink(P2.shade(b, 0.25)); D.poly(g, [[0.05, 1.55], [0.7, 1.55], [0.75, 0.9], [0.6, 0.85]]); g.fillStyle = ink(C.skin); D.ell(g, 0.35, 1.8, 0.21, 0.23);
    g.fillStyle = ink(C.cloth[(Math.floor(r() * 6) + 2) % 6]); D.rect(g, 0.8, 0, 0.38, 0.9, 0.1); g.fillStyle = ink(C.skin); D.ell(g, 1.0, 1.08, 0.18, 0.2);
    g.fillStyle = ink('#2a1a10', 'print'); D.ell(g, -0.62, 2.0, 0.22, 0.1); D.ell(g, 0.35, 1.95, 0.21, 0.1); D.ell(g, 1.0, 1.2, 0.18, 0.08);
  }, { w: 2.5, h: 2.2, name: 'family' }); },
  lamp: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#2e2c2a'); D.rect(g, -0.1, 0, 0.2, 3.4); D.rect(g, -0.28, 0, 0.56, 0.3, 0.05); D.rect(g, -0.65, 3.15, 1.3, 0.14);
    g.fillStyle = ink('#f6efd6'); D.ell(g, -0.55, 3.0, 0.2, 0.25); D.ell(g, 0.55, 3.0, 0.2, 0.25); D.ell(g, 0, 3.55, 0.22, 0.27);
  }, { w: 1.6, h: 3.85, name: 'lamp' }),
  hedge: (r) => { const w = 3.2 + r() * 1.2; return [P2.roughen(P2.shape.roundedRect(w, 0.95, 0.4), r, { amp: 0.03 }), (P) => { const { box } = P; P.gradient(P2.shade(C.neemDeep, 0.2), P2.shade(C.neemDeep, -0.05), 0.4); P.felt(0.8); P.layer((g) => { g.fillStyle = P2.shade(C.neem, 0.12); D.rect(g, box.x0 + 0.1, box.y1 - 0.32, box.w - 0.2, 0.22, 0.1); }, C.neem, { lip: 0.7 }); P.layer((g) => { for (let k = 0; k < 6; k++) flower(g, box.x0 + box.w * (0.1 + k * 0.16), 0.35, 0.11, k % 2 ? C.marigold : '#e35f8a', null); }, C.marigold, { lip: 0.6 }); P.innerShade('#2a3a1a', { alpha: 0.3, blurPx: 6 }); }]; },
  bed: (r) => [P2.roughen(mound(r, 2.6, 0.9, 7, 0.25), r), (P) => { P.gradient(P2.shade(C.lawnDeep, 0.1), P2.shade(C.lawnDeep, -0.15), 0.5); P.layer((g) => { for (let k = 0; k < 9; k++) flower(g, P.box.x0 + P.box.w * (0.08 + r() * 0.84), 0.25 + r() * 0.5, 0.13, [C.marigold, '#e35f8a', '#f4e6c8'][k % 3], '#c4483a'); }, C.marigold, { lip: 0.6 }); }],
  dog: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#b88a5a'); for (const x of [-0.42, -0.25, 0.28, 0.45]) D.rect(g, x - 0.07, 0, 0.14, 0.5, 0.05);
    D.ell(g, 0, 0.62, 0.62, 0.22); D.ell(g, 0.62, 0.85, 0.2, 0.18); D.poly(g, [[0.55, 0.95], [0.62, 1.15], [0.72, 0.98]]); D.poly(g, [[-0.6, 0.65], [-0.9, 0.95], [-0.82, 0.98], [-0.55, 0.72]]);
    g.fillStyle = ink(C.ink, 'print'); D.ell(g, 0.68, 0.88, 0.04, 0.04); g.fillStyle = ink(C.cream, 'print'); D.ell(g, 0.15, 0.52, 0.22, 0.1);
  }, { w: 2.0, h: 1.3, name: 'dog' }),
};

// ---- the Red Fort ------------------------------------------------------------------------------------------------------
const sandstone = (col, { courses = true } = {}) => (P) => {
  P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.12), 0.5); P.felt(0.7);
  if (courses) P.marks('brick', { color: P2.shade(col, -0.32), alpha: 0.3, size: 0.3, units: true });
  P.innerShade(P2.shade(col, -0.55), { alpha: 0.24, blurPx: 10 });
};
// a run of the fort wall: crenellated with lotus-bud merlons, a string course, blind arched panels, arrow loops
function fortWall(w, h, dark = false) {
  const pts = [[w / 2, 0]], m = 0.9, n = Math.floor(w / m);
  pts.push([w / 2, h]);
  for (let k = n - 1; k >= 0; k--) { const x0 = -w / 2 + (k + 1) * (w / n), x1 = -w / 2 + k * (w / n), c = (x0 + x1) / 2, hw = (x0 - x1) * 0.3; pts.push([c + hw, h], [c + hw, h + 0.5], [c, h + 0.85], [c - hw, h + 0.5], [c - hw, h], [x1, h]); }
  pts.push([-w / 2, 0]);
  const col = dark ? C.fortDeep : C.fort;
  const paint = (P) => {
    const { box } = P;
    sandstone(col)(P);
    P.layer((g) => { g.fillStyle = C.fortLight; D.rect(g, box.x0 - 0.1, h - 0.5, box.w + 0.2, 0.35); D.rect(g, box.x0 - 0.1, 0, box.w + 0.2, 0.45); }, C.fortLight, { lip: 0.8 });
    P.layer((g) => { g.fillStyle = P2.shade(col, -0.22); for (let x = box.x0 + 0.8; x < box.x1 - 0.8; x += 1.8) { g.beginPath(); g.moveTo(x - 0.5, 0.9); g.lineTo(x - 0.5, h - 1.6); g.quadraticCurveTo(x, h - 0.9, x + 0.5, h - 1.6); g.lineTo(x + 0.5, 0.9); g.closePath(); g.fill(); } }, col, { lip: 0.6 });
    P.layer((g) => { g.fillStyle = C.marble; for (let x = box.x0 + 0.8; x < box.x1 - 0.8; x += 1.8) D.rect(g, x - 0.08, h - 1.25, 0.16, 0.35, 0.05); }, C.marble, { lip: 0.4 });
  };
  return [pts, paint];
}
// the Lahori Gate's face: a great recessed pointed arch, white-marble inlay frames, small arched panels above
const lahoriFace = (P) => {
  const { box } = P, W = box.w, Hh = box.h, cx = 0;
  sandstone(C.fort)(P);
  P.layer((g) => { g.fillStyle = C.fortLight; D.rect(g, -W * 0.33, 0, W * 0.66, Hh * 0.86, 0.05); }, C.fortLight, { lip: 0.8 });
  P.layer((g) => { g.fillStyle = C.marble; const w = W * 0.5; D.rect(g, cx - w / 2, 0, w, 0.16); D.rect(g, cx - w / 2, Hh * 0.8, w, 0.16); D.rect(g, cx - w / 2, 0, 0.16, Hh * 0.8); D.rect(g, cx + w / 2 - 0.16, 0, 0.16, Hh * 0.8); }, C.marble, { lip: 0.5 });
  P.layer((g) => { g.fillStyle = C.fortDeep; const w = W * 0.38, h = Hh * 0.7; g.beginPath(); g.moveTo(cx - w / 2, 0); g.lineTo(cx - w / 2, h * 0.62); g.quadraticCurveTo(cx - w / 2, h * 0.92, cx, h); g.quadraticCurveTo(cx + w / 2, h * 0.92, cx + w / 2, h * 0.62); g.lineTo(cx + w / 2, 0); g.closePath(); g.fill(); }, C.fortDeep, { lip: 0.7, shadow: 1.2 });
  P.layer((g) => { g.fillStyle = '#5a2a1a'; const w = W * 0.16; D.rect(g, cx - w / 2, 0, w, Hh * 0.32, 0.1); }, '#5a2a1a', { lip: 0.5 });
  P.layer((g) => { g.fillStyle = P2.shade(C.fort, -0.25); for (const s of [-1, 1]) for (let k = 0; k < 2; k++) { const x = s * W * (0.39 + k * 0.0) , y = 1.2 + k * Hh * 0.38; g.beginPath(); g.moveTo(x - 0.45, y); g.lineTo(x - 0.45, y + 1.4); g.quadraticCurveTo(x, y + 2.0, x + 0.45, y + 1.4); g.lineTo(x + 0.45, y); g.closePath(); g.fill(); } }, C.fort, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = C.marble; for (let k = 0; k < 7; k++) D.ell(g, -W * 0.27 + k * W * 0.09, Hh * 0.92, 0.12, 0.12); }, C.marble, { lip: 0.4 });
};
// a chhatri row: little red pavilions with white domes (the gate's crown); and a single chhatri for a tower top
const chhatriRow = (n, w) => P2.drawnPiece((g, ink) => {
  const step = w / n;
  g.fillStyle = ink(C.fortLight); D.rect(g, -w / 2, 0, w, 0.35, 0.03);
  for (let k = 0; k < n; k++) { const x = -w / 2 + step * (k + 0.5); g.fillStyle = ink(C.fort); D.rect(g, x - step * 0.36, 0.3, step * 0.16, 1.0); D.rect(g, x + step * 0.2, 0.3, step * 0.16, 1.0); D.rect(g, x - step * 0.45, 1.25, step * 0.9, 0.22); g.fillStyle = ink(C.marble); g.beginPath(); g.moveTo(x - step * 0.38, 1.45); g.quadraticCurveTo(x - step * 0.38, 2.1, x, 2.25); g.quadraticCurveTo(x + step * 0.38, 2.1, x + step * 0.38, 1.45); g.fill(); D.rect(g, x - 0.05, 2.15, 0.1, 0.3); }
  g.fillStyle = ink('#d9b04a', 'print'); for (let k = 0; k < n; k++) D.ell(g, -w / 2 + step * (k + 0.5), 2.42, 0.08, 0.08);
}, { w: w + 0.1, h: 2.55, name: 'chhatri row' });
const flag = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#6a625a'); D.rect(g, -0.08, 0, 0.16, 3.6);
  g.fillStyle = ink(C.saffron); D.rect(g, 0.05, 3.0, 1.8, 0.4); g.fillStyle = ink('#f6f1e6'); D.rect(g, 0.05, 2.6, 1.8, 0.4); g.fillStyle = ink(C.flagGreen); D.rect(g, 0.05, 2.2, 1.8, 0.4);
  g.fillStyle = ink(C.navy, 'print'); D.ell(g, 0.95, 2.8, 0.15, 0.15);
}, { w: 4.0, h: 3.7, name: 'tricolour' });

// ---- India Gate: pale buff sandstone, the arch cut to the base, a stepped attic and the shallow dome bowl on top ----------
function indiaGate() {
  const OW = 6.5, IW = 3.2, spring = 7.6, H0 = 12.4, A1 = 4.6, A2 = 3.6, out = [[OW, 0]];
  out.push([OW, H0], [A1 + 0.4, H0], [A1 + 0.4, H0 + 0.3], [A1, H0 + 0.3], [A1, H0 + 2.0], [A2, H0 + 2.0], [A2, H0 + 2.8], [1.7, H0 + 2.8],
    ...Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * Math.PI; return [Math.cos(a) * 2.5, H0 + 2.8 + 0.25 + Math.sin(a) * 1.15]; }), [-1.7, H0 + 2.8],
    [-A2, H0 + 2.8], [-A2, H0 + 2.0], [-A1, H0 + 2.0], [-A1, H0 + 0.3], [-A1 - 0.4, H0 + 0.3], [-A1 - 0.4, H0], [-OW, H0], [-OW, 0], [-IW, 0], [-IW, spring]);
  for (let i = 1; i < 24; i++) { const a = Math.PI - (i / 24) * Math.PI; out.push([Math.cos(a) * IW, spring + Math.sin(a) * IW * 1.05]); }
  out.push([IW, spring], [IW, 0]);
  const paint = (col) => (P) => {
    const { box } = P;
    P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.1), 0.5); P.felt(0.7);
    P.marks('brick', { color: P2.shade(col, -0.4), alpha: 0.45, size: 0.5, units: true });
    // cornices: pale bands across; the arch's moulded rim; the attic's carved inscription band; the bowl's rim
    P.layer((g) => { g.fillStyle = C.igPale; D.rect(g, box.x0 - 0.1, H0 - 0.55, box.w + 0.2, 0.4); D.rect(g, box.x0 - 0.1, 1.0, box.w + 0.2, 0.32); D.rect(g, -A1 - 0.1, H0 + 1.75, (A1 + 0.1) * 2, 0.25); D.rect(g, -A2, H0 + 2.55, A2 * 2, 0.22); }, C.igPale, { lip: 0.8 });
    P.layer((g) => { g.fillStyle = P2.shade(col, 0.12); g.beginPath(); g.arc(0, spring, IW + 0.6, Math.PI, 0); g.arc(0, spring, IW, 0, Math.PI, true); g.closePath(); g.fill(); }, col, { lip: 0.8, shadow: 1 });
    P.layer((g) => { g.fillStyle = P2.shade(col, -0.16); D.rect(g, -A1 + 0.35, H0 + 0.55, (A1 - 0.35) * 2, 1.0, 0.06); }, col, { lip: 0.6 });
    P.layer((g) => { g.fillStyle = P2.shade(col, 0.2); const L = [[0, 0, 1], [1, 0, 0.6], [2, 0, 1], [3, 0, 1], [4, 0, 1]]; for (const [k] of L) D.rect(g, -2.6 + k * 1.15, H0 + 0.72, 0.75, 0.66, 0.06); }, C.igPale, { lip: 0.5 });
    // piers: tall recessed panels and a small arched niche each side, and the bowl's dark rim
    for (const sd of [-1, 1]) {
      P.layer((g) => { g.fillStyle = P2.shade(col, -0.14); D.rect(g, sd * (IW + 1.65) - 0.8, 1.6, 1.6, spring + 1.2, 0.08); }, col, { lip: 0.6 });
      P.layer((g) => { g.fillStyle = P2.shade(col, -0.3); const x = sd * (IW + 1.65); g.beginPath(); g.moveTo(x - 0.45, 3.0); g.lineTo(x - 0.45, 5.4); g.quadraticCurveTo(x, 6.2, x + 0.45, 5.4); g.lineTo(x + 0.45, 3.0); g.closePath(); g.fill(); }, col, { lip: 0.5 });
    }
    P.layer((g) => { g.fillStyle = P2.shade(col, -0.12); g.beginPath(); g.ellipse(0, H0 + 3.05, 2.3, 0.95, 0, 0, Math.PI); g.fill(); }, col, { lip: 0.6 });
    P.layer((g) => { g.fillStyle = C.igPale; D.rect(g, -2.5, H0 + 2.95, 5.0, 0.22); }, C.igPale, { lip: 0.6 });
    P.innerShade(P2.shade(col, -0.55), { alpha: 0.22, blurPx: 12 });
  };
  return { out, paint };
}
// the canopy beyond it: four slender pillars (two seen), a lintel and the chhatri dome, pale buff, empty
function canopy() {
  const pts = P2.fromDrawing((g) => {
    D.rect(g, -2.2, 0, 4.4, 0.5); D.rect(g, -2.0, 0, 0.5, 5.2); D.rect(g, 1.5, 0, 0.5, 5.2); D.rect(g, -2.5, 5.0, 5.0, 0.6, 0.05);
    g.beginPath(); g.moveTo(-2.2, 5.5); g.quadraticCurveTo(-2.4, 7.4, 0, 7.9); g.quadraticCurveTo(2.4, 7.4, 2.2, 5.5); g.fill(); D.rect(g, -0.12, 7.6, 0.24, 1.0); D.ell(g, 0, 8.6, 0.25, 0.25);
  }, { w: 5.2, h: 8.95, name: 'canopy' });
  const paint = (P) => {
    sandstone(C.ig, { courses: false })(P);
    P.layer((g) => { g.fillStyle = C.igPale; D.rect(g, -2.5, 5.0, 5.0, 0.22); D.rect(g, -2.2, 0, 4.4, 0.22); }, C.igPale, { lip: 0.7 });
    P.layer((g) => { g.fillStyle = P2.shade(C.ig, -0.15); for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(-1.8 + k * 0.9, 5.6); g.quadraticCurveTo(-1.2 + k * 0.6, 7.2, 0, 7.8); g.lineTo(0, 7.6); g.quadraticCurveTo(-1.3 + k * 0.62, 7.0, -1.6 + k * 0.85, 5.6); g.fill(); } }, C.ig, { lip: 0.4 });
    P.layer((g) => { g.fillStyle = '#d9b04a'; D.ell(g, 0, 8.6, 0.25, 0.25); }, '#d9b04a', { lip: 0.5 });
  };
  return [pts, paint];
}

// ---- the ground ----------------------------------------------------------------------------------------------------------
function paintGround(t, W, span) {
  const { g, ppu, X, Z, rnd, torn, band, ribbon, drifts } = t, z0 = span.zFar - 2, z1 = span.zNear + 3;
  const old = (z) => z > OLD_END;
  // the avenue's lawns either side, broad and trimmed, mowing stripes; the long canals in them; red gravel walks
  const AV0 = METRO_Z - 3;
  for (const sd of [-1, 1]) {
    torn(band((z) => W.laneX(z) + sd * 12, () => 9.6, z0, AV0), P2.rgba(C.lawn, 0.95), 'rgba(246,244,228,0.6)');
    for (let z = z0; z < AV0; z += 1.3) { g.fillStyle = P2.rgba(C.lawnDeep, 0.35); const x = W.laneX(z) + sd * 12; g.fillRect(X(x - 9.4), Z(z), 18.8 * ppu, 0.6 * ppu); }
    torn(band((z) => W.laneX(z) + sd * 10.4, () => 0.95, z0, AV0 - 1), C.canal, 'rgba(240,236,220,0.9)');
    ribbon((z) => W.laneX(z) + sd * 10.4, 0.35, P2.rgba(C.canalDeep, 0.5), z0, AV0 - 1, 0.1);
    for (let z = z0; z < AV0 - 1; z += 0.9) { if (rnd() < 0.5) continue; g.strokeStyle = P2.rgba('#f4f6f2', 0.7); g.lineWidth = 0.08 * ppu; const x = W.laneX(z) + sd * 10.4 + (rnd() - 0.5) * 1; g.beginPath(); g.moveTo(X(x - 0.3), Z(z)); g.lineTo(X(x + 0.3), Z(z)); g.stroke(); }
    torn(band((z) => W.laneX(z) + sd * 4.3, () => 0.7, z0, AV0), P2.rgba(C.walk, 0.95));
  }
  // the avenue itself: broad buff road, white kerbs, the plaza round India Gate
  torn(band(W.laneX, () => 2.8, z0, AV0), '#d9cbb0', 'rgba(255,248,232,0.6)');
  for (const sd of [-1, 1]) ribbon((z) => W.laneX(z) + sd * 2.75, 0.22, P2.rgba('#f6f0e2', 0.95), z0, AV0, 0.05);
  const IX = W.routeX(IG_Z);
  { const pts = []; for (let a = 0; a < Math.PI * 2; a += 0.15) pts.push([IX + Math.cos(a) * 11, IG_Z - 1 + Math.sin(a) * 8]); torn(pts, P2.rgba('#ecdfc2', 0.97)); }
  g.strokeStyle = P2.rgba('#cbb791', 0.6); g.lineWidth = 0.07 * ppu;
  for (let r = 3; r < 11; r += 1.6) { g.beginPath(); g.ellipse(X(IX), Z(IG_Z - 1), r * ppu, r * 0.73 * ppu, 0, 0, 7); g.stroke(); }
  // the fort's lawn and dry moat before the wall
  torn(band((z) => W.laneX(z), () => 30, FORT_Z + 1, FORT_Z + 7), P2.rgba(C.lawn, 0.85), 'rgba(246,244,228,0.6)');
  torn(band((z) => W.laneX(z), () => 30, FORT_Z + 0.2, FORT_Z + 2.2), P2.rgba('#c9a688', 0.9));
  // the old city: a narrow lane of worn stone, dust and grit, gullies off it, marigold petals, litter paper
  torn(band(W.laneX, () => 2.2, OLD_END - 6, z1), C.lane, 'rgba(255,248,232,0.5)');
  for (let z = OLD_END - 6; z < z1; z += 0.6) for (let x = -2; x <= 2; x += 0.75) { if (rnd() < 0.35) continue; g.fillStyle = P2.rgba(rnd() < 0.5 ? C.laneDark : '#e6dac0', 0.5); g.fillRect(X(W.laneX(z) + x + (z * 7 % 1) * 0.3), Z(z), 0.62 * ppu, 0.48 * ppu); }
  for (let k = 0; k < 8; k++) { const z = z1 - 3 - k * 4.2 - rnd() * 2, sd = k % 2 ? 1 : -1, x0 = W.laneX(z) + sd * 2, x1 = x0 + sd * (12 + rnd() * 10); torn([[x0, z - 0.6], [x1, z - 0.6 + (rnd() - 0.5) * 2], [x1, z + 0.6 + (rnd() - 0.5) * 2], [x0, z + 0.6]], P2.rgba(C.lane, 0.9)); }
  drifts((px, py) => {
    const c = rnd();
    if (c < 0.6) { g.fillStyle = P2.rgba(P2.shade(C.ground, -0.18), 0.6); g.beginPath(); g.ellipse(px, py, 2, 1.3, rnd() * 3, 0, 7); g.fill(); }
    else if (c < 0.85) { g.fillStyle = P2.rgba(C.marigold, 0.85); g.beginPath(); g.arc(px, py, 1.6, 0, 7); g.fill(); }
    else { g.fillStyle = P2.rgba('#f4ead4', 0.85); g.fillRect(px, py, 3, 2); }
  }, { n: 26000 });
  void old;
}

export default {
  id: 'delhi', name: 'Delhi', short: 'Delhi', town: 'New Delhi',
  line: 'Home: through the tangle of Chandni Chowk, over the Red Fort and the metro, down the green avenue and through India Gate.',
  stamp: { color: '#b4553a', svg: '<svg viewBox="0 0 20 24"><path d="M3 22V9h1V7h12v2h1v13h-4v-7a3 3 0 0 0-6 0v7z" fill="#f4e7c9"/><path d="M7 7V5h6v2zM8.5 5 10 2.5 11.5 5z" fill="#f4e7c9"/></svg>' },
  ground: C.ground, wash: ['#ddcca8', '#e8dac0', '#dac6a0', '#ead9b6'],
  light: { key: '#ffd9a8', ki: 3.05, fill: '#ead2b8', fi: 0.85, sky: '#fff0dc', skyG: '#a8946f', si: 0.46, leak: '#8c5a36',
    post: { haze: '#e8cfa2', shadowTint: '#3a1e10', aoTint: '#553218', greenDesat: 0.22, saturation: 0.97, exposure: 0.84, tint: [1.02, 0.995, 0.97] } },
  alt: 8.8,
  altAt(z, span, base) { const k = Math.exp(-(((z - IG_Z) / 11) ** 2)); return base + (6.0 - base) * k; },
  thread: [{ z: IG_Z, w: 8 }],
  paintGround,
  *build(W, span) {
    const { H, routeX, laneX } = W;
    const Zn = span.zNear - 3, Zf = span.zFar + 3;
    const S = {};
    for (const [k, n, cross] of [['neem', 4, true], ['jamun', 4, true], ['auto', 3, false], ['rickshaw', 4, false], ['marigold', 1, false], ['veg', 1, false], ['cow', 1, false], ['pigeons', 1, false], ['chai', 1, false], ['person', 6, false], ['wires', 4, false], ['stall', 5, false], ['icecream', 1, false], ['balloons', 2, false], ['family', 3, false], ['lamp', 1, false], ['hedge', 3, false], ['bed', 3, false], ['dog', 1, false]]) {
      S[k] = W.stamp(K[k], n, { cross, salt: 900 + k.length * 37 + n }); yield;
    }
    const face = (x, z) => Math.atan2(routeX(z) - x, 39);

    // INDIA GATE across the avenue: two parallel big cards (front pale buff, back a step deeper); the plane flies through
    {
      const x = routeX(IG_Z), { out, paint } = indiaGate(), yaw = face(x, IG_Z);
      const front = W.put([out, paint(C.ig)], x, IG_Z, { yaw, edge: 0.1 });
      W.put([out, paint(C.igDeep)], x, IG_Z - 2.0, { yaw, edge: 0.1 });
      W.landmark({ x, z: IG_Z, hinge: front, burst: [C.saffron, '#f6f1e6', C.flagGreen, C.marigold, C.igPale] });
      W.mark(x, IG_Z - 1, 8.5);
      const cz = IG_Z - 10.5; W.put(canopy(), routeX(cz), cz, { cross: true, yaw: face(routeX(cz), cz) + 0.4 }); W.mark(routeX(cz), cz, 3);
      for (const [dx, dz] of [[-9, 3.5], [9, 3.5], [-9.5, -6], [9.5, -6]]) W.place(S.lamp, x + dx, IG_Z + dz, { scale: 1.15 });
      // the evening crowd round the plaza: families, balloon sellers, ice-cream carts, a few pigeons
      const crowd = ['family', 'balloons', 'person', 'icecream', 'family', 'pigeons', 'person', 'family', 'balloons', 'person', 'icecream', 'family'];
      crowd.forEach((k, i) => { const a = (i / crowd.length) * Math.PI * 2 + 0.2, px = x + Math.cos(a) * 8.2, pz = IG_Z - 1 + Math.sin(a) * 5.6; if (Math.abs(px - x) < 4 || Math.abs(px - x) > 10.5) return; W.place(S[k], px, pz, { scale: 0.9, r: W.rng(i * 17 + 5) }); W.mark(px, pz, 0.9); });
      yield;
    }

    // THE OLD CITY: havelis packed both sides of the lane, tight, three to five storeys
    let bi = 0;
    for (const sd of [-1, 1]) {
      for (let z = Zn - (sd < 0 ? 0.5 : 2.5); z > OLD_END; ) {
        const r = W.rng(cellSeed(sd * 10, z, 71)), w = 3.4 + r() * 1.6, d = 3.2 + r() * 1.0, h = 4.6 + Math.floor(r() * 3) * 1.1;
        const x = laneX(z) + sd * (3.3 + d / 2 + r() * 0.6), wall = C.pastel[(bi + Math.floor(r() * 3)) % C.pastel.length];
        const node = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'flat', center: true, paper: H.paper, seed: 1400 + bi * 11, print: H.cardOpts(x, z),
          paints: { wall: [haveliWall(wall, { board: bi, goods: bi }), haveliWall(P2.shade(wall, -0.06), { shop: false, balcony: false }), haveliWall(wall, { shop: false }), haveliWall(P2.shade(wall, -0.06), { shop: true, balcony: false, board: bi + 2, goods: bi + 1 })], roof: haveliRoof(wall, 1400 + bi) } });
        // turned so a shop face looks onto the lane and toward the camera
        const hh = W.node(node, x, z, { height: h, yaw: face(x, z) - sd * 0.55, solid: 2 });
        H.glowing(hh.group); W.mark(x, z, Math.max(w, d) * 0.62); bi++;
        // a second row behind, a little taller, for the crush of the old city
        const x2 = x + sd * (d + 1.2 + r()), z2 = z - 1.2;
        if (r() < 0.8) {
          const w2 = 3.6 + r() * 1.4, h2 = h + 1.1, wall2 = C.pastel[(bi + 2) % C.pastel.length];
          const n2 = prismFold([[-w2 / 2, 0], [w2 / 2, 0], [w2 / 2, -3.4], [-w2 / 2, -3.4]], { h: h2, roof: 'flat', center: true, paper: H.paper, seed: 1700 + bi * 11, print: H.cardOpts(x2, z2, 1, null, 0.8),
            paints: { wall: [haveliWall(wall2, { shop: false }), haveliWall(P2.shade(wall2, -0.06), { shop: false, balcony: false })], roof: haveliRoof(wall2, 1700 + bi) } });
          const h2h = W.node(n2, x2, z2, { height: h2, yaw: face(x2, z2) - sd * 0.3, solid: 2 }); H.glowing(h2h.group); W.mark(x2, z2, 2.6);
        }
        z -= w + 0.5 + r() * 0.6;
        yield;
      }
    }
    // the bazaar: stalls along both edges of the lane, before the shop fronts
    for (let z = Zn - 1.5, k = 0; z > OLD_END + 0.5; z -= 2.4, k++) for (const sd of [-1, 1]) {
      const r = W.rng(cellSeed(sd * 3, z, 67)), x = laneX(z) + sd * (2.55 + r() * 0.3), zz = z + (sd > 0 ? 1.2 : 0);
      if (r() < 0.2) continue;
      W.place(S.stall, x, zz, { scale: 0.8, yaw: face(x, zz) - sd * 0.35, r });
    }
    yield;
    // the wires strung across the lane, pole to pole
    for (let z = Zn - 3, k = 0; z > OLD_END + 1; z -= 6.2, k++) {
      const x = laneX(z) + (k % 2 ? 0.4 : -0.4);
      W.place(S.wires, x, z, { yaw: face(x, z) + (k % 2 ? 0.08 : -0.08), r: W.rng(k * 7 + 3) });
    }
    yield;
    // the lane's traffic and trade: rickshaws, autos, carts, people, a cow, pigeons (in the lane: under the plane)
    {
      const kinds = ['rickshaw', 'auto', 'person', 'marigold', 'rickshaw', 'person', 'veg', 'auto', 'cow', 'rickshaw', 'person', 'pigeons', 'chai', 'rickshaw', 'person', 'auto', 'marigold', 'person', 'rickshaw', 'dog'];
      let k = 0;
      for (let z = Zn - 1; z > OLD_END + 0.5; z -= 1.7, k++) {
        const r = W.rng(cellSeed(1, z, 63)), sd = k % 2 ? 1 : -1, kind = kinds[k % kinds.length], x = laneX(z) + sd * (0.9 + r() * 0.6);
        W.place(S[kind], x, z, { scale: kind === 'person' ? 0.95 : 0.85, yaw: face(x, z) + (r() - 0.5) * 0.5, r });
        if (k % 3 === 0) yield;
      }
    }

    // THE RED FORT: the long crenellated wall across the frame (two layers), the Lahori Gate left of the lane with
    // its chhatri crown, octagonal towers with white-domed chhatris, and the tricolour
    {
      const z = FORT_Z, segs = [[-22, -5.0], [-30, -22], [4.6, 15], [15, 27]];
      for (const [a, b] of segs) {
        const w = b - a, cxo = (a + b) / 2, x = laneX(z) + cxo, yaw = face(x, z);
        W.put(fortWall(w, 4.4, true), x - Math.sin(yaw) * 1.2, z - 1.2, { yaw, edge: 0.1 });
        W.put(fortWall(w, 3.6), x, z, { yaw, edge: 0.1 });
        for (let t = -0.45; t <= 0.45; t += 0.15) W.mark(x + t * w, z, 1.6);
        yield;
      }
      // the gate
      const gx = laneX(z) - 12.5, gw = 8.4, gd = 3.6, gh = 7.2, yaw = face(gx, z);
      const gate = prismFold([[-gw / 2, 0], [gw / 2, 0], [gw / 2, -gd], [-gw / 2, -gd]], { h: gh, roof: 'flat', center: true, paper: H.paper, seed: 1601, print: H.cardOpts(gx, z),
        paints: { wall: [lahoriFace, sandstone(C.fortDeep), sandstone(C.fort), sandstone(C.fortDeep)], roof: sandstone(C.fortLight, { courses: false }) } });
      const gh0 = W.node(gate, gx, z + 0.6, { height: gh, yaw, solid: 4 });
      const [rp, rpaint] = chhatriRow(7, gw * 0.8);
      H.popup(rp, rpaint, { parent: gate.userData.top, x: 0, z: gd * 0.25, order: gh0.order + 0.3 });
      const [fp, fpaint] = flag();
      H.popup(fp, fpaint, { parent: gate.userData.top, x: 1.6, z: -gd * 0.25, order: gh0.order + 0.35 });
      W.mark(gx, z, 5.5);
      // its two octagonal towers, and a bastion on the far side of the lane
      for (const [dx, th] of [[-gw / 2 - 1.0, 8.8], [gw / 2 + 1.0, 8.8], [21 + 12.5, 5.2]]) {
        const tx = gx + dx * Math.cos(yaw), tz = z + 0.4 - dx * Math.sin(yaw);
        const tw = prismFold(P2.shape.ngon(8, 1.15), { h: th, roof: 'flat', center: true, paper: H.paper, seed: 1611 + Math.round(dx * 10), print: H.cardOpts(tx, tz), paints: { wall: sandstone(C.fort), roof: sandstone(C.fortLight, { courses: false }) } });
        const t0 = W.node(tw, tx, tz, { height: th, yaw: face(tx, tz), solid: 1.2 });
        const [cp, cpaint] = chhatriRow(1, 2.2);
        H.popup(cp, cpaint, { parent: tw.userData.top, x: 0, z: 0, cross: true, order: t0.order + 0.3 });
        W.mark(tx, tz, 1.8);
      }
      // the crowd at the gate
      W.group(gx + 6.5, z + 4.5, ['family', 'balloons', 'person', 'pigeons'], S, 0.8);
      yield;
    }

    // THE METRO: an elevated viaduct across the route on pillars (built open), a train on its deck
    {
      const MZ = METRO_Z, segs = 6, SW = 9;
      const pillarsFace = (w, h) => P2.fromDrawing((g) => { D.rect(g, -w / 2, h - 0.75, w, 0.75); for (const px of [-w / 2 + 1.2, w / 2 - 1.2]) { D.rect(g, px - 0.45, 0, 0.9, h); D.poly(g, [[px - 1.0, h - 0.7], [px + 1.0, h - 0.7], [px + 0.45, h - 1.4], [px - 0.45, h - 1.4]]); } }, { w: w + 0.1, h: h + 0.05, name: 'viaduct' });
      const concrete = (P) => { const { box } = P; P.gradient('#ddd6c8', '#bcb4a4', 0.4); P.felt(0.5); P.layer((g) => { g.fillStyle = C.metroStripe; D.rect(g, box.x0 - 0.1, box.y1 - 0.5, box.w + 0.2, 0.2); }, C.metroStripe, { lip: 0.6 }); P.innerShade('#5a5040', { alpha: 0.25, blurPx: 8 }); };
      const deckPaint = (P) => { const { box } = P; P.gradient('#cfc8b8', '#b8b0a0', 0.5); P.layer((g) => { g.fillStyle = '#7a7468'; for (let x = box.x0; x < box.x1; x += 0.5) D.rect(g, x, box.y0 + 0.3, 0.2, box.h - 0.6); }, '#7a7468', { lip: 0.3 }); P.layer((g) => { g.fillStyle = '#5a5448'; D.rect(g, box.x0, box.y0 + box.h * 0.35, box.w, 0.12); D.rect(g, box.x0, box.y0 + box.h * 0.62, box.w, 0.12); }, '#5a5448', { lip: 0.3 }); };
      for (let k = 0; k < segs; k++) {
        const x = routeX(MZ) + (k - (segs - 1) / 2) * SW;
        const node = platform({ w: SW, d: 2.2, h: 4.4, paper: H.paper, seed: 1301 + k * 7, facePts: pillarsFace(SW, 4.4), supportPts: pillarsFace(SW * 0.9, 4.4).map(([px, py]) => [px, py - 4.4]), paints: { face: concrete, deck: deckPaint, support: concrete }, print: H.cardOpts(x, MZ) });
        const h = W.node(node, x, MZ, { height: 4.4, yaw: 0 });
        if (k === 2 || k === 3) {
          H.popup(...P2.drawnPiece((g, ink) => { g.fillStyle = ink(C.metro); D.rect(g, -4.2, 0, 8.4, 1.5, 0.35); g.fillStyle = ink('#7fa3b0'); for (let q = 0; q < 8; q++) D.rect(g, -3.8 + q * 0.98, 0.65, 0.66, 0.55, 0.08); g.fillStyle = ink(C.metroStripe, 'print'); D.rect(g, -4.2, 0.35, 8.4, 0.16); g.fillStyle = ink('#5a5a5a', 'print'); D.rect(g, -0.05, 0, 0.1, 1.5); }, { w: 8.8, h: 1.6, name: 'metro train' }), { parent: node.userData.deck, x: 0, z: 1.0, order: h.order + 0.5 });
        }
        for (let t = -0.4; t <= 0.4; t += 0.2) W.mark(x + t * SW, MZ, 1.8);
        if (k % 2) yield;
      }
    }

    // THE AVENUE: formal rows of neem and jamun both sides, lamps along the walks, hedges and flower beds
    for (let z = METRO_Z - 5, k = 0; z > Zf; z -= 5.6, k++) {
      for (const sd of [-1, 1]) for (const off of [7.2, 13.6]) {
        const x = laneX(z + (off > 10 ? 2.8 : 0)) + sd * off, zz = z + (off > 10 ? 2.8 : 0);
        if (!W.free(x, zz, 1.2)) continue;
        W.place((k + (off > 10 ? 1 : 0)) % 2 ? S.jamun : S.neem, x, zz, { cross: true, sway: 0.5, scale: 0.9 + ((k * 7) % 3) * 0.06 });
        W.mark(x, zz, 1.6);
      }
      for (const sd of [-1, 1]) { const x = laneX(z - 2.8) + sd * 3.4, zz = z - 2.8; if (W.free(x, zz, -1.2)) W.place(S.lamp, x, zz, { scale: 1.05 }); }
      yield;
    }
    // life on the lawns: families, balloon sellers, ice-cream carts (thickest near India Gate)
    {
      const kinds = ['family', 'balloons', 'icecream', 'family', 'bed', 'hedge', 'family', 'dog', 'balloons', 'icecream', 'bed', 'hedge'];
      let k = 0;
      for (let z = METRO_Z - 3; z > Zf; z -= 1.9, k++) for (const sd of [-1, 1]) {
        const r = W.rng(cellSeed(sd, z, 85)), off = [5.4, 8.8, 12.0, 15.5][Math.floor(r() * 4)], x = laneX(z) + sd * off;
        if (!W.free(x, z, 0.3) || Math.abs(off - 10.4) < 1.1) continue;
        W.place(S[kinds[(k * 2 + (sd > 0 ? 1 : 0)) % kinds.length]], x, z, { scale: 0.9, r });
      }
      yield;
    }
    // and the edges of the old city and the fort lawn: a few trees, stalls and strollers beyond the havelis
    for (let gz = Zn; gz >= METRO_Z + 2; gz -= 3.6) {
      for (let gx = -22; gx <= 22; gx += 3.6) {
        const r = W.rng(cellSeed(gx, gz, 77)), x = routeX(gz) + gx + (r() - 0.5) * 2.4, z = gz + (r() - 0.5) * 2.4;
        if (!W.free(x, z, 0.8)) continue;
        if (r() < 0.25 && Math.abs(z - FORT_Z + 2) > 9) { W.place(r() < 0.5 ? S.neem : S.jamun, x, z, { cross: true, sway: 0.5, scale: 0.85 + r() * 0.2, r }); W.mark(x, z, 1.6); }
        else { const n = 2 + Math.floor(r() * 2), kinds = []; for (let q = 0; kinds.length < n && q < 30; q++) { const kk = pickW(r, [['person', 2], ['chai', 1], ['auto', 1], ['rickshaw', 1.2], ['pigeons', 0.8], ['cow', 0.5], ['dog', 0.5], ['veg', 0.6]]); if (!kinds.includes(kk)) kinds.push(kk); } W.group(x, z, kinds, S, 0.85); }
      }
      yield;
    }
  },
  life(L, W, span) {
    const m = (span.zNear + span.zFar) / 2, kites = [];
    for (let k = 0; k < 8; k++) kites.push([W.routeX(m) + (k - 4) * 7, m + (k % 3 - 1) * 22]);
    return [
      L.flock({ size: 7, height: 3.6, colors: ['#8a8c96', '#a7a9b2', '#6f7280'], every: 13 }),
      L.flyers({ count: 8, cut: 'confetti', colors: ['#e0562e', '#e6c43a', '#3f8a86', '#d9a3b8', '#7a5aa0'], size: 0.42, roam: 3.5, height: [3.8, 5.8], flap: 2, anchors: kites }),
      L.motes({ count: 60, colors: ['#ecd2a2', '#dcbf8a'], size: [0.04, 0.07], speed: [0.3, 0.7], height: [0.3, 3.4] }),
      L.cloudShadows({ count: 2, alpha: 0.08 }),
    ];
  },
  // Raag Yaman feel (C D E F# G A B: the raised fourth), 84 bpm, broken chords under a rising melody
  score: { bpm: 84, gain: 0.46, wet: 0.28, reverbDuration: 1.8, seed: 31, bars: [
    { bass: broken([36, 43, 52, 55]), melody: mel([[0, 64], [1, 66], [2, 67], [3, 69, 0.85]]) },
    { bass: broken([36, 45, 50, 54]), melody: mel([[0, 71], [1.5, 69, 0.85], [2.5, 66, 0.8]]) },
    { bass: broken([40, 47, 52, 55]), melody: mel([[0, 67], [2, 64, 0.85]]) },
    { bass: broken([38, 45, 50, 54]), melody: mel([[0, 66], [1, 67], [2, 69], [3, 71, 0.85]]) },
    { bass: broken([36, 43, 52, 55]), melody: mel([[0, 72, 0.9], [2, 71], [3, 69, 0.8]]) },
    { bass: broken([33, 45, 48, 52]), melody: mel([[0, 69], [1.5, 66, 0.85], [2.5, 64, 0.8]]) },
    { bass: broken([38, 45, 50, 54]), melody: mel([[0, 66], [2, 62, 0.85]]) },
    { bass: broken([35, 43, 50, 55]), melody: mel([[0, 62], [1, 64], [2, 66], [3, 64, 0.8]]) },
  ] },
  air: { type: 'bandpass', freq: 380, q: 0.5, level: 0.014 },
  ambience: [{ src: 'audio/delhi-street.mp3', gain: 0.32 }],   // CC0: streets of New Delhi (kept low: the city under the music)
  chime: [60, 64, 66, 71],
};
