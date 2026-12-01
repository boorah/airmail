// airmail / plane.js: the hero, a paper dart folded from the letter itself. A small 3D paper MODEL (law 8): two wing
// panels with a little dihedral, a folded keel under the spine, upturned elevator tabs at the trailing edge. Printed
// as the letter it was folded from: cream writing paper, faint blue ruled lines and handwriting, the airmail border
// (red / navy chevrons) along the leading edges, a stamp and a postmark on the right wing. Nose toward -z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';

const C = { paper: '#f6efdf', paperShade: '#e6dcc4', rule: '#8fa6c4', hand: '#3c4f7a', red: '#c4473a', navy: '#2f4672',
  stamp: '#d9774f', stampInk: '#7a2f22', post: '#4a3a5a', kraftIn: '#efe4cc' };

// the letter print: ruled lines and handwriting run along the wing; the airmail border along its outer leading edge
function letterPaint({ stamp = false, side = 1 } = {}) {
  return (P) => {
    const { box, r, g } = P;
    P.gradient(P2.shade(C.paper, 0.04), P2.shade(C.paperShade, -0.02), 0.5);
    P.felt(0.35);
    // ruled lines (pale blue) and handwriting squiggles (navy ink), printed flat: never a cut
    P.draw(() => {
      g.lineCap = 'round';
      for (let y = box.y0 + 0.35; y < box.y1 - 0.2; y += 0.3) {
        g.strokeStyle = P2.rgba(C.rule, 0.45); g.lineWidth = 0.025;
        g.beginPath(); g.moveTo(box.x0, y); g.lineTo(box.x1, y); g.stroke();
        // a line of "handwriting": small loops, inside the wing only (the clip of the card does the rest)
        g.strokeStyle = P2.rgba(C.hand, 0.55); g.lineWidth = 0.035;
        g.beginPath();
        let x = box.x0 + 0.1 + r() * 0.2; g.moveTo(x, y + 0.08);
        while (x < box.x1 - 0.1) {
          const w = 0.07 + r() * 0.06, hgt = 0.08 + r() * 0.08;
          g.bezierCurveTo(x + w * 0.2, y + 0.08 + hgt, x + w * 0.8, y + 0.08 + hgt, x + w, y + 0.06);
          x += w; if (r() < 0.12) { x += 0.12; g.moveTo(x, y + 0.08); }
        }
        g.stroke();
      }
    });
    // the airmail border: chevrons along the outer (leading) edge, red and navy, a glued strip with its lip
    P.layer((gg) => {
      const L = box.h, W = box.w;
      for (let k = 0; k < 14; k++) {
        const t0 = k / 14, t1 = (k + 0.55) / 14;
        // along the leading edge: from the tip (outer, near y0) to the nose (inner, y1)
        const ax0 = side > 0 ? box.x1 - t0 * W : box.x0 + t0 * W, ax1 = side > 0 ? box.x1 - t1 * W : box.x0 + t1 * W;
        const ay0 = box.y0 + 0.3 + t0 * (L - 0.3), ay1 = box.y0 + 0.3 + t1 * (L - 0.3);
        gg.fillStyle = k % 2 ? C.navy : C.red;
        gg.beginPath(); gg.moveTo(ax0, ay0); gg.lineTo(ax1, ay1); gg.lineTo(ax1 - side * 0.32, ay1 - 0.36); gg.lineTo(ax0 - side * 0.32, ay0 - 0.36); gg.closePath(); gg.fill();
      }
    }, C.red, { lip: 0.6, shadow: 0.6 });
    if (stamp) {
      // a stamp near the root: a perforated (scalloped) cream frame, an orange vignette, a little printed plane;
      // and a round postmark ink over it, half off the stamp
      const sx = side > 0 ? box.x0 + 0.75 : box.x1 - 0.75, sy = box.y0 + box.h * 0.32, sw = 0.62, sh = 0.76;
      P.layer((gg) => {
        gg.fillStyle = '#fbf3e4';
        gg.beginPath();
        const n = 6;
        for (let i = 0; i <= n; i++) gg.arc(sx - sw / 2 + (i / n) * sw, sy - sh / 2, 0.05, 0, Math.PI * 2);
        gg.rect(sx - sw / 2, sy - sh / 2, sw, sh); gg.fill();
      }, '#fbf3e4', { lip: 0.7, shadow: 0.9 });
      P.layer((gg) => { gg.fillStyle = C.stamp; gg.fillRect(sx - sw / 2 + 0.08, sy - sh / 2 + 0.08, sw - 0.16, sh - 0.16); }, C.stamp, { lip: 0.5, shadow: 0.4 });
      P.draw(() => {
        g.fillStyle = P2.rgba('#fff3dc', 0.85);
        g.beginPath(); g.moveTo(sx, sy + 0.2); g.lineTo(sx - 0.17, sy - 0.15); g.lineTo(sx, sy - 0.07); g.lineTo(sx + 0.17, sy - 0.15); g.closePath(); g.fill();
        g.strokeStyle = P2.rgba(C.post, 0.55); g.lineWidth = 0.04;
        g.beginPath(); g.arc(sx + side * 0.45, sy + 0.1, 0.34, 0, Math.PI * 2); g.stroke();
        g.beginPath(); g.arc(sx + side * 0.45, sy + 0.1, 0.24, 0, Math.PI * 2); g.stroke();
        for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(sx + side * 0.85, sy - 0.05 + k * 0.12); g.bezierCurveTo(sx + side * 1.0, sy + 0.02 + k * 0.12, sx + side * 1.15, sy - 0.1 + k * 0.12, sx + side * 1.35, sy - 0.03 + k * 0.12); g.stroke(); }
      });
    }
    P.innerShade(P2.shade(C.paperShade, -0.45), { alpha: 0.18, blurPx: 10 });
  };
}
// the inside of the letter (the underside of the wings, the keel): plain envelope paper with a blue tint wash
const insidePaint = (P) => {
  const { box, g } = P;
  P.gradient(P2.shade(C.kraftIn, 0.02), P2.shade(C.kraftIn, -0.08), 0.4); P.felt(0.4);
  P.draw(() => { g.strokeStyle = P2.rgba(C.rule, 0.3); g.lineWidth = 0.025; for (let y = box.y0 + 0.3; y < box.y1; y += 0.3) { g.beginPath(); g.moveTo(box.x0, y); g.lineTo(box.x1, y); g.stroke(); } });
  P.innerShade('#6a5a40', { alpha: 0.2, blurPx: 8 });
};

/**
 * paperPlane({ paper }) -> THREE.Group (nose toward -z, tail at z = +L/2, its spine on y = 0). userData.pose(t, bank)
 * flexes the elevator tabs a little with the bank (rotation only).
 */
export function paperPlane({ paper, L = 5.2, W = 2.3, D = 0.95, dihedral = 0.22 } = {}) {
  const root = new THREE.Group(), body = new THREE.Group();
  root.add(body); body.position.z = L / 2;          // tail at +L/2, nose at -L/2
  const T = 0.05;
  const crease = (x0, y0, x1, y1) => Math.abs(x0) < 1e-4 && Math.abs(x1) < 1e-4;   // the spine is a fold, not a cut
  const card = (pts, paint, seed, opts = {}) => makeCard(pts, { paint, paper, thickness: T, edgeWidth: 0.04, pxPerUnit: 72, seed, contact: { amount: 0 }, back: insidePaint, folds: crease, ...opts });
  // a wing: from the spine (x = 0) out to the tip; y runs from the tail (0) to the nose (L). Leading edge from the
  // nose to the tip, a straight trailing edge with an elevator notch near the tip
  const wingPts = (s) => {
    const p = [[0, 0], [s * 0.5, 0], [s * 0.5, 0.36], [s * W * 0.78, 0.36], [s * W * 0.82, 0.12], [s * W, 0.42], [s * W * 0.97, 0.75], [0, L]];
    return s > 0 ? p : p.slice().reverse();
  };
  const wings = [1, -1].map((s) => {
    const m = card(wingPts(s), letterPaint({ stamp: s > 0, side: s }), s > 0 ? 501 : 503);
    m.rotation.x = -Math.PI / 2;                    // lies flat, face up; its y (tail -> nose) runs toward -z
    const g = new THREE.Group(); g.add(m);
    g.rotation.z = s * dihedral;                    // tips lifted a little: a dart's V
    g.position.y = 0.02;
    body.add(g); return g;
  });
  // elevator tabs: small flaps at the trailing edge of each wing, folded up a few degrees (one sheet bending: their
  // root is a fold)
  const tabs = [1, -1].map((s) => {
    const pts = s > 0 ? [[0, 0], [W * 0.78 - 0.5, 0], [W * 0.78 - 0.5, 0.36], [0, 0.36]] : [[0, 0], [0, 0.36], [-(W * 0.78 - 0.5), 0.36], [-(W * 0.78 - 0.5), 0]];
    const m = card(pts, insidePaint, s > 0 ? 511 : 513, { folds: (x0, y0, x1, y1) => Math.abs(y0 - 0.36) < 1e-4 && Math.abs(y1 - 0.36) < 1e-4 });
    m.rotation.x = -Math.PI / 2; m.position.z = 0.36;   // face up, its fold (y 0.36) on the hinge, its edge behind
    const hingeG = new THREE.Group(); hingeG.position.set(s * 0.5, 0, 0); hingeG.add(m);
    const g = new THREE.Group(); g.add(hingeG); g.position.set(0, 0.025, -0.36);   // the fold line, 0.36 ahead of the trailing edge
    wings[s > 0 ? 0 : 1].add(g);
    return hingeG;
  });
  // the keel: the folded body under the spine, one card in the vertical plane (both faces printed: the letter's inside)
  const keelPts = [[0, 0], [L * 0.97, 0], [L * 0.32, -D * 0.9], [0.15, -D]];
  const keel = card(keelPts, insidePaint, 521, { back: 'mirror', folds: (x0, y0, x1, y1) => Math.abs(y0) < 1e-4 && Math.abs(y1) < 1e-4 });
  keel.rotation.y = Math.PI / 2;                    // its x (tail -> nose) runs toward -z
  body.add(keel);
  for (const o of [keel, ...wings.map((w) => w.children[0])]) o.traverse((q) => { if (q.isMesh) { q.castShadow = true; q.receiveShadow = true; } });
  root.userData.pose = (t, bank) => {
    for (const [i, tb] of tabs.entries()) tb.rotation.x = -(0.22 + (i ? -1 : 1) * bank * 0.25 + Math.sin(t * 2.1 + i) * 0.03);
  };
  root.userData.pose(0, 0);
  return root;
}
