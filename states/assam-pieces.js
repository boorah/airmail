// airmail / states/assam-pieces.js: the Assam piece makers (lab.html / lab.js render
// each one alone). Each maker takes a small W-like API (the one scene.js builds:
// W.H, W.card, W.node, W.put, W.stamp, W.place) and places one piece at (x, z); `yaw` turns the whole piece (0 faces
// the camera at +z). Scale: the plane is ~4.4 long, a hut ~4-5 tall, a person ~2.6.
//
// PAPER SPEC (pieces)
// TYPES   namghar fronts: stepped relief (die-cut card layers 0.2-0.3 apart) + a box-fold hall behind; batsora: open
//         assembly (crossed columns, a prism roof slab, cards on its lid, prism plinths); bamboo, areca, shade trees:
//         slotted crosses; tea: nested sails + crosses + cards; rhino, elephant, boat: side cards with glued layer
//         cards (plates, ear, saddle cloth, rider, hood slices).
// PRINTS  every print a layered collage: P.layer / P.parts parts with lip + short shadow, 3-5 inks, chunky motifs.
// PALETTE C below (from states/assam.js, plus the Sattriya paint colours of the Dhekiakhowa Bornamghar front).
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { boxFold, prismFold, crossCard } from 'papercraft/lib/paperkit-3d.js';

const D = P2.draw2;
export const C = {
  ground: '#b3c08a', paddy: ['#9dba6c', '#8fb062', '#a8c27a', '#97b46a'], bund: '#cbc79c', yard: '#d9ccaa',
  water: '#93a69c', channel: '#7a8f88', foam: '#eef1e4', road: '#b0583a', roadLight: '#c8744e',
  // Sattriya paint
  white: '#f4efe3', whiteShade: '#dcd3c2', blue: '#2f62a8', blueDeep: '#244e8e', blueLight: '#5b8fd2', sky: '#7fb0e0',
  red: '#c2372e', vermilion: '#d64a2c', marigold: '#ef8a22', marigoldY: '#f6c232', yellow: '#efc23e', gold: '#d9a93a',
  pink: '#e98aa8', pinkDeep: '#c4557e', green: '#2f8a4a', greenDeep: '#1f6a3a', maroon: '#6e2622', tinMaroon: '#6c2c2a',
  rust: '#8a4a32', interior: '#3a2a22', cream: '#f4ead2', skin: '#9a6644', hair: '#241812', ink: '#22301c',
  // nature
  culm: '#6f8f3a', culmLight: '#94ac4a', culmGold: '#c9b448', node: '#e2dca8', leaf: ['#3f6a2c', '#5e8f36', '#86b04a', '#a9c862'],
  tea: ['#6aa23a', '#7db342', '#8cc04c', '#a6d05e'], teaGap: '#3a6428', teaNew: '#bfe070',
  rhino: '#8b8890', rhinoDark: '#57545e', rhinoLight: '#aeabb2', horn: '#cdbfa4',
  ele: '#8e8a8b', eleDark: '#625f62', eleLight: '#aaa5a3', tusk: '#efe6cf',
  wood: '#5a3c26', woodDark: '#3e2a1c', mat: '#c4a25e', matDark: '#8a6a34', jaapi: '#d2aa58',
};

// ---- small helpers --------------------------------------------------------------------------------------------------
const cut = (draw, w, h, name) => P2.fromDrawing(draw, { w, h, name, res: 50 });
// the see-through gaps of a drawing: every empty region enclosed by the drawn shape (not reaching the border), larger
// than minArea units^2, traced as a hole outline (makeCard's holes) in the same frame as cut()
function holesOf(draw, w, h, { res = 50, minArea = 0.12 } = {}) {
  const pad = 2, Wd = Math.ceil(w * res) + pad * 2, Hd = Math.ceil(h * res) + pad * 2;
  const c = document.createElement('canvas'); c.width = Wd; c.height = Hd;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.setTransform(res, 0, 0, -res, pad + (w / 2) * res, Hd - pad); g.fillStyle = '#000'; draw(g);
  const d = g.getImageData(0, 0, Wd, Hd).data, lab = new Int32Array(Wd * Hd), out = [];
  const empty = (i) => d[i * 4 + 3] < 128;
  let n = 0;
  for (let i = 0; i < Wd * Hd; i++) {
    if (!empty(i) || lab[i]) continue;
    n++; const st = [i], px = []; lab[i] = n; let border = false;
    while (st.length) {
      const p = st.pop(), x = p % Wd, y = (p - x) / Wd; px.push(p);
      if (x === 0 || y === 0 || x === Wd - 1 || y === Hd - 1) border = true;
      for (const q of [p - 1, p + 1, p - Wd, p + Wd]) if (q >= 0 && q < Wd * Hd && !lab[q] && empty(q) && Math.abs((q % Wd) - x) <= 1) { lab[q] = n; st.push(q); }
    }
    if (border || px.length < minArea * res * res) continue;
    const m = document.createElement('canvas'); m.width = Wd; m.height = Hd;
    const mg = m.getContext('2d'), img = mg.createImageData(Wd, Hd);
    for (const p of px) img.data[p * 4 + 3] = 255;
    mg.putImageData(img, 0, 0);
    const hole = P2.fromDrawing((gg) => { gg.save(); gg.setTransform(1, 0, 0, 1, 0, 0); gg.drawImage(m, 0, 0); gg.restore(); }, { w, h, res, simplify: 1.2 });
    if (hole.length > 3) out.push(hole.map(([hx, hy]) => [hx, Math.max(0.05, hy)]));
  }
  return out;
}
// popup() sets a node's own scale to 1: a scaled piece sits inside an outer group
const wrap = (THREE, inner) => { const o = new THREE.Group(); o.add(inner); return o; };
const rot = (yaw, dx, dz) => [dx * Math.cos(yaw) + dz * Math.sin(yaw), -dx * Math.sin(yaw) + dz * Math.cos(yaw)];
const circle = (g, x, y, r) => D.ell(g, x, y, r, r);
// an annulus segment (arch band) between radii r0 < r1 above (cx, cy), angles a0..a1
function band(g, cx, cy, r0, r1, a0 = 0, a1 = Math.PI, n = 40) {
  g.beginPath();
  for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0) * k / n; (k ? g.lineTo : g.moveTo).call(g, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); }
  for (let k = n; k >= 0; k--) { const a = a0 + (a1 - a0) * k / n; g.lineTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); }
  g.closePath(); g.fill();
}
// a cusped (multifoil) arch radius: lobes bulging out, cusps pointing in
const cusp = (Ri, a, m = 5, c = 0.16) => Ri - c * Math.pow(1 - Math.abs(Math.sin(m * a)), 2.2);
// an open arch outline: two posts on the ground and the arch band, the inside open to the ground (inner edge cusped)
function archOutline(R, Ri, ph, { m = 5, c = 0.16, n = 48 } = {}) {
  const pts = [[-R, 0], [-R, ph]];
  for (let k = 1; k < n; k++) { const a = Math.PI - (k / n) * Math.PI; pts.push([Math.cos(a) * R, ph + Math.sin(a) * R]); }
  pts.push([R, ph], [R, 0], [Ri, 0], [Ri, ph]);
  for (let k = 1; k < n; k++) { const a = (k / n) * Math.PI, rr = cusp(Ri, a, m, c); pts.push([Math.cos(a) * rr, ph + Math.sin(a) * rr]); }
  pts.push([-Ri, ph], [-Ri, 0]);
  return pts;
}
// marigold garland: a catenary of beads from (x0, y0) to (x1, y1) sagging by s, orange / yellow alternating
function garland(g, x0, y0, x1, y1, s, r = 0.1) {
  const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(3, Math.round(L / (r * 1.7)));
  for (let k = 0; k <= n; k++) {
    const t = k / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t - s * 4 * t * (1 - t);
    g.fillStyle = k % 3 === 0 ? C.marigoldY : C.marigold; circle(g, x, y, r);
  }
}
function strand(g, x, y0, len, r = 0.1) { for (let y = y0, k = 0; y > y0 - len; y -= r * 1.7, k++) { g.fillStyle = k % 3 === 0 ? C.marigoldY : C.marigold; circle(g, x, y, r); } }
// a rosette medallion (red petals round a yellow eye), or any two colours
function rosette(g, x, y, r, petal = C.red, eye = C.marigoldY) {
  g.fillStyle = petal; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; D.ell(g, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.42, r * 0.42); }
  g.fillStyle = eye; circle(g, x, y, r * 0.42);
}
// tin roof print (corrugation bands down the slope, a pale eave, a dark ridge, rust patches)
const paintTin = (col, { rust = 0.35 } = {}) => (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.1), 0.5); P.felt(0.4);
  P.draw((g) => { g.fillStyle = P2.rgba(P2.shade(col, -0.25), 0.6); for (let x = box.x0; x < box.x1; x += 0.5) D.rect(g, x, box.y0, 0.2, box.h); });
  P.draw((g) => { g.fillStyle = P2.rgba(P2.shade(col, 0.22), 0.45); for (let x = box.x0 + 0.26; x < box.x1; x += 0.5) D.rect(g, x, box.y0, 0.08, box.h); });
  P.layer((g) => { g.fillStyle = P2.shade(col, 0.2); D.rect(g, box.x0, box.y0, box.w, 0.28); }, col, { lip: 0.7 });
  P.layer((g) => { g.fillStyle = P2.shade(col, -0.28); D.rect(g, box.x0, box.y1 - 0.3, box.w, 0.3); }, col, { lip: 0.6 });
  P.draw((g) => { g.fillStyle = P2.rgba('#b0703a', rust); for (let q = 0; q < 5; q++) D.rect(g, box.x0 + box.w * r(), box.y0 + box.h * (0.15 + r() * 0.6), 0.5 * (1 + Math.floor(r() * 2)), 0.4 + r() * 0.8); });
  P.innerShade(P2.shade(col, -0.55), { alpha: 0.25, blurPx: 8 });
};
// a namghar hall's long side: white wall on a red plinth, open bays (dark) between white columns, a gamosa band
const paintHallSide = ({ bays = 7, plinth = C.red } = {}) => (P) => {
  const { box } = P, h = box.h;
  P.gradient('#f3eee2', '#ddd4c2', 0.5); P.felt(0.35);
  P.layer((g) => { g.fillStyle = C.interior; const bw = box.w / bays; for (let i = 0; i < bays; i++) { const x = box.x0 + i * bw + bw * 0.2; D.rect(g, x, 0.55, bw * 0.6, h * 0.62, 0.12); } }, C.interior, { lip: 0, shade: 0, shadow: 1.2 });
  P.layer((g) => { g.fillStyle = plinth; D.rect(g, box.x0, 0, box.w, 0.5); }, plinth, { lip: 0.7 });
  P.layer((g) => { g.fillStyle = C.red; D.rect(g, box.x0, h - 0.42, box.w, 0.16); g.fillStyle = C.white; for (let x = box.x0 + 0.15; x < box.x1; x += 0.45) D.poly(g, [[x, h - 0.34], [x + 0.1, h - 0.27], [x + 0.2, h - 0.34], [x + 0.1, h - 0.41]]); }, C.red, { lip: 0.5 });
  P.innerShade('#5a4a38', { alpha: 0.18, blurPx: 8 });
};
const paintHallGable = (P) => {
  const { box } = P;
  P.gradient('#f1ebde', '#d8cfbd', 0.5); P.felt(0.35);
  P.layer((g) => { g.fillStyle = C.red; D.rect(g, box.x0, 0, box.w, 0.5); }, C.red, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = C.interior; const cx = (box.x0 + box.x1) / 2; D.poly(g, [[cx - 0.5, box.h * 0.7], [cx + 0.5, box.h * 0.7], [cx, box.h * 0.86]]); }, C.interior, { lip: 0 });
};
// a long low hall: a box fold with its long side to the front (open bays between white columns), maroon or rusty tin
function hall(W, { long = 13, wide = 7.5, wallH = 3.0, roofH = 2.4, roof = C.tinMaroon, rust = 0.3, seed = 900 } = {}) {
  return boxFold({ w: long, d: wide, wallH, roofH, overhang: 0.55, paper: W.H.paper, seed, print: { pxPerUnit: W.res || 40, effects: 1 },
    paints: { front: paintHallSide({ bays: Math.round(long / 1.7) }), gable: paintHallGable, roof: paintTin(roof, { rust }) } });
}

// ---- figures (drawn facing +x; f = -1 mirrors) ------------------------------------------------------------------------
// a white-clad devotee (dhoti + kurta, a gamosa) playing a khol drum slung at the waist, or cymbals
function devotee(g, ink, { f = 1, instr = 'khol', s = 1, x = 0, y = 0 } = {}) {
  const X = (u) => x + u * f * s, Y = (v) => y + v * s, rx = (a, b) => Math.min(X(a), X(b));
  g.fillStyle = ink(C.skin); D.rect(g, rx(-0.24, -0.08), Y(0), 0.16 * s, 0.3 * s, 0.05 * s); D.rect(g, rx(0.08, 0.24), Y(0), 0.16 * s, 0.3 * s, 0.05 * s);   // feet
  g.fillStyle = ink('#ece6d6'); D.poly(g, [[X(-0.36), Y(0.2)], [X(-0.02), Y(0.2)], [X(0.0), Y(1.05)], [X(-0.32), Y(1.05)]]); D.poly(g, [[X(0.02), Y(0.2)], [X(0.36), Y(0.2)], [X(0.32), Y(1.05)], [X(0.0), Y(1.05)]]);   // dhoti legs
  g.fillStyle = ink(C.white); D.rect(g, rx(-0.34, 0.34), Y(0.92), 0.68 * s, 0.98 * s, 0.16 * s);                                       // kurta
  g.fillStyle = ink(C.skin); D.rect(g, rx(-0.07, 0.07), Y(1.8), 0.14 * s, 0.2 * s); D.ell(g, X(0.02), Y(2.18), 0.27 * s, 0.3 * s);       // neck, head
  g.fillStyle = ink(C.hair); D.ell(g, X(-0.1), Y(2.36), 0.22 * s, 0.13 * s); D.ell(g, X(-0.22), Y(2.2), 0.1 * s, 0.14 * s);
  g.fillStyle = ink(C.cream); D.poly(g, [[X(-0.32), Y(1.86)], [X(0.3), Y(1.88)], [X(0.14), Y(1.15)], [X(-0.06), Y(1.2)]]);              // gamosa
  g.fillStyle = ink(C.red, 'print'); D.rect(g, rx(-0.04, 0.16), Y(1.16), 0.2 * s, 0.1 * s); D.rect(g, rx(-0.32, 0.3), Y(1.8), 0.62 * s, 0.06 * s);
  if (instr === 'khol') {
    g.fillStyle = ink(C.red); D.ell(g, X(0.08), Y(1.02), 0.66 * s, 0.26 * s);                                                           // the drum, across the waist
    g.fillStyle = ink('#3a2418'); D.ell(g, X(0.68), Y(1.02), 0.12 * s, 0.22 * s); D.ell(g, X(-0.52), Y(1.02), 0.16 * s, 0.27 * s);
    g.fillStyle = ink(C.marigoldY, 'print'); for (let k = -2; k <= 2; k++) D.rect(g, X(k * 0.2) - 0.025 * s, Y(0.82), 0.05 * s, 0.4 * s);
    g.fillStyle = ink(C.skin); P2.fillLimb(g, X(0.22), Y(1.7), X(0.6), Y(1.45), X(0.66), Y(1.12), 0.1 * s, 0.09 * s);
    P2.fillLimb(g, X(-0.22), Y(1.7), X(-0.58), Y(1.45), X(-0.5), Y(1.12), 0.1 * s, 0.09 * s);
  } else {
    g.fillStyle = ink(C.skin); P2.fillLimb(g, X(0.22), Y(1.7), X(0.52), Y(1.5), X(0.48), Y(1.82), 0.1 * s, 0.09 * s);
    P2.fillLimb(g, X(-0.22), Y(1.7), X(-0.48), Y(1.5), X(-0.36), Y(1.82), 0.1 * s, 0.09 * s);
    g.fillStyle = ink(C.gold); D.ell(g, X(0.52), Y(1.86), 0.23 * s, 0.23 * s); D.ell(g, X(-0.38), Y(1.86), 0.23 * s, 0.23 * s);   // taal cymbals
    g.fillStyle = ink('#a8781e', 'print'); circle(g, X(0.52), Y(1.86), 0.07 * s); circle(g, X(-0.38), Y(1.86), 0.07 * s);
  }
  g.fillStyle = ink('#1e1a14', 'print'); circle(g, X(0.16), Y(2.2), 0.04 * s);
}
// a sitting lion (singha) on a corner, facing +x: cream body, an orange mane, a red mouth
function lion(g, ink, { f = 1, s = 1, x = 0, y = 0 } = {}) {
  const X = (u) => x + u * f * s, Y = (v) => y + v * s, body = '#e9b04c', mane = '#c4501e';
  g.fillStyle = ink(P2.shade(body, -0.12)); P2.fillLimb(g, X(-0.55), Y(0.45), X(-0.95), Y(0.7), X(-0.8), Y(1.15), 0.1, 0.12);      // tail
  g.fillStyle = ink(body); D.ell(g, X(-0.2), Y(0.5), 0.5, 0.45); D.rect(g, Math.min(X(-0.6), X(0.35)), Y(0), 0.95 * s, 0.42 * s, 0.12 * s);   // haunch
  D.rect(g, Math.min(X(0.05), X(0.42)), Y(0), 0.37 * s, 0.95 * s, 0.1 * s);                                                           // forelegs
  g.fillStyle = ink(mane); circle(g, X(0.2), Y(1.08), 0.48 * s); for (let k = 0; k < 7; k++) { const a = Math.PI * (0.3 + k * 0.22); circle(g, X(0.2 + Math.cos(a) * 0.45), Y(1.08 + Math.sin(a) * 0.45), 0.13 * s); }
  g.fillStyle = ink(body); D.ell(g, X(0.36), Y(1.08), 0.3, 0.28);
  g.fillStyle = ink('#f4ead2'); D.ell(g, X(0.55), Y(0.98), 0.17, 0.12);                                                                // muzzle
  g.fillStyle = ink(C.red, 'print'); D.ell(g, X(0.6), Y(0.88), 0.12, 0.05);
  g.fillStyle = ink(mane, 'print'); circle(g, X(-0.8), Y(1.2), 0.1 * s); for (let k = 0; k < 3; k++) D.rect(g, Math.min(X(-0.4 + k * 0.2), X(-0.35 + k * 0.2)), Y(0.35), 0.05 * s, 0.3 * s);
  g.fillStyle = ink('#1e1a14', 'print'); circle(g, X(0.45), Y(1.16), 0.05 * s);
}

// ---- 1. NAMGHAR FRONT: the Dhekiakhowa Bornamghar portico, a stepped relief, and the long hall behind it ---------------
/** namgharFront(W, x, z, { yaw, scale, seed }): the painted portico (5 die-cut layers) on a long white hall with a
 *  maroon tin roof. ~11.6 wide x 9.4 tall at scale 1. Returns the hinge handle. */
export function namgharFront(W, x, z, { yaw = 0, scale = 0.92, seed = 1, hallLong = 18 } = {}) {
  const THREE = W.H.THREE, root = new THREE.Group();
  const R = 2.75, Ri = 1.95, ph = 4.3, PW = 5.7;                 // the arch: outer / inner radius, spring height; half width
  const add = (pts, paint, zz, o = {}) => { const m = W.card(pts, paint, seed * 100 + root.children.length, { folds: [], ...o }); m.position.z = zz; root.add(m); return m; };

  // L0: the back wall: blue side panels (niche interiors with painted devotees), the central tympanum hung with marigold
  // garlands over the dark doorway
  const NX = 4.15, NW = 1.1, NY = 1.15, NT = 3.9;              // niche centre x, half width, sill, spring
  const wallPts = cut((g) => { D.rect(g, -PW, 0, 2 * PW, 5.0); D.rect(g, -2.45, 0, 4.9, 6.6); }, 2 * PW + 0.4, 7, 'namghar wall');
  add(wallPts, (P) => {
    P.gradient(P2.shade(C.blue, 0.08), P2.shade(C.blue, -0.08), 0.4); P.felt(0.35);
    // the dark doorway and the hall's depth (receding white columns, a lit asana far inside)
    P.layer((g) => { g.fillStyle = C.interior; D.rect(g, -Ri - 0.1, 0, 2 * Ri + 0.2, ph + 0.1); }, C.interior, { lip: 0, shade: 0 });
    P.draw((g) => { g.fillStyle = P2.rgba('#e8dcc4', 0.22); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) D.rect(g, s * (1.45 - k * 0.38) - 0.09, 0.3 + k * 0.25, 0.18 - k * 0.03, 3.4 - k * 0.6); g.fillStyle = P2.rgba('#6a5040', 0.6); D.poly(g, [[-1.9, 0], [1.9, 0], [0.7, 1.0], [-0.7, 1.0]]); });
    P.layer((g) => { for (let k = 0; k < 4; k++) { g.fillStyle = k % 2 ? C.gold : C.red; D.rect(g, -0.55 + k * 0.1, 1.0 + k * 0.28, 1.1 - k * 0.2, 0.3); } g.fillStyle = C.gold; D.poly(g, [[-0.15, 2.1], [0.15, 2.1], [0, 2.5]]); }, C.red, { lip: 0.5, shadow: 0.6 });
    // the tympanum: deep blue, marigold swags and strands
    P.layer((g) => { g.fillStyle = C.blueDeep; band(g, 0, ph, 0, Ri + 0.1); }, C.blueDeep, { lip: 0.3, shadow: 0.5 });
    P.layer((g) => {
      const pts = [-1.9, -1.15, -0.4, 0.4, 1.15, 1.9].map((u) => [u, ph + Math.sqrt(Math.max(0, (Ri - 0.08) ** 2 - u * u)) * 0.55]);
      for (let k = 0; k < pts.length - 1; k++) garland(g, pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], 0.32, 0.1);
      for (const [u, yy] of pts) strand(g, u, yy, 0.55, 0.09);
      garland(g, -1.7, ph + 1.2, 1.7, ph + 1.2, 0.55, 0.11);
      g.fillStyle = C.marigoldY; for (let k = 0; k < 9; k++) circle(g, -1.6 + k * 0.4, ph + 0.05, 0.12);   // a fringe at the spring
    }, C.marigold, { lip: 0.8, shadow: 0.9, depth: 0.8 });
    // the niches' interiors (sky blue), each with a painted devotee: khol on the left, cymbals on the right
    P.layer((g) => { g.fillStyle = C.blueLight; for (const s of [-1, 1]) { D.rect(g, s * NX - NW, NY, 2 * NW, NT - NY); D.ell(g, s * NX, NT, NW, NW); } }, C.blueLight, { lip: 0, shade: 0.4, shadow: 0 });
    P.parts((g, ink) => { devotee(g, ink, { f: 1, instr: 'khol', s: 0.95, x: -NX, y: NY + 0.25 }); devotee(g, ink, { f: -1, instr: 'cymbal', s: 0.95, x: NX, y: NY + 0.25 }); }, { depth: 0.6 });
    // red flower medallions in the spandrels
    P.layer((g) => { for (const s of [-1, 1]) for (const u of [2.95, 5.35]) rosette(g, s * u, 4.6, 0.26); }, C.red, { lip: 0.7, depth: 0.7 });
    P.innerShade('#152a50', { alpha: 0.22, blurPx: 10 });
  }, 0, { folds: ['bottom'] });

  // L1: the niche frames: thick green bands dotted with yellow, a gold scalloped inner edge, a small gold knob on top
  for (const s of [-1, 1]) {
    const cx = s * NX, Ro = NW + 0.42;
    const outer = cut((g) => { D.rect(g, -Ro, NY - 0.3, 2 * Ro, NT - NY + 0.3); D.ell(g, 0, NT, Ro, Ro); circle(g, 0, NT + Ro + 0.05, 0.2); }, 2 * Ro + 0.3, NT + Ro + 0.5, 'niche frame');
    const hole = []; { hole.push([-NW, NY]); hole.push([NW, NY]); for (let k = 0; k <= 30; k++) { const a = (k / 30) * Math.PI, rr = cusp(NW, a, 4, 0.13); hole.push([Math.cos(a) * rr, NT + Math.sin(a) * rr]); } }
    const m = add(outer, (P) => {
      P.gradient(P2.shade(C.green, 0.1), P2.shade(C.green, -0.08), 0.4); P.felt(0.3);
      P.layer((g) => { g.fillStyle = C.gold; g.beginPath(); for (let k = 0; k <= 40; k++) { const a = (k / 40) * Math.PI, rr = cusp(NW + 0.17, a, 4, 0.13); (k ? g.lineTo : g.moveTo).call(g, Math.cos(a) * rr, NT + Math.sin(a) * rr); } g.lineTo(-NW - 0.17, NY - 0.1); g.lineTo(NW + 0.17, NY - 0.1); g.closePath(); g.fill(); circle(g, 0, NT + Ro + 0.05, 0.2); }, C.gold, { lip: 0.8 });
      P.layer((g) => { g.fillStyle = C.marigoldY; for (let k = 0; k <= 12; k++) { const a = (k / 12) * Math.PI; circle(g, Math.cos(a) * (Ro - 0.18), NT + Math.sin(a) * (Ro - 0.18), 0.08); } for (let y = NY; y < NT; y += 0.42) for (const u of [-1, 1]) circle(g, u * (Ro - 0.18), y, 0.08); }, C.marigoldY, { lip: 0.6, depth: 0.6 });
      P.layer((g) => { g.fillStyle = C.red; D.rect(g, -Ro, NY - 0.3, 2 * Ro, 0.22); }, C.red, { lip: 0.6 });
    }, 0.22, { holes: [hole], folds: [] });
    m.position.x = cx;
  }

  // L2: the white arch with the blue script banner, a red pin line on both edges, a cusped inner edge
  add(archOutline(R, Ri, ph, { m: 5, c: 0.14 }), (P) => {
    P.gradient('#f8f4ea', '#ddd4c3', 0.35); P.felt(0.3);
    P.layer((g) => { g.fillStyle = C.blue; band(g, 0, ph, Ri + 0.16, R - 0.14); }, C.blue, { lip: 0.8 });
    P.draw((g) => {   // stylised Assamese script: a headline (matra) with hanging hooks and loops, cream on blue
      g.strokeStyle = '#f6efdc'; g.lineWidth = 0.07; g.lineCap = 'round';
      const rm = (Ri + R) / 2 + 0.01, n = 13;
      for (let k = 0; k < n; k++) {
        const a = Math.PI * (0.12 + 0.76 * (k + 0.5) / n), cx = Math.cos(a) * rm, cy = ph + Math.sin(a) * rm;
        g.save(); g.translate(cx, cy); g.rotate(a - Math.PI / 2);
        g.beginPath(); g.moveTo(-0.19, 0.12); g.lineTo(0.19, 0.12); g.stroke();
        g.beginPath(); if (k % 3 === 0) { g.arc(0, -0.02, 0.1, -Math.PI / 2, Math.PI * 1.3); } else if (k % 3 === 1) { g.moveTo(-0.08, 0.12); g.lineTo(-0.08, -0.12); g.arc(0.02, -0.06, 0.08, Math.PI, 0); } else { g.moveTo(0.06, 0.12); g.quadraticCurveTo(-0.16, 0.0, 0.08, -0.14); } g.stroke();
        g.restore();
      }
    });
    P.layer((g) => { g.fillStyle = C.red; band(g, 0, ph, R - 0.12, R - 0.04); band(g, 0, ph, Ri + 0.08, Ri + 0.14); }, C.red, { lip: 0.4, shadow: 0.5 });
    P.layer((g) => { g.fillStyle = C.marigoldY; for (const s of [-1, 1]) { D.rect(g, s * (Ri + R) / 2 - 0.3, ph - 0.28, 0.6, 0.28); } }, C.marigoldY, { lip: 0.7 });
    P.innerShade('#4a3a28', { alpha: 0.2, blurPx: 9 });
  }, 0.42, { folds: ['bottom'] });

  // L3: the pillars on white lotus bases with pink rings, orange-red shafts banded with yellow flowers, white capitals
  for (const s of [-1, 1]) {
    const [pts, paint] = P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(C.white); D.ell(g, 0, 0.45, 0.6, 0.45); D.rect(g, -0.6, 0, 1.2, 0.45); D.ell(g, 0, 0.95, 0.42, 0.22);
      g.fillStyle = ink(C.pink); D.rect(g, -0.6, 0.12, 1.2, 0.14); D.rect(g, -0.5, 0.62, 1.0, 0.12);
      g.fillStyle = ink(C.vermilion); D.rect(g, -0.31, 1.0, 0.62, 3.0);
      g.fillStyle = ink(P2.shade(C.vermilion, 0.18), 'print'); D.rect(g, -0.22, 1.0, 0.12, 3.0);
      g.fillStyle = ink(P2.shade(C.vermilion, -0.25), 'print'); D.rect(g, 0.16, 1.0, 0.15, 3.0);
      for (const yb of [1.35, 2.15, 2.95, 3.65]) { g.fillStyle = ink(C.yellow); D.rect(g, -0.36, yb, 0.72, 0.26, 0.05); g.fillStyle = ink(C.red, 'print'); for (let k = -1; k <= 1; k++) circle(g, k * 0.22, yb + 0.13, 0.06); }
      g.fillStyle = ink(C.white); D.rect(g, -0.5, 3.95, 1.0, 0.22, 0.04); D.ell(g, 0, 4.25, 0.38, 0.14);
      g.fillStyle = ink(C.pink, 'print'); D.rect(g, -0.5, 4.0, 1.0, 0.07);
    }, { w: 1.4, h: 4.5, name: 'namghar pillar' });
    const m = add(pts, paint, 0.68, { folds: [] }); m.position.set(s * 2.38, 0.72, 0.68);
  }

  // L3: the crown: a golden sun disc with spokes on a pink lotus, blue curls either side
  {
    const [pts, paint] = P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(C.blue); for (const s of [-1, 1]) { circle(g, s * 1.05, 0.55, 0.36); circle(g, s * 1.42, 0.82, 0.22); }
      g.fillStyle = ink(C.blueLight, 'print'); for (const s of [-1, 1]) circle(g, s * 1.05, 0.55, 0.14);
      g.fillStyle = ink(C.white); D.rect(g, -0.85, 0, 1.7, 0.4, 0.08);
      g.fillStyle = ink(C.pinkDeep); for (let k = 0; k < 7; k++) { const a = Math.PI * (0.1 + 0.8 * k / 6); P2.fillLeaf(g, 0, 0.3, 0.95, a, 0.33); }
      g.fillStyle = ink(C.pink); for (let k = 0; k < 5; k++) { const a = Math.PI * (0.2 + 0.6 * k / 4); P2.fillLeaf(g, 0, 0.3, 0.75, a, 0.3); }
      g.fillStyle = ink(C.gold); for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; D.poly(g, [[Math.cos(a - 0.17) * 0.55, 1.75 + Math.sin(a - 0.17) * 0.55], [Math.cos(a) * 0.95, 1.75 + Math.sin(a) * 0.95], [Math.cos(a + 0.17) * 0.55, 1.75 + Math.sin(a + 0.17) * 0.55]]); }
      g.fillStyle = ink(C.marigoldY); circle(g, 0, 1.75, 0.6);
      g.fillStyle = ink(C.vermilion); circle(g, 0, 1.75, 0.3);
      g.fillStyle = ink(C.gold); D.poly(g, [[-0.14, 2.3], [0.14, 2.3], [0, 3.0]]);
    }, { w: 3.6, h: 3.1, name: 'namghar crown' });
    const m = add(pts, paint, 0.7); m.position.y = ph + R - 0.25;
  }
  // L3: lions on the top corners
  for (const s of [-1, 1]) {
    const [pts, paint] = P2.drawnPiece((g, ink) => lion(g, ink, { f: s, s: 1.25 }), { w: 3.0, h: 2.2, name: 'lion' });
    const m = add(pts, paint, 0.5); m.position.set(s * (PW - 0.75), 4.98, 0.5);
  }
  // L4: the red base (left and right of the steps) with cream rosettes, and the steps up into the doorway
  for (const s of [-1, 1]) {
    const w0 = PW + 0.2 - 1.75, pts = P2.shape.rect(w0, 0.82).map(([u, v]) => [u + s * (1.75 + w0 / 2), v]);
    add(pts, (P) => {
      P.gradient(P2.shade(C.red, 0.06), P2.shade(C.red, -0.1), 0.4); P.felt(0.35);
      P.layer((g) => { g.fillStyle = C.cream; D.rect(g, P.box.x0, 0.68, P.box.w, 0.14); }, C.cream, { lip: 0.6 });
      P.layer((g) => { for (let u = P.box.x0 + 0.5; u < P.box.x1 - 0.2; u += 1.0) rosette(g, u, 0.36, 0.22, C.cream, C.marigoldY); }, C.cream, { lip: 0.6, depth: 0.7 });
    }, 0.95, { folds: ['bottom'] });
  }
  const steps = W.card(cut((g) => { for (let k = 0; k < 4; k++) D.rect(g, -1.75 + k * 0.06, k * 0.32, 3.5 - k * 0.12, 0.36); }, 3.7, 1.4, 'steps'),
    (P) => { P.gradient('#efe9dc', '#cfc6b4', 0.5); P.layer((g) => { g.fillStyle = '#b9ae9a'; for (let k = 0; k < 4; k++) D.rect(g, -1.75, k * 0.32 + 0.22, 3.5, 0.1); }, '#b9ae9a', { lip: 0.4 }); }, seed * 100 + 77);
  steps.position.set(0, 0, 1.15); steps.rotation.x = -0.75; root.add(steps);

  // the long low hall behind, its gable end against the portico
  const hl = hall(W, { long: hallLong, wide: 7.5, wallH: 3.1, roofH: 2.5, seed: seed * 31 + 900 });
  hl.position.z = -1.0; root.add(hl);
  root.scale.setScalar(scale);
  return W.node(wrap(THREE, root), x, z, { height: 9.6 * scale, yaw, solid: 5 * scale });
}

// ---- 2. BATSORA: the village gateway over the road: a tall colonnade under a deep canopy -----------------------------
/** batsora(W, x, z, { yaw, scale, seed }): a tall open gateway, ~11 wide, roof ~7.4 up: six round yellow columns
 *  (three a side), a deep cream roof slab hung all round with an orange valance, a low hipped top carrying a lotus with
 *  a seated figure under a white parasol, two big peacocks whose trains drape over the front corners, and three
 *  white khol players (2/3 of the column height) on a long maroon plinth at each side. Returns the hinge handle. */
export function batsora(W, x, z, { yaw = 0, scale = 1, seed = 2 } = {}) {
  const THREE = W.H.THREE, root = new THREE.Group(), res = W.res || 40;
  const CH = 7.4, SW = 11.4, SD = 6.0, ST = 0.55, CX = 4.2, CZ = [-0.9, -3.0, -5.1];
  const print = { pxPerUnit: res, effects: 1 };
  const tube = (rad, h, paint, sd) => prismFold(P2.shape.ngon(10, rad), { h, roof: 'none', center: true, paper: W.H.paper, seed: sd, print, paints: { wall: paint } });
  const BANDS = [0.7, 1.9, 3.1, 4.3, 5.5];
  const shaftPaint = (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.yellow, 0.08), P2.shade(C.yellow, -0.05), 0); P.felt(0.3);
    P.layer((g) => { g.fillStyle = C.marigold; for (const yb of BANDS) D.rect(g, box.x0 - 0.1, yb, box.w + 0.2, 0.32); }, C.marigold, { lip: 0.7, depth: 0.5 });
    P.draw((g) => { g.fillStyle = C.red; for (const yb of BANDS) D.rect(g, box.x0 - 0.1, yb + 0.12, box.w + 0.2, 0.08); });
  };
  const footPaint = (P) => { P.gradient(P2.shade(C.marigold, 0.1), P2.shade(C.vermilion, 0), 0); P.layer((g) => { g.fillStyle = C.cream; D.rect(g, P.box.x0 - 0.1, P.box.h - 0.14, P.box.w + 0.2, 0.09); }, C.cream, { lip: 0.5 }); };
  for (const s of [-1, 1]) for (const cz of CZ) {
    const col = new THREE.Group(), k = Math.round(s * 7 + cz * 13);
    const foot = tube(0.55, 0.7, footPaint, seed * 50 + k), shaft = tube(0.34, CH - 1.2, shaftPaint, seed * 50 + k + 3), cap = tube(0.52, 0.5, footPaint, seed * 50 + k + 5);
    shaft.position.y = 0.7; cap.position.y = CH - 0.5; col.add(foot, shaft, cap); col.position.set(s * CX, 0, cz); root.add(col);
  }
  // the roof slab and its low hipped top
  const rect = (w, d) => [[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]];
  const slab = prismFold(rect(SW, SD), { h: ST, roof: 'flat', center: true, paper: W.H.paper, seed: seed * 7 + 1, print,
    paints: { wall: (P) => { P.gradient('#f0e6cc', '#d8caa8', 0); }, roof: (P) => { P.gradient('#f2ead6', '#ddd2b8', 0.6); P.felt(0.4); } } });
  slab.position.set(0, CH, -SD / 2); root.add(slab);
  const hip = prismFold(rect(SW - 0.7, SD - 0.7), { h: 0.25, roof: 'pyramid', roofH: 1.1, center: true, paper: W.H.paper, seed: seed * 7 + 5, print,
    paints: { wall: (P) => { P.gradient('#f0e6cc', '#d8caa8', 0); P.layer((g) => { g.fillStyle = C.marigold; D.rect(g, P.box.x0, 0, P.box.w, 0.14); }, C.marigold, { lip: 0.5 }); },
      roof: (P) => { P.gradient('#f6eedc', '#d9cbab', 0); P.felt(0.4); P.layer((g) => { g.fillStyle = C.marigold; D.rect(g, P.box.x0, 0, P.box.w, 0.2); }, C.marigold, { lip: 0.5 }); } } });
  hip.position.set(0, CH + ST, -SD / 2); root.add(hip);
  // the valance: a separate hanging band all round the slab edge (orange, a cream band, red pendants, a scalloped hem)
  const VH = 1.45;
  const valance = (len) => {
    const pts = cut((g) => { D.rect(g, -len / 2, 0.24, len, VH - 0.24); for (let u = -len / 2 + 0.25; u <= len / 2 - 0.24; u += 0.5) circle(g, u, 0.26, 0.25); }, len + 0.3, VH + 0.1, 'valance');
    return [pts, (P) => {
      const { box } = P;
      P.gradient(P2.shade(C.marigold, 0.1), P2.shade(C.vermilion, -0.04), 0); P.felt(0.3);
      P.layer((g) => { g.fillStyle = C.cream; D.rect(g, box.x0, VH - 0.5, box.w, 0.22); }, C.cream, { lip: 0.6 });
      P.layer((g) => { g.fillStyle = C.red; for (let u = box.x0 + 0.25; u < box.x1; u += 0.5) D.poly(g, [[u - 0.18, VH - 0.6], [u + 0.18, VH - 0.6], [u, 0.45]]); }, C.red, { lip: 0.5, depth: 0.6 });
      P.layer((g) => { g.fillStyle = C.green; for (let u = box.x0 + 0.5; u < box.x1; u += 0.5) circle(g, u, VH - 0.15, 0.08); }, C.green, { lip: 0.4, depth: 0.4 });
    }];
  };
  for (const [len, px, pz, ry] of [[SW + 0.2, 0, 0.1, 0], [SW + 0.2, 0, -SD - 0.1, Math.PI], [SD + 0.2, SW / 2 + 0.1, -SD / 2, Math.PI / 2], [SD + 0.2, -SW / 2 - 0.1, -SD / 2, -Math.PI / 2]]) {
    const [pts, paint] = valance(len), m = W.card(pts, paint, seed * 90 + 20 + Math.round(px + pz), { folds: [] });
    m.position.set(px, CH + ST - VH + 0.05, pz); m.rotation.y = ry; root.add(m);
  }
  const onTop = new THREE.Group(); onTop.position.set(0, CH + ST + 0.25, -SD / 2); root.add(onTop);
  // the lotus pedestal: a seated figure (white headdress, saffron chador over a white dhoti, a marigold garland, a face)
  // under a white parasol with a red fringe
  {
    const [pts, paint] = P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(C.pinkDeep); for (let k = 0; k < 7; k++) P2.fillLeaf(g, 0, 0.15, 1.05, Math.PI * (0.08 + 0.84 * k / 6), 0.34);
      g.fillStyle = ink(C.pink); for (let k = 0; k < 5; k++) P2.fillLeaf(g, 0, 0.2, 0.82, Math.PI * (0.18 + 0.64 * k / 4), 0.32);
      g.fillStyle = ink(C.green); D.rect(g, -0.8, 0, 1.6, 0.25, 0.06);
      g.fillStyle = ink('#5a4a3a'); D.rect(g, 0.62, 0.4, 0.1, 2.75);                                                                  // parasol stick
      g.fillStyle = ink('#f1ece0'); D.ell(g, 0, 0.82, 0.68, 0.27);                                                                    // crossed legs, white dhoti
      g.fillStyle = ink(C.marigold); D.poly(g, [[-0.46, 0.85], [0.46, 0.85], [0.34, 1.72], [-0.34, 1.72]]);                           // saffron chador
      g.fillStyle = ink('#f1ece0'); D.poly(g, [[-0.15, 1.72], [0.15, 1.72], [0, 1.35]]);
      g.fillStyle = ink(C.skin); P2.fillLimb(g, 0.34, 1.55, 0.5, 1.15, 0.12, 0.95, 0.1, 0.09); P2.fillLimb(g, -0.34, 1.55, -0.5, 1.15, -0.12, 0.95, 0.1, 0.09);
      D.rect(g, -0.08, 1.68, 0.16, 0.14); D.ell(g, 0, 2.0, 0.27, 0.29);                                                               // neck, head
      g.fillStyle = ink('#f6f2e8'); D.ell(g, 0, 2.26, 0.33, 0.17); D.ell(g, 0, 2.38, 0.2, 0.14);                                      // white headdress
      g.fillStyle = ink(C.gold, 'print'); D.rect(g, -0.32, 2.17, 0.64, 0.06); circle(g, 0, 2.5, 0.05);
      g.fillStyle = ink(C.marigoldY, 'print'); for (let k = 0; k < 9; k++) { const a = Math.PI * (1.1 + 0.8 * k / 8); circle(g, Math.cos(a) * 0.3, 1.66 + Math.sin(a) * 0.35, 0.06); }
      g.fillStyle = ink('#1e1a14', 'print'); circle(g, -0.09, 2.02, 0.035); circle(g, 0.09, 2.02, 0.035); D.rect(g, -0.07, 1.86, 0.14, 0.025);
      g.fillStyle = ink(C.red, 'print'); circle(g, 0, 2.12, 0.03);
      g.fillStyle = ink('#f6f2e8'); D.poly(g, [[-0.55, 2.95], [1.85, 2.95], [0.67, 3.55]]); D.ell(g, 0.65, 2.95, 1.2, 0.14);            // the parasol
      g.fillStyle = ink(C.red); for (let u = -0.45; u <= 1.8; u += 0.25) circle(g, u, 2.86, 0.1);
      g.fillStyle = ink(C.gold); circle(g, 0.67, 3.58, 0.09);
    }, { w: 4.0, h: 3.8, name: 'lotus pedestal' });
    const m = W.card(pts, paint, seed * 90 + 1); m.position.set(0, 0.55, 0.2); m.scale.setScalar(1.45); onTop.add(m);
  }
  // two big peacocks: upright on the front corners, facing out, the long train trailing in along the valance
  for (const s of [-1, 1]) {
    const DY = 1.6;
    const [pts, paint] = P2.drawnPiece((g, ink) => {
      const X = (u) => u * s;
      g.fillStyle = ink('#2c7062'); g.beginPath(); g.moveTo(X(0.1), DY + 0.75); g.quadraticCurveTo(X(-1.8), DY + 1.0, X(-2.9), 0.1); g.lineTo(X(-1.9), 0.0); g.quadraticCurveTo(X(-1.2), DY + 0.2, X(0.05), DY + 0.3); g.closePath(); g.fill();
      g.fillStyle = ink('#3f9a72'); g.beginPath(); g.moveTo(X(0.0), DY + 0.65); g.quadraticCurveTo(X(-1.5), DY + 0.75, X(-2.5), 0.3); g.lineTo(X(-2.1), 0.25); g.quadraticCurveTo(X(-1.2), DY + 0.35, X(0.0), DY + 0.42); g.closePath(); g.fill();
      for (const [u, v] of [[-0.6, DY + 0.6], [-1.15, DY + 0.45], [-1.65, DY + 0.05], [-2.05, 0.95], [-2.4, 0.5], [-2.65, 0.2]]) { g.fillStyle = ink(C.marigoldY, 'print'); circle(g, X(u), v, 0.15); g.fillStyle = ink('#1f4a9a', 'print'); circle(g, X(u), v, 0.08); }
      g.fillStyle = ink('#c9a24a'); D.rect(g, X(0.12) - 0.05, DY - 0.05, 0.1, 0.5); D.rect(g, X(0.32) - 0.05, DY - 0.05, 0.1, 0.5);
      g.fillStyle = ink('#2456a8'); D.ell(g, X(0.2), DY + 0.7, 0.5, 0.38);
      P2.fillLimb(g, X(0.38), DY + 0.85, X(0.6), DY + 1.3, X(0.52), DY + 1.75, 0.2, 0.13); circle(g, X(0.54), DY + 1.84, 0.18);
      g.fillStyle = ink('#3a7a5a'); D.ell(g, X(0.02), DY + 0.65, 0.34, 0.22);
      g.fillStyle = ink('#c9a24a'); P2.fillLeaf(g, X(0.68), DY + 1.82, 0.26, s > 0 ? 0 : Math.PI, 0.3);
      g.fillStyle = ink('#2456a8'); for (let k = 0; k < 3; k++) circle(g, X(0.5 + (k - 1) * 0.09), DY + 2.03 + k * 0.03, 0.07);
      g.fillStyle = ink(C.cream, 'print'); D.ell(g, X(0.6), DY + 1.87, 0.07, 0.05);
    }, { w: 6.4, h: DY + 2.4, name: 'peacock' });
    const m = W.card(pts, paint, seed * 90 + 3 + s); m.scale.setScalar(1.25); m.position.set(s * (SW / 2 - 0.7), -0.25 - DY * 1.25 + 0.03, SD / 2 + 0.25); onTop.add(m);
  }
  // the long maroon plinths at both sides, three white khol players on each, turned toward the road
  for (const s of [-1, 1]) {
    const pl = prismFold(rect(2.4, 6.4), { h: 0.9, roof: 'flat', center: true, paper: W.H.paper, seed: seed * 7 + 10 + s, print,
      paints: { wall: (P) => { P.gradient(P2.shade(C.maroon, 0.1), P2.shade(C.maroon, -0.1), 0); P.felt(0.4); P.layer((g) => { g.fillStyle = C.cream; D.rect(g, P.box.x0, 0.72, P.box.w, 0.1); D.rect(g, P.box.x0, 0.08, P.box.w, 0.08); }, C.cream, { lip: 0.6 }); }, roof: (P) => { P.gradient(P2.shade(C.maroon, 0.16), C.maroon, 0); } } });
    pl.position.set(s * 7.6, 0, -3.0); root.add(pl);
    CZ.forEach((cz, i) => {
      const [pts, paint] = P2.drawnPiece((g, ink) => devotee(g, ink, { f: -s, instr: i === 1 ? 'cymbal' : 'khol', s: 2.0 }), { w: 3.2, h: 5.2, name: 'khol player' });
      const m = W.card(pts, paint, seed * 90 + 8 + i * 3 + s); m.position.set(s * 7.6, 0.9, cz + 0.2); m.rotation.y = -s * 0.35; root.add(m);
    });
  }
  root.scale.setScalar(scale);
  return W.node(wrap(THREE, root), x, z, { height: (CH + 4) * scale, yaw, solid: 5 * scale });
}

// ---- 3. BAMBOO CLUMP: a fan of three planes, each its own asymmetric card: distinct culms arching out, feathery sprays --
// Drawn in a plane (x across, y up); lean (units) displaces the crown toward +x.
function bambooArt(r, { h = 14, lean = 0, n = 11 } = {}) {
  const culms = [], leaves = [];
  for (let i = 0; i < n; i++) {
    const t = (i / (n - 1)) * 2 - 1 + (r() - 0.5) * 0.12, x0 = t * 1.1 + (r() - 0.5) * 0.15;
    const H = h * (0.72 + r() * 0.16) * (1 - 0.1 * t * t);
    const ex = x0 + t * 2.6 + lean * (0.7 + 0.4 * r()), ey = H, cx = x0 + (ex - x0) * 0.12, cy = H * 0.55;
    const side = Math.sign(t * 1.2 + lean * 0.3 + (r() - 0.5) * 0.5) || 1;
    const reach = 1.0 + r() * 1.1 + Math.abs(t) * 0.5, drop = 0.9 + r() * 1.3 + Math.abs(t) * 0.8;
    const kx = ex + side * reach * 0.6, ky = ey + 0.6 + r() * 0.8, tx = ex + side * reach, ty = ey - drop;
    const col = r() < 0.25 ? C.culmGold : r() < 0.55 ? C.culmLight : C.culm;
    culms.push({ x0, cx, cy, ex, ey, kx, ky, tx, ty, w: 0.24 + r() * 0.06, col });
    // sprays: twigs on the upper culm and all along the arch, each a fan of narrow leaves drooping from one point
    const sprays = [];
    for (const f of [0.7, 0.85]) { const [px, py] = P2.limbPoint(x0, 0, cx, cy, ex, ey, f); sprays.push([px, py, r() < 0.5 ? -1 : 1, 0.8]); }
    for (const f of [0.15, 0.4, 0.62, 0.82, 1.0]) { const [px, py] = P2.limbPoint(ex, ey, kx, ky, tx, ty, f); sprays.push([px, py, side, 1]); }
    for (const [px, py, sd, k] of sprays) {
      const m = 6 + Math.floor(r() * 4), base = -Math.PI / 2 + sd * (0.3 + r() * 0.35);
      for (let q = 0; q < m; q++) leaves.push({ x: px + (r() - 0.5) * 0.18, y: py + (r() - 0.5) * 0.18, L: (0.55 + r() * 0.45) * k, a: base + (q / (m - 1) - 0.5) * 1.5 + (r() - 0.5) * 0.2, tone: Math.floor(r() * 3) });
    }
  }
  let x0 = -2, x1 = 2, y1 = 0;
  for (const l of leaves) { x0 = Math.min(x0, l.x - 1.2); x1 = Math.max(x1, l.x + 1.2); y1 = Math.max(y1, l.y + 1.2); }
  for (const c of culms) for (let k = 0; k <= 10; k++) { const [px, py] = P2.limbPoint(c.ex, c.ey, c.kx, c.ky, c.tx, c.ty, k / 10); x0 = Math.min(x0, px - 1); x1 = Math.max(x1, px + 1); y1 = Math.max(y1, py + 1); }
  return { culms, leaves, w: 2 * Math.max(-x0, x1) + 0.6, h: y1 + 0.4 };
}
const mirrorBamboo = (A) => ({ ...A, culms: A.culms.map((c) => ({ ...c, x0: -c.x0, cx: -c.cx, ex: -c.ex, kx: -c.kx, tx: -c.tx })), leaves: A.leaves.map((l) => ({ ...l, x: -l.x, a: Math.PI - l.a })) });
const drawCulms = (g, A) => { for (const c of A.culms) { g.fillStyle = c.col; P2.fillLimb(g, c.x0, 0, c.cx, c.cy, c.ex, c.ey, c.w, c.w * 0.7, 24); P2.fillLimb(g, c.ex, c.ey, c.kx, c.ky, c.tx, c.ty, c.w * 0.7, c.w * 0.3, 16); } };
const drawLeaves = (g, A, tone, col) => { g.fillStyle = col; for (const l of A.leaves) if (tone < 0 || l.tone === tone) P2.fillLeaf(g, l.x, l.y, l.L, l.a, 0.13); };
const bambooPaint = (A) => (P) => {
  P.fill(C.leaf[1]); P.felt(0.3);
  P.layer((g) => drawCulms(g, A), C.culm, { lip: 0.9, shadow: 1.2 });
  P.draw((g) => {   // pale node rings with a dark line under each, a lit stripe down every culm
    for (const c of A.culms) {
      for (const [a0, b0, a1, b1, a2, b2, w0, w1, nn] of [[c.x0, 0, c.cx, c.cy, c.ex, c.ey, c.w, c.w * 0.7, 8], [c.ex, c.ey, c.kx, c.ky, c.tx, c.ty, c.w * 0.7, c.w * 0.3, 3]]) {
        for (let j = 1; j < nn; j++) { const t = j / nn, [px, py] = P2.limbPoint(a0, b0, a1, b1, a2, b2, t), ww = w0 + (w1 - w0) * t; g.fillStyle = P2.rgba(C.node, 0.85); D.rect(g, px - ww * 0.55, py, ww * 1.1, 0.08); g.fillStyle = P2.rgba('#24300e', 0.5); D.rect(g, px - ww * 0.5, py - 0.07, ww, 0.06); }
      }
      g.strokeStyle = P2.rgba('#f4f0c0', 0.4); g.lineWidth = c.w * 0.2; g.beginPath(); g.moveTo(c.x0 - c.w * 0.25, 0.2); g.quadraticCurveTo(c.cx - c.w * 0.25, c.cy, c.ex - c.w * 0.15, c.ey); g.stroke();
    }
  });
  P.layer((g) => drawLeaves(g, A, 0, C.leaf[0]), C.leaf[0], { lip: 0.5, depth: 0.5 });
  P.layer((g) => drawLeaves(g, A, 1, C.leaf[2]), C.leaf[2], { lip: 0.6, depth: 0.5 });
  P.layer((g) => drawLeaves(g, A, 2, C.leaf[3]), C.leaf[3], { lip: 0.7, depth: 0.5 });
  P.layer((g) => { g.fillStyle = '#7a6a3a'; D.ell(g, 0, 0.32, 1.5, 0.3); g.fillStyle = '#b39a5a'; for (let k = 0; k < 7; k++) P2.fillLeaf(g, -1.2 + k * 0.4, 0.15, 0.5, Math.PI / 2 + (k - 3) * 0.25, 0.25); }, '#7a6a3a', { lip: 0.5 });
  P.innerShade('#142a0c', { alpha: 0.25, blurPx: 10 });
};
/** bambooClump(W, x, z, { seed, h, lean, yaw, scale }): one clump, ~h tall (12-16): three printed planes 60 deg apart
 *  (a 6-armed star from above, never an X), each its own asymmetric card with its own back print, so the crown can
 *  lean: lean = units the crown moves along the world direction leanDir (radians; default seeded). */
export function bambooClump(W, x, z, { seed = 1, h = 14, lean = null, leanDir = null, yaw = 0, scale = 1 } = {}) {
  const root = bambooGroup(W, { seed, h, lean, leanDir });
  root.scale.setScalar(scale);
  return W.node(wrap(W.H.THREE, root), x, z, { height: h * scale, yaw, solid: 1.5 * scale });
}
/** bambooGroup(W, { seed, h, lean, leanDir }): the clump's three planes as an unplaced group (scale 1). The map builds a
 *  few and places clones (clone() shares the printed materials and geometry, so each extra clump costs nothing to print). */
export function bambooGroup(W, { seed = 1, h = 14, lean = null, leanDir = null } = {}) {
  const THREE = W.H.THREE, root = new THREE.Group(), r = P2.rng(seed * 131 + 7);
  const L = lean ?? (0.8 + r() * 1.6), th = leanDir ?? r() * Math.PI * 2;
  for (let k = 0; k < 3; k++) {
    const phi = k * Math.PI / 3, A = bambooArt(r, { h: h * (0.92 + r() * 0.12), lean: L * Math.cos(th + phi), n: 9 + Math.floor(r() * 4) });
    const drawA = (g) => { drawCulms(g, A); drawLeaves(g, A, -1, '#000'); D.ell(g, 0, 0.32, 1.5, 0.3); };
    const pts = cut(drawA, A.w, A.h, 'bamboo plane'), holes = holesOf(drawA, A.w, A.h);
    const m = W.card(pts, bambooPaint(A), seed * 50 + k, { back: bambooPaint(mirrorBamboo(A)), backRes: 0.6, holes });
    m.rotation.y = phi; root.add(m);
  }
  return root;
}

// ---- 4. TEA GARDEN PATCH: nested sails of hedge rows on a slope, umbrella shade trees, pluckers -----------------------
function teaSail(r, w, h, tilt = 0) {
  const n = Math.round(w / 0.55), prof = (u) => Math.max(0.25, Math.pow(Math.max(0, 1 - u * u), 0.6));
  const ph = r() * 6, crest = (x) => h * prof(x / (w / 2)) * (1 + 0.05 * Math.sin(x * 0.9 + ph));
  const pts = [[w / 2, 0]];
  for (let i = 0; i <= n * 4; i++) { const x = w / 2 - (i / (n * 4)) * w, k = (i % 4) / 4; pts.push([x, crest(x) + 0.12 * Math.sin(k * Math.PI)]); }
  pts.push([-w / 2, 0]);
  const rows = Math.max(2, Math.round(h / 0.55));
  const top = (j, x) => crest(x) * (1 - j / rows) + tilt * x * (j / rows) * 0.12;   // row j's top line (0 = the crest)
  const paint = (P) => {
    P.fill('#28471c'); P.felt(0.3);
    // each row a continuous hedge band with a soft scalloped top, a narrow dark path below it, the far rows first
    for (let j = 0; j < rows; j++) {
      const col = C.tea[(j + 1) % 4], ph2 = r() * 6;
      P.layer((g) => {
        g.fillStyle = col; g.beginPath();
        for (let x = -w / 2 - 0.3; x <= w / 2 + 0.3; x += 0.1) { const y = top(j, x) + 0.07 * Math.abs(Math.sin(x * 4.2 + ph2)) - 0.04; x === -w / 2 - 0.3 ? g.moveTo(x, y) : g.lineTo(x, y); }
        for (let x = w / 2 + 0.3; x >= -w / 2 - 0.3; x -= 0.2) g.lineTo(x, top(j + 1, x) + 0.16);
        g.closePath(); g.fill();
      }, col, { lip: 0.9, shadow: 1.1, depth: 0.7 });
      P.draw((g) => { g.fillStyle = P2.rgba(C.teaNew, 0.7); for (let x = -w / 2; x < w / 2; x += 0.22 + r() * 0.2) D.ell(g, x, top(j, x) - 0.06 - r() * 0.12, 0.08, 0.045, r()); });
    }
    P.innerShade('#1e3a12', { alpha: 0.25, blurPx: 10 });
  };
  return [pts, paint];
}
// an albizia shade tree: a crossed pale trunk forking into limbs, a flat umbrella crown of two horizontal lobed cards
function shadeTree(W, r, { h = 7 } = {}) {
  const THREE = W.H.THREE, g0 = new THREE.Group(), cw = 2.6 + r() * 0.6;
  const limbs = [[0, 0, 0, h * 0.4, 0, h * 0.66, 0.3, 0.17]];
  for (const s of [-1, 1]) { limbs.push([0, h * 0.64, s * cw * 0.3, h * 0.78, s * cw * 0.7, h - 0.05, 0.14, 0.07]); limbs.push([0, h * 0.7, s * cw * 0.12, h * 0.85, s * cw * 0.3, h, 0.11, 0.06]); }
  const tPts = cut((g) => { for (const L of limbs) P2.fillLimb(g, ...L); D.ell(g, 0, h * 0.67, 0.3, 0.6); }, 2 * cw + 1.0, h + 0.4, 'shade trunk');
  const trunk = crossCard(tPts, { paper: W.H.paper, thickness: 0.08, edgeWidth: 0.06, pxPerUnit: W.res || 40, seed: Math.floor(r() * 999),
    paint: (P) => { P.gradient('#c4bcac', '#948a78', 0.8); P.felt(0.3); P.draw((g) => { g.fillStyle = P2.rgba('#6a6050', 0.5); for (let y = 0.6; y < h * 0.6; y += 0.7) D.rect(g, -0.13, y, 0.26, 0.05); }); } });
  trunk.rotation.y = 0.6; g0.add(trunk);
  const crown = (rx, ry, y, dk, topL) => {
    const pts = P2.shape.radial(r, { rx, ry, lobes: 11, depth: 0.16, wobble: 0.06 });
    const m = W.card(pts, (P) => {
      const base = P2.shade('#4f8040', dk);
      P.gradient(P2.shade(base, 0.1), P2.shade(base, -0.1), 0.4); P.felt(0.3);
      P.layer((g) => { for (let k = 0; k < rx * ry * 9; k++) { const a = r() * 6.28, q = Math.sqrt(r()) * 0.92; g.fillStyle = ['#5f9446', '#7eae52', '#9cc462'][k % 3]; D.ell(g, Math.cos(a) * rx * q, Math.sin(a) * ry * q, 0.26, 0.12, r() * 3); } }, '#7eae52', { lip: 0.7, depth: 0.5 });
      if (topL) P.layer((g) => { g.fillStyle = '#efd77a'; for (let k = 0; k < 12; k++) { const a = r() * 6.28, q = Math.sqrt(r()) * 0.85; D.ell(g, Math.cos(a) * rx * q, Math.sin(a) * ry * q, 0.13, 0.13); } }, '#efd77a', { lip: 0.5, depth: 0.5 });
      P.innerShade('#1a2e10', { alpha: 0.3, blurPx: 9 });
    }, Math.floor(r() * 999), { folds: [] });
    m.rotation.x = -Math.PI / 2; m.position.y = y; g0.add(m);
  };
  crown(cw + 0.8, (cw + 0.8) * 0.72, h - 0.3, -0.12, false);
  crown(cw * 0.85, cw * 0.62, h + 0.05, 0.04, true);
  return g0;
}
// a tea plucker, three-quarter view facing +x: sari with the pallu drawn over her head and down her back, a conical cane
// basket on her back hung from a strap across the forehead, both arms reaching forward into the bushes
function plucker(col, border, blouse, f = 1) {
  return P2.drawnPiece((g, ink) => {
    const X = (u) => u * f, mn = (a, b) => Math.min(X(a), X(b));
    g.fillStyle = ink('#9a7444'); D.poly(g, [[X(-0.45), 1.35], [X(-0.12), 1.45], [X(0.12), 3.15], [X(-1.05), 3.0]]);          // the basket, tilted on her back
    g.fillStyle = ink('#5a3e1e', 'print'); for (let k = 0; k < 5; k++) { const t = k / 5; D.poly(g, [[X(-0.45 - 0.55 * t), 1.5 + t * 1.45], [X(-0.12 + 0.22 * t), 1.6 + t * 1.5], [X(-0.12 + 0.22 * t), 1.66 + t * 1.5], [X(-0.45 - 0.55 * t), 1.56 + t * 1.45]]); }
    g.fillStyle = ink('#6a4a26'); D.poly(g, [[X(-1.1), 2.92], [X(0.16), 3.08], [X(0.16), 3.24], [X(-1.1), 3.08]]);              // its rim
    g.fillStyle = ink(C.tea[2]); for (let k = 0; k < 5; k++) circle(g, X(-0.9 + k * 0.24), 3.22 + k * 0.03, 0.13);              // leaves heaped in it
    g.fillStyle = ink(col); D.poly(g, [[X(-0.5), 0], [X(0.55), 0], [X(0.36), 1.3], [X(-0.32), 1.3]]);                            // sari skirt
    g.fillStyle = ink(border); D.rect(g, -0.5, 0, 1.05, 0.16);
    g.fillStyle = ink(P2.shade(col, -0.22), 'print'); D.poly(g, [[X(0.12), 0.16], [X(0.26), 0.16], [X(0.2), 1.2]]);
    g.fillStyle = ink(blouse); D.rect(g, mn(-0.28, 0.3), 1.2, 0.58, 0.82, 0.14);                                                // blouse
    g.fillStyle = ink(C.skin); P2.fillLimb(g, X(0.18), 1.85, X(0.6), 1.55, X(0.82), 1.2, 0.1, 0.09); P2.fillLimb(g, X(0.05), 1.75, X(0.45), 1.4, X(0.7), 1.08, 0.1, 0.09);   // arms into the bush
    g.fillStyle = ink(col); D.poly(g, [[X(-0.35), 2.5], [X(0.02), 2.68], [X(0.06), 2.2], [X(-0.2), 1.4], [X(-0.48), 1.3], [X(-0.42), 2.1]]);   // the pallu over head and back
    g.fillStyle = ink(border, 'print'); D.poly(g, [[X(-0.48), 1.3], [X(-0.42), 2.1], [X(-0.35), 2.1], [X(-0.4), 1.32]]);
    g.fillStyle = ink('#a8704a'); D.ell(g, X(0.12), 2.33, 0.21, 0.25);                                                           // face
    g.fillStyle = ink(col); D.ell(g, X(-0.02), 2.48, 0.25, 0.18);                                                               // pallu over the head
    g.fillStyle = ink('#4a3018'); P2.fillLimb(g, X(0.22), 2.45, X(-0.2), 2.75, X(-0.45), 2.95, 0.07, 0.06);                     // the head strap
    g.fillStyle = ink('#1e1a14', 'print'); circle(g, X(0.22), 2.34, 0.035);
    g.fillStyle = ink(C.red, 'print'); circle(g, X(0.2), 2.45, 0.03);
  }, { w: 2.8, h: 3.5, name: 'plucker' });
}
/** teaGarden(W, x, z, { yaw, seed }): a ~14-wide patch: four nested sails of hedge rows (back 2.6 tall), four albizia
 *  shade trees (~6.5-7.5 tall, flat umbrella crowns), five pluckers among the rows. Print teaGround round it and a red
 *  earth path. Returns the handles. */
export function teaGarden(W, x, z, { yaw = 0, seed = 4 } = {}) {
  const r = P2.rng(seed * 977 + 5), out = [], at = (dx, dz) => { const [ox, oz] = rot(yaw, dx, dz); return [x + ox, z + oz]; };
  const sails = [[0, -3.4, 14, 2.6, 0.05, 1], [0.6, -2.0, 13.4, 2.0, -0.05, -1], [-0.4, -0.6, 12.8, 1.4, 0.04, 1], [0.3, 0.8, 12.2, 0.85, -0.03, -1]];
  sails.forEach(([dx, dz, w, h, yy, tl]) => { const [px, pz] = at(dx, dz); out.push(W.put(teaSail(r, w, h, tl), px, pz, { yaw: yaw + yy })); });
  for (const [dx, dz, hh] of [[-5.6, -5.0, 7.2], [0.6, -5.8, 7.8], [5.8, -4.6, 6.6], [-8.2, 0.8, 6.2]]) { const [px, pz] = at(dx, dz); out.push(W.node(shadeTree(W, r, { h: hh }), px, pz, { height: hh, yaw: yaw + (r() - 0.5) * 0.6 })); }
  for (const [dx, dz, col, bd, bl, f] of [[-3.6, -2.75, C.red, C.marigoldY, '#2f6a7a', 1], [2.8, -2.8, C.yellow, C.green, C.red, -1], [-0.6, -1.35, '#de5c96', C.gold, '#f4ead2', 1], [4.6, -1.3, '#2f7ab0', C.marigoldY, C.yellow, -1], [-4.4, 0.05, '#e07a2a', C.red, '#2f6a3a', 1]]) {
    const [px, pz] = at(dx, dz); out.push(W.put(plucker(col, bd, bl, f), px, pz, { yaw: yaw + (r() - 0.5) * 0.2 }));
  }
  return out;
}
/** teaGround(t, x, z, { w, d }): print the tea round a patch (inside a printGround draw): continuous hedge rows along
 *  curving contours (arcs round a hill off to one side), narrow dark paths between, a soft lumpy top edge per row. */
export function teaGround(t, x, z, { w = 26, d = 16, seed = 3 } = {}) {
  const { g, X, Z, ppu } = t, r = P2.rng(seed);
  const inside = (px, pz) => ((px - x) / (w / 2)) ** 2 + ((pz - z) / (d / 2)) ** 2 < 1 - 0.06 * Math.sin(px * 1.3 + pz);
  const rowZ = (zk, px) => zk + 2.2 * Math.sin((px - x) * 0.13 + 0.6) + 0.014 * (px - x) ** 2;   // contour rows: they bend and turn
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (let zk = z - d / 2 - 8, k = 0; zk < z + d / 2 + 4; zk += 0.74, k++) {
    const segs = []; let cur = [];
    for (let px = x - w / 2; px <= x + w / 2; px += 0.3) { const pz = rowZ(zk, px); if (inside(px, pz)) cur.push([px, pz]); else if (cur.length) { segs.push(cur); cur = []; } }
    if (cur.length) segs.push(cur);
    for (const sg of segs) {
      if (sg.length < 3) continue;
      const line = (wd, col, dz = 0) => { g.strokeStyle = col; g.lineWidth = wd * ppu; g.beginPath(); sg.forEach(([px, pz], i) => (i ? g.lineTo(X(px), Z(pz + dz)) : g.moveTo(X(px), Z(pz + dz)))); g.stroke(); };
      line(0.66, '#2c4e20', 0.07);
      line(0.5, C.tea[k % 4]);
      g.fillStyle = P2.rgba(P2.shade(C.tea[k % 4], 0.16), 0.95);
      for (const [px, pz] of sg) { g.beginPath(); g.ellipse(X(px + (r() - 0.5) * 0.1), Z(pz - 0.1), 0.24 * ppu, 0.16 * ppu, 0, 0, 7); g.fill(); }
      g.fillStyle = P2.rgba(C.teaNew, 0.7); for (let i = 0; i < sg.length; i += 2) { const [px, pz] = sg[i]; g.beginPath(); g.arc(X(px + (r() - 0.5) * 0.3), Z(pz - 0.16), 0.06 * ppu, 0, 7); g.fill(); }
    }
  }
}

// ---- 5. ONE-HORNED RHINO: one continuous hide with heavy folds --------------------------------------------------------
// The body card carries the whole silhouette and prints the deep creases; thin glued crescent fold-lips (narrow strips
// along each fold, 0.07 proud) catch the light on one side and drop a short shadow, so the skin reads as one hide with
// heavy folds. Drawn facing +x in units (length ~4.4, shoulder ~2.2); graze lowers the head.
const RH = { body: '#8a879a', dark: '#5a5668', light: '#aba8b8', deep: '#3c3948', mud: '#7d6c60' };
const RH_FOLDS = {
  shoulder: [[0.1, 2.15], [-0.06, 1.6], [0.2, 1.1], [0.08, 0.62]],
  hip: [[-0.36, 2.0], [-0.5, 1.55], [-0.26, 1.05], [-0.42, 0.6]],
  neck: [[1.05, 2.05], [0.92, 1.5], [1.12, 1.0], [1.0, 0.62]],
  neck2: [[1.32, 1.92], [1.2, 1.5], [1.36, 1.05], [1.3, 0.62]],
  skirtS: [[0.12, 0.74], [0.42, 0.58], [0.8, 0.6], [1.02, 0.72]],
  skirtR: [[-1.6, 0.98], [-1.35, 0.76], [-0.85, 0.64], [-0.42, 0.68]],
};
const bez = (P, t) => { const u = 1 - t; return [0, 1].map((j) => u * u * u * P[0][j] + 3 * u * u * t * P[1][j] + 3 * u * t * t * P[2][j] + t * t * t * P[3][j]); };
function rhinoBody(g, ink, { graze = false, calf = false } = {}) {
  const hy = graze ? -0.28 : 0;
  g.fillStyle = ink(RH.dark);                                                                                                       // far legs
  D.poly(g, [[0.28, 0.95], [0.8, 0.95], [0.76, 0.4], [0.8, 0], [0.28, 0], [0.32, 0.4]]); D.poly(g, [[-0.98, 0.95], [-0.42, 0.95], [-0.46, 0.4], [-0.42, 0], [-0.95, 0], [-0.9, 0.4]]);
  g.fillStyle = ink(RH.body);
  D.ell(g, -0.25, 1.12, 1.5, 0.66); D.ell(g, 0.45, 1.52, 0.8, 0.72); D.ell(g, -1.05, 1.35, 0.7, 0.66); D.ell(g, -0.3, 0.82, 1.1, 0.42);   // barrel, heavy hump, rump, belly
  D.poly(g, [[0.9, 2.08], [1.45, 1.86 + hy * 0.3], [2.0, 1.12 + hy], [2.36, 0.72 + hy], [2.5, 0.44 + hy], [2.1, 0.3 + hy], [1.5, 0.44 + hy * 0.5], [0.9, 0.58]]);   // neck + low head
  D.ell(g, 1.4, 1.22 + hy * 0.5, 0.58, 0.6); D.ell(g, 2.24, 0.54 + hy, 0.32, 0.26);                                                // jowl, wide muzzle
  D.poly(g, [[0.5, 1.0], [1.14, 1.0], [1.06, 0.42], [1.14, 0.06], [1.18, 0], [0.48, 0], [0.53, 0.08], [0.58, 0.42]]);              // near front leg
  D.poly(g, [[-1.32, 1.05], [-0.6, 1.0], [-0.68, 0.42], [-0.62, 0.06], [-0.6, 0], [-1.28, 0], [-1.24, 0.08], [-1.28, 0.45]]);      // near hind leg
  P2.fillLimb(g, -1.66, 1.5, -1.84, 1.25, -1.76, 0.88, 0.09, 0.06);                                                                // tail
  g.fillStyle = ink(RH.dark); for (const [ex, ey] of [[1.22, 2.02], [1.42, 1.98]]) D.ell(g, ex, ey + hy * 0.5, 0.1, 0.22, -0.3);   // ears
  g.fillStyle = ink(C.horn); g.beginPath(); g.moveTo(1.96, 0.86 + hy); g.quadraticCurveTo(2.2, 1.18 + hy, calf ? 2.18 : 2.08, (calf ? 1.15 : 1.62) + hy); g.quadraticCurveTo(2.46, 1.2 + hy, 2.46, 0.74 + hy); g.closePath(); g.fill();   // thick horn
}
function rhinoPrint(P, { graze = false, calf = false } = {}) {
  const hy = graze ? -0.28 : 0, r = P.r;
  P.parts((g, ink) => rhinoBody(g, ink, { graze, calf }), { depth: 0.8, lip: 0.2, shadow: 0.5 });
  P.draw((g) => { g.fillStyle = P2.rgba(RH.mud, 0.75); for (const lx of [0.84, -0.94, 0.55, -0.7]) { g.beginPath(); g.moveTo(lx - 0.32, 0); g.lineTo(lx + 0.32, 0); for (let k = 0; k <= 6; k++) g.lineTo(lx + 0.32 - k * 0.107, 0.26 + 0.07 * Math.sin(k * 2.3 + lx * 5)); g.closePath(); g.fill(); } });   // mud on the legs
  P.draw((g) => {
    // studs (tubercles) over the haunch and the shoulder: small raised bumps, a pale top and a dark foot
    for (let k = 0; k < 160; k++) { const x = -1.7 + r() * 2.8, y = 0.6 + r() * 1.5; if (((x + 0.25) / 1.5) ** 2 + ((y - 1.15) / 0.75) ** 2 > 1 && ((x - 0.45) / 0.8) ** 2 + ((y - 1.52) / 0.72) ** 2 > 1) continue; if (x > -0.45 && x < 0.1) continue; g.fillStyle = P2.rgba(RH.deep, 0.45); circle(g, x + 0.02, y - 0.02, 0.04); g.fillStyle = P2.rgba(RH.light, 0.75); circle(g, x, y, 0.033); }
    // the deep creases: a wide dark groove along every fold, softened at its edge
    g.lineCap = 'round';
    for (const key of ['shoulder', 'hip', 'neck', 'neck2', 'skirtS', 'skirtR']) {
      const F = RH_FOLDS[key].map(([fx, fy]) => [fx, fy + (key.startsWith('neck') ? hy * 0.4 : 0)]);
      for (const [wd, a] of [[0.2, 0.35], [0.1, 0.8]]) { g.strokeStyle = P2.rgba(RH.deep, a); g.lineWidth = key === 'neck2' ? wd * 0.7 : wd; g.beginPath(); g.moveTo(...F[0]); g.bezierCurveTo(...F[1], ...F[2], ...F[3]); g.stroke(); }
    }
    g.strokeStyle = P2.rgba(RH.deep, 0.6); g.lineWidth = 0.06;
    for (const [lx, ys] of [[0.84, [0.55, 0.8]], [-0.95, [0.58, 0.82]]]) for (const yy of ys) { g.beginPath(); g.moveTo(lx - 0.28, yy); g.quadraticCurveTo(lx, yy - 0.08, lx + 0.28, yy); g.stroke(); }
    g.fillStyle = P2.rgba('#d8d0c4', 0.8); for (const lx of [0.83, -0.94]) for (let k = -1; k <= 1; k++) D.ell(g, lx + k * 0.2, 0.06, 0.08, 0.05);   // toenails
    g.strokeStyle = P2.rgba(RH.deep, 0.8); g.lineWidth = 0.06; g.beginPath(); g.moveTo(2.5, 0.48 + hy); g.quadraticCurveTo(2.3, 0.4 + hy, 2.02, 0.5 + hy); g.stroke();   // mouth
    g.fillStyle = '#18141a'; circle(g, 1.8, 1.0 + hy * 0.8, 0.055); g.fillStyle = P2.rgba(RH.deep, 0.6); D.ell(g, 1.8, 1.07 + hy * 0.8, 0.13, 0.05);
    g.fillStyle = P2.rgba('#8a7a62', 0.5); for (let k = 0; k < 4; k++) D.rect(g, 2.06 + k * 0.06, 0.92 + hy + k * 0.13, 0.2 - k * 0.04, 0.03);   // horn rings
  });
  P.innerShade('#26222c', { alpha: 0.32, blurPx: 9 });
}
// a crescent fold-lip: a narrow strip along a fold curve, widest in its middle
function foldLip(F, wMax = 0.11, side = 1) {
  const n = 18, L = [], Rr = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, [px, py] = bez(F, t), [qx, qy] = bez(F, Math.min(1, t + 0.01)), [ox, oy] = bez(F, Math.max(0, t - 0.01));
    const dx = qx - ox, dy = qy - oy, l = Math.hypot(dx, dy) || 1, nx = -dy / l * side, ny = dx / l * side, w = 0.02 + wMax * Math.sin(Math.PI * t);
    L.push([px, py]); Rr.push([px + nx * w, py + ny * w]);
  }
  return [...L, ...Rr.reverse()];
}
/** rhino(W, x, z, { yaw, f, graze, calf, scale, seed }): one continuous side-profile hide (~4.4 long, ~2.2 tall at scale
 *  1) with printed deep creases and thin glued crescent fold-lips. f: 1 faces +x, -1 faces -x (mirrored). calf: 0.55x. */
export function rhino(W, x, z, { yaw = 0, f = 1, graze = false, calf = false, scale = 1, seed = 5 } = {}) {
  const THREE = W.H.THREE, root = new THREE.Group(), flip = new THREE.Group(); root.add(flip);
  const opts = { graze, calf }, hy = graze ? -0.28 : 0;
  flip.add(W.card(cut((g) => rhinoBody(g, () => '#000', opts), 5.4, 2.6, 'rhino'), (P) => rhinoPrint(P, opts), seed * 40 + 1));
  const lipPaint = (P) => { P.gradient(P2.shade(RH.body, 0.16), P2.shade(RH.body, 0.0), 0.6); P.felt(0.3); };
  [['shoulder', 1], ['hip', 1], ['neck', -1], ['skirtS', -1], ['skirtR', -1]].forEach(([key, side], i) => {
    const F = RH_FOLDS[key].map(([fx, fy]) => [fx, fy + (key.startsWith('neck') ? hy * 0.4 : 0)]);
    const m = W.card(foldLip(F, key.startsWith('skirt') ? 0.09 : 0.12, side), lipPaint, seed * 40 + 3 + i, { folds: [], edgeWidth: 0.04 }); m.position.z = 0.07; flip.add(m);
  });
  if (f < 0) flip.scale.x = -1;   // mirrored (a turned card would show its kraft back)
  root.scale.setScalar(scale * (calf ? 0.55 : 1));
  return W.node(wrap(THREE, root), x, z, { height: 2.3 * scale, yaw, solid: 1.8 * scale });
}

// ---- 6. ELEPHANT WITH MAHOUT: Asian proportions ----------------------------------------------------------------------
// Twin-domed head, the back highest over the shoulders sloping to the rump, a small rounded ear, the trunk hanging with
// a curl at the tip, tapered pillar legs with toenails. Drawn facing +x (length ~5.6, shoulder ~3.4).
function eleBody(g, ink) {
  const leg = (lx, w, h = 1.85) => D.poly(g, [[lx - w * 0.52, h], [lx + w * 0.52, h], [lx + w * 0.44, h * 0.45], [lx + w * 0.47, 0.18], [lx + w * 0.56, 0], [lx - w * 0.56, 0], [lx - w * 0.47, 0.18], [lx - w * 0.44, h * 0.45]]);
  g.fillStyle = ink(C.eleDark); leg(0.72, 0.62); leg(-0.92, 0.62);                                                               // far legs
  g.fillStyle = ink(C.ele);
  D.ell(g, -0.25, 2.12, 1.62, 1.0); D.ell(g, 0.5, 2.42, 0.95, 0.98); D.ell(g, -1.2, 1.95, 0.72, 0.92);                         // barrel, shoulder mass (the high point), sloping rump
  D.ell(g, 1.5, 2.7, 0.7, 0.8); circle(g, 1.3, 3.42, 0.33); circle(g, 1.72, 3.4, 0.32);                                         // head and its twin domes
  D.ell(g, 1.98, 2.4, 0.34, 0.55);                                                                                               // the trunk's root
  P2.fillLimb(g, 2.1, 2.4, 2.42, 1.4, 2.22, 0.45, 0.62, 0.26, 24);                                                              // trunk hanging down
  P2.fillLimb(g, 2.22, 0.5, 2.18, 0.12, 2.48, 0.2, 0.24, 0.14);                                                                  // the curl at its tip
  leg(1.05, 0.68); leg(-1.2, 0.72);                                                                                              // near legs
  P2.fillLimb(g, -1.86, 2.3, -2.02, 1.7, -1.95, 1.05, 0.09, 0.07);                                                               // tail
  g.fillStyle = ink('#3a3438'); P2.fillLeaf(g, -1.95, 1.1, 0.3, -Math.PI / 2, 0.4);                                              // tail tuft
  g.fillStyle = ink(C.tusk); P2.fillLimb(g, 2.05, 1.95, 2.35, 1.72, 2.52, 1.86, 0.12, 0.06);                                    // a small tusk
}
const elePrint = (P) => {
  P.parts((g, ink) => eleBody(g, ink), { depth: 0.9 });
  P.draw((g) => {
    const r = P.r;
    g.strokeStyle = P2.rgba(C.eleDark, 0.7); g.lineWidth = 0.055; g.lineCap = 'round';
    for (let k = 0; k < 12; k++) { const t = 0.08 + k * 0.075, [px, py] = P2.limbPoint(2.1, 2.4, 2.42, 1.4, 2.22, 0.45, t); g.beginPath(); g.moveTo(px - 0.2, py + 0.02); g.quadraticCurveTo(px, py - 0.04, px + 0.18, py + 0.03); g.stroke(); }   // trunk rings
    for (const lx of [1.05, -1.2]) for (const yy of [0.4, 0.75, 1.1, 1.45]) { g.beginPath(); g.moveTo(lx - 0.3, yy); g.quadraticCurveTo(lx, yy - 0.08, lx + 0.3, yy); g.stroke(); }   // leg wrinkles
    for (let k = 0; k < 9; k++) { const x0 = -1.6 + r() * 2.4, y0 = 1.4 + r() * 1.2; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 0.15, y0 + 0.12, x0 + 0.32, y0 + 0.02); g.stroke(); }   // body wrinkles
    g.fillStyle = P2.rgba('#e0b4a8', 0.75); for (let k = 0; k < 16; k++) circle(g, 1.85 + r() * 0.45, 1.5 + r() * 1.3, 0.045);   // pink freckles
    g.fillStyle = P2.rgba(C.eleLight, 0.45); D.ell(g, -0.3, 1.35, 1.1, 0.2);
    g.fillStyle = '#1a1412'; circle(g, 1.88, 2.88, 0.06); g.strokeStyle = P2.rgba(C.eleDark, 0.8); g.beginPath(); g.arc(1.88, 2.88, 0.12, Math.PI * 0.1, Math.PI * 0.9); g.stroke();
    g.fillStyle = '#e8dcc8'; for (const lx of [1.05, -1.2, 0.72, -0.92]) for (let k = -1; k <= 1; k++) D.ell(g, lx + k * 0.2, 0.08, 0.08, 0.07);   // toenails
  });
  P.innerShade('#26222a', { alpha: 0.3, blurPx: 10 });
};
/** elephant(W, x, z, { yaw, f, mahout, scale, seed }): ~5.6 long, ~4.8 tall with the mahout: an Asian elephant body
 *  card, its small rounded ear, a red saddle cloth with a rich patterned border and tassels, and the mahout (white
 *  shirt, red-bordered gamosa, a stick) seated on the neck, legs behind the ears, as glued cards. */
export function elephant(W, x, z, { yaw = 0, f = 1, mahout = true, scale = 1, seed = 6 } = {}) {
  const THREE = W.H.THREE, root = new THREE.Group(), flip = new THREE.Group(); root.add(flip);
  flip.add(W.card(cut((g) => eleBody(g, () => '#000'), 6.4, 4.2, 'elephant'), elePrint, seed * 40 + 1));
  // the saddle cloth (jhool): red field with gold flowers, a yellow border band patterned with red diamonds and green
  // dots, a fringe of tassels; a quilted cream pad on top
  const cloth = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.red); D.poly(g, [[-1.25, 3.08], [0.0, 3.32], [0.7, 3.2], [0.85, 1.85], [0.55, 1.62], [-1.05, 1.62], [-1.35, 1.9]]);
    g.fillStyle = ink(C.yellow); D.poly(g, [[-1.33, 1.62], [0.62, 1.62], [0.84, 1.88], [0.86, 2.18], [-1.38, 2.18], [-1.38, 1.9]]);
    g.fillStyle = ink(C.red, 'print'); for (let k = 0; k < 9; k++) { const u = -1.2 + k * 0.24; D.poly(g, [[u, 1.9], [u + 0.1, 2.03], [u + 0.2, 1.9], [u + 0.1, 1.77]]); }
    g.fillStyle = ink(C.green, 'print'); for (let k = 0; k < 9; k++) circle(g, -1.08 + k * 0.24, 1.9, 0.035);
    g.fillStyle = ink(C.yellow); for (const [x0, x1] of [[-1.3, -1.12], [0.62, 0.8]]) D.rect(g, x0, 2.1, x1 - x0, 1.05);
    g.fillStyle = ink(C.marigoldY); for (let k = 0; k < 9; k++) { const u = -1.2 + k * 0.24; D.rect(g, u - 0.03, 1.36, 0.06, 0.28); circle(g, u, 1.38, 0.08); }   // tassels
    g.fillStyle = ink(C.gold, 'print'); for (const [u, v] of [[-0.75, 2.5], [-0.15, 2.55], [0.4, 2.5], [-0.45, 2.92], [0.1, 2.95]]) { for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; circle(g, u + Math.cos(a) * 0.08, v + Math.sin(a) * 0.08, 0.05); } }
    g.fillStyle = ink('#e8d8b8'); D.rect(g, -0.95, 3.1, 1.45, 0.3, 0.12);
    g.fillStyle = ink(C.red, 'print'); for (let k = 0; k < 4; k++) D.rect(g, -0.8 + k * 0.33, 3.14, 0.05, 0.22);
  }, { w: 3.2, h: 3.6, name: 'saddle cloth' });
  const cm = W.card(cloth[0], cloth[1], seed * 40 + 5, { folds: [] }); cm.position.z = 0.1; flip.add(cm);
  if (mahout) {
    const man = P2.drawnPiece((g, ink) => {
      g.fillStyle = ink('#e9e3d4'); P2.fillLimb(g, 1.0, 3.45, 1.2, 3.0, 1.12, 2.55, 0.22, 0.16);                          // a leg astride, down behind the ear
      g.fillStyle = ink('#f1ece0'); D.poly(g, [[0.74, 3.35], [1.26, 3.35], [1.24, 4.05], [1.12, 4.18], [0.86, 4.18], [0.76, 4.05]]);   // white shirt
      g.fillStyle = ink(C.skin); P2.fillLimb(g, 1.12, 4.0, 1.38, 3.78, 1.62, 3.8, 0.09, 0.08);                          // arm to the stick
      D.rect(g, 0.92, 4.15, 0.16, 0.14); D.ell(g, 1.02, 4.47, 0.26, 0.29);
      g.fillStyle = ink(C.hair); D.ell(g, 0.88, 4.6, 0.21, 0.12); D.ell(g, 0.8, 4.46, 0.1, 0.14);
      g.fillStyle = ink('#fbf6ea'); D.poly(g, [[0.74, 4.22], [1.26, 4.22], [1.22, 4.08], [1.1, 3.5], [0.92, 3.52], [0.8, 4.08]]);   // gamosa
      g.fillStyle = ink(C.red); D.rect(g, 0.91, 3.52, 0.2, 0.1); D.rect(g, 0.74, 4.16, 0.52, 0.07);
      g.fillStyle = ink(C.red, 'print'); D.poly(g, [[1.01, 3.76], [1.09, 3.86], [1.17, 3.76], [1.09, 3.66]]);
      g.fillStyle = ink('#1e1a14', 'print'); circle(g, 1.16, 4.49, 0.035);
      g.fillStyle = ink('#6a4a2a'); P2.fillLimb(g, 1.6, 3.65, 1.78, 3.98, 1.9, 4.25, 0.06, 0.05);                         // the stick (ankus)
    }, { w: 4.2, h: 4.9, name: 'mahout' });
    const mm = W.card(man[0], man[1], seed * 40 + 6, { folds: [] }); mm.position.z = 0.14; flip.add(mm);
  }
  // the ear: small and rounded (Asian), a pale folded top rim, freckles along the edge
  const ear = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(P2.shade(C.ele, 0.03)); D.ell(g, 1.3, 2.72, 0.4, 0.55); D.ell(g, 1.36, 2.3, 0.26, 0.3);
    g.fillStyle = ink(P2.shade(C.ele, 0.16)); band(g, 1.3, 2.72, 0.28, 0.4, Math.PI * 0.15, Math.PI * 0.95, 20);
    g.fillStyle = ink(P2.shade(C.ele, -0.12), 'print'); D.ell(g, 1.22, 2.62, 0.05, 0.36);
    g.fillStyle = ink('#d8a49c', 'print'); for (let k = 0; k < 6; k++) circle(g, 1.62 - k * 0.02, 2.2 + k * 0.15, 0.04);
  }, { w: 3.6, h: 3.5, name: 'elephant ear' });
  const em = W.card(ear[0], ear[1], seed * 40 + 7, { folds: [] }); em.position.z = 0.2; flip.add(em);
  if (f < 0) flip.scale.x = -1;
  root.scale.setScalar(scale);
  return W.node(wrap(THREE, root), x, z, { height: 4.8 * scale, yaw, solid: 2.4 * scale });
}

// ---- 7. COUNTRY BOAT: a long dark hull with turned-up ends, a bamboo-mat hood, a boatman in a jaapi with a pole --------
/** countryBoat(W, x, z, { yaw, seed }): ~7.4 long. Two hull side cards, a floor card, three hood slices (a barrel of
 *  woven mat), a boatman with a pole. Lies on a printed water patch. */
export function countryBoat(W, x, z, { yaw = 0, seed = 7 } = {}) {
  const THREE = W.H.THREE, root = new THREE.Group(), L = 3.7, HB = 0.75;
  const hullPts = [];
  { const n = 30; for (let i = 0; i <= n; i++) { const u = -1 + 2 * i / n, s = Math.abs(u); hullPts.push([u * L, HB * 0.95 + 0.6 * Math.pow(s, 4) + (s > 0.97 ? 0.15 : 0)]); }
    for (let i = n; i >= 0; i--) { const u = -1 + 2 * i / n, s = Math.abs(u); hullPts.push([u * (L - 0.15), Math.max(0, 0.75 * Math.pow(s, 3.2) - 0.02)]); } }
  hullPts.reverse();
  const hullPaint = (dk) => (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.wood, 0.12 - dk), P2.shade(C.woodDark, -dk), 0); P.felt(0.4);
    for (let k = 0; k < 3; k++) P.layer((g) => { g.fillStyle = P2.shade(C.wood, (k % 2 ? 0.05 : -0.05) - dk); g.beginPath(); for (let i = 0; i <= 40; i++) { const u = -1 + 2 * i / 40; const y = 0.18 + k * 0.24 + 0.55 * Math.pow(Math.abs(u), 4); (i ? g.lineTo : g.moveTo).call(g, u * L, y); } for (let i = 40; i >= 0; i--) { const u = -1 + 2 * i / 40; g.lineTo(u * L, 0.06 + k * 0.24 + 0.55 * Math.pow(Math.abs(u), 4)); } g.closePath(); g.fill(); }, C.wood, { lip: 0.6, depth: 0.5 });
    P.layer((g) => { g.fillStyle = '#c9a86a'; g.beginPath(); for (let i = 0; i <= 40; i++) { const u = -1 + 2 * i / 40; (i ? g.lineTo : g.moveTo).call(g, u * L, HB * 0.95 + 0.6 * Math.pow(Math.abs(u), 4) + 0.02); } for (let i = 40; i >= 0; i--) { const u = -1 + 2 * i / 40; g.lineTo(u * L, HB * 0.95 + 0.6 * Math.pow(Math.abs(u), 4) - 0.1); } g.closePath(); g.fill(); }, '#c9a86a', { lip: 0.6, depth: 0.5 });
    P.draw((g) => { g.fillStyle = P2.rgba('#e8dcc0', 0.75); for (let u = -L + 0.6; u < L - 0.5; u += 0.55) circle(g, u, 0.5 + 0.55 * Math.pow(Math.abs(u / L), 4), 0.035); });
    P.layer((g) => { g.fillStyle = C.red; g.beginPath(); for (const s of [-1, 1]) { D.poly(g, [[s * (L - 0.05), HB + 0.75], [s * (L - 0.45), HB + 0.25], [s * (L - 0.2), HB + 0.25]]); } }, C.red, { lip: 0.5 });
    P.innerShade('#140c06', { alpha: 0.3, blurPx: 8 });
  };
  const BW = 0.66, ang = Math.asin(BW / L);
  for (const [zs, dk] of [[1, 0], [-1, 0.08]]) for (const sd of [1, -1]) {
    const pts = cut((g) => { g.save(); g.beginPath(); g.rect(sd > 0 ? 0 : -L - 1, -1, L + 1, 4); g.clip(); g.beginPath(); hullPts.forEach(([u, v], i) => (i ? g.lineTo(u, v) : g.moveTo(u, v))); g.closePath(); g.fill(); g.restore(); }, 2 * L + 0.6, 1.8, 'hull half');
    const m = W.card(pts, hullPaint(dk), seed * 40 + 1 + (zs > 0 ? 0 : 2) + (sd > 0 ? 0 : 1), { folds: [] });
    m.position.z = zs * BW; m.rotation.y = zs * sd * ang; root.add(m);
  }
  // the floor between them, seen from above: planks across, a lens shape
  const floorPts = []; for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2; floorPts.push([Math.cos(a) * (L - 0.5), Math.sin(a) * 0.62 * Math.pow(Math.abs(Math.sin(a)), 0.25)]); }
  const floor = W.card(floorPts, (P) => { P.gradient(P2.shade(C.wood, 0.2), P2.shade(C.wood, 0.05), 0); P.layer((g) => { g.fillStyle = P2.shade(C.wood, 0.3); for (let u = -L + 0.6; u < L - 0.6; u += 0.42) D.rect(g, u, -0.7, 0.3, 1.4); }, C.wood, { lip: 0.6 }); }, seed * 40 + 3, { folds: [] });
  floor.rotation.x = -Math.PI / 2; floor.position.y = 0.3; root.add(floor);
  // the hood (chhoi): three parallel slices of a woven mat barrel, the middle one tallest
  const matPaint = (k) => (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.mat, 0.1 - k * 0.06), P2.shade(C.mat, -0.08 - k * 0.06), 0); P.felt(0.35);
    P.draw((g) => { g.strokeStyle = P2.rgba(C.matDark, 0.55); g.lineWidth = 0.05; for (let u = box.x0 - box.h; u < box.x1; u += 0.22) { g.beginPath(); g.moveTo(u, box.y0); g.lineTo(u + box.h, box.y1); g.stroke(); g.beginPath(); g.moveTo(u + box.h, box.y0); g.lineTo(u, box.y1); g.stroke(); } });
    P.layer((g) => { g.fillStyle = C.matDark; for (let u = box.x0 + 0.15; u < box.x1; u += 0.62) D.rect(g, u, box.y0, 0.13, box.h); }, C.matDark, { lip: 0.6 });
    P.innerShade('#3a2410', { alpha: 0.3, blurPx: 8 });
  };
  { const HL = 3.0, rr = 0.7, y0 = 0.72, n = 6;
    for (let k = 0; k < n; k++) {
      const t0 = Math.PI * k / n, tc = Math.PI * (k + 0.5) / n, chord = 2 * rr * Math.sin(Math.PI / n / 2) + 0.02;
      const m = W.card(P2.shape.rect(HL, chord), matPaint(Math.abs(Math.cos(tc)) * 0.7), seed * 40 + 5 + k, { folds: [] });
      m.position.set(0.2, y0 + rr * Math.sin(t0), rr * Math.cos(t0)); m.rotation.x = -tc; root.add(m);
    }
    // the hood's dark open ends
    for (const sx of [-1, 1]) { const m = W.card(cut((g) => D.poly(g, Array.from({ length: 17 }, (_, k) => [Math.cos(Math.PI * k / 16) * rr, Math.sin(Math.PI * k / 16) * rr])), 2 * rr + 0.2, rr + 0.1, 'hood end'), (P) => { P.fill('#2a1a10'); }, seed * 40 + 12 + sx, { folds: [] }); m.position.set(0.2 + sx * (HL / 2 - 0.05), y0, 0); m.rotation.y = sx * Math.PI / 2; root.add(m); }
  }
  // the boatman at the stern in a jaapi, leaning on his long bamboo pole
  const man = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#c2a25a'); P2.fillLimb(g, -1.25, 0.0, -0.5, 1.9, 0.25, 3.9, 0.1, 0.07);                                     // the pole, into the water
    g.fillStyle = ink('#e6e0d0'); D.poly(g, [[-0.3, 0], [0.3, 0], [0.25, 0.95], [-0.25, 0.95]]);                                   // dhoti
    g.fillStyle = ink(C.skin); D.rect(g, -0.26, 0.9, 0.52, 0.85, 0.12); P2.fillLimb(g, -0.15, 1.6, -0.45, 1.45, -0.6, 1.62, 0.09, 0.08); P2.fillLimb(g, -0.1, 1.62, -0.3, 1.95, -0.42, 2.12, 0.09, 0.08);
    g.fillStyle = ink(C.cream); D.poly(g, [[-0.26, 1.72], [0.26, 1.72], [0.1, 1.0], [-0.05, 1.05]]);
    g.fillStyle = ink(C.red, 'print'); D.rect(g, -0.04, 1.02, 0.14, 0.1);
    g.fillStyle = ink(C.skin); circle(g, 0.02, 2.0, 0.22);
    g.fillStyle = ink(C.jaapi); D.poly(g, [[-0.85, 2.12], [0.85, 2.12], [0.0, 2.62]]); D.ell(g, 0, 2.12, 0.85, 0.1);                // the jaapi
    g.fillStyle = ink(C.red); D.rect(g, -0.72, 2.12, 1.44, 0.12);
    g.fillStyle = ink(C.green, 'print'); for (let k = -3; k <= 3; k++) D.poly(g, [[k * 0.2 - 0.06, 2.18], [k * 0.2, 2.24], [k * 0.2 + 0.06, 2.18]]);
    g.fillStyle = ink('#9a7a3a', 'print'); for (let k = 1; k < 4; k++) D.rect(g, -0.85 + k * 0.12, 2.22 + k * 0.1, 1.7 - k * 0.24, 0.035);
  }, { w: 2.8, h: 4.0, name: 'boatman' });
  const bm = W.card(man[0], man[1], seed * 40 + 9, { folds: [] }); bm.position.set(-2.55, 0.3, 0.05); root.add(bm);
  return W.node(root, x, z, { height: 3.2, yaw, solid: 2.5 });
}
/** boatWater(t, x, z, { rx, rz }): a printed water patch with ripples and a wake round a boat (inside printGround). */
export function boatWater(t, x, z, { rx = 9, rz = 6, seed = 5 } = {}) {
  const pts = Array.from({ length: 32 }, (_, i) => { const a = i / 32 * Math.PI * 2; return [x + Math.cos(a) * rx * (1 + 0.08 * Math.sin(a * 3 + 1)), z + Math.sin(a) * rz * (1 + 0.1 * Math.cos(a * 2))]; });
  t.water(pts, { colors: [C.water, null], rim: '#d6cfb2', flow: 0, density: 0.6, markColor: 'rgba(238,242,230,0.5)' });
  const { g, X, Z, ppu } = t;
  g.strokeStyle = 'rgba(240,244,232,0.7)'; g.lineWidth = 0.12 * ppu; g.lineCap = 'round';
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(X(x + s * 3.4), Z(z + 0.95)); g.quadraticCurveTo(X(x + s * 4.3), Z(z + 0.6), X(x + s * 4.4), Z(z + 0.1)); g.stroke(); }
}

// ---- 8. VILLAGE NAMGHAR: a simpler painted arch front on a hall with a rusty tin roof, among areca palms --------------
function areca(r, { h = 10 } = {}) {
  const lean = (r() - 0.5) * 0.7, fr = [];
  for (let k = 0; k < 8; k++) { const a = Math.PI * (0.02 + 0.96 * k / 7) + (r() - 0.5) * 0.12, L = 2.4 + r() * 0.5; fr.push([a, L]); }
  const frond = (g, a, L, cols, leafw = 0.17) => {
    const x0 = lean, y0 = h, droop = Math.abs(Math.cos(a)) * 0.9;
    const cx = x0 + Math.cos(a) * L * 0.55, cy = y0 + Math.sin(a) * L * 0.55 + 0.25, ex = x0 + Math.cos(a) * L, ey = y0 + Math.sin(a) * L * 0.75 - droop;
    g.fillStyle = cols[0]; P2.fillLimb(g, x0, y0, cx, cy, ex, ey, 0.09, 0.04, 16);
    for (let j = 2; j < 12; j++) { const t = j / 12, [px, py] = P2.limbPoint(x0, y0, cx, cy, ex, ey, t); for (const s of [-1, 1]) { g.fillStyle = cols[(j + (s > 0 ? 1 : 0)) % cols.length]; P2.fillLeaf(g, px, py, 0.55 * (1 - t * 0.4), -Math.PI / 2 + s * 0.55 + Math.atan2(ey - y0, ex - x0) * 0.3, leafw); } }
  };
  const pts = cut((g) => { P2.fillLimb(g, 0, 0, lean * 0.4, h * 0.5, lean, h, 0.3, 0.22); D.rect(g, lean - 0.22, h - 1.0, 0.44, 1.1, 0.1); for (const [a, L] of fr) frond(g, a, L, ['#000'], 0.2); }, 8.8, h + 3.4, 'areca');
  const paint = (P) => {
    P.fill('#4f7a3a');
    P.layer((g) => { g.fillStyle = '#a49a7e'; P2.fillLimb(g, 0, 0, lean * 0.4, h * 0.5, lean, h, 0.3, 0.22); }, '#a49a7e', { lip: 0.8 });
    P.draw((g) => { g.fillStyle = P2.rgba('#5e5440', 0.75); for (let k = 1; k < 22; k++) { const [x, y] = P2.limbPoint(0, 0, lean * 0.4, h * 0.5, lean, h, k / 22); D.rect(g, x - 0.16, y, 0.32, 0.05); } });
    P.layer((g) => { g.fillStyle = '#6f9a3a'; D.rect(g, lean - 0.22, h - 1.0, 0.44, 1.1, 0.1); }, '#6f9a3a', { lip: 0.7 });
    P.layer((g) => { for (const [a, L] of fr.filter((_, i) => i % 2)) frond(g, a, L, ['#3f6a2c', '#4f7a34']); }, '#3f6a2c', { lip: 0.5, depth: 0.6 });
    P.layer((g) => { for (const [a, L] of fr.filter((_, i) => !(i % 2))) frond(g, a, L, ['#6a9a3e', '#8ab452']); }, '#6a9a3e', { lip: 0.7, depth: 0.6 });
    P.layer((g) => { g.fillStyle = C.marigold; for (let k = 0; k < 9; k++) circle(g, lean + 0.25 + (k % 3) * 0.16, h - 1.1 - Math.floor(k / 3) * 0.18, 0.11); }, C.marigold, { lip: 0.6, depth: 0.5 });
    P.innerShade('#1a2e10', { alpha: 0.25, blurPx: 8 });
  };
  return [pts, paint];
}
/** villageNamghar(W, x, z, { yaw, seed }): a ~7-wide painted arch front (3 relief layers) on a long hall (rusty tin
 *  roof), and two areca palms beside it. Returns the handles. */
export function villageNamghar(W, x, z, { yaw = 0, seed = 8, palms = true } = {}) {
  const THREE = W.H.THREE, root = new THREE.Group(), out = [];
  const R = 1.75, Ri = 1.2, ph = 2.9, PW = 3.1;
  const add = (pts, paint, zz, o = {}) => { const m = W.card(pts, paint, seed * 100 + root.children.length, { folds: [], ...o }); m.position.z = zz; root.add(m); return m; };
  // the back wall: white with blue panels and a painted devotee each side; the dark doorway; a red band at the foot
  add(cut((g) => { D.rect(g, -PW, 0, 2 * PW, 3.4); D.rect(g, -1.5, 0, 3.0, 4.2); }, 2 * PW + 0.3, 4.4, 'village wall'), (P) => {
    P.gradient('#f4efe3', '#dbd2c0', 0.4); P.felt(0.35);
    P.layer((g) => { g.fillStyle = C.interior; D.rect(g, -Ri, 0, 2 * Ri, ph + 0.4); }, C.interior, { lip: 0, shade: 0 });
    P.layer((g) => { g.fillStyle = C.blueDeep; band(g, 0, ph, 0, Ri + 0.05); }, C.blueDeep, { lip: 0.3 });
    P.layer((g) => { garland(g, -1.1, ph + 0.35, 1.1, ph + 0.35, 0.3, 0.09); for (const u of [-0.9, 0, 0.9]) strand(g, u, ph + 0.5 - Math.abs(u) * 0.15, 0.4, 0.08); }, C.marigold, { lip: 0.7, depth: 0.7 });
    P.layer((g) => { g.fillStyle = C.blue; for (const s of [-1, 1]) { D.rect(g, s * 2.25 - 0.62, 0.65, 1.24, 2.1); D.ell(g, s * 2.25, 2.75, 0.62, 0.45); } }, C.blue, { lip: 0.7 });
    P.parts((g, ink) => { devotee(g, ink, { f: 1, instr: 'khol', s: 0.72, x: -2.25, y: 0.75 }); devotee(g, ink, { f: -1, instr: 'cymbal', s: 0.72, x: 2.25, y: 0.75 }); }, { depth: 0.5 });
    P.layer((g) => { g.fillStyle = C.red; D.rect(g, -PW, 0, 2 * PW, 0.45); for (const s of [-1, 1]) rosette(g, s * 2.25, 3.25, 0.2, C.red, C.marigoldY); }, C.red, { lip: 0.6 });
    P.layer((g) => { g.fillStyle = C.green; for (const s of [-1, 1]) { band(g, s * 2.25, 2.75, 0.62, 0.78); D.rect(g, s * 2.25 - 0.78, 0.6, 0.16, 2.15); D.rect(g, s * 2.25 + 0.62, 0.6, 0.16, 2.15); } }, C.green, { lip: 0.7 });
    P.innerShade('#4a3a28', { alpha: 0.2, blurPx: 9 });
  }, 0, { folds: ['bottom'] });
  // the arch: white, a red and a yellow band, a small crown
  add(archOutline(R, Ri, ph, { m: 4, c: 0.1 }), (P) => {
    P.gradient('#f8f4ea', '#ddd4c3', 0.35); P.felt(0.3);
    P.layer((g) => { g.fillStyle = C.red; band(g, 0, ph, Ri + 0.12, R - 0.12); for (const s of [-1, 1]) D.rect(g, s * (Ri + R) / 2 - 0.16, 0.2, 0.32, ph - 0.2); }, C.red, { lip: 0.7 });
    P.layer((g) => { g.fillStyle = C.marigoldY; for (let k = 0; k < 9; k++) { const a = Math.PI * (k + 0.5) / 9, rr = (Ri + R) / 2; circle(g, Math.cos(a) * rr, ph + Math.sin(a) * rr, 0.12); } for (const s of [-1, 1]) for (let y = 0.5; y < ph - 0.1; y += 0.5) circle(g, s * (Ri + R) / 2, y, 0.1); }, C.marigoldY, { lip: 0.6, depth: 0.6 });
    P.innerShade('#4a3a28', { alpha: 0.2, blurPx: 9 });
  }, 0.3, { folds: ['bottom'] });
  {
    const [pts, paint] = P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(C.pinkDeep); for (let k = 0; k < 5; k++) P2.fillLeaf(g, 0, 0.15, 0.6, Math.PI * (0.15 + 0.7 * k / 4), 0.35);
      g.fillStyle = ink(C.gold); circle(g, 0, 0.9, 0.34); D.poly(g, [[-0.08, 1.15], [0.08, 1.15], [0, 1.5]]);
      g.fillStyle = ink(C.vermilion, 'print'); circle(g, 0, 0.9, 0.13);
    }, { w: 1.6, h: 1.6, name: 'village crown' });
    const m = add(pts, paint, 0.45); m.position.y = ph + R - 0.15;
  }
  const hl = hall(W, { long: 10.5, wide: 5.8, wallH: 2.4, roofH: 2.1, roof: C.rust, rust: 0.55, seed: seed * 31 + 950 });
  hl.position.z = -0.9; root.add(hl);
  out.push(W.node(root, x, z, { height: 5.4, yaw, solid: 3.5 }));
  if (palms) {
    const r = P2.rng(seed * 13 + 1);
    for (const [dx, dz, hh] of [[-5.2, -2.5, 10.5], [5.6, -4.5, 9.4]]) { const [ox, oz] = rot(yaw, dx, dz); out.push(W.put(areca(r, { h: hh }), x + ox, z + oz, { cross: true, sway: 0.4 })); }
  }
  return out;
}
export { areca as arecaPiece };
