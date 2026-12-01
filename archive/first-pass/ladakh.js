// airmail / states/ladakh.js: LADAKH, the last page: a stark high desert under a hard, bright high-altitude sun.
// PALETTE  ground #e8dec8 (pale dust); lead ochre / umber / slate rock #c08a52 / #8a5a3a / #7a7486 with lilac far
//          ridges #a49ab4; whitewash #f4f0e6; accents monastery maroon #7a2630, gold #d9a53a, the five prayer-flag
//          colours (blue #2f6fb8, white, red #c8302a, green #3f8a4a, yellow #e8c23a); Pangong's turquoise-to-blue water
//          #5cc6c3 / #2c6fb5 is the only saturated blue on the page; ink #2a2028; leak #5a5aa8 (blue-violet shadows).
// LIGHT    hard, bright, high: key #fff6e6 3.5, a cool lilac fill, blue-violet shadows, a pale violet haze.
// GROUND   dust washes, grey scree fans, a dusty shore road (the leading line) along Pangong lake, a thin glacial
//          stream, mani-stone scatters.
// LAYOUT   chortens and a mani wall by the road; the lake on one side; poplars along the stream; yaks; Thiksey
//          monastery climbing its hill (the landmark); eroded ridges and snow peaks; the last stretch calm and open.
// TYPES    chortens: half crosses; poplars: crosses; monastery: stacked flat-lid prisms; ridges / peaks: stacks of
//          sails; flags, mani wall, yaks, jeep, boulders, seabuckthorn: cards.
// LIFE     dust, choughs, wind-flapping prayer flags (sway), a few cloud shadows, grazing yaks.
// SOUND    very sparse, 54 bpm, A minor pentatonic over a low drone; thin wind; a singing bowl now and then.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { prismFold } from 'papercraft/lib/paperkit-3d.js';
import { D, flameOutline, mound, peak, sail, speckle, pickW, cellSeed } from '../kit.js';
import { drone, mel } from '../audio.js';

const C = {
  ground: '#e0d2b6', wash: ['#d8c8a8', '#e4d8c0', '#cfbe9e', '#dccfb8'], scree: '#c9c2b4', road: '#d9c39c',
  ochre: '#c08a52', umber: '#8a5a3a', slate: '#7a7486', lilac: '#a49ab4', snow: '#f4f2ee', snowShade: '#c4c4dc',
  white: '#f4f0e6', maroon: '#7a2630', gold: '#d9a53a', wood: '#7a4e2e',
  blue: '#2f6fb8', red: '#c8302a', green: '#3f8a4a', yellow: '#e8c23a', flagWhite: '#f6f2e8',
  water: ['#5cc6c3', '#2c6fb5'], poplar: '#d6b23a', poplarDeep: '#a8862a', willow: '#8a9a52', buckthorn: '#f08a2a',
  yak: '#3a2a24', yakLight: '#6a5040', jeep: '#ece6d6', ink: '#2a2028',
};
const FLAGS = [C.blue, C.flagWhite, C.red, C.green, C.yellow];

// ---- prints --------------------------------------------------------------------------------------------------------
// a chorten: a stepped whitewashed base, a bulbous dome, the red-banded spire with a gold finial (a half cross)
const chorten = (r) => { const s = 0.9 + r() * 0.35; return P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.white); D.rect(g, -1.0 * s, 0, 2.0 * s, 0.5 * s); D.rect(g, -0.8 * s, 0.45 * s, 1.6 * s, 0.4 * s); D.rect(g, -0.62 * s, 0.8 * s, 1.24 * s, 0.35 * s);
  D.ell(g, 0, 1.45 * s, 0.6 * s, 0.5 * s); D.rect(g, -0.32 * s, 1.85 * s, 0.64 * s, 0.25 * s);
  g.fillStyle = ink(C.maroon); D.poly(g, [[-0.22 * s, 2.05 * s], [0.22 * s, 2.05 * s], [0.09 * s, 3.1 * s], [-0.09 * s, 3.1 * s]]);
  g.fillStyle = ink(C.gold); D.ell(g, 0, 3.15 * s, 0.13 * s, 0.13 * s); D.poly(g, [[-0.04 * s, 3.2 * s], [0.04 * s, 3.2 * s], [0, 3.45 * s]]);
  g.fillStyle = ink(C.gold, 'print'); for (let k = 0; k < 5; k++) D.rect(g, -0.2 * s, 2.15 * s + k * 0.17 * s, 0.4 * s, 0.05 * s);
  g.fillStyle = ink(C.red, 'print'); D.rect(g, -1.0 * s, 0.42 * s, 2.0 * s, 0.06 * s); D.rect(g, -0.8 * s, 0.82 * s, 1.6 * s, 0.05 * s);
  g.fillStyle = ink('#3a2a3a', 'print'); D.rect(g, -0.12 * s, 1.25 * s, 0.24 * s, 0.3 * s, 0.1 * s);   // the niche
}, { w: 2.2 * s, h: 3.55 * s, name: 'chorten' }); };
// a string of prayer flags sagging between two poles, five colours repeating
const flagString = (r) => { const w = 3.6 + r() * 1.2; return P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.wood); D.rect(g, -w / 2, 0, 0.12, 2.8); D.rect(g, w / 2 - 0.12, 0, 0.12, 2.5);
  const y = (t) => 2.6 - 0.2 * t - Math.sin(t * Math.PI) * 0.55;
  g.fillStyle = ink('#5a4a3a'); for (let t = 0; t <= 1; t += 0.01) D.rect(g, -w / 2 + t * w - 0.06, y(t) - 0.05, 0.16, 0.1);
  for (let k = 0; k < 9; k++) { const t = (k + 0.5) / 9, x = -w / 2 + t * w, yy = y(t); g.fillStyle = ink(FLAGS[k % 5]); D.poly(g, [[x - 0.16, yy + 0.04], [x + 0.16, yy + 0.04], [x + 0.18 + Math.sin(k) * 0.04, yy - 0.42], [x - 0.14 + Math.sin(k) * 0.04, yy - 0.42]]); }
  g.fillStyle = ink('#2a2028', 'print'); for (let k = 0; k < 9; k++) { const t = (k + 0.5) / 9, x = -w / 2 + t * w, yy = y(t); for (let q = 0; q < 3; q++) D.rect(g, x - 0.09, yy - 0.12 - q * 0.09, 0.18, 0.025); }
}, { w: w + 0.4, h: 3.0, name: 'prayer flags' }); };
// a tall flagpole wrapped in a long vertical banner (darchok)
const darchok = (r) => { const c = FLAGS[Math.floor(r() * 5)]; return P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.wood); D.rect(g, -0.07, 0, 0.14, 4.4);
  g.fillStyle = ink(C.white); D.rect(g, -0.35, 0, 0.7, 0.35, 0.05);                                     // the stone base
  g.fillStyle = ink(c); D.poly(g, [[0.05, 4.2], [0.62, 4.0], [0.7, 1.6], [0.05, 1.8]]);
  g.fillStyle = ink(P2.shade(c, -0.3), 'print'); for (let k = 0; k < 8; k++) D.rect(g, 0.14, 2.0 + k * 0.26, 0.45, 0.04);
  g.fillStyle = ink(C.gold); D.ell(g, 0, 4.5, 0.12, 0.14);
}, { w: 1.5, h: 4.7, name: 'darchok' }); };
// a mani wall: a long low wall of carved stones, whitewashed stones stacked on top
const maniWall = (r) => { const w = 5 + r() * 2; return [P2.roughen(P2.shape.roundedRect(w, 1.1, 0.2), r, { amp: 0.02 }), (P) => {
  const { box, r: pr } = P;
  P.gradient(P2.shade(C.slate, 0.15), P2.shade(C.slate, -0.1), 0.4); P.felt(0.5);
  P.layer((g) => { for (let x = box.x0 + 0.05; x < box.x1 - 0.3; x += 0.58) { g.fillStyle = [P2.shade(C.slate, 0.25), C.scree, P2.mix(C.slate, C.ochre, 0.25)][Math.floor(pr() * 3)]; D.ell(g, x + 0.27, 0.45 + (pr() - 0.5) * 0.1, 0.26, 0.24); } }, C.slate, { lip: 0.6 });
  P.draw((g) => { g.strokeStyle = P2.rgba('#f4eedc', 0.75); g.lineWidth = 0.035; for (let x = box.x0 + 0.05; x < box.x1 - 0.3; x += 0.58) { const cx = x + 0.27; g.beginPath(); g.moveTo(cx - 0.14, 0.5); g.bezierCurveTo(cx - 0.05, 0.62, cx + 0.05, 0.38, cx + 0.14, 0.5); g.moveTo(cx - 0.1, 0.38); g.lineTo(cx + 0.1, 0.38); g.stroke(); } });   // carved script
  P.layer((g) => { g.fillStyle = C.white; for (let x = box.x0 + 0.2; x < box.x1 - 0.2; x += 0.45) D.ell(g, x, box.y1 - 0.12, 0.18, 0.13); }, C.white, { lip: 0.7 });
  P.innerShade('#2a2a40', { alpha: 0.3, blurPx: 6 });
}]; };
const yak = (r) => { const white = r() < 0.2; return P2.drawnPiece((g, ink) => { g.save(); g.scale(1.4, 1.4);
  const c = white ? '#ece6da' : C.yak;
  g.fillStyle = ink(P2.shade(c, -0.1)); for (const x of [-0.6, -0.32, 0.38, 0.62]) D.rect(g, x - 0.1, 0, 0.2, 0.6, 0.06);
  g.fillStyle = ink(c); D.ell(g, 0, 0.95, 0.85, 0.48); D.ell(g, -0.15, 1.3, 0.45, 0.3);
  g.fillStyle = ink(white ? '#d8d0c2' : C.yakLight, 'print'); for (let k = 0; k < 8; k++) D.poly(g, [[-0.75 + k * 0.2, 0.72], [-0.68 + k * 0.2, 0.42], [-0.6 + k * 0.2, 0.72]]);   // the long skirt of hair
  g.fillStyle = ink(c); D.ell(g, 0.9, 0.95, 0.3, 0.26);
  g.fillStyle = ink('#efe6d2'); D.poly(g, [[0.82, 1.15], [0.68, 1.45], [0.74, 1.47], [0.92, 1.2]]); D.poly(g, [[1.0, 1.15], [1.12, 1.45], [1.06, 1.47], [0.96, 1.2]]);   // horns
  g.fillStyle = ink(white ? '#3a2a24' : '#efe6d2', 'print'); D.ell(g, 1.0, 0.92, 0.12, 0.1);
  g.fillStyle = ink(C.red); D.ell(g, 0.68, 1.02, 0.09, 0.09);                                          // a red tassel
  g.fillStyle = ink(c); D.poly(g, [[-0.82, 1.0], [-1.08, 0.7], [-0.96, 0.66], [-0.8, 0.86]]);
  g.restore(); }, { w: 2.5 * 1.4, h: 1.7 * 1.4, name: 'yak' }); };
const jeep = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#2a2622'); D.ell(g, -0.75, 0.3, 0.3, 0.3); D.ell(g, 0.8, 0.3, 0.3, 0.3);
  g.fillStyle = ink(C.jeep); D.rect(g, -1.3, 0.35, 2.6, 0.7, 0.1); D.poly(g, [[-1.0, 1.0], [0.55, 1.0], [0.35, 1.6], [-0.95, 1.6]]);
  g.fillStyle = ink('#3a4a5a', 'print'); D.poly(g, [[-0.8, 1.08], [0.38, 1.08], [0.24, 1.5], [-0.8, 1.5]]);
  g.fillStyle = ink(C.red, 'print'); D.rect(g, -1.3, 0.62, 2.6, 0.1);
  g.fillStyle = ink('#2a2622'); D.ell(g, -1.36, 0.85, 0.12, 0.28);                                       // the spare tyre
  g.fillStyle = ink(C.yellow, 'print'); D.ell(g, 1.22, 0.85, 0.07, 0.06);
  g.fillStyle = ink(FLAGS[0]); D.rect(g, -0.9, 1.6, 0.05, 0.5); D.poly(g, [[-0.85, 2.08], [-0.45, 2.0], [-0.85, 1.9]]);
}, { w: 3.0, h: 2.2, name: 'jeep' });
const poplar = (r) => { const h = 7.5 + r() * 1.8; return [P2.roughen(flameOutline(r, { w: h * 0.24, h, tw: 0.32 }), r), (P) => {
  const { box, r: pr } = P;
  P.gradient(P2.shade(C.poplar, 0.12), P2.shade(C.poplarDeep, -0.05), 0.55); P.felt(0.8);
  P.layer((g) => { for (let k = 0; k < 26; k++) { g.fillStyle = k % 3 ? P2.shade(C.poplar, 0.15) : C.poplarDeep; P2.fillLeaf(g, (pr() - 0.5) * box.w * 0.7, box.h * (0.18 + pr() * 0.75), box.w * 0.22, Math.PI / 2 + (pr() - 0.5) * 0.8, 0.45); } }, C.poplar, { lip: 0.6, depth: 0.7 });
  P.layer((g) => { g.fillStyle = '#d8cfc2'; D.rect(g, -0.15, -0.1, 0.3, box.h * 0.2, 0.05); }, '#d8cfc2', { lip: 0.7 });   // the pale bark
  P.innerShade('#4a3a1a', { alpha: 0.3, blurPx: 8 });
}]; };
const willow = (r) => { const w = 3.2 + r() * 1.2; return [P2.roughen(mound(r, w, w * 0.62, 7, 0.16), r), (P) => {
  const { box, r: pr } = P;
  P.gradient(P2.shade(C.willow, 0.12), P2.shade(C.willow, -0.12), 0.5); P.felt(0.7);
  P.layer((g) => { g.fillStyle = P2.shade(C.willow, 0.18); for (let k = 0; k < 12; k++) P2.fillLeaf(g, box.x0 + box.w * (0.08 + pr() * 0.84), box.h * (0.25 + pr() * 0.6), box.w * 0.14, -Math.PI / 2 + (pr() - 0.5) * 0.6, 0.3); }, C.willow, { lip: 0.6 });
  P.innerShade('#2a3018', { alpha: 0.3, blurPx: 7 });
}]; };
const buckthorn = (r) => { const w = 1.8 + r() * 0.8; return [P2.roughen(mound(r, w, w * 0.6, 8, 0.3), r), (P) => {
  const { box, r: pr } = P;
  P.gradient(P2.shade('#8a9a7a', 0.1), P2.shade('#6a7a5a', -0.05), 0.5);
  P.layer((g) => { g.fillStyle = C.buckthorn; for (let k = 0; k < 16; k++) D.ell(g, box.x0 + box.w * (0.1 + pr() * 0.8), box.h * (0.25 + pr() * 0.6), 0.09, 0.09); }, C.buckthorn, { lip: 0.6 });
  P.innerShade('#2a2a1a', { alpha: 0.3, blurPx: 5 });
}]; };
const boulder = (col) => (r) => { const w = 1.8 + r() * 2.0; return [P2.roughen(mound(r, w, w * 0.62, 4, 0.14), r), (P) => {
  const { box } = P;
  P.gradient(P2.shade(col, 0.18), P2.shade(col, -0.1), 0.4); P.felt(0.5);
  P.layer((g) => { g.fillStyle = P2.shade(col, -0.2); D.poly(g, [[box.x0 + box.w * 0.55, box.y1 + 0.1], [box.x1 + 0.1, 0], [box.x0 + box.w * 0.4, 0]]); }, col, { lip: 0.6 });
  speckle(P, col); P.innerShade('#22203a', { alpha: 0.3, blurPx: 6 });
}]; };
const cairn = () => P2.drawnPiece((g, ink) => {
  for (let k = 0; k < 5; k++) { g.fillStyle = ink(k % 2 ? C.white : C.scree); D.ell(g, (k % 2 ? 0.05 : -0.04), 0.18 + k * 0.3, 0.5 - k * 0.07, 0.19); }
  g.fillStyle = ink(FLAGS[2]); D.rect(g, -0.03, 1.4, 0.06, 0.5); D.poly(g, [[0.03, 1.88], [0.35, 1.8], [0.03, 1.7]]);
}, { w: 1.2, h: 2.0, name: 'cairn' });

// Thiksey's walls: whitewash, rows of small dark trapezoid windows with wooden lintels, a maroon parapet band
const monasteryWall = (top = false) => (P) => {
  const { box } = P, W = box.w, Hh = box.h, body = top ? C.maroon : C.white;
  P.gradient(P2.shade(body, 0.05), P2.shade(body, -0.1), 0.5); P.felt(0.5);
  P.layer((g) => { g.fillStyle = top ? C.white : C.maroon; D.rect(g, box.x0 - 0.1, Hh - 0.55, W + 0.2, 0.55); }, C.maroon, { lip: 0.7 });
  if (top) P.layer((g) => { g.fillStyle = C.gold; for (let x = box.x0 + 0.35; x < box.x1 - 0.2; x += 0.9) D.ell(g, x, Hh - 0.28, 0.16, 0.16); }, C.gold, { lip: 0.6 });
  const rows = Math.max(1, Math.floor((Hh - 0.9) / 1.15));
  for (let row = 0; row < rows; row++) {
    const y = 0.55 + row * 1.15;
    P.layer((g) => { g.fillStyle = '#2a2026'; for (let x = box.x0 + 0.45; x < box.x1 - 0.35; x += 0.85) D.poly(g, [[x - 0.22, y], [x + 0.22, y], [x + 0.17, y + 0.55], [x - 0.17, y + 0.55]]); }, '#2a2026', { lip: 0.4 });
    P.layer((g) => { g.fillStyle = C.wood; for (let x = box.x0 + 0.45; x < box.x1 - 0.35; x += 0.85) D.rect(g, x - 0.28, y + 0.55, 0.56, 0.12); }, C.wood, { lip: 0.6 });
    P.glow((g) => { g.fillStyle = '#fff'; for (let x = box.x0 + 0.45; x < box.x1 - 0.35; x += 1.7) D.rect(g, x - 0.1, y + 0.1, 0.2, 0.3); });
  }
  P.innerShade(top ? '#2a0a10' : '#5a5a7a', { alpha: 0.22, blurPx: 10 });
};
const flatRoof = (P) => { P.gradient(P2.shade('#d8cfc0', 0.06), P2.shade('#d8cfc0', -0.08), 0.5); P.marks('dot', { color: '#8a7a6a', alpha: 0.35, size: 0.03, density: 0.4 }); };
// eroded ridge sails: umber, ochre and lilac, gullied, snow-capped at the back
const ridgePaint = (col, snowy) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(col, 0.12), P2.shade(col, -0.1), 0.4); P.felt(0.5);
  P.draw((g) => { g.strokeStyle = P2.rgba(P2.shade(col, -0.3), 0.45); g.lineWidth = 0.12; for (let x = box.x0 + 0.6; x < box.x1; x += 0.9) { g.beginPath(); g.moveTo(x, 0.1); g.quadraticCurveTo(x + 0.3, box.h * 0.4, x - 0.1, box.h * 0.75); g.stroke(); } });   // gullies
  if (snowy) P.layer((g) => { g.fillStyle = C.snow; g.beginPath(); g.moveTo(box.x0, box.h * 0.6); for (let t = 0; t <= 1.001; t += 0.05) g.lineTo(box.x0 + t * box.w, box.h * (0.58 + 0.1 * Math.sin(t * 19) + 0.05 * Math.sin(t * 41))); g.lineTo(box.x1, box.y1 + 1); g.lineTo(box.x0, box.y1 + 1); g.fill(); }, C.snow, { lip: 0.8 });
  P.layer((g) => { g.fillStyle = P2.shade(col, 0.14); g.beginPath(); g.moveTo(box.x0, 0); for (let t = 0; t <= 1.001; t += 0.05) g.lineTo(box.x0 + t * box.w, 0.7 + Math.sin(t * 9) * 0.25); g.lineTo(box.x1, 0); g.fill(); }, col, { lip: 0.7 });   // the scree apron
  P.innerShade('#2a2848', { alpha: 0.22, blurPx: 9 });
};

// ---- the state ---------------------------------------------------------------------------------------------------
const lifeAt = { yaks: [], flags: [] };
let geo = null;   // the lake, the stream and the monastery, from the span

function layout(W, span) {
  const { zNear, zFar } = span, laneX = W.laneX, side = -1;   // the lake lies to the left of the road
  const lz0 = zNear - 10, lz1 = zFar + 16, lake = [];
  for (let z = lz0; z >= lz1; z -= 1.5) lake.push([laneX(z) + side * (3.6 + Math.sin(z * 0.3) * 0.5), z]);
  for (let z = lz1; z <= lz0; z += 3) lake.push([laneX(z) + side * (34 + Math.sin(z * 0.2) * 5), z]);
  const inLake = (x, z) => { let c = false; for (let i = 0, j = lake.length - 1; i < lake.length; j = i++) { const [xi, zi] = lake[i], [xj, zj] = lake[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
  const streamX = (z) => laneX(z) + 9 + Math.sin(z * 0.35) * 1.6;
  return { lake, inLake, streamX, lz0, lz1, monZ: zNear - 42, calm: zFar - 6 };
}

export default {
  id: 'ladakh', name: 'Ladakh', short: 'Ladakh',
  line: 'High desert and turquoise Pangong, prayer flags in the wind, and Thiksey climbing its hill.',
  town: 'Leh',
  stamp: { color: '#2f6fb8', svg: '<svg viewBox="0 0 20 24"><path d="M2 20 8 8l3 5 3-4 4 11z" fill="#f4f0e6"/><path d="M3 5h3v2H3zM7 4h3v2H7zM11 4h3v2h-3zM15 5h3v2h-3z" fill="#e8c23a"/></svg>' },
  ground: C.ground, wash: C.wash,
  light: { key: '#fff6e6', ki: 3.5, fill: '#a8b4e8', fi: 0.75, sky: '#dfe8ff', skyG: '#8a7a6a', si: 0.4, leak: '#5a5aa8',
    post: { haze: '#c9c4d8', shadowTint: '#1c1c48', aoTint: '#2a2a5a', greenDesat: 0, saturation: 1.04, exposure: 0.78, contrast: 1.24 } },
  alt: 9.2,

  paintGround(t, W, span) {
    geo = layout(W, span);
    const { g, ppu, X, Z, rnd, torn, band, ribbon, drifts, water } = t, { zNear, zFar } = span;
    const z0 = zFar - 30, z1 = zNear + 4;
    // grey scree fans and lilac-grey dust patches
    for (let k = 0; k < 22; k++) {
      const z = zNear - 4 - rnd() * (zNear - zFar), x = W.laneX(z) + (rnd() < 0.5 ? -1 : 1) * (8 + rnd() * 30), w = 4 + rnd() * 7, d = 3 + rnd() * 4;
      if (geo.inLake(x, z)) continue;
      torn([[x, z - d], [x + w / 2, z + d * 0.4], [x - w / 2, z + d * 0.4]], P2.rgba(k % 3 ? C.scree : C.lilac, 0.45), 'rgba(250,248,240,0.4)');
    }
    // Pangong: turquoise in the shallows, deep blue out in the lake, a pale salt rim
    water(geo.lake, { colors: C.water, rim: '#efe8d8', inset: 0.55, density: 0.8 });
    // the glacial stream on the other side, thin and bright
    ribbon(geo.streamX, 0.55, P2.rgba(C.water[0], 0.85), zFar + 8, zNear - 4, 0.25);
    ribbon(geo.streamX, 0.2, P2.rgba('#e8f6f2', 0.7), zFar + 8, zNear - 4, 0.15);
    // the dusty shore road: a torn tan strip, twin tyre tracks
    torn(band(W.laneX, (z) => 1.35 + Math.sin(z * 0.37) * 0.12, z0, z1), C.road);
    for (const sd of [-1, 1]) ribbon((z) => W.laneX(z) + sd * 0.55, 0.22, P2.rgba(P2.shade(C.road, -0.22), 0.55), z0, z1, 0.08);
    // mani stones and pebbles gathered in drifts (never on the water)
    drifts((px, py) => {
      const x = W.H.bounds.x0 + px / ppu, z = W.H.bounds.z0 + py / ppu; if (geo.inLake(x, z)) return;
      g.fillStyle = rnd() < 0.3 ? P2.rgba(C.white, 0.85) : P2.rgba(rnd() < 0.5 ? C.slate : C.umber, 0.5);
      g.beginPath(); g.ellipse(px, py, 1.6 + rnd() * 1.2, 1.2, rnd() * 3, 0, 7); g.fill();
    }, { n: 26000 });
    void X; void Z;
  },

  *build(W, span) {
    const { H, routeX, laneX } = W, { zNear, zFar } = span;
    if (!geo) geo = layout(W, span);
    lifeAt.yaks.length = 0; lifeAt.flags.length = 0;
    const ok = (x, z, m = 0) => !geo.inLake(x, z) && !geo.inLake(x + 1.5, z) && !geo.inLake(x - 1.5, z) && W.free(x, z, m) && z > geo.calm - 1;
    const S = {};
    for (const [k, mk, n, cross] of [['chorten', chorten, 3, 'half'], ['flags', flagString, 3, false], ['darchok', darchok, 3, false], ['mani', maniWall, 2, false], ['yak', yak, 3, false], ['poplar', poplar, 4, true], ['willow', willow, 3, false], ['buckthorn', buckthorn, 3, false], ['boulderU', boulder(C.umber), 3, false], ['boulderO', boulder(C.ochre), 3, false], ['boulderS', boulder(C.slate), 2, false], ['cairn', cairn, 1, false]]) {
      S[k] = W.stamp(mk, n, { cross: !!cross, salt: 900 + k.length * 29 + n }); if (cross === 'half') for (const v of S[k]) v.cross = 'half';
      yield;
    }
    // chortens and a mani wall line the road near the start; prayer flags string across to the shore
    for (let k = 0; k < 5; k++) { const z = zNear - 8 - k * 2.6, x = laneX(z) + 3.4 + (k % 2) * 0.4; if (ok(x, z)) { W.place(S.chorten, x, z, { scale: 1.1 - k * 0.04, r: P2.rng(k + 31) }); W.mark(x, z, 1.4); } }
    { const z = zNear - 22, x = laneX(z) + 4.2; W.place(S.mani, x, z, { r: P2.rng(7) }); W.mark(x, z, 3.2); }
    for (const [dz, off] of [[-5, -3.6], [-18, -3.8], [-30, 3.8], [-50, -3.5], [-38, 13]]) {
      const z = zNear + dz, x = laneX(z) + off; if (!ok(x, z) && off < 0 && geo.inLake(x, z)) continue;
      lifeAt.flags.push(W.place(S.flags, x, z, { sway: 1.0, r: P2.rng(Math.round(-z)) })); W.mark(x, z, 2.2);
    }
    yield;
    // the stream's poplars and willows: a line of gold flames along the water, willows between
    for (let z = zNear - 6; z > geo.calm; z -= 3.4) {
      const x = geo.streamX(z) + 2.2 + Math.sin(z) * 0.6;
      if (!ok(x, z, 0.4)) continue;
      W.place((Math.round(z) % 3 ? S.poplar : S.poplar), x, z, { cross: true, sway: 0.5, scale: 0.9 + ((z * 7) % 1 + 1) % 1 * 0.2 });
      if (W.free(x + 3, z + 1.5, 0)) W.place(S.willow, x + 3, z + 1.5, { sway: 0.4 });
      W.mark(x, z, 1.6);
    }
    yield;
    // yaks by the stream, a jeep parked on the road with its flag
    for (const [dz, dx] of [[-16, 4.5], [-19, 7], [-34, 5.5], [-37, 9]]) { const z = zNear + dz, x = geo.streamX(z) + dx; if (ok(x, z)) { lifeAt.yaks.push(W.place(S.yak, x, z, { r: P2.rng(Math.round(x * 3 - z)) })); W.mark(x, z, 1.5); } }
    { const z = zNear - 58, x = laneX(z) + 3.2; W.put(jeep(), x, z); W.mark(x, z, 2); }
    yield;
    // THIKSEY: whitewashed blocks climbing their hill, the maroon assembly hall on top, flags and chortens at its foot
    {
      const z = geo.monZ, x = laneX(z) + 12, yaw = W.yawFor(x, z) - 0.15, r = P2.rng(77);
      // the hill: nested ochre sails behind and under the blocks
      H.stack(x, z - 5, [0, 1, 2].map((k) => ({ pts: P2.roughen(sail(16 - k * 2.5, 7.5 - k * 2.2, { lean: 0.05, r }), r, { amp: 0.04 }), d: k * 1.4, dx: 0, paint: ridgePaint(P2.shade(C.ochre, -0.12 + k * 0.09), false) })), { yaw, solid: 4 });
      yield;
      const blocks = [   // [dx, dz, w, d, h, top]: nearer blocks low and wide, the farther ones taller (they climb)
        [-4.6, 2.6, 3.4, 2.4, 2.6, false], [-1.2, 3.0, 3.8, 2.6, 2.4, false], [2.6, 2.6, 3.0, 2.4, 2.8, false],
        [-3.2, 0.2, 3.2, 2.4, 4.4, false], [0.6, 0.4, 3.6, 2.4, 4.0, false], [3.8, 0.0, 2.6, 2.2, 4.8, false],
        [-1.6, -2.4, 3.4, 2.4, 6.4, false], [2.0, -2.6, 3.0, 2.2, 6.8, false],
        [0.2, -5.0, 3.8, 2.6, 9.0, true],
      ];
      let top = null;
      for (const [i, [dx, dz, w, d, h, isTop]] of blocks.entries()) {
        const bx = x + dx, bz = z + dz, fp = [[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]];
        const node = prismFold(fp, { h, roof: 'flat', center: true, paper: H.paper, seed: 1500 + i * 11, print: H.cardOpts(bx, bz), paints: { wall: [monasteryWall(isTop), monasteryWall(isTop), monasteryWall(isTop), monasteryWall(isTop)], roof: flatRoof } });
        if (isTop && node.userData.top) {   // a gold ganjira finial and two victory banners on the hall's roof
          const fin = W.card(P2.fromDrawing((g) => { D.rect(g, -0.12, 0, 0.24, 0.6); D.ell(g, 0, 0.75, 0.3, 0.3); D.poly(g, [[-0.08, 0.95], [0.08, 0.95], [0, 1.5]]); }, { w: 0.8, h: 1.6, name: 'finial' }), (P) => { P.gradient(P2.shade(C.gold, 0.15), P2.shade(C.gold, -0.15), 0.5); }, 1599, { folds: [] });
          node.userData.top.add(fin);
        }
        const hh = W.node(node, bx, bz, { height: h, yaw, solid: Math.max(w, d) * 0.5 });
        H.glowing(hh.group);
        if (isTop) top = hh;
        yield;
      }
      W.landmark({ x: x + 0.2, z: z - 5, hinge: top, burst: [C.maroon, C.gold, ...FLAGS] });
      W.mark(x, z - 1, 9);
      for (const [dx, dz] of [[-7.5, 4.5], [7, 4], [-8.5, 0], [8.5, -1]]) { const fx = x + dx, fz = z + dz; if (ok(fx, fz)) { lifeAt.flags.push(W.place(S.darchok, fx, fz, { sway: 0.8, r: P2.rng(Math.round(dx * 10)) })); W.mark(fx, fz, 0.8); } }
      W.place(S.chorten, x - 2, z + 6.5, { scale: 1.2 }); W.place(S.chorten, x + 2.6, z + 6.6, { scale: 1.0 }); W.mark(x, z + 6.5, 3.5);
      yield;
    }
    // eroded ridges and snow peaks: nested sails on the far side of the lake and behind the road's right
    for (const [z, off, w, h, col] of [[zNear - 12, 26, 15, 6.5, C.umber], [zNear - 30, -44, 20, 9, C.lilac], [zNear - 55, 30, 17, 7.5, C.ochre], [zNear - 64, -40, 22, 10, C.lilac], [zNear - 28, 34, 14, 6, C.slate]]) {
      const x = laneX(z) + off, r = P2.rng(cellSeed(x, z, 61));
      H.stack(x, z, [0, 1, 2].map((k) => ({ pts: P2.roughen(sail(w * (1 - k * 0.14), h * (1 - k * 0.22), { lean: k % 2 ? 0.25 : -0.2, bumps: 2, r }), r, { amp: 0.05 }), d: k * 1.0, dx: (k - 1) * 0.9, paint: ridgePaint(P2.shade(col, -0.1 + k * 0.1), k === 0) })), { yaw: W.yawFor(x, z), solid: w * 0.3 });
      W.mark(x, z, w * 0.5);
      yield;
    }
    // the last stretch, quieter: chortens and flag poles lining the road toward the peaks, low ridge flanks
    for (let z = zFar + 14, k = 0; z > zFar - 6; z -= 4.5, k++) {
      const sd = k % 2 ? 1 : -1, x = laneX(z) + sd * 3.6;
      if (ok(x, z)) { W.place(k % 3 === 2 ? S.darchok : S.chorten, x, z, { scale: 0.95, sway: 0.6, r: P2.rng(k + 70) }); W.mark(x, z, 1.2); }
    }
    for (const [dz, off, w, h, col] of [[6, 22, 14, 5.5, C.ochre], [-2, -24, 15, 6, C.umber], [-8, 30, 16, 7, C.lilac]]) {
      const z = zFar + dz, x = laneX(z) + off, r = P2.rng(cellSeed(x, z, 63));
      H.stack(x, z, [0, 1, 2].map((k) => ({ pts: P2.roughen(sail(w * (1 - k * 0.14), h * (1 - k * 0.22), { lean: k % 2 ? 0.2 : -0.2, bumps: 2, r }), r, { amp: 0.05 }), d: k * 1.0, dx: (k - 1) * 0.9, paint: ridgePaint(P2.shade(col, -0.1 + k * 0.1), k === 0) })), { yaw: W.yawFor(x, z), solid: w * 0.3 });
      W.mark(x, z, w * 0.5);
    }
    yield;
    // the end of the journey: snow peaks as layered flats beyond the last page, calm open ground before them
    for (const [dx, h, w, k] of [[-16, 15, 17, 0], [2, 19, 20, 0], [19, 14, 16, 0], [-7, 11, 14, 1], [11, 12, 13, 1]]) {
      const x = laneX(zFar - 14) + dx, z = zFar - 14 + k * 3, r = P2.rng(dx * 13 + 500);
      W.put([P2.roughen(peak(w, h, (r() - 0.5) * 0.35), r), ridgePaint(k ? C.snowShade : '#b4b2cc', true)], x, z, { yaw: W.yawFor(x, z) });
    }
    yield;
    // the fill: sparse (a high desert is open): boulder clusters, buckthorn by water, cairns and flags, yaks
    const ph = [0.9, 2.4, 1.6, 3.1];
    const rough = (x, z) => 0.5 + 0.27 * Math.sin(x * 0.1 + ph[0]) * Math.sin(z * 0.12 + ph[1]) + 0.15 * Math.sin(x * 0.2 + z * 0.14 + ph[2]) + 0.1 * Math.sin(x * 0.05 - z * 0.3 + ph[3]);
    const placed = [];
    const KINDS = [['boulderU', 3], ['boulderO', 3], ['boulderS', 2], ['buckthorn', 2], ['cairn', 1], ['yak', 1.2], ['darchok', 0.6], ['mani', 0.5]];
    for (let gz = zNear - 3; gz >= geo.calm; gz -= 3.1) {
      for (let gx = -36; gx <= 36; gx += 3.1) {
        const r = P2.rng(cellSeed(gx, gz, 171)), x = routeX(gz) + gx + (r() - 0.5) * 2.8, z = gz + (r() - 0.5) * 2.8, l = rough(x, z);
        if (l < 0.28 || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 3.0) || !ok(x, z, 0.8)) continue;
        placed.push([x, z]);
        const n = 2 + Math.floor(r() * 3), kinds = [];
        for (let guard = 0; kinds.length < n && guard < 40; guard++) { const k = pickW(r, KINDS); if (!kinds.includes(k)) kinds.push(k); }
        for (const [k, hh] of W.group(x, z, kinds, S, 1.0, { sway: ['buckthorn'] })) { if (k === 'yak') lifeAt.yaks.push(hh); if (k === 'darchok') lifeAt.flags.push(hh); }
      }
      yield;
    }
    for (let gz = zNear - 3; gz >= geo.calm; gz -= 2.6) {
      for (let gx = -34; gx <= 34; gx += 2.6) {
        const r = P2.rng(cellSeed(gx, gz, 191)), x = routeX(gz) + gx + (r() - 0.5) * 2, z = gz + (r() - 0.5) * 2;
        if (rough(x, z) < 0.36 || r() < 0.3 || !ok(x, z, 0.3) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 2.4)) continue;
        placed.push([x, z]);
        W.place(S[pickW(r, [['boulderU', 2], ['boulderO', 2], ['buckthorn', 1]])], x, z, { scale: 0.5 + r() * 0.3, r });
      }
      yield;
    }
  },

  life(L) {
    const kinds = [
      L.motes({ count: 50, colors: ['#e8dcc4', '#d8ccb8'], size: [0.04, 0.07], speed: [0.6, 1.2], height: [0.3, 2.6] }),
      L.flock({ size: 5, height: 5.2, colors: ['#1e1a22', '#2a2228'], every: 20, wing: 0.38, flap: 7 }),
      L.cloudShadows({ count: 2, alpha: 0.08, color: '#1a1a48' }),
    ];
    for (const h of lifeAt.yaks) L.critter(h.group, { behaviour: 'graze', roam: 0.7, speed: 0.4 });
    return kinds;
  },

  // very sparse: an A drone with a fifth, an A minor pentatonic line that leaves room for the wind
  score: {
    bpm: 54, gain: 0.46, wet: 0.45, reverbDuration: 3.6, seed: 131,
    bars: [
      { bass: drone([33, 40, 45, 48], 0.3, 0.12), melody: mel([[0, 69], [2.5, 67, 0.8]], 0.18) },
      { bass: drone([33, 40, 45, 48], 0.28, 0.11), melody: mel([[1, 64, 0.85]], 0.18) },
      { bass: drone([31, 38, 43, 47], 0.3, 0.12), melody: mel([[0, 67], [2, 62, 0.8]], 0.18) },
      { bass: drone([33, 40, 45, 48], 0.28, 0.11), melody: [] },
      { bass: drone([33, 40, 45, 48], 0.3, 0.12), melody: mel([[0, 72, 0.85], [2, 69, 0.8]], 0.18) },
      { bass: drone([36, 43, 48, 52], 0.28, 0.11), melody: mel([[1, 67, 0.85], [3, 64, 0.75]], 0.18) },
      { bass: drone([31, 38, 43, 47], 0.3, 0.12), melody: mel([[0, 62, 0.85]], 0.18) },
      { bass: drone([33, 40, 45, 48], 0.28, 0.11), melody: mel([[2, 57, 0.8]], 0.18) },
    ],
  },
  air: { type: 'lowpass', freq: 260, q: 0.7, level: 0.022 },
  accent: { kind: 'bell', notes: [45, 52], every: [14, 24], vel: 0.06, dur: 6 },
  chime: [57, 60, 64, 69],
};
