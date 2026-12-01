// airmail / states/ladakh.js: LADAKH, the last page: a cold desert. BROAD barren massifs (wider than tall, concave scree
// flanks, striped in tilted mineral bands of tan, ochre, rust, mauve, khaki, grey; snow only as a thin streaky dusting)
// stand on BOTH sides of a wide grey gravel plain and the plane flies between them; braided pale river beds; rows of whitewashed chortens and masses of five-colour prayer flags; Thiksey monastery climbing
// its hill (the landmark); a small gompa perched on a rock; the Nubra dunes with Bactrian camels; green only as thin
// poplar lines along the streams; Pangong's vivid blue the only strong colour; the road ends among the peaks.
//
// PALETTE  ground #d2bf9c (bare dust) with scree #b4aa9c / #968c82; ridges tan #bf9868, umber #8c6646, rust #a0603c,
//          violet-grey #8a8296; snow #f2f3f7 shaded #b6bada; whitewash #f4f1ea; monastery maroon #7c2a2c, ochre
//          #c98a32, gold #d8a838; flags blue #2e6cb5, white, red #c8302a, green #3c8a4a, yellow #e8c23a; Pangong
//          #3cc2c6 / #2585cf / #1a4aa6; poplar green #6f8c3e; dune sand #e2d4b2 / #b49e7c; ink #241e28.
// LIGHT    hard, high, cool: key #f2f4ff 3.7 at ~57 deg, a blue fill, blue-violet shadows #1c1c58, a pale cold haze.
// GROUND   grey gravel washes, grey scree fans under the massifs, a pale gravel jeep track (the leading line) with tyre
//          ruts, two braided glacial river beds, Pangong with a salt rim and a turquoise shallows band, mani pebbles in drifts.
// LAYOUT   z -388 Leh: chorten rows and flags (left), a stream with poplars (right); -414 THIKSEY on the right;
//          -416..-436 Nubra dunes and camels (left), a gompa on a rock (right); -438..-470 Pangong (left); the end:
//          the last chortens and a wall of snow peaks beyond. Massif stacks line both sides the whole way.
// TYPES    massifs, Thiksey's hill, the gompa rock, sail dunes: stacks of nested sails (H.stack); dunes also V-folds;
//          chortens: half crosses; poplars: crosses; monastery blocks: flat-lid prisms; flags, mani walls, camels,
//          boulders, buckthorn, cairns: cards.
// LIFE     wind-blown dust, red-billed choughs, cloud shadows racing over the ridges, grazing camels, flags in the wind.
// SOUND    56 bpm, D minor pentatonic over a low open drone, very sparse; thin wind; a singing bowl now and then.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { prismFold } from 'papercraft/lib/paperkit-3d.js';
import { D, flameOutline, mound, speckle, pickW, cellSeed } from '../kit.js';
import { drone, mel } from '../audio.js';

const C = {
  ground: '#b3ab9c', wash: ['#a9a193', '#bdb6a6', '#aca390', '#b9ad96'], gravel: '#d8d4ca', scree: '#b4aa9c', screeDark: '#968c82', road: '#e2d6bc',
  tan: '#bf9868', umber: '#8c6646', rust: '#a0603c', violet: '#8a8296', snow: '#f2f3f7', snowShade: '#b6bada',
  white: '#f4f1ea', whiteShade: '#c8c6d6', maroon: '#7c2a2c', ochre: '#c98a32', gold: '#d8a838', wood: '#6a4630',
  blue: '#2e6cb5', red: '#c8302a', green: '#3c8a4a', yellow: '#e8c23a', flagWhite: '#f6f3ea',
  lake: ['#3cc2c6', '#2585cf', '#1a4aa6'], stream: '#8ec4c8', poplar: '#6f8c3e', poplarLight: '#9ab456',
  sand: '#ead8b0', sandShade: '#bca07a', camel: '#a87c50', camelDark: '#6a4a2e', ink: '#241e28',
};
const FLAGS = [C.blue, C.flagWhite, C.red, C.green, C.yellow];
const Z = { thiksey: -414, gompa: -432, lake0: -437, lake1: -476, dunes0: -415, dunes1: -436 };

// ---- the Ladakh massifs (NOT Himachal's pointed snow-capped ranges): BROAD barren mountains, 2.5-4x wider than tall,
// a long gently undulating crest with a few blunt summits, smooth CONCAVE scree flanks sweeping out into wide aprons,
// the rock in tilted MINERAL BANDS (tan, ochre, rust, mauve, khaki-olive, grey), fine vertical scree streaks, a hard
// terminator from each summit (lit warm tan on the key's side, deep umber-violet on the other), talus fans at the foot,
// and snow only as a thin streaky dusting on the highest crests of some back layers ---------------------------------
const MIN = { tan: '#c9a272', sand: '#d8c096', ochre: '#c48a3c', rust: '#a8583a', mauve: '#94748e', slate: '#7c7890', khaki: '#8e8a58', grey: '#a09a90' };
const BANDS = [
  [MIN.tan, MIN.rust, MIN.sand, MIN.mauve, MIN.ochre, MIN.grey, MIN.rust, MIN.tan],
  [MIN.mauve, MIN.tan, MIN.khaki, MIN.rust, MIN.sand, MIN.slate, MIN.ochre, MIN.mauve],
  [MIN.ochre, MIN.grey, MIN.rust, MIN.tan, MIN.mauve, MIN.khaki, MIN.sand, MIN.rust],
  [MIN.grey, MIN.ochre, MIN.mauve, MIN.sand, MIN.rust, MIN.tan, MIN.slate, MIN.khaki],
];
// the outline: crest(x) (a floor plus blunt gaussian summits) times a concave envelope (1 - t)^p beyond the crest
function massif(r, w, h, { summits = 1 + Math.floor(r() * 3), crest = 0.1 + r() * 0.2, p = 1.75 + r() * 0.45, floor = 0.8, n = 64 } = {}) {
  const half = w / 2, a = w * crest, c0 = (r() - 0.5) * w * 0.12, ph = r() * 6, S = [];
  for (let i = 0; i < summits; i++) S.push({ c: c0 + (summits > 1 ? (i / (summits - 1) - 0.5) * 1.8 * a : 0) + (r() - 0.5) * a * 0.3, k: 0.72 + r() * 0.22, s: w * (0.05 + r() * 0.04) });
  S[Math.floor(r() * summits)].k = 1;
  const L = c0 - a, R = c0 + a;
  const top = (x) => {
    let b = 0; for (const q of S) b = Math.max(b, q.k * Math.exp(-(((x - q.c) / q.s) ** 2)));
    const t = x < L ? (L - x) / (L + half) : x > R ? (x - R) / (half - R) : 0;
    return Math.max(0.04, h * (floor + (1 - floor) * b) * (1 + 0.012 * Math.sin(x * 1.9 + ph)) * Math.max(0, 1 - t) ** p);
  };
  const pts = [[half, 0]];
  for (let i = 1; i < n; i++) { const x = half - (i / n) * w; pts.push([x, top(x)]); }
  pts.push([-half, 0]);
  S.sort((u, v) => u.c - v.c);
  // the shade faces: from each summit's terminator to the col on its right (or the far end), out of the key
  const faces = S.map((q, i) => {
    let xr = half, ym = Infinity;
    if (i < S.length - 1) for (let x = q.c; x <= S[i + 1].c; x += 0.1) { const y = top(x); if (y < ym) { ym = y; xr = x; } }
    return { x0: q.c, y0: top(q.c), xr, last: i === S.length - 1 };
  });
  return { pts, top, S, faces, w, h, half };
}
const facePath = (g, M, f) => {
  const { top, half } = M, foot = f.x0 + (f.xr - f.x0) * (f.last ? 0.16 : 0.3);
  g.beginPath(); g.moveTo(f.x0, f.y0 + 0.4);
  g.quadraticCurveTo(f.x0 + (foot - f.x0) * 0.15, f.y0 * 0.45, foot, -0.3);
  if (f.last) { g.lineTo(half + 1, -0.3); g.lineTo(half + 1, 0.3); }
  else { g.lineTo(f.xr + (f.xr - f.x0) * 0.25, -0.3); g.lineTo(f.xr, top(f.xr)); }
  for (let x = f.xr; x >= f.x0; x -= 0.25) g.lineTo(x, top(x) + 0.4);
  g.closePath();
};
// the print: col is the layer's tone (its value step); dip/phase/bands shared by a stack so the strata run on
const paintMassif = (M, col, { bands = BANDS[0], dip = 0.08, bph = 0, snow = false, streaks = 1, fans = true } = {}) => (P) => {
  const { box, r } = P, { top, faces, w, h } = M;
  const tone = (c, k = 0) => P2.shade(P2.mix(c, col, 0.3), k);
  const shadeOf = (c) => P2.mix(P2.shade(P2.mix(c, col, 0.3), -0.34), '#3a2a5a', 0.3);
  const bandY = Array.from({ length: bands.length + 1 }, (_, i) => -h * 0.25 + i * h * (1.5 / bands.length) * (0.75 + 0.5 * Math.abs(Math.sin(i * 2.3 + bph))));
  const yAt = (i, x) => bandY[i] + dip * x + 0.22 * Math.sin(x * 0.27 + i * 1.7 + bph);
  const drawBands = (g, f) => { for (let i = 0; i < bands.length; i++) { g.fillStyle = f(bands[i]); g.beginPath(); g.moveTo(box.x0 - 1, yAt(i, box.x0 - 1)); for (let x = box.x0; x <= box.x1 + 1; x += 0.6) g.lineTo(x, yAt(i, x)); for (let x = box.x1 + 1; x >= box.x0 - 1; x -= 0.6) g.lineTo(x, yAt(i + 1, x) + 0.02); g.fill(); } };
  P.gradient(tone(col, 0.1), tone(col, -0.06), 0.4); P.felt(0.45);
  // the mineral bands, warm and bright on the lit faces
  P.layer((g) => drawBands(g, (c) => tone(c, 0.08)), col, { lip: 0.35, shadow: 0.35 });
  // the shade faces: the same strata, deep umber-violet, cut along a hard terminator from each summit
  P.layer((g) => { g.save(); g.beginPath(); for (const f of faces) facePath(g, M, f); g.clip(); g.fillStyle = shadeOf(col); g.fillRect(box.x0 - 1, -1, box.w + 2, box.h + 2); drawBands(g, shadeOf); g.restore(); }, shadeOf(col), { lip: 0.25, shadow: 0.6 });
  // the scree streaks: fine tapered gullies down the fall line, dark ones and pale ones (chunky, not hairlines)
  if (streaks) {
    const dark = P2.mix(P2.shade(col, -0.3), '#3c2c58', 0.3), pale = P2.shade(P2.mix(col, MIN.sand, 0.35), 0.1), nS = Math.round(w / 1.25 * streaks);
    const streak = (x) => { const yt = top(x) + 0.1 - (r() < 0.6 ? 0 : r() * 0.8); if (yt < h * 0.18) return; const Lh = yt * (0.15 + r() * r() * 0.7), yb = yt - Lh, lean = Math.sign(x - (M.S[0].c + M.S[M.S.length - 1].c) / 2 + 0.01) * Lh * 0.08, wb = 0.14 + r() * 0.3; D.poly(dEnv.g, [[x - 0.07, yt], [x + 0.07, yt], [x + lean + wb / 2, yb], [x + lean, yb - 0.25], [x + lean - wb / 2, yb]]); };
    const dEnv = {};
    P.layer((g) => { dEnv.g = g; g.fillStyle = dark; for (let k = 0; k < nS; k++) streak(box.x0 + r() * box.w); }, dark, { lip: 0.15, shadow: 0.25 });
    P.layer((g) => { dEnv.g = g; g.fillStyle = pale; for (let k = 0; k < nS * 0.35; k++) streak(box.x0 + r() * box.w); }, pale, { lip: 0.4, shadow: 0.2 });
  }
  // talus fans at the foot: pale grey cones with concave sides spilling onto the valley floor
  if (fans) {
    const fc = P2.mix(C.scree, col, 0.3), nF = Math.max(2, Math.round(w / 3.6));
    P.layer((g) => { g.fillStyle = fc; for (let k = 0; k < nF; k++) { const x = box.x0 + (k + 0.3 + r() * 0.4) / nF * box.w, ya = Math.min(top(x) * 0.55, h * (0.14 + r() * 0.12)), wf = 1.2 + r() * 1.4; if (ya < 0.4) continue; g.beginPath(); g.moveTo(x - wf, -0.2); g.quadraticCurveTo(x - wf * 0.25, ya * 0.25, x, ya); g.quadraticCurveTo(x + wf * 0.25, ya * 0.25, x + wf, -0.2); g.fill(); } }, fc, { lip: 0.6, shadow: 0.5 });
  }
  // snow: a THIN streaky dusting on the highest crest only, running down the gullies; blue-violet on the shade faces
  if (snow) {
    const ph = r() * 6, line = h * 0.74;
    const dust = (g) => { g.beginPath(); let on = false;
      for (let x = box.x0; x <= box.x1; x += 0.2) { const t = top(x); if (t < line) { if (on) { g.closePath(); g.fill(); g.beginPath(); on = false; } continue; }
        const th = 0.12 + 0.22 * Math.abs(Math.sin(x * 1.4 + ph)) * (t - line) / (h - line + 0.01); if (!on) { g.moveTo(x, t + 0.1); on = true; } g.lineTo(x, t + 0.1); g.lineTo(x + 0.1, t - th); }
      if (on) { g.closePath(); g.fill(); }
      const rr = P2.rng(Math.round(ph * 1000));
      for (let k = 0; k < w * 0.7; k++) { const x = box.x0 + rr() * box.w, t = top(x); if (t < line + 0.3) continue; const Lh = 0.4 + rr() * 1.3 * (t - line) / (h - line), wd = 0.12 + rr() * 0.1, lean = (rr() - 0.5) * 0.3; D.poly(g, [[x - wd, t - 0.05], [x + wd, t - 0.05], [x + lean, t - Lh]]); } };
    P.layer((g) => { g.fillStyle = C.snow; dust(g); }, C.snow, { lip: 0.7, shadow: 0.7 });
    P.layer((g) => { g.save(); g.beginPath(); for (const f of faces) facePath(g, M, f); g.clip(); g.fillStyle = C.snowShade; dust(g); g.restore(); }, C.snowShade, { lip: 0.2, shadow: 0.2 });
  }
  P.innerShade('#1c1c48', { alpha: 0.16, blurPx: 10 });
};
// a stack of nested massif sails beside the route, the plane flies between: back tallest and coolest (with the snow
// dusting if any), each nearer one lower, warmer and lighter; the front one the low grey talus skirt
const MASSIF_TONES = ['#8e8498', '#a2887c', '#b8966e', '#c6aa82', '#c4b8a2'];
function massifStack(W, x, z, side, { w = 30, h = 11, n = 4, turn = 0.5, snow = false, seed = 1, res = 0.4 } = {}) {
  const r = W.rng(seed), yaw = Math.atan2(W.routeX(z) - x, 39) - side * turn, layers = [];
  const bands = BANDS[seed % BANDS.length], dip = (r() - 0.5) * 0.22, bph = r() * 6;
  for (let k = 0; k < n; k++) {
    const f = [1, 0.78, 0.58, 0.36][k] ?? 0.3, wk = w * [1, 0.94, 0.86, 0.9][k], M = massif(r, wk, h * f, k === n - 1 ? { summits: 2, crest: 0.22, p: 1.5, floor: 0.75 } : {});
    layers.push({ pts: P2.roughen(M.pts, r, { amp: 0.008 }), d: k * 1.8, dx: (r() - 0.5) * 3, yaw: (k % 2 ? 1 : -1) * 0.05,
      paint: paintMassif(M, MASSIF_TONES[k + (n < 4 ? 1 : 0)], { bands, dip, bph, snow: snow && k === 0, streaks: k === n - 1 ? 0.6 : 1 }) });
  }
  W.H.stack(x, z, layers, { yaw, res });
  return yaw;
}

// ---- the pieces ----------------------------------------------------------------------------------------------------
// a Ladakhi chorten: a stepped whitewashed base, a bell-shaped dome, the ringed spire with a sun-and-moon finial
const chorten = (r) => { const s = 0.95 + r() * 0.45, band = r() < 0.4 ? C.ochre : C.red, weathered = r() < 0.25; return P2.drawnPiece((g, ink) => {
  const wh = weathered ? '#e4ded2' : C.white;
  g.fillStyle = ink(P2.shade(wh, -0.08)); D.rect(g, -1.15 * s, 0, 2.3 * s, 0.45 * s);
  g.fillStyle = ink(wh); D.rect(g, -0.95 * s, 0.42 * s, 1.9 * s, 0.4 * s); D.rect(g, -0.78 * s, 0.8 * s, 1.56 * s, 0.32 * s);
  g.fillStyle = ink(band); D.rect(g, -0.95 * s, 0.76 * s, 1.9 * s, 0.1 * s);
  g.fillStyle = ink(wh); D.poly(g, [[-0.62 * s, 1.1 * s], [0.62 * s, 1.1 * s], [0.7 * s, 1.5 * s], [0.5 * s, 2.05 * s], [-0.5 * s, 2.05 * s], [-0.7 * s, 1.5 * s]]);
  g.fillStyle = ink(P2.shade(wh, -0.06)); D.rect(g, -0.36 * s, 2.0 * s, 0.72 * s, 0.28 * s);
  g.fillStyle = ink(band); D.poly(g, [[-0.28 * s, 2.26 * s], [0.28 * s, 2.26 * s], [0.1 * s, 3.4 * s], [-0.1 * s, 3.4 * s]]);
  g.fillStyle = ink(P2.shade(band, 0.25), 'print'); for (let k = 0; k < 6; k++) D.rect(g, -0.24 * s + k * 0.03 * s, 2.36 * s + k * 0.17 * s, (0.48 - k * 0.06) * s, 0.06 * s);
  g.fillStyle = ink(C.gold); D.ell(g, 0, 3.5 * s, 0.17 * s, 0.13 * s); D.poly(g, [[-0.06 * s, 3.55 * s], [0.06 * s, 3.55 * s], [0, 3.85 * s]]);
  g.fillStyle = ink('#3a2a34', 'print'); D.rect(g, -0.14 * s, 1.35 * s, 0.28 * s, 0.38 * s, 0.12 * s);
}, { w: 2.5 * s, h: 3.95 * s, name: 'chorten' }); };
// a string (two strings) of prayer flags sagging between two poles: five colours repeating
const flagString = (r) => { const w = 4.2 + r() * 1.8, n = Math.round(w / 0.32), h0 = 2.8 + r() * 0.5; return P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.wood); D.rect(g, -w / 2, 0, 0.16, h0 + 0.2); D.rect(g, w / 2 - 0.16, 0, 0.16, h0 - 0.2);
  for (const [dy, sag] of [[0, 0.55], [-0.6, 0.45]]) {
    const y = (t) => h0 + dy - 0.3 * t - Math.sin(t * Math.PI) * sag;
    for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, x = -w / 2 + t * w, yy = y(t); g.fillStyle = ink(FLAGS[(k + (dy ? 2 : 0)) % 5]); D.poly(g, [[x - 0.18, yy + 0.06], [x + 0.18, yy + 0.06], [x + 0.2 + Math.sin(k) * 0.05, yy - 0.44], [x - 0.16 + Math.sin(k) * 0.05, yy - 0.44]]); }
  }
  g.fillStyle = ink(C.ink, 'print'); for (let k = 0; k < n; k += 2) { const t = (k + 0.5) / n, x = -w / 2 + t * w, yy = h0 - 0.3 * t - Math.sin(t * Math.PI) * 0.55; D.ell(g, x, yy - 0.2, 0.07, 0.07); }
}, { w: w + 0.6, h: h0 + 0.5, name: 'flag string' }); };
// a lung-ta fan: a tall pole with strings of flags fanning down to stones on both sides, the mass of a pass or a roof
const flagFan = (r) => { const H = 4.8 + r() * 1.0, strings = 3, sp = 2.6 + r() * 0.8; return P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.wood); D.rect(g, -0.1, 0, 0.2, H + 0.3);
  for (const s of [-1, 1]) for (let q = 0; q < strings; q++) {
    const x0 = 0, y0 = H - q * 0.55, x1 = s * (sp + q * 0.55), y1 = 0.3, n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 0.3);
    for (let k = 1; k < n; k++) { const t = k / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * 0.35; g.fillStyle = ink(FLAGS[(k + q * 2 + (s > 0 ? 1 : 0)) % 5]); D.poly(g, [[x - 0.17, y + 0.04], [x + 0.17, y + 0.04], [x + 0.17, y - 0.38], [x - 0.17, y - 0.38]]); }
    g.fillStyle = ink(C.white); D.ell(g, x1, 0.22, 0.28, 0.2);
  }
  g.fillStyle = ink(C.white); D.ell(g, 0, 0.34, 0.6, 0.32);
  g.fillStyle = ink(C.gold); D.ell(g, 0, H + 0.4, 0.16, 0.18);
}, { w: 2 * (sp + strings * 0.55) + 1.4, h: H + 0.9, name: 'flag fan' }); };
// a darchok: a tall pole wrapped in a long vertical prayer banner
const darchok = (r) => { const c = FLAGS[Math.floor(r() * 5)], c2 = FLAGS[(Math.floor(r() * 4) + 1) % 5], H = 4.6 + r() * 1.2; return P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.wood); D.rect(g, -0.09, 0, 0.18, H);
  g.fillStyle = ink(C.white); D.ell(g, 0, 0.3, 0.55, 0.28);
  g.fillStyle = ink(c); D.poly(g, [[0.06, H - 0.3], [0.72, H - 0.5], [0.8, 1.5], [0.06, 1.7]]);
  g.fillStyle = ink(c2); D.poly(g, [[0.06, H - 0.3], [0.4, H - 0.4], [0.42, 1.6], [0.06, 1.7]]);
  g.fillStyle = ink(C.ink, 'print'); for (let k = 0; k < 6; k++) D.rect(g, 0.5, 2.0 + k * 0.42, 0.22, 0.05);
  g.fillStyle = ink(C.gold); D.ell(g, 0, H + 0.08, 0.15, 0.17);
}, { w: 1.9, h: H + 0.45, name: 'darchok' }); };
const maniWall = (r) => { const w = 5 + r() * 2.5; return [P2.roughen(P2.shape.roundedRect(w, 1.15, 0.25), r, { amp: 0.02 }), (P) => {
  const { box, r: pr } = P;
  P.gradient(P2.shade(C.screeDark, 0.1), P2.shade(C.screeDark, -0.12), 0.4); P.felt(0.5);
  P.layer((g) => { for (let x = box.x0 + 0.05; x < box.x1 - 0.3; x += 0.58) { g.fillStyle = [P2.shade(C.scree, 0.1), C.screeDark, P2.mix(C.scree, C.tan, 0.4)][Math.floor(pr() * 3)]; D.ell(g, x + 0.27, 0.48 + (pr() - 0.5) * 0.1, 0.27, 0.25); } }, C.scree, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = P2.rgba('#f4eedc', 0.85); for (let x = box.x0 + 0.05; x < box.x1 - 0.3; x += 1.16) { const cx = x + 0.27; D.rect(g, cx - 0.14, 0.4, 0.28, 0.06); D.rect(g, cx - 0.1, 0.55, 0.2, 0.06); } }, C.white, { lip: 0.3 });   // carved om mani
  P.layer((g) => { g.fillStyle = C.white; for (let x = box.x0 + 0.2; x < box.x1 - 0.2; x += 0.45) D.ell(g, x, box.y1 - 0.12, 0.2, 0.14); }, C.white, { lip: 0.8 });
  P.innerShade('#22224a', { alpha: 0.28, blurPx: 6 });
}]; };
const poplar = (r) => { const h = 6.2 + r() * 2.2; return [P2.roughen(flameOutline(r, { w: h * 0.2, h, tw: 0.3 }), r), (P) => {
  const { box, r: pr } = P;
  P.gradient(P2.shade(C.poplar, 0.1), P2.shade(C.poplar, -0.12), 0.55); P.felt(0.7);
  P.layer((g) => { for (let k = 0; k < 18; k++) { g.fillStyle = k % 3 ? C.poplarLight : '#c8b848'; P2.fillLeaf(g, (pr() - 0.5) * box.w * 0.6, box.h * (0.2 + pr() * 0.72), box.w * 0.34, Math.PI / 2 + (pr() - 0.5) * 0.7, 0.42); } }, C.poplarLight, { lip: 0.6, depth: 0.7 });
  P.layer((g) => { g.fillStyle = '#e0d8cc'; D.rect(g, -0.15, -0.1, 0.3, box.h * 0.18, 0.05); }, '#e0d8cc', { lip: 0.7 });
  P.innerShade('#1a2410', { alpha: 0.3, blurPx: 7 });
}]; };
const buckthorn = (r) => { const w = 1.7 + r() * 0.8; return [P2.roughen(mound(r, w, w * 0.62, 8, 0.3), r), (P) => {
  const { box, r: pr } = P;
  P.gradient('#9aa284', '#727a62', 0.5); P.felt(0.5);
  P.layer((g) => { g.fillStyle = '#b8bca0'; for (let k = 0; k < 7; k++) P2.fillLeaf(g, box.x0 + box.w * (0.12 + k * 0.12), box.h * 0.4, box.h * 0.6, Math.PI / 2 + (k - 3) * 0.22, 0.22); }, '#b8bca0', { lip: 0.6 });
  P.layer((g) => { g.fillStyle = '#f08a2a'; for (let k = 0; k < 14; k++) D.ell(g, box.x0 + box.w * (0.12 + pr() * 0.76), box.h * (0.3 + pr() * 0.55), 0.1, 0.1); }, '#f08a2a', { lip: 0.6 });
  P.innerShade('#22243a', { alpha: 0.3, blurPx: 5 });
}]; };
const boulder = (col) => (r) => { const w = 1.6 + r() * 2.2; return [P2.roughen(mound(r, w, w * (0.5 + r() * 0.25), 4, 0.16), r), (P) => {
  const { box } = P;
  P.gradient(P2.shade(col, 0.16), P2.shade(col, -0.1), 0.4); P.felt(0.5);
  P.layer((g) => { g.fillStyle = P2.shade(col, -0.22); D.poly(g, [[box.x0 + box.w * 0.55, box.y1 + 0.1], [box.x1 + 0.1, 0], [box.x0 + box.w * 0.38, 0]]); }, col, { lip: 0.4 });
  P.layer((g) => { g.fillStyle = P2.shade(col, 0.24); D.poly(g, [[box.x0 + box.w * 0.5, box.y1], [box.x0 + box.w * 0.18, box.h * 0.3], [box.x0 + box.w * 0.4, box.h * 0.25]]); }, col, { lip: 0.7 });
  speckle(P, col); P.innerShade('#1c1c48', { alpha: 0.3, blurPx: 6 });
}]; };
const cairn = (r) => { const n = 4 + Math.floor(r() * 3); return P2.drawnPiece((g, ink) => {
  for (let k = 0; k < n; k++) { g.fillStyle = ink(k % 2 ? C.white : [C.scree, C.tan, C.screeDark][k % 3]); D.ell(g, (k % 2 ? 0.05 : -0.05), 0.2 + k * 0.3, 0.55 - k * 0.06, 0.2); }
  g.fillStyle = ink(C.wood); D.rect(g, -0.04, n * 0.3, 0.08, 0.7);
  g.fillStyle = ink(FLAGS[n % 5]); D.poly(g, [[0.04, n * 0.3 + 0.68], [0.42, n * 0.3 + 0.58], [0.04, n * 0.3 + 0.42]]);
}, { w: 1.3, h: n * 0.3 + 0.95, name: 'cairn' }); };
// a Bactrian camel: two shaggy humps, a long woolly neck, a bright saddle cloth
const camel = (r) => { const c = r() < 0.5 ? C.camel : '#b48a5c', cloth = [C.red, C.blue, C.green][Math.floor(r() * 3)], dk = C.camelDark; return P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(P2.shade(c, -0.14)); for (const x of [-0.8, -0.5, 0.5, 0.8]) { D.rect(g, x - 0.13, 0, 0.26, 1.25, 0.08); D.ell(g, x, 0.62, 0.17, 0.13); }
  g.fillStyle = ink(c); D.ell(g, 0, 1.5, 1.1, 0.5); D.ell(g, -0.45, 2.0, 0.42, 0.6); D.ell(g, 0.42, 2.0, 0.42, 0.6);
  g.fillStyle = ink(dk); D.ell(g, -0.45, 2.36, 0.36, 0.3); D.ell(g, 0.42, 2.36, 0.36, 0.3);   // shaggy hump caps
  g.fillStyle = ink(c); D.poly(g, [[0.75, 1.75], [0.95, 1.3], [1.45, 2.45], [1.2, 2.65]]); D.ell(g, 1.52, 2.62, 0.38, 0.22);
  g.fillStyle = ink(dk); D.poly(g, [[0.95, 1.3], [1.15, 1.25], [1.42, 2.3], [1.25, 2.4]]); D.ell(g, 1.38, 2.8, 0.2, 0.12);   // the woolly throat and forelock
  g.fillStyle = ink(cloth); D.rect(g, -0.16, 1.1, 0.34, 0.95, 0.06); g.fillStyle = ink(C.yellow, 'print'); for (let k = 0; k < 3; k++) D.rect(g, -0.13, 1.25 + k * 0.25, 0.28, 0.07);
  g.fillStyle = ink(C.ink, 'print'); D.ell(g, 1.64, 2.68, 0.05, 0.05);
  g.fillStyle = ink(dk); D.poly(g, [[-1.05, 1.65], [-1.3, 1.05], [-1.15, 1.0], [-0.98, 1.45]]);
}, { w: 4.1, h: 3.1, name: 'bactrian camel' }); };
const tuft = (r) => { const w = 1.0 + r() * 0.5; return [P2.shape.mound(r, { w, h: w * 0.7, lobes: 6, depth: 0.5 }), (P) => { P.gradient('#c4b088', '#a08c66', 0.5); P.layer((g) => { g.fillStyle = '#e0d0a8'; for (let k = 0; k < 5; k++) P2.fillLeaf(g, P.box.x0 + P.box.w * (0.15 + k * 0.18), P.box.h * 0.5, P.box.h * 0.6, Math.PI / 2 + (k - 2) * 0.25, 0.25); }, '#e0d0a8', { lip: 0.5 }); P.innerShade('#22224a', { alpha: 0.25, blurPx: 4 }); }]; };

// monastery walls: whitewash, rows of dark trapezoid windows in black frames with wooden lintels, a maroon (or ochre)
// parapet band; the top temple red over white
const monWall = (kind, seed, vis = 99) => (P) => {
  const { box } = P, r = P2.rng(seed), Hh = box.h, red = kind === 'red', band = kind === 'ochre' ? C.ochre : C.maroon;
  P.gradient(P2.shade(C.white, 0.02), P2.shade(C.whiteShade, 0.05), 0.5); P.felt(0.5);
  if (red) P.layer((g) => { g.fillStyle = C.maroon; D.rect(g, box.x0 - 0.1, Hh - 2.6, box.w + 0.2, 2.6); }, C.maroon, { lip: 0.7 });
  P.layer((g) => { g.fillStyle = red ? C.white : band; D.rect(g, box.x0 - 0.1, Hh - 0.55, box.w + 0.2, 0.42); }, band, { lip: 0.7 });
  P.layer((g) => { g.fillStyle = '#2a1e1e'; D.rect(g, box.x0 - 0.1, Hh - 0.13, box.w + 0.2, 0.13); }, '#2a1e1e', { lip: 0.3 });
  if (red) P.layer((g) => { g.fillStyle = C.gold; for (let x = box.x0 + 0.4; x < box.x1 - 0.2; x += 0.8) D.ell(g, x, Hh - 0.34, 0.15, 0.15); }, C.gold, { lip: 0.6 });
  const rows = Math.max(1, Math.floor((Hh - 1.0) / 1.25));
  for (let row = 0; row < rows; row++) {
    const y = Hh - 1.6 - row * 1.25; if (y < 0.3 || y < Hh - vis - 0.6) break; const step = 0.95 + r() * 0.3;
    P.layer((g) => { g.fillStyle = '#1e1a1e'; for (let x = box.x0 + 0.5; x < box.x1 - 0.4; x += step) D.poly(g, [[x - 0.32, y - 0.05], [x + 0.32, y - 0.05], [x + 0.22, y + 0.72], [x - 0.22, y + 0.72]]); }, '#1e1a1e', { lip: 0.3 });
    P.layer((g) => { g.fillStyle = red && y > Hh - 2.6 ? '#e8c878' : '#5a3a2a'; for (let x = box.x0 + 0.5; x < box.x1 - 0.4; x += step) D.rect(g, x - 0.18, y + 0.12, 0.36, 0.44, 0.05); }, '#5a3a2a', { lip: 0.5 });
    P.layer((g) => { g.fillStyle = C.wood; for (let x = box.x0 + 0.5; x < box.x1 - 0.4; x += step) D.rect(g, x - 0.36, y + 0.72, 0.72, 0.12); }, C.wood, { lip: 0.6 });
  }
  P.innerShade('#4a4a7a', { alpha: 0.2, blurPx: 10 });
};
const flatRoof = (P) => { P.gradient('#d6ccc0', '#c2b8ac', 0.5); P.felt(0.4); P.marks('dot', { color: '#7a6a5a', alpha: 0.35, size: 0.03, density: 0.35 }); P.innerShade('#3a3a5a', { alpha: 0.15, blurPx: 6 }); };
const goldFinial = (W, seed) => W.card(P2.fromDrawing((g) => { D.rect(g, -0.16, 0, 0.32, 0.5); D.ell(g, 0, 0.7, 0.36, 0.3); D.rect(g, -0.08, 0.9, 0.16, 0.4); D.ell(g, 0, 1.38, 0.14, 0.14); }, { w: 0.9, h: 1.6, name: 'ganjira' }),
  (P) => { P.gradient(P2.shade(C.gold, 0.18), P2.shade(C.gold, -0.18), 0.5); P.layer((g) => { g.fillStyle = '#f0d070'; D.ell(g, -0.08, 0.75, 0.12, 0.12); }, '#f0d070', { lip: 0.5 }); }, seed, { folds: ['bottom'] });

// ---- the state ---------------------------------------------------------------------------------------------------
const lifeAt = { camels: [] };
const streamA = (W, z) => W.laneX(z) + 5.6 + Math.sin(z * 0.33) * 0.9;     // the Indus-side stream, right of the track
const streamB = (W, z) => W.laneX(z) - 13.5 + Math.sin(z * 0.29) * 1.0;    // the Shyok-side stream behind the dunes
const shore = (W, z) => W.laneX(z) - 3.8 - 0.6 * Math.sin(z * 0.31);
const inLake = (W, x, z) => z < Z.lake0 && z > Z.lake1 && x < shore(W, z) && x > W.laneX(z) - 22 + Math.sin(z * 0.2) * 1.5;

export default {
  id: 'ladakh', name: 'Ladakh', short: 'Ladakh',
  line: 'A cold desert between bare snow-topped ridges: chortens, prayer flags in the wind, Thiksey on its hill, Pangong blue.',
  town: 'Leh',
  stamp: { color: '#2e6cb5', svg: '<svg viewBox="0 0 20 24"><path d="M1 21 6.5 9l3 5 3.5-7L19 21z" fill="#f4f1ea"/><path d="m6.5 9 1.4 3H5.2zM13 7l1.8 4h-3.5z" fill="#2e6cb5"/><path d="M2 4h2.6v2H2zM5.6 3.4h2.6v2H5.6zM9.2 3h2.6v2H9.2zM12.8 3.4h2.6v2h-2.6zM16.4 4H19v2h-2.6z" fill="#e8c23a"/></svg>' },
  ground: C.ground, wash: C.wash,
  light: { key: '#eaf0ff', ki: 3.8, dir: [-0.62, 1.2, 0.42], fill: '#90a2ec', fi: 0.75, sky: '#d0dcff', skyG: '#7a7468', si: 0.5, leak: '#5a5aa8',
    post: { haze: '#c2c8e6', shadowTint: '#1c1c58', aoTint: '#2a2a6a', greenDesat: 0.25, saturation: 0.96, exposure: 0.8, contrast: 1.28, tint: [0.97, 0.99, 1.04] } },
  alt: 9.4,
  thread: [{ z: Z.thiksey, w: 9 }],

  paintGround(t, W, span) {
    const { g, ppu, X, Z: ZZ, rnd, torn, band, ribbon, drifts, water } = t, { zNear, zFar } = span;
    const z0 = zFar - 40, z1 = zNear + 4;
    // grey scree fans and darker gravel spills under the ridges on both sides
    for (let k = 0; k < 56; k++) {
      const z = z1 - rnd() * (z1 - z0), sd = rnd() < 0.5 ? -1 : 1, x = W.laneX(z) + sd * (11 + rnd() * 16), w = 6 + rnd() * 8, d = 3 + rnd() * 5;
      if (inLake(W, x, z)) continue;
      torn([[x + (rnd() - 0.5) * 2, z - d], [x + w / 2, z + d * 0.5], [x - w / 2, z + d * 0.5]], P2.rgba(k % 3 ? C.scree : C.screeDark, 0.5), 'rgba(246,244,238,0.35)');
    }
    // the Nubra sand: a pale torn sheet under the dunes
    torn(band((z) => W.laneX(z) - 8.5, () => 5.2, Z.dunes1 - 2, Z.dunes0 + 2), P2.rgba(C.sand, 0.9), 'rgba(250,246,236,0.6)');
    // the two glacial streams: a pale gravel bed, the milky turquoise water, a bright thread
    // the Indus and the Shyok: BRAIDED: a wide pale grey-white gravel bed, milky threads splitting and rejoining over it
    for (const [fx, a, b, bw] of [[(z) => streamA(W, z) - 1.1, -410, zNear + 2, 4.2], [(z) => streamB(W, z) - 0.6, Z.dunes1 - 1, -408, 3.2]]) {
      ribbon(fx, bw, P2.rgba(C.gravel, 0.9), a, b, 0.5);
      ribbon(fx, bw * 0.55, P2.rgba(P2.shade(C.gravel, -0.08), 0.6), a, b, 0.4);
      for (let k = 0; k < 3; k++) { const f = (z) => fx(z) + bw * 0.32 * Math.sin(z * (0.42 + k * 0.09) + k * 2.1); ribbon(f, 0.5, P2.rgba(C.stream, 0.92), a, b, 0.2); ribbon(f, 0.16, P2.rgba('#eef8f6', 0.8), a, b, 0.1); }
    }
    // PANGONG: a salt rim, a turquoise shallows band, the vivid blue, the deep ultramarine out in the lake
    const Lp = [], Ls = [];
    for (let z = Z.lake0; z >= Z.lake1; z -= 1.2) Lp.push([shore(W, z), z]);
    for (let z = Z.lake1; z <= Z.lake0; z += 2.5) Lp.push([W.laneX(z) - 22 + Math.sin(z * 0.2) * 1.5, z]);
    for (let z = Z.lake0 - 1; z >= Z.lake1 + 1; z -= 1.2) Ls.push([shore(W, z) - 1.8 - 0.5 * Math.sin(z * 0.5), z]);
    for (let z = Z.lake1 + 1; z <= Z.lake0 - 1; z += 2.5) Ls.push([W.laneX(z) - 20.5 + Math.sin(z * 0.2) * 1.5, z]);
    water(Lp, { colors: [C.lake[0], null], rim: '#efeae0', marks: 'none', inset: 0.9 });
    water(Ls, { colors: [C.lake[1], C.lake[2]], rim: null, inset: 0.55, flow: 0.4, markColor: 'rgba(230,246,255,0.75)', density: 0.7 });
    // the jeep track: a pale torn gravel strip, tyre ruts, ending at the last chorten
    torn(band(W.laneX, (z) => 1.3 + Math.sin(z * 0.41) * 0.14, -474, z1), C.road, 'rgba(250,248,240,0.7)');
    for (const sd of [-1, 1]) ribbon((z) => W.laneX(z) + sd * 0.55, 0.2, P2.rgba(P2.shade(C.road, -0.22), 0.6), -473, z1, 0.08);
    // mani pebbles and grit gathered in drifts (never on the water)
    drifts((px, py) => {
      const x = W.H.bounds.x0 + px / ppu, z = W.H.bounds.z0 + py / ppu; if (inLake(W, x, z)) return;
      g.fillStyle = rnd() < 0.3 ? P2.rgba(C.white, 0.8) : P2.rgba(rnd() < 0.6 ? C.screeDark : '#8a8478', 0.5);
      g.beginPath(); g.ellipse(px, py, 1.6 + rnd() * 1.4, 1.2, rnd() * 3, 0, 7); g.fill();
    }, { n: 24000 });
    void X; void ZZ;
  },

  *build(W, span) {
    const { H, laneX } = W, { zNear } = span;
    lifeAt.camels.length = 0;
    const ok = (x, z, m = 0) => !inLake(W, x, z) && !inLake(W, x + 1.2, z) && W.free(x, z, m);
    const S = {};
    for (const [k, mk, n, cross] of [['chorten', chorten, 5, 'half'], ['flags', flagString, 4, false], ['fan', flagFan, 3, false], ['darchok', darchok, 4, false], ['mani', maniWall, 2, false], ['poplar', poplar, 5, true], ['buckthorn', buckthorn, 3, false], ['rockU', boulder(C.umber), 3, false], ['rockT', boulder(C.tan), 3, false], ['rockS', boulder(C.screeDark), 3, false], ['rockR', boulder(C.rust), 2, false], ['cairn', cairn, 3, false], ['camel', camel, 3, false], ['tuft', tuft, 3, false]]) {
      S[k] = W.stamp(mk, n, { cross: !!cross, salt: 900 + k.length * 29 + n * 3 }); if (cross === 'half') for (const v of S[k]) v.cross = 'half';
      yield;
    }
    const flagsAt = (kind, x, z, o = {}) => { if (!ok(x, z, 0.2)) return null; const h = W.place(S[kind], x, z, { sway: 0.9, ...o }); W.mark(x, z, kind === 'fan' ? 3 : 1.6); return h; };

    // ---- THIKSEY: whitewashed blocks in tiers climbing a rocky hill to the red-and-white temple on top ------------------
    {
      const z = Z.thiksey, x = laneX(z) + 11.2, yaw = W.yawFor(x, z) - 0.12, ca = Math.cos(yaw), sa = Math.sin(yaw);
      const at = (u, v) => [x + u * ca + v * sa, z - u * sa + v * ca];
      // the hill behind: barren ochre-umber sails, the back one tallest
      { const [hx, hz] = at(0.5, -9.6); const r = W.rng(71);
        H.stack(hx, hz, [0, 1, 2].map((k) => { const R = massif(r, 30 - k * 3.5, 15 - k * 2.4, { summits: 2, crest: 0.16, p: 1.6 }); return { pts: P2.roughen(R.pts, r, { amp: 0.012 }), d: k * 1.5, dx: (k - 1) * 0.8, paint: paintMassif(R, MASSIF_TONES[k + 1], { bands: BANDS[0], dip: 0.06, bph: 1.3 }) }; }), { yaw, res: 0.45 }); }
      yield;
      // tiers back to front: [v, rock height in front of the tier, blocks [u, w, d, h, kind]]
      // [v, the hill's height at this tier (a rock ledge in front of its feet), blocks [u, w, d, h above the rock, kind]];
      // each ledge stands taller than the tier in front, so from the camera every tier rises out of the hill above the next
      const tiers = [
        [-6.4, 9.6, [[-0.6, 3.8, 2.8, 4.2, 'red'], [2.9, 2.4, 2.2, 2.6, 'white'], [-3.9, 2.2, 2.2, 2.2, 'ochre']]],
        [-3.3, 6.5, [[-4.5, 2.6, 2.2, 2.4, 'white'], [-1.6, 2.8, 2.2, 2.0, 'maroon'], [1.4, 2.6, 2.2, 2.7, 'white'], [4.3, 2.2, 2.0, 2.2, 'white']]],
        [-0.2, 3.4, [[-3.7, 2.6, 2.2, 2.6, 'white'], [-0.7, 2.4, 2.0, 2.1, 'ochre'], [2.3, 2.8, 2.2, 2.8, 'white'], [5.2, 2.0, 2.0, 2.0, 'maroon']]],
        [2.9, 0, [[-5.1, 2.4, 2.0, 2.6, 'white'], [-2.1, 2.6, 2.0, 2.3, 'maroon'], [0.9, 2.4, 2.0, 2.8, 'white'], [3.8, 2.2, 2.0, 2.2, 'white']]],
      ];
      let top = null, bi = 0;
      for (const [ti, [v, rockH, blocks]] of tiers.entries()) {
        for (const [u, w, d, hv, kind] of blocks) {
          const h = rockH + hv;
          const [bx, bz] = at(u, v), isTop = ti === 0 && kind === 'red';
          const node = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'flat', center: true, paper: H.paper, seed: 1500 + bi * 11, print: H.cardOpts(bx, bz),
            paints: { wall: [monWall(kind, bi, hv), monWall(kind, bi + 1, hv), (P) => P.gradient('#e8e4dc', '#c8c4cc', 0.5), monWall(kind, bi + 3, hv)], roof: flatRoof } });
          if (node.userData.top && (isTop || kind === 'maroon')) { const f = goldFinial(W, 1600 + bi); node.userData.top.add(f); if (isTop) for (const dx of [-1.1, 1.1]) { const f2 = goldFinial(W, 1650 + bi + dx * 10); f2.scale.setScalar(0.7); f2.position.x = dx; node.userData.top.add(f2); } }
          const hh = W.node(node, bx, bz, { height: h, yaw: yaw + (bi % 3 - 1) * 0.05, solid: Math.max(w, d) * 0.5 });
          H.glowing(hh.group);
          if (isTop) top = hh;
          bi++;
        }
        // the rocky ground the tier stands on: a craggy card in front of its feet (the hill rising under the blocks)
        if (rockH > 0) { const [rx, rz] = at(0.2 - ti * 0.3, v + 1.65), r = W.rng(81 + ti); const R = massif(r, 15.5 - ti * 0.8, rockH + 0.3, { summits: 3, crest: 0.36, p: 1.3, floor: 0.9 });
          W.put([P2.roughen(R.pts, r, { amp: 0.03 }), paintMassif(R, ['#9a8070', '#ad8c6a', '#c09c74'][ti], { bands: BANDS[0], dip: 0.06, bph: 1.3 + ti, streaks: 0.7, fans: false })], rx, rz, { yaw, res: 0.55 }); }
        yield;
      }
      W.landmark({ x: at(-0.6, -6.4)[0], z: at(-0.6, -6.4)[1], hinge: top, burst: [C.maroon, C.gold, C.white, ...FLAGS] });
      W.mark(x, z - 1.5, 10);
      // a chorten row at the hill's foot and flags strung down from the temple
      for (let k = 0; k < 5; k++) { const [cx, cz] = at(-5 + k * 2.4, 6.0); W.place(S.chorten, cx, cz, { scale: 0.95 + (k % 2) * 0.12, r: W.rng(k + 501) }); }
      W.mark(...at(0, 6.0), 6.2);
      for (const [u, v] of [[-7.8, 1.5], [7.6, 0.5], [6.4, 4.8]]) { const [fx, fz] = at(u, v); flagsAt(u < 0 ? 'fan' : 'darchok', fx, fz, { r: W.rng(u * 7 + 3) }); }
      yield;
    }

    // ---- the gompa on a rock (right, past the dunes): white blocks perched above a craggy outcrop ---------------------
    {
      const z = Z.gompa, x = laneX(z) + 9.2, yaw = W.yawFor(x, z) - 0.1, ca = Math.cos(yaw), sa = Math.sin(yaw), at = (u, v) => [x + u * ca + v * sa, z - u * sa + v * ca];
      for (const [i, [u, v, w, d, h, kind]] of [[-1.2, -1.2, 2.6, 2.2, 7.4, 'maroon'], [1.4, -0.8, 2.4, 2.0, 6.6, 'white'], [0.2, -3.0, 2.2, 2.0, 8.6, 'red']].entries()) {
        const [bx, bz] = at(u, v);
        const node = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'flat', center: true, paper: H.paper, seed: 1700 + i * 13, print: H.cardOpts(bx, bz), paints: { wall: monWall(kind, 40 + i), roof: flatRoof } });
        if (node.userData.top && kind !== 'white') node.userData.top.add(goldFinial(W, 1750 + i));
        const nh = W.node(node, bx, bz, { height: h, yaw, solid: 1.4 }); H.glowing(nh.group);
      }
      const r = W.rng(91);
      H.stack(...at(0, 0.8), [0, 1].map((k) => { const R = massif(r, 9 - k * 1.5, 4.8 - k * 1.6, { summits: 2, crest: 0.22, p: 1.3, floor: 0.82 }); return { pts: P2.roughen(R.pts, r, { amp: 0.04 }), d: k * 0.9, dx: (k - 0.5) * 0.8, paint: paintMassif(R, k ? '#b48c66' : '#9a7a64', { bands: BANDS[1], fans: !k }) }; }), { yaw, res: 0.6 });
      W.mark(x, z - 1, 5.5);
      flagsAt('fan', ...at(-4.6, 1.6), { r: W.rng(17) }); flagsAt('darchok', ...at(4.2, 1.2), { r: W.rng(19) });
      yield;
    }

    // ---- the massifs: broad banded barren sails on both sides the whole way, a wide gravel plain between them ------
    const MASSIFS = [
      // [z, side, offset from the lane, w, h, snow dusting]
      [-397, -1, 21, 30, 11, true], [-396, 1, 20.5, 28, 10, false], [-415, -1, 23, 32, 12, false], [-432, -1, 23.5, 30, 11, true],
      [-434, 1, 21.5, 30, 11.5, true], [-449, -1, 26, 34, 12.5, true], [-450, 1, 21, 30, 10.5, false], [-466, -1, 25, 32, 12, false], [-466, 1, 21, 30, 12, true],
    ];
    for (const [i, [z, side, off, w, h, snow]] of MASSIFS.entries()) {
      const x = laneX(z) + side * off;
      massifStack(W, x, z, side, { w, h, snow, seed: 300 + i * 7, n: 4, turn: side < 0 ? 0.12 : 0.28 });
      W.mark(x, z, 8);
      yield;
    }
    // the end of the journey: higher snow-dusted massifs across the way, beyond the road's end
    { const r = W.rng(777);
      for (const [dx, dz, w, h, k, sn] of [[-18, -17, 30, 14, 0, true], [9, -19, 34, 16, 0, true], [-7, -12, 26, 9, 1, false], [16, -12, 24, 8.5, 2, false], [0, -8, 20, 5, 3, false]]) {
        const z = span.zFar + dz, x = laneX(z) + dx, R = massif(r, w, h, { summits: 3 });
        W.put([P2.roughen(R.pts, r, { amp: 0.008 }), paintMassif(R, MASSIF_TONES[k], { bands: BANDS[(k + 1) % 4], dip: 0.05, snow: sn })], x, z, { yaw: W.yawFor(x, z) * 0.4, res: 0.4 });
      }
      yield; }

    // ---- LEH: rows of whitewashed chortens along the track (left), a mani wall, flags strung between them -------------
    for (let k = 0; k < 9; k++) { const z = zNear - 4 - k * 2.1, x = laneX(z) - 3.7 - (k % 2) * 0.3; if (ok(x, z)) { W.place(S.chorten, x, z, { scale: 1.05 - (k % 3) * 0.08, r: W.rng(k + 31) }); W.mark(x, z, 1.1); } }
    for (let k = 0; k < 6; k++) { const z = zNear - 6 - k * 2.6, x = laneX(z) - 6.6; if (ok(x, z)) { W.place(S.chorten, x, z, { scale: 1.25, r: W.rng(k + 61) }); W.mark(x, z, 1.3); } }
    { const z = zNear - 24, x = laneX(z) - 4.4; if (ok(x, z)) { W.place(S.mani, x, z, { r: W.rng(7) }); W.mark(x, z, 3.2); } }
    for (let k = 0; k < 5; k++) { const z = zNear - 5 - k * 2.9, x = laneX(z) - 5.2; W.place(S.flags, x, z, { sway: 0.9, r: W.rng(k + 91), yaw: W.yawFor(x, z) + 1.1 }); }
    for (const [dz, off, kind] of [[-3, -9.4, 'fan'], [-9, -9.6, 'flags'], [-15, -9.8, 'fan'], [-21, -9.0, 'flags'], [-7, 3.2, 'darchok'], [-27, -8.2, 'darchok']]) flagsAt(kind, laneX(zNear + dz) + off, zNear + dz, { r: W.rng(Math.round(dz * 3)) });
    yield;
    // the stream on the right: a line of thin green poplars along the water, buckthorn at their feet
    for (let z = zNear - 2.5, k = 0; z > -407; z -= 2.2, k++) {
      const x = streamA(W, z) + 1.3 + (k % 2) * 0.5; if (!ok(x, z, 0.2)) continue;
      W.place(S.poplar, x, z, { cross: true, sway: 0.5, scale: 0.85 + (k % 3) * 0.1, r: W.rng(k + 201) }); W.mark(x, z, 0.9);
      if (k % 3 === 1 && ok(x + 1.6, z + 0.8)) W.place(S.buckthorn, x + 1.6, z + 0.8, { sway: 0.3, r: W.rng(k + 251) });
    }
    yield;

    // ---- NUBRA: the dunes (V-folds and sail stacks) and Bactrian camels, poplars along the Shyok behind them ------------
    {
      // a crescent dune in section: a long gentle windward slope up to a sharp crest, a steep slip face behind it
      const r = W.rng(404), cx0 = 0.22, dune = (w, h) => { const p = [[w / 2, 0]]; for (let i = 1; i < 30; i++) { const x = w / 2 - (i / 30) * w, c = cx0 * w, y = x > c ? h * Math.max(0, 1 - ((x - c) / (w / 2 - c)) ** 1.6) : h * Math.max(0, 1 - ((c - x) / (w / 2 + c)) ** 0.9) ** 1.4; p.push([x, Math.max(0.05, y)]); } p.push([-w / 2, 0]); return p; };
      const dunePaint = (w, h, tone) => (P) => { const { box } = P, c = cx0 * w, lit = P2.shade(C.sand, tone), shd = P2.shade(C.sandShade, tone);
        P.gradient(P2.shade(lit, 0.02), P2.shade(lit, -0.06), 0.4); P.felt(0.35);
        P.layer((g) => { g.fillStyle = shd; D.poly(g, [[c, h + 0.2], [box.x1 + 0.2, -0.1], [c - 0.6, -0.1]]); }, shd, { lip: 0.2, shadow: 0.5 });   // the slip face, out of the sun
        P.layer((g) => { g.fillStyle = P2.shade(lit, -0.07); for (let k = 0; k < 4; k++) { const y = h * (0.15 + k * 0.16); g.beginPath(); g.moveTo(box.x0 + 0.6 + k * 0.5, y); g.quadraticCurveTo((box.x0 + c) / 2, y + 0.22, c - 0.8 - k * 0.3, y + h * 0.08); g.lineTo(c - 0.8 - k * 0.3, y + h * 0.08 + 0.14); g.quadraticCurveTo((box.x0 + c) / 2, y + 0.38, box.x0 + 0.6 + k * 0.5, y + 0.14); g.fill(); } }, lit, { lip: 0.3 });   // wind ripples
        P.layer((g) => { g.fillStyle = P2.shade(lit, 0.1); D.poly(g, [[c - 0.15, h + 0.1], [c + 0.25, h * 0.92], [c - box.w * 0.3, h * 0.55], [c - box.w * 0.34, h * 0.48]]); }, lit, { lip: 0.8 });   // the bright crest
        P.innerShade('#2a2450', { alpha: 0.16, blurPx: 8 }); };
      const spots = [[-417.5, -6.0], [-421.5, -11.5], [-425, -5.6], [-428.5, -10.8], [-432.5, -6.4], [-435, -12.4]];
      for (const [i, [z, off]] of spots.entries()) {
        const x = laneX(z) + off, s = 0.85 + r() * 0.35; if (!W.free(x, z, 0.5)) continue;
        H.stack(x, z, [0, 1, 2].map((k) => { const w = (10.5 - k * 2.4) * s, h = (3.3 - k * 0.85) * s; return { pts: dune(w, h), d: k * 1.0, dx: (k - 1) * 0.7 * (i % 2 ? 1 : -1), paint: dunePaint(w, h, -0.04 + k * 0.05) }; }), { res: 0.7 });
        W.mark(x, z, 3.0);
      }
      yield;
      for (const [z, off] of [[-419.5, -8.6], [-422.8, -3.6], [-426.8, -8.4], [-430.2, -4.0], [-433.8, -9.4]]) {
        const x = laneX(z) + off; if (W.laneDist(x, z) < 3 || inLake(W, x, z)) continue;
        lifeAt.camels.push(W.place(S.camel, x, z, { r: W.rng(Math.round(z * 3)), scale: 1.25 })); W.mark(x, z, 1.5);
      }
      for (let z = Z.dunes0 + 4, k = 0; z > Z.dunes1 - 1; z -= 2.3, k++) { const x = streamB(W, z) + 1.2; if (ok(x, z, 0.1)) { W.place(S.poplar, x, z, { cross: true, sway: 0.5, scale: 0.8 + (k % 3) * 0.1, r: W.rng(k + 301) }); W.mark(x, z, 0.8); } }
      yield;
    }

    // ---- PANGONG's shore and the last stretch: flags on the shore, chortens and mani walls, the road's end ----------
    for (const [z, kind] of [[-440, 'flags'], [-444, 'darchok'], [-448, 'fan'], [-453, 'flags'], [-457, 'flags'], [-461, 'fan'], [-466, 'darchok']]) flagsAt(kind, shore(W, z) + 1.0, z, { r: W.rng(-z), scale: kind === 'fan' ? 0.8 : 1 });
    for (const [z, off, kind] of [[-444, 4.2, 'chorten'], [-446, 6.2, 'chorten'], [-447.5, 4.6, 'mani'], [-452, 5.2, 'fan'], [-461, 4.4, 'chorten'], [-462.5, 6.6, 'chorten'], [-464, 3.6, 'cairn'], [-438, 6.8, 'darchok']]) {
      const x = laneX(z) + off; if (!ok(x, z, 0.2)) continue;
      W.place(S[kind], x, z, { sway: kind === 'fan' || kind === 'darchok' ? 0.9 : 0, scale: kind === 'chorten' ? 1.2 : 1, r: W.rng(Math.round(z * 7 + off)) }); W.mark(x, z, kind === 'mani' ? 3 : 1.4);
    }
    // the shore road's right side: small groups so the band beside the lake is not bare
    for (const [i, [z, off]] of [[-441, 4.4], [-445.5, 8.6], [-450, 4.8], [-454.5, 8.0], [-458.5, 4.2], [-463, 8.8], [-467.5, 4.6], [-470.5, 9.6]].entries()) {
      const x = laneX(z) + off, kinds = [['rockS', 'tuft', 'cairn', 'rockU'], ['chorten', 'rockT', 'tuft'], ['rockU', 'darchok', 'tuft', 'rockS'], ['cairn', 'rockR', 'tuft'], ['chorten', 'rockS', 'tuft', 'cairn']][i % 5];
      W.group(x, z, kinds, S, 0.9, { sway: ['darchok'] });
    }
    { const z = -478, x = laneX(z) - 0.2; W.place(S.chorten, x, z, { scale: 1.8, r: W.rng(4) }); W.place(S.fan, x + 3.6, z - 1.2, { sway: 0.9, r: W.rng(5) }); W.place(S.fan, x - 3.8, z - 0.8, { sway: 0.9, r: W.rng(6) }); }
    yield;

    // ---- the fill: open bare ground, so sparse groups: boulders and scree, tufts, cairns, a flag pole here and there --
    const ph = [0.9, 2.4, 1.6];
    const rough = (x, z) => 0.5 + 0.3 * Math.sin(x * 0.11 + ph[0]) * Math.sin(z * 0.13 + ph[1]) + 0.18 * Math.sin(x * 0.2 + z * 0.15 + ph[2]);
    const placed = [];
    for (let gz = zNear - 2; gz >= span.zFar - 12; gz -= 3.2) {
      for (let gx = -30; gx <= 30; gx += 3.2) {
        const r = W.rng(cellSeed(gx, gz, 171)), x = W.routeX(gz) + gx + (r() - 0.5) * 2.6, z = gz + (r() - 0.5) * 2.6;
        if (rough(x, z) < 0.3 || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 3.0) || !ok(x, z, 0.8)) continue;
        placed.push([x, z]);
        const nearWater = Math.abs(x - streamA(W, z)) < 3 && z > -408, n = 2 + Math.floor(r() * 3), kinds = [];
        const pool = nearWater ? [['buckthorn', 3], ['rockS', 1], ['tuft', 1]] : [['rockU', 2.4], ['rockT', 2.4], ['rockS', 2], ['rockR', 1], ['tuft', 1.6], ['cairn', 0.5], ['darchok', 0.25]];
        for (let q = 0; kinds.length < n && q < 40; q++) { const k = pickW(r, pool); if (!kinds.includes(k)) kinds.push(k); }
        W.group(x, z, kinds, S, 1.0, { sway: ['buckthorn', 'darchok'] });
      }
      yield;
    }
    for (let gz = zNear - 2; gz >= span.zFar - 10; gz -= 2.6) {
      for (let gx = -28; gx <= 28; gx += 2.6) {
        const r = W.rng(cellSeed(gx, gz, 191)), x = W.routeX(gz) + gx + (r() - 0.5) * 2, z = gz + (r() - 0.5) * 2;
        if (rough(x, z) < 0.4 || r() < 0.35 || !ok(x, z, 0.3) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 2.4)) continue;
        placed.push([x, z]);
        W.place(S[pickW(r, [['rockU', 2], ['rockS', 2], ['tuft', 1.5], ['rockT', 1]])], x, z, { scale: 0.5 + r() * 0.3, r });
      }
      yield;
    }
  },

  life(L) {
    const kinds = [
      L.motes({ count: 70, colors: ['#e8dcc4', '#d8ccb4', '#c8bca4'], size: [0.04, 0.08], speed: [1.2, 2.4], height: [0.2, 3.0] }),   // wind-blown dust
      L.flock({ size: 6, height: 6.2, colors: ['#18141c', '#221c24'], every: 13, wing: 0.4, flap: 7.5 }),                              // red-billed choughs
      L.cloudShadows({ count: 3, alpha: 0.13, color: '#141448', speed: 0.9 }),                                                         // clouds racing over the ridges
    ];
    for (const h of lifeAt.camels) L.critter(h.group, { behaviour: 'graze', roam: 0.7, speed: 0.35 });
    return kinds;
  },

  // very sparse: a low open D drone, a D minor pentatonic line with long silences for the wind
  score: {
    bpm: 56, gain: 0.46, wet: 0.48, reverbDuration: 4.0, seed: 137,
    bars: [
      { bass: drone([38, 45, 50, 57], 0.3, 0.12), melody: mel([[0, 74], [2.5, 72, 0.8]], 0.17) },
      { bass: drone([38, 45, 50, 57], 0.28, 0.11), melody: mel([[1, 69, 0.85]], 0.17) },
      { bass: drone([36, 43, 48, 55], 0.3, 0.12), melody: mel([[0, 72], [2, 67, 0.8]], 0.17) },
      { bass: drone([38, 45, 50, 57], 0.28, 0.11), melody: [] },
      { bass: drone([38, 45, 50, 57], 0.3, 0.12), melody: mel([[0, 77, 0.8], [2, 74, 0.8]], 0.17) },
      { bass: drone([41, 48, 53, 57], 0.28, 0.11), melody: mel([[1, 72, 0.85], [3, 69, 0.75]], 0.17) },
      { bass: drone([36, 43, 48, 55], 0.3, 0.12), melody: mel([[0, 67, 0.85]], 0.17) },
      { bass: drone([38, 45, 50, 57], 0.28, 0.11), melody: mel([[2, 62, 0.8]], 0.17) },
    ],
  },
  air: { type: 'bandpass', freq: 520, q: 0.7, level: 0.03 },          // a thin high wind
  ambience: [{ src: 'audio/ladakh-wind.mp3', gain: 0.5 }, { src: 'audio/ladakh-birds.mp3', gain: 0.3 }],   // CC0: mountain wind + birds in a Ladakh village
  accent: { kind: 'bell', notes: [50, 57], every: [13, 22], vel: 0.06, dur: 7 },   // a singing bowl
  chime: [62, 65, 69, 74],
};
