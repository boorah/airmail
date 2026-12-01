// airmail / audio.js: each territory's own music and air (references/sound.md: music leads, paper punctuates; soft,
// low, sparse). No samples: the kit's felt piano, harp and bells (paper-music.js) and filtered noise for the air.
// Every state module brings its own `score`, `air`, `accent` (an occasional sound of the place) and `chime` (its
// postmark flourish). All pieces play on one AudioContext; setWeights() crossfades them (equal power) as the plane
// crosses the seams, the way the light changes.
import { FeltPianoPlayer, scheduleHarpPluck, scheduleWarmBell } from 'papercraft/lib/paper-music.js';

// helpers the state scores use
/** A broken chord per bar, as the kit's recipe plays it: beats 0, .5, 1, 1.5, 2.5, 3.5 on chord tones 0 1 2 3 2 1. */
export const broken = ([b, t1, t2, t3], vb = 0.28, vt = 0.15) => [[0, b, vb], [0.5, t1, vt], [1, t2, vt * 1.08], [1.5, t3, vt], [2.5, t2, vt * 0.95], [3.5, t1, vt * 0.9]];
/** A sparse drone bar: the root low, the fifth, then the octave and the third rising. */
export const drone = ([b, f, o, t], vb = 0.3, vt = 0.14) => [[0, b, vb], [1.5, f, vt], [2.5, o, vt * 1.05], [3.25, t, vt * 0.85]];
/** A melody line: [[beat, midi, relative velocity?]] at a base velocity. */
export const mel = (notes, v = 0.2) => notes.map(([beat, m, k = 1]) => [beat, m, v * k]);

// the air: a looped noise buffer through a filter, its level drifting on slow swells
function air(ctx, { type = 'lowpass', freq = 600, q = 0.5, level = 0.012 } = {}, seed = 1) {
  const n = ctx.sampleRate * 4, buf = ctx.createBuffer(2, n, ctx.sampleRate);
  let s = seed * 9301 + 49297;
  for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); let b = 0; for (let i = 0; i < n; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; const w = s / 0x3fffffff - 1; b = b * 0.97 + w * 0.03; d[i] = b * 6; } }
  for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch), f = ctx.sampleRate * 0.25; for (let i = 0; i < f; i++) { const k = i / f; d[i] = d[i] * k + d[n - f + i] * (1 - k); } }   // a seamless loop
  const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      // MP3 adds a few ms of encoder silence at both ends: loop inside them so the wrap has no dropout
      src.loopStart = 0.06; src.loopEnd = buf.duration - 0.06;
  const filt = ctx.createBiquadFilter(); filt.type = type; filt.frequency.value = freq; filt.Q.value = q;
  const g = ctx.createGain(); g.gain.value = 0;
  src.connect(filt); filt.connect(g); g.connect(ctx.destination); src.start();
  return { g, filt, level, freq };
}

// recorded ambience (CC0 field recordings, audio/README.md): seamless loops, loaded after the first gesture in journey
// order and started silent; their gains follow the same crossfade weights as the music
function ambience(ctx, layers, onReady) {
  return layers.map((l) => {
    const g = ctx.createGain(); g.gain.value = 0; g.connect(ctx.destination);
    const L = { g, level: l.gain ?? 0.5, ready: false };
    L.load = () => fetch(l.src).then((r) => r.arrayBuffer()).then((b) => ctx.decodeAudioData(b)).then((buf) => {
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      src.connect(g); src.start(ctx.currentTime + 0.05, 0.06 + Math.random() * buf.duration * 0.5); L.ready = true; onReady();
    }).catch((e) => console.warn('airmail: ambience failed', l.src, e));
    return L;
  });
}

export function createAudio(states) {
  const N = states.length;
  const players = states.map((s) => new FeltPianoPlayer(s.score || { bars: [] }));
  let ctx = null, airs = [], ambs = [], started = false, enabled = true, timer = null, rnd = 0.31;
  let weights = states.map((_, i) => (i === 0 ? 1 : 0));
  const next = states.map(() => 0);
  try { enabled = localStorage.getItem('airmail.sound') !== 'off'; } catch { /* private mode */ }
  const r = () => { rnd = (rnd * 9301 + 0.49297) % 1; return rnd; };

  function apply(tau = 0.6) {
    if (!ctx) return;
    const now = ctx.currentTime, on = enabled ? 1 : 0;
    players.forEach((p, i) => p.chain?.master.gain.setTargetAtTime((states[i].score?.gain ?? 0.5) * weights[i] * on, now, tau));
    airs.forEach((a, i) => a?.g.gain.setTargetAtTime(a.level * weights[i] * on, now, tau));
    ambs.forEach((ls, i) => ls.forEach((l) => l.g.gain.setTargetAtTime(l.level * weights[i] * on, now, Math.max(tau, 0.8))));
  }
  // now and then the place's own sound (a bird, a bell, a temple bowl); the air swells on its own clock
  function tick() {
    if (!ctx) return;
    const now = ctx.currentTime;
    if (enabled && ctx.state === 'running') {
      states.forEach((s, i) => {
        const w = weights[i], a = s.accent, bus = players[i].chain?.bus;
        if (a && w > 0.5 && bus && now > next[i]) {
          const notes = a.notes || [72];
          const m = notes[Math.floor(r() * notes.length)];
          if (a.kind === 'bell') scheduleWarmBell(ctx, bus, m, now + 0.05, { vel: a.vel ?? 0.05, pan: (r() - 0.5) * 0.8, dur: a.dur ?? 3 });
          else { scheduleHarpPluck(ctx, bus, m, now + 0.05, { vel: a.vel ?? 0.045, pan: r() - 0.5, dur: a.dur ?? 0.7 }); if (a.pair) scheduleHarpPluck(ctx, bus, m + a.pair, now + 0.17, { vel: (a.vel ?? 0.045) * 0.9, pan: r() - 0.5, dur: a.dur ?? 0.7 }); }
          const [lo, hi] = a.every || [8, 16]; next[i] = now + lo + r() * (hi - lo);
        }
        const A = airs[i];
        if (A && w > 0.01) { A.g.gain.setTargetAtTime(A.level * w * (0.6 + r() * 0.8), now, 1.6); A.filt.frequency.setTargetAtTime(A.freq * (0.8 + r() * 0.45), now, 2); }
      });
    }
    timer = setTimeout(tick, 2200);
  }

  return {
    /** Call inside a click / tap / key handler: browsers start audio only from a user gesture. */
    unlock() {
      if (!ctx) {
        const AC = window.AudioContext || window['webkitAudioContext'];
        try { ctx = new AC({ sampleRate: 48000 }); } catch { ctx = new AC(); }
        players.forEach((p) => p.unlock(ctx));
        airs = states.map((s, i) => (s.air && !s.ambience ? air(ctx, s.air, i * 7 + 3) : null));
        ambs = states.map((s) => (s.ambience ? ambience(ctx, s.ambience, () => apply(0.8)) : []));
        // the state the plane is in loads first, then outward along the journey
        const here = weights.indexOf(Math.max(...weights));
        const order = states.map((_, i) => i).sort((a, b) => Math.abs(a - here) - Math.abs(b - here));
        order.reduce((p, i) => p.then(() => Promise.all(ambs[i].map((l) => l.load()))), Promise.resolve());
      }
      if (ctx.state === 'suspended') ctx.resume();
      if (!started) {
        started = true;
        // start() raises each piece to full gain once its notes are ready: the weights are re-applied after
        players.forEach((p) => p.start().then(() => apply(0.05)));
        apply(0.05); states.forEach((_, i) => { next[i] = ctx.currentTime + 4 + i; }); tick();
      }
    },
    /** One weight per state (they sum to ~1): the crossfade. */
    setWeights(w) { if (w.every((v, i) => Math.abs(v - weights[i]) < 0.004)) return; weights = w.slice(0, N); apply(); },
    setEnabled(on) { enabled = on; try { localStorage.setItem('airmail.sound', on ? 'on' : 'off'); } catch { /* private mode */ } apply(0.15); },
    get enabled() { return enabled; },
    get running() { return !!ctx && ctx.state === 'running'; },
    /** A postmark: the state's chime as a harp flourish (the music bus: the mute silences it too). */
    chime(i) { const p = players[i]; if (enabled && p) p.chime(states[i].chime || [60, 64, 67, 72], { vel: 0.1, step: 0.09 }); },
    /** A landmark rising: one low warm note of that state's key. */
    bell(i) { const p = players[i]; if (enabled && ctx && ctx.state === 'running' && p.chain) scheduleWarmBell(ctx, p.chain.bus, (states[i].chime || [60])[0], ctx.currentTime + 0.05, { vel: 0.07, dur: 3 }); },
    stop() { if (timer) clearTimeout(timer); players.forEach((p) => p.stop()); },
  };
}
