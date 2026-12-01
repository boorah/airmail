// airmail / states/up.js: UTTAR PRADESH at golden hour. The plane flies down the Ganga past Varanasi: a long bank of
// steep stone ghat steps on the left, stacked colourful havelis and temple shikharas right on top of them, cane chhatri
// umbrellas on the treads, wooden boats lined bow-in along the water, diyas floating. On the right bank Lucknow's Rumi
// Darwaza (the great Awadhi gateway, its crown flaring above a tall arch). Then the river swings away and the plane
// flies up the charbagh of the TAJ MAHAL (the long channel, cypress rows, the plinth, four minarets, the onion dome).
//
// PALETTE  ground #e4cfa6 (warm river sand); Ganga #8f9f8e / deep #6b8380 with gold ripples #f6cf7a and a golden sand
//          rim; ghat stone #d0a670 / tread #eed3a0 / riser #9c6c44; havelis ochre #e3a04a, terracotta #d4785c, saffron
//          #e4803a, rose #d9939a, sky #8fb3c2, mint #a8c09a, lemon #e8cd7c; shikhara saffron #e0883a / white #f1e4cc;
//          Rumi Darwaza lime plaster #ead6aa / buff #c8a46e; Taj marble #f6ecdc shaded #d8c2b4; red sandstone #b85c3e;
//          lawn #a3a86a; cypress #47603a; accents marigold #f0a024, vermilion #c43c28; ink #3a2214. Leak #a05a28.
// LIGHT    low golden key #ffbc76 3.4 from the left at ~24 deg (long warm shadows), lilac fill, amber shadows.
// GROUND   river sand washes, the Ganga (the leading line) with gold ripples and coloured reflections under the ghats,
//          stone under the ghat steps, the city's lanes, Rumi's forecourt, the Taj's charbagh (lawns, red paths, the
//          long channel), a dusty approach track, mustard fields.
// TYPES    ghat steps: nested flat-lid prism tiers; havelis and temple bases: prism folds; shikharas, umbrellas,
//          minarets, mango and cypress trees: slotted crosses; the Taj body: an 8-sided prism, onion dome as parallel
//          slices on its lid; Rumi Darwaza: two parallel cards (front with the arch cut) + prism wings + octagonal
//          turrets; boats, people, cows, kans, stalls, diyas: cards.
// LIFE     floating diyas (glowing motes), pigeons wheeling, incense smoke at the aarti, marigold petals, grazing cows.
// SOUND    Raag Yaman feel (C D E F# G A B) over a tanpura-like drone, 64 bpm; temple bells.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { prismFold, crossCard } from 'papercraft/lib/paperkit-3d.js';
import { D, crownOutline, flameOutline, mound, speckle, pickW, cellSeed, smooth } from '../kit.js';
import { drone, mel } from '../audio.js';

const C = {
  ground: '#e8d6b2', wash: ['#e4d0aa', '#eedcbc', '#e0cca6', '#ead8b6'], sand: '#efdcb4', cityGround: '#cdb08a',
  river: '#8f9f8e', riverDeep: '#6b8380', gold: '#f6cf7a', goldDeep: '#e8a848',
  stone: '#d0a670', tread: '#eed3a0', riser: '#9c6c44',
  haveli: ['#e3a04a', '#d4785c', '#e4803a', '#d9939a', '#8fb3c2', '#a8c09a', '#e8cd7c', '#efe0c0'],
  saffron: '#e0883a', templeWhite: '#f1e4cc', plaster: '#ead6aa', buff: '#c8a46e', buffDeep: '#a8824e',
  marble: '#f6ecdc', marbleShade: '#d8c2b4', redstone: '#b85c3e', lawn: '#a3a86a', cypress: '#47603a',
  mango: '#56703a', mangoLight: '#88a050', marigold: '#f0a024', vermilion: '#c43c28', cream: '#f6ead2', ink: '#3a2214',
  wood: '#7a4e2c', mustard: '#dcbf3a', kans: '#f2ead8',
};
const ROUTE = { zGhat0: -318, zGhat1: -352, rumiZ: -337, tajZ: -375, tajDx: 10.4 };
// the Ganga: centred under the lane through Varanasi, then it swings away to the left before Agra
const swing = (z) => -17 * smooth(-352, -373, z);
const rc = (W, z) => W.laneX(z) + swing(z);
const hw = (z) => 4.3 + 0.4 * Math.sin(z * 0.23);
const bankL = (W, z) => rc(W, z) - hw(z);
const bankR = (W, z) => rc(W, z) + hw(z);
const slopeOf = (f, z) => (f(z - 1) - f(z + 1)) / 2;   // dx per unit of travel (-z)

// ---- prints ------------------------------------------------------------------------------------------------------
const dark = (c, k = -0.3) => P2.shade(c, k);
// a wall the camera never sees (the back of a block): a plain two-tone print, cheap to make
const plain = (col) => (P) => P.gradient(P2.shade(col, 0.04), P2.shade(col, -0.14), 0.5);
// ghat treads seen from above: the exposed strip on the water side (+x) carries two pale stone nosings, a dark riser
// shadow and the life of the steps: marigolds, a drying sari laid out
const paintTread = (seed) => (P) => {
  const { box } = P, r = P2.rng(seed);
  P.gradient(P2.shade(C.tread, 0.04), P2.shade(C.tread, -0.06), 0.3); P.felt(0.5);
  P.marks('dab', { color: P2.shade(C.stone, -0.1), alpha: 0.25, size: 0.05, density: 0.25 });
  P.layer((g) => { g.fillStyle = P2.shade(C.tread, 0.1); D.rect(g, box.x1 - 0.22, box.y0, 0.22, box.h); }, C.tread, { lip: 0.9 });   // the worn nosing
  if (r() < 0.75) { const y = box.y0 + box.h * (0.15 + r() * 0.5), c = [C.vermilion, '#3f7aa8', C.marigold, '#c8508a', '#e8e0d0'][Math.floor(r() * 5)];
    P.layer((g) => { g.fillStyle = c; D.rect(g, box.x1 - 1.1, y, 0.85, 0.42, 0.05); }, c, { lip: 0.7 });   // a sari drying on the step
    P.layer((g) => { g.fillStyle = C.marigold; D.rect(g, box.x1 - 1.1, y + 0.06, 0.85, 0.08); }, C.marigold, { lip: 0.5 }); }
  P.layer((g) => { g.fillStyle = C.marigold; for (let k = 0; k < 5; k++) D.ell(g, box.x1 - 0.3 - r() * 0.8, box.y0 + r() * box.h, 0.1, 0.1); }, C.marigold, { lip: 0.5 });
  P.innerShade('#6a4420', { alpha: 0.14, blurPx: 8 });
};
// the stone faces of a tier: coursed blocks, a wet dark line at the foot of the lowest one
const paintStepWall = (riser) => (P) => {
  const { box } = P, col = riser ? P2.shade(C.stone, -0.12) : C.stone;
  P.gradient(P2.shade(col, 0.06), P2.shade(col, -0.12), 0.5); P.felt(0.6);
  P.layer((g) => { g.fillStyle = P2.shade(col, -0.14); for (let y = 0.42; y < box.h - 0.05; y += 0.46) D.rect(g, box.x0 - 0.1, y, box.w + 0.2, 0.06); }, col, { lip: 0.3, shadow: 0.5 });
  P.layer((g) => { g.fillStyle = C.tread; D.rect(g, box.x0 - 0.1, box.h - 0.14, box.w + 0.2, 0.14); }, C.tread, { lip: 0.9 });
  if (riser) P.layer((g) => { g.fillStyle = '#7a6448'; D.rect(g, box.x0 - 0.1, 0, box.w + 0.2, 0.12); }, '#7a6448', { lip: 0.2 });
  P.innerShade('#4a2a12', { alpha: 0.18, blurPx: 6 });
};
// a riverfront haveli: a plinth band, storeys of arched windows (some lit), a jharokha bay, a crenellated parapet
const paintHaveli = (wall, seed) => (P) => {
  const { box } = P, r = P2.rng(seed), trim = P2.mix(wall, '#f6ead2', 0.55), deep = dark(wall, -0.42);
  P.gradient(P2.shade(wall, 0.08), P2.shade(wall, -0.12), 0.5); P.felt(0.7);
  P.marks('dab', { color: P2.shade(wall, -0.22), alpha: 0.28, size: 0.06, density: 0.3 });
  P.layer((g) => { g.fillStyle = C.stone; D.rect(g, box.x0 - 0.1, -0.05, box.w + 0.2, 1.1); }, C.stone, { lip: 0.7 });
  const cols = Math.max(2, Math.round(box.w / 1.15)), floors = Math.max(1, Math.floor((box.h - 1.6) / 1.45));
  for (let fl = 0; fl < floors; fl++) {
    const cy = 1.55 + fl * 1.45;
    P.layer((g) => { g.fillStyle = trim; D.rect(g, box.x0 - 0.1, cy - 0.32, box.w + 0.2, 0.14); }, trim, { lip: 0.6 });
    for (let k = 0; k < cols; k++) {
      const cx = box.x0 + box.w * (k + 0.5) / cols;
      P.layer((g) => { g.fillStyle = trim; g.beginPath(); g.moveTo(cx - 0.36, cy - 0.12); g.lineTo(cx - 0.36, cy + 0.45); g.quadraticCurveTo(cx - 0.36, cy + 0.85, cx, cy + 0.98); g.quadraticCurveTo(cx + 0.36, cy + 0.85, cx + 0.36, cy + 0.45); g.lineTo(cx + 0.36, cy - 0.12); g.fill(); }, trim, { lip: 0.7 });
      P.layer((g) => { g.fillStyle = deep; g.beginPath(); g.moveTo(cx - 0.24, cy - 0.04); g.lineTo(cx - 0.24, cy + 0.42); g.quadraticCurveTo(cx - 0.24, cy + 0.72, cx, cy + 0.82); g.quadraticCurveTo(cx + 0.24, cy + 0.72, cx + 0.24, cy + 0.42); g.lineTo(cx + 0.24, cy - 0.04); g.fill(); }, deep, { lip: 0.3 });
      if (r() < 0.3) { P.layer((g) => { g.fillStyle = '#ffc860'; D.rect(g, cx - 0.16, cy + 0.02, 0.32, 0.5, 0.1); }, '#ffc860', { lip: 0 }); P.glow((g) => { g.fillStyle = '#fff'; D.rect(g, cx - 0.16, cy + 0.02, 0.32, 0.5, 0.1); }); }
    }
  }
  if (box.w > 3 && floors > 1) {   // a jharokha: a bay balcony on carved brackets with a little cusped roof
    const bx = box.x0 + box.w * (0.3 + r() * 0.4), by = 1.55 + 1.45 * Math.floor(r() * (floors - 1));
    P.layer((g) => { g.fillStyle = C.cream; D.rect(g, bx - 0.65, by - 0.3, 1.3, 1.25, 0.06); g.beginPath(); g.moveTo(bx - 0.8, by + 0.95); g.quadraticCurveTo(bx, by + 1.6, bx + 0.8, by + 0.95); g.fill(); }, C.cream, { lip: 0.9, shadow: 1.3 });
    P.layer((g) => { g.fillStyle = deep; for (const dx of [-0.32, 0.32]) D.rect(g, bx + dx - 0.16, by, 0.32, 0.65, 0.12); }, deep, { lip: 0.3 });
    P.layer((g) => { g.fillStyle = C.vermilion; D.rect(g, bx - 0.68, by - 0.36, 1.36, 0.12); }, C.vermilion, { lip: 0.5 });
  }
  P.layer((g) => { g.fillStyle = trim; D.rect(g, box.x0 - 0.1, box.h - 0.42, box.w + 0.2, 0.3); for (let x = box.x0 + 0.15; x < box.x1 - 0.1; x += 0.5) D.rect(g, x, box.h - 0.2, 0.24, 0.2); }, trim, { lip: 0.8 });
  P.innerShade(P2.shade(wall, -0.55), { alpha: 0.22, blurPx: 10 });
};
const paintTerrace = (wall, seed) => (P) => {
  const { box } = P, r = P2.rng(seed);
  P.gradient(P2.mix(wall, C.cream, 0.35), P2.mix(wall, C.cream, 0.1), 0.5); P.felt(0.6);
  P.layer((g) => { g.fillStyle = P2.mix(wall, C.cream, 0.55); D.rect(g, box.x0 + 0.15, box.y0 + 0.15, box.w - 0.3, box.h - 0.3, 0.05); }, wall, { lip: 0.6 });   // the parapet's inner line
  if (r() < 0.3) P.layer((g) => { g.fillStyle = '#7a8a98'; D.rect(g, box.x0 + box.w * (0.2 + r() * 0.4), box.y0 + box.h * (0.25 + r() * 0.3), 0.6, 0.5, 0.08); }, '#7a8a98', { lip: 0.6 });   // a water tank
  P.layer((g) => { g.fillStyle = [C.vermilion, C.marigold, '#3f7aa8'][Math.floor(r() * 3)]; D.rect(g, box.x0 + 0.3, box.y0 + box.h * 0.6, box.w * 0.5, 0.18); }, C.vermilion, { lip: 0.6 });   // washing on a line
  P.innerShade(P2.shade(wall, -0.5), { alpha: 0.2, blurPx: 8 });
};
// a temple's base: washed walls, a doorway with a lamp, a carved band
const paintTempleBase = (wall) => (P) => {
  const { box } = P, cx = (box.x0 + box.x1) / 2;
  P.gradient(P2.shade(wall, 0.06), P2.shade(wall, -0.12), 0.5); P.felt(0.6);
  P.layer((g) => { g.fillStyle = C.vermilion; D.rect(g, box.x0 - 0.1, box.h - 0.5, box.w + 0.2, 0.22); }, C.vermilion, { lip: 0.6 });
  P.layer((g) => { g.fillStyle = C.marigold; for (let x = box.x0 + 0.2; x < box.x1; x += 0.36) D.ell(g, x, box.h - 0.66, 0.1, 0.12); }, C.marigold, { lip: 0.5 });   // a marigold garland
  P.layer((g) => { g.fillStyle = '#4a2a18'; g.beginPath(); g.moveTo(cx - 0.42, 0); g.lineTo(cx - 0.42, 1.1); g.arc(cx, 1.1, 0.42, Math.PI, 0); g.lineTo(cx + 0.42, 0); g.fill(); }, '#4a2a18', { lip: 0.4 });
  P.glow((g) => { g.fillStyle = '#fff'; D.ell(g, cx, 0.6, 0.12, 0.18); });
  P.innerShade('#4a2a14', { alpha: 0.22, blurPx: 8 });
};
// the shikhara: a curved Nagara tower with small spires on its shoulders, an amalaka, a kalash and a saffron flag
const shikharaPts = (s) => P2.fromDrawing((g) => {
  const tower = (cx, w, h) => { g.beginPath(); g.moveTo(cx - w / 2, 0); g.bezierCurveTo(cx - w / 2, h * 0.55, cx - w * 0.3, h * 0.92, cx - w * 0.14, h); g.lineTo(cx + w * 0.14, h); g.bezierCurveTo(cx + w * 0.3, h * 0.92, cx + w / 2, h * 0.55, cx + w / 2, 0); g.fill(); };
  tower(0, 2.7 * s, 4.4 * s); tower(-0.95 * s, 1.0 * s, 2.3 * s); tower(0.95 * s, 1.0 * s, 2.3 * s);
  D.ell(g, 0, 4.48 * s, 0.6 * s, 0.2 * s); D.ell(g, 0, 4.82 * s, 0.24 * s, 0.26 * s);
  D.rect(g, -0.05 * s, 4.9 * s, 0.11 * s, 1.05 * s); D.poly(g, [[0.03 * s, 5.95 * s], [0.95 * s, 5.6 * s], [0.03 * s, 5.25 * s]]);
}, { w: 3.0 * s, h: 6.1 * s, name: 'shikhara' });
const paintShikhara = (col) => (P) => {
  const { box } = P, lite = P2.mix(col, C.cream, 0.4);
  P.gradient(P2.shade(col, 0.1), P2.shade(col, -0.14), 0.35); P.felt(0.6);
  P.layer((g) => { g.fillStyle = P2.shade(col, -0.16); for (const dx of [-0.3, 0.3]) D.rect(g, box.w * dx - box.w * 0.05, 0, box.w * 0.1, box.h * 0.6); }, col, { lip: 0.4 });   // the side ribs
  P.layer((g) => { g.fillStyle = lite; D.rect(g, -box.w * 0.09, 0, box.w * 0.18, box.h * 0.71); }, lite, { lip: 0.8 });   // the central rib
  for (let k = 0; k < 6; k++) { const y = box.h * (0.08 + k * 0.11); P.layer((g) => { g.fillStyle = k % 2 ? lite : P2.shade(col, 0.12); D.rect(g, box.x0, y, box.w, box.h * 0.025); }, col, { lip: 0.6, shadow: 0.6 }); }
  P.layer((g) => { g.fillStyle = '#e8b840'; D.ell(g, 0, box.h * 0.79, box.w * 0.08, box.h * 0.045); }, '#e8b840', { lip: 0.7 });       // the gold kalash
  P.layer((g) => { g.fillStyle = C.saffron; D.poly(g, [[box.w * 0.02, box.h * 0.97], [box.w * 0.3, box.h * 0.92], [box.w * 0.02, box.h * 0.86]]); }, C.saffron, { lip: 0.7 });
  P.innerShade('#4a2412', { alpha: 0.26, blurPx: 8 });
};
// a small domed chhatri for a rooftop
const chhatriPts = (s = 1) => P2.fromDrawing((g) => { D.rect(g, -0.7 * s, 0, 1.4 * s, 0.25 * s); D.rect(g, -0.62 * s, 0, 0.2 * s, 1.1 * s); D.rect(g, 0.42 * s, 0, 0.2 * s, 1.1 * s); D.rect(g, -0.8 * s, 1.05 * s, 1.6 * s, 0.22 * s); D.ell(g, 0, 1.3 * s, 0.62 * s, 0.6 * s); D.rect(g, -0.05 * s, 1.8 * s, 0.1 * s, 0.4 * s); }, { w: 1.8 * s, h: 2.3 * s, name: 'chhatri' });
const paintChhatri = (col) => (P) => { const { box } = P; P.gradient(P2.shade(col, 0.08), P2.shade(col, -0.12), 0.5); P.felt(0.4); P.layer((g) => { g.fillStyle = P2.shade(col, -0.1); D.ell(g, 0, box.h * 0.56, box.w * 0.33, box.h * 0.24); }, col, { lip: 0.7 }); P.layer((g) => { g.fillStyle = '#e0b040'; D.rect(g, -0.06, box.h * 0.8, 0.12, box.h * 0.2); }, '#e0b040', { lip: 0.6 }); P.innerShade('#5a3a2a', { alpha: 0.2, blurPx: 6 }); };

// ---- the kinds -----------------------------------------------------------------------------------------------------
const PEOPLE = [['#e4803a', '#f2e4c8'], ['#c8406a', '#e8b840'], ['#3f8a6a', '#e4803a'], ['#f2e8d4', '#e4803a'], ['#d8a020', '#c43c28'], ['#6a5aa0', '#f0a024']];
const K = {
  // a wooden river boat seen side on (bow toward the ghat), painted strakes, some with a bench canopy or a boatman
  boat: (r) => { const hull = ['#7a4e2c', '#3f6f8f', '#8a3a2a', '#4f7a4a', '#9a6a3a'][Math.floor(r() * 5)], band = [C.marigold, C.cream, '#d8c040', C.vermilion][Math.floor(r() * 4)], canopy = r() < 0.4, man = !canopy && r() < 0.6; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(hull); D.poly(g, [[-2.5, 0.75], [2.7, 0.95], [2.1, 0.1], [-2.0, 0.05]]);
    g.fillStyle = ink(band); D.poly(g, [[-2.35, 0.62], [2.55, 0.8], [2.45, 0.66], [-2.3, 0.48]]);
    g.fillStyle = ink(P2.shade(hull, -0.3), 'print'); for (let k = 0; k < 6; k++) D.rect(g, -1.7 + k * 0.62, 0.22, 0.1, 0.24);
    if (canopy) { g.fillStyle = ink(C.wood); D.rect(g, -1.3, 0.7, 0.12, 1.0); D.rect(g, 0.9, 0.75, 0.12, 1.0); g.fillStyle = ink(r() < 0.5 ? C.saffron : '#d9939a'); D.poly(g, [[-1.55, 1.65], [1.2, 1.7], [1.05, 2.05], [-1.4, 2.0]]); g.fillStyle = ink(C.cream, 'print'); for (let k = 0; k < 5; k++) D.ell(g, -1.2 + k * 0.55, 1.7, 0.08, 0.08); }
    if (man) { g.fillStyle = ink('#f2e8d4'); D.poly(g, [[0.9, 0.7], [1.5, 0.7], [1.4, 1.6], [1.0, 1.6]]); g.fillStyle = ink('#9a6040'); D.ell(g, 1.2, 1.8, 0.2, 0.22); g.fillStyle = ink(C.wood); D.poly(g, [[0.7, 1.2], [0.82, 1.3], [-0.4, -0.05], [-0.55, 0.0]]); }
  }, { w: 5.6, h: 2.3, name: 'boat' }); },
  // pilgrims, bathers, a sadhu, women in saris
  person: (r) => { const [a, b] = PEOPLE[Math.floor(r() * PEOPLE.length)], sadhu = r() < 0.2; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(a); D.poly(g, [[-0.36, 0], [0.36, 0], [0.27, 1.25], [-0.27, 1.25]]);
    g.fillStyle = ink(b); D.poly(g, [[-0.3, 1.25], [0.32, 1.25], [0.36, 0.55], [-0.4, 0.35]]);
    g.fillStyle = ink('#9a6040'); D.ell(g, 0, 1.47, 0.21, 0.23);
    if (sadhu) { g.fillStyle = ink('#ece6da'); D.ell(g, 0, 1.3, 0.18, 0.16); g.fillStyle = ink('#3a2a22'); D.ell(g, 0, 1.7, 0.2, 0.14); }
    else { g.fillStyle = ink(a); D.ell(g, 0, 1.58, 0.22, 0.14); }
    g.fillStyle = ink(C.marigold, 'print'); for (let k = 0; k < 5; k++) D.ell(g, -0.16 + k * 0.08, 1.12 - Math.sin(k / 4 * Math.PI) * 0.12, 0.05, 0.05);
  }, { w: 1.0, h: 1.95, name: 'person' }); },
  // an aarti platform: a wooden takhat with a tiered brass lamp and a conch blower
  aarti: (r) => { const lamp = r() < 0.5; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.wood); D.rect(g, -1.1, 0, 0.16, 0.55); D.rect(g, 0.94, 0, 0.16, 0.55); D.rect(g, -1.2, 0.5, 2.4, 0.2);
    g.fillStyle = ink(C.vermilion); D.rect(g, -1.15, 0.58, 2.3, 0.1);
    g.fillStyle = ink('#f2e8d4'); D.poly(g, [[-0.32, 0.7], [0.32, 0.7], [0.26, 1.8], [-0.26, 1.8]]); g.fillStyle = ink(C.saffron); D.poly(g, [[-0.3, 1.8], [0.3, 1.8], [0.3, 1.2], [-0.34, 1.0]]);
    g.fillStyle = ink('#9a6040'); D.ell(g, 0, 2.02, 0.2, 0.22);
    if (lamp) { g.fillStyle = ink('#c9962e'); D.rect(g, 0.3, 1.6, 0.8, 0.08); D.rect(g, 0.66, 1.0, 0.1, 1.2); for (let k = 0; k < 3; k++) { g.fillStyle = ink('#c9962e'); D.rect(g, 0.38 + k * 0.06, 2.1 + k * 0.3, 0.64 - k * 0.12, 0.08); g.fillStyle = ink('#ffcf6a'); for (let q = 0; q < 3 - k; q++) D.ell(g, 0.48 + k * 0.06 + q * 0.22, 2.3 + k * 0.3, 0.06, 0.12); } }
    else { g.fillStyle = ink(C.cream); D.ell(g, 0.45, 1.75, 0.3, 0.16, 0.4); }
  }, { w: 2.6, h: 3.2, name: 'aarti' }); },
  diyas: (r) => { const n = 4 + Math.floor(r() * 3); return P2.drawnPiece((g, ink) => { g.fillStyle = ink('#c89a5a'); D.ell(g, 0, 0.16, n * 0.22, 0.14); for (let k = 0; k < n; k++) { const x = (k - (n - 1) / 2) * 0.4; g.fillStyle = ink('#a8562a'); D.ell(g, x, 0.2, 0.17, 0.12); g.fillStyle = ink('#ffcf6a'); D.ell(g, x, 0.4, 0.07, 0.14); g.fillStyle = ink(C.marigold, 'print'); D.ell(g, x + 0.2, 0.08, 0.06, 0.06); } }, { w: n * 0.5 + 0.4, h: 0.8, name: 'diyas' }); },
  mango: (r) => { const h = 5.4 + r() * 1.3, w = h * (0.92 + r() * 0.1); return [P2.roughen(crownOutline(r, { w, h, trunk: 0.24, tw: w * 0.14, lobes: 9, depth: 0.08 }), r), (P) => {
    const { box } = P, top = box.y1, trunkTop = box.h * 0.24, pr = P.r;
    P.gradient(P2.shade(C.mango, 0.14), P2.shade(C.mango, -0.16), 0.6); P.felt(0.9);
    const T = box.w * 0.12, sy = trunkTop + box.h * 0.1;
    P.layer((g) => { P2.fillLimb(g, 0, -0.2, 0, sy * 0.6, 0, sy, T, T * 0.6); for (let i = 0; i < 5; i++) { const a = (i / 4 - 0.5) * 2, ex = Math.sin(a) * box.w * 0.34, ey = sy + Math.cos(a) * (top - sy) * 0.55; P2.fillLimb(g, 0, sy, ex * 0.3, sy + (ey - sy) * 0.7, ex, ey, T * 0.32, T * 0.1); } }, '#5a3a24', { lip: 0.8 });
    const ry = (top - trunkTop) / 2, cy = trunkTop + ry, lv = [];
    for (let guard = 0; lv.length < 22 && guard < 600; guard++) { const a = pr() * 6.28, rr = Math.sqrt(pr()) * 0.86, x = Math.cos(a) * box.w * 0.45 * rr, y = cy + Math.sin(a) * ry * rr; if (lv.some(([qx, qy]) => Math.hypot(qx - x, qy - y) < box.w * 0.12)) continue; lv.push([x, y, pr() * 6.28]); }
    P.layer((g) => lv.forEach(([x, y, a], i) => { g.fillStyle = i % 3 ? '#7a9a3a' : C.mangoLight; P2.fillLeaf(g, x, y, box.w * 0.16, a, 0.28); }), C.mango, { lip: 0.7, depth: 0.85 });
    P.layer((g) => lv.forEach(([x, y], i) => { if (i % 3) return; g.fillStyle = i % 2 ? '#efb23a' : '#e08a3a'; D.ell(g, x + 0.1, y - 0.25, box.w * 0.045, box.w * 0.06, 0.3); }), '#efb23a', { lip: 0.6 });
    P.innerShade('#2a2a10', { alpha: 0.3, blurPx: 10 });
  }]; },
  cypress: (r) => { const h = 4.4 + r() * 0.9; return [P2.roughen(flameOutline(r, { w: h * 0.26, h, tw: 0.3 }), r), (P) => {
    P.gradient(P2.shade(C.cypress, 0.16), P2.shade(C.cypress, -0.12), 0.5); P.felt(0.7);
    P.layer((g) => { const { box } = P; for (let k = 0; k < 7; k++) { g.fillStyle = k % 2 ? P2.shade(C.cypress, 0.22) : '#7a8a3a'; P2.fillLeaf(g, (k % 2 ? 0.12 : -0.12) * box.w, box.h * (0.2 + k * 0.1), box.w * 0.5, Math.PI / 2, 0.3); } }, C.cypress, { lip: 0.6 });
    P.innerShade('#142010', { alpha: 0.3, blurPx: 6 });
  }]; },
  kans: (r) => [P2.shape.mound(r, { w: 2.0 + r() * 0.6, h: 1.8 + r() * 0.5, lobes: 7, depth: 0.5 }), (P) => { P.gradient('#b8a870', '#9a8a58', 0.5); P.layer((g) => { g.fillStyle = C.kans; for (let k = 0; k < 6; k++) P2.fillLeaf(g, P.box.x0 + P.box.w * (0.12 + k * 0.15), P.box.h * 0.6, P.box.h * 0.5, Math.PI / 2 + (k - 2.5) * 0.2, 0.24); }, C.kans, { lip: 0.6 }); P.innerShade('#4a3a18', { alpha: 0.25, blurPx: 5 }); }],
  cow: (r) => { const c = r() < 0.6 ? '#f2ece0' : '#c8a07a'; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(P2.shade(c, -0.12)); for (const x of [-0.75, -0.48, 0.5, 0.76]) D.rect(g, x - 0.1, 0, 0.2, 0.72, 0.06);
    g.fillStyle = ink(c); D.ell(g, 0, 0.98, 1.0, 0.42); D.ell(g, -0.25, 1.32, 0.3, 0.16); D.ell(g, 1.05, 1.12, 0.3, 0.26);
    D.poly(g, [[0.98, 1.3], [0.85, 1.62], [0.95, 1.62], [1.08, 1.34]]); D.poly(g, [[1.18, 1.3], [1.3, 1.62], [1.4, 1.6], [1.25, 1.3]]);
    g.fillStyle = ink(C.marigold); for (let k = 0; k < 6; k++) D.ell(g, 0.7 + k * 0.07, 0.78 + Math.sin(k) * 0.05 + k * 0.05, 0.08, 0.08);
    g.fillStyle = ink(C.ink, 'print'); D.ell(g, 1.12, 1.16, 0.04, 0.04);
    g.fillStyle = ink(P2.shade(c, -0.12)); D.poly(g, [[-0.98, 1.05], [-1.2, 0.5], [-1.1, 0.48], [-0.9, 0.9]]);
  }, { w: 2.9, h: 1.75, name: 'cow' }); },
  // a flower stall: marigold heaps under a striped awning
  stall: (r) => { const aw = [C.vermilion, '#3f7aa8', C.saffron][Math.floor(r() * 3)]; return P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.wood); D.rect(g, -1.2, 0, 0.12, 2.1); D.rect(g, 1.08, 0, 0.12, 2.1);
    g.fillStyle = ink('#a07a48'); D.rect(g, -1.25, 0.4, 2.5, 0.5, 0.05);
    g.fillStyle = ink(C.marigold); for (let k = 0; k < 8; k++) D.ell(g, -1.0 + k * 0.28, 1.0 + (k % 2) * 0.1, 0.18, 0.16);
    g.fillStyle = ink('#e8cd3a'); for (let k = 0; k < 5; k++) D.ell(g, -0.8 + k * 0.4, 1.2, 0.14, 0.12);
    g.fillStyle = ink(aw); D.poly(g, [[-1.5, 2.0], [1.5, 2.0], [1.25, 2.55], [-1.25, 2.55]]);
    g.fillStyle = ink(C.cream, 'print'); for (let k = 0; k < 5; k++) D.rect(g, -1.3 + k * 0.6, 2.05, 0.28, 0.45);
  }, { w: 3.2, h: 2.7, name: 'flower stall' }); },
  mustard: (r) => { const w = 2.4 + r() * 0.6; return [P2.roughen(mound(r, w, 1.5 + r() * 0.3, 6, 0.3), r), (P) => {
    const { box, r: pr } = P;
    P.gradient('#8aa04a', '#6a8238', 0.5); P.felt(0.6);
    P.layer((g) => { g.fillStyle = '#9ab452'; for (let k = 0; k < 6; k++) P2.fillLeaf(g, box.x0 + box.w * (0.12 + k * 0.15), box.h * 0.35, box.h * 0.5, Math.PI / 2 + (k - 2.5) * 0.25, 0.3); }, '#9ab452', { lip: 0.6 });
    P.layer((g) => { for (let k = 0; k < 14; k++) { g.fillStyle = k % 3 ? C.mustard : '#f2d860'; D.ell(g, box.x0 + box.w * (0.1 + pr() * 0.8), box.h * (0.55 + pr() * 0.35), 0.2, 0.17); } }, C.mustard, { lip: 0.7 });
    P.innerShade('#2a3010', { alpha: 0.25, blurPx: 6 });
  }]; },
};

// a cane chhatri umbrella: a bamboo pole card and a broad woven canopy disc tilted up toward the camera, so from above
// it reads as the round umbrellas of the ghats
function umbrellaKit(W) {
  const { H } = W;
  return [0, 1, 2, 3].map((i) => {
    const r = P2.rng(2900 + i * 17), h = 3.0 + r() * 0.5, R = 1.4 + r() * 0.25, cloth = [C.saffron, C.vermilion, '#3f7aa8', C.marigold][i];
    const pole = P2.fromDrawing((g) => { D.rect(g, -0.12, 0, 0.24, h); D.rect(g, -0.3, 0, 0.6, 0.2); g.beginPath(); g.moveTo(-R, h - 0.42); g.quadraticCurveTo(0, h + 0.5, R, h - 0.42); g.lineTo(R - 0.25, h - 0.6); g.quadraticCurveTo(0, h - 0.05, -R + 0.25, h - 0.6); g.closePath(); g.fill(); }, { w: 2 * R + 0.3, h: h + 0.4, name: 'umbrella pole' });
    const disc = []; for (let k = 0; k < 28; k++) { const a = k / 28 * Math.PI * 2, rr = R * (1 + 0.04 * Math.cos(a * 14)); disc.push([Math.cos(a) * rr, Math.sin(a) * rr + R]); }
    const polePaint = (P) => { P.gradient('#9a7a4a', '#6a4e2c', 0.5); P.layer((g) => { g.fillStyle = '#c8a868'; for (let y = 0.6; y < h - 0.6; y += 0.7) D.rect(g, -0.13, y, 0.26, 0.08); }, '#c8a868', { lip: 0.4 }); P.layer((g) => { g.fillStyle = cloth; g.beginPath(); g.moveTo(-R, h - 0.42); g.quadraticCurveTo(0, h + 0.1, R, h - 0.42); g.lineTo(R - 0.25, h - 0.6); g.quadraticCurveTo(0, h - 0.2, -R + 0.25, h - 0.6); g.closePath(); g.fill(); }, cloth, { lip: 0.6 }); };
    const canPaint = (P) => {
      P.gradient('#e6d2a0', '#c8aa72', 0.4); P.felt(0.6);
      for (const [k, c] of [[0.86, '#d4b880'], [0.6, '#e8d6a8'], [0.36, '#d0b27a']]) P.layer((g) => { g.fillStyle = c; D.ell(g, 0, R, R * k, R * k); }, c, { lip: 0.6, shadow: 0.7 });
      P.layer((g) => { g.fillStyle = cloth; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2 + i; D.ell(g, Math.cos(a) * R * 0.74, R + Math.sin(a) * R * 0.74, R * 0.09, R * 0.09); } }, cloth, { lip: 0.6 });
      P.layer((g) => { g.fillStyle = C.marigold; D.ell(g, 0, R, R * 0.12, R * 0.12); }, C.marigold, { lip: 0.6 });
      P.innerShade('#5a3a18', { alpha: 0.18, blurPx: 8 });
    };
    return { h, R, pole, disc, pm: H.printed(pole, polePaint), cm: H.printed(disc, canPaint) };
  });
}
function umbrella(W, U, x, z, r, scale = 1) {
  const { THREE } = W.H, u = U[Math.floor(r() * U.length)], g = new THREE.Group();
  g.add(W.card(u.pole, null, 1, { materials: u.pm }));
  const c = W.card(u.disc, null, 2, { materials: u.cm, folds: [] });
  c.position.set(0, u.h - 0.1, -u.R); c.rotation.x = -Math.PI / 2 + 0.05; g.add(c);
  g.scale.setScalar(scale);
  return W.node(g, x, z, { height: (u.h + 0.6) * scale, yaw: W.yawFor(x, z) });
}

// ---- the ground ------------------------------------------------------------------------------------------------------
function paintGround(t, W, span) {
  const { g, ppu, X, Z, rnd, torn, water, band, drifts } = t, z0 = span.zFar - 4, z1 = span.zNear + 4;
  const g0 = ROUTE.zGhat0 + 3, g1 = ROUTE.zGhat1 - 3;
  // the city behind the ghats: dusty lanes between the house plots
  torn(band((z) => bankL(W, z) - 15, () => 9, g1, g0), C.cityGround, 'rgba(255,240,214,0.5)');
  // the ghats' stone apron under the step tiers (the gaps between ghats show it)
  torn(band((z) => bankL(W, z) - 3.4, () => 3.7, g1 - 1, g0 + 1), C.stone, 'rgba(255,240,214,0.6)');
  // the far bank's pale sand flats, ripple marks
  torn(band((z) => bankR(W, z) + 5, () => 5.5, -356, z1), C.sand, 'rgba(255,248,230,0.6)');
  // mustard fields: on the far right beyond the sand, and between the lane and the swung river in Agra
  for (let k = 0; k < 10; k++) {
    const agra = k >= 5, z = agra ? -358 - (k - 5) * 6 - rnd() * 2 : z1 - 10 - k * 8;
    const x = agra ? W.laneX(z) - 6.5 - rnd() * 3 : bankR(W, z) + 15 + rnd() * 6, w = 5 + rnd() * 3, d = 4 + rnd() * 1.5, a = (rnd() - 0.5) * 0.4;
    const ca = Math.cos(a), sa = Math.sin(a), at = (u, v) => [x + u * ca - v * sa, z + u * sa + v * ca];
    torn([[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([u, v]) => at(u, v)), P2.rgba(k % 3 === 1 ? '#c9b86a' : C.mustard, 0.8));
    g.save(); g.translate(X(x), Z(z)); g.rotate(a); g.strokeStyle = P2.rgba('#8a9a48', 0.5); g.lineWidth = 0.2 * ppu;
    for (let v = -d / 2 + 0.5; v < d / 2 - 0.3; v += 0.7) { g.beginPath(); g.moveTo((-w / 2 + 0.4) * ppu, v * ppu); g.lineTo((w / 2 - 0.4) * ppu, v * ppu); g.stroke(); }
    g.restore();
  }
  // Rumi Darwaza's paved forecourt
  { const x = bankR(W, ROUTE.rumiZ) + 7.2, z = ROUTE.rumiZ; torn([[x - 7, z + 4.5], [x + 7, z + 4.5], [x + 6.5, z - 2], [x - 6.5, z - 2]], '#e2c896', 'rgba(255,246,226,0.6)'); }
  // the Taj's charbagh: a red sandstone enclosure, four lawn quarters, raised paths, the long channel and the cross channel
  {
    const tz = ROUTE.tajZ, tx = W.laneX(tz) + ROUTE.tajDx, n0 = tz + 18.5, n1 = tz + 5.5, half = 6.4;
    torn([[tx - half - 0.8, n0 + 0.8], [tx + half + 0.8, n0 + 0.8], [tx + half + 0.8, tz - 6.5], [tx - half - 0.8, tz - 6.5]], '#c8806a', 'rgba(255,236,220,0.6)');
    for (const [a, b] of [[n0, (n0 + n1) / 2 + 0.6], [(n0 + n1) / 2 - 0.6, n1]]) for (const s of [-1, 1]) {
      const xa = tx + s * 1.1, xb = tx + s * half;
      torn([[Math.min(xa, xb), a], [Math.max(xa, xb), a], [Math.max(xa, xb), b], [Math.min(xa, xb), b]], C.lawn, 'rgba(240,236,200,0.55)');
      g.strokeStyle = P2.rgba('#7f8a4a', 0.45); g.lineWidth = 0.18 * ppu;   // mown stripes
      for (let zz = b + 0.6; zz < a - 0.3; zz += 0.9) { g.beginPath(); g.moveTo(X(Math.min(xa, xb) + 0.3), Z(zz)); g.lineTo(X(Math.max(xa, xb) - 0.3), Z(zz)); g.stroke(); }
    }
    water([[tx - 0.55, n0], [tx + 0.55, n0], [tx + 0.55, n1 - 0.4], [tx - 0.55, n1 - 0.4]], { colors: ['#8fb0b4', '#6f979c'], rim: null, edge: 'cut', marks: 'ripples', flow: Math.PI / 2, markColor: 'rgba(255,224,160,0.8)' });
    const mz = (n0 + n1) / 2;
    water([[tx - half + 0.4, mz + 0.35], [tx + half - 0.4, mz + 0.35], [tx + half - 0.4, mz - 0.35], [tx - half + 0.4, mz - 0.35]], { colors: ['#8fb0b4', '#6f979c'], rim: null, edge: 'cut', marks: 'none' });
    water([[tx - 1.4, mz + 1.4], [tx + 1.4, mz + 1.4], [tx + 1.4, mz - 1.4], [tx - 1.4, mz - 1.4]], { colors: ['#9cc0c2', '#7aa4a8'], rim: '#f2e8da', edge: 'cut', marks: 'none' });   // the marble lotus tank
  }
  // the dusty approach track the plane follows once the river has swung away
  torn(band(W.laneX, (z) => 1.4 + Math.sin(z * 0.37) * 0.15, z0, -350), '#ecd6aa', 'rgba(255,246,226,0.6)');
  // the Ganga: a golden sand rim, the water, a deep channel, gold ripples
  const L = [], R = [], Lr = [], Rr = [], Dp = [], Dq = [];
  for (let z = z1; z >= z0; z -= 0.8) { L.push([bankL(W, z), z]); R.push([bankR(W, z), z]); Lr.push([bankL(W, z) - 0.6, z]); Rr.push([bankR(W, z) + 0.7, z]); Dp.push([rc(W, z) - 1.8, z]); Dq.push([rc(W, z) + 2.0, z]); }
  water([...L, ...R.reverse()], { colors: [C.river, C.riverDeep], rim: '#e6c88a', rimPts: [...Lr, ...Rr.reverse()], deepPts: [...Dp, ...Dq.reverse()], flow: Math.PI / 2, markColor: 'rgba(255,214,140,0.85)', density: 0.55 });
  // the ghats' reflections: broken vertical strokes in the havelis' colours, and a wide path of gold glints
  for (let k = 0; k < 420; k++) {
    const z = ROUTE.zGhat1 + rnd() * (ROUTE.zGhat0 - ROUTE.zGhat1 + 4), x = bankL(W, z) + 0.3 + rnd() * 2.8;
    g.strokeStyle = P2.rgba(C.haveli[Math.floor(rnd() * C.haveli.length)], 0.55); g.lineWidth = (0.16 + rnd() * 0.12) * ppu;
    const l = (0.3 + rnd() * 0.6) * ppu; g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.lineTo(X(x) + l / 2, Z(z)); g.stroke();
  }
  for (let k = 0; k < 360; k++) {
    const z = z0 + rnd() * (z1 - z0), x = rc(W, z) + (rnd() - 0.6) * hw(z) * 1.6, l = (0.4 + rnd() * 1.0) * ppu;
    if (x < bankL(W, z) + 0.3 || x > bankR(W, z) - 0.3) continue;
    g.strokeStyle = P2.rgba(rnd() < 0.7 ? C.gold : '#fff0c8', 0.85); g.lineWidth = 0.13 * ppu; g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.lineTo(X(x) + l / 2, Z(z)); g.stroke();
  }
  // marigold petals near the ghats, sand ripples and dry grass ticks elsewhere, never on the water
  drifts((px, py) => {
    const x = W.H.bounds.x0 + px / ppu, z = W.H.bounds.z0 + py / ppu; if (x > bankL(W, z) - 0.6 && x < bankR(W, z) + 0.7) return;
    const c = rnd();
    if (c < 0.3 && x < bankL(W, z)) { g.fillStyle = P2.rgba(c < 0.15 ? C.marigold : '#f4c040', 0.85); g.beginPath(); g.arc(px, py, 1.7, 0, 7); g.fill(); }
    else { g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#b89a62' : P2.shade(C.ground, -0.2), 0.55); g.lineWidth = 1.6; g.beginPath(); g.moveTo(px, py); g.lineTo(px + (rnd() - 0.5) * 3, py - 3 - rnd() * 4); g.stroke(); }
  }, { n: 26000 });
}

// ---- the build -------------------------------------------------------------------------------------------------------
const lifeAt = { cows: [], camels: [], incense: [] };
const quad = (H, fp, o) => prismFold(fp, { center: true, paper: H.paper, ...o });

export default {
  id: 'up', name: 'Uttar Pradesh', short: 'U.P.', town: 'Agra',
  line: 'Golden hour on the Ganga: the ghats of Varanasi, Lucknow\'s Rumi Darwaza, and the Taj Mahal at the end of its garden.',
  stamp: { color: '#c8702a', svg: '<svg viewBox="0 0 20 24"><path d="M10 2.5q-.8 1.6-2.6 3Q5 7.2 5.6 10.5h8.8q.6-3.3-1.8-5Q10.8 4.1 10 2.5zM4 22V12h12v10h-3.5v-5a2.5 2.5 0 0 0-5 0v5z" fill="#f6ead2"/><path d="M1.2 22V8.5h1.5V22zM17.3 22V8.5h1.5V22z" fill="#f6ead2"/></svg>' },
  ground: C.ground, wash: C.wash,
  light: { key: '#ffd29c', ki: 3.5, dir: [-0.86, 0.44, 0.52], fill: '#c4c6e6', fi: 0.95, sky: '#fff0dc', skyG: '#9a8a78', si: 0.45, leak: '#8a5638',
    post: { haze: '#f2e2c8', shadowTint: '#3a2232', aoTint: '#4a2a2a', greenDesat: 0.05, saturation: 0.86, exposure: 0.9, contrast: 1.16 } },
  alt: 8.2,
  thread: [{ z: ROUTE.tajZ + 2, w: 9 }],
  paintGround,

  *build(W, span) {
    const { H, laneX } = W, Zn = span.zNear - 2, Zf = span.zFar + 3;
    lifeAt.cows.length = 0; lifeAt.camels.length = 0; lifeAt.incense.length = 0;
    const inSpan = (z) => z < Zn + 1 && z > Zf - 1;
    const onWater = (x, z, m = 0) => x > bankL(W, z) - 0.6 - m && x < bankR(W, z) + 0.6 + m;
    const ok = (x, z, m = 0) => inSpan(z) && !onWater(x, z, m) && W.free(x, z, m);
    const S = {}, U = umbrellaKit(W);
    for (const [k, n, cross] of [['boat', 6, false], ['person', 6, false], ['aarti', 2, false], ['diyas', 3, false], ['mango', 5, true], ['cypress', 4, true], ['kans', 4, false], ['cow', 3, false], ['stall', 3, false], ['mustard', 4, false]]) {
      S[k] = W.stamp(K[k], n, { cross, salt: 2300 + k.length * 37 + n }); yield;
    }

    // ---- VARANASI: ghat after ghat of steep stone steps on the left bank, the city stacked on top --------------------
    let gi = 0;
    for (let z = ROUTE.zGhat0; z > ROUTE.zGhat1; gi++) {
      const r = W.rng(cellSeed(gi, 7, 301)), Ls = 5.2 + r() * 1.6, zc = z - Ls / 2, yaw = -Math.atan(slopeOf((q) => bankL(W, q), zc));
      const ca = Math.cos(yaw), sa = Math.sin(yaw), at = (u, v) => [bankL(W, zc) + u * ca + v * sa, zc - u * sa + v * ca];   // u across (+ toward the water), v along (+ toward the camera)
      const tiers = 3 + (r() < 0.6 ? 1 : 0) + (r() < 0.25 ? 1 : 0), rise = 0.46, run = 1.25, head = -1.0 - tiers * run;
      for (let k = 0; k < tiers; k++) {   // tier k: from its water edge back to the head of the steps, (k + 1) risers high
        const inner = -0.15 - k * run, w = inner - head, [x, zz] = at((inner + head) / 2, 0), h = rise * (k + 1);
        const node = quad(H, [[-w / 2, 0], [w / 2, 0], [w / 2, -Ls], [-w / 2, -Ls]], { h, roof: 'flat', seed: 4000 + gi * 31 + k, print: { ...H.cardOpts(x, zz), pxPerUnit: 22 },
          paints: { wall: [paintStepWall(false), paintStepWall(true), plain(C.stone), plain(C.stone)], roof: paintTread(gi * 13 + k) } });
        W.node(node, x, zz, { height: h, yaw, solid: 0 });
      }
      { const [mx, mz] = at(head / 2, 0); W.mark(mx, mz, Ls / 2 + 0.6); }
      yield;
      // on the treads: two or three cane umbrellas, pilgrims and bathers, an aarti platform with diyas
      const nU = 2 + (r() < 0.5 ? 1 : 0);
      for (let k = 0; k < nU; k++) { const [x, zz] = at(-0.8 - (1 + r() * (tiers - 1.5)) * run, Ls * (0.35 - (k + 0.5) / nU * 0.95)); umbrella(W, U, x, zz, r, 0.85 + r() * 0.2); }
      for (let k = 0; k < 3; k++) { const [x, zz] = at(-0.3 - r() * 0.7, Ls * (0.4 - r() * 0.85)); W.place(S.person, x, zz, { scale: 0.95 + r() * 0.15, r }); }
      if (gi % 2 === 0) { const [x, zz] = at(-0.9, Ls * 0.3); W.place(S.aarti, x, zz, { r }); lifeAt.incense.push([x + 0.6, 2.4, zz]); const [dx, dz] = at(-0.25, Ls * -0.1); W.place(S.diyas, dx, dz, { r }); }
      // the boats moored bow-in along this ghat, side by side
      const nB = 5 + Math.floor(r() * 3);
      for (let k = 0; k < nB; k++) { const zz = zc + Ls * 0.45 - k * (Ls * 0.9 / nB), x = bankL(W, zz) + 1.9 + (r() - 0.5) * 0.5; W.place(S.boat, x, zz, { scale: 0.64 + r() * 0.1, sway: 0.2, r, yaw: (r() - 0.5) * 0.12 }); }
      yield;
      // the city on top: a temple with its shikhara right at the head of the steps, havelis stacked behind
      const tempCol = [C.saffron, '#c8603a', '#e0a848', C.templeWhite, '#d8704a'][gi % 5];
      if (gi % 2 === 1 || r() < 0.35) {
        const [tx, tz] = at(head - 1.9, Ls * (r() - 0.5) * 0.4), ts = 2.9 + r() * 0.4;
        const base = quad(H, [[-ts / 2, 0], [ts / 2, 0], [ts / 2, -ts], [-ts / 2, -ts]], { h: 2.1, roof: 'flat', seed: 4500 + gi * 7, print: H.cardOpts(tx, tz), paints: { wall: paintTempleBase(tempCol), roof: paintTerrace(tempCol, gi) } });
        if (base.userData.top) { const sp = crossCard(shikharaPts(1.25 + r() * 0.2), { ...H.cardOpts(tx, tz), paint: paintShikhara(tempCol === C.templeWhite ? '#e8b878' : tempCol), seed: 4600 + gi }); sp.rotation.y = 0.5; base.userData.top.add(sp); }
        const th = W.node(base, tx, tz, { height: 7.5, yaw: yaw + 0.25, solid: 1.4 }); H.glowing(th.group); W.mark(tx, tz, ts * 0.8);
      }
      const nH = 2 + (r() < 0.6 ? 1 : 0);
      for (let k = 0; k < nH; k++) {
        const w = 3.0 + r() * 1.8, d = 3.0 + r() * 0.8, h = 4.6 + r() * 4.2, wall = C.haveli[(gi * 3 + k * 5) % C.haveli.length];
        const [hx, hz] = at(head - 2.2 - d / 2 - r() * 1.4 - (k % 2) * 3.4, Ls * (0.45 - (k + 0.5) / nH));
        if (!W.free(hx, hz, 0.5)) continue;
        const node = quad(H, [[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'flat', seed: 4700 + gi * 17 + k, print: H.cardOpts(hx, hz), paints: { wall: [paintHaveli(wall, gi * 7 + k), paintHaveli(wall, gi * 7 + k + 1), plain(wall), plain(wall)], roof: paintTerrace(wall, gi + k * 3) } });
        if (node.userData.top && r() < 0.25) { const ch = crossCard(chhatriPts(1), { ...H.cardOpts(hx, hz), paint: paintChhatri(P2.mix(wall, C.cream, 0.5)), seed: 4800 + gi * 3 + k }); ch.position.set((r() - 0.5) * w * 0.4, 0, (r() - 0.5) * d * 0.3); ch.rotation.y = 0.6; node.userData.top.add(ch); }
        const nh = W.node(node, hx, hz, { height: h, yaw: yaw + (r() - 0.5) * 0.12, solid: 1.8 }); H.glowing(nh.group); W.mark(hx, hz, Math.max(w, d) * 0.6);
      }
      yield;
      z -= Ls + 0.5 + r() * 0.8;   // a narrow gali between two ghats
    }
    // boats drifting mid-river and moored on the far bank's sand
    for (let z = Zn - 2, k = 0; z > -356; z -= 4.2 + (k % 3), k++) {
      const r = W.rng(cellSeed(3, z, 303)), right = k % 2 === 1, x = right ? bankR(W, z) - 1.6 : rc(W, z) + (r() < 0.5 ? -2.6 : 2.6);
      W.place(S.boat, x, z, { scale: 0.6 + r() * 0.1, sway: 0.3, r, yaw: (r() - 0.5) * 0.5 });
    }
    yield;

    // ---- LUCKNOW'S RUMI DARWAZA on the right bank: the tall arch, the crown flaring above it, wings and turrets --------
    {
      const z = ROUTE.rumiZ, x = bankR(W, z) + 7.4, yaw = W.yawFor(x, z) * 0.5;
      const gate = P2.fromDrawing((g) => {
        D.rect(g, -3.0, 0, 6.0, 7.4);
        for (const s of [-1, 1]) { D.rect(g, s * 3.3 - 0.4, 0, 0.8, 8.5); D.ell(g, s * 3.3, 8.6, 0.42, 0.42); D.rect(g, s * 3.3 - 0.06, 8.8, 0.12, 0.55); }
        D.poly(g, [[-3.0, 7.0], [3.0, 7.0], [3.9, 9.3], [-3.9, 9.3]]);
        for (let k = 0; k < 9; k++) D.ell(g, -3.6 + k * 0.9, 9.35, 0.44, 0.44);
        D.rect(g, -1.0, 9.0, 2.0, 1.6); D.ell(g, 0, 10.6, 1.1, 0.8); D.rect(g, -0.08, 11.2, 0.16, 0.7); D.ell(g, 0, 11.95, 0.18, 0.18);
      }, { w: 8.8, h: 12.4, name: 'rumi darwaza' });
      const holeSorted = (() => { const left = []; for (let i = 0; i <= 12; i++) { const u = 1 - i / 12; left.push([-1.75 * Math.sin(u * Math.PI / 2) ** 0.55, 4.6 + 1.9 * (1 - u ** 1.6)]); } const right = left.slice(0, -1).reverse().map(([a, b]) => [-a, b]); return [[-1.75, 0.45], ...left, ...right, [1.75, 0.45]]; })();
      const front = (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(C.plaster, 0.06), P2.shade(C.plaster, -0.1), 0.4); P.felt(0.6);
        P.layer((g) => { g.fillStyle = C.buff; D.rect(g, -2.55, 0.2, 5.1, 6.9, 0.05); }, C.buff, { lip: 0.7 });
        P.layer((g) => { g.fillStyle = P2.mix(C.plaster, C.cream, 0.4); D.rect(g, -2.3, 0.25, 4.6, 6.6, 0.05); }, C.plaster, { lip: 0.8 });
        P.layer((g) => { g.fillStyle = C.buffDeep; for (let i = 0; i <= 12; i++) { const u = 1 - i / 12, xx = -1.95 * Math.sin(u * Math.PI / 2) ** 0.55, yy = 4.7 + 2.0 * (1 - u ** 1.6); D.ell(g, xx, yy, 0.22, 0.22); D.ell(g, -xx, yy, 0.22, 0.22); } D.rect(g, -2.1, 0.3, 0.32, 4.5); D.rect(g, 1.78, 0.3, 0.32, 4.5); }, C.buffDeep, { lip: 0.5 });   // the cusped arch border
        for (const s of [-1, 1]) {   // side panels: tiers of blind niches, terracotta medallions in the spandrels
          P.layer((g) => { g.fillStyle = C.buffDeep; for (let y = 0.6; y < 6.4; y += 1.45) { const xx = s * 2.7; g.beginPath(); g.moveTo(xx - 0.22, y); g.lineTo(xx - 0.22, y + 0.75); g.quadraticCurveTo(xx, y + 1.15, xx + 0.22, y + 0.75); g.lineTo(xx + 0.22, y); g.fill(); } }, C.buffDeep, { lip: 0.4 });
          P.layer((g) => { g.fillStyle = '#b8644a'; D.ell(g, s * 1.85, 6.85, 0.3, 0.3); }, '#b8644a', { lip: 0.7 });
          P.layer((g) => { g.fillStyle = P2.mix(C.plaster, C.cream, 0.5); D.rect(g, s * 3.3 - 0.3, 0, 0.6, 8.5); }, C.plaster, { lip: 0.8 });
          P.layer((g) => { g.fillStyle = C.buff; for (let y = 1; y < 8.2; y += 1.0) D.rect(g, s * 3.3 - 0.36, y, 0.72, 0.14); }, C.buff, { lip: 0.6 });
        }
        // the flaring crown: petal lobes in alternating cream and buff, a terracotta band, the kiosk on top
        P.layer((g) => { g.fillStyle = C.buff; D.poly(g, [[-3.0, 7.05], [3.0, 7.05], [3.85, 9.2], [-3.85, 9.2]]); }, C.buff, { lip: 0.7, shadow: 1.2 });
        P.layer((g) => { for (let k = 0; k < 9; k++) { g.fillStyle = k % 2 ? C.plaster : P2.mix(C.plaster, C.cream, 0.5); g.beginPath(); g.moveTo(-2.9 + k * 0.725, 7.15); g.lineTo(-3.6 + k * 0.9 - 0.3, 9.2); g.quadraticCurveTo(-3.6 + k * 0.9, 9.9, -3.6 + k * 0.9 + 0.3, 9.2); g.closePath(); g.fill(); } }, C.plaster, { lip: 0.8 });
        P.layer((g) => { g.fillStyle = '#b8644a'; D.rect(g, -3.05, 7.0, 6.1, 0.2); }, '#b8644a', { lip: 0.6 });
        P.layer((g) => { g.fillStyle = C.buff; D.rect(g, -0.95, 9.1, 1.9, 1.5); g.fillStyle = C.buffDeep; for (const dx of [-0.5, 0, 0.5]) D.rect(g, dx - 0.14, 9.3, 0.28, 0.9, 0.12); }, C.buff, { lip: 0.7 });
        P.layer((g) => { g.fillStyle = P2.mix(C.plaster, C.cream, 0.4); D.ell(g, 0, 10.6, 1.05, 0.75); }, C.plaster, { lip: 0.9 });
        P.layer((g) => { g.fillStyle = '#d8a83a'; D.rect(g, -0.08, 11.2, 0.16, 0.7); D.ell(g, 0, 11.95, 0.17, 0.17); for (const s of [-1, 1]) D.ell(g, s * 3.3, 9.05, 0.12, 0.2); }, '#d8a83a', { lip: 0.6 });
        P.marks('dab', { color: C.buffDeep, alpha: 0.2, size: 0.05, density: 0.25 }); void box; void r;
        P.innerShade('#5a3a18', { alpha: 0.2, blurPx: 10 });
      };
      const backPaint = (P) => { P.gradient(P2.shade(C.buff, -0.05), P2.shade(C.buff, -0.3), 0.6); P.felt(0.5); P.layer((g) => { g.fillStyle = P2.shade(C.buff, -0.35); D.rect(g, -1.9, 0, 3.8, 6.6); }, C.buff, { lip: 0.4 }); P.layer((g) => { g.fillStyle = '#e8d0a0'; for (let k = 0; k < 6; k++) D.ell(g, -1.2 + k * 0.48, 5.0 + Math.sin(k) * 0.2, 0.16, 0.16); }, '#e8d0a0', { lip: 0.4 }); P.innerShade('#3a2010', { alpha: 0.3, blurPx: 10 }); };
      const nx = Math.sin(yaw), nz = Math.cos(yaw);
      W.put([gate, backPaint], x - nx * 0.4, z - nz * 0.4, { yaw, scale: 0.98 });
      const fh = W.put([gate, front], x + nx * 0.6, z + nz * 0.6, { yaw, holes: [holeSorted] });
      void fh;
      yield;
      // the wings: arcaded two-storey ranges swinging forward, ending in octagonal turrets with chhatris
      for (const s of [-1, 1]) {
        const wy = yaw - s * 0.42, ww = 4.4, wd = 1.5, u = s * (3.7 + ww / 2 * Math.cos(0.42)), v = ww / 2 * Math.sin(0.42) + 0.2;
        const cxw = x + u * Math.cos(yaw) + v * Math.sin(yaw), czw = z - u * Math.sin(yaw) + v * Math.cos(yaw);
        const arcade = (P) => { const { box } = P; P.gradient(P2.shade(C.plaster, 0.05), P2.shade(C.plaster, -0.12), 0.4); P.felt(0.6);
          for (const y0 of [0.3, 2.3]) P.layer((g) => { g.fillStyle = C.buffDeep; for (let xx = box.x0 + 0.5; xx < box.x1 - 0.3; xx += 0.95) { g.beginPath(); g.moveTo(xx - 0.3, y0); g.lineTo(xx - 0.3, y0 + 1.0); g.quadraticCurveTo(xx, y0 + 1.55, xx + 0.3, y0 + 1.0); g.lineTo(xx + 0.3, y0); g.fill(); } }, C.buffDeep, { lip: 0.4 });
          P.layer((g) => { g.fillStyle = C.buff; D.rect(g, box.x0 - 0.1, 2.0, box.w + 0.2, 0.2); D.rect(g, box.x0 - 0.1, box.h - 0.35, box.w + 0.2, 0.35); }, C.buff, { lip: 0.7 });
          P.layer((g) => { g.fillStyle = '#b8644a'; for (let xx = box.x0 + 0.5; xx < box.x1 - 0.3; xx += 0.95) D.ell(g, xx, 1.75, 0.09, 0.09); }, '#b8644a', { lip: 0.5 });
          P.innerShade('#5a3a18', { alpha: 0.2, blurPx: 8 }); };
        const wing = quad(H, [[-ww / 2, 0], [ww / 2, 0], [ww / 2, -wd], [-ww / 2, -wd]], { h: 4.4, roof: 'flat', seed: 5100 + s, print: H.cardOpts(cxw, czw), paints: { wall: arcade, roof: paintTerrace(C.plaster, 5 + s) } });
        const wh = W.node(wing, cxw, czw, { height: 4.4, yaw: wy, solid: 2 }); H.glowing(wh.group);
        const tx = cxw + Math.cos(wy) * s * (ww / 2 + 0.5), tz = czw - Math.sin(wy) * s * (ww / 2 + 0.5);
        const turret = quad(H, P2.shape.ngon(8, 0.85), { h: 6.0, roof: 'flat', seed: 5150 + s, print: H.cardOpts(tx, tz), paints: { wall: (P) => { const { box } = P; P.gradient(P2.shade(C.plaster, 0.05), P2.shade(C.plaster, -0.12), 0.4); P.felt(0.5); P.layer((g) => { g.fillStyle = C.buff; for (let y = 1; y < box.h; y += 1.4) D.rect(g, box.x0 - 0.1, y, box.w + 0.2, 0.18); }, C.buff, { lip: 0.7 }); P.layer((g) => { g.fillStyle = C.buffDeep; for (let y = 1.4; y < box.h - 0.6; y += 1.4) D.rect(g, (box.x0 + box.x1) / 2 - 0.14, y, 0.28, 0.6, 0.12); }, C.buffDeep, { lip: 0.4 }); P.innerShade('#5a3a18', { alpha: 0.2, blurPx: 6 }); }, roof: paintTerrace(C.plaster, 9) } });
        if (turret.userData.top) { const ch = crossCard(chhatriPts(1.05), { ...H.cardOpts(tx, tz), paint: paintChhatri(C.plaster), seed: 5160 + s }); ch.rotation.y = 0.5; turret.userData.top.add(ch); }
        const tth = W.node(turret, tx, tz, { height: 8.4, yaw: wy, solid: 1 }); void tth;
        W.mark(cxw, czw, 3); W.mark(tx, tz, 1.4);
      }
      W.mark(x, z, 4.6);
      // a tonga and pigeons' grain sellers in the forecourt
      W.group(x + nx * 4.6 - 2.5, z + nz * 4.6, ['stall', 'person', 'cow'], S, 0.9);
      W.group(x + nx * 4.4 + 3.0, z + nz * 4.4, ['person', 'kans', 'person'], S, 0.9);
      yield;
    }

    // ---- AGRA: the charbagh and the TAJ MAHAL on its plinth, four minarets, the onion dome on its drum ----------------
    {
      const tz = ROUTE.tajZ, tx = laneX(tz) + ROUTE.tajDx, n0 = tz + 18.5, n1 = tz + 5.5, half = 6.4;
      // the cypress rows along the long channel and the lawn beds' flower borders
      for (let k = 0; k < 6; k++) for (const s of [-1, 1]) {
        const cz = n0 - 1.2 - k * 2.1; if (Math.abs(cz - (n0 + n1) / 2) < 1.2) continue;
        W.place(S.cypress, tx + s * 1.7, cz, { cross: true, scale: 0.9 + (k % 3) * 0.06, sway: 0.25, r: W.rng(k * 2 + s + 77) });
      }
      for (const s of [-1, 1]) for (const k of [0, 1]) { const cz = n0 - 2 - k * 7.5, cx = tx + s * 4.5; W.place(S.mango, cx, cz, { cross: true, scale: 0.75, sway: 0.4, r: W.rng(k + s * 9 + 90) }); }
      yield;
      // the red sandstone terrace and the white marble plinth with blind arches
      const plinthPaint = (P) => { const { box } = P; P.gradient(P2.shade(C.marble, 0.03), P2.mix(C.marble, C.marbleShade, 0.5), 0.5); P.felt(0.4);
        P.layer((g) => { g.fillStyle = C.marbleShade; for (let xx = box.x0 + 0.5; xx < box.x1 - 0.3; xx += 0.9) { g.beginPath(); g.moveTo(xx - 0.25, 0.15); g.lineTo(xx - 0.25, 0.55); g.quadraticCurveTo(xx, 0.95, xx + 0.25, 0.55); g.lineTo(xx + 0.25, 0.15); g.fill(); } }, C.marbleShade, { lip: 0.6 });
        P.layer((g) => { g.fillStyle = C.marble; D.rect(g, box.x0 - 0.1, box.h - 0.16, box.w + 0.2, 0.16); }, C.marble, { lip: 0.8 });
        P.innerShade('#6a4a4a', { alpha: 0.16, blurPx: 8 }); };
      const pave = (P) => { const { box, g } = P; P.gradient('#f4e8d6', '#e2d2c0', 0.5); P.draw(() => { for (let xx = box.x0; xx < box.x1; xx += 1.0) for (let y = box.y0; y < box.y1; y += 1.0) if (((xx + y) / 1.0 | 0) % 2) { g.fillStyle = P2.rgba(C.redstone, 0.22); g.fillRect(xx, y, 1.0, 1.0); } }); P.innerShade('#6a4a4a', { alpha: 0.14, blurPx: 8 }); };
      const red = (P) => { const { box } = P; P.gradient(P2.shade(C.redstone, 0.1), P2.shade(C.redstone, -0.12), 0.5); P.felt(0.6); P.layer((g) => { g.fillStyle = C.marble; D.rect(g, box.x0 - 0.1, box.h - 0.12, box.w + 0.2, 0.12); }, C.marble, { lip: 0.7 }); P.innerShade('#3a1408', { alpha: 0.25, blurPx: 6 }); };
      const yaw = 0.0;
      const terr = quad(H, [[-7.6, 0], [7.6, 0], [7.6, -12], [-7.6, -12]], { h: 0.5, roof: 'flat', seed: 5300, print: { ...H.cardOpts(tx, tz), pxPerUnit: 24 }, paints: { wall: red, roof: pave } });
      W.node(terr, tx, tz, { height: 0.5, yaw, solid: 0 });
      const pl = quad(H, [[-6, 0], [6, 0], [6, -10], [-6, -10]], { h: 1.3, roof: 'flat', seed: 5310, print: { ...H.cardOpts(tx, tz), pxPerUnit: 30 }, paints: { wall: plinthPaint, roof: pave } });
      W.node(pl, tx, tz, { height: 1.3, yaw, solid: 0 });
      yield;
      // the mausoleum: a chamfered square, a great pishtaq arch on each face, double niches on the chamfers
      const base = 1.3;
      const face = (big) => (P) => {
        const { box } = P, cx = (box.x0 + box.x1) / 2;
        P.gradient(P2.shade(C.marble, 0.04), P2.mix(C.marble, C.marbleShade, 0.55), 0.5); P.felt(0.35);
        if (big) {
          const w = Math.min(box.w * 0.5, 2.6), hA = box.h - base - 1.2;
          P.layer((g) => { g.fillStyle = P2.mix(C.marble, C.marbleShade, 0.25); D.rect(g, cx - w / 2 - 0.35, base, w + 0.7, hA + 0.85, 0.04); }, C.marble, { lip: 0.8 });
          P.layer((g) => { g.fillStyle = C.marbleShade; g.beginPath(); g.moveTo(cx - w / 2, base + 0.1); g.lineTo(cx - w / 2, base + hA * 0.62); g.quadraticCurveTo(cx - w / 2, base + hA * 0.92, cx, base + hA + 0.1); g.quadraticCurveTo(cx + w / 2, base + hA * 0.92, cx + w / 2, base + hA * 0.62); g.lineTo(cx + w / 2, base + 0.1); g.fill(); }, C.marbleShade, { lip: 0.6 });
          P.layer((g) => { g.fillStyle = '#b8a8a8'; D.rect(g, cx - w * 0.28, base + 0.2, w * 0.56, hA * 0.32, 0.06); D.rect(g, cx - w * 0.28, base + hA * 0.4, w * 0.56, hA * 0.22, 0.2); }, '#b8a8a8', { lip: 0.4 });
          P.layer((g) => { g.fillStyle = '#8a9a5a'; D.rect(g, cx - w / 2 - 0.3, base + hA + 0.55, w + 0.6, 0.1); g.fillStyle = C.redstone; for (let k = 0; k < 5; k++) D.ell(g, cx - w / 2 + k * w / 4, base + hA + 0.32, 0.08, 0.08); }, '#8a9a5a', { lip: 0.3 });   // pietra dura inlay band
        } else {
          for (const y0 of [base + 0.3, base + (box.h - base) * 0.5]) P.layer((g) => { const w = box.w * 0.5, hh = (box.h - base) * 0.38; g.fillStyle = C.marbleShade; g.beginPath(); g.moveTo(cx - w / 2, y0); g.lineTo(cx - w / 2, y0 + hh * 0.65); g.quadraticCurveTo(cx - w / 2, y0 + hh * 0.95, cx, y0 + hh); g.quadraticCurveTo(cx + w / 2, y0 + hh * 0.95, cx + w / 2, y0 + hh * 0.65); g.lineTo(cx + w / 2, y0); g.fill(); }, C.marbleShade, { lip: 0.6 });
        }
        P.layer((g) => { g.fillStyle = C.marble; D.rect(g, box.x0 - 0.1, box.h - 0.28, box.w + 0.2, 0.28); }, C.marble, { lip: 0.8 });
        P.innerShade('#6a4a5a', { alpha: 0.16, blurPx: 10 });
      };
      const oct = [[-2.8, 0], [2.8, 0], [4.1, -1.3], [4.1, -6.9], [2.8, -8.2], [-2.8, -8.2], [-4.1, -6.9], [-4.1, -1.3]];
      const main = quad(H, oct, { h: base + 6.0, roof: 'flat', seed: 5320, print: H.cardOpts(tx, tz), paints: { wall: [face(true), face(false)], roof: (P) => { P.gradient('#f4ead8', '#e4d4c4', 0.5); P.felt(0.3); P.innerShade('#6a4a5a', { alpha: 0.14, blurPx: 8 }); } } });
      const top = main.userData.top;
      if (top) {
        // the onion dome on its drum: five parallel slices, the bulb swelling wider than the drum, a gold finial
        const R = 2.5;
        for (let k = 0; k < 5; k++) {
          const d = (k - 2) * 0.9, s = Math.sqrt(Math.max(0.15, 1 - (d / (R + 0.3)) ** 2));
          const pts = P2.fromDrawing((g) => {
            D.rect(g, -1.75 * s, 0, 3.5 * s, 1.3);
            g.beginPath(); g.moveTo(-1.75 * s, 1.2); g.bezierCurveTo(-2.75 * s, 2.4 * s + 1.2, -1.6 * s, 3.9 * s + 1.2, -0.12, 4.6 * s + 1.2); g.lineTo(0.12, 4.6 * s + 1.2); g.bezierCurveTo(1.6 * s, 3.9 * s + 1.2, 2.75 * s, 2.4 * s + 1.2, 1.75 * s, 1.2); g.closePath(); g.fill();
            if (k === 2) { D.rect(g, -0.09, 4.4 * s + 1.2, 0.18, 1.1 * s); D.ell(g, 0, 5.6 * s + 1.2, 0.2, 0.2); }
          }, { w: 6.0, h: 7.2, name: 'taj dome' });
          const c = W.card(pts, (P) => { const { box } = P; P.gradient(P2.shade(C.marble, 0.05), P2.mix(C.marble, C.marbleShade, 0.62 - k * 0.07), 0.45); P.felt(0.35);
            P.layer((g) => { g.fillStyle = P2.mix(C.marble, C.marbleShade, 0.4); D.rect(g, -1.75 * s, 0, 3.5 * s, 1.3); }, C.marble, { lip: 0.6 });
            P.layer((g) => { g.fillStyle = C.marbleShade; for (let q = -2; q <= 2; q++) D.rect(g, q * 0.65 * s - 0.12, 0.2, 0.24, 0.8, 0.1); }, C.marbleShade, { lip: 0.4 });
            if (k === 2) P.layer((g) => { g.fillStyle = '#d9b24a'; D.rect(g, -0.09, box.y1 - 1.4 * s, 0.18, 1.2 * s); D.ell(g, 0, box.y1 - 0.22, 0.2, 0.2); }, '#d9b24a', { lip: 0.6 });
            P.innerShade('#6a4a5a', { alpha: 0.18, blurPx: 10 }); }, 5330 + k, { folds: ['bottom'] });
          c.position.set(0, 0.02, d); top.add(c);
        }
        for (const [dx, dz] of [[-3.0, 2.6], [3.0, 2.6], [-3.0, -2.6], [3.0, -2.6]]) {   // the four corner chhatris on the roof
          const ch = crossCard(chhatriPts(1.25), { ...H.cardOpts(tx, tz), paint: paintChhatri(C.marble), seed: 5340 + dx * 3 + dz }); ch.position.set(dx, 0.02, dz); ch.rotation.y = 0.6; top.add(ch);
        }
      }
      const mh = W.node(main, tx, tz, { height: 13, yaw, solid: 4 });
      H.glowing(mh.group);
      W.landmark({ x: tx, z: tz, hinge: mh, burst: [C.marble, C.marigold, C.saffron, '#d9939a', '#e8cd7c'] });
      yield;
      // the four minarets on the plinth's corners (slotted crosses): three balconies, a chhatri cap
      const minaret = P2.fromDrawing((g) => { D.poly(g, [[-0.8, 0], [0.8, 0], [0.58, 9.4], [-0.58, 9.4]]); for (const y of [3.4, 6.2, 9.0]) D.rect(g, -0.82, y, 1.64, 0.4, 0.1); D.rect(g, -0.62, 9.3, 1.24, 0.95); D.rect(g, -0.88, 10.15, 1.76, 0.24); g.beginPath(); g.moveTo(-0.95, 10.3); g.quadraticCurveTo(0, 11.8, 0.95, 10.3); g.fill(); D.rect(g, -0.08, 11.2, 0.16, 0.6); }, { w: 2.2, h: 12.0, name: 'minaret' });
      const minPaint = (P) => { const { box } = P; P.gradient(P2.shade(C.marble, 0.05), P2.mix(C.marble, C.marbleShade, 0.5), 0.5); P.felt(0.35);
        P.layer((g) => { g.fillStyle = C.marbleShade; for (let y = 1.9; y < 9.0; y += 1.4) D.rect(g, -0.62, y, 1.24, 0.12); }, C.marbleShade, { lip: 0.3 });
        P.layer((g) => { g.fillStyle = P2.mix(C.marble, C.cream, 0.4); for (const y of [3.4, 6.2, 9.0]) D.rect(g, -0.82, y, 1.64, 0.4, 0.1); }, C.marble, { lip: 0.8, shadow: 1.3 }); P.layer((g) => { g.fillStyle = C.marbleShade; for (const dx of [-0.32, 0.32]) D.rect(g, dx - 0.12, 9.4, 0.24, 0.6, 0.1); }, C.marbleShade, { lip: 0.4 });
        P.layer((g) => { g.fillStyle = '#d9b24a'; D.rect(g, -0.08, box.y1 - 0.8, 0.16, 0.8); }, '#d9b24a', { lip: 0.6 });
        P.innerShade('#6a4a5a', { alpha: 0.18, blurPx: 8 }); };
      for (const [dx, dz] of [[-5.4, 4.4], [5.4, 4.4], [-5.4, -4.4], [5.4, -4.4]]) W.put([minaret, minPaint], tx + dx, tz + dz, { cross: true, yaw: Math.atan2(W.routeX(tz) - tx, 39) + 0.55 });
      W.mark(tx, tz, 8.4); W.mark(tx, (n0 + n1) / 2, 7.2);
      yield;
    }

    // ---- the fill: mango groves and mustard on the left in Agra, kans and cattle on the sand, people everywhere -------
    const ph = [1.3, 0.6, 2.2];
    const lush = (x, z) => 0.5 + 0.28 * Math.sin(x * 0.13 + ph[0]) * Math.sin(z * 0.15 + ph[1]) + 0.16 * Math.sin(x * 0.21 - z * 0.1 + ph[2]);
    const placed = [];
    for (let gz = Zn; gz >= Zf; gz -= 3.3) {
      for (let gx = -30; gx <= 30; gx += 3.3) {
        const r = W.rng(cellSeed(gx, gz, 307)), x = W.routeX(gz) + gx + (r() - 0.5) * 2.4, z = gz + (r() - 0.5) * 2.4, l = lush(x, z);
        if (l < 0.25 || !ok(x, z, 0.8) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 3.0)) continue;
        if (x < bankL(W, z) && z > ROUTE.zGhat1 - 4) continue;              // the city and the ghats are built by hand
        placed.push([x, z]);
        const agraLeft = z < -352 && x < laneX(z);
        if ((agraLeft ? l > 0.45 : l > 0.66) && ok(x, z, 3.2)) { W.place(S.mango, x, z, { cross: true, sway: 0.5, scale: 0.85 + r() * 0.25, r }); continue; }
        const pool = agraLeft ? [['mustard', 2.5], ['cow', 1.2], ['person', 0.8], ['stall', 0.5], ['kans', 0.8]]
          : [['kans', 2.2], ['person', 0.8], ['cow', 0.9], ['boat', 0.6], ['mustard', 0.5]];
        const kinds = []; for (let q = 0; kinds.length < 2 + Math.floor(r() * 3) && q < 30; q++) { const k = pickW(r, pool); if (!kinds.includes(k)) kinds.push(k); }
        for (const [k, h] of W.group(x, z, kinds, S, 0.95, { sway: ['mustard', 'kans'] })) { if (k === 'cow') lifeAt.cows.push(h); if (k === 'camel') lifeAt.camels.push(h); }
      }
      yield;
    }
    for (let gz = Zn; gz >= Zf; gz -= 2.4) {
      for (let gx = -28; gx <= 28; gx += 2.4) {
        const r = W.rng(cellSeed(gx, gz, 311)), x = W.routeX(gz) + gx + (r() - 0.5) * 1.6, z = gz + (r() - 0.5) * 1.6;
        if (r() < 0.35 || !ok(x, z, 0.3) || placed.some(([px, pz]) => Math.hypot(x - px, z - pz) < 2.1)) continue;
        if (x < bankL(W, z) && z > ROUTE.zGhat1 - 4) continue;
        placed.push([x, z]); W.place(S[r() < 0.55 ? 'kans' : 'mustard'], x, z, { scale: 0.6 + r() * 0.3, sway: 0.5, r });
      }
      yield;
    }
  },

  life(L) {
    const out = [
      L.motes({ count: 30, colors: ['#ffc85a', '#ffb04a'], cut: 'disc', size: [0.07, 0.1], speed: [0.05, 0.15], height: [0.12, 0.3], glow: 1.5 }),   // floating diyas
      L.flock({ size: 7, height: 4.2, colors: ['#9aa0aa', '#c8ccd0'], every: 14, wing: 0.3, flap: 7 }),                                         // pigeons wheeling over the ghats
      L.puffs({ at: lifeAt.incense, perEmitter: 3, life: 5, rise: 0.4, size: [0.1, 0.22], colors: ['#f0e6dc', '#e4d8cc'] }),                     // incense at the aarti
      L.fallers({ count: 14, cut: 'petal', colors: [C.marigold, '#f4c040'], size: [0.12, 0.18], fall: [0.4, 0.7] }),                             // marigold petals
    ];
    for (const h of lifeAt.cows) L.critter(h.group, { behaviour: 'graze', roam: 0.8 });
    for (const h of lifeAt.camels) L.critter(h.group, { behaviour: 'graze', roam: 0.6, speed: 0.4 });
    return out;
  },
  // an evening raga feel (Yaman: C D E F# G A B) over a tanpura-like drone, unhurried, a long warm hall
  score: { bpm: 64, gain: 0.46, wet: 0.42, reverbDuration: 3.2, seed: 53, bars: [
    { bass: drone([36, 43, 48, 52]), melody: mel([[0, 71], [1, 74, 0.85], [2, 76, 0.9]]) },
    { bass: drone([36, 43, 48, 55]), melody: mel([[0, 78, 0.85], [1.5, 76, 0.85], [3, 74, 0.75]]) },
    { bass: drone([38, 45, 50, 54]), melody: mel([[0, 76], [2, 74, 0.85], [3, 72, 0.8]]) },
    { bass: drone([36, 43, 48, 52]), melody: mel([[0, 71, 0.9], [2, 74, 0.8]]) },
    { bass: drone([43, 50, 55, 59]), melody: mel([[0, 79, 0.85], [1, 78, 0.8], [2, 76, 0.85], [3, 78, 0.75]]) },
    { bass: drone([42, 49, 54, 57]), melody: mel([[0, 81, 0.8], [1.5, 79, 0.8], [3, 76, 0.7]]) },
    { bass: drone([36, 43, 48, 52]), melody: mel([[0, 74], [1, 76, 0.85], [2, 71, 0.8]]) },
    { bass: drone([36, 43, 48, 52]), melody: mel([[0, 72, 0.9]]) },
  ] },
  air: { type: 'lowpass', freq: 320, q: 0.6, level: 0.012 },          // the river's hush, far voices
  ambience: [{ src: 'audio/up-bells.mp3', gain: 0.4 }, { src: 'audio/up-oars.mp3', gain: 0.45 }],   // CC0: Varanasi temple bells + oars on the Ganga
  accent: { kind: 'bell', notes: [60, 67], every: [8, 15], vel: 0.06, dur: 3.6 },   // temple bells at the aarti
  chime: [60, 64, 67, 72],
};
