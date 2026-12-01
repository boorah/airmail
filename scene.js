// airmail / scene.js: a paper plane, folded from a letter, flies across a pop-up book of the states the traveller
// visited. Scrolling flies it along a set route; each territory lies flat on the page and springs up on its hinges as
// the plane arrives, then folds back down behind it (scroll back and the pages close again).
//
// The journey comes from itinerary.js (a list of 2026 legs; later a Google Maps Timeline export): one territory
// per state in first-visit order, its length from the time spent there, repeat visits counted on its postmark.
// Every state is its own module in states/ (states/CONTRACT.md): palette, ground, pieces, landmark, light, life,
// music. This file is the engine: route, flight, camera, rise and fold, the light and sound crossfades, input.
//
// PAPER SPEC (papercraft skill, section 3), engine-wide; each state file carries its own palette / ground / layout /
// life / types lines.
// BRIEF    a letter's journey across the traveller's own states; storybook, playful pop-ups; desktop + mobile.
// SUBJECT  the plane (the letter itself) and the world unfolding ahead of it, one torn page per state.
// LIGHT    per state (state.light), blended across each seam by the plane's position (H.mixMood).
// LENS     fov 26, pitch 46, dist 56; band 0.36 + ramp 0.32; max blur 18 px; the plane in the band.
// MOTION   springier than the kit default on purpose (livelier pop-ups): ~25 % overshoot and a longer
//          quiver; rises unzip outward from the route; small pieces duck as the plane skims them, tall ones sway in
//          its wake; each landmark rises with a paper-confetti burst and a bell.
// SOUND    per state score + air + accent; soft flaps (>= 0.5 s apart).
// BANNED   look.md section 12; no sky / horizon; no scale-pops (confetti are small flat cards, never scaled up).
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, clusterLayout, paperMaterial } from 'papercraft/lib/paperkit-3d.js';
import { polarCameraPos } from 'papercraft/lib/paper-motion.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness, MOODS } from './harness.js';
import { paperPlane } from './plane.js';
import { clamp, smooth, curveDist, cellSeed } from './kit.js';
import { createAudio } from './audio.js';
import { LEGS_2026, journeyFrom, lengthFor } from './itinerary.js';
import assam from './states/assam.js';
import bihar from './states/bihar.js';
import himachal from './states/himachal.js';
import delhi from './states/delhi.js';
import up from './states/up.js';
import ladakh from './states/ladakh.js';

const MODULES = { assam, bihar, himachal, delhi, up, ladakh };
const Q = new URLSearchParams(location.search);
const CAPTURE = Q.has('capture');

// ---- the journey and the route --------------------------------------------------------------------------------------
const JOURNEY = journeyFrom(LEGS_2026);
const START = 26;
const routeX = (z) => 7 * Math.sin(z * 0.034 + 0.4) + 3 * Math.sin(z * 0.085 + 1.3);
const laneX = (z) => routeX(z) + 1.3 * Math.sin(z * 0.16 + 0.5);
const dRoute = (z) => (routeX(z + 0.5) - routeX(z - 0.5));
const bump = (z, c, w) => Math.exp(-(((z - c) / w) ** 2));
// the states along the route: each runs from zNear (its torn seam) to zFar (the next one's)
const CH = [];
{
  let z = START;
  JOURNEY.stops.forEach((stop, i) => {
    const mod = MODULES[stop.state]; if (!mod) throw new Error(`airmail: no state module for "${stop.state}"`);
    const len = lengthFor(stop, JOURNEY.stops), zNear = i === 0 ? 50 : z, zFar = z - len, k = i * 1.7;
    const seam = i === 0 ? () => 50 : (x) => zNear + 2.6 * Math.sin(x * 0.21 + k) + 1.3 * Math.sin(x * 0.53 + 1 + k);
    CH.push({ i, mod, stop, span: { i, id: mod.id, zNear, zFar, len, seam } });
    z = zFar;
  });
}
const END = CH[CH.length - 1].span.zFar + 12;
const chAt = (z) => { for (const c of CH) if (z > c.span.zFar) return c; return CH[CH.length - 1]; };
// across a seam the light, the altitude, the music and the life blend over +-7 units: (a, b, k)
function blendAt(z) {
  for (let i = 0; i < CH.length - 1; i++) {
    const s = CH[i].span.zFar;
    if (z > s + 7) return [i, i, 0];
    if (z >= s - 7) return [i, i + 1, smooth(s + 7, s - 7, z)];
  }
  return [CH.length - 1, CH.length - 1, 0];
}
const baseAlt = (z) => { const [a, b, k] = blendAt(z); const A = CH[a].mod.alt ?? 8.4, B = CH[b].mod.alt ?? 8.4; return A + (B - A) * k + 0.6 * Math.sin(z * 0.045 + 1); };
function altitude(z) {
  let y = baseAlt(z);
  for (const c of CH) if (c.mod.altAt && z < c.span.zNear + 20 && z > c.span.zFar - 20) { const v = c.mod.altAt(z, c.span, y); if (v != null) y = v; }
  return y;
}
const threads = CH.flatMap((c) => c.mod.thread || []);

// ---- the harness ---------------------------------------------------------------------------------------------------
const L0 = CH[0].mod.light, coarse = matchMedia('(pointer: coarse)').matches;
const moods = { ...MOODS }; for (const c of CH) moods[c.mod.id] = c.mod.light;
const H = createHarness({
  bounds: { x0: -52, x1: 52, z0: CH[CH.length - 1].span.zFar - 40, z1: 50 }, ground: CH[0].mod.ground, stock: '#f7f1e4',
  view: { pitch: 46, dist: 56, target: [routeX(START - 12), 1.5, START - 12] }, testView: { dist: 38, target: [3, 1.5, -6] },
  autoOpen: false, roam: true,
  light: { key: L0.key, keyIntensity: L0.ki, fill: L0.fill, fillIntensity: L0.fi, sky: L0.sky, ground: L0.skyG, skyIntensity: L0.si, leak: L0.leak },
  lens: { focusBand: 0.36, ramp: 0.32, ...(L0.post || {}), ...(coarse ? { taps: 24 } : {}) },
  moods,
});
const { THREE, flags } = H;

// ---- the world API the states build against (states/CONTRACT.md) ---------------------------------------------------
const keepOut = [];
const landmarks = [];          // { i, x, z, hinge, burst, rose }
const spinners = [];
const laneDist = (x, z) => curveDist(laneX, x, z);
const W = {
  H, routeX, laneX, laneDist, spots: H.spots, paper: H.paper, rng: (s) => P2.rng(s),
  mark: (x, z, r) => keepOut.push([x, z, r]),
  free: (x, z, m = 0) => laneDist(x, z) > 2.3 + m && keepOut.every(([kx, kz, r]) => Math.hypot(x - kx, z - kz) > r + m),
  // which way a piece faces: toward where the camera will be when the piece is mid-frame (it travels behind the
  // plane), +-14 deg for a card, ~24 deg off for a slotted cross so neither plane is edge-on
  yawFor(x, z, cross = false) {
    const r = P2.rng(cellSeed(x, z, 3)), phi = Math.atan2(routeX(z) - x, 39);
    return cross ? phi + (r() < 0.5 ? -1 : 1) * (24 + (r() - 0.5) * 16) * Math.PI / 180 : phi + (r() - 0.5) * 28 * Math.PI / 180;
  },
  stamp(maker, n, { cross = false, salt = 1 } = {}) {
    return Array.from({ length: n }, (_, i) => { const r = P2.rng(salt * 101 + i * 7 + 1), [pts, paint] = maker(r); return { pts, mat: H.printed(pts, paint, { cross }), cross }; });
  },
  place(variants, x, z, { cross = null, sway = 0, scale = 1, yaw = null, r = null, solid = 0 } = {}) {
    const rr = r || P2.rng(cellSeed(x, z, 11)), v = variants[Math.floor(rr() * variants.length) % variants.length], c = cross ?? v.cross;
    return H.popup(v.pts, null, { materials: v.mat, cross: c, x, z, yaw: yaw ?? W.yawFor(x, z, c), scale, sway, solid });
  },
  put([pts, paint], x, z, { yaw = null, ...o } = {}) { return H.popup(pts, paint, { x, z, yaw: yaw ?? W.yawFor(x, z, o.cross), ...o }); },
  node(node, x, z, { height, yaw = 0, solid = 0 } = {}) { return H.popup(null, null, { node, height, x, z, yaw, solid }); },
  card: (pts, paint, seed, o = {}) => makeCard(pts, { paint, paper: H.paper, seed, thickness: 0.08, edgeWidth: 0.08, pxPerUnit: 40, ...o }),
  group(x, z, kinds, S, size = 1, { sway = [] } = {}) {
    const out = [];
    clusterLayout(x, z, { n: kinds.length, size: size * 5.2, seed: Math.round(Math.abs(x * 13 + z * 7)) & 1023 }).forEach((c, i) => {
      const k = kinds[i]; if (!S[k] || !W.free(c.x, c.z, -1.6)) return;
      out.push([k, W.place(S[k], c.x, c.z, { scale: c.scale * size, sway: sway.includes(k) ? 0.6 : 0, yaw: W.yawFor(c.x, c.z) + c.yaw * 0.5 })]);
    });
    return out;
  },
  landmark({ x, z, hinge, burst = ['#f6efdf'] }) { landmarks.push({ i: current, x, z, hinge, burst, rose: false }); },
  spin(obj, rate, hinge) { spinners.push({ obj, rate, hinge, boost: 0 }); },
};
let current = 0;               // the state being built (landmarks register to it)

// ---- the printed ground: each state's torn sheet laid over the last, its own features inside its band ---------------
H.printGround((t) => {
  const B = H.bounds, { g, X, Z, torn, washes } = t;
  for (const c of CH) {
    const { span, mod } = c, next = CH[c.i + 1];
    const edge = []; for (let x = B.x1 + 1; x >= B.x0 - 1; x -= 0.6) edge.push([x, c.i === 0 ? B.z1 + 1 : span.seam(x)]);
    torn([...edge, [B.x0 - 1, B.z0 - 1], [B.x1 + 1, B.z0 - 1]], mod.ground, 'rgba(255,248,232,0.85)');
    // its features stay in its band (the next sheet covers the rest anyway)
    g.save(); g.beginPath();
    edge.forEach(([x, z], k) => (k ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z))));
    for (let x = B.x0 - 1; x <= B.x1 + 1; x += 0.6) g.lineTo(X(x), Z(next ? next.span.seam(x) - 1.5 : B.z0 - 1));
    g.closePath(); g.clip();
    current = c.i;
    washes(mod.wash || [mod.ground]);
    try { mod.paintGround?.(t, W, span); } catch (err) { console.error(`airmail: state "${mod.id}" ground failed`, err); }
    g.restore();
  }
}, { ppu: 22 });

// ---- the pieces: each state's build is a generator, streamed in slices so the page opens fast ------------------------
const builds = CH.map((c) => ({ c, gen: null, done: false, life: null }));
function buildSome(budgetMs, upto = Infinity) {
  const t0 = performance.now();
  for (const b of builds) {
    if (b.done) continue;
    if (b.c.i > upto) return true;
    current = b.c.i;
    if (!b.gen) b.gen = b.c.mod.build(W, b.c.span) || [][Symbol.iterator]();
    while (performance.now() - t0 < budgetMs) {
      // one state's error is logged and its band stays as built so far: it never stops the page or the others
      let r; try { r = b.gen.next(); } catch (err) { console.error(`airmail: state "${b.c.mod.id}" failed to build`, err); r = { done: true }; }
      if (r.done) { b.done = true; try { setupLife(b); } catch (err) { console.error(`airmail: state "${b.c.mod.id}" life failed`, err); } break; }
    }
    if (!b.done) return false;
  }
  return true;
}
// the plane flies over the first states first: build them before the page opens; the rest stream in. A capture (or a
// start deep in the journey) builds everything first, so frames repeat
const ALL_FIRST = CAPTURE || Q.has('at') || flags.TEST;
if (ALL_FIRST) buildSome(Infinity);

// ---- a living world: every state's own life (its weather, flyers, creatures), only near the plane --------------------
function setupLife(b) {
  const { c } = b;
  const L = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 41 + c.i * 13, wind: [0.92, 0.38] });
  const kinds = (c.mod.life?.(L, W, c.span) || []).filter(Boolean);
  L.reset(H.target);
  b.life = { L, kinds, on: true };
}
const setLifeVisible = (b, on) => { if (!b.life || b.life.on === on) return; b.life.on = on; for (const k of b.life.kinds) if (k.mesh) k.mesh.visible = on; };

// ---- the plane ----------------------------------------------------------------------------------------------------
const plane = paperPlane({ paper: H.paper });
const planeRig = new THREE.Group(); planeRig.add(plane); planeRig.rotation.order = 'YXZ'; H.scene.add(planeRig);
// its shadow on the page: a thin sheet this high up casts a penumbra wider than itself, so the lit shadow pass
// washes it out; the altitude cue is drawn as the plane's own soft silhouette on the ground, displaced along the key
// light and tinted with the world's shadow colour (fainter and wider the higher it flies)
const shadowTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.filter = 'blur(6px)'; g.fillStyle = '#fff';
  g.beginPath(); g.moveTo(128, 24); g.lineTo(226, 214); g.lineTo(128, 196); g.lineTo(30, 214); g.closePath(); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
let shadowMat = null;
const planeShadow = new THREE.Group(), shadowCard = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 5.9));
shadowCard.rotation.x = -Math.PI / 2; shadowCard.renderOrder = -1;
planeShadow.add(shadowCard); H.scene.add(planeShadow);
const KEY = [-0.8, 0.95, 0.55];
const shadowCol = new THREE.Color();

// ---- paper confetti: a landmark rises with a burst of small cut cards in its state's colours --------------------------
const CONF = (() => {
  const N = 260, geo = new THREE.PlaneGeometry(0.34, 0.22);
  const mat = paperMaterial({ color: '#ffffff', side: THREE.DoubleSide });
  const mesh = new THREE.InstancedMesh(geo, mat, N); mesh.castShadow = false; mesh.frustumCulled = false; mesh.count = 0;
  const S = Array.from({ length: N }, () => ({ live: false, p: new THREE.Vector3(), v: new THREE.Vector3(), a: new THREE.Euler(), w: new THREE.Vector3(), c: new THREE.Color(), t: 0, ph: 0 }));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
  for (let i = 0; i < N; i++) mesh.setColorAt(i, new THREE.Color('#f6efdf'));
  let next = 0, rr = P2.rng(808);
  H.scene.add(mesh);
  return {
    burst(x, y, z, colors, n = 46) {
      for (let k = 0; k < n; k++) {
        const s = S[next]; next = (next + 1) % N;
        const a = rr() * Math.PI * 2, sp = 2.5 + rr() * 4;
        s.live = true; s.t = 0; s.ph = rr() * 6.28;
        s.p.set(x + (rr() - 0.5) * 1.5, y, z + (rr() - 0.5) * 1.5); s.v.set(Math.cos(a) * sp * 0.6, 6 + rr() * 5, Math.sin(a) * sp * 0.6);
        s.a.set(rr() * 6, rr() * 6, rr() * 6); s.w.set((rr() - 0.5) * 12, (rr() - 0.5) * 12, (rr() - 0.5) * 12);
        s.c.set(colors[k % colors.length]);
      }
    },
    update(dt) {
      let n = 0;
      for (let i = 0; i < N; i++) {
        const s = S[i];
        if (s.live) {
          s.t += dt;
          if (s.p.y > 0.06) {
            s.v.y -= 9 * dt; s.v.multiplyScalar(Math.exp(-dt * 1.6));                                   // gravity, air
            if (s.v.y < -2.2) s.v.y = -2.2;                                                              // paper falls slowly
            s.p.addScaledVector(s.v, dt); s.p.x += Math.sin(s.t * 5 + s.ph) * dt * 1.2;                 // a flutter
            s.a.x += s.w.x * dt; s.a.y += s.w.y * dt; s.a.z += s.w.z * dt;
          } else { s.p.y = 0.06; s.a.x = -Math.PI / 2; s.a.y = 0; }                                       // landed: lies flat on the page
          if (s.t > 14) s.live = false;
        }
        if (!s.live) continue;
        q.setFromEuler(s.a); m4.compose(s.p, q, one); mesh.setMatrixAt(n, m4);
        mesh.setColorAt(n, s.c);
        n++;
      }
      mesh.count = n; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    },
    reset() { for (const s of S) s.live = false; mesh.count = 0; },
  };
})();

// ---- the flight state (scroll -> goal -> z, a critically damped follow) --------------------------------------------
const AT = Number(Q.get('at')) || START;
const F = { goal: AT, z: AT, vz: 0, off: 0, offGoal: 0, offV: 0, heading: 0, bank: 0, camHead: 0, rollT: -1, cam: new THREE.Vector3(), first: true, input: false, x: 0, y: 8 };
const SMOOTH = 0.55, VMAX = 15;
function follow(dt) {
  // capture mode: the plane flies itself at a steady pace from `at` (so restart(); step(T) gives the same frame)
  if (CAPTURE && !F.input) F.goal = clamp(AT - Math.max(0, clock - 1.2) * 7, END, START);
  const omega = 2 / SMOOTH, x = omega * dt, e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const d = F.z - F.goal, tmp = (F.vz + omega * d) * dt;
  F.vz = (F.vz - omega * tmp) * e; F.z = F.goal + (d + tmp) * e;
  if (Math.abs(F.vz) > VMAX) F.vz = Math.sign(F.vz) * VMAX;
  // steering: the pointer (or a finger) nudges the plane sideways, less where a state threads it through a landmark
  const narrow = threads.reduce((m, th) => Math.max(m, bump(F.z, th.z, th.w || 10)), 0), lim = 2.6 * (1 - 0.8 * narrow);
  const og = clamp(F.offGoal, -lim, lim), dOff = F.off - og, t2 = (F.offV + 3.2 * dOff) * dt, e2 = 1 / (1 + 3.2 * dt + 0.48 * (3.2 * dt) ** 2);
  F.offV = (F.offV - 3.2 * t2) * e2; F.off = og + (dOff + t2) * e2;
}
let clock = 0;
function poseCamera(t, dt, ctx) {
  clock = t;
  if (flags.TEST) {
    planeRig.position.set(2, 6.5, -5); planeRig.rotation.set(0.05, 0.45, -0.12); plane.userData.pose(t, -0.1);
    ctx.target.set(3, 1.5, -6); ctx.camera.position.set(...polarCameraPos({ target: [3, 1.5, -6], azim: 0, pitchDeg: 46, dist: 38, time: t, drift: 0 }));
    ctx.camera.lookAt(ctx.target); ctx.fitShadow(ctx.lights, ctx.target); ctx.setFocus(2, 3, -5); return;
  }
  follow(dt);
  const z = F.z, head = Math.atan2(dRoute(z), 1) - F.offV * 0.06;
  const hRate = dt > 0 ? (head - F.heading) / dt : 0;
  F.heading = head;
  F.bank += (clamp(-hRate * 1.6 - F.offV * 0.1, -0.55, 0.55) - F.bank) * (1 - Math.exp(-dt * 3));
  const bob = Math.sin(t * 1.05) * 0.16, sway = Math.sin(t * 0.8 + 1) * 0.035;
  const x = routeX(z) + F.off, y = altitude(z) + bob;
  F.x = x; F.y = y;
  const climb = altitude(z - 0.5) - altitude(z + 0.5);
  let roll = 0; if (F.rollT >= 0) { F.rollT += dt; roll = smooth(0, 1.1, F.rollT) * Math.PI * 2; if (F.rollT > 1.1) F.rollT = -1; }   // a tapped barrel roll
  planeRig.position.set(x, y, z);
  planeRig.rotation.set(Math.atan(climb) * 0.8 + Math.sin(t * 0.9) * 0.02, F.heading, F.bank + sway + roll);
  plane.userData.pose(t, F.bank);
  // the plane's shadow, a little under the light's line so it reads as the plane's, in the state's shadow colour
  planeShadow.position.set(x - KEY[0] / KEY[1] * y * 0.6, 0.25, z - KEY[2] / KEY[1] * y * 0.6);
  planeShadow.rotation.y = F.heading;
  planeShadow.scale.set(Math.max(0.35, Math.cos(F.bank + sway + roll)) * (1 + y * 0.03), 1, 1 + y * 0.03);
  if (!shadowMat) { shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, color: '#4a3412', transparent: true, opacity: 0.3, depthWrite: false }); shadowCard.material = shadowMat; }
  shadowMat.opacity = clamp(0.8 - y * 0.035, 0.3, 0.6);
  { const [a, b, k] = blendAt(z); shadowMat.color.copy(shadowCol.set(CH[a].mod.light.leak)).lerp(shadowCol.set(CH[b].mod.light.leak), k).multiplyScalar(0.6); }
  // the camera: behind and above, a calm follow of the plane's line, looking ahead so the world opens in front
  F.camHead += (F.heading * 0.55 - F.camHead) * (1 - Math.exp(-dt * 1.2));
  const fx = -Math.sin(F.camHead), fz = -Math.cos(F.camHead), ahead = 12;
  const wantCam = new THREE.Vector3(routeX(z) + F.off * 0.4 + fx * ahead, 1.5, z + fz * ahead);
  if (F.first) { F.cam.copy(wantCam); F.first = false; } else F.cam.lerp(wantCam, 1 - Math.exp(-dt * 4));
  ctx.target.copy(F.cam);
  ctx.camera.position.set(...polarCameraPos({ target: [F.cam.x, F.cam.y, F.cam.z], azim: F.camHead, pitchDeg: 46, dist: 56, time: t, drift: 0.1 }));
  ctx.camera.lookAt(ctx.target);
  ctx.fitShadow(ctx.lights, ctx.target);
  ctx.setFocus(x, y * 0.62, z - 2.2);   // between the plane and the ground it crosses: both sharp
}
H.setCameraController(poseCamera);

// ---- rise ahead, fold behind, with more bounce ------------------------------------------------------------------------
// Livelier pop-ups: every hinge's FlapSpring is retuned once: it rises a little faster and with
// less damping (~25 % overshoot), and quivers longer about upright (less drag and crease friction). Rotation only.
let juiced = 0;
function juice() {
  for (; juiced < H.hinges.length; juiced++) {
    const s = H.hinges[juiced].spring; if (!s || !s.kUp) continue;
    // tuned with a node sim of FlapSpring: ~22 % overshoot (~20 deg), then 3-4 swings at ~3.2 Hz, still by
    // ~0.95 s. The first tuning quivered 7+ cycles at 4.5 Hz for 1.4 s, which read as buzz across a full frame
    s.kUp *= 1.25; s.cUp *= 0.42; s.wL *= 0.72; s.zL *= 1.6; s.dragL *= 0.9; s.fricL *= 0.8; s.rest = 0.38;
  }
}
const want = new Map();                       // hinge -> 0 | 1
let lastFlap = -9, opened = false;
const kicks = [], hops = [];                  // wake sways on tall pieces; ducks on small ones
function reveal(t) {
  juice();
  if (flags.TEST) { if (!opened) { H.hinges.forEach((h, i) => H.fold(h, true, 0.2 + i * 0.12)); opened = true; } return; }
  // how far ahead the frame reaches (rise in its upper half) and how far behind (fold just past the bottom edge)
  const top = H.groundAt(0, 0.5), bot = H.groundAt(0, -1);
  const ahead = clamp(top ? F.z - top.z : 22, 14, 60), behind = clamp(bot ? bot.z - F.z + 8 : 11, 8, 30);
  const first = !opened; opened = true;
  for (const h of H.hinges) {
    const dz = F.z - h.z;                     // > 0: ahead of the plane
    const w = want.get(h) || 0;
    let nw = w;
    if (w === 0 && dz < ahead && -dz < behind - 1) nw = 1;
    else if (w === 1 && (dz > ahead + 4 || -dz > behind + 1.5)) nw = 0;
    if (nw === w) continue;
    want.set(h, nw);
    // the rise unzips outward from the route: the pieces nearest the plane's line first, the far sides after
    const side = Math.abs(h.x - routeX(h.z));
    const delay = first ? Math.abs(dz) * 0.02 + side * 0.012 + h.jit : nw ? 0.03 + side * 0.02 + h.jit * 2 : 0.02 + h.jit * 2;
    if (t - lastFlap > 0.5 && h.size > 0.35 && !first) { lastFlap = t; H.fold(h, nw === 1, Math.max(0, delay)); }
    else { h.onStart = null; h.set(nw, Math.max(0, delay)); }
  }
  if (first) { lastFlap = t; H.recordFlap({ size: 0.9, up: true, pan: 0, distance: 30 }); }
  // the plane's wake: as it skims over a standing piece, small ones duck (fold part-way and spring back up) and tall
  // ones sway; once per pass
  for (const h of H.hinges) {
    if (want.get(h) !== 1 || h.p < 0.9) continue;
    const dz = h.z - F.z; if (dz < -1.5 || dz > 2.5) continue;
    const d = Math.abs(h.x - F.x); if (d > 5.5 || (h.wakeAt && t - h.wakeAt < 3)) continue;
    h.wakeAt = t;
    if (h.size < 0.3) { h.onStart = null; h.set(0.45, 0); hops.push({ h, t: 0, back: 0.12 + d * 0.02 }); }
    else kicks.push({ h, t: 0, amp: 0.13 * (1 - d / 5.5) / (0.7 + 0.5 * h.size) });   // big pieces sway less (a gust, not a hit)
  }
  // a landmark that rises gets its confetti and a bell
  for (const m of landmarks) {
    if (!m.rose && want.get(m.hinge) === 1 && m.hinge.p > 0.85) { m.rose = true; CONF.burst(m.x, 6 + (m.hinge.size || 0.5) * 4, m.z, m.burst); audio?.bell(m.i); }
    if (m.rose && want.get(m.hinge) === 0) m.rose = false;
  }
}
H.onStep((t, dt) => {
  reveal(t);
  for (let i = kicks.length - 1; i >= 0; i--) { const k = kicks[i]; k.t += dt; k.h.sway += k.amp * Math.sin(k.t * 7.5) * Math.exp(-k.t * 2.2); if (k.t > 2.2) kicks.splice(i, 1); }
  for (let i = hops.length - 1; i >= 0; i--) { const q = hops[i]; q.t += dt; if (q.t > q.back) { q.h.onStart = null; q.h.set(want.get(q.h) ?? 1, 0); hops.splice(i, 1); } }
  for (const s of spinners) { s.boost = Math.max(0, s.boost - dt * 0.6); s.obj.rotation.z -= dt * (s.rate + s.boost * 3) * smooth(0.7, 1, s.hinge.p); }
  CONF.update(dt);
});
H.onRestart(() => {
  want.clear(); opened = false; lastFlap = -9; kicks.length = 0; hops.length = 0; CONF.reset();
  for (const h of H.hinges) h.wakeAt = 0; for (const m of landmarks) m.rose = false;
  Object.assign(F, { goal: AT, z: AT, vz: 0, off: 0, offGoal: 0, offV: 0, bank: 0, camHead: 0, first: true, rollT: -1, input: false });
  chapterState.reset();
});

// the light, the music and the life follow the plane across the seams
let moodKey = '';
H.onStep((t, dt) => {
  if (!ALL_FIRST) buildSome(8);                // stream the states still to build, 8 ms a frame
  const [a, b, k] = blendAt(F.z), key = `${a}/${b}/${Math.round(k * 100)}`;
  if (key !== moodKey) { moodKey = key; H.mixMood(CH[a].mod.id, CH[b].mod.id, k); }
  audio?.setWeights(CH.map((_, i) => (i === a && i === b ? 1 : i === a ? Math.cos(k * Math.PI / 2) : i === b ? Math.sin(k * Math.PI / 2) : 0)));
  for (const bd of builds) {
    const near = Math.abs(bd.c.i - a) <= 0 || Math.abs(bd.c.i - b) <= 0;
    setLifeVisible(bd, near);
    if (near && bd.life) bd.life.L.update(dt, H.target);
  }
});
H.onRestart(() => { for (const bd of builds) bd.life?.L.reset(H.target); });

// ---- chapters and postmarks (the page's paper UI listens to these events) ------------------------------------------
const emit = (type, detail) => dispatchEvent(new CustomEvent('airmail:' + type, { detail }));
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const chapterState = {
  ch: -1, got: new Set(), ended: false,
  reset() { this.ch = -1; this.got.clear(); this.ended = false; emit('reset', {}); },
  update(z) {
    const ch = chAt(z + 3).i;
    if (ch !== this.ch) { this.ch = ch; emit('chapter', { i: ch }); }
    for (const m of landmarks) if (!this.got.has(m.i) && z < m.z - 1) { this.got.add(m.i); emit('stamp', { i: m.i }); audio?.chime(m.i); }
    if (!this.ended && z < END + 6) { this.ended = true; emit('end', {}); }
    emit('progress', { p: (START - z) / (START - END) });
  },
};
if (!flags.TEST) H.onStep(() => chapterState.update(F.z));

// ---- input: scroll (wheel, touch, keys) flies; the pointer steers; a tap makes a piece hop ---------------------------
const step = (dz) => { F.input = true; F.goal = clamp(F.goal - dz, END, START); emit('scrolled', {}); };
addEventListener('wheel', (e) => { e.preventDefault(); const k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1; step(clamp(e.deltaY * k, -240, 240) * 0.022); }, { passive: false });
let touch = null;
addEventListener('touchstart', (e) => { const t = e.touches[0]; touch = { x: t.clientX, y: t.clientY }; }, { passive: true });
addEventListener('touchmove', (e) => { if (!touch) return; const t = e.touches[0], dy = touch.y - t.clientY; step(dy * 0.07); touch.y = t.clientY; F.offGoal = (t.clientX / innerWidth - 0.5) * 2 * 2.6; e.preventDefault(); }, { passive: false });
addEventListener('touchend', () => { touch = null; });
addEventListener('keydown', (e) => {
  const k = { ArrowDown: 5, PageDown: 14, Space: 8, ArrowUp: -5, PageUp: -14 }[e.code];
  if (k) { e.preventDefault(); step(e.shiftKey && e.code === 'Space' ? -8 : k); }
  if (e.code === 'ArrowLeft') F.offGoal = clamp(F.offGoal - 1.3, -2.6, 2.6);
  if (e.code === 'ArrowRight') F.offGoal = clamp(F.offGoal + 1.3, -2.6, 2.6);
  if (e.code === 'Home') step(-9999); if (e.code === 'End') step(9999);
});
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') F.offGoal = (e.clientX / innerWidth - 0.5) * 2 * 2.6; });
// taps: the plane does a barrel roll; a standing piece hops on its hinge (folds part-way and springs back)
const ray = new THREE.Raycaster(), owner = new Map();
let down = null, owned = 0;
addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; });
addEventListener('pointerup', (e) => {
  if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) { down = null; return; } down = null;
  if (e.target.closest && e.target.closest('.ui')) return;
  const b = H.renderer.domElement.getBoundingClientRect();
  ray.setFromCamera({ x: ((e.clientX - b.left) / b.width) * 2 - 1, y: -((e.clientY - b.top) / b.height) * 2 + 1 }, H.camera);
  for (; owned < H.hinges.length; owned++) { const h = H.hinges[owned]; h.group.traverse((o) => { if (o.isMesh) owner.set(o, h); }); }
  if (ray.intersectObject(planeRig, true).length) { if (F.rollT < 0) { F.rollT = 0; H.recordFlap({ size: 0.4, up: true, pan: 0, distance: 20 }); } return; }
  const near = H.hinges.filter((h) => Math.abs(h.z - F.z) < 45 && h.p > 0.9).map((h) => h.group);
  const hit = ray.intersectObjects(near, true)[0]; if (!hit) return;
  const h = owner.get(hit.object); if (!h) return;
  const sp = spinners.find((s) => s.hinge === h); if (sp) sp.boost = 1.5;
  const m = landmarks.find((q) => q.hinge === h); if (m) CONF.burst(m.x, 7, m.z, m.burst, 24);
  if (hops.some((q) => q.h === h)) return;
  H.fold(h, false, 0); hops.push({ h, t: 0, back: 0.16 });
});

// ---- sound: each state's music and air, crossfading at the seams with the light (audio.js) ---------------------------
// browsers start audio only from a click, a tap or a key, so the first one starts it; M or the letter's toggle mutes
const audio = CAPTURE || flags.TEST ? null : createAudio(CH.map((c) => c.mod));
if (audio) {
  let freshAt = -1e9;   // the gesture that first starts the audio is not also a toggle (a first click on the button)
  const go = () => { if (!audio.running) freshAt = performance.now(); audio.unlock(); emit('sound', { on: audio.enabled, running: true }); };
  addEventListener('pointerdown', go); addEventListener('keydown', go); addEventListener('touchend', go);
  const toggle = () => { if (performance.now() - freshAt < 900 && audio.enabled) return; audio.setEnabled(!audio.enabled); audio.unlock(); emit('sound', { on: audio.enabled, running: true }); };
  addEventListener('keydown', (e) => { if (e.code === 'KeyM' && !e.repeat) toggle(); });
  addEventListener('airmail:sound-toggle', toggle);
}

// the first state the plane meets is built before the page opens; the rest stream in while it flies (the next seam is
// ~80 units ahead of the start, so it is built long before it comes into view)
if (!ALL_FIRST) buildSome(Infinity, 0);
H.start();
// the paper flaps go through the same switch as the music (the harness plays them in H.recordFlap)
if (audio) { const flap = H.recordFlap; H.recordFlap = (ev) => (audio.enabled ? flap(ev) : undefined); }
emit('journey', {
  home: MODULES[JOURNEY.home]?.name, legs: JOURNEY.legs,
  chapters: CH.map((c) => ({ no: ROMAN[c.i], name: c.mod.name, short: c.mod.short, line: c.mod.line, town: c.mod.town, stamp: c.mod.stamp, visits: c.stop.visits })),
});
emit('ready', { capture: CAPTURE });
if (audio) emit('sound', { on: audio.enabled, running: false });
window.__airmail = { F, W, CH, routeX, altitude, planeShadow, planeRig, audio, landmarks, START, END, journey: JOURNEY, spans: CH.map((c) => ({ id: c.mod.id, zNear: c.span.zNear, zFar: c.span.zFar })) };
