# A state (territory) module

Each state is one file, `states/<id>.js`, with a default export. Every state is designed on its own: its own
palette, ground, pieces, landmark, light, life and music, all derived from that place. No shared piece kits
between states, and no reuse of the archived meadow/desert pieces. `kit.js` only offers generic outline and print
helpers.

```js
export default {
  id: 'assam', name: 'Assam', short: 'Assam',          // short: the label on the letter's route line
  line: 'One sentence for the chapter caption card.',
  town: 'Guwahati',                                     // the postmark's town
  stamp: { color: '#hex', svg: '<svg viewBox="0 0 20 24">...</svg>' },   // the stamp's ink colour and a tiny glyph (cream fills)
  ground: '#hex', wash: ['#hex', '#hex', '#hex', '#hex'],                 // the page: base sheet + watercolour washes
  light: { key, ki, fill, fi, sky, skyG, si, leak, post: { haze, shadowTint, aoTint, greenDesat, saturation, exposure } },
  alt: 8.5,                                             // optional: the plane's cruise altitude here (default 8.4)
  altAt(z, span, base) { return null; },                // optional: the altitude at z (base = the cruise there), or null
  thread: [{ z, w }],                                   // optional: steering narrows near z (± w) to thread a landmark
  paintGround(t, W, span) {},                           // printGround tools t; the canvas is clipped to this state's band
  *build(W, span) {},                                   // places every piece; `yield` after each landmark and group
  life(L, W, span) { return [/* kinds returned by L.fallers / L.flock / ... */]; },
  score: { bpm, gain, wet, reverbDuration, seed, bars: [{ bass: [[beat, midi, vel]], melody: [[beat, midi, vel]] }] },
  air: { type: 'lowpass' | 'bandpass', freq, q, level },  // the ambience: filtered noise
  accent: { kind: 'harp' | 'bell', notes: [midi], every: [min, max], vel, dur },   // an occasional sound of the place
  chime: [midi, midi, midi, midi],                      // the postmark flourish: chord tones of the score's key
};
```

`span = { i, id, zNear, zFar, len, seam(x) }`: the state runs along the route from `zNear` (nearer the start,
larger z) to `zFar`. Its near edge is the torn seam `seam(x)` and its far edge is the next state's seam. The plane
flies toward -z. Keep pieces between `zNear - 3` and `zFar + 3`.

## W: the world API (scene.js)

- `W.H`: the harness (`H.paper`, `H.cardOpts`, `H.stack`, `H.dome`, `H.glowing`, `H.lamp`, `H.THREE`, `H.bounds`).
- `W.routeX(z)`: the plane's route. `W.laneX(z)`: the leading line under it (draw it in `paintGround`).
- `W.laneDist(x, z)`, `W.free(x, z, margin)` (off the lane and every keep-out), `W.mark(x, z, r)` (a keep-out).
- `W.yawFor(x, z, cross)`: faces a piece toward where the camera will be.
- `W.stamp(maker, n, { cross, salt })`: prints n seeded variants of a kind once (`maker(r) -> [pts, paint]`).
  Then `W.place(variants, x, z, { cross, sway, scale, yaw, r, solid })` stamps one on the page.
- `W.put([pts, paint], x, z, opts)`: a one-off printed card. `W.node(node, x, z, { height, yaw, solid })` places
  a construction (boxFold, prismFold, layeredCard...). `W.card(pts, paint, seed, opts)` makes an unhinged card to
  attach to a construction.
- `W.group(x, z, kinds, S, size)`: a cluster of 2-6 different kinds from your stamp set S.
- `W.landmark({ x, z, hinge, burst: ['#hex', ...] })`: the state's landmark. Its postmark is collected when the plane
  passes, and it rises with a confetti burst in those colours. Register exactly one.
- `W.spin(obj, rate, hinge)`: something that turns (sails, a prayer wheel, a fan) while its piece stands.
- `W.rng(seed)`: a seeded random stream.

Density: about 350-450 hinged pieces per state (the engine streams them). Use stamps (`W.stamp`) for anything
repeated. Every print is a layered collage (`P.layer`, `P.parts`, `drawnPiece`), with chunky silhouettes and
contrasting accents (SKILL.md section 1).
