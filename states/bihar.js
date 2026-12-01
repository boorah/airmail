// airmail / states/bihar.js: chapter II, Bihar. Flat, open, bright: a grid of fresh green paddies divided by pale
// raised bunds, palmyra (toddy) palms in lines along the bunds, mud-walled villages with Madhubani-painted walls, white
// cattle, buffaloes and bullock carts, conical haystacks, women transplanting rice; brick-red accents: Golghar, Patna's
// beehive granary with its twin outside stairs; the red-brick stepped ruins of Nalanda; and the landmark: the Mahabodhi
// temple's tall pyramidal shikhara with its four corner spires on a plinth, the Bodhi tree beside it.
// Contrast with Assam: no hills, no mist, no river: a flat geometric paddy grid in clear light, brick and buff stone.
//
// PALETTE  ground (the bunds) #e0d4a2; lead family: paddy greens #8cbd46 / #76a93c / #a4cb58 / #66983a, flooded
//          paddy #a9c5ae, ripening #d8c862; brick #b04a30 / #c9653e / #86331f; Golghar cream #e8d7a8; Mahabodhi buff
//          #cdb98e / #9c845c; mud walls #c98e56; Madhubani inks: vermilion #d0402c, turmeric #e8a92a, indigo #2f4f86,
//          leaf #3f8a4a on cream #f5e9c8; palmyra #5a4632 / #4f6e30; ink #3a2410; shadows warm brown.
// LIGHT    bright, clear late morning: key #fff1d6 3.3, fill #efe7d2 0.8, leak #8a5a2a, light haze 0.16.
// LAYOUT   lane = a raised earthen cart road under the route. Golghar left ~z -75 (dx -10.5); a village right ~z -66
//          and left ~z -96; Nalanda right ~z -88 (dx +11); Mahabodhi left ~z -113 (dx -10.5) with the Bodhi tree
//          outside it; paddy grid everywhere else, palms in lines along chosen bunds; a brick kiln chimney far right.
// LIFE     black kites (a dark flock), green parakeets, bright pollen motes, chulha smoke, cattle grazing.
// TYPES    palmyra / mango / Bodhi tree: crosses; huts: box folds; Golghar: a stack of beehive slices; Nalanda and
//          Mahabodhi: stacked prism folds; cattle, carts, haystacks, people, rice rows: cards.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { boxFold, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { D, crownOutline, mound, pickW, cellSeed } from '../kit.js';
import { drone, mel } from '../audio.js';

const C = {
  ground: '#e0d4a2', wash: ['#d8cd98', '#e6dbb0', '#d2c890', '#e2d4a6'], bund: '#e9ddb0', road: '#dcc08e', rut: '#b9925e',
  paddy: ['#8ab64c', '#72a242', '#a0c25e', '#62923c'], flood: '#a9c5ae', ripe: '#d8c862', seed: '#4f8a30',
  brick: '#b04a30', brickLight: '#c9653e', brickDeep: '#86331f', golghar: '#e8d7a8', golgharDeep: '#bfa772',
  stone: '#cdb98e', stoneDeep: '#9c845c', mud: '#c98e56', mudLight: '#dcac74', thatch: '#d9b35e', tile: '#b45a36',
  trunk: '#5a4632', frond: '#4f6e30', frondLight: '#86a447', mango: '#3f6a2e', mangoLight: '#6f9a40',
  bodhi: '#4f7a34', bodhiLight: '#94b452', verm: '#d0402c', turmeric: '#e8a92a', indigo: '#2f4f86', mgreen: '#3f8a4a',
  cream: '#f5e9c8', cow: '#efe8da', cowDeep: '#c9bfae', buffalo: '#5c5c66', buffaloDeep: '#3a3a42', wood: '#8a5a34',
  woodDark: '#5a3a22', skin: '#8f5f3e', saffron: '#e0912a', maroon: '#7a2a2a', iron: '#3f6a5a', ink: '#3a2410',
};
// the plan
const GOL = { z: -75, dx: -10.5 };
const NAL = { z: -89, dx: 11.5 };
const MAHA = { z: -113, dx: -10.5 };
const VIL = [{ z: -65, dx: 11, s: 1 }, { z: -97, dx: -11.5, s: -1 }, { z: -124, dx: 10.5, s: 1 }];
let FIELDS = null;   // the paddy grid: [{ x0, x1, z0, z1, kind }]
const near = (W, x, z, P, r) => Math.hypot(x - (W.routeX(P.z) + P.dx), z - P.z) < r;

// ---- Madhubani: the folk-painting ornament every Bihar print carries (fish, peacock, lotus, double borders) --------
function mFish(g, x, y, s, body, fin) {
  g.fillStyle = body; g.beginPath(); g.ellipse(x, y, s, s * 0.45, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(x - s * 0.85, y); g.lineTo(x - s * 1.5, y + s * 0.5); g.lineTo(x - s * 1.5, y - s * 0.5); g.closePath(); g.fill();
  g.fillStyle = fin; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(x - s * 0.35 + k * s * 0.35, y, s * 0.17, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = C.cream; g.beginPath(); g.arc(x + s * 0.6, y + s * 0.05, s * 0.13, 0, 7); g.fill();
}
function mPeacock(g, x, y, s) {
  g.fillStyle = C.mgreen; for (let k = 0; k < 5; k++) { const a = Math.PI * (0.55 + k * 0.1); g.beginPath(); g.arc(x - s * 0.3 + Math.cos(a) * s * 1.1, y + Math.sin(a) * s * 0.9, s * 0.27, 0, 7); g.fill(); }
  g.fillStyle = C.turmeric; for (let k = 0; k < 5; k++) { const a = Math.PI * (0.55 + k * 0.1); g.beginPath(); g.arc(x - s * 0.3 + Math.cos(a) * s * 1.1, y + Math.sin(a) * s * 0.9, s * 0.11, 0, 7); g.fill(); }
  g.fillStyle = C.indigo; g.beginPath(); g.ellipse(x, y, s * 0.5, s * 0.32, -0.3, 0, 7); g.fill();
  g.beginPath(); g.moveTo(x + s * 0.3, y + s * 0.1); g.quadraticCurveTo(x + s * 0.55, y + s * 0.7, x + s * 0.4, y + s * 0.85); g.lineTo(x + s * 0.28, y + s * 0.8); g.quadraticCurveTo(x + s * 0.38, y + s * 0.6, x + s * 0.18, y + s * 0.15); g.fill();
  g.fillStyle = C.verm; g.beginPath(); g.moveTo(x + s * 0.36, y + s * 0.85); g.lineTo(x + s * 0.52, y + s * 1.02); g.lineTo(x + s * 0.32, y + s * 0.95); g.fill();
}
function mLotus(g, x, y, s) {
  g.fillStyle = C.verm; for (let k = 0; k < 5; k++) P2.fillLeaf(g, x, y, s, Math.PI * (0.15 + k * 0.175), 0.42);
  g.fillStyle = C.turmeric; g.beginPath(); g.arc(x, y, s * 0.22, 0, 7); g.fill();
}
function mBorder(g, x0, x1, y, h) {
  g.fillStyle = C.ink; g.fillRect(x0, y, x1 - x0, h * 0.14); g.fillRect(x0, y + h * 0.86, x1 - x0, h * 0.14);
  g.fillStyle = C.verm; g.beginPath(); for (let x = x0; x < x1 - h * 0.4; x += h * 0.8) { g.moveTo(x, y + h * 0.22); g.lineTo(x + h * 0.4, y + h * 0.78); g.lineTo(x + h * 0.8, y + h * 0.22); } g.closePath(); g.fill();
}

// ---- prints ---------------------------------------------------------------------------------------------------------
const paintMudWall = (wall, { door = false, motif = 0 } = {}) => (P) => {
  const { box } = P, Wd = box.w, Hh = box.h;
  P.gradient(P2.shade(wall, 0.08), P2.shade(wall, -0.12), 0.5); P.felt(0.6);
  P.layer((g) => { g.fillStyle = P2.shade(wall, -0.22); D.rect(g, box.x0 - 0.1, -0.05, Wd + 0.2, 0.42, 0.05); }, wall, { lip: 0.7 });
  // dung cakes drying on the wall's lower half (round, dark): a village tell
  P.layer((g) => { g.fillStyle = '#7a5a3a'; for (let x = box.x0 + 0.35; x < box.x0 + Wd * (door ? 0.4 : 0.3); x += 0.42) for (const y of [0.7, 1.12]) D.ell(g, x, y, 0.17, 0.17); }, '#7a5a3a', { lip: 0.4 });
  // a limed panel with its Madhubani painting in a double border
  const px0 = box.x0 + Wd * (door ? 0.45 : 0.34), px1 = box.x1 - Wd * 0.08, py0 = Hh * 0.26, py1 = Hh * 0.9;
  P.layer((g) => { g.fillStyle = C.cream; D.rect(g, px0, py0, px1 - px0, py1 - py0, 0.05); }, C.cream, { lip: 0.7 });
  P.layer((g) => {
    mBorder(g, px0 + 0.08, px1 - 0.08, py0 + 0.06, 0.24); mBorder(g, px0 + 0.08, px1 - 0.08, py1 - 0.3, 0.24);
    const cx = (px0 + px1) / 2, cy = (py0 + py1) / 2, s = Math.min(px1 - px0, py1 - py0) * 0.22;
    if (motif === 0) { mFish(g, cx - s * 0.5, cy + s * 0.55, s, C.indigo, C.verm); mFish(g, cx + s * 0.5, cy - s * 0.55, s, C.verm, C.turmeric); }
    else if (motif === 1) mPeacock(g, cx, cy - s * 0.3, s * 1.15);
    else { mLotus(g, cx - s, cy - s * 0.4, s); mLotus(g, cx + s, cy - s * 0.4, s); g.fillStyle = C.mgreen; P2.fillLeaf(g, cx, cy - s * 0.6, s * 1.4, Math.PI / 2, 0.3); }
  }, C.verm, { lip: 0.5, shadow: 0.5 });
  if (door) {
    const dx = box.x0 + Wd * 0.24;
    P.layer((g) => { g.fillStyle = C.woodDark; D.rect(g, dx - 0.42, 0.05, 0.84, Hh * 0.72, 0.08); }, C.woodDark, { lip: 0.8 });
    P.draw((g) => { g.fillStyle = C.turmeric; for (let k = 0; k < 4; k++) D.ell(g, dx - 0.5 + k * 0.33, Hh * 0.8, 0.09, 0.09); });   // a marigold toran
  }
  P.innerShade(P2.shade(wall, -0.5), { alpha: 0.22, blurPx: 10 });
};
const paintThatch = (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.thatch, 0.12), P2.shade(C.thatch, -0.14), 0.5);
  for (let k = 0; k < 5; k++) { const y = box.y0 + box.h * (k / 5); P.layer((g) => { g.fillStyle = P2.shade(C.thatch, k % 2 ? 0.08 : -0.06); g.beginPath(); g.moveTo(box.x0 - 0.2, y); for (let x = box.x0 - 0.2; x <= box.x1 + 0.2; x += 0.25) g.lineTo(x, y + box.h * 0.23 + Math.sin(x * 7 + k) * 0.06); g.lineTo(box.x1 + 0.2, y); g.fill(); }, C.thatch, { lip: 0.7 }); }
  P.marks('hatch', { color: P2.shade(C.thatch, -0.4), alpha: 0.45, size: 0.05, angle: 1.45 });
  P.innerShade(P2.shade(C.thatch, -0.55), { alpha: 0.25, blurPx: 8 });
};
const paintTiles = (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.tile, 0.1), P2.shade(C.tile, -0.12), 0.5);
  for (let k = 0; k < 5; k++) { const y = box.y0 + box.h * (k / 5); P.layer((g) => { g.fillStyle = k % 2 ? P2.shade(C.tile, 0.08) : P2.shade(C.tile, -0.05); for (let x = box.x0 - 0.2; x < box.x1 + 0.2; x += 0.36) D.rect(g, x, y, 0.3, box.h * 0.24, 0.14); }, C.tile, { lip: 0.7 }); }
  P.innerShade(P2.shade(C.tile, -0.5), { alpha: 0.3, blurPx: 8 });
};
// red brick, laid in courses, with niches (Nalanda): weeds on the ruined tops
const paintBrick = (col, { niches = true, weeds = true } = {}) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.12), 0.5); P.felt(0.5);
  P.marks('brick', { color: P2.shade(col, -0.42), alpha: 0.5, size: 0.08 });
  P.layer((g) => { g.fillStyle = P2.shade(col, 0.12); D.rect(g, box.x0 - 0.1, box.h - 0.35, box.w + 0.2, 0.35); D.rect(g, box.x0 - 0.1, -0.05, box.w + 0.2, 0.3); }, col, { lip: 0.7 });
  if (niches && box.h > 1.1) {
    P.layer((g) => { g.fillStyle = C.brickLight; for (let x = box.x0 + 0.3; x < box.x1 - 0.6; x += 1.05) D.rect(g, x, box.h * 0.3, 0.66, box.h * 0.42, 0.06); }, C.brickLight, { lip: 0.6 });
    P.layer((g) => { g.fillStyle = C.brickDeep; for (let x = box.x0 + 0.38; x < box.x1 - 0.6; x += 1.05) { g.beginPath(); g.moveTo(x, box.h * 0.32); g.lineTo(x, box.h * 0.55); g.arc(x + 0.25, box.h * 0.55, 0.25, Math.PI, 0); g.lineTo(x + 0.5, box.h * 0.32); g.fill(); } }, C.brickDeep, { lip: 0, shadow: 1 });
  }
  if (weeds) P.layer((g) => { g.fillStyle = '#7f9a48'; for (let k = 0; k < 5; k++) P2.fillLeaf(g, box.x0 + box.w * (0.1 + k * 0.2), box.h - 0.1, 0.45, Math.PI / 2 + (k - 2) * 0.4, 0.4); }, '#7f9a48', { lip: 0.5 });
  P.innerShade(P2.shade(col, -0.55), { alpha: 0.28, blurPx: 9 });
};
const paintBrickTop = (P) => { P.gradient(P2.shade(C.brickLight, 0.06), P2.shade(C.brick, -0.04), 0.5); P.marks('brick', { color: P2.shade(C.brick, -0.4), alpha: 0.45, size: 0.14 }); P.layer((g) => { g.fillStyle = '#8fa04e'; D.ell(g, P.box.x0 + P.box.w * 0.25, P.box.y0 + P.box.h * 0.5, P.box.w * 0.12, P.box.h * 0.16); D.ell(g, P.box.x0 + P.box.w * 0.7, P.box.y0 + P.box.h * 0.3, P.box.w * 0.1, P.box.h * 0.12); }, '#8fa04e', { lip: 0.5 }); };
// Mahabodhi: buff stone in horizontal tiers of arched niches, each niche with a gilt seated Buddha
const paintShikhara = ({ niches = true, rib = false } = {}) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.stone, 0.12), P2.shade(C.stone, -0.1), 0.5); P.felt(0.5);
  if (rib) P.layer((g) => { g.fillStyle = P2.shade(C.stone, 0.1); D.poly(g, [[-box.w * 0.14, 0], [box.w * 0.14, 0], [0.12, box.h], [-0.12, box.h]]); }, C.stone, { lip: 0.8 });
  for (let y = 0.35; y < box.h - 0.3; y += 0.9) P.layer((g) => { g.fillStyle = P2.shade(C.stone, -0.14); D.rect(g, box.x0 - 0.5, y, box.w + 1, 0.16); }, C.stoneDeep, { lip: 0.6 });
  if (niches) {
    for (let y = 0.6; y < box.h - 0.7; y += 0.9) P.layer((g) => { g.fillStyle = C.stoneDeep; for (let x = box.x0 + 0.3; x < box.x1 - 0.2; x += 0.62) { g.beginPath(); g.moveTo(x - 0.17, y); g.lineTo(x - 0.17, y + 0.36); g.arc(x, y + 0.36, 0.17, Math.PI, 0); g.lineTo(x + 0.17, y); g.fill(); } }, C.stoneDeep, { lip: 0.5 });
    P.draw((g) => { g.fillStyle = P2.rgba(C.turmeric, 0.95); for (let y = 0.6; y < box.h - 0.7; y += 0.9) for (let x = box.x0 + 0.3; x < box.x1 - 0.2; x += 0.62) D.ell(g, x, y + 0.24, 0.08, 0.11); });
  }
  P.innerShade(P2.shade(C.stone, -0.55), { alpha: 0.25, blurPx: 10 });
};
// a Golghar slice: cream plaster in courses; the twin outside stairs climb from both sides to the top as raised bands
const paintGolghar = (k, R, Hd) => (P) => {
  const { box } = P, col = P2.shade(C.golghar, -0.04 + k * 0.025);
  P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.14), 0.5); P.felt(0.5);
  for (let y = 0.5; y < box.h; y += 0.7) P.draw((g) => { g.fillStyle = P2.rgba(C.golgharDeep, 0.45); D.rect(g, box.x0, y, box.w, 0.06); });
  P.layer((g) => { g.fillStyle = P2.shade(C.golgharDeep, -0.1); D.rect(g, box.x0 - 0.2, -0.05, box.w + 0.4, 0.55); }, C.golgharDeep, { lip: 0.7 });
  const line = (x, s) => 0.4 + (Hd - 1.1) * Math.max(0, 1 - (s * x) / R) ** 1.25;   // world x -> the tread line of the stair on side s
  for (const s of [-1, 1]) {
    const xa = s > 0 ? -0.3 : box.x0, xb = s > 0 ? box.x1 : 0.3;
    P.layer((g) => { g.fillStyle = '#c98a5a'; g.beginPath(); for (let x = xa; x <= xb + 0.01; x += 0.1) g.lineTo(x, line(x, s) + 0.6); for (let x = xb; x >= xa - 0.01; x -= 0.1) g.lineTo(x, line(x, s) - 0.05); g.closePath(); g.fill(); }, '#c98a5a', { lip: 0.8, shadow: 1.2 });
    P.draw((g) => { g.fillStyle = P2.rgba(C.brickDeep, 0.75); for (let x = xa + 0.1; x < xb; x += 0.26) D.rect(g, x, line(x, s) + 0.04, 0.07, 0.3); g.fillStyle = P2.rgba(C.cream, 0.9); g.beginPath(); for (let x = xa; x <= xb + 0.01; x += 0.1) g.lineTo(x, line(x, s) + 0.6); for (let x = xb; x >= xa - 0.01; x -= 0.1) g.lineTo(x, line(x, s) + 0.5); g.closePath(); g.fill(); });
  }
  if (k === 0) P.layer((g) => { g.fillStyle = '#3a2416'; g.beginPath(); g.moveTo(-0.55, 0.45); g.lineTo(-0.55, 1.4); g.arc(0, 1.4, 0.55, Math.PI, 0); g.lineTo(0.55, 0.45); g.fill(); }, '#3a2416', { lip: 0, shadow: 1 });
  P.innerShade(P2.shade(col, -0.5), { alpha: 0.28, blurPx: 10 });
};
const paintRiceRow = (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(C.paddy[0], 0.1), P2.shade(C.paddy[1], -0.1), 0.5);
  P.layer((g) => { g.fillStyle = C.paddy[2]; for (let x = box.x0 + 0.15; x < box.x1; x += 0.5) for (let k = -1; k <= 1; k++) P2.fillLeaf(g, x, 0.05, box.h * (0.8 + r() * 0.2), Math.PI / 2 + k * 0.35, 0.18); }, C.paddy[2], { lip: 0.6 });
  P.layer((g) => { g.fillStyle = P2.rgba('#cfe6e0', 0.9); D.rect(g, box.x0, 0, box.w, 0.14); }, '#cfe6e0', { lip: 0.4, shadow: 0.3 });   // the water line
  P.innerShade('#2a3a10', { alpha: 0.25, blurPx: 5 });
};

// ---- the kinds (maker(r) -> [pts, paint]) ---------------------------------------------------------------------------
const K = {
  // palmyra: a straight swollen trunk, a ball of stiff round fan leaves, a toddy pot tied under the crown
  palmyra: (r) => { const h = 8.8 + r() * 1.8, lean = (r() - 0.5) * 0.4; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.trunk); P2.fillLimb(g, 0, 0, lean * 0.4, h * 0.5, lean, h, 0.5, 0.36);
    g.fillStyle = ink(P2.shade(C.trunk, -0.25), 'print'); for (let k = 1; k < 12; k++) { const [x, y] = P2.limbPoint(0, 0, lean * 0.4, h * 0.5, lean, h, k / 12); D.rect(g, x - 0.22, y, 0.44, 0.07); }
    g.fillStyle = ink('#8a7a50'); for (const s of [-1, 1]) D.poly(g, [[lean, h - 0.1], [lean + s * 0.9, h - 1.3], [lean + s * 0.6, h - 1.4]]);   // dry hanging fronds
    g.fillStyle = ink(P2.shade(C.frond, -0.15)); D.ell(g, lean, h + 0.75, 1.55, 1.1);   // the crown's dark heart (no unprinted holes between the fans)
    for (let k = 0; k < 8; k++) {   // the fans: round leaves with their ribs, each a wedge of a disc
      const a = Math.PI * (0.05 + 0.9 * k / 7), cx = lean + Math.cos(a) * 1.35, cy = h + 0.2 + Math.sin(a) * 1.15, rr = 0.95, dir = a - Math.PI;
      g.fillStyle = ink(k % 2 ? C.frond : C.frondLight); P2.fillLimb(g, lean, h, (lean + cx) / 2, (h + cy) / 2, cx, cy, 0.1, 0.08);
      g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, rr, a - 1.15, a + 1.15); g.closePath(); g.fill();
      g.fillStyle = ink(P2.shade(C.frond, -0.3), 'print'); for (let j = -2; j <= 2; j++) D.poly(g, [[cx, cy], [cx + Math.cos(a + j * 0.42) * rr * 0.98, cy + Math.sin(a + j * 0.42) * rr * 0.98], [cx + Math.cos(a + j * 0.42 + 0.05) * rr * 0.98, cy + Math.sin(a + j * 0.42 + 0.05) * rr * 0.98]]);
      void dir;
    }
    g.fillStyle = ink(C.tile); D.ell(g, lean + 0.42, h - 0.55, 0.3, 0.28); g.fillStyle = ink(C.cream, 'print'); D.rect(g, lean + 0.16, h - 0.5, 0.52, 0.06);   // the toddy pot
  }, { w: 6.0, h: h + 2.6, name: 'palmyra' }); },
  mango: (r) => { const h = 5.6 + r() * 1.2, w = h * (1.05 + r() * 0.15); return [P2.roughen(crownOutline(r, { w, h, trunk: 0.22, tw: w * 0.12, lobes: 11, depth: 0.08 }), r), (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.mango, 0.12), P2.shade(C.mango, -0.16), 0.6); P.felt(0.6);
    P.layer((g) => { g.fillStyle = C.trunk; D.rect(g, -w * 0.06, -0.1, w * 0.12, h * 0.34); }, C.trunk, { lip: 0.6 });
    P.layer((g) => { for (let k = 0; k < 22; k++) { const a = r() * 6.28, rr = Math.sqrt(r()) * 0.88; g.fillStyle = k % 3 ? C.mangoLight : P2.shade(C.mango, 0.2); P2.fillLeaf(g, Math.cos(a) * box.w * 0.42 * rr, box.y1 - box.h * 0.38 + Math.sin(a) * box.h * 0.3 * rr, box.w * 0.13, a, 0.34); } }, C.mangoLight, { lip: 0.7 });
    P.layer((g) => { g.fillStyle = '#e8b83a'; for (let k = 0; k < 6; k++) D.ell(g, (r() - 0.5) * box.w * 0.6, box.y1 - box.h * (0.25 + r() * 0.3), 0.14, 0.2); }, '#e8b83a', { lip: 0.6 });   // mangoes
    P.innerShade(P2.shade(C.mango, -0.55), { alpha: 0.3, blurPx: 9 });
  }]; },
  cow: (r) => { const zebu = r() < 0.6, col = zebu ? C.cow : C.buffalo, deep = zebu ? C.cowDeep : C.buffaloDeep, graze = r() < 0.45; return P2.drawnPiece((g, ink) => {
    const hy = graze ? -0.4 : 0;
    g.fillStyle = ink(deep); for (const x of [-0.85, -0.5, 0.5, 0.85]) D.rect(g, x - 0.16, 0, 0.32, 0.8, 0.08);
    g.fillStyle = ink(col); D.ell(g, 0, 1.2, 1.2, 0.62); D.poly(g, [[0.8, 1.55], [1.15, 1.5], [1.65, 1.0 + hy], [1.5, 0.68 + hy], [1.0, 0.9]]);
    if (zebu) { D.ell(g, 0.62, 1.72, 0.34, 0.3); g.fillStyle = ink(deep); D.poly(g, [[0.6, 0.85], [1.0, 0.9], [0.8, 0.45]]); }   // the hump, the dewlap
    // horns: the zebu's short upright pair; the buffalo's broad crescent swept back
    if (zebu) { g.fillStyle = ink('#d9c9a8'); P2.fillLimb(g, 1.28, 1.25 + hy * 0.6, 1.42, 1.62 + hy * 0.6, 1.25, 1.85 + hy * 0.6, 0.1, 0.06); }
    else { g.fillStyle = ink('#8a8478'); g.beginPath(); g.moveTo(1.55, 1.2 + hy * 0.6); g.quadraticCurveTo(1.2, 1.95 + hy * 0.6, 0.55, 1.75 + hy * 0.6); g.quadraticCurveTo(1.15, 1.7 + hy * 0.6, 1.3, 1.1 + hy * 0.6); g.closePath(); g.fill(); }
    g.fillStyle = ink(deep); P2.fillLimb(g, -1.15, 1.3, -1.4, 1.0, -1.35, 0.55, 0.08, 0.06);
    if (zebu) { g.fillStyle = ink(C.verm, 'print'); D.rect(g, 0.98, 1.15, 0.09, 0.32); g.fillStyle = ink(C.turmeric, 'print'); D.ell(g, 1.05, 1.0, 0.08, 0.08); }   // a painted neck-cord and bell
    g.fillStyle = ink('#1e1a14', 'print'); D.ell(g, 1.42, 1.08 + hy, 0.06, 0.06);
  }, { w: 3.6, h: 2.5, name: zebu ? 'cow' : 'buffalo' }); },
  cart: () => P2.drawnPiece((g, ink) => {
    // two white bullocks yoked to a cart with a big spoked wheel and a Madhubani-painted side board
    g.fillStyle = ink(C.woodDark); D.rect(g, -1.9, 1.05, 3.4, 0.16);                                             // the yoke pole
    for (const x of [0.9, 1.7]) { g.fillStyle = ink(C.cowDeep); D.rect(g, x - 0.35, 0, 0.18, 0.75); D.rect(g, x + 0.2, 0, 0.18, 0.75); g.fillStyle = ink(C.cow); D.ell(g, x, 1.0, 0.6, 0.38); D.ell(g, x - 0.05, 1.3, 0.22, 0.18); D.ell(g, x + 0.55, 0.92, 0.22, 0.28); g.fillStyle = ink('#d9c9a8'); P2.fillLimb(g, x + 0.5, 1.15, x + 0.62, 1.45, x + 0.5, 1.6, 0.07, 0.05); }
    g.fillStyle = ink(C.wood); D.rect(g, -2.3, 0.95, 2.4, 0.9, 0.06);                                             // the cart bed
    g.fillStyle = ink(C.cream); D.rect(g, -2.15, 1.1, 2.1, 0.6, 0.04);
    g.fillStyle = ink(C.woodDark); D.ell(g, -1.2, 0.75, 0.75, 0.75); g.fillStyle = ink(C.wood); D.ell(g, -1.2, 0.75, 0.55, 0.55);
    g.fillStyle = ink(C.woodDark, 'print'); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI; D.poly(g, [[-1.2 + Math.cos(a) * 0.55, 0.75 + Math.sin(a) * 0.55], [-1.2 + Math.cos(a + 0.12) * 0.55, 0.75 + Math.sin(a + 0.12) * 0.55], [-1.2 - Math.cos(a) * 0.55, 0.75 - Math.sin(a) * 0.55], [-1.2 - Math.cos(a + 0.12) * 0.55, 0.75 - Math.sin(a + 0.12) * 0.55]]); }
    g.fillStyle = ink(C.verm, 'print'); mFish(g, -1.6, 1.42, 0.22, C.verm, C.turmeric); mFish(g, -0.7, 1.42, 0.22, C.indigo, C.verm);
    g.fillStyle = ink(C.thatch); D.ell(g, -1.2, 1.95, 1.1, 0.35);                                                // a load of straw
  }, { w: 5.0, h: 2.5, name: 'bullock cart' }),
  haystack: (r) => { const h = 2.6 + r() * 0.8; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodDark); D.rect(g, -0.07, h - 0.3, 0.14, 0.75);
    g.fillStyle = ink(C.thatch); D.poly(g, [[-1.15, 0], [1.15, 0], [1.0, h * 0.45], [0.15, h], [-0.15, h], [-1.0, h * 0.45]]);
    g.fillStyle = ink(P2.shade(C.thatch, -0.12)); D.poly(g, [[-1.05, h * 0.42], [1.05, h * 0.42], [0.7, h * 0.62], [-0.7, h * 0.62]]);
    g.fillStyle = ink(P2.shade(C.thatch, 0.12)); D.poly(g, [[-0.55, h * 0.72], [0.55, h * 0.72], [0.25, h * 0.88], [-0.25, h * 0.88]]);
    g.fillStyle = ink(P2.shade(C.thatch, -0.35), 'print'); for (let k = 0; k < 7; k++) D.rect(g, -0.9 + k * 0.3, 0.1, 0.05, h * 0.3);
  }, { w: 2.6, h: h + 0.6, name: 'haystack' }); },
  planter: (r) => { const sc = [C.verm, C.indigo, C.turmeric, '#c8508a', C.mgreen][Math.floor(r() * 5)]; return P2.drawnPiece((g, ink) => {
    // bent double, transplanting seedlings, her sari tucked up, a bundle of seedlings in one hand
    g.fillStyle = ink(C.skin); D.rect(g, -0.35, 0, 0.16, 0.7); D.rect(g, 0.05, 0, 0.16, 0.7);
    g.fillStyle = ink(sc); D.poly(g, [[-0.55, 0.6], [0.4, 0.6], [0.55, 1.35], [0.0, 1.5], [-0.6, 1.2]]);
    g.fillStyle = ink(C.cream, 'print'); D.rect(g, -0.55, 0.62, 0.95, 0.1);
    g.fillStyle = ink(sc); D.poly(g, [[0.0, 1.5], [0.55, 1.35], [1.05, 0.95], [0.85, 0.8]]);                      // bent back
    g.fillStyle = ink(C.skin); D.ell(g, 1.08, 0.82, 0.22, 0.24); P2.fillLimb(g, 0.8, 0.95, 1.0, 0.55, 1.15, 0.2, 0.1, 0.08);
    g.fillStyle = ink('#241812'); D.ell(g, 1.15, 0.95, 0.2, 0.14);
    g.fillStyle = ink(C.paddy[2]); for (let k = -1; k <= 1; k++) P2.fillLeaf(g, 1.18, 0.15, 0.45, Math.PI / 2 + k * 0.4, 0.25);
  }, { w: 2.7, h: 1.8, name: 'rice planter' }); },
  riceRow: (r) => [P2.shape.waves(r, { w: 2.8 + r() * 0.8, h: 0.8, crests: 6 }), paintRiceRow],
  handpump: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#b8b0a0'); D.rect(g, -0.7, 0, 1.4, 0.22, 0.05);
    g.fillStyle = ink(C.iron); D.rect(g, -0.14, 0.15, 0.28, 1.4, 0.06); D.rect(g, 0.1, 1.05, 0.55, 0.12); P2.fillLimb(g, -0.1, 1.45, -0.7, 1.65, -1.1, 1.85, 0.09, 0.07);
    g.fillStyle = ink(C.tile); D.ell(g, 0.75, 0.42, 0.32, 0.3);                                                 // a clay pot under the spout
    g.fillStyle = ink(C.cream, 'print'); D.rect(g, 0.47, 0.45, 0.56, 0.05);
  }, { w: 2.6, h: 2.0, name: 'hand pump' }),
  monk: (r) => { const umb = r() < 0.5 ? C.saffron : C.maroon; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.maroon); D.poly(g, [[-0.4, 0], [0.4, 0], [0.32, 1.5], [-0.3, 1.5]]);
    g.fillStyle = ink(C.saffron); D.poly(g, [[-0.3, 1.5], [0.32, 1.5], [0.38, 0.8], [-0.05, 0.6]]);
    g.fillStyle = ink(C.skin); D.ell(g, 0, 1.75, 0.24, 0.27);
    g.fillStyle = ink(C.woodDark); D.rect(g, 0.32, 1.2, 0.06, 1.2);
    g.fillStyle = ink(umb); g.beginPath(); g.moveTo(-0.5, 2.25); g.quadraticCurveTo(0.35, 2.95, 1.2, 2.25); g.closePath(); g.fill();   // a parasol
  }, { w: 2.8, h: 3.0, name: 'monk' }); },
  stupa: (r) => { const h = 1.6 + r() * 0.6; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.brickDeep); D.rect(g, -0.85, 0, 1.7, 0.45, 0.04);
    g.fillStyle = ink(C.brick); D.rect(g, -0.65, 0.4, 1.3, h * 0.35, 0.04); D.ell(g, 0, 0.4 + h * 0.35, 0.62, h * 0.38);
    g.fillStyle = ink(C.brickLight); D.rect(g, -0.12, 0.4 + h * 0.6, 0.24, h * 0.35);
    g.fillStyle = ink('#7f9a48'); P2.fillLeaf(g, 0.2, 0.4 + h * 0.65, 0.35, 1.0, 0.4);
  }, { w: 1.9, h: h + 0.9, name: 'votive stupa' }); },
  flags: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodDark); D.rect(g, -2.1, 0, 0.14, 2.9); D.rect(g, 1.96, 0, 0.14, 2.9);
    g.fillStyle = ink(C.woodDark); g.beginPath(); g.moveTo(-2.05, 2.75); g.quadraticCurveTo(0, 2.0, 2.05, 2.75); g.lineTo(2.05, 2.62); g.quadraticCurveTo(0, 1.88, -2.05, 2.62); g.fill();   // the string
    const cols = [C.indigo, '#f3efe4', C.verm, C.mgreen, C.turmeric];
    for (let k = 0; k < 7; k++) { const t = (k + 0.5) / 7, x = -2.05 + t * 4.1, y = 2.69 - 1.5 * t * (1 - t); g.fillStyle = ink(cols[k % 5]); D.rect(g, x - 0.22, y - 0.65, 0.44, 0.68, 0.02); }
  }, { w: 4.5, h: 3.0, name: 'prayer flags' }),
  bush: (r) => [P2.roughen(mound(r, 2.2, 1.1, 7, 0.2), r), (P) => { const { box } = P; P.gradient(P2.shade('#6f9a40', 0.1), P2.shade('#4f7a30', -0.1), 0.5); P.layer((g) => { g.fillStyle = '#9cbf58'; for (let k = 0; k < 7; k++) P2.fillLeaf(g, box.x0 + box.w * (0.1 + k * 0.13), 0.15, box.h * 0.8, Math.PI / 2 + (k - 3) * 0.25, 0.3); }, '#9cbf58', { lip: 0.6 }); P.layer((g) => { g.fillStyle = C.turmeric; for (let k = 0; k < 4; k++) D.ell(g, box.x0 + box.w * (0.2 + k * 0.2), box.h * (0.5 + 0.2 * (k % 2)), 0.13, 0.13); }, C.turmeric, { lip: 0.6 }); P.innerShade('#2a3a10', { alpha: 0.28, blurPx: 6 }); }],   // marigold bushes
};

// ---- constructions --------------------------------------------------------------------------------------------------
function hut(W, x, z, i) {
  const { H } = W, wall = [C.mud, C.mudLight, '#c97a52'][i % 3];
  const dims = { w: 4.2 + (i % 2) * 0.8, d: 3.2, wallH: 2.4, roofH: 1.7 };
  const node = boxFold({ ...dims, overhang: 0.35, paper: H.paper, seed: 5200 + i * 19, print: H.cardOpts(x, z),
    paints: { front: paintMudWall(wall, { door: true, motif: i % 3 }), gable: paintMudWall(P2.shade(wall, -0.05), { motif: (i + 1) % 3 }), roof: i % 2 ? paintTiles : paintThatch } });
  return W.node(node, x, z, { height: dims.wallH + dims.roofH, yaw: W.yawFor(x, z) + (i % 2 ? 0.28 : -0.3), solid: 2.6 });
}
// Golghar: a beehive of parallel slices (a stack, each on its own hinge), its twin stairs printed across them
function golghar(W, x, z) {
  const R = 5.4, Hd = 5.8, n = 10, layers = [];
  for (let i = 0; i < n; i++) {
    const d = -R + (2 * i + 1) * R / n, k = Math.sqrt(Math.max(0, 1 - (d / R) ** 2)), w = R * k, hh = Hd * (0.25 + 0.75 * k), pts = [];
    for (let s = 0; s <= 24; s++) { const a = Math.PI * s / 24, ex = Math.cos(a), ey = Math.sin(a); pts.push([-ex * w, Math.max(0, Math.pow(ey, 0.62) * hh * (1 - 0.06 * ex * ex))]); }
    pts[0][1] = 0; pts[pts.length - 1][1] = 0;
    // a flat top on the full-height slices (the granary's crown platform)
    const top = pts.map(([px, py]) => [px, Math.min(py, Hd - 0.15)]);
    layers.push({ pts: top, paint: paintGolghar(n - 1 - i, R, Hd), d: d + R });
  }
  const hs = W.H.stack(x, z - R, layers, { yaw: W.yawFor(x, z) + 0.1, solid: 0 });
  return hs[hs.length - 1];
}
// Nalanda: a stepped brick stupa (three prism tiers stacked on each other's lids, a stair ramp up the front) among
// monastery cell walls and votive stupas
function nalanda(W, x, z) {
  const { H } = W, THREE = H.THREE;
  const rect = (w, d) => [[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]];
  const tiers = [[10, 7, 1.9], [7.2, 5, 1.7], [4.6, 3.2, 1.6]], parts = [];
  let parent = null;
  for (const [i, [w, d, h]] of tiers.entries()) {
    const p = prismFold(rect(w, d), { h, roof: 'flat', center: true, paper: H.paper, seed: 5400 + i * 11, print: H.cardOpts(x, z),
      paints: { wall: [paintBrick(i % 2 ? C.brick : P2.shade(C.brick, 0.05)), paintBrick(C.brickLight, { niches: false }), paintBrick(C.brick), paintBrick(C.brickLight, { niches: false })], roof: paintBrickTop } });
    if (parent) parent.userData.top.add(p);
    parts.push(p); parent = p;
  }
  const stairs = W.card(P2.fromDrawing((g) => { D.poly(g, [[-1.0, 0], [1.0, 0], [0.75, 6.9], [-0.75, 6.9]]); }, { w: 2.2, h: 7.0, name: 'stair ramp' }),
    (P) => { const { box } = P; P.gradient(C.brickLight, P2.shade(C.brick, -0.1), 0.5); P.layer((g) => { g.fillStyle = P2.shade(C.brick, -0.2); for (let y = 0.2; y < box.h; y += 0.42) D.rect(g, box.x0, y, box.w, 0.12); }, C.brick, { lip: 0.6 }); P.layer((g) => { g.fillStyle = C.brickDeep; D.rect(g, box.x0, 0, 0.22, box.h); D.rect(g, box.x1 - 0.22, 0, 0.22, box.h); }, C.brickDeep, { lip: 0.6 }); }, 5430);
  const sp = new THREE.Group(); sp.position.set(0, 0, 6.2); sp.add(stairs);
  const g = new THREE.Group(); g.add(parts[0], sp);
  const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  g.userData.follow = (p) => { parts[0].userData.follow(p); parts[1].userData.follow(sm(0.1, 1, p)); parts[2].userData.follow(sm(0.2, 1, p)); sp.rotation.x = -(Math.PI / 2) * (1 - sm(0.5, 1, p)) - 0.724 * sm(0.5, 1, p); };
  return W.node(g, x, z, { height: 5.2, yaw: W.yawFor(x, z) - 0.1, solid: 5.2 });
}
// a monastery cell wall: a long low brick wall with a row of cell doorways
const cellWall = (len) => [P2.shape.rect(len, 1.5), (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.brick, 0.08), P2.shade(C.brick, -0.12), 0.5); P.marks('brick', { color: P2.shade(C.brick, -0.42), alpha: 0.5, size: 0.08 });
  P.layer((g) => { g.fillStyle = C.brickDeep; for (let x = box.x0 + 0.5; x < box.x1 - 0.6; x += 1.3) D.rect(g, x, 0, 0.6, 1.0, 0.04); }, C.brickDeep, { lip: 0, shadow: 1 });
  P.layer((g) => { g.fillStyle = P2.shade(C.brick, 0.12); D.rect(g, box.x0, 1.2, box.w, 0.3); }, C.brick, { lip: 0.7 });
  P.layer((g) => { g.fillStyle = '#7f9a48'; for (let k = 0; k < 6; k++) P2.fillLeaf(g, box.x0 + box.w * (0.08 + k * 0.17), 1.45, 0.4, Math.PI / 2 + (k % 2 ? 0.4 : -0.4), 0.4); }, '#7f9a48', { lip: 0.5 });
  P.innerShade(P2.shade(C.brick, -0.55), { alpha: 0.25, blurPx: 7 });
}];
// the Mahabodhi temple: a broad plinth carrying the tall pyramidal shikhara and four corner spires, a gilt finial
function mahabodhi(W, x, z) {
  const { H } = W, PW = 8.4, PH = 1.8, TW = 4.6, TH = 2.6, RH = 12.5;
  const sq = (s) => [[-s / 2, 0], [s / 2, 0], [s / 2, -s], [-s / 2, -s]];
  const plinth = prismFold(sq(PW), { h: PH, roof: 'flat', center: true, paper: H.paper, seed: 5301, print: H.cardOpts(x, z),
    paints: { wall: paintShikhara({ niches: true }), roof: (P) => { P.gradient(P2.shade(C.stone, 0.12), P2.shade(C.stone, -0.06), 0.5); P.marks('brick', { color: C.stoneDeep, alpha: 0.35, size: 0.12 }); } } });
  const top = plinth.userData.top;
  const tower = prismFold(sq(TW), { h: TH, roof: 'pyramid', roofH: RH, center: true, paper: H.paper, seed: 5311, print: H.cardOpts(x, z),
    paints: { wall: paintShikhara({ niches: true }), roof: paintShikhara({ niches: true, rib: true }) } });
  top.add(tower);
  const corners = [];
  for (const [cx, cz] of [[-3.2, 3.2], [3.2, 3.2], [-3.2, -3.2], [3.2, -3.2]]) {
    const c = prismFold(sq(1.4), { h: 1.4, roof: 'pyramid', roofH: 3.8, center: true, paper: H.paper, seed: 5321 + corners.length, print: H.cardOpts(x, z), paints: { wall: paintShikhara({ niches: false }), roof: paintShikhara({ niches: false, rib: true }) } });
    c.position.set(cx, 0, cz); top.add(c); corners.push(c);
  }
  // the finial: an amalaka disc, a pot and a gilt chhatra spire on the apex
  const fin = W.card(P2.fromDrawing((g) => { D.ell(g, 0, 0.22, 0.65, 0.22); D.ell(g, 0, 0.6, 0.34, 0.34); D.rect(g, -0.07, 0.6, 0.14, 1.6); D.ell(g, 0, 1.3, 0.38, 0.09); D.ell(g, 0, 1.7, 0.28, 0.07); }, { w: 1.5, h: 2.3, name: 'chhatra' }),
    (P) => { P.gradient('#ecc85a', '#b88a2a', 0.5); P.marks('dot', { color: '#fff2c0', alpha: 0.5, size: 0.04, density: 0.5 }); }, 5331);
  fin.position.set(0, TH + RH - 0.4, 0); tower.add(fin);
  const g = new H.THREE.Group(); g.add(plinth);
  const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  g.userData.follow = (p) => { plinth.userData.follow(p); tower.userData.follow(sm(0.1, 1, p)); for (const c of corners) c.userData.follow(sm(0.2, 1, p)); };
  return W.node(g, x, z, { height: PH + TH + RH + 2, yaw: W.yawFor(x, z) + 0.2, solid: 4.6 });
}
const bodhiTree = () => P2.drawnPiece((g, ink) => {
  const rr = P2.rng(5501), h0 = 8.8;
  g.fillStyle = ink(C.trunk); P2.fillLimb(g, 0, 0, 0.2, h0 * 0.3, 0, h0 * 0.48, 1.1, 0.6); for (const [ex, ey] of [[-2.6, 6.8], [2.6, 7.0], [-0.7, 8.2], [1.2, 8.0]]) P2.fillLimb(g, 0, h0 * 0.45, ex * 0.4, (h0 * 0.45 + ey) / 2, ex, ey, 0.42, 0.15);
  g.fillStyle = ink(C.bodhi); D.ell(g, 0, 7.5, 4.1, 2.4); D.ell(g, -2.7, 6.7, 1.8, 1.4); D.ell(g, 2.7, 6.9, 1.8, 1.4);
  for (let k = 0; k < 28; k++) { const a = rr() * 6.28, rad = Math.sqrt(rr()) * 0.88, lx = Math.cos(a) * 3.8 * rad, ly = 7.4 + Math.sin(a) * 2.2 * rad; g.fillStyle = ink(k % 3 ? C.bodhiLight : P2.shade(C.bodhi, -0.2), 'print'); g.beginPath(); g.moveTo(lx, ly - 0.45); g.bezierCurveTo(lx - 0.5, ly - 0.1, lx - 0.45, ly + 0.35, lx, ly + 0.15); g.bezierCurveTo(lx + 0.45, ly + 0.35, lx + 0.5, ly - 0.1, lx, ly - 0.45); g.fill(); }   // heart-shaped peepal leaves
  const cols = [C.indigo, '#f3efe4', C.verm, C.mgreen, C.turmeric];
  for (let k = 0; k < 9; k++) { g.fillStyle = ink(cols[k % 5]); D.rect(g, -3.1 + k * 0.75, 5.7 - Math.sin(k / 8 * Math.PI) * 0.35, 0.38, 0.5, 0.02); }   // prayer flags strung through it
  g.fillStyle = ink(C.stone); D.rect(g, -1.8, 0, 3.6, 0.7, 0.06);                                              // the stone railing round its foot
  g.fillStyle = ink(C.stoneDeep, 'print'); for (let k = 0; k < 8; k++) D.rect(g, -1.65 + k * 0.45, 0.06, 0.12, 0.55);
}, { w: 11.0, h: 10.4, name: 'bodhi tree' });
// a brick kiln chimney on the plain: a tall tapered red stack
const chimney = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.brick); D.poly(g, [[-0.8, 0], [0.8, 0], [0.42, 9.5], [-0.42, 9.5]]);
  g.fillStyle = ink(C.brickDeep); for (let k = 0; k < 4; k++) D.rect(g, -0.8 + k * 0.1, 1.5 + k * 2.2, 1.6 - k * 0.2, 0.3);
  g.fillStyle = ink(C.brickLight); D.rect(g, -0.55, 9.2, 1.1, 0.4);
  g.fillStyle = ink(C.cream, 'print'); D.rect(g, -0.5, 6.5, 1.0, 0.08);
}, { w: 1.9, h: 9.8, name: 'kiln chimney' });

// ---- the paddy grid (shared by the print and the build) -------------------------------------------------------------
function fields(W, span) {
  if (FIELDS) return FIELDS;
  const r = P2.rng(5101), out = [];
  for (let z = span.zNear + 5; z > span.zFar - 6;) {
    const d = 3.4 + r() * 1.6, z1 = z, z0 = z - d;
    for (let x = -60 + r() * 3; x < 60;) {
      const w = 4 + r() * 3.5, kind = pickW(r, [['young', 4], ['mid', 3], ['flood', 2], ['ripe', 0.8], ['deep', 1.5]]);
      out.push({ x0: x, x1: x + w, z0, z1, kind });
      x += w;
    }
    z = z0;
  }
  return (FIELDS = out);
}

export default {
  id: 'bihar', name: 'Bihar', short: 'Bihar',
  line: 'Across flat green paddy and palm-lined bunds, past Golghar and Nalanda’s red brick, to the Bodhi tree at Bodh Gaya.',
  town: 'Bodh Gaya',
  stamp: { color: '#b5502e', svg: '<svg viewBox="0 0 20 24"><path d="M3 22h14v-3H3z" fill="#f5e9c8"/><path d="M6.5 19 9.3 3h1.4l2.8 16z" fill="#f5e9c8"/><path d="M10 3V1" stroke="#f5e9c8" stroke-width="1.2"/><path d="M4 19v-4l1-2 1 2v4M14 19v-4l1-2 1 2v4" fill="#f5e9c8"/></svg>' },
  ground: C.ground, wash: C.wash,
  light: { key: '#fff1d6', ki: 3.3, fill: '#efe7d2', fi: 0.8, sky: '#fff6e0', skyG: '#b8a26a', si: 0.42, leak: '#8a5a2a',
    post: { haze: '#efe4c4', hazeStart: 40, hazeEnd: 100, hazeAmount: 0.16, shadowTint: '#3a2008', aoTint: '#5a3414', greenDesat: 0.06, saturation: 1.06, exposure: 0.85 } },
  alt: 8.4,
  thread: [{ z: MAHA.z + 2, w: 9 }],

  paintGround(t, W, span) {
    const { g, ppu, X, Z, rnd, torn, band, ribbon, water } = t;
    const z0 = span.zFar - 4, z1 = span.zNear + 4;
    const gx = W.routeX(GOL.z) + GOL.dx, nx = W.routeX(NAL.z) + NAL.dx, mx = W.routeX(MAHA.z) + MAHA.dx;
    const special = (x, z) => Math.hypot(x - gx, z - GOL.z) < 8 || Math.hypot(x - nx, z - NAL.z) < 10 || Math.hypot(x - mx, z - MAHA.z) < 9.5 || VIL.some((v) => Math.hypot(x - (W.routeX(v.z) + v.dx), z - v.z) < 6.5);
    // the paddy grid: each field a torn sheet inside the pale bunds, printed with rows of seedlings
    const col = { young: C.paddy[2], mid: C.paddy[0], deep: C.paddy[1], flood: C.flood, ripe: C.ripe };
    for (const f of fields(W, span)) {
      const cx = (f.x0 + f.x1) / 2, cz = (f.z0 + f.z1) / 2;
      if (special(cx, cz)) continue;
      const i = 0.28, bend = (x, z) => [x + 0.35 * Math.sin(z * 0.9 + x * 0.3), z + 0.4 * Math.sin(x * 0.21 + z * 1.7)];
      const pts = []; for (const [ax, az, bx, bz] of [[f.x0 + i, f.z0 + i, f.x1 - i, f.z0 + i], [f.x1 - i, f.z0 + i, f.x1 - i, f.z1 - i], [f.x1 - i, f.z1 - i, f.x0 + i, f.z1 - i], [f.x0 + i, f.z1 - i, f.x0 + i, f.z0 + i]]) for (let q = 0; q < 4; q++) { const u = q / 4; pts.push(bend(ax + (bx - ax) * u, az + (bz - az) * u)); }
      torn(pts, col[f.kind], 'rgba(250,242,214,0.9)');
      const rowC = f.kind === 'flood' ? P2.rgba(C.seed, 0.7) : f.kind === 'ripe' ? P2.rgba('#b8a24a', 0.7) : P2.rgba(P2.shade(col[f.kind], -0.22), 0.6);
      g.strokeStyle = rowC; g.lineWidth = 0.08 * ppu;
      const across = (Math.round(cx * 7 + cz * 3) & 1) === 0;
      if (across) for (let z = f.z0 + 0.6; z < f.z1 - 0.4; z += 0.5) for (let x = f.x0 + 0.6; x < f.x1 - 0.5; x += 0.42) { g.beginPath(); g.moveTo(X(x), Z(z)); g.lineTo(X(x + 0.06), Z(z - 0.26)); g.stroke(); }
      else for (let x = f.x0 + 0.6; x < f.x1 - 0.4; x += 0.5) for (let z = f.z0 + 0.6; z < f.z1 - 0.5; z += 0.42) { g.beginPath(); g.moveTo(X(x), Z(z)); g.lineTo(X(x + 0.06), Z(z - 0.26)); g.stroke(); }
      if (f.kind === 'flood') for (let q = 0; q < 3; q++) { const x = f.x0 + 0.8 + rnd() * (f.x1 - f.x0 - 1.6), z = f.z0 + 0.8 + rnd() * (f.z1 - f.z0 - 1.6); g.strokeStyle = 'rgba(244,250,246,0.8)'; g.lineWidth = 0.09 * ppu; g.beginPath(); g.moveTo(X(x - 0.4), Z(z)); g.lineTo(X(x + 0.4), Z(z)); g.stroke(); }
    }
    // Golghar's paved round yard, Nalanda's lawn with brick foundations, Mahabodhi's stone precinct + lotus pond
    { const pts = Array.from({ length: 32 }, (_, i) => { const a = i / 32 * Math.PI * 2; return [gx + Math.cos(a) * 7, GOL.z + Math.sin(a) * 6.5]; }); torn(pts, '#e6d8b0');
      g.strokeStyle = P2.rgba(C.golgharDeep, 0.5); g.lineWidth = 0.1 * ppu; for (const rr of [5.6, 6.2]) { g.beginPath(); g.ellipse(X(gx), Z(GOL.z), rr * ppu, rr * 0.93 * ppu, 0, 0, 7); g.stroke(); } }
    { const pts = Array.from({ length: 28 }, (_, i) => { const a = i / 28 * Math.PI * 2; return [nx + Math.cos(a) * 9.5 * (1 + 0.04 * Math.sin(a * 5)), NAL.z + Math.sin(a) * 8.5]; }); torn(pts, '#9fc062');
      g.fillStyle = P2.rgba(C.brick, 0.8); for (let u = -8; u < 8; u += 2.2) for (let v = -7; v < 7; v += 2.2) { if (Math.hypot(u, v) < 5.5 || Math.hypot(u / 9, v / 8) > 0.95) continue; g.fillRect(X(nx + u), Z(NAL.z + v), 1.6 * ppu, 0.3 * ppu); g.fillRect(X(nx + u), Z(NAL.z + v), 0.3 * ppu, 1.6 * ppu); } }
    { torn([[mx - 8.5, MAHA.z - 7], [mx + 8.5, MAHA.z - 7], [mx + 8.5, MAHA.z + 7.5], [mx - 8.5, MAHA.z + 7.5]], '#e8dcc0');
      for (let u = -8; u < 8.5; u += 1.3) for (let v = -6.5; v < 7.5; v += 1.3) { g.strokeStyle = P2.rgba(C.stoneDeep, 0.3); g.lineWidth = 0.05 * ppu; g.strokeRect(X(mx + u), Z(MAHA.z + v), 1.3 * ppu, 1.3 * ppu); }
      const pond = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return [mx - 5 + Math.cos(a) * 2.6, MAHA.z + 5 + Math.sin(a) * 1.6]; });
      water(pond, { colors: ['#8fb0a8', '#6f948c'], rim: '#cdb98e', edge: 'cut' });
      for (let q = 0; q < 5; q++) { g.fillStyle = '#5f8a4a'; g.beginPath(); g.arc(X(mx - 6.5 + q * 0.8), Z(MAHA.z + 5 + Math.sin(q * 2) * 0.6), 0.3 * ppu, 0, 7); g.fill(); g.fillStyle = '#e88a9a'; if (q % 2) { g.beginPath(); g.arc(X(mx - 6.4 + q * 0.8), Z(MAHA.z + 4.8 + Math.sin(q * 2) * 0.6), 0.13 * ppu, 0, 7); g.fill(); } } }
    // the villages' beaten-earth yards
    for (const v of VIL) { const vx = W.routeX(v.z) + v.dx, pts = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return [vx + Math.cos(a) * 6.5 * (1 + 0.08 * Math.sin(a * 3)), v.z + Math.sin(a) * 5.5]; }); torn(pts, '#d9b98a'); }
    // the raised cart road: pale earth, two ruts, grassy verges; Madhubani fish and lotus printed along its edge
    torn(band(W.laneX, (z) => 1.8 + Math.sin(z * 0.4) * 0.12, z0, z1), C.road, 'rgba(250,242,214,0.9)');
    for (const sd of [-1, 1]) ribbon((z) => W.laneX(z) + sd * 0.6, 0.24, P2.rgba(C.rut, 0.7), z0, z1, 0.1);
    for (let z = z1 - 3; z > z0 + 2; z -= 6.5) for (const sd of [-1, 1]) {
      const x = W.laneX(z) + sd * 2.6; if (special(x, z)) continue;
      g.save(); g.translate(X(x), Z(z)); g.globalAlpha = 0.9; const s = 0.42 * ppu;
      if ((Math.round(z) + (sd > 0 ? 1 : 0)) % 2) mFish(g, 0, 0, s, sd > 0 ? C.indigo : C.verm, C.turmeric); else mLotus(g, 0, 0, s * 1.2);
      g.restore();
    }
  },

  *build(W, span) {
    const { H, routeX, laneX } = W;
    const S = {};
    for (const [k, n, cross] of [['palmyra', 5, true], ['mango', 4, true], ['cow', 6, false], ['cart', 1, false], ['haystack', 4, false], ['planter', 5, false], ['riceRow', 4, false], ['handpump', 1, false], ['monk', 3, false], ['stupa', 3, false], ['flags', 1, false], ['bush', 3, false]]) {
      S[k] = W.stamp(K[k], n, { cross, salt: 5100 + k.length * 17 + n }); yield;
    }
    const zIn = (z) => z < span.zNear - 3 && z > span.zFar + 3;
    const ok = (x, z, m = 0) => W.free(x, z, m) && zIn(z);
    this._critters = []; this._fires = [];

    // the landmark: Mahabodhi on its precinct, the Bodhi tree outside it, monks, flags, votive stupas
    {
      const z = MAHA.z, x = routeX(z) + MAHA.dx;
      const h = mahabodhi(W, x, z);
      W.landmark({ x, z, hinge: h, burst: [C.saffron, C.maroon, C.turmeric, '#f3efe4'] });
      W.mark(x, z, 6.6); yield;
      const bx = x - 6.8, bz = z + 1.5;
      W.put(bodhiTree(), bx, bz, { cross: true, sway: 0.35 }); W.mark(bx, bz, 4.4);
      for (const [dx, dz, k] of [[2.5, 5.6, 'flags'], [-2.8, 5.8, 'monk'], [4.8, 4.8, 'monk'], [5.6, -1.5, 'stupa'], [5.4, 1.8, 'stupa'], [-0.5, 6.4, 'monk']]) {
        const px = x + dx, pz = z + dz; if (!W.free(px, pz, -1)) continue; W.place(S[k], px, pz, { r: P2.rng(cellSeed(px, pz, 3)) }); W.mark(px, pz, 1.2);
      }
      yield;
    }
    // Golghar on its round yard
    {
      const z = GOL.z, x = routeX(z) + GOL.dx;
      golghar(W, x, z); W.mark(x, z, 6.4);
      for (const [dx, dz, k] of [[5.5, 4.0, 'bush'], [-5.2, 4.2, 'bush'], [6.2, -2, 'mango'], [-6.5, -1.5, 'mango']]) { const px = x + dx, pz = z + dz; if (W.free(px, pz, -0.8)) { W.place(S[k], px, pz, {}); W.mark(px, pz, 1.6); } }
      yield;
    }
    // Nalanda: the stepped stupa, cell walls round it, votive stupas, monks on the lawn
    {
      const z = NAL.z, x = routeX(z) + NAL.dx;
      nalanda(W, x, z); W.mark(x, z, 6.2); yield;
      for (const [dx, dz, len, yk] of [[-7.6, -2.0, 5.5, 0.3], [7.4, -1.0, 5.5, -0.3], [0.5, -7.6, 8, 0]]) {
        const px = x + dx, pz = z + dz; W.put(cellWall(len), px, pz, { yaw: W.yawFor(px, pz) + yk }); W.mark(px, pz, 2);
      }
      for (const [dx, dz, k] of [[-6.2, 3.8, 'stupa'], [-4.6, 5.6, 'stupa'], [5.4, 4.6, 'stupa'], [3.6, 6.4, 'monk'], [-2.4, 7.0, 'monk']]) { const px = x + dx, pz = z + dz; if (W.free(px, pz, -1)) { W.place(S[k], px, pz, { r: P2.rng(cellSeed(px, pz, 5)) }); W.mark(px, pz, 1); } }
      yield;
    }
    // the villages: mud huts round a yard, cattle, a bullock cart, haystacks, a hand pump, a chulha's smoke
    for (const [vi, v] of VIL.entries()) {
      const vx = routeX(v.z) + v.dx;
      if (!zIn(v.z)) continue;
      const spots = [[-2.8, -2.2], [2.6, -2.6], [0.2, 1.2]];
      for (const [i, [dx, dz]] of spots.entries()) { const x = vx + dx * 1.2, z = v.z + dz; if (W.free(x, z, -0.6)) { hut(W, x, z, vi * 3 + i); W.mark(x, z, 3.4); } }
      if (vi === 0) { const x = laneX(v.z + 3.5) + v.s * 3.6, z = v.z + 3.5; W.place(S.cart, x, z, { yaw: W.yawFor(x, z) + 0.2 }); W.mark(x, z, 2); }
      for (const [dx, dz, k] of [[-5.5, 2.5, 'haystack'], [5.6, 1.5, 'haystack'], [4.2, 4.2, 'cow'], [-3.4, 4.6, 'cow'], [6.0, -3.5, 'mango'], [-6.2, -3.8, 'haystack'], [1.8, 4.8, 'handpump']]) {
        const x = vx + dx, z = v.z + dz; if (!ok(x, z, -0.8)) continue;
        const hh = W.place(S[k], x, z, { r: P2.rng(cellSeed(x, z, 9)), scale: k === 'cow' ? 1.25 : 1 }); W.mark(x, z, 1.3);
        if (k === 'cow') this._critters.push([hh, 'graze']);
      }
      this._fires.push([vx - 1.5, 0.5, v.z - 0.5]);
      yield;
    }
    // a second bullock cart on the road and a brick kiln chimney out on the plain
    { const z = -104, x = laneX(z) - 3.4; if (ok(x, z, -1)) { W.place(S.cart, x, z, { yaw: W.yawFor(x, z) - 0.3 }); W.mark(x, z, 2); } }
    { const z = -82, x = routeX(z) + 22; W.put(chimney(), x, z, {}); W.mark(x, z, 2); this._fires.push([x, 9.6, z]); }
    // two mango orchards: rows of dark round crowns
    for (const [oz, odx] of [[-81, -21], [-119, -19]]) {
      for (let q = 0; q < 6; q++) { const x = routeX(oz) + odx + (q % 3) * 4.2 + (Math.floor(q / 3) % 2) * 2, z = oz + Math.floor(q / 3) * 4; if (ok(x, z, 0.5)) { W.place(S.mango, x, z, { sway: 0.3, scale: 0.95 + (q % 2) * 0.1 }); W.mark(x, z, 2); } }
      yield;
    }
    // palms in lines along chosen bunds: the plain's skyline
    const F = fields(W, span), rows = [...new Set(F.map((f) => f.z1))];
    {
      const r = P2.rng(5150);
      let lastZ = 1e9;
      for (const zb of rows) {
        if (r() < 0.3 || !zIn(zb) || lastZ - zb < 7) continue;
        lastZ = zb;
        const side = r() < 0.5 ? -1 : 1, x0 = routeX(zb) + side * (4 + r() * 6), len = 7 + r() * 10;
        for (let u = 0; u < len; u += 2.6 + r() * 1.4) {
          const x = x0 + side * u, z = zb + (r() - 0.5) * 0.3;
          if (!ok(x, z, 0.4) || near(W, x, z, GOL, 11) || near(W, x, z, NAL, 13) || near(W, x, z, MAHA, 12)) continue;
          W.place(S.palmyra, x, z, { sway: 0.35, scale: 0.9 + r() * 0.2, r }); W.mark(x, z, 1.2);
        }
        yield;
      }
    }
    // lone palms on the bunds and grazing cattle on the road verges
    {
      const r = P2.rng(5177);
      for (let q = 0; q < 40; q++) {
        const f = F[Math.floor(r() * F.length)], x = f.x0 + r() * (f.x1 - f.x0), z = f.z1;
        if (!zIn(z) || Math.abs(x - routeX(z)) > 28 || !ok(x, z, 0.6) || near(W, x, z, GOL, 10) || near(W, x, z, NAL, 12) || near(W, x, z, MAHA, 11)) continue;
        W.place(S.palmyra, x, z, { sway: 0.35, scale: 0.85 + r() * 0.25, r }); W.mark(x, z, 1.4);
      }
      for (let z = span.zNear - 6; z > span.zFar + 4; z -= 7 + r() * 5) {
        const sd = r() < 0.5 ? -1 : 1, x = laneX(z) + sd * (3.0 + r() * 0.8);
        if (!ok(x, z, -0.6)) continue;
        this._critters.push([W.place(S.cow, x, z, { r, scale: 1.2 }), 'graze']); W.mark(x, z, 1.3);
      }
      yield;
    }
    // the fields: rice rows and planters in flooded and young paddies, cattle grazing on fallow, a haystack, a mango
    {
      const placed = [];
      for (const f of F) {
        const cx = (f.x0 + f.x1) / 2, cz = (f.z0 + f.z1) / 2, r = P2.rng(cellSeed(cx, cz, 5123));
        if (!zIn(cz) || Math.abs(cx - routeX(cz)) > 33 || placed.some(([px, pz]) => Math.hypot(px - cx, pz - cz) < 2.4)) continue;
        const u = r();
        if ((f.kind === 'flood' || f.kind === 'young') && u < 0.6) {
          let n = 0;
          for (let q = 0; q < 4; q++) { const x = f.x0 + 1.4 + r() * (f.x1 - f.x0 - 2.8), z = f.z0 + 0.8 + (q % 3) * (f.z1 - f.z0 - 1.6) / 2; if (ok(x, z, -0.4)) { W.place(S.riceRow, x, z, { r, scale: 0.9 }); n++; } }
          if (n && f.kind === 'flood' && r() < 0.7) { const x = cx + (r() - 0.5) * 1.5, z = cz + 0.3; if (ok(x, z, -0.2)) W.place(S.planter, x, z, { r, scale: 1.2 }); }
          if (n) placed.push([cx, cz]);
        } else if (u < 0.85 && ok(cx, cz, 0.3)) {
          const kinds = pickW(r, [[['cow', 'cow', 'haystack'], 2], [['haystack', 'bush'], 1.2], [['mango', 'bush'], 1.4], [['planter', 'riceRow'], 1], [['cow', 'bush'], 1]]);
          for (const [k, hh] of W.group(cx, cz, kinds, S, 1.0, { sway: ['bush'] })) if (k === 'cow') this._critters.push([hh, 'graze']);
          placed.push([cx, cz]);
        }
        if (placed.length % 6 === 0) yield;
      }
    }
  },

  life(L, W) {
    const kinds = [
      L.flock({ size: 5, height: 4.8, colors: ['#3a2e28', '#4a3a30'], every: 18 }),                   // black kites wheeling
      L.flock({ size: 6, height: 2.4, colors: ['#5fa83a', '#7cbf48'], every: 26, cross: 9 }),         // green parakeets
      L.motes({ count: 45, colors: ['#fff4cc', '#f1e2a8'], size: [0.04, 0.07], speed: [0.3, 0.6], height: [0.3, 3.0] }),
      L.puffs({ at: this._fires || [], perEmitter: 3, life: 4.5, rise: 0.45, size: [0.14, 0.3], colors: ['#e8dcc6', '#d8ccb4'] }),
    ];
    for (const [h, b] of this._critters || []) L.critter(h.group, { behaviour: b, roam: 0.7 });
    return kinds;
  },

  // Bhupali (C D E G A) over a Sa-Pa drone, 60 bpm: open, unhurried, devotional by the end
  score: { bpm: 60, gain: 0.48, wet: 0.42, reverbDuration: 3.2, seed: 59, bars: [
    { bass: drone([36, 43, 48, 52]), melody: mel([[0, 72], [1, 74, 0.85], [2, 76, 0.8]]) },
    { bass: drone([36, 43, 48, 55]), melody: mel([[0, 79], [2, 76, 0.9], [3, 74, 0.7]]) },
    { bass: drone([33, 40, 45, 52]), melody: mel([[0, 72], [1.5, 69, 0.85], [2.5, 67, 0.8]]) },
    { bass: drone([31, 38, 43, 50]), melody: mel([[0, 69], [2, 72, 0.9]]) },
    { bass: drone([36, 43, 48, 52]), melody: mel([[0, 76], [1, 79, 0.85], [2, 81, 0.8]]) },
    { bass: drone([33, 40, 45, 52]), melody: mel([[0, 79], [1.5, 76, 0.85], [3, 74, 0.7]]) },
    { bass: drone([31, 38, 43, 50]), melody: mel([[0, 74], [1.5, 72, 0.85], [2.5, 69, 0.8]]) },
    { bass: drone([36, 43, 48, 55]), melody: mel([[0, 67], [2, 72, 0.9]]) },
  ] },
  air: { type: 'lowpass', freq: 460, q: 0.55, level: 0.012 },
  ambience: [{ src: 'audio/bihar-village.mp3', gain: 0.55 }],   // CC0: North Indian village wetland birds, morning
  accent: { kind: 'bell', notes: [60, 67], every: [10, 18], vel: 0.05, dur: 3.5 },   // a temple bell, far off
  chime: [60, 64, 67, 72],
};
