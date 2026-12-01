// airmail / lab.js: the piece lab. Each Assam piece from states/assam-pieces.js stands alone on its own printed ground
// patch under Assam's light, so it can be judged as a real paper render before it goes on the map.
// Spots for captures: H.spots.<name> = [x, z] (also .x / .z): namghar, batsora, bamboo, tea, rhino, elephant, boat,
// village_namghar. No plane, no flight, no UI: a static view; capture.py look/spot shots frame each piece.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import { createHarness } from './harness.js';
import assam from './states/assam.js';
import * as AP from './states/assam-pieces.js';

const L = assam.light, C = AP.C, RES = 48;
const SP = {
  namghar: [-26, 14], batsora: [0, 14], village_namghar: [26, 14],
  bamboo: [-26, -10], tea: [0, -10], boat: [26, -10],
  rhino: [-13, -34], elephant: [13, -34],
};
const H = createHarness({
  bounds: { x0: -46, x1: 46, z0: -54, z1: 34 }, ground: assam.ground, stock: '#f7f1e4',
  view: { pitch: 46, dist: 70, target: [0, 1.5, -8] }, autoOpen: true, roam: true,
  light: { key: L.key, keyIntensity: L.ki, fill: L.fill, fillIntensity: L.fi, sky: L.sky, ground: L.skyG, skyIntensity: L.si, leak: L.leak },
  lens: { focusBand: 0.36, ramp: 0.32, ...(L.post || {}) },
});
for (const [k, [x, z]] of Object.entries(SP)) H.spots[k] = Object.assign([x, z], { x, z });

// ---- the W shim (as scene.js builds it) ------------------------------------------------------------------------------
const cellSeed = (gx, gz, salt) => (Math.imul(Math.round(gx * 10), 73856093) ^ Math.imul(Math.round(gz * 10), 19349663) ^ Math.imul(salt, 83492791)) >>> 0;
const W = {
  H, res: RES, rng: (s) => P2.rng(s),
  yawFor(x, z, cross = false) { const r = P2.rng(cellSeed(x, z, 3)); return cross ? (r() < 0.5 ? -1 : 1) * (24 + (r() - 0.5) * 16) * Math.PI / 180 : (r() - 0.5) * 20 * Math.PI / 180; },
  stamp(maker, n, { cross = false, salt = 1 } = {}) {
    return Array.from({ length: n }, (_, i) => { const r = P2.rng(salt * 101 + i * 7 + 1), [pts, paint] = maker(r); return { pts, mat: H.printed(pts, paint, { cross, res: RES / 40 }), cross }; });
  },
  place(variants, x, z, { cross = null, sway = 0, scale = 1, yaw = null, r = null, solid = 0, pick = null } = {}) {
    const rr = r || P2.rng(cellSeed(x, z, 11)), v = variants[pick ?? (Math.floor(rr() * variants.length) % variants.length)], c = cross ?? v.cross;
    return H.popup(v.pts, null, { materials: v.mat, cross: c, x, z, yaw: yaw ?? W.yawFor(x, z, c), scale, sway, solid });
  },
  put([pts, paint], x, z, { yaw = null, ...o } = {}) { return H.popup(pts, paint, { x, z, yaw: yaw ?? W.yawFor(x, z, o.cross), res: RES / 40, ...o }); },
  node(node, x, z, { height, yaw = 0, solid = 0 } = {}) { return H.popup(null, null, { node, height, x, z, yaw, solid }); },
  card: (pts, paint, seed, o = {}) => makeCard(pts, { paint, paper: H.paper, seed, thickness: 0.08, edgeWidth: 0.08, pxPerUnit: RES, ...o }),
};

// ---- the printed ground: Assam's paddy-green sheet, a patch under each piece that fits it ------------------------------
const blob = (x, z, rx, rz, n = 26, k = 0.08) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [x + Math.cos(a) * rx * (1 + k * Math.sin(a * 3 + x)), z + Math.sin(a) * rz * (1 + k * Math.cos(a * 2 + z))]; });
H.printGround((t) => {
  const { g, X, Z, ppu, rnd, torn, washes, bandOf } = t;
  washes(assam.wash);
  // paddy fields round the namghars: bunded beds with seedling rows
  const paddy = (cx, cz, rx, rz) => {
    torn(blob(cx, cz, rx + 0.5, rz + 0.5), C.bund);
    for (let zr = cz - rz; zr < cz + rz; zr += 2.8) for (let xr = cx - rx; xr < cx + rx; xr += 3.8) {
      if (((xr + 1.9 - cx) / rx) ** 2 + ((zr + 1.4 - cz) / rz) ** 2 > 1) continue;
      g.fillStyle = C.paddy[Math.floor(rnd() * 4)]; g.fillRect(X(xr + 0.14), Z(zr + 0.14), 3.5 * ppu, 2.5 * ppu);
      g.strokeStyle = P2.rgba('#6f8f4a', 0.35); g.lineWidth = 0.08 * ppu;
      for (let s = xr + 0.5; s < xr + 3.5; s += 0.45) { g.beginPath(); g.moveTo(X(s), Z(zr + 0.3)); g.lineTo(X(s), Z(zr + 2.4)); g.stroke(); }
    }
  };
  const [nx, nz] = SP.namghar; paddy(nx, nz, 12, 9.5); torn(blob(nx, nz - 1, 8.5, 6.5), C.yard); torn(bandOf([[nx, nz + 1.5], [nx + 0.6, nz + 5], [nx - 0.4, nz + 10]], 1.3), '#ece3c9');
  const [vx, vz] = SP.village_namghar; paddy(vx, vz, 12, 9.5); torn(blob(vx, vz - 1.5, 6.5, 5), C.yard); torn(bandOf([[vx, vz + 1], [vx + 0.8, vz + 4], [vx + 0.2, vz + 10]], 1.0), '#e6dcc2');
  // the batsora: a red earth road running through it, beaten earth round the plinths
  const [bx, bz] = SP.batsora; torn(blob(bx, bz - 1, 10, 6), '#cdbf98');
  torn(bandOf([[bx - 1.5, bz - 12], [bx + 0.5, bz - 5], [bx, bz], [bx - 1, bz + 6], [bx + 1.2, bz + 11]], 2.4), C.road);
  g.fillStyle = P2.rgba(C.roadLight, 0.5); for (let k = 0; k < 220; k++) { const zz = bz - 11 + rnd() * 22, xx = bx + (rnd() - 0.5) * 3.6; g.beginPath(); g.arc(X(xx), Z(zz), 0.06 * ppu, 0, 7); g.fill(); }
  // bamboo grove floor: leaf litter, deeper green
  const [mx, mz] = SP.bamboo; torn(blob(mx, mz, 11, 8), '#8fa66a'); torn(blob(mx + 1, mz - 0.5, 7, 4.5), '#a89a64');
  // tea: rows of bushes printed round the patch, a red earth path
  const [tx, tz] = SP.tea; AP.teaGround(t, tx, tz, { w: 30, d: 18 }); torn(bandOf([[tx - 13, tz + 5.5], [tx - 4, tz + 3.4], [tx + 5, tz + 4.6], [tx + 14, tz + 2.5]], 0.9), C.road);
  // the boat: river water
  const [ox, oz] = SP.boat; AP.boatWater(t, ox, oz, { rx: 10, rz: 6.5 });
  // Kaziranga grass under the rhinos and the elephant
  for (const [kx, kz] of [SP.rhino, SP.elephant]) {
    torn(blob(kx, kz, 10, 7), '#bdb67e');
    for (let q = 0; q < 900; q++) { const a = rnd() * 6.28, rr = Math.sqrt(rnd()), x = kx + Math.cos(a) * 9.4 * rr, z = kz + Math.sin(a) * 6.5 * rr; g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#8a8a4c' : '#d8cf98', 0.6); g.lineWidth = 0.08 * ppu; g.beginPath(); g.moveTo(X(x), Z(z)); g.lineTo(X(x) + (rnd() - 0.5) * 6, Z(z) - 0.5 * ppu); g.stroke(); }
  }
}, { ppu: 22 });

// ---- the pieces ------------------------------------------------------------------------------------------------------
AP.namgharFront(W, ...SP.namghar);
AP.batsora(W, ...SP.batsora);
AP.villageNamghar(W, ...SP.village_namghar);
{ const [x, z] = SP.bamboo;
  [[-5, -1.5, 1, 14.5], [1.5, -3, 2, 15.5], [6.5, 0, 3, 13.5], [-9, 2, 4, 12.5], [2.5, 3.5, 5, 12]].forEach(([dx, dz, seed, h]) => AP.bambooClump(W, x + dx, z + dz, { seed, h })); }
AP.teaGarden(W, ...SP.tea);
AP.countryBoat(W, ...SP.boat);
{ const [x, z] = SP.rhino; AP.rhino(W, x - 2.5, z - 1.5, { f: 1 }); AP.rhino(W, x + 3, z + 1.2, { f: -1, graze: true, seed: 9 }); AP.rhino(W, x - 0.8, z + 2.6, { f: 1, calf: true, seed: 11 }); }
{ const [x, z] = SP.elephant; AP.elephant(W, x, z, { f: 1 }); }

H.start();
