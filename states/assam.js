// airmail / states/assam.js: chapter I, Assam (the opening frame of the whole piece). Humid, green-gold, misty: the
// plane flies OVER the Brahmaputra. The river fills the middle of the frame, enormously wide and braided: grey-green
// silty water split by big pale sand chars (some capped with grass and white kash plumes), country boats, a fishing
// hut on stilts on a char, egrets, a river dolphin breaking the surface. The left bank is village Assam: paddy in an
// earth-bund grid, homesteads as round tree islands (arching bamboo, areca, banana round a thatch or tin hut), the
// namghar village (a batsora gateway over the red road, then the painted Sattriya namghar front with its long hall),
// a village namghar with a small batsora, bamboo fences, cattle, people in gamosa and mekhela sador. The right bank
// opens with a tea garden (hedge rows, shade trees, pluckers), then Kaziranga: tall tan-green
// elephant grass, a beel with water hyacinth, silk-cotton trees, one-horned rhinos and elephants by the water's edge,
// hog deer. Low round forested hills with mist at their feet stand at both outer edges. The landmark: Rang Ghar, the
// Ahom two-storey brick pavilion with its inverted-boat roof, on the left bank by the water.
//
// PALETTE  ground #b3c08a; paddy #9dba6c / #8fb062 / #a8c27a, bunds #cbc79c, flooded beds #a9bca0; water #93a69c,
//          channels #7a8f88, chars #e2dccb, bank sand #d6cfb2, char grass #a9b07a, kash #f4efe2; elephant grass
//          #a8a45e / #8a8a4c / plumes #d9cfa0; hills #3d6640 -> #8fb284, mist #e6ece0; bamboo leaves #56803a / #7a9e4a /
//          #a3bd62, culms #93a24c; namghar, batsora, tea, rhino, elephant, boat: assam-pieces.js C (Sattriya blue,
//          red, marigold, yellow); Rang Ghar brick #a5553a, lime #e6dcc4, roof #7e3f2c; gamosa red
//          #b8382f + cream #f4ead2; rhino #7a746c; ink #22301c.
// LIGHT    soft humid green-gold: key #ffe2b0 2.5 from the left, fill #d4dfca 1.0, shadows deep green #1d3020, haze
//          #cfdacb 0.42 (mist).
// LAYOUT   the lane (the plane's line) is the river's middle: water spans lane - hwL(z) .. lane + hwR(z) (6..13 each
//          side). Left bank: batsora ~z 24.5, namghar front ~z 12.5 (hall back to ~z 2), village namghar ~z -9 with
//          its batsora ~z -2, Rang Ghar ~z -28 (the river narrows there so it sits in the sharp band), homesteads at
//          the ends; right bank: tea garden ~z 25.5, fishing village ~z 36-42, Kaziranga
//          z 12..-44 (rhinos and elephants at the water's edge, the beel ~z -17), homesteads after; hills at the
//          outer edges.
// LIFE     egrets (flock), dragonflies/butterflies at the homesteads, low mist, cloud shadows, rhinos, elephants,
//          deer and cattle grazing.
// TYPES    areca / banana / silk cotton: slotted crosses; bamboo: three see-through planes (clones of five printed
//          clumps); hills: nested sails (H.stack); huts, chang ghar: box folds; Rang Ghar: prism folds + roof slices;
//          namghar fronts: stepped relief + box-fold hall; batsora: crossed columns + prism roof; people, grass: cards.
//          The namghars, batsoras, bamboo, tea, rhinos, elephants and boats come from states/assam-pieces.js
//          (lab.html renders them alone).
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { boxFold, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { D, mound, flower, pickW, cellSeed, smooth, sail } from '../kit.js';
import { broken, mel } from '../audio.js';
import * as AP from './assam-pieces.js';

const C = {
  ground: '#b3c08a', yard: '#d9ccaa', wash: ['#a8b98a', '#bcc69a', '#a0b282', '#b5c293'],
  paddy: ['#9dba6c', '#8fb062', '#a8c27a', '#97b46a'], flooded: '#a9bca0', bund: '#cbc79c', seedling: '#6f8f4a',
  water: '#93a69c', channel: '#7a8f88', char: '#e2dccb', bank: '#d6cfb2', charGrass: '#a9b07a', foam: '#eef1e4',
  kash: '#f4efe2', kashStem: '#8f9a5c',
  hill: ['#3d6640', '#4b7449', '#5d8455', '#749a68', '#8fb284'], mist: '#e6ece0',
  leaf: ['#56803a', '#7a9e4a', '#94b25a'], culm: '#7f9444', culmLight: '#9aa852', node: '#5f6a2c',
  brick: '#a5553a', brickLight: '#bf6c4b', lime: '#e6dcc4', roof: '#7e3f2c', stone: '#cfc6ae',
  bamboo: '#c4ab68', bambooDeep: '#8c7a3c', thatch: '#b8935a', wood: '#7e5634', woodDark: '#4e3420',
  palm: '#4f7a3a', palmLight: '#8fae56', banana: '#6d9a44', bananaLight: '#a9c86a', bud2: '#7a2f4a', areca: '#e08a2e',
  grass: '#a8a45e', grassDeep: '#8a8a4c', plume: '#d9cfa0', kaz: '#bdb67e',
  rhino: '#7c8486', rhinoDeep: '#4d5558', elephant: '#8a9294',
  tinTeal: '#4f8a86', tinRed: '#a84a3a', tinGrey: '#8f9a92', column: '#efe8d6', hall: '#3a3027',
  kBlue: '#3d6fa8', kRed: '#c8343a', kYellow: '#e8b43a', kGreen: '#4f9a5a', gold: '#d8b04a', muga: '#d6b058',
  skin: '#9a6644', hair: '#241812', red: '#b8382f', cream: '#f4ead2', ink: '#22301c', hyacinth: '#a993cf', egret: '#f6f3ea',
};

// ---- the plan (one source for the print and the build) -------------------------------------------------------------
const gs = (z, c, s) => Math.exp(-(((z - c) / s) ** 2));
const RIV = {
  hwL: (z) => Math.max(5.6, 11 + 1.6 * Math.sin(z * 0.11 + 0.6) - 5.0 * gs(z, 17, 9) - 3.9 * gs(z, -28, 8) - 4.0 * gs(z, -8, 7)),
  hwR: (z) => Math.max(6, 11.5 + 1.8 * Math.sin(z * 0.09 + 2.0) - 4.5 * gs(z, -12, 14) - 1.5 * gs(z, 28, 7)),
};
const RANG = { z: -28.5, off: 6.4 };             // Rang Ghar: its centre this far beyond the left water's edge
// the namghar village at the opening (left bank): a batsora over the red earth road, the painted namghar front up the
// road from it (its long hall runs back ~16); then a village namghar with its own small batsora. Offsets are the
// centres' distance beyond the left water's edge. The pieces are the piece-lab designs (states/assam-pieces.js).
const VILLAGE = { bz: 24.5, boff: 8.2, bscale: 0.85, nz: 12.5, noff: 6.0, hall: 11 };
const VNAM = { z: -9, off: 4.6, bz: -2.2, boff: 6.2, bscale: 0.6 };
const TEA = { z: 25.5, off: 8.4 };               // the tea garden on the right bank's first slope, a low hill behind it
const KAZ = { z0: 12, z1: -44 };                 // Kaziranga's stretch of the right bank
const BEEL = { z: -18, off: 8.5, rx: 3.6, rz: 4.6 };
let CHARS = null, HOMES = null, HILLS = null;
const inEll = (x, z, cx, cz, rx, rz) => ((x - cx) / rx) ** 2 + ((z - cz) / rz) ** 2 < 1;
const lx = (W, z) => W.laneX(z);
const leftEdge = (W, z) => lx(W, z) - RIV.hwL(z), rightEdge = (W, z) => lx(W, z) + RIV.hwR(z);
const inKaz = (z) => z < KAZ.z0 && z > KAZ.z1;

function chars(W, span) {
  if (CHARS) return CHARS;
  const out = [];
  for (const s of [-1, 1]) {
    const r = P2.rng(s < 0 ? 4811 : 4823);
    for (let z = span.zNear + 4 - r() * 6; z > span.zFar - 4;) {
      const l = 3.2 + r() * 3.6, hw = s < 0 ? RIV.hwL(z) : RIV.hwR(z), w = Math.min(1.3 + r() * 1.9, hw * 0.36);
      const u = s * Math.min(hw - w - 1.1, 1.2 + w + r() * (hw - 2 * w - 1.8));
      out.push({ z, u, l, w, big: l > 4.6 && w > 2.0, ph: r() * 6 });
      z -= l * 2 + 1.2 + r() * 4.5;
    }
  }
  return (CHARS = out);
}
const charAt = (W, x, z, m = 0) => CHARS && CHARS.find((c) => { const d = (z - c.z) / (c.l + m); return Math.abs(d) < 1 && Math.abs(x - lx(W, z) - c.u) < (c.w + m) * Math.sqrt(1 - d * d); });
// the homestead tree islands: [side, z, off beyond the water's edge]
function homes() {
  if (HOMES) return HOMES;
  return (HOMES = [[-1, 47, 4.6], [-1, 36, 4.2], [-1, -38.5, 4.4], [-1, -50, 5.0], [1, 46.5, 4.4], [1, -50, 4.8]]);
}
// the hills: [side, z, off beyond the water's edge, w, h]
function hills() {
  if (HILLS) return HILLS;
  return (HILLS = [[-1, 45, 12.5, 12, 5.6], [-1, 34, 13.5, 11, 4.8], [-1, 4, 17, 12.5, 5.4], [-1, -19, 15, 11, 4.6], [-1, -44, 12.5, 12, 5.8], [-1, -56, 13, 11, 4.6],
    [1, 47, 11.5, 12, 5.0], [1, 17, 15, 11.5, 5.6], [1, 8, 16, 12, 5.2], [1, -10, 16.5, 13, 6.2], [1, -31, 16, 12.5, 5.4], [1, -52, 12, 12, 5.0]]);
}

// ---- prints ---------------------------------------------------------------------------------------------------------
// a forested hill sail: rounded crowns hugging the crest in two or three rows, a pale mist band pooled at its foot
const paintHill = (k, n, pts) => (P) => {
  const { box, r } = P, col = C.hill[Math.min(C.hill.length - 1, k + (5 - n))];
  P.gradient(P2.shade(col, 0.07), P2.shade(col, -0.06), 1.5); P.felt(0.45);
  const crest = (x) => { let y = 0; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; if ((x0 - x) * (x1 - x) <= 0 && x0 !== x1) y = Math.max(y, y0 + (y1 - y0) * (x - x0) / (x1 - x0)); } return y; };
  for (const [f, dk] of [[0.97, 0.1], [0.74, -0.08], [0.5, 0.04]]) P.layer((g) => { g.fillStyle = P2.shade(col, dk); for (let x = box.x0 + 0.3; x < box.x1; x += 0.6 + r() * 0.25) { const y = crest(x) * f; if (y < 0.7) continue; D.ell(g, x, y - 0.24, 0.44 + r() * 0.12, 0.36); } }, col, { lip: 0.6, shadow: 0.75 });
  // a few taller trees standing out of the canopy, a shade lighter (the accent: silk cotton in flower on one)
  P.layer((g) => { for (let q = 0; q < 3; q++) { const x = box.x0 + box.w * (0.25 + q * 0.25) + (r() - 0.5); const y = crest(x); if (y < 1) continue; g.fillStyle = P2.shade(col, 0.16); D.ell(g, x, y - 0.1, 0.55, 0.42); } }, col, { lip: 0.6 });
  if (k === n - 1) P.layer((g) => { g.fillStyle = '#c8564a'; for (let q = 0; q < 5; q++) { const x = box.x0 + box.w * (0.3 + q * 0.09); const y = crest(x) * 0.9; if (y > 0.8) D.ell(g, x, y - 0.3, 0.14, 0.11); } }, '#c8564a', { lip: 0.5 });
  P.layer((g) => { g.fillStyle = P2.mix(col, C.mist, 0.8); for (let x = box.x0 - 0.5; x < box.x1 + 0.5; x += 1.2) D.ell(g, x, 0.25 + Math.sin(x * 0.9) * 0.1, 1.15, 0.55 + r() * 0.35); }, C.mist, { lip: 0.4, shadow: 0.35 });
  P.innerShade(P2.shade(col, -0.5), { alpha: 0.2, blurPx: 10 });
};
const paintBush = (base, top, { flowers = null } = {}) => (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(base, 0.08), P2.shade(base, -0.14), 0.5); P.felt(0.5);
  P.layer((g) => { g.fillStyle = top; for (let x = box.x0 + 0.2; x < box.x1; x += 0.5) D.ell(g, x, box.h * (0.6 + 0.15 * Math.sin(x * 2 + r())), 0.38, 0.3); }, top, { lip: 0.75 });
  if (flowers) P.layer((g) => { for (let k = 0; k < 6; k++) flower(g, box.x0 + box.w * (0.12 + k * 0.15), box.h * (0.4 + r() * 0.4), 0.16, flowers, '#f4d04a'); }, flowers, { lip: 0.6 });
  P.innerShade(P2.shade(base, -0.6), { alpha: 0.3, blurPx: 6 });
};
const paintWeave = (wall, { door = false, gamosa = true } = {}) => (P) => {
  const { box, g } = P;
  P.gradient(P2.shade(wall, 0.08), P2.shade(wall, -0.12), 0.5); P.felt(0.5);
  P.draw(() => { g.strokeStyle = P2.rgba(P2.shade(wall, -0.35), 0.4); g.lineWidth = 0.07; for (let x = box.x0 - box.h; x < box.x1; x += 0.36) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + box.h, box.h); g.stroke(); g.beginPath(); g.moveTo(x + box.h, 0); g.lineTo(x, box.h); g.stroke(); } });
  P.layer((g2) => { g2.fillStyle = C.bambooDeep; D.rect(g2, box.x0 - 0.1, -0.05, box.w + 0.2, 0.24); D.rect(g2, box.x0 - 0.1, box.h - 0.22, box.w + 0.2, 0.24); for (let x = box.x0; x < box.x1; x += box.w / 3 - 0.01) D.rect(g2, x, 0, 0.2, box.h); }, C.bambooDeep, { lip: 0.7 });
  if (door) P.layer((g2) => { g2.fillStyle = C.woodDark; D.rect(g2, box.x0 + box.w * 0.18, 0.05, 0.85, Math.min(box.h * 0.8, 1.6), 0.06); }, C.woodDark, { lip: 0.6 });
  P.layer((g2) => { g2.fillStyle = C.woodDark; D.rect(g2, box.x0 + box.w * 0.62, box.h * 0.35, 0.7, 0.6, 0.05); }, C.woodDark, { lip: 0.6 });
  if (gamosa) {   // a gamosa (white cloth, red border, woven diamonds) hung on the wall: the accent
    const x0 = box.x0 + box.w * 0.5, w = box.w * 0.4, y0 = box.h * 0.08;
    P.layer((g2) => { g2.fillStyle = C.cream; D.rect(g2, x0, y0, w, 0.7, 0.03); }, C.cream, { lip: 0.7 });
    P.draw((g2) => { g2.fillStyle = C.red; D.rect(g2, x0, y0, w, 0.12); D.rect(g2, x0, y0 + 0.58, w, 0.12); for (let x = x0 + 0.1; x < x0 + w - 0.2; x += 0.36) D.poly(g2, [[x, y0 + 0.35], [x + 0.1, y0 + 0.45], [x + 0.2, y0 + 0.35], [x + 0.1, y0 + 0.25]]); });
  }
  P.innerShade(P2.shade(wall, -0.5), { alpha: 0.22, blurPx: 9 });
};
const paintThatch = (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.thatch, 0.12), P2.shade(C.thatch, -0.14), 0.5);
  for (let k = 0; k < 5; k++) {
    const y = box.y0 + box.h * (k / 5);
    P.layer((g) => { g.fillStyle = P2.shade(C.thatch, k % 2 ? 0.08 : -0.06); g.beginPath(); g.moveTo(box.x0 - 0.2, y); for (let x = box.x0 - 0.2; x <= box.x1 + 0.2; x += 0.25) g.lineTo(x, y + box.h * 0.23 + Math.sin(x * 7 + k) * 0.06); g.lineTo(box.x1 + 0.2, y); g.fill(); }, C.thatch, { lip: 0.7 });
  }
  P.marks('hatch', { color: P2.shade(C.thatch, -0.4), alpha: 0.45, size: 0.05, angle: 1.45 });
  P.innerShade(P2.shade(C.thatch, -0.55), { alpha: 0.25, blurPx: 8 });
};
// corrugated tin (namghar and hut roofs): broad two-tone corrugation bands down the slope, an eave strip, a ridge cap,
// a couple of rust patches (the accent)
const paintTin = (col) => (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.1), 0.5); P.felt(0.4);
  P.draw((g) => { g.fillStyle = P2.rgba(P2.shade(col, -0.22), 0.55); for (let x = box.x0; x < box.x1; x += 0.62) D.rect(g, x, box.y0, 0.26, box.h); });
  P.layer((g) => { g.fillStyle = P2.shade(col, 0.22); D.rect(g, box.x0, box.y0, box.w, 0.3); }, col, { lip: 0.7 });
  P.layer((g) => { g.fillStyle = P2.shade(col, -0.25); D.rect(g, box.x0, box.y1 - 0.34, box.w, 0.34); }, col, { lip: 0.6 });
  P.draw((g) => { g.fillStyle = P2.rgba('#9a6a44', 0.35); for (let q = 0; q < 3; q++) D.rect(g, box.x0 + box.w * r(), box.y0 + box.h * (0.2 + r() * 0.5), 0.62 * (1 + Math.floor(r() * 2)), 0.5 + r() * 0.6); });
  P.innerShade(P2.shade(col, -0.55), { alpha: 0.25, blurPx: 8 });
};
// Rang Ghar's brick walls: a lime plinth and cornice, a row of pointed arches (lime surround, deep shadow inside)
const pointedArch = (g, cx, y0, w, h) => { g.beginPath(); g.moveTo(cx - w / 2, y0); g.lineTo(cx - w / 2, y0 + h * 0.6); g.quadraticCurveTo(cx - w / 2, y0 + h * 0.92, cx, y0 + h); g.quadraticCurveTo(cx + w / 2, y0 + h * 0.92, cx + w / 2, y0 + h * 0.6); g.lineTo(cx + w / 2, y0); g.closePath(); g.fill(); };
const paintRangWall = (arches, { lower = true } = {}) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.brick, 0.1), P2.shade(C.brick, -0.1), 0.4); P.felt(0.55);
  P.marks('brick', { color: P2.shade(C.brick, -0.35), alpha: 0.35, size: 0.1 });
  P.layer((g) => { g.fillStyle = C.lime; D.rect(g, box.x0 - 0.1, -0.05, box.w + 0.2, lower ? 0.5 : 0.3); D.rect(g, box.x0 - 0.1, box.h - 0.42, box.w + 0.2, 0.42); }, C.lime, { lip: 0.8 });
  P.layer((g) => { g.fillStyle = P2.shade(C.brick, -0.18); D.rect(g, box.x0 - 0.1, box.h - 0.6, box.w + 0.2, 0.16); for (let x = box.x0 + 0.15; x < box.x1; x += 0.42) D.rect(g, x, box.h - 0.35, 0.2, 0.22); }, C.brick, { lip: 0.6 });
  if (arches > 0) {
    const sp = box.w / arches, aw = Math.min(sp * 0.62, 1.3), ah = box.h * (lower ? 0.6 : 0.55), y0 = lower ? 0.5 : 0.3;
    P.layer((g) => { g.fillStyle = C.lime; for (let i = 0; i < arches; i++) pointedArch(g, box.x0 + sp * (i + 0.5), y0, aw + 0.3, ah + 0.22); }, C.lime, { lip: 0.8 });
    P.layer((g) => { g.fillStyle = '#3a1f16'; for (let i = 0; i < arches; i++) pointedArch(g, box.x0 + sp * (i + 0.5), y0, aw, ah); }, '#3a1f16', { lip: 0, shade: 0, shadow: 1.2 });
  }
  P.innerShade(P2.shade(C.brick, -0.55), { alpha: 0.25, blurPx: 9 });
};
const paintRangLid = (P) => { P.gradient(P2.shade(C.brickLight, 0.08), P2.shade(C.brickLight, -0.08), 0.5); P.marks('brick', { color: P2.shade(C.brick, -0.3), alpha: 0.35, size: 0.14 }); };

// ---- the kinds (maker(r) -> [pts, paint]) ---------------------------------------------------------------------------
const K = {
  // areca (tamul) palms (states/assam-pieces.js)
  areca: (r) => AP.arecaPiece(r, { h: 8.8 + r() * 2.2 }),
  banana: (r) => { const s = 0.95 + r() * 0.25; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#8a9a52'); D.rect(g, -0.3 * s, 0, 0.6 * s, 2.5 * s, 0.1);
    for (let k = 0; k < 7; k++) { const a = Math.PI * (0.1 + 0.8 * k / 6) + (r() - 0.5) * 0.15; g.fillStyle = ink(k % 2 ? C.banana : C.bananaLight); P2.fillLeaf(g, 0, 2.4 * s, 2.6 * s, a, 0.36); }
    g.fillStyle = ink(P2.shade(C.banana, -0.3), 'print'); for (let k = 0; k < 7; k++) { const a = Math.PI * (0.1 + 0.8 * k / 6); D.rect(g, Math.cos(a) * 1.2 * s - 0.03, 2.4 * s + Math.sin(a) * 1.2 * s, 0.07, 0.07); }
    g.fillStyle = ink(C.bud2); D.ell(g, 0.5 * s, 1.95 * s, 0.24, 0.36);
    g.fillStyle = ink('#c9c36a'); for (let k = 0; k < 4; k++) D.ell(g, 0.42 * s + k * 0.06, 2.3 * s + k * 0.13, 0.2, 0.09, 0.4);
  }, { w: 6.0 * s, h: 5.2 * s, name: 'banana' }); },
  // silk cotton (simul): a tall straight grey trunk with whorls of level branches, sparse crowns, red flowers
  silkCotton: (r) => { const h = 10.5 + r() * 1.5, lean = (r() - 0.5) * 0.4; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#8f8a80'); P2.fillLimb(g, 0, 0, lean * 0.3, h * 0.5, lean, h * 0.95, 0.5, 0.18); D.ell(g, 0, 0.36, 0.9, 0.35);
    const tiers = [];
    for (let i = 0; i < 4; i++) {
      const y = h * (0.42 + i * 0.17), L = 3.0 - i * 0.55, xc = lean * (y / h);
      g.fillStyle = ink('#7a756c'); for (const s of [-1, 1]) P2.fillLimb(g, xc, y, xc + s * L * 0.5, y + 0.3, xc + s * L, y + 0.55, 0.17, 0.08);
      tiers.push([xc, y, L]);
    }
    for (const [xc, y, L] of tiers) {
      g.fillStyle = ink('#557a40'); for (let q = 0; q < 5; q++) D.ell(g, xc + (q / 4 - 0.5) * L * 1.5, y + 0.75 + Math.sin(q * 2.1) * 0.2, L * 0.36 + 0.45, 0.62 + r() * 0.15);
      g.fillStyle = ink('#7f9e52'); for (let q = 0; q < 4; q++) D.ell(g, xc + (q / 3 - 0.5) * L * 1.2, y + 1.05 + Math.cos(q * 1.7) * 0.12, L * 0.22 + 0.3, 0.36);
    }
    g.fillStyle = ink('#557a40'); for (let q = 0; q < 3; q++) D.ell(g, lean + (q - 1) * 0.6, h * 0.95 + (q === 1 ? 0.3 : 0), 0.6, 0.48);
    g.fillStyle = ink('#c8463a', 'print'); for (const [xc, y, L] of tiers.slice(1)) for (const s of [-1, 1]) D.ell(g, xc + s * L * 0.7, y + 1.05, 0.15, 0.12);
    g.fillStyle = ink(P2.shade('#8f8a80', 0.25), 'print'); for (let k = 1; k < 6; k++) D.rect(g, lean * k / 7 - 0.18, h * k / 12, 0.36, 0.08);
  }, { w: 9.6, h: h + 2.0, name: 'silk cotton' }); },
  kash: (r) => { const w = 1.8 + r() * 0.8, n = 4 + Math.floor(r() * 3); return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.kashStem); D.ell(g, 0, 0.3, w * 0.4, 0.3);
    for (let k = 0; k < 7; k++) { const t = k / 6 - 0.5; P2.fillLeaf(g, t * 0.4, 0.15, 1.3 + r() * 0.5, Math.PI / 2 - t * 1.2, 0.11); }
    for (let k = 0; k < n; k++) {
      const t = n > 1 ? k / (n - 1) - 0.5 : 0, x = t * w, y = 2.0 + r() * 0.7 - Math.abs(t) * 0.7;
      g.fillStyle = ink(C.kashStem); P2.fillLimb(g, t * 0.3, 0.4, x * 0.6, y * 0.6, x, y, 0.09, 0.06);
      g.fillStyle = ink(k % 2 ? C.kash : '#ebe3d8'); P2.fillLeaf(g, x, y - 0.15, 1.6, Math.PI / 2 - t * 0.6, 0.15);
    }
  }, { w: w + 2.2, h: 4.6, name: 'kash grass' }); },
  charGrass: (r) => { const w = 2.2 + r() * 1.0; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#7f8a4a'); D.ell(g, 0, 0.29, w * 0.5, 0.28);
    for (let k = 0; k < 11; k++) { const t = k / 10 - 0.5; g.fillStyle = ink(k % 2 ? C.charGrass : '#c3c08a'); P2.fillLeaf(g, t * w * 0.6, 0.1, 1.0 + r() * 0.5, Math.PI / 2 - t * 1.5, 0.16); }
    for (let k = 0; k < 2; k++) { const x = (k - 0.5) * w * 0.3; g.fillStyle = ink(C.kashStem); P2.fillLimb(g, x * 0.3, 0.3, x * 0.7, 0.8, x, 1.1, 0.08, 0.06); g.fillStyle = ink(C.kash); P2.fillLeaf(g, x, 1.0, 0.8, Math.PI / 2 + (k - 0.5) * 0.5, 0.22); }
  }, { w: w + 3.2, h: 2.4, name: 'char grass' }); },
  elephantGrass: (r) => { const h = 4.0 + r() * 1.2, w = 2.6 + r() * 0.8, dk = r() < 0.4; return P2.drawnPiece((g, ink) => {
    const base = dk ? '#8f9150' : C.grass;
    g.fillStyle = ink(C.grassDeep); D.ell(g, 0, 0.35, w * 0.45, 0.35);
    const tips = [];
    for (const [tier, n, Lk, col] of [[0, 11, 1, P2.shade(base, -0.1)], [1, 9, 0.68, P2.shade(base, 0.12)]]) {
      for (let k = 0; k < n; k++) { const t = k / (n - 1) - 0.5, L = h * Lk * (0.75 + r() * 0.25), a = Math.PI / 2 - t * 1.25; g.fillStyle = ink(k % 2 ? col : P2.shade(col, 0.08)); P2.fillLeaf(g, t * w * 0.45, 0.1, L, a, 0.11); if (!tier && k % 3 === 0) tips.push([t * w * 0.45 + Math.cos(a) * L * 0.82, 0.1 + Math.sin(a) * L * 0.82, a]); }
    }
    for (const [x, y, a] of tips) { g.fillStyle = ink(C.plume); P2.fillLeaf(g, x - Math.cos(a) * 0.3, y - Math.sin(a) * 0.3, 1.1, a, 0.26); }
  }, { w: w + 6.5, h: h + 1.2, name: 'elephant grass' }); },
  deer: (r) => { const stag = r() < 0.6, f = r() < 0.5 ? 1 : -1; return P2.drawnPiece((g, ink) => {
    const X = (x) => x * f;
    g.fillStyle = ink('#5a3a22'); for (const x of [-0.6, -0.35, 0.45, 0.68]) D.rect(g, X(x) - 0.08, 0, 0.16, 0.95, 0.05);
    g.fillStyle = ink('#9a6a3e'); D.ell(g, 0, 1.15, 0.95, 0.42); P2.fillLimb(g, X(0.6), 1.25, X(0.85), 1.6, X(0.95), 1.9, 0.22, 0.15); D.ell(g, X(1.1), 1.95, 0.32, 0.18, f * -0.3);
    g.fillStyle = ink('#d8c39a'); D.ell(g, X(-0.05), 0.95, 0.7, 0.16); D.ell(g, X(-0.95), 1.3, 0.14, 0.18);
    if (stag) { g.fillStyle = ink('#6a4a2a'); P2.fillLimb(g, X(1.0), 2.05, X(0.9), 2.4, X(0.7), 2.6, 0.06, 0.05); P2.fillLimb(g, X(0.95), 2.3, X(1.15), 2.4, X(1.2), 2.55, 0.05, 0.04); }
    g.fillStyle = ink('#c9a77a', 'print'); for (let k = 0; k < 5; k++) D.ell(g, X(-0.5 + k * 0.22), 1.3 + (k % 2) * 0.1, 0.06, 0.06);
    g.fillStyle = ink('#1e1a14', 'print'); D.ell(g, X(1.18), 2.0, 0.05, 0.05);
  }, { w: 3.2, h: 2.9, name: 'hog deer' }); },
  cattle: (r) => { const col = ['#b07a4a', '#e6dfcc', '#6a5444', '#c9a06a'][Math.floor(r() * 4)], f = r() < 0.5 ? 1 : -1; return P2.drawnPiece((g, ink) => {
    const X = (x) => x * f;
    g.fillStyle = ink(P2.shade(col, -0.25)); for (const x of [-0.8, -0.5, 0.55, 0.8]) D.rect(g, X(x) - 0.1, 0, 0.2, 0.9, 0.05);
    g.fillStyle = ink(col); D.ell(g, 0, 1.15, 1.1, 0.5); D.ell(g, X(0.7), 1.6, 0.3, 0.22); P2.fillLimb(g, X(0.95), 1.35, X(1.3), 1.2, X(1.45), 0.85, 0.3, 0.2);
    g.fillStyle = ink('#e9e0c8'); P2.fillLimb(g, X(1.3), 1.25, X(1.5), 1.5, X(1.4), 1.65, 0.06, 0.04);
    g.fillStyle = ink(P2.shade(col, 0.18), 'print'); D.ell(g, X(-0.3), 1.3, 0.38, 0.22);
    g.fillStyle = ink(C.red, 'print'); D.rect(g, X(1.0) - 0.05, 1.05, 0.12, 0.3);
    g.fillStyle = ink(P2.shade(col, -0.3)); P2.fillLimb(g, X(-1.05), 1.3, X(-1.2), 0.9, X(-1.15), 0.5, 0.06, 0.05);
  }, { w: 3.6, h: 2.2, name: 'cattle' }); },
  // a villager: a woman in mekhela sador (cream with a red border, a muga-gold sador across) or a man in white with a
  // red-and-white gamosa over the shoulder and a jaapi hat
  person: (r) => { const woman = r() < 0.55, f = r() < 0.5 ? 1 : -1, jaapi = !woman || r() < 0.3; return P2.drawnPiece((g, ink) => {
    const X = (x) => x * f;
    if (woman) {
      g.fillStyle = ink(C.cream); D.poly(g, [[-0.45, 0], [0.45, 0], [0.33, 1.35], [-0.33, 1.35]]);
      g.fillStyle = ink(C.red, 'print'); D.rect(g, -0.45, 0.06, 0.9, 0.16); for (let k = 0; k < 4; k++) D.ell(g, -0.3 + k * 0.2, 0.42, 0.05, 0.05);
      g.fillStyle = ink(r() < 0.5 ? C.red : '#2f6a7a'); D.rect(g, -0.3, 1.3, 0.6, 0.55, 0.08);
      g.fillStyle = ink(C.muga); D.poly(g, [[X(-0.36), 1.85], [X(0.1), 1.9], [X(0.4), 0.95], [X(0.12), 0.9]]);
      g.fillStyle = ink(C.red, 'print'); D.poly(g, [[X(0.3), 1.0], [X(0.4), 0.95], [X(0.36), 1.12]]);
    } else {
      g.fillStyle = ink('#ece6d6'); D.poly(g, [[-0.38, 0], [0.38, 0], [0.32, 1.85], [-0.32, 1.85]]);
      g.fillStyle = ink(C.cream); D.poly(g, [[X(-0.36), 1.85], [X(0.05), 1.9], [X(0.3), 1.0], [X(0.05), 0.95]]);
      g.fillStyle = ink(C.red, 'print'); D.poly(g, [[X(0.2), 1.05], [X(0.32), 1.0], [X(0.28), 1.2], [X(0.16), 1.25]]); D.rect(g, -0.38, 0.9, 0.76, 0.08);
    }
    g.fillStyle = ink(C.skin); D.ell(g, 0, 2.12, 0.25, 0.28); P2.fillLimb(g, X(0.3), 1.75, X(0.5), 1.3, X(0.55), 0.95, 0.1, 0.09);
    if (jaapi) { g.fillStyle = ink('#c9a24a'); D.poly(g, [[-0.75, 2.28], [0.75, 2.28], [0, 2.75]]); g.fillStyle = ink(C.red, 'print'); D.rect(g, -0.42, 2.34, 0.84, 0.08); g.fillStyle = ink('#2f6a3a', 'print'); D.ell(g, 0, 2.5, 0.1, 0.08); }
    else { g.fillStyle = ink(C.hair); D.ell(g, X(-0.12), 2.28, 0.26, 0.18); D.ell(g, X(-0.3), 2.1, 0.14, 0.14); }
  }, { w: 1.9, h: 2.9, name: 'villager' }); },
  fence: (r) => { const w = 4.0 + r() * 1.0; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.bambooDeep); for (let x = -w / 2; x <= w / 2 + 0.01; x += w / 4) D.rect(g, x - 0.09, 0, 0.18, 1.35);
    g.fillStyle = ink(C.bamboo); D.rect(g, -w / 2, 0.45, w, 0.13); D.rect(g, -w / 2, 1.0, w, 0.13);
    g.fillStyle = ink(P2.shade(C.bamboo, 0.12)); for (let x = -w / 2 + 0.2; x < w / 2 - 0.3; x += 0.5) P2.fillLimb(g, x, 0.2, x + 0.25, 0.7, x + 0.45, 1.15, 0.07, 0.07);
  }, { w: w + 0.4, h: 1.5, name: 'bamboo fence' }); },
  haystack: (r) => { const h = 2.4 + r() * 0.5; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#7a5a34'); D.rect(g, -0.07, 0, 0.14, h + 0.5);
    g.fillStyle = ink('#c9a85a'); g.beginPath(); g.moveTo(-1.0, 0.2); g.quadraticCurveTo(-1.15, h * 0.75, 0, h + 0.1); g.quadraticCurveTo(1.15, h * 0.75, 1.0, 0.2); g.closePath(); g.fill();
    g.fillStyle = ink('#ddc27a'); for (let k = 0; k < 3; k++) D.ell(g, 0, 0.5 + k * h * 0.27, 0.95 - k * 0.22, 0.16);
    g.fillStyle = ink('#9a7a3a', 'print'); for (let k = 0; k < 7; k++) D.rect(g, -0.7 + k * 0.22, 0.4, 0.06, h * 0.5);
  }, { w: 2.6, h: h + 0.7, name: 'haystack' }); },
  // a river dolphin (xihu) arching out of the water: a grey back in a ring of pale splash
  dolphin: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#c9d3cb'); D.ell(g, 0, 0.21, 1.3, 0.2);
    g.fillStyle = ink('#7f8a86'); g.beginPath(); g.moveTo(-0.95, 0.15); g.quadraticCurveTo(-0.2, 1.4, 0.95, 0.3); g.lineTo(0.75, 0.15); g.quadraticCurveTo(-0.15, 0.95, -0.65, 0.15); g.closePath(); g.fill();
    g.fillStyle = ink('#9aa49f'); P2.fillLimb(g, -0.2, 0.62, -0.1, 0.95, 0.08, 0.9, 0.13, 0.05);
    g.fillStyle = ink(C.foam); D.ell(g, -0.95, 0.27, 0.3, 0.14); D.ell(g, 0.95, 0.28, 0.26, 0.13);
  }, { w: 2.8, h: 1.4, name: 'river dolphin' }),
  egret: (r) => { const stoop = r() < 0.4; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#4a4030'); D.rect(g, -0.1, 0, 0.07, 0.55); D.rect(g, 0.06, 0, 0.07, 0.55);
    g.fillStyle = ink(C.egret); D.ell(g, 0, 0.8, 0.42, 0.26, 0.25);
    if (stoop) { P2.fillLimb(g, 0.3, 0.85, 0.55, 0.9, 0.62, 0.62, 0.1, 0.07); D.ell(g, 0.62, 0.55, 0.13, 0.09); g.fillStyle = ink('#e8b83a'); D.poly(g, [[0.66, 0.5], [0.82, 0.22], [0.58, 0.5]]); }
    else { P2.fillLimb(g, 0.3, 0.9, 0.42, 1.2, 0.36, 1.45, 0.1, 0.07); D.ell(g, 0.42, 1.48, 0.14, 0.1); g.fillStyle = ink('#e8b83a'); D.poly(g, [[0.5, 1.5], [0.85, 1.44], [0.52, 1.43]]); }
  }, { w: 1.9, h: 1.7, name: 'egret' }); },
  hyacinth: (r) => [P2.roughen(mound(r, 2.4, 0.8, 6, 0.2), r), (P) => { P.gradient(P2.shade('#4f8050', 0.1), P2.shade('#4f8050', -0.12), 0.5); P.layer((g) => { for (let k = 0; k < 5; k++) flower(g, P.box.x0 + P.box.w * (0.12 + k * 0.19), 0.55, 0.14, C.hyacinth, '#e9c94a'); }, C.hyacinth, { lip: 0.6 }); }],
  shrub: (r) => [P2.roughen(mound(r, 2.4 + r() * 0.6, 1.5, 8, 0.12), r), paintBush('#4a7438', '#6c9446', { flowers: r() < 0.4 ? '#d23a3a' : null })],
  gamosaLine: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.bambooDeep); D.rect(g, -1.7, 0, 0.16, 2.4); D.rect(g, 1.54, 0, 0.16, 2.4); D.rect(g, -1.7, 2.2, 3.4, 0.12);
    for (const [x, w] of [[-1.4, 1.2], [0.05, 1.2]]) { g.fillStyle = ink(C.cream); D.rect(g, x, 0.95, w, 1.3, 0.02); g.fillStyle = ink(C.red, 'print'); D.rect(g, x, 0.95, w, 0.18); D.rect(g, x, 1.78, w, 0.09); for (let k = 0; k < 3; k++) D.poly(g, [[x + 0.2 + k * 0.33, 1.4], [x + 0.32 + k * 0.33, 1.54], [x + 0.44 + k * 0.33, 1.4], [x + 0.32 + k * 0.33, 1.26]]); }
  }, { w: 3.6, h: 2.5, name: 'gamosa line' }),
};

// ---- constructions --------------------------------------------------------------------------------------------------
const woodPaint = (P) => { P.gradient(P2.shade(C.bambooDeep, 0.18), P2.shade(C.bambooDeep, -0.1), 0.5); P.marks('hatch', { color: P2.shade(C.bambooDeep, -0.4), alpha: 0.4, size: 0.05, angle: 1.5 }); };
// a bamboo stilt house (chang ghar): a thatched box fold raised on a front and a back card of stilts, a ladder
function changGhar(W, x, z, i, { yawK = 0, small = false } = {}) {
  const { H } = W, k = small ? 0.72 : 1, dims = { w: (5.0 + (i % 2) * 0.8) * k, d: 3.2 * k, wallH: 2.0 * k, roofH: 2.0 * k }, lift = 1.7 * k;
  const house = boxFold({ ...dims, overhang: 0.4, paper: H.paper, seed: 4500 + i * 17, print: H.cardOpts(x, z),
    paints: { front: paintWeave(i % 2 ? '#d8c48a' : '#cdb57a', { door: true, gamosa: i % 3 !== 2 }), gable: paintWeave('#c9b278', { gamosa: false }), roof: i % 3 === 1 ? paintTin(C.tinGrey) : paintThatch } });
  house.position.y = lift;
  const posts = (w) => P2.fromDrawing((g) => { const n = 5; for (let q = 0; q <= n; q++) D.rect(g, -w / 2 + q * (w - 0.26) / n, 0, 0.26, lift + 0.1); D.rect(g, -w / 2, lift - 0.28, w, 0.28); }, { w: w + 0.2, h: lift + 0.2, name: 'stilts' });
  const front = W.card(posts(dims.w), woodPaint, 4600 + i); front.position.z = 0.1;
  const back = W.card(posts(dims.w), woodPaint, 4610 + i); back.position.z = -dims.d + 0.1;
  const ladder = W.card(P2.fromDrawing((g) => { D.rect(g, -0.36, 0, 0.14, lift + 0.3); D.rect(g, 0.22, 0, 0.14, lift + 0.3); for (let q = 0; q < 4; q++) D.rect(g, -0.36, 0.25 + q * 0.4 * k, 0.72, 0.12); }, { w: 0.85, h: lift + 0.4, name: 'ladder' }), woodPaint, 4620 + i);
  ladder.position.set(-dims.w * 0.25, 0, 0.7); ladder.rotation.x = -0.35;
  const g = new H.THREE.Group(); g.add(back, house, front, ladder);
  g.userData.follow = (p) => house.userData.follow(p);
  return W.node(g, x, z, { height: dims.wallH + dims.roofH + lift, yaw: W.yawFor(x, z) + yawK, solid: 2.8 * k });
}
// a village hut on the ground: woven bamboo walls, thatch or tin
function hut(W, x, z, i) {
  const { H } = W, dims = { w: 4.0 + (i % 3) * 0.4, d: 3.0, wallH: 1.7, roofH: 1.6 };
  const roof = [paintThatch, paintTin(C.tinGrey), paintThatch, paintTin('#9a5a40')][i % 4];
  const house = boxFold({ ...dims, overhang: 0.45, paper: H.paper, seed: 5100 + i * 13, print: H.cardOpts(x, z),
    paints: { front: paintWeave(['#d8c48a', '#cdb57a', '#e0cf9a'][i % 3], { door: true, gamosa: i % 2 === 0 }), gable: paintWeave('#c9b278', { gamosa: false }), roof } });
  return W.node(house, x, z, { height: dims.wallH + dims.roofH, yaw: W.yawFor(x, z) + ((i % 2) - 0.5) * 0.4, solid: 2.4 });
}
// a slice of Rang Ghar's inverted-boat roof: a barrel vault along the front, its two ends sweeping up into horns that
// carry the stone makara heads (only the front and back slices get the heads)
function roofSlicePts(L, hc, k, heads) {
  const hl = L / 2, top = [], n = 40;
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = -hl + t * L, u = Math.abs(x) / hl;
    const vault = hc * k * Math.sqrt(Math.max(0, 1 - (u * 0.92) ** 2)) + 0.4;
    const horn = 1.9 * smooth(0.6, 1.0, u) ** 2;
    top.push([x * (1 + 0.04 * smooth(0.8, 1, u)), vault + horn]);
  }
  const pts = [[hl - 0.7, 0], [hl - 0.25, 0.35], ...top.reverse().map(([x, y]) => [x, y]), [-hl + 0.25, 0.35], [-hl + 0.7, 0]];
  if (!heads) return pts;
  return P2.fromDrawing((g) => { D.poly(g, pts); for (const s of [-1, 1]) { D.ell(g, s * (hl + 0.05), 2.35, 0.42, 0.3, s * 0.4); D.ell(g, s * (hl + 0.32), 2.25, 0.3, 0.16, s * 0.2); } }, { w: L + 1.8, h: hc + 3.2, name: 'rang ghar roof' });
}
const paintRoofSlice = (k, heads, hl) => (P) => {
  const { box } = P, col = P2.shade(C.roof, 0.05 * k);
  P.gradient(P2.shade(col, 0.14), P2.shade(col, -0.12), 0.5); P.felt(0.55);
  for (let j = 0; j < 4; j++) P.layer((g) => { g.fillStyle = P2.shade(col, j % 2 ? -0.1 : 0.06); D.rect(g, box.x0, 0.25 + j * 0.42, box.w, 0.22); }, col, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = C.lime; D.rect(g, box.x0, 0, box.w, 0.2); }, C.lime, { lip: 0.7 });
  if (heads) P.layer((g) => { g.fillStyle = C.stone; for (const s of [-1, 1]) { D.ell(g, s * (hl + 0.05), 2.35, 0.42, 0.3, s * 0.4); D.ell(g, s * (hl + 0.32), 2.25, 0.3, 0.16, s * 0.2); } }, C.stone, { lip: 0.8 });
  if (heads) P.draw((g) => { g.fillStyle = '#2a2418'; for (const s of [-1, 1]) { D.ell(g, s * (hl - 0.05), 2.45, 0.08, 0.08); D.rect(g, s > 0 ? hl + 0.05 : -hl - 0.5, 2.2, 0.45, 0.05); } });
  P.innerShade(P2.shade(col, -0.55), { alpha: 0.3, blurPx: 9 });
};
// Rang Ghar: an arcaded lower storey (a prism fold), a smaller upper storey on its lid, and on that a vault of five
// roof slices (each folds up last); a flight of steps in front
function rangGhar(W, x, z) {
  const { H } = W, THREE = H.THREE;
  const rect = (w, d) => [[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]];
  const LW = 10.5, LD = 6.0, LH = 3.0, UW = 7.6, UD = 4.2, UH = 2.4;
  const lower = prismFold(rect(LW, LD), { h: LH, roof: 'flat', center: true, paper: H.paper, seed: 4701, print: H.cardOpts(x, z),
    paints: { wall: [paintRangWall(5), paintRangWall(3), paintRangWall(5), paintRangWall(3)], roof: paintRangLid } });
  const upper = prismFold(rect(UW, UD), { h: UH, roof: 'flat', center: true, paper: H.paper, seed: 4711, print: H.cardOpts(x, z),
    paints: { wall: [paintRangWall(4, { lower: false }), paintRangWall(2, { lower: false }), paintRangWall(4, { lower: false }), paintRangWall(2, { lower: false })], roof: paintRangLid } });
  lower.userData.top.add(upper);
  const slices = [], n = 5, RL = UW + 0.6;
  for (let k = 0; k < n; k++) {
    const d = -UD / 2 + 0.35 + k * (UD - 0.7) / (n - 1), kk = Math.sqrt(Math.max(0.2, 1 - (d / (UD / 2 + 0.3)) ** 2)), heads = k === n - 1 || k === 0;
    const card = W.card(roofSlicePts(RL, 2.3, kk, heads), paintRoofSlice(k, heads, RL / 2), 4720 + k);
    const pv = new THREE.Group(); pv.position.set(0, 0.02 + k * 0.012, d); pv.add(card); upper.userData.top.add(pv); slices.push(pv);
  }
  const steps = W.card(P2.fromDrawing((g) => { for (let k = 0; k < 5; k++) D.rect(g, -1.3 + k * 0.05, k * 0.5, 2.6 - k * 0.1, 0.55); }, { w: 2.8, h: 2.7, name: 'steps' }),
    (P) => { P.gradient(C.lime, P2.shade(C.lime, -0.15), 0.5); P.layer((g) => { g.fillStyle = P2.shade(C.lime, -0.22); for (let k = 0; k < 5; k++) D.rect(g, -1.3, k * 0.5 + 0.38, 2.6, 0.1); }, C.lime, { lip: 0.5 }); }, 4730);
  steps.position.set(0, 0, LD / 2 + 1.0); steps.rotation.x = -0.6;
  const g = new THREE.Group(); g.add(lower, steps);
  const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  g.userData.follow = (p) => {
    lower.userData.follow(p); upper.userData.follow(sm(0.15, 1, p));
    const e = sm(0.7, 1, p); for (const s of slices) s.rotation.x = -(Math.PI / 2) * (1 - e);
  };
  return W.node(g, x, z, { height: LH + UH + 4.6, yaw: W.yawFor(x, z) + 0.12, solid: 5.2 });
}

// ---- module ---------------------------------------------------------------------------------------------------------
const sideX = (W, s, z, off) => (s < 0 ? leftEdge(W, z) - off : rightEdge(W, z) + off);

export default {
  id: 'assam', name: 'Assam', short: 'Assam',
  line: 'Over the braided Brahmaputra, between namghar villages and Kaziranga’s rhinos, to the Ahom pavilion, Rang Ghar.',
  town: 'Guwahati',
  stamp: { color: '#3f7a4a', svg: '<svg viewBox="0 0 20 24"><path d="M3 21h14v-2H3z" fill="#f4ead2"/><path d="M5 19v-5h10v5z" fill="#f4ead2"/><path d="M2 9c3 3 13 3 16 0l-1 4H3z" fill="#f4ead2"/><path d="M6 14V12h8v2" fill="#f4ead2"/></svg>' },
  ground: C.ground, wash: C.wash,
  light: { key: '#ffe2b0', ki: 2.5, fill: '#d4dfca', fi: 1.0, sky: '#eef2e0', skyG: '#8ea07a', si: 0.52, leak: '#3f5a38',
    post: { haze: '#cfdacb', hazeStart: 26, hazeEnd: 80, hazeAmount: 0.42, shadowTint: '#1d3020', aoTint: '#2a3c20', greenDesat: 0.12, saturation: 0.96, exposure: 0.84 } },
  alt: 8.6,
  thread: [{ z: RANG.z + 2, w: 9 }],

  paintGround(t, W, span) {
    const { g, ppu, X, Z, rnd, torn, ribbon, drifts, water } = t;
    const z0 = span.zFar - 4, z1 = span.zNear + 4, L = (z) => lx(W, z);
    chars(W, span);
    // the paddy: fields in a grid of earth bunds that follows the land's gentle curves; fresh green, some flooded
    // seedbeds (silvery), seedling rows printed in each
    { g.fillStyle = C.bund; g.fillRect(X(-60), Z(z1), X(60) - X(-60), Z(z0) - Z(z1));
      let k = 0;
      for (let zr = z1; zr > z0; k++) {
        const rh = 2.5 + rnd() * 1.1, off = (x, zz) => 0.9 * Math.sin(x * 0.07 + zz * 0.05 + k * 0.6);
        for (let x = -56; x < 56;) {
          const cw = 3.3 + rnd() * 1.8, i = 0.13;
          const q = [[x + i, zr - i + off(x, zr)], [x + cw - i, zr - i + off(x + cw, zr)], [x + cw - i, zr - rh + i + off(x + cw, zr - rh)], [x + i, zr - rh + i + off(x, zr - rh)]];
          const u = rnd(); g.fillStyle = u < 0.14 ? C.flooded : C.paddy[Math.floor(rnd() * 4)];
          g.beginPath(); q.forEach(([px, pz], j) => (j ? g.lineTo(X(px), Z(pz)) : g.moveTo(X(px), Z(pz)))); g.closePath(); g.fill();
          g.strokeStyle = P2.rgba(u < 0.14 ? '#8fa490' : C.seedling, 0.3); g.lineWidth = 0.08 * ppu;
          for (let s = x + 0.45; s < x + cw - 0.3; s += 0.45) { g.beginPath(); g.moveTo(X(s), Z(zr - 0.3 + off(s, zr))); g.lineTo(X(s), Z(zr - rh + 0.3 + off(s, zr - rh))); g.stroke(); }
          x += cw;
        }
        zr -= rh;
      } }
    // the homestead islands: a round patch of deep shade (the tree island) with a beaten-earth yard
    for (const [s, z, off] of homes()) {
      const x = sideX(W, s, z, off), r = 4.6, pts = Array.from({ length: 22 }, (_, i) => { const a = i / 22 * Math.PI * 2; return [x + Math.cos(a) * r * (1 + 0.1 * Math.sin(a * 3 + z)), z + Math.sin(a) * r * 0.85]; });
      torn(pts, '#7f9a5c'); torn(pts.map(([px, pz]) => [x + (px - x) * 0.45, z + 0.4 + (pz - z) * 0.45]), '#cdb98a');
    }
    // the hills' feet: forest floor
    for (const [s, z, off, w] of hills()) {
      const x = sideX(W, s, z, off), pts = Array.from({ length: 20 }, (_, i) => { const a = i / 20 * Math.PI * 2; return [x + Math.cos(a) * w * 0.62, z + Math.sin(a) * 4.2]; });
      torn(pts, '#7e9a66');
    }
    // Kaziranga: tawny-green grassland along the right bank, tufts, darker drifts, the beel with water hyacinth
    { const Lp = [], Rp = [];
      for (let z = KAZ.z0 + 2; z >= KAZ.z1 - 2; z -= 0.8) { const taper = Math.min(1, (KAZ.z0 + 2 - z) / 4, (z - KAZ.z1 + 2) / 4); Lp.push([rightEdge(W, z) + 0.3, z]); Rp.push([rightEdge(W, z) + 0.3 + taper * (18 + 2 * Math.sin(z * 0.2)), z]); }
      torn([...Lp, ...Rp.reverse()], C.kaz);
      for (let q = 0; q < 14; q++) { const z = KAZ.z1 + 3 + rnd() * (KAZ.z0 - KAZ.z1 - 6), x = rightEdge(W, z) + 3 + rnd() * 12; torn(Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2; return [x + Math.cos(a) * (1.5 + rnd()), z + Math.sin(a) * (1 + rnd() * 0.6)]; }), P2.rgba('#a3a36a', 0.85)); }
      for (let q = 0; q < 2200; q++) { const z = KAZ.z1 + rnd() * (KAZ.z0 - KAZ.z1), x = rightEdge(W, z) + 0.8 + rnd() * 16; g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.grassDeep : '#d8cf98', 0.55); g.lineWidth = 0.08 * ppu; g.beginPath(); g.moveTo(X(x), Z(z)); g.lineTo(X(x) + (rnd() - 0.5) * 6, Z(z) - 0.5 * ppu); g.stroke(); }
      const bx = rightEdge(W, BEEL.z) + BEEL.off;
      const pts = Array.from({ length: 28 }, (_, i) => { const a = i / 28 * Math.PI * 2, kk = 1 + 0.12 * Math.sin(a * 3 + 1); return [bx + Math.cos(a) * BEEL.rx * kk, BEEL.z + Math.sin(a) * BEEL.rz * kk]; });
      water(pts, { colors: ['#8fa39a', '#73897f'], rim: '#cfc596' });
      for (let q = 0; q < 22; q++) { const a = rnd() * 6.28, rr = 0.55 + rnd() * 0.4, x = bx + Math.cos(a) * BEEL.rx * rr, z = BEEL.z + Math.sin(a) * BEEL.rz * rr; g.fillStyle = '#4f8050'; g.beginPath(); g.arc(X(x), Z(z), 0.35 * ppu, 0, 7); g.fill(); if (q % 2) { g.fillStyle = C.hyacinth; g.beginPath(); g.arc(X(x) + 3, Z(z) - 3, 0.14 * ppu, 0, 7); g.fill(); } } }
    // Rang Ghar's lawn, the namghars' swept yards, the red earth roads through the batsoras to their fronts
    { const gx = leftEdge(W, RANG.z) - RANG.off;
      torn(Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return [gx + Math.cos(a) * 8.5 * (1 + 0.05 * Math.sin(a * 5)), RANG.z + Math.sin(a) * 7]; }), '#a3bf78');
      for (let q = 0; q < 12; q++) { g.strokeStyle = P2.rgba('#8bae62', 0.5); g.lineWidth = 0.35 * ppu; g.beginPath(); g.moveTo(X(gx - 7.5), Z(RANG.z - 5.5 + q)); g.lineTo(X(gx + 7.5), Z(RANG.z - 5.5 + q)); g.stroke(); } }
    const blob = (x, z, rx, rz, n = 24) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [x + Math.cos(a) * rx * (1 + 0.06 * Math.sin(a * 4 + z)), z + Math.sin(a) * rz * (1 + 0.05 * Math.cos(a * 3 + x))]; });
    const road = (pts, w) => {
      torn(t.bandOf(pts, w), AP.C.road);
      const r = P2.rng(4417); g.fillStyle = P2.rgba(AP.C.roadLight, 0.5);
      for (let k = 1; k < pts.length; k++) for (let q = 0; q < 40; q++) { const u = r(), x = pts[k - 1][0] + (pts[k][0] - pts[k - 1][0]) * u + (r() - 0.5) * w * 0.7, z = pts[k - 1][1] + (pts[k][1] - pts[k - 1][1]) * u; g.beginPath(); g.arc(X(x), Z(z), 0.06 * ppu, 0, 7); g.fill(); }
    };
    { const bx = leftEdge(W, VILLAGE.bz) - VILLAGE.boff, nx = leftEdge(W, VILLAGE.nz) - VILLAGE.noff, nz = VILLAGE.nz;
      torn(blob(nx, nz - 4.5, 6.8, 7.5), C.yard); torn(blob(bx, VILLAGE.bz - 2.4, 8.6, 5.0), '#cdbf98');
      road([[bx + 0.6, VILLAGE.bz + 5.5], [bx, VILLAGE.bz + 1], [bx - 0.2, VILLAGE.bz - 4], [(bx + nx) / 2 + 0.4, (VILLAGE.bz + nz) / 2 - 1.5], [nx, nz + 1.6]], 2.1); }
    { const bx = leftEdge(W, VNAM.bz) - VNAM.boff, nx = leftEdge(W, VNAM.z) - VNAM.off;
      torn(blob(nx, VNAM.z - 4.5, 4.6, 7.0), C.yard);
      road([[bx + 0.4, VNAM.bz + 3.5], [bx, VNAM.bz], [(bx + nx) / 2, (VNAM.bz + VNAM.z) / 2], [nx, VNAM.z + 1.0]], 1.5); }
    // the tea garden: contour rows of hedges printed round the patch on the right bank, a red earth path along it
    { const tx = rightEdge(W, TEA.z) + TEA.off;
      AP.teaGround(t, tx + 1.5, TEA.z - 1, { w: 24, d: 15 });
      road([[tx - 9, TEA.z + 4.6], [tx - 2, TEA.z + 3.2], [tx + 5, TEA.z + 4.2], [tx + 12, TEA.z + 2.6]], 0.9); }
    // the Brahmaputra: a pale sandy bank, the silty grey-green water, braided deeper channels (one under the lane:
    // the leading line), big sand chars, some capped with grass, ripple marks between them
    const bankPts = [], waterPts = [];
    { const Lb = [], Rb = [], Lw = [], Rw = [];
      for (let z = z0; z <= z1; z += 0.5) { Lb.push([leftEdge(W, z) - 1.4 - 0.4 * Math.sin(z * 0.7), z]); Rb.push([rightEdge(W, z) + 1.3 + 0.4 * Math.sin(z * 0.6 + 1), z]); Lw.push([leftEdge(W, z), z]); Rw.push([rightEdge(W, z), z]); }
      bankPts.push(...Lb, ...Rb.reverse()); waterPts.push(...Lw, ...Rw.reverse()); }
    torn(bankPts, C.bank);
    torn(waterPts, C.water, 'rgba(250,246,232,0.5)');
    ribbon(L, 2.6, P2.rgba(C.channel, 0.5), z0, z1, 0.4);
    for (const [ph, amp, w] of [[0.6, 0.55, 1.6], [2.9, 0.7, 1.3], [4.4, 0.45, 1.1]]) ribbon((z) => L(z) + amp * (Math.sin(z * 0.09 + ph) > 0 ? RIV.hwR(z) : RIV.hwL(z)) * Math.sin(z * 0.09 + ph), w, P2.rgba(C.channel, 0.4), z0, z1, 0.6);
    for (const c of CHARS) {
      const pts = [];
      for (let q = 0; q < 26; q++) { const a = q / 26 * Math.PI * 2, zz = c.z + Math.cos(a) * c.l; pts.push([L(zz) + c.u + Math.sin(a) * c.w * (1 + 0.14 * Math.sin(a * 3 + c.ph)) * (0.75 + 0.25 * Math.abs(Math.sin(a))), zz]); }
      torn(pts, C.char, 'rgba(255,252,240,0.75)');
      // wet sand along the char's water side, and a green cap on the bigger ones
      torn(pts.map(([x, z]) => [L(c.z) + c.u + (x - L(c.z) - c.u) * 0.82 + 0.15, c.z + (z - c.z) * 0.86]), P2.rgba('#d3ccb6', 0.6), 'rgba(0,0,0,0)');
      if (c.big || c.l > 4) torn(pts.map(([x, z]) => [L(c.z) + c.u + (x - L(c.z) - c.u) * 0.5, c.z + 0.4 + (z - c.z) * 0.6]), C.charGrass, 'rgba(240,236,210,0.6)');
    }
    for (let q = 0, n = Math.round(6 * (z1 - z0)); q < n; q++) {
      const z = z0 + rnd() * (z1 - z0), x = L(z) - RIV.hwL(z) + rnd() * (RIV.hwL(z) + RIV.hwR(z)), l = (0.6 + rnd() * 1.0) * ppu;
      if (charAt(W, x, z, 0.4)) continue;
      g.strokeStyle = q % 3 ? P2.rgba(C.foam, 0.6) : P2.rgba(C.channel, 0.55); g.lineWidth = 0.1 * ppu;
      g.beginPath(); g.moveTo(X(x), Z(z) - l / 2); g.quadraticCurveTo(X(x) - 0.12 * ppu, Z(z), X(x), Z(z) + l / 2); g.stroke();
    }
    drifts((x, y) => {
      if (rnd() < 0.8) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#5f7f44' : '#86a25a', 0.6); g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 3, y - 5 - rnd() * 5); g.stroke(); }
      else flower(g, x, y, 1.3, rnd() < 0.5 ? C.cream : '#e8c84a', null);
    }, { n: 16000 });
  },

  *build(W, span) {
    const { H, routeX } = W;
    const S = {};
    for (const [k, n, cross] of [['areca', 5, true], ['banana', 4, true], ['silkCotton', 4, true], ['kash', 6, false], ['charGrass', 4, false],
      ['elephantGrass', 6, false], ['deer', 4, false], ['cattle', 5, false], ['person', 6, false], ['fence', 4, false],
      ['haystack', 3, false], ['dolphin', 1, false], ['egret', 4, false], ['hyacinth', 3, false], ['shrub', 4, false], ['gamosaLine', 1, false]]) {
      S[k] = W.stamp(K[k], n, { cross, salt: 4400 + k.length * 13 + n }); yield;
    }
    // bamboo (three see-through planes a clump): five clumps printed once, every clump on the map a clone
    // of one of them (clones share the prints), turned and scaled
    const BAM = [];
    for (let k = 0; k < 5; k++) { BAM.push(AP.bambooGroup(W, { seed: 31 + k * 7, h: 11.5 + (k % 3) * 0.9 })); yield; }
    const bamboo = (x, z, { scale = 1 } = {}) => {
      const r = P2.rng(cellSeed(x, z, 4501)), inner = BAM[Math.floor(r() * BAM.length)].clone(), o = new W.H.THREE.Group(), s = 0.86 * scale;
      inner.scale.setScalar(s); inner.rotation.y = r() * Math.PI / 3; o.add(inner);
      return W.node(o, x, z, { height: 12.5 * s, yaw: 0, solid: 1.4 * s });
    };
    chars(W, span);
    const zIn = (z) => z < span.zNear - 3 && z > span.zFar + 3;
    const L = (z) => lx(W, z);
    const wet = (x, z) => x > leftEdge(W, z) - 0.6 && x < rightEdge(W, z) + 0.6;
    const land = (x, z, m = 0) => W.free(x, z, m) && !wet(x, z) && zIn(z);
    const crit = this._critters = [];
    const put = (k, x, z, o = {}) => (k === 'bambooClump' ? bamboo(x, z, o) : W.place(S[k], x, z, { r: P2.rng(cellSeed(x, z, 4499)), ...o }));
    const face = (x, z) => Math.atan2(routeX(z) - x, 39);   // a front turned toward the camera as it passes

    // the landmark: Rang Ghar on the left bank by the water, areca and bamboo round its lawn, visitors
    {
      const z = RANG.z, x = leftEdge(W, z) - RANG.off;
      const h = rangGhar(W, x, z);
      W.landmark({ x, z, hinge: h, burst: [C.red, C.cream, '#e8a628', '#5f9a4a'] });
      W.mark(x, z, 7.4); yield;
      for (const [dx, dz, k] of [[-7.4, 2.5, 'areca'], [-6.4, -4.2, 'bambooClump'], [6.8, -3.2, 'areca'], [-5.0, 5.0, 'shrub'], [3.6, 5.4, 'person'], [5.2, 4.6, 'person'], [-2.6, 5.6, 'shrub'], [-8.2, -1.2, 'banana']]) {
        const px = x + dx, pz = z + dz; if (!land(px, pz, -1)) continue;
        put(k, px, pz, { sway: k === 'areca' || k === 'bambooClump' ? 0.4 : 0 }); W.mark(px, pz, k === 'person' ? 0.6 : 1.4);
      }
      yield;
    }
    // the namghar village: the batsora over the red road (khol players on its plinths), the painted namghar front up
    // the road with its long hall behind, villagers on the road, bamboo and areca round the compound
    { const nx = leftEdge(W, VILLAGE.nz) - VILLAGE.noff, nz = VILLAGE.nz, bx = leftEdge(W, VILLAGE.bz) - VILLAGE.boff, bz = VILLAGE.bz;
      AP.namgharFront(W, nx, nz, { yaw: face(nx, nz) * 0.6, seed: 1, hallLong: VILLAGE.hall });
      for (let k = 0; k < 3; k++) W.mark(nx, nz - k * 4.2, 5.2);
      W.mark(nx + 1.2, nz + 4.6, 5.4);   // the view of the painted front stays open: nothing tall stands before it
      yield;
      AP.batsora(W, bx, bz, { yaw: face(bx, bz) * 0.5, scale: VILLAGE.bscale, seed: 2 });
      W.mark(bx, bz - 2.4, 7.4); W.mark(bx, (bz + nz) / 2, 2.0); W.mark(bx + 1, bz + 4.2, 4.6);
      yield;
      for (const [px, pz, k] of [[nx - 8.8, nz - 3.5, 'bambooClump'], [nx - 8.2, nz - 9.5, 'bambooClump'], [nx + 6.2, nz - 6, 'areca'], [nx - 7.2, nz + 3.2, 'areca'],
        [bx - 1.8, (bz + nz) / 2 + 1, 'person'], [bx + 1.6, (bz + nz) / 2 - 2, 'person'], [nx + 3.4, nz + 3.0, 'person'], [nx - 4.2, nz + 3.4, 'gamosaLine'],
        [bx - 9.4, bz - 1, 'bambooClump'], [bx - 8.6, bz + 4, 'banana'], [bx + 7.4, bz + 3.6, 'person'], [nx - 6.0, nz - 11.5, 'areca']]) {
        if (!land(px, pz, -1.2)) continue;
        put(k, px, pz, { sway: k === 'areca' ? 0.4 : 0 }); W.mark(px, pz, k === 'person' ? 0.6 : 1.3);
      }
      yield; }
    // the village namghar further down, with its own small batsora on the road to it and its areca palms
    { const nx = leftEdge(W, VNAM.z) - VNAM.off, bx = leftEdge(W, VNAM.bz) - VNAM.boff;
      AP.villageNamghar(W, nx, VNAM.z, { yaw: face(nx, VNAM.z) * 0.6, seed: 8 });
      for (let k = 0; k < 3; k++) W.mark(nx, VNAM.z - k * 4.4, 4.2);
      W.mark(nx + 1, VNAM.z + 3.6, 3.8);
      AP.batsora(W, bx, VNAM.bz, { yaw: face(bx, VNAM.bz) * 0.5, scale: VNAM.bscale, seed: 3 });
      W.mark(bx, VNAM.bz - 1.6, 5.0);
      for (const [px, pz, k] of [[nx - 6.4, VNAM.z - 9, 'bambooClump'], [bx - 6.8, VNAM.bz + 1.5, 'person'], [nx + 4.6, VNAM.z + 2.8, 'person'], [bx - 7.4, VNAM.bz - 3, 'banana']]) {
        if (!land(px, pz, -1.2)) continue;
        put(k, px, pz); W.mark(px, pz, k === 'person' ? 0.6 : 1.3);
      }
      yield; }
    // the tea garden on the right bank: hedge-row sails up the slope, albizia shade trees, pluckers
    { const tx = rightEdge(W, TEA.z) + TEA.off;
      AP.teaGarden(W, tx, TEA.z, { yaw: face(tx, TEA.z) * 0.5, seed: 4 });
      W.mark(tx, TEA.z - 2.2, 8.2); W.mark(tx - 7.6, TEA.z + 0.8, 2.4);
      yield; }
    // the homestead islands: a hut hidden in a ring of bamboo, areca and banana, a fence, a haystack, cattle, people
    for (const [i, [s, z, off]] of homes().entries()) {
      if (!zIn(z)) continue;
      const x = sideX(W, s, z, off), r = P2.rng(5000 + i * 7);
      if (W.free(x, z, 1)) { hut(W, x, z, i); W.mark(x, z, 2.4); }
      const ring = [['bambooClump', 3.6], ['areca', 3.8], ['banana', 3.4], ['bambooClump', 3.9], ['areca', 3.7], ['banana', 3.5]];
      ring.forEach(([k, rr], j) => {
        const a = -Math.PI * 0.95 + j * (Math.PI * 1.9 / (ring.length - 1)) + (r() - 0.5) * 0.3;   // round the back and sides
        const px = x + Math.cos(a) * rr * 1.1, pz = z - Math.abs(Math.sin(a)) * rr * 0.85 + (Math.cos(a) ** 2) * 0.8;
        if (!land(px, pz, -1.2)) return;
        put(k, px, pz, { sway: 0.5, scale: 0.9 + r() * 0.2 }); W.mark(px, pz, 1.0);
      });
      const extra = [['haystack', 'cattle', 'person'], ['fence', 'person', 'cattle'], ['cattle', 'haystack', 'gamosaLine'], ['person', 'fence', 'shrub']][i % 4];
      extra.forEach((k, j) => {
        const px = x + (j - 1) * 2.6 + (r() - 0.5), pz = z + 3.4 + r() * 0.8;
        if (!land(px, pz, -1.4)) return;
        const h = put(k, px, pz); W.mark(px, pz, 0.8); if (k === 'cattle') crit.push([h, 'graze']);
      });
      if (i % 3 === 0) yield;
    }
    yield;
    // the hills: low round forested sails beside the banks (3-4 deep, mist at their feet)
    for (const [s, z, off, w, hh] of hills()) {
      if (!zIn(z)) continue;
      const x = sideX(W, s, z, off), r = P2.rng(cellSeed(x, z, 49)), n = 3 + (r() < 0.5 ? 1 : 0);
      H.stack(x, z, Array.from({ length: n }, (_, k) => { const pts = sail(w * (1 - k * 0.08), hh * (1 - k * 0.2), { lean: (r() - 0.5) * 0.5, bumps: 1 + r(), r }); return { pts, paint: paintHill(k, n, pts), d: k * 1.2, dx: (r() - 0.5) * 2.2, yaw: (k - n / 2) * 0.05 }; }));
      W.mark(x, z, w * 0.45); yield;
    }
    // Kaziranga: rhinos and elephants near the water's edge (in the sharp band), elephant grass behind them, silk
    // cotton trees, hog deer, egrets, hyacinth on the beel
    {
      const kz = (z, off) => [rightEdge(W, z) + off, z];
      // rhinos (one hide, glued fold lips) and elephants (Asian, saddle cloth, mahout on most)
      for (const [i, [z, off, sc, f, graze, calf]] of [[6.5, 3.4, 1.5, 1, false], [-4.5, 3.2, 1.55, -1, true], [-2.8, 6.0, 1.5, -1, false, true], [-13.5, 3.0, 1.5, 1, true],
        [-26, 3.6, 1.5, -1, false], [-36.5, 3.2, 1.45, 1, true]].entries()) {
        const [x, zz] = kz(z, off); if (!land(x, zz, -1.4)) continue;
        crit.push([AP.rhino(W, x, zz, { yaw: face(x, zz) * 0.5, f, graze, calf, scale: sc, seed: 5 + i * 3 }), 'graze']); W.mark(x, zz, calf ? 1.8 : 2.8);
      }
      yield;
      for (const [i, [z, off, sc, f]] of [[1, 5.6, 1.3, -1], [-21, 4.4, 1.35, 1], [-31, 6.4, 1.25, -1]].entries()) {
        const [x, zz] = kz(z, off); if (!land(x, zz, -1.4)) continue;
        crit.push([AP.elephant(W, x, zz, { yaw: face(x, zz) * 0.5, f, mahout: i !== 2, scale: sc, seed: 6 + i * 5 }), 'graze']); W.mark(x, zz, 3.2);
      }
      for (const [z, off] of [[-8.5, 5.4], [-17.5, 3.2], [-40.5, 4.6], [9.5, 6.0]]) { const [x, zz] = kz(z, off); if (land(x, zz, -1.4)) { crit.push([put('deer', x, zz, { scale: 1.2 }), 'graze']); W.mark(x, zz, 1.0); } }
      for (const [z, off] of [[3, 10.5], [-11, 11.5], [-24, 9.5], [-38, 11]]) { const [x, zz] = kz(z, off); if (land(x, zz, -0.5)) { put('silkCotton', x, zz, { sway: 0.3 }); W.mark(x, zz, 1.6); } }
      const bx = rightEdge(W, BEEL.z) + BEEL.off;
      for (let q = 0; q < 6; q++) { const a = q / 6 * Math.PI * 2 + 0.3, x = bx + Math.cos(a) * BEEL.rx * 0.8, z = BEEL.z + Math.sin(a) * BEEL.rz * 0.8; put('hyacinth', x, z, { scale: 0.8, sway: 0.3 }); }
      for (const [dx, dz] of [[1.2, 1.6], [-1.6, -0.8], [0.2, -2.4]]) put('egret', bx + dx, BEEL.z + dz, { scale: 1.0 });
      W.mark(bx, BEEL.z, BEEL.rx + 0.5);
      yield;
      const r = P2.rng(4460);
      for (let z = KAZ.z0 - 1; z > KAZ.z1 + 1; z -= 1.5) {
        for (let q = 0; q < 2; q++) {
          const x = rightEdge(W, z) + 5.4 + r() * 10.5, zz = z + (r() - 0.5) * 1.2;
          if (!land(x, zz, -0.6) || !zIn(zz)) continue;
          put('elephantGrass', x, zz, { sway: 0.7, scale: 0.85 + r() * 0.35 }); W.mark(x, zz, 1.3);
        }
      }
      for (const [z, off] of [[4, 2.0], [-9, 1.8], [-29, 2.0]]) { const [x, zz] = kz(z, off); if (land(x, zz, -1.6)) put('egret', x, zz, { scale: 1.1 }); }
      yield;
    }
    // the river: chars with kash, grass and egrets; a fishing hut on stilts on two big chars; country boats (mat
    // hood, boatman with his pole), nearly across the current so their sides show; dolphins
    {
      let nb = 0;
      const boat = (x, z) => { nb++; const r = P2.rng(cellSeed(x, z, 4473)); AP.countryBoat(W, x, z, { yaw: face(x, z) + (r() - 0.5) * 0.5, seed: 7 + nb }); };
      let huts = 0;
      for (const c of CHARS) {
        if (!zIn(c.z)) continue;
        const r = P2.rng(cellSeed(c.u, c.z, 4471)), cx = L(c.z) + c.u;
        if (c.big && huts < 2 && W.free(cx, c.z, 1.0) && (c.z > 20 || (c.z < 4 && c.z > -12))) { changGhar(W, cx, c.z, 7 + huts, { small: true }); W.mark(cx, c.z, 2.6); huts++; boat(cx + (c.u > 0 ? -1 : 1) * (c.w + 2.6), c.z + 1.4); }
        const n = Math.round(c.l * c.w * 0.32);
        for (let q = 0; q < n; q++) {
          const a = r() * 6.28, rr = Math.sqrt(r()) * 0.7, zz = c.z + Math.sin(a) * c.l * rr, x = L(zz) + c.u + Math.cos(a) * c.w * rr * 0.8;
          if (!W.free(x, zz, -0.4) || !zIn(zz)) continue;
          const k = pickW(r, [['kash', 3], ['charGrass', 3], ['egret', 1]]);
          put(k, x, zz, { sway: k === 'egret' ? 0 : 0.6, scale: k === 'egret' ? 1.0 : 0.8 + r() * 0.3 }); W.mark(x, zz, 0.9);
        }
      }
      yield;
      const r = P2.rng(4490);
      for (let z = span.zNear - 2; z > span.zFar + 3; z -= 6 + r() * 4) {
        // a few tries per slot: the boat (~7.4 long) needs open water between the chars
        for (let t = 0; t < 10; t++) {
          const s = r() < 0.5 ? -1 : 1, hw = s < 0 ? RIV.hwL(z) : RIV.hwR(z), zz = z + (r() - 0.5) * 3, x = L(zz) + s * (3.2 + r() * Math.max(0.5, hw - 5.5));
          if (!W.free(x, zz, 0.6) || charAt(W, x, zz, 1.0) || charAt(W, x + 2.8, zz, 0.4) || charAt(W, x - 2.8, zz, 0.4)) continue;
          boat(x, zz); W.mark(x, zz, 3.2); break;
        }
      }
      for (const [z, u] of [[16, 5.5], [-22, -3.8], [-47, 4.4]]) { const x = L(z) + u; if (W.free(x, z, 0) && !charAt(W, x, z, 0.6)) put('dolphin', x, z, { scale: 1.1 }); }
      yield;
    }
    // the fishing village on the right bank at the opening: chang ghar standing into the water, nets and gamosa
    for (const [i, z] of [[4, 36], [5, 42], [6, -45]]) {
      const x = rightEdge(W, z) + 0.4; if (!W.free(x, z, 0.2) || !zIn(z)) continue;
      changGhar(W, x, z, i, { yawK: -0.2 }); W.mark(x, z, 3.4);
      const gx = x + 3.2, gz = z + 2.4; if (land(gx, gz, -1)) { put(i % 2 ? 'gamosaLine' : 'person', gx, gz); W.mark(gx, gz, 0.8); }
      yield;
    }
    // the banks: big bamboo clumps arching over the water's edge on the village side, kash on both banks
    for (let z = span.zNear - 2; z > span.zFar + 3; z -= 2.4) {
      const r = P2.rng(cellSeed(z, 3, 4477));
      { const x = leftEdge(W, z) - 1.4 - r() * 1.4; if (r() < 0.5 && land(x, z, -0.6)) { put('bambooClump', x, z, { sway: 0.6, scale: 0.9 + r() * 0.25 }); W.mark(x, z, 1.8); } }
      for (const s of [-1, 1]) {
        const x = s < 0 ? leftEdge(W, z) - 0.9 - r() * 0.8 : rightEdge(W, z) + 0.9 + r() * 1.2;
        if (r() < 0.45 || (s > 0 && inKaz(z)) || !land(x, z, -0.8)) continue;
        put(r() < 0.6 ? 'kash' : 'charGrass', x, z, { sway: 0.6, scale: 0.85 + r() * 0.3 }); W.mark(x, z, 0.7);
      }
      yield;
    }
    // the fill: in the paddy between the homesteads, small groups (farmers, cattle and egrets, a haystack, a lone areca,
    // a bamboo fence, a shrub); none on the water, the lane or the keep-outs
    const KINDS = [['person', 2], ['cattle', 1.6], ['egret', 1.4], ['haystack', 1], ['shrub', 1.4], ['fence', 0.8], ['banana', 0.8]];
    for (let gz = span.zNear - 3; gz >= span.zFar + 3; gz -= 4.4) {
      for (let gx = -34; gx <= 34; gx += 4.6) {
        const r = P2.rng(cellSeed(gx, gz, 4423)), x = routeX(gz) + gx + (r() - 0.5) * 2.4, z = gz + (r() - 0.5) * 2.4;
        if (!land(x, z, 0.8) || r() < 0.35) continue;
        if (x > rightEdge(W, z) && inKaz(z)) continue;
        if (r() < 0.25) { put(pickW(r, [['areca', 2], ['bambooClump', 1.5], ['banana', 1]]), x, z, { sway: 0.5, scale: 0.85 + r() * 0.2 }); W.mark(x, z, 1.4); continue; }
        const n = 2 + Math.floor(r() * 2), kinds = [];
        for (let guard = 0; kinds.length < n && guard < 40; guard++) { const kk = pickW(r, KINDS); if (!kinds.includes(kk)) kinds.push(kk); }
        for (const [k, h] of W.group(x, z, kinds, S, 0.8)) if (k === 'cattle') crit.push([h, 'graze']);
      }
      yield;
    }
  },

  life(L, W) {
    const anchors = homes().slice(0, 10).map(([s, z, off]) => [sideX(W, s, z, off), z + 2]);
    const kinds = [
      L.flock({ size: 9, height: 3.0, colors: ['#f6f3ea', '#ece8dc'], every: 12 }),                    // egrets over the river
      L.flyers({ count: 10, colors: ['#f0d24a', '#f6efe0', '#e98a3a'], anchors, roam: 1.8 }),           // butterflies at the homesteads
      L.mist({ count: 12, y: 0.6, alpha: 0.15, color: '#eef2e8', size: [6, 10] }),                      // humid river mist
      L.cloudShadows({ count: 3, alpha: 0.12, color: '#0c1a12' }),
    ];
    for (const [h, b] of this._critters || []) if (h && h.group) L.critter(h.group, { behaviour: b, roam: 0.6 });
    return kinds;
  },

  // D major pentatonic (a Bihu-flavoured lilt, kept gentle), 74 bpm
  score: { bpm: 74, gain: 0.5, wet: 0.36, reverbDuration: 2.6, seed: 71, bars: [
    { bass: broken([38, 45, 50, 54]), melody: mel([[0, 74], [1, 76, 0.8], [1.5, 78, 0.85], [3, 81, 0.75]]) },   // D
    { bass: broken([35, 42, 47, 50]), melody: mel([[0, 78], [2, 76, 0.9], [3, 74, 0.7]]) },                      // Bm
    { bass: broken([43, 50, 55, 59]), melody: mel([[0, 71], [1.5, 74, 0.85], [2.5, 76, 0.8]]) },                 // G
    { bass: broken([45, 52, 57, 61]), melody: mel([[0, 76], [2, 69, 0.9]]) },                                    // A
    { bass: broken([38, 45, 50, 54]), melody: mel([[0, 81], [1, 78, 0.85], [2, 76, 0.8], [3, 78, 0.7]]) },       // D
    { bass: broken([35, 42, 47, 50]), melody: mel([[0, 74], [2, 71, 0.9]]) },                                    // Bm
    { bass: broken([43, 50, 55, 59]), melody: mel([[0, 69], [1.5, 71, 0.85], [2.5, 74, 0.8]]) },                 // G
    { bass: broken([45, 52, 57, 61]), melody: mel([[0, 76], [1.5, 74, 0.85], [3, 74, 0.7]]) },                   // A -> D
  ] },
  air: { type: 'bandpass', freq: 520, q: 0.4, level: 0.013 },   // the river's broad hush
  ambience: [{ src: 'audio/assam-river.mp3', gain: 0.55 }, { src: 'audio/assam-jungle.mp3', gain: 0.35 }],   // CC0 field recordings: river + jungle (audio/README.md)
  accent: { kind: 'harp', notes: [81, 83, 86, 88], pair: 2, every: [7, 14], vel: 0.045, dur: 0.6 },   // a bulbul in the bamboo
  chime: [62, 66, 69, 74],
};
