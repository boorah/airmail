// airmail / states/bihar.js: chapter II, Bihar. Golden paddy and yellow mustard fields printed on dusty ground, an
// earthen village road as the leading line edged with Madhubani fish and lotus marks, mud huts with clay-tile roofs
// and Madhubani-painted walls, litchi orchards, palmyra (toddy) palms, water buffalo, a bullock cart, a village pond
// with lotuses, the brick ruins of Nalanda, monks with parasols under prayer flags, and the landmark: the Mahabodhi
// temple at Bodh Gaya beside the great Bodhi tree.
//
// PALETTE  ground #e3d6a2 (dusty straw), lead family: earth ochre #c98a4a / brick #a9523a / clay tile #b8603c;
//          paddy #b9be6a and mustard #e9cf52 fields; litchi green #4e6e3a with litchi red #c43a3a; Madhubani inks:
//          vermilion #c8402e, turmeric #e3a92a, indigo #2f4f7a, leaf green #4f8a4a on cream #f3e6c4; temple
//          sandstone #d6b98a; monks' maroon #7a2a2a + saffron #e0912a; ink #3a2410; leak #a3602a, haze #e2c992.
// LIGHT    a warm dusty afternoon: key #ffd9a6 3.2, fill #f0d8b6 0.8, warm amber shadows.
// LAYOUT   the road under the route (z -58..-130); the village and its pond ~z -64..-80; Nalanda's ruins right of the
//          route ~z -76; litchi orchards and fields either side; Mahabodhi + the Bodhi tree left ~z -98.
// LIFE     black kites circling (a dark flock), dust motes, yellow butterflies over the mustard, smoke from a chulha,
//          buffalo grazing.
// TYPES    litchi, palmyra, the Bodhi tree, sugarcane: crosses; huts: box folds; Nalanda: brick prisms; Mahabodhi:
//          a plinth prism carrying a pyramid-roofed tower and four corner towers; props and animals: cards.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { boxFold, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { D, crownOutline, mound, flower, speckle, pickW, cellSeed } from '../kit.js';
import { drone, mel } from '../audio.js';

const C = {
  ground: '#e3d6a2', wash: ['#dccf98', '#e9ddb4', '#d6c88e', '#e4d0a0'], road: '#d8b27e', rut: '#b88f5c',
  paddy: '#b9be6a', paddyDeep: '#8f9a4a', mustard: '#e9cf52', mustardStem: '#8a9a48', straw: '#e0c888',
  earth: '#c98a4a', earthLight: '#ddb07a', brick: '#a9523a', brickLight: '#c3714f', tile: '#b8603c', tileDeep: '#8e4428',
  litchi: '#4e6e3a', litchiLight: '#7a9a4e', fruit: '#c43a3a', palmyra: '#56683a', palmyraLight: '#8fa052', trunk: '#4f3a28',
  bodhi: '#5f7f3a', bodhiLight: '#9cb45a', buffalo: '#4a4a4e', buffaloDeep: '#333338', ox: '#ece4d2',
  verm: '#c8402e', turmeric: '#e3a92a', indigo: '#2f4f7a', green: '#4f8a4a', cream: '#f3e6c4',
  stone: '#d6b98a', stoneDeep: '#a98a5e', maroon: '#7a2a2a', saffron: '#e0912a', wood: '#8a5a34', woodDark: '#5a3a22',
  iron: '#3f6a5a', pond: ['#8fb0a0', '#6f9486'], ink: '#3a2410',
};
const MAHABODHI = { z: -98, dx: -11.5 };
const NALANDA = { z: -77, dx: 13 };
const VILLAGE = { z: -70 };
const POND = { z: -84, dx: 9, rx: 4.2, rz: 2.8 };

// ---- Madhubani: the folk-painting ornament every Bihar print carries (fish, a peacock, lotus, double borders) --------
function mFish(g, x, y, s, body, fin) {
  g.fillStyle = body; g.beginPath(); g.ellipse(x, y, s, s * 0.42, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(x - s * 0.9, y); g.lineTo(x - s * 1.5, y + s * 0.45); g.lineTo(x - s * 1.5, y - s * 0.45); g.closePath(); g.fill();
  g.fillStyle = fin; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(x - s * 0.35 + k * s * 0.35, y, s * 0.16, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = C.cream; g.beginPath(); g.arc(x + s * 0.6, y - s * 0.08, s * 0.12, 0, 7); g.fill();
}
function mPeacock(g, x, y, s) {
  g.fillStyle = C.green; for (let k = 0; k < 5; k++) { const a = Math.PI * (0.55 + k * 0.1); g.beginPath(); g.arc(x - s * 0.3 + Math.cos(a) * s * 1.1, y + Math.sin(a) * s * 0.9, s * 0.26, 0, 7); g.fill(); }
  g.fillStyle = C.turmeric; for (let k = 0; k < 5; k++) { const a = Math.PI * (0.55 + k * 0.1); g.beginPath(); g.arc(x - s * 0.3 + Math.cos(a) * s * 1.1, y + Math.sin(a) * s * 0.9, s * 0.1, 0, 7); g.fill(); }
  g.fillStyle = C.indigo; g.beginPath(); g.ellipse(x, y, s * 0.5, s * 0.3, -0.3, 0, 7); g.fill();
  g.beginPath(); g.moveTo(x + s * 0.3, y + s * 0.1); g.quadraticCurveTo(x + s * 0.55, y + s * 0.7, x + s * 0.4, y + s * 0.85); g.lineTo(x + s * 0.3, y + s * 0.8); g.quadraticCurveTo(x + s * 0.4, y + s * 0.6, x + s * 0.2, y + s * 0.15); g.fill();
  g.fillStyle = C.verm; g.beginPath(); g.moveTo(x + s * 0.36, y + s * 0.85); g.lineTo(x + s * 0.5, y + s * 1.02); g.lineTo(x + s * 0.32, y + s * 0.95); g.fill();
}
function mLotus(g, x, y, s) {
  g.fillStyle = C.verm; for (let k = 0; k < 5; k++) { const a = Math.PI * (0.15 + k * 0.175); P2.fillLeaf(g, x, y, s, a, 0.42); }
  g.fillStyle = C.turmeric; g.beginPath(); g.arc(x, y, s * 0.22, 0, 7); g.fill();
}
/** a double border: two lines with a zigzag and dots between (the frame of every Madhubani panel) */
function mBorder(g, x0, x1, y, h) {
  g.fillStyle = C.ink; g.fillRect(x0, y, x1 - x0, h * 0.12); g.fillRect(x0, y + h * 0.88, x1 - x0, h * 0.12);
  g.fillStyle = C.verm; g.beginPath(); for (let x = x0; x < x1; x += h * 0.8) { g.moveTo(x, y + h * 0.2); g.lineTo(x + h * 0.4, y + h * 0.8); g.lineTo(x + h * 0.8, y + h * 0.2); } g.lineTo(x1, y + h * 0.2); g.closePath(); g.fill();
}

// ---- prints -------------------------------------------------------------------------------------------------------
const paintMudWall = (wall, { door = false, motif = 0 } = {}) => (P) => {
  const { box, r } = P, W = box.w, Hh = box.h;
  P.gradient(P2.shade(wall, 0.08), P2.shade(wall, -0.12), 0.5); P.felt(0.7);
  P.marks('dab', { color: P2.shade(wall, -0.2), alpha: 0.3, size: 0.07, density: 0.3 });
  P.layer((g) => { g.fillStyle = P2.shade(wall, -0.22); D.rect(g, box.x0 - 0.1, -0.05, W + 0.2, 0.42, 0.05); }, wall, { lip: 0.7 });   // the plinth
  // a cream-limed panel with its Madhubani painting, framed by the double border: the signature
  const px0 = box.x0 + W * (door ? 0.45 : 0.12), px1 = box.x1 - W * 0.1, py0 = Hh * 0.28, py1 = Hh * 0.86;
  P.layer((g) => { g.fillStyle = C.cream; D.rect(g, px0, py0, px1 - px0, py1 - py0, 0.05); }, C.cream, { lip: 0.7 });
  P.layer((g) => {
    mBorder(g, px0 + 0.08, px1 - 0.08, py0 + 0.06, 0.22); mBorder(g, px0 + 0.08, px1 - 0.08, py1 - 0.28, 0.22);
    const cx = (px0 + px1) / 2, cy = (py0 + py1) / 2, s = Math.min(px1 - px0, py1 - py0) * 0.2;
    if (motif === 0) { mFish(g, cx - s * 0.6, cy + s * 0.5, s, C.indigo, C.verm); mFish(g, cx + s * 0.6, cy - s * 0.5, s, C.verm, C.turmeric); }
    else if (motif === 1) mPeacock(g, cx, cy - s * 0.3, s * 1.1);
    else { mLotus(g, cx - s, cy - s * 0.4, s); mLotus(g, cx + s, cy - s * 0.4, s); g.fillStyle = C.green; P2.fillLeaf(g, cx, cy - s * 0.6, s * 1.4, Math.PI / 2, 0.3); }
  }, C.verm, { lip: 0.5, shadow: 0.5 });
  if (door) {
    const dx = box.x0 + W * 0.22;
    P.layer((g) => { g.fillStyle = C.woodDark; D.rect(g, dx - 0.42, 0.05, 0.84, Hh * 0.72, 0.08); }, C.woodDark, { lip: 0.8 });
    P.draw((g) => { g.fillStyle = C.turmeric; for (let k = 0; k < 4; k++) D.ell(g, dx - 0.5 + k * 0.33, Hh * 0.8, 0.08, 0.08); });   // a toran of marigolds
  }
  P.innerShade(P2.shade(wall, -0.5), { alpha: 0.22, blurPx: 10 });
  void r;
};
const paintTiles = (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.tile, 0.1), P2.shade(C.tile, -0.12), 0.5);
  // khapra: rows of half-round clay tiles, each row a glued band with its round ends
  for (let k = 0; k < 5; k++) {
    const y = box.y0 + box.h * (k / 5);
    P.layer((g) => { g.fillStyle = k % 2 ? P2.shade(C.tile, 0.08) : P2.shade(C.tile, -0.05); for (let x = box.x0 - 0.2; x < box.x1 + 0.2; x += 0.36) D.rect(g, x, y, 0.3, box.h * 0.24, 0.14); }, C.tile, { lip: 0.7 });
  }
  P.innerShade(C.tileDeep, { alpha: 0.3, blurPx: 8 });
};
const paintBrick = (col) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.14), 0.5); P.felt(0.5);
  P.marks('brick', { color: P2.shade(col, -0.45), alpha: 0.55, size: 0.08, units: false });
  P.layer((g) => { g.fillStyle = C.brickLight; for (let x = box.x0 + 0.2; x < box.x1 - 0.4; x += 1.2) D.rect(g, x, box.h * 0.45, 0.7, 0.9, 0.08); }, C.brickLight, { lip: 0.6 });   // monastery cell niches
  P.layer((g) => { g.fillStyle = P2.shade(col, -0.3); for (let x = box.x0 + 0.3; x < box.x1 - 0.4; x += 1.2) D.rect(g, x, box.h * 0.5, 0.5, 0.75, 0.06); }, col, { lip: 0 });
  P.layer((g) => { g.fillStyle = '#8f9a5a'; for (let k = 0; k < 5; k++) P2.fillLeaf(g, box.x0 + box.w * (0.1 + k * 0.2), box.h - 0.05, 0.5, Math.PI / 2 + (k - 2) * 0.4, 0.4); }, '#8f9a5a', { lip: 0.5 });   // grass on the ruined top
  P.innerShade(P2.shade(col, -0.55), { alpha: 0.3, blurPx: 9 });
};
const paintSandstone = (niches = true) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.stone, 0.1), P2.shade(C.stone, -0.12), 0.5); P.felt(0.5);
  for (let y = 0.35; y < box.h - 0.2; y += 0.95) P.layer((g) => { g.fillStyle = P2.shade(C.stone, -0.12); D.rect(g, box.x0 - 0.1, y, box.w + 0.2, 0.18); }, C.stoneDeep, { lip: 0.6 });
  if (niches) {
    for (let y = 0.6; y < box.h - 0.6; y += 0.95) P.layer((g) => { g.fillStyle = C.stoneDeep; for (let x = box.x0 + 0.35; x < box.x1 - 0.3; x += 0.75) { g.beginPath(); g.moveTo(x - 0.2, y); g.lineTo(x - 0.2, y + 0.45); g.arc(x, y + 0.45, 0.2, Math.PI, 0); g.lineTo(x + 0.2, y); g.fill(); } }, C.stoneDeep, { lip: 0.6 });
    P.draw((g) => { g.fillStyle = P2.rgba(C.turmeric, 0.9); for (let y = 0.6; y < box.h - 0.6; y += 0.95) for (let x = box.x0 + 0.35; x < box.x1 - 0.3; x += 0.75) D.ell(g, x, y + 0.3, 0.09, 0.12); });   // a gilt Buddha in every niche
  }
  P.innerShade(P2.shade(C.stone, -0.55), { alpha: 0.25, blurPx: 10 });
};

// ---- the kinds -------------------------------------------------------------------------------------------------------
const K = {
  litchi: (r) => { const h = 5.6 + r() * 1.2, w = h * (0.95 + r() * 0.1); return [P2.roughen(crownOutline(r, { w, h, trunk: 0.24, tw: w * 0.12, lobes: 10, depth: 0.08 }), r), (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.litchi, 0.12), P2.shade(C.litchi, -0.14), 0.6); P.felt(0.9);
    P.layer((g) => { g.fillStyle = C.trunk; P2.fillLimb(g, 0, -0.2, 0, box.h * 0.25, 0, box.h * 0.38, box.w * 0.12, box.w * 0.06); }, C.trunk, { lip: 0.8 });
    const Lb = box.w * 0.12;
    P.layer((g) => { for (let k = 0; k < 22; k++) { const a = r() * 6.28, rr = Math.sqrt(r()) * 0.85; g.fillStyle = k % 3 ? C.litchiLight : P2.shade(C.litchi, -0.2); P2.fillLeaf(g, Math.cos(a) * box.w * 0.42 * rr, box.h * 0.64 + Math.sin(a) * box.h * 0.3 * rr, Lb, a, 0.34); } }, C.litchiLight, { lip: 0.7 });
    // litchi clusters: bunches of red fruit with a dotted skin, the accent
    P.layer((g) => { for (let k = 0; k < 7; k++) { const x = (r() - 0.5) * box.w * 0.7, y = box.h * (0.45 + r() * 0.38); g.fillStyle = C.fruit; for (let q = 0; q < 4; q++) { g.beginPath(); g.arc(x + (q % 2) * 0.22, y - Math.floor(q / 2) * 0.2, 0.14, 0, 7); g.fill(); } } }, C.fruit, { lip: 0.7 });
    P.marks('dot', { color: '#7a1a1a', alpha: 0.35, size: 0.012, density: 0.4 });
    P.innerShade(P2.shade(C.litchi, -0.55), { alpha: 0.32, blurPx: 9 });
  }]; },
  palmyra: (r) => { const h = 8.6 + r() * 1.4; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.trunk); P2.fillLimb(g, 0, 0, 0.05, h * 0.5, 0, h, 0.46, 0.34);
    g.fillStyle = ink(P2.shade(C.trunk, 0.2), 'print'); for (let k = 1; k < 10; k++) D.rect(g, -0.2, h * k / 10, 0.4, 0.06);
    // fan leaves: round fans of radial blades (palmyra), unlike any feather palm
    for (let k = 0; k < 7; k++) {
      const a = Math.PI * (0.05 + 0.9 * k / 6), cx = Math.cos(a) * 1.3, cy = h + Math.sin(a) * 1.0;
      g.fillStyle = ink(k % 2 ? C.palmyra : C.palmyraLight);
      g.beginPath(); g.moveTo(cx * 0.3, h + (cy - h) * 0.3); g.arc(cx, cy, 1.05, a - 1.1, a + 1.1); g.closePath(); g.fill();
      g.fillStyle = ink(P2.shade(C.palmyra, -0.3), 'print'); for (let j = -3; j <= 3; j++) { const b = a + j * 0.3; D.poly(g, [[cx, cy], [cx + Math.cos(b) * 1.0, cy + Math.sin(b) * 1.0], [cx + Math.cos(b + 0.05) * 1.0, cy + Math.sin(b + 0.05) * 1.0]]); }
    }
    g.fillStyle = ink('#3a2a1a'); for (let k = 0; k < 5; k++) D.ell(g, -0.35 + k * 0.18, h - 0.3, 0.14, 0.14);   // the dark palm fruit
  }, { w: 5.6, h: h + 2.4, name: 'palmyra' }); },
  buffalo: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.buffaloDeep); for (const x of [-0.85, -0.55, 0.5, 0.8]) D.rect(g, x - 0.14, 0, 0.28, 0.85, 0.07);
    g.fillStyle = ink(C.buffalo); D.ell(g, 0, 1.15, 1.2, 0.52); D.ell(g, 1.2, 1.15, 0.42, 0.34, -0.4);
    g.fillStyle = ink('#9a9488'); g.beginPath(); g.moveTo(1.1, 1.38); g.quadraticCurveTo(0.6, 1.95, 0.85, 1.75); g.quadraticCurveTo(0.75, 1.55, 1.25, 1.42); g.fill();   // the swept-back horns
    g.fillStyle = ink('#9a9488'); g.beginPath(); g.moveTo(1.3, 1.4); g.quadraticCurveTo(1.85, 1.95, 1.65, 1.75); g.quadraticCurveTo(1.6, 1.55, 1.35, 1.36); g.fill();
    g.fillStyle = ink(C.verm, 'print'); D.rect(g, 0.85, 0.95, 0.12, 0.35); g.fillStyle = ink(C.turmeric, 'print'); D.ell(g, 0.9, 0.9, 0.08, 0.08);   // a red neck cord and bell
    g.fillStyle = ink('#c9c2b4', 'print'); D.ell(g, 1.4, 1.2, 0.05, 0.05);
  }, { w: 3.8, h: 2.1, name: 'buffalo' }),
  cart: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.ox); D.ell(g, 1.4, 1.05, 0.8, 0.42); D.ell(g, 1.05, 1.42, 0.25, 0.22); D.ell(g, 2.05, 1.15, 0.28, 0.24, -0.3);   // the ox with its hump
    for (const x of [0.9, 1.15, 1.7, 1.95]) D.rect(g, x - 0.08, 0.1, 0.16, 0.75, 0.05);
    g.fillStyle = ink(C.verm, 'print'); D.ell(g, 2.25, 1.35, 0.06, 0.06);
    g.fillStyle = ink(C.wood); D.poly(g, [[-1.8, 0.95], [0.6, 0.95], [0.6, 1.25], [-1.8, 1.4]]); D.rect(g, 0.4, 1.0, 1.3, 0.1);
    g.fillStyle = ink(C.straw); D.poly(g, [[-1.7, 1.35], [0.5, 1.2], [0.2, 1.75], [-1.5, 1.85]]);
    g.fillStyle = ink(C.woodDark); g.beginPath(); g.arc(-0.6, 0.62, 0.62, 0, 7); g.fill();
    g.fillStyle = ink(C.earthLight, 'print'); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI; D.poly(g, [[-0.6 + Math.cos(a) * 0.5, 0.62 + Math.sin(a) * 0.5], [-0.6 - Math.cos(a) * 0.5, 0.62 - Math.sin(a) * 0.5], [-0.6 - Math.cos(a) * 0.5 + 0.05, 0.62 - Math.sin(a) * 0.5 + 0.05], [-0.6 + Math.cos(a) * 0.5 + 0.05, 0.62 + Math.sin(a) * 0.5 + 0.05]]); }
  }, { w: 4.6, h: 2.0, name: 'bullock cart' }),
  strawStack: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodDark); D.rect(g, -0.08, 2.2, 0.16, 0.6);
    g.fillStyle = ink(C.straw); g.beginPath(); g.moveTo(-1.1, 0); g.quadraticCurveTo(-1.25, 1.5, 0, 2.35); g.quadraticCurveTo(1.25, 1.5, 1.1, 0); g.fill();
    g.fillStyle = ink(P2.shade(C.straw, -0.2), 'print'); for (let k = 0; k < 5; k++) D.rect(g, -1.05 + k * 0.05, 0.3 + k * 0.4, 2.1 - k * 0.3, 0.07);
  }, { w: 2.6, h: 2.9, name: 'straw stack' }),
  mustard: (r) => [P2.roughen(mound(r, 2.8, 1.3, 9, 0.3), r), (P) => { P.gradient(P2.shade(C.mustardStem, 0.12), P2.shade(C.mustardStem, -0.1), 0.5); P.layer((g) => { for (let k = 0; k < 14; k++) flower(g, P.box.x0 + P.box.w * (0.06 + r() * 0.88), P.box.h * (0.45 + r() * 0.45), 0.12, C.mustard, k % 3 ? null : C.turmeric); }, C.mustard, { lip: 0.6 }); P.innerShade('#3a3a10', { alpha: 0.25, blurPx: 5 }); }],
  paddy: (r) => [P2.shape.mound(r, { w: 2.4, h: 1.4, lobes: 9, depth: 0.5 }), (P) => { const { box } = P; P.gradient(P2.shade(C.paddy, 0.12), P2.shade(C.paddyDeep, -0.05), 0.5); P.layer((g) => { g.fillStyle = P2.shade(C.paddy, 0.18); for (let k = 0; k < 7; k++) P2.fillLeaf(g, box.x0 + box.w * (0.1 + k * 0.13), 0.1, box.h * 0.9, Math.PI / 2 + (k - 3) * 0.2, 0.2); }, C.paddy, { lip: 0.6 }); P.layer((g) => { g.fillStyle = C.straw; for (let k = 0; k < 5; k++) P2.fillLeaf(g, box.x0 + box.w * (0.15 + k * 0.17), box.h * 0.75, box.h * 0.32, Math.PI / 2 + (k - 2) * 0.5, 0.35); }, C.straw, { lip: 0.6 }); P.innerShade('#3a3a10', { alpha: 0.25, blurPx: 5 }); }],
  monk: (r) => { const umb = r() < 0.5 ? C.saffron : C.turmeric; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.maroon); D.poly(g, [[-0.42, 0], [0.42, 0], [0.3, 1.45], [-0.3, 1.45]]);
    g.fillStyle = ink(C.saffron, 'print'); D.poly(g, [[-0.3, 1.45], [0.05, 1.45], [0.35, 0.3], [0.15, 0.3]]);
    g.fillStyle = ink('#c98e62'); D.ell(g, 0, 1.68, 0.24, 0.26);
    g.fillStyle = ink(C.woodDark); D.rect(g, 0.3, 1.0, 0.07, 1.4);
    g.fillStyle = ink(umb); g.beginPath(); g.moveTo(-0.55, 2.3); g.quadraticCurveTo(0.33, 2.95, 1.2, 2.3); g.closePath(); g.fill();   // the parasol
    g.fillStyle = ink(C.verm, 'print'); D.rect(g, -0.5, 2.3, 1.65, 0.07);
  }, { w: 2.0, h: 2.9, name: 'monk' }); },
  flags: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodDark); D.rect(g, -2.0, 0, 0.12, 3.0); D.rect(g, 1.9, 0, 0.12, 2.6);
    const cols = [C.indigo, '#f3efe4', C.verm, C.green, C.turmeric];
    for (let k = 0; k < 9; k++) { const t = (k + 0.5) / 9, x = -1.9 + t * 3.8, y = 2.9 - t * 0.4 - Math.sin(t * Math.PI) * 0.5; g.fillStyle = ink(cols[k % 5]); D.rect(g, x - 0.17, y - 0.48, 0.34, 0.48, 0.02); }
    g.fillStyle = ink(C.woodDark); for (let k = 0; k < 9; k++) { const t = (k + 0.5) / 9, x = -1.9 + t * 3.8, y = 2.9 - t * 0.4 - Math.sin(t * Math.PI) * 0.5; D.rect(g, x - 0.22, y - 0.04, 0.44, 0.06); }
  }, { w: 4.4, h: 3.1, name: 'prayer flags' }),
  matka: () => P2.drawnPiece((g, ink) => {
    for (const [x, y, s] of [[-0.5, 0, 1], [0.45, 0, 0.9], [0, 0.95, 0.8]]) {
      g.fillStyle = ink(C.tile); D.ell(g, x, y + 0.45 * s, 0.48 * s, 0.45 * s); D.rect(g, x - 0.2 * s, y + 0.8 * s, 0.4 * s, 0.18 * s, 0.05);
      g.fillStyle = ink(C.cream, 'print'); D.rect(g, x - 0.45 * s, y + 0.42 * s, 0.9 * s, 0.1 * s);
      g.fillStyle = ink(C.verm, 'print'); for (let k = 0; k < 3; k++) D.ell(g, x - 0.25 * s + k * 0.25 * s, y + 0.3 * s, 0.05 * s, 0.05 * s);
    }
  }, { w: 2.1, h: 1.9, name: 'matka' }),
  handpump: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#8f8a7a'); D.rect(g, -0.7, 0, 1.4, 0.18, 0.04);
    g.fillStyle = ink(C.iron); D.rect(g, -0.14, 0.1, 0.28, 1.4, 0.06); D.rect(g, -0.22, 1.4, 0.44, 0.3, 0.06); D.poly(g, [[0.1, 1.05], [0.62, 1.0], [0.62, 1.12], [0.1, 1.2]]);
    g.fillStyle = ink(C.iron); D.poly(g, [[-0.1, 1.62], [-1.0, 2.0], [-0.95, 2.1], [0.0, 1.75]]);                     // the handle
    g.fillStyle = ink('#8fb0c0'); D.ell(g, 0.62, 0.55, 0.06, 0.3);                                                     // the water
  }, { w: 2.2, h: 2.2, name: 'hand pump' }),
  sugarcane: (r) => { const h = 3.4 + r() * 0.8; return P2.drawnPiece((g, ink) => {
    const rr = P2.rng(77);
    g.fillStyle = ink('#7f8a46'); D.ell(g, 0, 0.3, 1.2, 0.36);                                                    // the clump's base joins the canes
    for (let k = 0; k < 5; k++) { const x = -0.8 + k * 0.4; g.fillStyle = ink(k % 2 ? '#7a5a6a' : '#8f6a72'); D.rect(g, x - 0.15, 0, 0.3, h * (0.75 + rr() * 0.2), 0.08); g.fillStyle = ink('#c9a8a0', 'print'); for (let j = 1; j < 6; j++) D.rect(g, x - 0.15, j * h * 0.14, 0.3, 0.06); }
    for (let k = 0; k < 8; k++) { g.fillStyle = ink(k % 2 ? '#8fa052' : '#b2c06a'); P2.fillLeaf(g, -0.8 + (k % 4) * 0.53, h * (0.6 + Math.floor(k / 4) * 0.2), 1.3, Math.PI * (k % 2 ? 0.22 : 0.78), 0.34); }
  }, { w: 3.8, h: h + 1, name: 'sugarcane' }); },
  lotus: (r) => [P2.roughen(mound(r, 2.0, 0.7, 6, 0.2), r), (P) => { P.gradient(P2.shade('#4f7a56', 0.12), P2.shade('#4f7a56', -0.1), 0.5); P.layer((g) => { for (let k = 0; k < 3; k++) mLotus(g, P.box.x0 + P.box.w * (0.2 + k * 0.3), 0.35, 0.32); }, C.verm, { lip: 0.6 }); }],
  dryGrass: (r) => [P2.shape.mound(r, { w: 2.0, h: 1.0, lobes: 7, depth: 0.45 }), (P) => { P.gradient(P2.shade('#b9a865', 0.12), P2.shade('#b9a865', -0.12), 0.5); P.marks('hatch', { color: '#6a5a2a', alpha: 0.4, size: 0.06, angle: 1.4 }); P.innerShade('#4a3a18', { alpha: 0.3, blurPx: 5 }); }],
};

// a mud hut: clay-tile roof, a Madhubani panel on the front, a chulha's smoke rising beside it
function hut(W, x, z, i) {
  const { H } = W, wall = [C.earth, C.earthLight, '#c97a52'][i % 3];
  const dims = { w: 4.0 + (i % 2) * 0.8, d: 3.2, wallH: 2.5, roofH: 1.6 };
  const node = boxFold({ ...dims, overhang: 0.35, paper: H.paper, seed: 5200 + i * 19, print: H.cardOpts(x, z),
    paints: { front: paintMudWall(wall, { door: true, motif: i % 3 }), gable: paintMudWall(P2.shade(wall, -0.05), { motif: (i + 1) % 3 }), roof: paintTiles } });
  return W.node(node, x, z, { height: dims.wallH + dims.roofH, yaw: W.yawFor(x, z) + (i % 2 ? 0.3 : -0.32), solid: 2.6 });
}
// the Mahabodhi temple: a broad plinth (a prism) carrying the tall pyramid-roofed tower and four corner towers on its
// lid, a chhatra finial on top; one hinge, the inner prisms open with the plinth
function mahabodhi(W, x, z) {
  const { H } = W, PW = 7.4, PH = 2.0;
  const sq = (s) => [[-s / 2, 0], [s / 2, 0], [s / 2, -s], [-s / 2, -s]];
  const plinth = prismFold(sq(PW), { h: PH, roof: 'flat', center: true, paper: H.paper, seed: 5301, print: H.cardOpts(x, z),
    paints: { wall: paintSandstone(true), roof: (P) => { P.gradient(P2.shade(C.stone, 0.12), P2.shade(C.stone, -0.06), 0.5); P.marks('brick', { color: C.stoneDeep, alpha: 0.35, size: 0.1 }); } } });
  const top = plinth.userData.top;
  const tower = prismFold(sq(3.8), { h: 3.4, roof: 'pyramid', roofH: 8.8, center: true, paper: H.paper, seed: 5311, print: H.cardOpts(x, z),
    paints: { wall: paintSandstone(true), roof: (P) => { const { box } = P; P.gradient(P2.shade(C.stone, 0.14), P2.shade(C.stone, -0.12), 0.5); P.felt(0.5);
      for (let y = 0.4; y < box.h - 0.6; y += 0.85) { P.layer((g) => { g.fillStyle = C.stoneDeep; D.rect(g, box.x0 - 0.5, y, box.w + 1, 0.2); }, C.stoneDeep, { lip: 0.6 }); P.layer((g) => { g.fillStyle = P2.shade(C.stone, -0.25); for (let xx = box.x0; xx < box.x1; xx += 0.55) { g.beginPath(); g.moveTo(xx - 0.14, y + 0.25); g.lineTo(xx - 0.14, y + 0.5); g.arc(xx, y + 0.5, 0.14, Math.PI, 0); g.lineTo(xx + 0.14, y + 0.25); g.fill(); } }, C.stoneDeep, { lip: 0.5 }); }
      P.innerShade(P2.shade(C.stone, -0.55), { alpha: 0.25, blurPx: 10 }); } } });
  top.add(tower);
  const corners = [];
  for (const [cx, cz] of [[-2.9, 2.9], [2.9, 2.9], [-2.9, -2.9], [2.9, -2.9]]) {
    const c = prismFold(sq(1.2), { h: 1.4, roof: 'pyramid', roofH: 3.0, center: true, paper: H.paper, seed: 5321 + corners.length, print: H.cardOpts(x, z), paints: { wall: paintSandstone(false), roof: paintSandstone(false) } });
    c.position.set(cx, 0, cz); top.add(c); corners.push(c);
  }
  // the finial: an amalaka disc, a pot and a gilt chhatra spire, riding the tower's apex
  const fin = W.card(P2.fromDrawing((g) => { D.ell(g, 0, 0.2, 0.55, 0.2); D.ell(g, 0, 0.55, 0.3, 0.3); D.rect(g, -0.06, 0.6, 0.12, 1.4); D.ell(g, 0, 1.25, 0.35, 0.08); D.ell(g, 0, 1.6, 0.25, 0.06); }, { w: 1.3, h: 2.1, name: 'chhatra' }),
    (P) => { P.gradient('#e9c45a', '#b88a2a', 0.5); P.marks('dot', { color: '#fff2c0', alpha: 0.5, size: 0.04, density: 0.5 }); }, 5331);
  fin.position.set(0, 3.4 + 8.8 - 0.35, 0); tower.add(fin);
  const g = new H.THREE.Group(); g.add(plinth);
  g.userData.follow = (p) => { plinth.userData.follow(p); tower.userData.follow(p); for (const c of corners) c.userData.follow(p); };
  const h = W.node(g, x, z, { height: PH + 3.4 + 8.8 + 1.8, yaw: W.yawFor(x, z) + 0.25, solid: 4.2 });
  H.glowing(h.group);
  return h;
}

export default {
  id: 'bihar', name: 'Bihar', short: 'Bihar',
  line: 'Over paddy and mustard, past Madhubani-painted villages and Nalanda’s ruins, to the Bodhi tree at Bodh Gaya.',
  town: 'Bodh Gaya',
  stamp: { color: '#c9873a', svg: '<svg viewBox="0 0 20 24"><path d="M3 22h14v-3H3z" fill="#f3e6c4"/><path d="M6 19 9.2 4h1.6L14 19z" fill="#f3e6c4"/><path d="M10 4V1" stroke="#f3e6c4" stroke-width="1.2"/><path d="M4 19V15h2v4M14 19V15h2v4" fill="#f3e6c4"/></svg>' },
  ground: C.ground, wash: C.wash,
  light: { key: '#ffd9a6', ki: 3.2, fill: '#f0d8b6', fi: 0.8, sky: '#fff0d4', skyG: '#b89c6a', si: 0.42, leak: '#a3602a',
    post: { haze: '#e2c992', shadowTint: '#3a1f08', aoTint: '#5a3414', greenDesat: 0.25, saturation: 1.0, exposure: 0.83 } },
  alt: 8.4,

  paintGround(t, W, span) {
    const { g, ppu, X, Z, rnd, torn, band, ribbon, drifts, water } = t;
    // the fields: torn patches of paddy (rows of tufts), mustard (yellow dotted), and stubble, either side of the road
    const r = P2.rng(5101);
    for (let z = span.zNear - 6; z > span.zFar + 4; z -= 8 + r() * 4) for (const s of [-1, 1]) {
      if (r() < 0.2) continue;
      const x = W.laneX(z) + s * (7 + r() * 16), w = 7 + r() * 6, d = 5 + r() * 3, a = (r() - 0.5) * 0.6, kind = pickW(r, [['paddy', 4], ['mustard', 3], ['stubble', 1.5]]);
      if (Math.hypot(x - (W.laneX(MAHABODHI.z) + MAHABODHI.dx), z - MAHABODHI.z) < 11 || Math.hypot(x - (W.laneX(NALANDA.z) + NALANDA.dx), z - NALANDA.z) < 10) continue;
      const ca = Math.cos(a), sa = Math.sin(a), at = (u, v) => [x + u * ca - v * sa, z + u * sa + v * ca];
      const col = kind === 'paddy' ? C.paddy : kind === 'mustard' ? '#cfc272' : C.straw;
      torn([[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([u, v]) => at(u, v)), P2.rgba(col, kind === 'mustard' ? 0.7 : 0.8));
      if (kind === 'paddy') for (let v = -d / 2 + 0.5; v < d / 2 - 0.3; v += 0.6) for (let u = -w / 2 + 0.4; u < w / 2 - 0.3; u += 0.45) { const [px, pz] = at(u, v); g.strokeStyle = P2.rgba(C.paddyDeep, 0.6); g.lineWidth = 0.07 * ppu; for (const b of [-0.4, 0, 0.4]) { g.beginPath(); g.moveTo(X(px), Z(pz)); g.lineTo(X(px + b * 0.25), Z(pz - 0.3)); g.stroke(); } }
      else if (kind === 'mustard') { for (let v = -d / 2 + 0.4; v < d / 2 - 0.2; v += 0.55) for (let u = -w / 2 + 0.3; u < w / 2 - 0.2; u += 0.3) { const [px, pz] = at(u + (rnd() - 0.5) * 0.15, v + (rnd() - 0.5) * 0.15); g.fillStyle = P2.rgba(C.mustardStem, 0.5); g.fillRect(X(px) - 0.03 * ppu, Z(pz), 0.06 * ppu, 0.22 * ppu); g.fillStyle = rnd() < 0.75 ? P2.rgba('#ecd352', 0.85) : P2.rgba(C.turmeric, 0.8); g.beginPath(); g.arc(X(px), Z(pz), 0.12 * ppu, 0, 7); g.fill(); } }
      else { g.save(); g.translate(X(x), Z(z)); g.rotate(a); g.strokeStyle = P2.rgba(P2.shade(C.straw, -0.3), 0.5); g.lineWidth = 0.16 * ppu; for (let v = -d / 2 + 0.4; v < d / 2; v += 0.5) { g.beginPath(); g.moveTo(-w / 2 * ppu, v * ppu); g.lineTo(w / 2 * ppu, v * ppu); g.stroke(); } g.restore(); }
    }
    // the village pond, with lotus pads
    { const O = { x: W.laneX(POND.z) + POND.dx, z: POND.z }, pts = Array.from({ length: 30 }, (_, i) => { const a = i / 30 * Math.PI * 2, k = 1 + 0.08 * Math.sin(a * 3 + 1); return [O.x + Math.cos(a) * POND.rx * k, O.z + Math.sin(a) * POND.rz * k]; });
      water(pts, { colors: C.pond, rim: '#e9dcb4' });
      for (let k = 0; k < 10; k++) { const a = rnd() * 6.28, rr = 0.3 + rnd() * 0.55, x = O.x + Math.cos(a) * POND.rx * rr, z = O.z + Math.sin(a) * POND.rz * rr; g.fillStyle = '#5f8a4a'; g.beginPath(); g.moveTo(X(x), Z(z)); g.arc(X(x), Z(z), 0.42 * ppu, a, a + 5.6); g.closePath(); g.fill(); if (k % 3 === 0) { g.fillStyle = '#e88a9a'; g.beginPath(); g.arc(X(x) + 4, Z(z) - 3, 0.16 * ppu, 0, 7); g.fill(); } } }
    // the earthen road under the route: a torn strip, two cart ruts, grit
    const z0 = span.zFar - 4, z1 = span.zNear + 4;
    torn(band(W.laneX, (z) => 1.7 + Math.sin(z * 0.4) * 0.15, z0, z1), C.road);
    for (const sd of [-1, 1]) ribbon((z) => W.laneX(z) + sd * 0.6, 0.24, P2.rgba(C.rut, 0.7), z0, z1, 0.1);
    for (const sd of [-1, 1]) ribbon((z) => W.laneX(z) + sd * 1.95, 0.32, P2.rgba(P2.shade(C.ground, -0.18), 0.4), z0, z1, 0.15);
    // Madhubani marks along the road's edge, sparse: fish and lotus printed into the page every few units
    for (let z = z1 - 3; z > z0 + 2; z -= 5.5) for (const sd of [-1, 1]) {
      const x = W.laneX(z) + sd * 2.9, px = X(x), pz = Z(z), s = 0.42 * ppu;
      g.save(); g.translate(px, pz); g.globalAlpha = 0.85;
      if ((Math.round(z) + (sd > 0 ? 1 : 0)) % 2) mFish(g, 0, 0, s, sd > 0 ? C.indigo : C.verm, C.turmeric); else mLotus(g, 0, 0, s * 1.2);
      g.restore();
    }
    for (let k = 0, n = Math.round(14 * (z1 - z0)); k < n; k++) { const z = z0 + rnd() * (z1 - z0), x = W.laneX(z) + (rnd() - 0.5) * 2.8; g.fillStyle = rnd() < 0.6 ? P2.rgba(C.rut, 0.5) : P2.rgba('#f6e8c8', 0.7); g.beginPath(); g.arc(X(x), Z(z), (0.05 + rnd() * 0.05) * ppu, 0, 7); g.fill(); }
    // Nalanda's brick courtyard and Mahabodhi's paved precinct
    { const xc = W.laneX(NALANDA.z) + NALANDA.dx, zc = NALANDA.z; torn([[xc - 7, zc - 5], [xc + 7, zc - 5.5], [xc + 7.5, zc + 5], [xc - 6.5, zc + 5.5]], P2.rgba(C.brickLight, 0.55)); }
    { const xc = W.laneX(MAHABODHI.z) + MAHABODHI.dx, zc = MAHABODHI.z; torn([[xc - 8, zc - 6], [xc + 8, zc - 6], [xc + 8, zc + 7], [xc - 8, zc + 7]], P2.rgba('#e8dcc0', 0.9)); for (let u = -7.5; u < 7.5; u += 1.2) for (let v = -5.5; v < 6.5; v += 1.2) { g.strokeStyle = P2.rgba(C.stoneDeep, 0.35); g.lineWidth = 0.05 * ppu; g.strokeRect(X(xc + u), Z(zc + v), 1.2 * ppu, 1.2 * ppu); } }
    drifts((x, y) => { g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#a89a58' : '#c9b878', 0.6); g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 3, y - 4 - rnd() * 4); g.stroke(); }, { n: 26000 });
  },

  *build(W, span) {
    const { H, routeX, laneX } = W;
    const S = {};
    for (const [k, n, cross] of [['litchi', 4, true], ['palmyra', 3, true], ['buffalo', 1, false], ['cart', 1, false], ['strawStack', 1, false], ['mustard', 3, false], ['paddy', 3, false], ['monk', 2, false], ['flags', 1, false], ['matka', 1, false], ['handpump', 1, false], ['sugarcane', 2, true], ['lotus', 2, false], ['dryGrass', 3, false]]) { S[k] = W.stamp(K[k], n, { cross, salt: 5100 + k.length * 17 + n }); yield; }
    const ok = (x, z, m = 0) => W.free(x, z, m) && z < span.zNear - 2 && z > span.zFar + 2;
    this._critters = []; this._fires = [];
    // the landmark: Mahabodhi on its paved precinct, the great Bodhi tree beside it, monks and prayer flags
    {
      const z = MAHABODHI.z, x = laneX(z) + MAHABODHI.dx;
      const h = mahabodhi(W, x, z);
      W.landmark({ x, z, hinge: h, burst: [C.saffron, C.maroon, C.turmeric, '#f3efe4'] });
      W.mark(x, z, 6.5);
      yield;
      // the Bodhi tree: a big crossed peepal, heart-shaped leaves, prayer flags strung through it
      const bx = x + 6.5, bz = z + 2.5;
      const bodhi = P2.drawnPiece((g, ink) => {
        const rr = P2.rng(5501), h0 = 8.6;
        g.fillStyle = ink(C.trunk); P2.fillLimb(g, 0, 0, 0.2, h0 * 0.3, 0, h0 * 0.48, 1.0, 0.55); for (const [ex, ey] of [[-2.4, 6.8], [2.5, 7.0], [-0.6, 8.2], [1.2, 8.0]]) P2.fillLimb(g, 0, h0 * 0.45, ex * 0.4, (h0 * 0.45 + ey) / 2, ex, ey, 0.4, 0.14);
        g.fillStyle = ink(C.bodhi); D.ell(g, 0, 7.4, 4.0, 2.4); D.ell(g, -2.6, 6.6, 1.8, 1.4); D.ell(g, 2.6, 6.8, 1.8, 1.4);
        // heart-shaped peepal leaves, each with a drip tip
        for (let k = 0; k < 26; k++) { const a = rr() * 6.28, rad = Math.sqrt(rr()) * 0.9, lx = Math.cos(a) * 3.8 * rad, ly = 7.3 + Math.sin(a) * 2.3 * rad; g.fillStyle = ink(k % 3 ? C.bodhiLight : P2.shade(C.bodhi, -0.2), 'print'); g.beginPath(); g.moveTo(lx, ly - 0.45); g.bezierCurveTo(lx - 0.5, ly - 0.1, lx - 0.45, ly + 0.35, lx, ly + 0.15); g.bezierCurveTo(lx + 0.45, ly + 0.35, lx + 0.5, ly - 0.1, lx, ly - 0.45); g.fill(); }
        const cols = [C.indigo, '#f3efe4', C.verm, C.green, C.turmeric];
        for (let k = 0; k < 8; k++) { g.fillStyle = ink(cols[k % 5], 'print'); D.rect(g, -2.8 + k * 0.75, 5.2 - Math.sin(k / 7 * Math.PI) * 0.5, 0.36, 0.45, 0.02); }
        g.fillStyle = ink(C.cream); D.rect(g, -1.4, 0, 2.8, 0.5, 0.06);                                       // the stone railing at its foot
        g.fillStyle = ink(C.stoneDeep, 'print'); for (let k = 0; k < 6; k++) D.rect(g, -1.3 + k * 0.5, 0.05, 0.1, 0.4);
      }, { w: 8.6, h: 10.2, name: 'bodhi tree' });
      W.put(bodhi, bx, bz, { cross: true, sway: 0.4 }); W.mark(bx, bz, 4.6);
      W.place(S.flags, x + 1.5, z + 5.5, {}); W.place(S.monk, x - 2.8, z + 5.2, {}); W.place(S.monk, x + 4.2, z + 6.2, { r: P2.rng(9) });
      yield;
    }
    // Nalanda: stepped brick ruins (prisms of different heights side by side), monks walking among them
    {
      const z = NALANDA.z, x = laneX(z) + NALANDA.dx;
      for (const [dx, dz, w, d, h, i] of [[-2.6, 0.5, 5.2, 3.6, 2.2, 0], [2.2, -1.2, 3.6, 3.2, 3.4, 1], [5.0, 2.4, 2.6, 2.4, 1.4, 2], [-4.4, -3.6, 3.0, 2.6, 2.8, 3]]) {
        const fp = [[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]];
        const node = prismFold(fp, { h, roof: 'flat', center: true, paper: H.paper, seed: 5400 + i * 7, print: H.cardOpts(x + dx, z + dz), paints: { wall: paintBrick(i % 2 ? C.brick : P2.shade(C.brick, 0.06)), roof: (P) => { P.gradient(P2.shade(C.brick, 0.1), P2.shade(C.brick, -0.08), 0.5); P.marks('brick', { color: P2.shade(C.brick, -0.4), alpha: 0.45, size: 0.12 }); P.layer((g) => { g.fillStyle = '#8f9a5a'; D.ell(g, P.box.x0 + P.box.w * 0.3, P.box.y0 + P.box.h * 0.5, P.box.w * 0.2, P.box.h * 0.2); }, '#8f9a5a', { lip: 0.5 }); } } });
        W.node(node, x + dx, z + dz, { height: h, yaw: W.yawFor(x, z) + 0.15, solid: Math.max(w, d) * 0.5 });
      }
      W.place(S.monk, x - 0.5, z + 4.2, { r: P2.rng(12) }); W.place(S.dryGrass, x + 3.6, z + 4.0, {});
      W.mark(x, z, 7.5); yield;
    }
    // the village: mud huts either side of the road, each with a small scene (a pump, pots, a straw stack, a buffalo)
    const homes = [[-62, -7.5], [-66, 8], [-71, -9], [-80, -8.5], [-112, 8.5], [-117, -8]];
    for (const [i, [z, off]] of homes.entries()) {
      const x = laneX(z) + off;
      hut(W, x, z, i); W.mark(x, z, 4.0);
      const sx = x + Math.sign(off) * 3.4, sz = z + 2.6;
      const sc = [['handpump', 'matka'], ['strawStack', 'buffalo'], ['matka', 'dryGrass', 'cart'], ['strawStack', 'handpump'], ['buffalo', 'matka'], ['cart', 'strawStack']][i];
      for (const [k, hh] of W.group(sx, sz, sc, S, 0.85, { sway: ['dryGrass'] })) if (k === 'buffalo') this._critters.push([hh, 'graze']);
      W.mark(sx, sz, 2.6);
      if (i % 2 === 0) this._fires.push([x - Math.sign(off) * 2.6, 0.4, z + 1.5]);
      yield;
    }
    // the pond's edge: lotus clumps, a buffalo wallowing
    { const x = laneX(POND.z) + POND.dx, z = POND.z; for (let k = 0; k < 5; k++) { const a = 2 + k * 0.9, px = x + Math.cos(a) * POND.rx * 1.08, pz = z + Math.sin(a) * POND.rz * 1.1; if (W.free(px, pz, 0)) W.place(S.lotus, px, pz, { sway: 0.4, scale: 0.8 }); }
      this._critters.push([W.place(S.buffalo, x + POND.rx + 1, z + 0.5, { scale: 1.05 }), 'graze']); W.mark(x, z, Math.max(POND.rx, POND.rz) * 1.15); yield; }
    // the fill: litchi orchards and palmyras where the noise is high, field scenes in the middle, open ground low
    const ph = [1.7, 0.4, 3.2, 2.5];
    const lush = (x, z) => 0.5 + 0.26 * Math.sin(x * 0.11 + ph[0]) * Math.sin(z * 0.14 + ph[1]) + 0.15 * Math.sin(x * 0.19 + z * 0.13 + ph[2]) + 0.1 * Math.sin(x * 0.06 - z * 0.28 + ph[3]);
    const placed = [], trees = [];
    const KINDS = [['mustard', 3], ['paddy', 3], ['dryGrass', 2], ['sugarcane', 0.7], ['strawStack', 0.8], ['matka', 0.5], ['buffalo', 0.6], ['monk', 0.4], ['handpump', 0.3]];
    for (let gz = span.zNear - 3; gz >= span.zFar + 2; gz -= 3.3) {
      for (let gx = -36; gx <= 36; gx += 3.3) {
        const r = P2.rng(cellSeed(gx, gz, 5123)), x = routeX(gz) + gx + (r() - 0.5) * 2.6, z = gz + (r() - 0.5) * 2.6, l = lush(x, z);
        if (l < 0.3 || !ok(x, z, 0.6) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 3.1)) continue;
        placed.push([x, z]);
        if (l > 0.56 && ok(x, z, 3.6) && trees.every(([tx, tz]) => Math.hypot(x - tx, z - tz) > 4.6)) {
          trees.push([x, z]);
          const k = pickW(r, [['litchi', 4], ['palmyra', 2]]);
          W.place(S[k], x, z, { cross: true, sway: 0.5, scale: 0.9 + r() * 0.2, r });
        } else {
          const n = 2 + Math.floor(r() * 3), kinds = [];
          for (let guard = 0; kinds.length < n && guard < 40; guard++) { const k = pickW(r, KINDS); if (!kinds.includes(k)) kinds.push(k); }
          for (const [k, hh] of W.group(x, z, kinds, S, 0.95, { sway: ['mustard', 'paddy', 'dryGrass', 'sugarcane'] })) if (k === 'buffalo') this._critters.push([hh, 'graze']);
        }
      }
      yield;
    }
    for (let gz = span.zNear - 3; gz >= span.zFar + 2; gz -= 2.4) {
      for (let gx = -34; gx <= 34; gx += 2.4) {
        const r = P2.rng(cellSeed(gx, gz, 5131)), x = routeX(gz) + gx + (r() - 0.5) * 1.6, z = gz + (r() - 0.5) * 1.6;
        if (lush(x, z) < 0.42 || r() < 0.45 || !ok(x, z, 0.2) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 2.2)) continue;
        placed.push([x, z]); W.place(S[pickW(r, [['paddy', 2], ['mustard', 2], ['dryGrass', 1]])], x, z, { scale: 0.6 + r() * 0.3, sway: 0.5, r });
      }
      yield;
    }
  },

  life(L, W) {
    const fields = [];
    for (let z = -64; z > -126; z -= 9) for (const s of [-1, 1]) fields.push([W.laneX(z) + s * 12, z]);
    const kinds = [
      L.flock({ size: 5, height: 4.6, colors: ['#3a2e28', '#4a3a30'], every: 20 }),                   // black kites circling
      L.motes({ count: 55, colors: ['#f1dfb6', '#e8d29e'], size: [0.04, 0.07], speed: [0.3, 0.7], height: [0.3, 3.0] }),
      L.flyers({ count: 10, colors: ['#f2d23a', '#f6e27a', '#f3efe4'], anchors: fields.slice(0, 10), roam: 1.6 }),   // butterflies over the mustard
      L.puffs({ at: this._fires || [], perEmitter: 3, life: 4.5, rise: 0.45, size: [0.12, 0.26], colors: ['#e2d6c0', '#d4c6ae'] }),   // chulha smoke
    ];
    for (const [h, b] of this._critters || []) L.critter(h.group, { behaviour: b, roam: 0.7 });
    return kinds;
  },

  // Bhupali (C D E G A) over a Sa-Pa drone, 58 bpm: slow, devotional
  score: { bpm: 58, gain: 0.48, wet: 0.42, reverbDuration: 3.4, seed: 59, bars: [
    { bass: drone([36, 43, 48, 55]), melody: mel([[0, 67], [1.5, 69, 0.85], [3, 72, 0.75]]) },
    { bass: drone([36, 43, 48, 52]), melody: mel([[0, 69], [2, 67, 0.9]]) },
    { bass: drone([33, 40, 45, 52]), melody: mel([[0, 64], [1.5, 62, 0.85], [2.5, 60, 0.8]]) },
    { bass: drone([31, 38, 43, 50]), melody: mel([[0, 62], [2, 64, 0.9]]) },
    { bass: drone([36, 43, 48, 55]), melody: mel([[0, 72], [1, 74, 0.85], [2, 76, 0.8]]) },
    { bass: drone([33, 40, 45, 52]), melody: mel([[0, 74], [2, 72, 0.9]]) },
    { bass: drone([31, 38, 43, 50]), melody: mel([[0, 69], [1.5, 67, 0.85], [2.5, 64, 0.8]]) },
    { bass: drone([36, 43, 48, 55]), melody: mel([[0, 62], [2, 60, 0.9]]) },
  ] },
  air: { type: 'lowpass', freq: 420, q: 0.6, level: 0.013 },
  accent: { kind: 'bell', notes: [60, 67], every: [10, 18], vel: 0.05, dur: 3.5 },   // a temple bell, far off
  chime: [60, 64, 67, 72],
};
