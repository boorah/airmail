// airmail / states/himachal.js: HIMACHAL PRADESH, up a Kullu / Kinnaur valley on a crisp, clear mountain morning.
// The plane flies up a narrow valley between WALLS OF MOUNTAINS: on both sides, close to the route, nested ridge cards
// stand 4 deep, deodar-green in front, then grey-green, then blue-grey, and behind them the tallest, with BIG glued snow
// caps shaded lilac-blue on the side away from the sun. They are in almost every frame. On the valley floor: the hill
// road (the leading line), a stony river beside it, terraced fields and apple orchards, Kath-Kuni villages (stacked
// timber-and-stone walls, slate roofs, carved balconies), a Hidimba-like pagoda temple in a deodar grove, a smaller
// cluster of Shimla's colourful stacked houses, and the landmark: a Bhimakali-like KATH-KUNI TEMPLE TOWER.
//
// PALETTE  ground #d3d9c4 (pale cool sage); lead deodar greens #355f4f / #4f7c69 stepping back through grey-green
//          #62807a and blue-grey #8494aa to the peaks' rock #9ca4bf and snow #f5f4ee with lilac shade #b4b2d6; accents
//          apple red #c8322a, Kath-Kuni timber #6b4128 / #9a6a44 against stone #c3bca8 and slate #8d949c; river #a3bccb;
//          Shimla tin roofs red #b8403a / green #4f7f5a; ink #26283a.
// LIGHT    a crisp, cool, clear morning: white-gold key #fff5e6, cool blue fill #c4cdea; lilac-blue shadows (#22224a).
// GROUND   pale sage valley floor; contour terraces (torn strips, green and harvest-gold); the hill road; a stony river.
// LAYOUT   valley walls: ridge stacks every ~15 units per side, staggered, ~14 off the route, turned toward the valley.
//          -133..-155 terraces, orchards, a Kath-Kuni village (left), the pagoda temple in deodars (right);
//          -168 the temple tower (left) with its courtyard houses; -184..-198 Shimla's stacked houses (right);
//          -200..-218 orchards, apple crates, goats, haystacks.
// TYPES    ridges: stacks of parallel sails (4 layers, each on its own hinge); deodars / apple trees: crosses; houses:
//          box folds; the tower: a square prism fold, a box-fold gallery storey on its lid, a pagoda top on the ridge;
//          the pagoda temple: a prism base with a cross of tiered roofs on its lid; people, goats, crates, terrace walls,
//          stones, haystacks: cards.
// LIFE     valley mist, eagles circling, chimney smoke, grazing goats, cloud shadows.
// SOUND    a lilting 3/4 Pahari tune in D, 80 bpm; a mountain breeze; a temple bell now and then.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { boxFold, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { D, crownOutline, mound, speckle, pickW, cellSeed } from '../kit.js';
import { mel } from '../audio.js';

const C = {
  ground: '#d3d9c4', wash: ['#c9d2b8', '#dadfcd', '#c3cdb6', '#d6dbcc'],
  deodar: '#2f5a4c', deodarLight: '#4f7c69', needle: '#9cbcaa', bark: '#5a3a26',
  ridge0: '#3b6553', ridge1: '#62807a', ridge2: '#8494aa', rock: '#9aa6ba', rockDeep: '#7b89a2',
  snow: '#f5f4ee', snowShade: '#b4b2d6', snowDeep: '#9896c4',
  leaf: '#6f8f45', leafDeep: '#4e6c34', leafLight: '#a3b86a', apple: '#c8322a', appleLight: '#f0a27a',
  stone: '#c3bca8', stoneDark: '#8f8a7c', timber: '#6b4128', timberLight: '#9a6a44', timberDeep: '#4a2c1a',
  slate: '#8d949c', slateDark: '#6a7178', brass: '#d9a63a',
  road: '#d9d2bf', roadEdge: '#9a9b84', river: '#a3bccb', riverDeep: '#7f9cb2', pebble: '#d9d6cc',
  terraceA: '#bccb98', terraceB: '#aabd88', terraceGold: '#d8c47a', terraceEdge: '#7f8f5e',
  shawl: '#efe6d0', shawlRed: '#b8303a', shawlGreen: '#3f7a4a', shawlGold: '#d9a63a', skin: '#e6c29a',
  cap: '#8a8f94', capBand: '#c8423a', coat: '#e9e2d2', goatW: '#efe8dc', goatB: '#3a302a', crate: '#b07a46', hay: '#cfae62',
  tinRed: '#b8403a', tinGreen: '#4f7f5a', tinBlue: '#4f6f9a', walls: ['#efe2c4', '#e6c66a', '#e2a9a0', '#a9c3cf', '#f1ead8'],
  ink: '#26283a',
};
const LAND_Z_OFF = 38;   // the tower stands this far into the state

// ---- the mountains: four kinds of ridge sail, back to front -----------------------------------------------------------
// a ridge profile: summits (centre c, height hs, half-width s) blended as a max, chunky jag, ends running to the page
function ridgeOutline(r, w, h, { summits = 2, bias = 0, jag = 0.035, serrate = 0, n = 64 } = {}) {
  const S = [];
  for (let i = 0; i < summits; i++) {
    const main = i === 0, c = (main ? bias : (r() - 0.5) * 1.1) * w * 0.5, hs = h * (main ? 1 : 0.62 + r() * 0.22), s = w * (main ? 0.42 : 0.26 + r() * 0.12);
    S.push({ c, hs, s });
  }
  const ph = r() * 6, ph2 = r() * 6;
  const prof = (x) => {
    let y = 0;
    for (const { c, hs, s } of S) y = Math.max(y, hs * Math.pow(Math.max(0, 1 - Math.abs(x - c) / s), 1.12));
    y = Math.max(y, h * 0.16 * (1 - Math.abs(x) / (w / 2)));
    y *= 1 + jag * (Math.sin(x * 2.1 + ph) + 0.6 * Math.sin(x * 4.7 + ph2));
    if (serrate) y += serrate * Math.abs(Math.sin(x * 2.4 + ph)) ** 3;     // deodar tips along a forest crest
    const e = Math.min(1, (w / 2 - Math.abs(x)) / (w * 0.07));
    return Math.max(0.12, y * e);
  };
  const pts = [[w / 2, 0]];
  for (let i = 1; i < n; i++) { const x = w / 2 - (i / n) * w; pts.push([x, prof(x)]); }
  pts.push([-w / 2, 0]);
  return { pts, S, prof };
}
// rows of small deodar triangles: the forest on a slope (2 greens), from y0 to y1 under the crest
function forestRows(P, prof, { y0 = 0, y1 = 4, c1, c2, size = 0.9, step = 0.75 }) {
  const { box } = P;
  P.layer((g) => {
    for (let row = 0, y = y0; y < y1; y += step * 0.8, row++) {
      for (let x = box.x0 + (row % 2) * step * 0.5; x < box.x1; x += step) {
        if (y + size > prof(x) - 0.25) continue;
        g.fillStyle = (row + Math.round(x / step)) % 3 ? c1 : c2;
        g.beginPath(); g.moveTo(x - size * 0.42, y); g.lineTo(x, y + size * 1.25); g.lineTo(x + size * 0.42, y); g.closePath(); g.fill();
      }
    }
  }, c1, { lip: 0.6, shadow: 0.8 });
}
// the back sail: blue-grey rock under a BIG glued snow cap, lilac shade on the side away from the key (the left is lit)
const peakMaker = (r) => {
  const w = 24 + r() * 5, h = 17 + r() * 3.5;
  const { pts, S, prof } = ridgeOutline(r, w, h, { summits: 3, bias: (r() - 0.5) * 0.3, jag: 0.03 });
  const ph = r() * 6;
  const snowY = (x) => h * (0.47 + 0.03 * Math.sin(x * 0.8 + ph)) - h * 0.16 * Math.max(0, Math.sin(x * 0.95 + ph * 2)) ** 6;
  const snowPath = (g, box) => { g.beginPath(); g.moveTo(box.x0 - 1, box.y1 + 2); for (let x = box.x0 - 1; x <= box.x1 + 1; x += 0.25) g.lineTo(x, snowY(x)); g.lineTo(box.x1 + 1, box.y1 + 2); g.closePath(); };
  return [P2.roughen(pts, r, { amp: 0.04 }), (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.rock, 0.06), P2.shade(C.rockDeep, -0.04), 0.5); P.felt(0.5);
    // couloirs and strata in the rock: darker diagonal bands
    P.layer((g) => { g.fillStyle = P2.shade(C.rockDeep, -0.06); for (let k = 0; k < 7; k++) { const x = box.x0 + box.w * (0.08 + k * 0.13), y = h * (0.15 + 0.1 * (k % 3)); D.poly(g, [[x, y], [x + 0.7, y], [x + 1.9, snowY(x + 1.6) + 0.4], [x + 1.4, snowY(x + 1.2) + 0.4]]); } }, C.rockDeep, { lip: 0.5 });
    // the cap: pale snow, glued over the rock
    P.layer((g) => { g.fillStyle = C.snow; snowPath(g, box); g.fill(); }, C.snow, { lip: 0.9, shadow: 1.4 });
    // its shaded faces: right of each summit, lilac-blue, a deeper wedge in the gully
    P.layer((g) => {
      g.save(); snowPath(g, box); g.clip();
      for (const { c, hs, s } of S) {
        g.fillStyle = C.snowShade;
        D.poly(g, [[c, hs + 1], [c + s * 0.1, hs * 0.86], [c + s * 0.22, hs * 0.66], [c + s * 0.3, 0], [c + s * 1.2, 0], [c + s * 1.2, hs + 1]]);
        g.fillStyle = C.snowDeep;
        D.poly(g, [[c + s * 0.12, hs * 0.84], [c + s * 0.24, hs * 0.62], [c + s * 0.3, hs * 0.3], [c + s * 0.36, hs * 0.62]]);
      }
      g.restore();
    }, C.snowShade, { lip: 0.4, shadow: 0.7 });
    // rock ribs breaking through the snow on the lit side, and a cream crest band on the lit summits
    P.layer((g) => { g.fillStyle = P2.shade(C.rock, -0.05); for (const { c, hs, s } of S) for (let k = 0; k < 2; k++) { const x = c - s * (0.25 + k * 0.22), y = prof(x) - 0.9 - k * 0.6; D.poly(g, [[x, y], [x + 0.35, y], [x + 0.15, Math.max(snowY(x) + 0.2, y - hs * 0.22)]]); } }, C.rock, { lip: 0.6 });
    P.innerShade(P2.shade(C.rockDeep, -0.5), { alpha: 0.18, blurPx: 12 });
  }];
};
// the second sail: blue-grey rock ridge, a thin dusting of snow on its crest, a forest band at its foot
const blueMaker = (r) => {
  const w = 21 + r() * 4, h = 11.5 + r() * 2.2;
  const { pts, prof } = ridgeOutline(r, w, h, { summits: 2, bias: (r() - 0.5) * 0.5, jag: 0.04 });
  return [P2.roughen(pts, r, { amp: 0.04 }), (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.ridge2, 0.08), P2.shade(C.ridge2, -0.08), 0.5); P.felt(0.5);
    P.layer((g) => { g.fillStyle = P2.shade(C.ridge2, -0.1); for (let k = 0; k < 6; k++) { const x = box.x0 + box.w * (0.1 + k * 0.16); D.poly(g, [[x, 1], [x + 0.8, 1], [x + 2.1, prof(x + 2) - 1], [x + 1.6, prof(x + 1.6) - 1]]); } }, C.ridge2, { lip: 0.5 });
    P.layer((g) => { g.fillStyle = C.snow; g.beginPath(); g.moveTo(box.x0, box.y1 + 1); for (let x = box.x0; x <= box.x1; x += 0.25) g.lineTo(x, Math.max(prof(x) - 1.3 - 0.5 * Math.abs(Math.sin(x * 1.7)), h * 0.66)); g.lineTo(box.x1, box.y1 + 1); g.closePath(); g.fill(); }, C.snow, { lip: 0.8, shadow: 1 });
    forestRows(P, prof, { y0: 0.1, y1: h * 0.35, c1: P2.shade(C.ridge1, -0.12), c2: P2.shade(C.ridge1, -0.24), size: 1.0, step: 0.8 });
    P.innerShade(P2.shade(C.ridge2, -0.5), { alpha: 0.2, blurPx: 11 });
  }];
};
// the third sail: grey-green, forested to two thirds, a pale grass crest
const greyMaker = (r) => {
  const w = 18 + r() * 3, h = 8.4 + r() * 1.6;
  const { pts, prof } = ridgeOutline(r, w, h, { summits: 2, bias: (r() - 0.5) * 0.6, jag: 0.05 });
  return [P2.roughen(pts, r, { amp: 0.04 }), (P) => {
    P.gradient(P2.shade(C.ridge1, 0.1), P2.shade(C.ridge1, -0.08), 0.5); P.felt(0.6);
    P.layer((g) => { g.fillStyle = P2.mix(C.ridge1, '#b9c49a', 0.45); g.beginPath(); g.moveTo(P.box.x0, P.box.y1 + 1); for (let x = P.box.x0; x <= P.box.x1; x += 0.25) g.lineTo(x, prof(x) - 0.9 - 0.3 * Math.sin(x * 2.3)); g.lineTo(P.box.x1, P.box.y1 + 1); g.closePath(); g.fill(); }, C.ridge1, { lip: 0.7 });
    forestRows(P, prof, { y0: 0.1, y1: h * 0.75, c1: P2.shade(C.deodar, 0.12), c2: P2.shade(C.deodar, 0.02), size: 1.05, step: 0.82 });
    P.innerShade(P2.shade(C.ridge1, -0.5), { alpha: 0.22, blurPx: 10 });
  }];
};
// the front sail: dense deodar green, a serrated crest of tree tips, tiers of deodars in two greens, a terrace band
const frontMaker = (r) => {
  const w = 15 + r() * 3, h = 5.8 + r() * 1.2;
  const { pts, prof } = ridgeOutline(r, w, h, { summits: 2, bias: (r() - 0.5) * 0.6, jag: 0.04, serrate: 0.45 });
  return [P2.roughen(pts, r, { amp: 0.03 }), (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.ridge0, 0.1), P2.shade(C.ridge0, -0.1), 0.5); P.felt(0.7);
    forestRows(P, prof, { y0: 0.6, y1: h, c1: C.deodarLight, c2: P2.shade(C.deodar, -0.05), size: 1.15, step: 0.95 });
    P.layer((g) => { g.fillStyle = C.terraceA; g.beginPath(); g.moveTo(box.x0, 0); for (let x = box.x0; x <= box.x1; x += 0.3) g.lineTo(x, Math.min(prof(x), 0.75 + 0.2 * Math.sin(x * 0.9))); g.lineTo(box.x1, 0); g.closePath(); g.fill(); }, C.terraceA, { lip: 0.7 });
    P.innerShade(P2.shade(C.ridge0, -0.5), { alpha: 0.25, blurPx: 9 });
  }];
};

// ---- prints: plants, people, props -------------------------------------------------------------------------------------
function deodar(r) {
  const h = 8.5 + r() * 2.4, w = h * (0.46 + r() * 0.06), n = 6, base = h * 0.1, tw = 0.5;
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
      P.layer((g) => { g.fillStyle = C.needle; for (let k = 0; k < 5; k++) { const x = (k / 4 - 0.5) * T.w * 0.66, y = T.y0 + 0.2 + Math.abs(x) * 0.1; D.poly(g, [[x - 0.14, y], [x + 0.14, y], [x, y + 0.36]]); } }, C.needle, { lip: 0.4, shadow: 0.5 });
    });
    P.innerShade(P2.shade(C.deodar, -0.6), { alpha: 0.35, blurPx: 9 });
  };
  return [pts, paint];
}
function appleTree(r) {
  const h = 4.6 + r() * 1.0, w = h * (0.92 + r() * 0.1);
  const pts = P2.roughen(crownOutline(r, { w, h, trunk: 0.3, tw: w * 0.12, lobes: 8, depth: 0.1 }), r);
  const paint = (P) => {
    const { box, r: pr } = P, top = box.y1, trunkTop = box.h * 0.3, T = box.w * 0.11, sy = trunkTop + box.h * 0.08;
    P.gradient(P2.shade(C.leaf, 0.12), P2.shade(C.leaf, -0.12), 0.6); P.felt(0.9);
    P.layer((g) => { P2.fillLimb(g, 0, -0.2, 0, sy * 0.6, 0, sy, T, T * 0.55); for (let i = 0; i < 5; i++) { const a = (i / 4 - 0.5) * 2.2, ex = Math.sin(a) * box.w * 0.38, ey = sy + Math.cos(a) * (top - sy) * 0.62; P2.fillLimb(g, 0, sy, ex * 0.3, sy + (ey - sy) * 0.7, ex, ey, T * 0.34, T * 0.1); } }, C.timber, { lip: 0.8 });
    const ry = (top - trunkTop) / 2, cyc = trunkTop + ry, Lb = box.w * 0.15, lv = [];
    for (let guard = 0; lv.length < 18 && guard < 500; guard++) { const a = pr() * 6.28, rr = Math.sqrt(pr()) * 0.85, x = Math.cos(a) * box.w * 0.44 * rr, y = cyc + Math.sin(a) * ry * rr; if (lv.some((q) => Math.hypot(q.x - x, q.y - y) < Lb * 0.85)) continue; lv.push({ x, y, a: Math.atan2(y - sy, x) + (pr() - 0.5) * 1.2 }); }
    P.layer((g) => lv.forEach((q, i) => { g.fillStyle = i % 3 ? C.leafDeep : C.leafLight; P2.fillLeaf(g, q.x, q.y, Lb, q.a); }), C.leafDeep, { lip: 0.7, depth: 0.85 });
    const ap = []; for (let guard = 0; ap.length < 14 && guard < 400; guard++) { const a = pr() * 6.28, rr = Math.sqrt(pr()) * 0.85, x = Math.cos(a) * box.w * 0.42 * rr, y = cyc + Math.sin(a) * ry * rr * 0.95; if (ap.some(([qx, qy]) => Math.hypot(qx - x, qy - y) < box.w * 0.11)) continue; ap.push([x, y]); }
    const ar = box.w * 0.055;
    P.layer((g) => { g.fillStyle = C.apple; for (const [x, y] of ap) { g.beginPath(); g.arc(x, y, ar, 0, 7); g.fill(); } }, C.apple, { lip: 0.8, depth: 0.9 });
    P.draw((g) => { for (const [x, y] of ap) { g.fillStyle = P2.rgba(C.appleLight, 0.85); g.beginPath(); g.arc(x - ar * 0.35, y + ar * 0.35, ar * 0.3, 0, 7); g.fill(); } });
    P.innerShade(P2.shade(C.leafDeep, -0.5), { alpha: 0.3, blurPx: 10 });
  };
  return [pts, paint];
}
// a Pahari woman in a pattu shawl and a Kullu cap, a conical kilta basket on her back
const woman = (r) => { const dress = r() < 0.5 ? '#7a2f45' : '#3f5a7a'; return P2.drawnPiece((g, ink) => { g.save(); g.scale(1.4, 1.4);
  g.fillStyle = ink('#a8783e'); D.poly(g, [[0.18, 1.0], [0.72, 1.0], [0.62, 2.05], [0.3, 2.05]]);
  g.fillStyle = ink(P2.shade('#a8783e', -0.25), 'print'); for (let k = 0; k < 4; k++) D.rect(g, 0.2, 1.15 + k * 0.22, 0.5, 0.06);
  g.fillStyle = ink(dress); D.poly(g, [[-0.42, 0], [0.42, 0], [0.3, 1.3], [-0.3, 1.3]]);
  g.fillStyle = ink(C.shawl); D.poly(g, [[-0.42, 1.0], [0.42, 1.0], [0.36, 1.75], [-0.36, 1.75]]);
  g.fillStyle = ink(C.shawlRed, 'print'); D.rect(g, -0.42, 1.0, 0.84, 0.1); g.fillStyle = ink(C.shawlGreen, 'print'); D.rect(g, -0.42, 1.12, 0.84, 0.07);
  g.fillStyle = ink(C.shawlGold, 'print'); for (let k = 0; k < 5; k++) D.poly(g, [[-0.35 + k * 0.16, 1.2], [-0.29 + k * 0.16, 1.3], [-0.23 + k * 0.16, 1.2]]);
  g.fillStyle = ink(C.skin); D.ell(g, 0, 1.95, 0.22, 0.25);
  g.fillStyle = ink(C.cap); D.rect(g, -0.25, 2.1, 0.5, 0.26, 0.08); g.fillStyle = ink(C.capBand, 'print'); D.rect(g, -0.25, 2.12, 0.5, 0.09);
  g.restore(); }, { w: 1.6 * 1.4, h: 2.45 * 1.4, name: 'pahari woman' }); };
const shepherd = () => P2.drawnPiece((g, ink) => { g.save(); g.scale(1.4, 1.4);
  g.fillStyle = ink(C.timber); D.poly(g, [[0.55, 0], [0.67, 0], [0.77, 2.6], [0.65, 2.62]]);
  g.fillStyle = ink('#3a3026'); D.rect(g, -0.28, 0, 0.2, 0.7, 0.06); D.rect(g, 0.08, 0, 0.2, 0.7, 0.06);
  g.fillStyle = ink(C.coat); D.poly(g, [[-0.45, 0.6], [0.45, 0.6], [0.36, 1.7], [-0.36, 1.7]]);
  g.fillStyle = ink('#2a2420', 'print'); D.rect(g, -0.44, 1.0, 0.88, 0.1);
  g.fillStyle = ink(C.coat); D.poly(g, [[0.3, 1.55], [0.68, 1.3], [0.74, 1.44], [0.36, 1.68]]);
  g.fillStyle = ink(C.skin); D.ell(g, 0, 1.92, 0.22, 0.25);
  g.fillStyle = ink(C.cap); D.rect(g, -0.25, 2.07, 0.5, 0.26, 0.08); g.fillStyle = ink('#3f7a4a', 'print'); D.rect(g, -0.25, 2.09, 0.5, 0.09);
  g.restore(); }, { w: 1.7 * 1.4, h: 2.7 * 1.4, name: 'shepherd' });
const goat = (r) => { const dark = r() < 0.45, c = dark ? C.goatB : C.goatW; return P2.drawnPiece((g, ink) => { g.save(); g.scale(1.4, 1.4);
  g.fillStyle = ink(P2.shade(c, -0.15)); for (const x of [-0.45, -0.22, 0.25, 0.45]) D.rect(g, x - 0.08, 0, 0.16, 0.55, 0.06);
  g.fillStyle = ink(c); D.ell(g, 0, 0.78, 0.68, 0.32);
  g.fillStyle = ink(P2.shade(c, dark ? 0.18 : -0.12), 'print'); for (let k = 0; k < 6; k++) D.poly(g, [[-0.55 + k * 0.2, 0.62], [-0.48 + k * 0.2, 0.46], [-0.42 + k * 0.2, 0.62]]);
  g.fillStyle = ink(c); D.poly(g, [[0.5, 0.82], [0.72, 1.2], [0.98, 1.1], [0.75, 0.72]]);
  g.fillStyle = ink(P2.shade(c, -0.25)); D.poly(g, [[0.7, 1.08], [0.58, 1.5], [0.68, 1.52], [0.82, 1.12]]);
  g.fillStyle = ink(c); D.poly(g, [[-0.62, 0.9], [-0.86, 1.06], [-0.78, 0.84]]);
  g.restore(); }, { w: 2.1 * 1.4, h: 1.6 * 1.4, name: 'goat' }); };
const crates = () => P2.drawnPiece((g, ink) => { g.save(); g.scale(1.4, 1.4);
  const box = (x, y, w, h) => { g.fillStyle = ink(C.crate); D.rect(g, x, y, w, h, 0.04); g.fillStyle = ink(P2.shade(C.crate, -0.25), 'print'); for (let k = 1; k < 3; k++) D.rect(g, x, y + h * k / 3, w, 0.06); D.rect(g, x + 0.05, y, 0.08, h); D.rect(g, x + w - 0.13, y, 0.08, h); };
  box(-1.0, 0, 0.95, 0.7); box(0.05, 0, 0.95, 0.7); box(-0.5, 0.7, 0.95, 0.7);
  g.fillStyle = ink(C.apple); for (let k = 0; k < 5; k++) D.ell(g, -0.38 + k * 0.18, 1.48, 0.12, 0.12);
  g.restore(); }, { w: 2.2 * 1.4, h: 1.7 * 1.4, name: 'apple crates' });
// a haystack wound round a pole (a Himachali kharyal): a cone of gold straw rings, a cap, the pole above
const haystack = (r) => { const h = 2.6 + r() * 0.6; return P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.timber); D.rect(g, -0.07, 0, 0.14, h + 0.5);
  g.fillStyle = ink(C.hay); D.poly(g, [[-0.95, 0], [0.95, 0], [0.75, h * 0.45], [0.2, h], [-0.2, h], [-0.75, h * 0.45]]);
  g.fillStyle = ink(P2.shade(C.hay, -0.18), 'print'); for (let k = 0; k < 4; k++) { const y = 0.3 + k * h * 0.2, hw = 0.92 - k * 0.17; D.rect(g, -hw, y, hw * 2, 0.12, 0.05); }
  g.fillStyle = ink(P2.shade(C.hay, 0.18), 'print'); D.poly(g, [[-0.6, 0.05], [-0.2, 0.05], [-0.35, h * 0.7]]);
}, { w: 2.1, h: h + 0.6, name: 'haystack' }); };
const terraceWall = (r) => { const w = 3.0 + r() * 1.0; return [P2.roughen(P2.shape.roundedRect(w, 0.95, 0.18), r, { amp: 0.02 }), (P) => {
  const { box, r: pr } = P;
  P.gradient(P2.shade(C.stone, 0.12), P2.shade(C.stone, -0.12), 0.4);
  P.layer((g) => { for (let row = 0; row < 3; row++) for (let x = box.x0 + (row % 2) * 0.25; x < box.x1; x += 0.5) { g.fillStyle = [C.stone, P2.shade(C.stone, -0.12), P2.mix(C.stone, '#c9b88f', 0.3)][Math.floor(pr() * 3)]; D.rect(g, x + 0.03, 0.04 + row * 0.27, 0.44, 0.22, 0.07); } }, C.stone, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = C.leaf; for (let k = 0; k < 9; k++) P2.fillLeaf(g, box.x0 + box.w * (0.05 + k * 0.11), box.y1 - 0.1, 0.5, Math.PI / 2 + (pr() - 0.5) * 0.8, 0.3); }, C.leaf, { lip: 0.6 });
  P.innerShade('#2a2a3a', { alpha: 0.3, blurPx: 6 });
}]; };
// river boulders: rounded grey stones, a pale lit cap, a darker facet, a little lichen
const boulder = (r) => { const w = 1.4 + r() * 1.3; return [P2.roughen(mound(r, w, w * 0.58, 4, 0.1), r), (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.pebble, 0.04), P2.shade(C.stoneDark, 0.05), 0.5); P.felt(0.4);
  P.layer((g) => { g.fillStyle = P2.shade(C.stoneDark, -0.05); D.poly(g, [[box.x0 + box.w * 0.55, box.y1 + 0.1], [box.x1 + 0.1, 0], [box.x0 + box.w * 0.42, 0]]); }, C.stoneDark, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = '#c9c46a'; for (let k = 0; k < 2; k++) D.ell(g, box.x0 + box.w * (0.22 + k * 0.2), box.h * (0.55 + k * 0.15), 0.14, 0.09); }, '#c9c46a', { lip: 0.5 });
  speckle(P, C.stoneDark); P.innerShade('#22243a', { alpha: 0.3, blurPx: 6 });
}]; };
const shrub = (r) => { const w = 2.0 + r() * 1.0; return [P2.roughen(mound(r, w, w * 0.55, 6, 0.22), r), (P) => {
  const { box, r: pr } = P;
  P.gradient(P2.shade('#5f8a5a', 0.14), P2.shade('#4a6e4a', -0.08), 0.5); P.felt(0.7);
  P.layer((g) => { g.fillStyle = '#86a86a'; for (let k = 0; k < 7; k++) P2.fillLeaf(g, box.x0 + box.w * (0.1 + pr() * 0.8), box.h * (0.25 + pr() * 0.5), box.w * 0.2, pr() * 6.28, 0.36); }, '#86a86a', { lip: 0.6 });
  P.layer((g) => { g.fillStyle = pr() < 0.5 ? '#e6c84a' : '#d8a0c8'; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(box.x0 + box.w * (0.15 + k * 0.17), box.h * (0.55 + (k % 2) * 0.2), 0.11, 0, 7); g.fill(); } }, '#e6c84a', { lip: 0.6 });
  P.innerShade('#1c2a24', { alpha: 0.3, blurPx: 6 });
}]; };

// ---- buildings ---------------------------------------------------------------------------------------------------------
// Kath-Kuni walls: dry-stone courses banded with deodar beams (the alternation IS the look), small lit windows
const kathKuni = ({ gable = false, balcony = true, door = true } = {}) => (P) => {
  const { box, r } = P, W = box.w, Hh = box.h;
  P.gradient(P2.shade(C.stone, 0.06), P2.shade(C.stone, -0.1), 0.5); P.felt(0.6);
  const top = gable ? Math.min(Hh, 4.0) : Hh;
  for (let y = 0.0, k = 0; y < top - 0.1; y += 0.62, k++) {
    P.layer((g) => { for (let x = box.x0 + (k % 2) * 0.22; x < box.x1; x += 0.44) { g.fillStyle = [C.stone, P2.shade(C.stone, -0.1), P2.shade(C.stone, 0.08)][Math.floor(r() * 3)]; D.rect(g, x + 0.02, y + 0.03, 0.4, 0.36, 0.06); } }, C.stone, { lip: 0.5, shadow: 0.6 });
    P.layer((g) => { g.fillStyle = k % 2 ? C.timber : C.timberLight; D.rect(g, box.x0 - 0.1, y + 0.38, W + 0.2, 0.24); }, C.timber, { lip: 0.7, shadow: 1 });
  }
  if (gable) {
    P.layer((g) => { g.fillStyle = C.timber; D.poly(g, [[box.x0, top], [box.x1, top], [(box.x0 + box.x1) / 2, Hh]]); }, C.timber, { lip: 0.7 });
    P.layer((g) => { g.fillStyle = C.timberLight; for (let k = 1; k < 4; k++) { const y = top + (Hh - top) * k / 4; D.rect(g, box.x0 + (box.w / 2) * k / 4, y - 0.06, box.w - box.w * k / 4, 0.12); } }, C.timberLight, { lip: 0.5 });
  } else {
    if (balcony) {
      P.layer((g) => { g.fillStyle = C.timber; D.rect(g, box.x0 - 0.15, Hh * 0.6, W + 0.3, Hh * 0.32, 0.04); }, C.timber, { lip: 0.8, shadow: 1.2 });
      P.layer((g) => { g.fillStyle = C.timberLight; for (let x = box.x0 + 0.1; x < box.x1 - 0.2; x += 0.42) { D.rect(g, x, Hh * 0.62, 0.3, Hh * 0.14, 0.08); } D.rect(g, box.x0 - 0.15, Hh * 0.6, W + 0.3, 0.14); }, C.timberLight, { lip: 0.5 });
      const win = (cx, cy) => { P.layer((g) => { g.fillStyle = '#ffc45a'; D.rect(g, cx - 0.22, cy - 0.2, 0.44, 0.4, 0.04); }, '#ffc45a', { lip: 0, shadow: 0.6 }); P.glow((g) => { g.fillStyle = '#fff'; D.rect(g, cx - 0.22, cy - 0.2, 0.44, 0.4, 0.04); }); };
      win(box.x0 + W * 0.3, Hh * 0.83); win(box.x0 + W * 0.7, Hh * 0.83);
    }
    if (door) {
      P.layer((g) => { g.fillStyle = C.timberDeep; D.rect(g, box.x0 + W * 0.22, 0, 0.66, 1.35, 0.05); }, C.timberDeep, { lip: 0.7 });
      P.layer((g) => { g.fillStyle = C.brass; D.rect(g, box.x0 + W * 0.22 - 0.12, 1.35, 0.9, 0.14); D.ell(g, box.x0 + W * 0.22 + 0.5, 0.65, 0.06, 0.06); }, C.brass, { lip: 0.5 });
    }
  }
  P.innerShade(P2.shade(C.stone, -0.55), { alpha: 0.22, blurPx: 10 });
};
// slate roofs: rows of grey stone slabs, each row a glued layer with a pale lower edge, laid from the eave up
const slateRoof = (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(C.slate, 0.08), P2.shade(C.slate, -0.12), 0.5);
  for (let y = box.y0, k = 0; y < box.y1; y += 0.42, k++) P.layer((g) => { for (let x = box.x0 - (k % 2) * 0.28; x < box.x1; x += 0.56) { g.fillStyle = [C.slate, C.slateDark, P2.shade(C.slate, 0.1)][Math.floor(r() * 3)]; D.rect(g, x + 0.02, y, 0.52, 0.5, 0.06); } }, C.slate, { lip: 0.6, shadow: 0.7 });
  P.innerShade('#262a38', { alpha: 0.25, blurPx: 8 });
};
// the temple tower's upper gallery: dark carved timber, rows of arched openings, a pale balustrade, hanging bells
const gallery = (gable = false) => (P) => {
  const { box } = P, W = box.w, Hh = box.h, top = gable ? Math.min(Hh, 2.6) : Hh;
  P.gradient(P2.shade(C.timber, 0.08), P2.shade(C.timber, -0.12), 0.5); P.felt(0.6);
  P.layer((g) => { g.fillStyle = C.timberDeep; const n = Math.max(3, Math.round(W / 0.9)); for (let k = 0; k < n; k++) { const cx = box.x0 + W * (k + 0.5) / n; g.beginPath(); g.moveTo(cx - 0.3, 0.9); g.lineTo(cx - 0.3, top - 0.75); g.quadraticCurveTo(cx, top - 0.35, cx + 0.3, top - 0.75); g.lineTo(cx + 0.3, 0.9); g.closePath(); g.fill(); } }, C.timberDeep, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = C.timberLight; D.rect(g, box.x0 - 0.1, 0.55, W + 0.2, 0.4); D.rect(g, box.x0 - 0.1, top - 0.3, W + 0.2, 0.3); for (let x = box.x0 + 0.15; x < box.x1; x += 0.3) D.rect(g, x, 0.1, 0.14, 0.45, 0.05); }, C.timberLight, { lip: 0.7, shadow: 1 });
  P.layer((g) => { g.fillStyle = C.brass; const n = Math.max(3, Math.round(W / 0.9)); for (let k = 0; k <= n; k++) { const cx = box.x0 + W * k / n; D.ell(g, cx, top - 0.5, 0.1, 0.13); } }, C.brass, { lip: 0.5 });
  if (gable) {
    P.layer((g) => { g.fillStyle = C.timber; D.poly(g, [[box.x0, top], [box.x1, top], [(box.x0 + box.x1) / 2, Hh]]); }, C.timber, { lip: 0.7 });
    P.layer((g) => { g.fillStyle = C.timberLight; const cx = (box.x0 + box.x1) / 2; D.poly(g, [[cx - 0.5, top + 0.2], [cx + 0.5, top + 0.2], [cx, top + (Hh - top) * 0.7]]); }, C.timberLight, { lip: 0.5 });
  }
  P.innerShade(P2.shade(C.timber, -0.6), { alpha: 0.22, blurPx: 8 });
};
// the tower's shaft: tall Kath-Kuni banding, a carved doorway at the foot, a small window or two
const towerWall = (front) => (P) => {
  kathKuni({ balcony: false, door: false })(P);
  const { box } = P, Hh = box.h, cx = (box.x0 + box.x1) / 2;
  if (front) {
    P.layer((g) => { g.fillStyle = C.timberLight; D.rect(g, cx - 0.95, 0, 1.9, 2.5, 0.08); }, C.timberLight, { lip: 0.8 });
    P.layer((g) => { g.fillStyle = C.timberDeep; g.beginPath(); g.moveTo(cx - 0.6, 0); g.lineTo(cx - 0.6, 1.7); g.quadraticCurveTo(cx, 2.3, cx + 0.6, 1.7); g.lineTo(cx + 0.6, 0); g.closePath(); g.fill(); }, C.timberDeep, { lip: 0.6 });
    P.layer((g) => { g.fillStyle = C.brass; for (let k = 0; k < 5; k++) D.ell(g, cx - 0.8 + k * 0.4, 2.35, 0.09, 0.09); }, C.brass, { lip: 0.5 });
  }
  for (const y of [Hh * 0.55, Hh * 0.8]) { P.layer((g) => { g.fillStyle = C.timberDeep; D.rect(g, cx - 0.35, y - 0.35, 0.7, 0.7, 0.05); }, C.timberDeep, { lip: 0.6 }); P.layer((g) => { g.fillStyle = '#ffc45a'; D.rect(g, cx - 0.2, y - 0.2, 0.4, 0.4, 0.03); }, '#ffc45a', { lip: 0 }); }
};
// Shimla's colourful houses: painted plaster, white-trimmed windows, a tin roof in red, green or blue
const shimlaWall = (wall) => (P) => {
  const { box } = P, W = box.w, Hh = box.h;
  P.gradient(P2.shade(wall, 0.06), P2.shade(wall, -0.1), 0.5); P.felt(0.6);
  P.layer((g) => { g.fillStyle = P2.shade(wall, -0.2); D.rect(g, box.x0 - 0.1, 0, W + 0.2, 0.4); }, wall, { lip: 0.6 });
  const n = Math.max(2, Math.round(W / 1.1));
  for (let fl = 0; fl < Math.floor((Hh - 0.6) / 1.3); fl++) for (let k = 0; k < n; k++) {
    const cx = box.x0 + W * (k + 0.5) / n, cy = 1.1 + fl * 1.3;
    P.layer((g) => { g.fillStyle = '#f7f1e2'; D.rect(g, cx - 0.32, cy - 0.4, 0.64, 0.8, 0.05); }, '#f7f1e2', { lip: 0.6 });
    P.layer((g) => { g.fillStyle = (k + fl) % 3 ? '#3f5a6a' : '#ffc45a'; D.rect(g, cx - 0.2, cy - 0.28, 0.4, 0.56, 0.03); }, '#3f5a6a', { lip: 0 });
  }
  P.innerShade(P2.shade(wall, -0.55), { alpha: 0.2, blurPx: 8 });
};
const shimlaGable = (wall) => (P) => { shimlaWall(wall)(P); };
const tinRoof = (col) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.1), 0.5); P.felt(0.5);
  P.layer((g) => { g.fillStyle = P2.shade(col, 0.2); for (let x = box.x0 + 0.1; x < box.x1; x += 0.5) D.rect(g, x, box.y0, 0.16, box.h); }, col, { lip: 0.5, shadow: 0.5 });
  P.innerShade(P2.shade(col, -0.55), { alpha: 0.2, blurPx: 6 });
};
// a pagoda: stacked tiered roofs of wooden shingles narrowing upward, a brass finial (one outline, printed both faces)
function pagodaTop(tiers = 3, w0 = 5.2, th = 1.5, finial = 1.2) {
  const pts = [], R = [];
  for (let i = 0; i < tiers; i++) { const w = w0 * (1 - i * 0.24), y0 = i * th * 0.92; R.push([w / 2, y0], [w * 0.28, y0 + th * 0.92]); }
  const yt = tiers * th * 0.92, wc = w0 * (1 - tiers * 0.24);
  R.push([Math.max(0.5, wc * 0.4), yt], [0.12, yt + finial * 0.45], [0.22, yt + finial * 0.65], [0.06, yt + finial]);
  pts.push(...R, ...R.slice().reverse().map(([x, y]) => [-x, y]));
  const paint = (P) => {
    P.gradient(P2.shade(C.timber, 0.1), P2.shade(C.timber, -0.1), 0.5); P.felt(0.6);
    for (let i = 0; i < tiers; i++) {
      const w = w0 * (1 - i * 0.24), y0 = i * th * 0.92;
      P.layer((g) => { g.fillStyle = C.slate; D.poly(g, [[-w / 2, y0], [w / 2, y0], [w * 0.28, y0 + th * 0.92], [-w * 0.28, y0 + th * 0.92]]); }, C.slate, { lip: 0.7, shadow: 1 });
      P.layer((g) => { g.fillStyle = C.slateDark; for (let k = 1; k < 3; k++) { const yy = y0 + th * 0.3 * k, ww = w / 2 - (w / 2 - w * 0.28) * (k * 0.33); D.rect(g, -ww, yy, ww * 2, 0.13); } }, C.slateDark, { lip: 0.4 });
      P.layer((g) => { g.fillStyle = C.timberLight; D.rect(g, -w / 2, y0, w, 0.22); for (let x = -w / 2 + 0.2; x < w / 2; x += 0.5) D.poly(g, [[x - 0.1, y0], [x + 0.1, y0], [x, y0 - 0.3]]); }, C.timberLight, { lip: 0.6 });
    }
    P.layer((g) => { g.fillStyle = C.brass; D.rect(g, -0.15, yt, 0.3, finial); D.ell(g, 0, yt + finial * 0.6, 0.24, 0.2); }, C.brass, { lip: 0.7 });
    P.innerShade(P2.shade(C.timber, -0.55), { alpha: 0.2, blurPx: 8 });
  };
  return [pts, paint];
}

// ---- the state -----------------------------------------------------------------------------------------------------
const lifeAt = { chimneys: [], goats: [] };
const riverX = (W, z) => W.laneX(z) + 4.6 + 0.9 * Math.sin(z * 0.11 + 0.7);

export default {
  id: 'himachal', name: 'Himachal Pradesh', short: 'Himachal',
  line: 'Up a deodar valley under the snow peaks, past Kath-Kuni villages and apple terraces to a temple tower of timber and stone.',
  town: 'Shimla',
  stamp: { color: '#4f5f8a', svg: '<svg viewBox="0 0 20 24"><path d="M1 21 7 9l3 4 3-7 6 15z" fill="#f4ecd6"/><path d="M7 9l2 3-2 1-1-2zM13 6l2 4-2 1-1-2z" fill="#b9b6dc"/></svg>' },
  ground: C.ground, wash: C.wash,
  light: { key: '#fff5e6', ki: 3.15, fill: '#c4cdea', fi: 0.9, sky: '#eef2ff', skyG: '#8e98a8', si: 0.5, leak: '#5a5c8e',
    post: { haze: '#d4daea', shadowTint: '#22224a', aoTint: '#2e3052', greenDesat: 0.12, saturation: 0.93, exposure: 0.85 } },
  alt: 9.4,

  paintGround(t, W, span) {
    const { g, ppu, X, Z, rnd, torn, band, ribbon, drifts } = t, { zNear, zFar } = span;
    const z0 = zFar - 2, z1 = zNear + 4;
    // the forest floor at the mountains' feet: darker cool green washes beyond the valley floor
    for (const sd of [-1, 1]) torn(band((z) => W.laneX(z) + sd * 21, () => 9, z0, z1), P2.rgba('#a9b8a0', 0.7), 'rgba(240,244,236,0.4)');
    // contour terraces on the valley floor: wavy torn strips, greens and a few harvest-gold, a darker step line
    for (const side of [-1, 1]) for (let k = 0; k < 26; k++) {
      const zc = zNear - 2 - k * ((zNear - zFar) / 26) - rnd() * 1.5, ph = rnd() * 6;
      const x0 = W.laneX(zc) + side * (side > 0 ? 6.5 : 2.6), x1 = x0 + side * (8 + rnd() * 8), pts = [], pts2 = [];
      for (let s = 0; s <= 1.001; s += 0.06) { const x = x0 + (x1 - x0) * s, zz = zc + Math.sin(s * 4 + ph) * 0.8 + s * side * 0.6; pts.push([x, zz]); pts2.unshift([x, zz + 1.5 + Math.sin(s * 7 + ph) * 0.2]); }
      const col = k % 5 === 2 ? C.terraceGold : k % 2 ? C.terraceA : C.terraceB;
      torn([...pts, ...pts2], P2.rgba(col, 0.85), 'rgba(250,248,236,0.45)');
      g.strokeStyle = P2.rgba(C.terraceEdge, 0.6); g.lineWidth = 0.2 * ppu; g.beginPath(); pts2.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z)))); g.stroke();
      if (k % 3 === 1) for (let s = 0.1; s < 0.95; s += 0.1) { const x = x0 + (x1 - x0) * s; g.fillStyle = P2.rgba(C.leafDeep, 0.5); g.beginPath(); g.arc(X(x), Z(zc + 0.75 + Math.sin(s * 4 + ph) * 0.8), 0.3 * ppu, 0, 7); g.fill(); }
    }
    // the stony river: a torn blue-grey band with a deeper channel, white riffles and many pale pebbles
    const rx = (z) => riverX(W, z);
    torn(band(rx, (z) => 1.25 + 0.25 * Math.sin(z * 0.3), z0, z1), C.pebble, 'rgba(250,250,246,0.6)');
    torn(band(rx, (z) => 0.85 + 0.2 * Math.sin(z * 0.37 + 1), z0, z1), C.river, 'rgba(240,246,250,0.7)');
    ribbon((z) => rx(z) + 0.2 * Math.sin(z * 0.9), 0.35, P2.rgba(C.riverDeep, 0.6), z0, z1, 0.1);
    for (let z = z1; z > z0; z -= 0.35) {
      const x = rx(z) + (rnd() - 0.5) * 2.4, w = (0.12 + rnd() * 0.18) * ppu;
      g.fillStyle = rnd() < 0.5 ? P2.rgba('#f4f6f6', 0.85) : P2.rgba('#c9c6bc', 0.9); g.beginPath(); g.ellipse(X(x), Z(z), w * 1.4, w, rnd() * 3, 0, 7); g.fill();
      if (rnd() < 0.35) { g.strokeStyle = P2.rgba('#ffffff', 0.7); g.lineWidth = 0.08 * ppu; g.beginPath(); g.moveTo(X(x - 0.3), Z(z)); g.quadraticCurveTo(X(x), Z(z - 0.15), X(x + 0.3), Z(z)); g.stroke(); }
    }
    // the hill road: a torn strip of pale grey-buff, a darker verge, a white centre dash
    torn(band(W.laneX, (z) => 1.4 + Math.sin(z * 0.4) * 0.1, z0, z1), C.road);
    for (const sd of [-1, 1]) ribbon((z) => W.laneX(z) + sd * 1.6, 0.28, P2.rgba(C.roadEdge, 0.45), z0, z1, 0.12);
    for (let z = z1; z > z0; z -= 2) { g.fillStyle = P2.rgba('#f6f4ec', 0.85); const x = W.laneX(z); g.fillRect(X(x - 0.08), Z(z), 0.16 * ppu, 0.9 * ppu); }
    drifts((px, py) => { if (rnd() < 0.6) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#5f6a4a' : '#4f6a5a', 0.55); g.lineWidth = 1.3; g.beginPath(); g.moveTo(px, py); g.lineTo(px + (rnd() - 0.5) * 4, py - 2 - rnd() * 3); g.stroke(); } else { g.fillStyle = rnd() < 0.5 ? P2.rgba('#e6c84a', 0.8) : P2.rgba('#f4efe6', 0.85); g.beginPath(); g.arc(px, py, 1.5, 0, 7); g.fill(); } }, { n: 26000 });
  },

  *build(W, span) {
    const { H, routeX, laneX } = W, { zNear, zFar } = span;
    lifeAt.chimneys.length = 0; lifeAt.goats.length = 0;
    const towerZ = zNear - LAND_Z_OFF;
    const inRiver = (x, z) => Math.abs(x - riverX(W, z)) < 1.6;
    const S = {};
    // the mountains print once per variant, a little coarse (they are big); everything else through W.stamp
    const big = (maker, n, salt) => Array.from({ length: n }, (_, i) => { const [pts, paint] = maker(W.rng(salt + i * 13)); return { pts, mat: H.printed(pts, paint, { res: 0.62 }), cross: false }; });
    S.peak = big(peakMaker, 4, 701); yield; S.blue = big(blueMaker, 4, 731); yield;
    S.grey = big(greyMaker, 3, 761); yield; S.front = big(frontMaker, 4, 791); yield;
    for (const [k, mk, n, cross] of [['deodar', deodar, 5, true], ['apple', appleTree, 4, true], ['woman', woman, 3, false], ['shepherd', shepherd, 1, false], ['goat', goat, 3, false], ['crates', crates, 1, false], ['hay', haystack, 3, false], ['terrace', terraceWall, 3, false], ['boulder', boulder, 4, false], ['shrub', shrub, 3, false]]) {
      S[k] = W.stamp(mk, n, { cross, salt: 600 + k.length * 37 + n }); yield;
    }

    // THE VALLEY WALLS: a stack of 4 sails every 15 units per side, staggered, turned in toward the valley.
    // Skipped where the tower (left) and Shimla (right) need the view.
    const stacks = [];
    for (const side of [-1, 1]) for (let z = zNear - (side < 0 ? 5 : 12.5), k = 0; z > zFar + 1; z -= 15, k++) {
      if (side < 0 && Math.abs(z - (towerZ + 2)) < 6) continue;
      if (side > 0 && (Math.abs(z - (zNear - 57.5)) < 3 || Math.abs(z - (zNear - 27.5)) < 3)) continue;
      stacks.push([side, z, k]);
    }
    for (const [side, z, k] of stacks) {
      const r = W.rng(cellSeed(side * 7, z, 41)), x = routeX(z) + side * (14.5 + r() * 2.5);
      const y0 = Math.atan2(routeX(z) - x, 39) - side * 0.2, nx = Math.sin(y0), nz = Math.cos(y0);
      const layers = [[S.peak, -2.6, side * 9.5, 1.12], [S.peak, 0, side * 4.2, 1], [S.blue, 2.3, side * 2.2, 1], [S.grey, 4.3, side * 0.6, 1], [S.front, 6.2, -side * 1.2, 1]];
      layers.forEach(([vars, d, dx, sc], li) => {
        const lx = x + nx * d + nz * dx, lz = z + nz * d - nx * dx;
        const v = vars[(k * 3 + li * 2 + (side > 0 ? 1 : 0)) % vars.length];
        H.popup(v.pts, null, { materials: v.mat, x: lx, z: lz, yaw: y0 + (li % 2 ? 0.05 : -0.05) * side, scale: sc * (0.95 + r() * 0.1), res: 0.62 });
        for (let t = -0.42; t <= 0.42; t += 0.14) W.mark(lx + nz * t * 22, lz - nx * t * 22, 1.6);
      });
      // deodars crowding the foot of the front ridge: the forest coming down the slope
      const fx = x + nx * 7.6 - nz * side * 1.2, fz = z + nz * 7.6 + nx * side * 1.2;
      for (const t of [-0.32, -0.16, 0, 0.17, 0.33]) {
        const tx = fx + nz * t * 16 + (r() - 0.5) * 0.8, tz = fz - nx * t * 16 + (r() - 0.5) * 1.2;
        if (W.laneDist(tx, tz) < 4.2 || !W.free(tx, tz, -1.9) || Math.abs(tx - riverX(W, tz)) < 1.8) continue;
        W.place(S.deodar, tx, tz, { cross: true, sway: 0.35, scale: 0.8 + r() * 0.3, r }); W.mark(tx, tz, 1.2);
      }
      yield;
    }

    // THE TEMPLE TOWER (landmark): a tall Kath-Kuni shaft, an overhanging carved gallery storey on its lid with a
    // slate roof, a pagoda top with a brass finial on the ridge
    {
      const z = towerZ, x = laneX(z) - 8.6, yaw = W.yawFor(x, z) + 0.12;
      const tw = 4.0, th = 10.5;
      const shaft = prismFold([[-tw / 2, 0], [tw / 2, 0], [tw / 2, -tw], [-tw / 2, -tw]], { h: th, roof: 'flat', center: true, paper: H.paper, seed: 1301, print: H.cardOpts(x, z),
        paints: { wall: [towerWall(true), towerWall(false), towerWall(false), towerWall(false)], roof: slateRoof } });
      const sh = W.node(shaft, x, z, { height: th, yaw, solid: 2.4 }); H.glowing(sh.group);
      const gw = 6.0, gd = 6.0;
      const gal = boxFold({ w: gw, d: gd, wallH: 2.7, roofH: 2.0, overhang: 0.45, paper: H.paper, seed: 1321, print: H.cardOpts(x, z), paints: { front: gallery(false), gable: gallery(true), roof: slateRoof } });
      const [pp, ppaint] = pagodaTop(3, 3.6, 1.1, 1.5);
      const top = W.card(pp, ppaint, 1331); top.position.set(0, -0.1, -0.05); gal.userData.ridge.add(top);
      const gh = H.popup(null, null, { node: gal, parent: shaft.userData.top, x: 0, z: gd / 2, order: sh.order + 0.4, height: 5.3 });
      H.glowing(gh.group);
      W.landmark({ x, z, hinge: sh, burst: [C.snow, C.timberLight, C.apple, C.brass, C.snowShade] });
      W.mark(x, z, 4.8);
      // the courtyard: a small Kath-Kuni house beside it, a slate-paved yard, a woman with her kilta, a deodar
      const hx = x - 2.5, hz = z - 7.5;
      const house = boxFold({ w: 4.2, d: 3.4, wallH: 3.8, roofH: 1.8, overhang: 0.4, paper: H.paper, seed: 1341, print: H.cardOpts(hx, hz), paints: { front: kathKuni(), gable: kathKuni({ gable: true }), roof: slateRoof } });
      const hh = W.node(house, hx, hz, { height: 5.6, yaw: W.yawFor(hx, hz), solid: 2.5 }); H.glowing(hh.group); W.mark(hx, hz, 3.4);
      W.group(x + 3.4, z + 4.2, ['woman', 'shrub', 'boulder'], S, 0.8); W.mark(x + 3.4, z + 4.2, 1.8);
      yield;
    }

    // a Kath-Kuni village (left, early): three houses and a little tower house, chimneys smoking
    const homes = [[zNear - 11, -6.8, 0], [zNear - 16.5, -10.0, 1], [zNear - 22, -6.2, 0], [zNear - 27, -9.6, 2], [zNear - 63, -6.6, 1], [zNear - 67, 7.6, 0], [zNear - 77, -7.0, 2]];
    for (const [i, [z, off, kind]] of homes.entries()) {
      const x = laneX(z) + off;
      if (!W.free(x, z, 1.5)) continue;
      let node, height;
      if (kind === 2) {
        node = prismFold([[-1.6, 0], [1.6, 0], [1.6, -3.2], [-1.6, -3.2]], { h: 6.2, roof: 'pyramid', roofH: 2.0, center: true, paper: H.paper, seed: 1200 + i * 17, print: H.cardOpts(x, z), paints: { wall: [kathKuni({ balcony: true, door: true }), kathKuni({ balcony: false, door: false })], roof: slateRoof } });
        height = 8.2;
      } else {
        const dims = { w: 3.8 + kind * 0.6, d: 3.4, wallH: 3.9 + kind * 0.4, roofH: 1.9 };
        node = boxFold({ ...dims, overhang: 0.4, paper: H.paper, seed: 1200 + i * 17, print: H.cardOpts(x, z), paints: { front: kathKuni(), gable: kathKuni({ gable: true }), roof: slateRoof } });
        const ch = W.card(P2.shape.roundedRect(0.5, 1.0, 0.06), (P) => { P.gradient(P2.shade(C.stone, 0.1), P2.shade(C.stone, -0.15), 0.4); P.marks('brick', { color: P2.shade(C.stone, -0.45), alpha: 0.55, size: 0.16 }); }, 1231 + i);
        ch.position.set(-dims.w * 0.25, -0.2, -0.05); node.userData.ridge.add(ch);
        const tp = new H.THREE.Object3D(); tp.position.set(0, 1.1, 0); ch.add(tp); lifeAt.chimneys.push({ object: tp, offset: [0, 0, 0] });
        height = dims.wallH + dims.roofH;
      }
      const h = W.node(node, x, z, { height, yaw: W.yawFor(x, z), solid: 2.6 });
      H.glowing(h.group); W.mark(x, z, 3.3);
      const sx = x - Math.sign(off) * 3.0, sz = z + 2.6;
      const got = W.group(sx, sz, [['woman', 'crates', 'shrub'], ['goat', 'hay'], ['shepherd', 'goat', 'boulder'], ['hay', 'woman'], ['goat', 'crates', 'shrub'], ['woman', 'hay'], ['shepherd', 'goat']][i], S, 0.75);
      for (const [k, hh] of got) if (k === 'goat') lifeAt.goats.push(hh);
      W.mark(sx, sz, 1.8);
      yield;
    }

    // the pagoda temple (Hidimba-like) in a deodar grove, right, beyond the river: a timber-and-stone base, three
    // tiered shingle roofs and a brass finial on its lid
    {
      const z = zNear - 26, x = laneX(z) + 9.0, yaw = W.yawFor(x, z);
      const base = prismFold([[-2, 0], [2, 0], [2, -4], [-2, -4]], { h: 3.4, roof: 'flat', center: true, paper: H.paper, seed: 1401, print: H.cardOpts(x, z),
        paints: { wall: [kathKuni({ balcony: false, door: true }), kathKuni({ balcony: false, door: false })], roof: slateRoof } });
      const bh = W.node(base, x, z, { height: 3.4, yaw, solid: 2.4 });
      const [pts, paint] = pagodaTop(3, 6.0, 2.0, 1.6);
      H.popup(pts, paint, { cross: true, parent: base.userData.top, x: 0, z: 0, yaw: 0.5, order: bh.order + 0.4 });
      W.mark(x, z, 4.2);
      for (const [dx, dz, s] of [[-3.6, -3.2, 1.05], [3.4, -4.0, 1.1], [4.2, 1.2, 0.9], [-4.4, 1.8, 0.95]]) if (W.free(x + dx, z + dz, 0.5)) { W.place(S.deodar, x + dx, z + dz, { cross: true, sway: 0.4, scale: s }); W.mark(x + dx, z + dz, 1.4); }
      yield;
    }

    // Shimla's stacked colourful houses (right, smaller): rows stepping up the slope, tin roofs in three colours
    {
      const z0 = zNear - 56, roofs = [C.tinRed, C.tinGreen, C.tinBlue, C.tinRed, C.tinGreen, C.tinBlue, C.tinRed];
      const spots = [[7.0, 2.5], [10.4, 1.4], [6.8, -1.6], [10.2, -2.8], [13.4, -1.0], [8.6, -5.6], [12.0, -6.6]];
      spots.forEach(([off, dz], i) => {
        const z = z0 + dz, x = laneX(z) + off;
        if (!W.free(x, z, 0.4) || inRiver(x, z)) return;
        const wall = C.walls[i % C.walls.length], w = 2.6 + (i % 3) * 0.4, wallH = 2.8 + ((i * 5) % 3) * 0.8;
        const node = boxFold({ w, d: 2.6, wallH, roofH: 1.3, overhang: 0.25, paper: H.paper, seed: 1500 + i * 11, print: H.cardOpts(x, z), paints: { front: shimlaWall(wall), gable: shimlaGable(P2.shade(wall, -0.05)), roof: tinRoof(roofs[i]) } });
        const h = W.node(node, x, z, { height: wallH + 1.3, yaw: W.yawFor(x, z), solid: 1.8 });
        H.glowing(h.group); W.mark(x, z, 2.1);
      });
      W.group(laneX(z0 + 5) + 4.6, z0 + 5.5, ['woman', 'crates', 'shrub'], S, 0.7);
      yield;
    }

    // apple orchards: rows of trees on the terraces, crates and a picker at the end of a row
    for (const [dz, off, nx, nz] of [[-6, -5.0, 3, 2], [-33, 6.8, 2, 3], [-48, -5.2, 3, 2], [-68, -5.4, 2, 3], [-72, 7.0, 3, 2], [-84, -5.0, 3, 2]]) {
      const z0 = zNear + dz, sd = Math.sign(off);
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const z = z0 - j * 3.0 - (i % 2) * 0.8, x = laneX(z) + off + sd * i * 3.1;
        if (!W.free(x, z, 0.6) || inRiver(x, z)) continue;
        W.place(S.apple, x, z, { cross: true, sway: 0.6, scale: 0.85 + ((i + j) % 3) * 0.07 }); W.mark(x, z, 1.5);
      }
      const cx = laneX(z0 + 2.2) + off - sd * 0.2;
      if (W.free(cx, z0 + 2.2, 0)) { W.group(cx, z0 + 2.2, ['crates', 'woman', 'terrace'], S, 0.7); W.mark(cx, z0 + 2.2, 1.6); }
      yield;
    }

    // the river's boulders: a few cards standing in the stream
    for (let z = zNear - 3; z > zFar + 3; z -= 3.0) {
      const r = W.rng(cellSeed(3, z, 91)), x = riverX(W, z) + (r() - 0.5) * 1.6;
      if (!W.free(x, z, -0.5)) continue;
      W.place(S.boulder, x, z, { scale: 0.7 + r() * 0.4, r });
      if (r() < 0.4) yield;
    }

    // the fill: deodars thick at the mountains' feet, orchards and terraces on the valley floor, little scenes
    const ph = [2.1, 0.6, 3.7];
    const lush = (x, z) => 0.5 + 0.26 * Math.sin(x * 0.12 + ph[0]) * Math.sin(z * 0.11 + ph[1]) + 0.18 * Math.sin(x * 0.21 + z * 0.13 + ph[2]);
    const placed = [], trees = [];
    const KINDS = [['woman', 0.6], ['goat', 1.8], ['crates', 0.8], ['hay', 1.4], ['terrace', 1.0], ['boulder', 1.2], ['shrub', 2.2], ['shepherd', 0.3]];
    for (let gz = zNear - 2; gz >= zFar + 2; gz -= 2.7) {
      for (let gx = -24; gx <= 24; gx += 2.7) {
        const r = W.rng(cellSeed(gx, gz, 131)), x = routeX(gz) + gx + (r() - 0.5) * 2.4, z = gz + (r() - 0.5) * 2.4, dx = Math.abs(x - laneX(z)), l = lush(x, z);
        if (placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 2.5) || !W.free(x, z, 0.3) || inRiver(x, z)) continue;
        placed.push([x, z]);
        const foot = dx > 9.5;
        if ((foot || l > 0.6) && trees.every(([tx, tz]) => Math.hypot(x - tx, z - tz) > 3.0) && W.free(x, z, 0.9)) {
          trees.push([x, z]);
          const orchard = !foot && l < 0.72;
          W.place(orchard ? S.apple : S.deodar, x, z, { cross: true, sway: orchard ? 0.6 : 0.4, scale: (orchard ? 0.95 : 0.85) + r() * 0.2, r });
        } else if (dx < 9.5) {
          const n = 2 + Math.floor(r() * 2), kinds = [];
          for (let guard = 0; kinds.length < n && guard < 40; guard++) { const k = pickW(r, KINDS); if (!kinds.includes(k)) kinds.push(k); }
          for (const [k, hh] of W.group(x, z, kinds, S, 0.85, { sway: ['shrub'] })) if (k === 'goat') lifeAt.goats.push(hh);
        }
      }
      yield;
    }
    // low fillers: shrubs, stones, terrace walls between the groups
    for (let gz = zNear - 2; gz >= zFar + 2; gz -= 1.8) {
      for (let gx = -18; gx <= 18; gx += 1.8) {
        const r = W.rng(cellSeed(gx, gz, 151)), x = routeX(gz) + gx + (r() - 0.5) * 1.5, z = gz + (r() - 0.5) * 1.5;
        if (r() < 0.3 || !W.free(x, z, 0.3) || inRiver(x, z) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 1.8)) continue;
        placed.push([x, z]);
        W.place(S[pickW(r, [['shrub', 3], ['boulder', 1.2], ['terrace', 1.5], ['hay', 0.4], ['goat', 0.5]])], x, z, { scale: 0.65 + r() * 0.25, sway: 0.3, r });
      }
      yield;
    }
  },

  life(L) {
    const kinds = [
      L.mist({ count: 7, size: [6, 10], y: 1.4, alpha: 0.14, color: '#eef0f6' }),
      L.flock({ size: 2, height: 9.5, colors: ['#4a3a30', '#5a4636'], every: 20, wing: 0.7, flap: 2.2 }),
      L.puffs({ at: lifeAt.chimneys, perEmitter: 3, life: 5, rise: 0.4, size: [0.13, 0.28], colors: ['#eceef4', '#dfe2ea'] }),
      L.cloudShadows({ count: 3, alpha: 0.12, color: '#141436' }),
    ];
    for (const h of lifeAt.goats) L.critter(h.group, { behaviour: 'graze', roam: 1.0 });
    return kinds;
  },

  // a lilting 3/4 Pahari tune in D major: oom-pah-pah under a stepping melody
  score: {
    bpm: 80, gain: 0.48, wet: 0.32, reverbDuration: 2.6, seed: 101,
    bars: [
      [[38, 50, 54], [[0, 66], [1, 69, 0.85], [2, 71, 0.8]]],
      [[38, 50, 54], [[0, 74], [2, 71, 0.85]]],
      [[43, 50, 55], [[0, 71], [1, 69, 0.85], [2, 67, 0.8]]],
      [[45, 52, 57], [[0, 69], [2, 64, 0.8]]],
      [[38, 50, 54], [[0, 66], [1, 67, 0.85], [2, 69, 0.85]]],
      [[47, 50, 54], [[0, 71], [1.5, 69, 0.85]]],
      [[43, 50, 55], [[0, 67], [1, 66, 0.85], [2, 64, 0.8]]],
      [[45, 52, 57], [[0, 62, 0.9], [1, 64, 0.8], [2, 61, 0.75]]],
    ].map(([[b, t1, t2], m]) => ({ beats: 3, bass: [[0, b, 0.28], [1, t1, 0.14], [2, t2, 0.13]], melody: mel(m, 0.2) })),
  },
  air: { type: 'bandpass', freq: 760, q: 0.45, level: 0.01 },
  ambience: [{ src: 'audio/himachal-village.mp3', gain: 0.5 }, { src: 'audio/himachal-stream.mp3', gain: 0.35 }],   // CC0: Himalayan trek village + a mountain stream
  accent: { kind: 'bell', notes: [79, 74], every: [9, 16], vel: 0.035, dur: 1.6 },
  chime: [62, 66, 69, 74],
};
