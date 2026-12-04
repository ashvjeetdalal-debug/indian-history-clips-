// Motion helpers: smooth, continuous, "animated" movement for cameras and cards.
// Import in story.js:  import { M } from './motion.js';
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
export const ramp = (f, a, b) => clamp((f - a) / (b - a));
export const M = {
  smooth: (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); },           // smootherstep (glides)
  easeOut: (t) => 1 - Math.pow(1 - clamp(t), 3),                                          // fast start, soft land (reference "burst" moves)
  easeIn: (t) => Math.pow(clamp(t), 3),
  back: (t, s = 1.7) => { t = clamp(t) - 1; return t * t * ((s + 1) * t + s) + 1; },        // overshoot then settle (pops, arrivals)
  anticip: (t, s = 0.12) => { t = clamp(t); return t < 0.25 ? -s * Math.sin(t / 0.25 * Math.PI) : M.back((t - 0.25) / 0.75); }, // wind-up then go
  spring: (t, freq = 3, damp = 5) => { t = Math.max(0, t); return 1 - Math.exp(-damp * t) * Math.cos(freq * 2 * Math.PI * t); },  // settle wobble (t in s)
};
/** Centripetal Catmull-Rom through 3D points; u in [0,1] over the whole path (constant-ish speed). */
export const spline = (pts, u) => {
  const n = pts.length - 1, x = clamp(u) * n, i = Math.min(n - 1, Math.floor(x)), t = x - i;
  const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n, i + 2)];
  return p1.map((_, k) => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t * t * t));
};
/** Camera from keys {f,pos,look,fov,roll,ease?}. 3+ keys inside one glide use a spline (no corners).
 *  Every hold creeps (push-in) so nothing ever freezes; add kicks for impacts. */
export const camFromKeys = (K, f, { creep = 0.0012, kicks = [] } = {}) => {
  let c;
  if (f <= K[0].f) c = { ...K[0] };
  else if (f >= K[K.length - 1].f) c = { ...K[K.length - 1] };
  else {
    const i = K.findIndex((k, j) => f >= k.f && f <= K[j + 1].f), a = K[i], b = K[i + 1];
    const ease = M[b.ease || 'smooth'], t = ease((f - a.f) / (b.f - a.f));
    if (b.path) { // optional via-points for curved moves: b.path = [[x,y,z], ...]
      const pts = [a.pos, ...b.path, b.pos]; c = { pos: spline(pts, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: lerp(a.roll || 0, b.roll || 0, t) };
    } else c = { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: lerp(a.roll || 0, b.roll || 0, t) };
  }
  c.fov *= 1 - creep * Math.max(0, f - K[0].f) * 0.15; // gentle push-in during holds
  for (const k of kicks) { const d = f - k.f; if (d >= 0 && d < 7) { const s = (d % 2 ? -1 : 1) * k.a * (1 - d / 7); c.look = [c.look[0], c.look[1] + s * 3, c.look[2] + s * 2]; c.roll = (c.roll || 0) + s * 20; } }
  return c;
};
/** Idle life for a card: breathing bob + small sway, deterministic per seed. Use on EVERY on-screen character. */
export const idle = (f, seed = 1) => ({
  bob: 0.006 * Math.sin((f + seed * 11) * 0.11),
  tilt: 1.2 * Math.sin((f + seed * 7) * 0.05),
  headTilt: 1.5 * Math.sin((f + seed * 5) * 0.037 + 1),
});
/** Blink: 4-frame lid every 0.5-2.3 s. */
export const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };
/** Walk: phase for step cycles + planted travel. speed m/s, stride m. */
export const walk = (f, f0, speed = 1.1, stride = 0.8) => { const t = Math.max(0, f - f0) / 30; return { dist: t * speed, phase: (t * speed / (2 * stride)) % 1 }; };
/** Round values used in card keys so canvas redraws happen only when the pose visibly changes. */
export const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
/** 7-frame damped camera impact kick helper for camFromKeys({ kicks: [impactKick(f0, 0.14)] }). */
export const impactKick = (f0, amp = 0.14) => ({ f: f0, a: amp });
/** 4-6 frame white transition flash (returns 0..1 intensity for inkU.flash / W_.flash). */
export const flashAt = (f, f0, dur = 6) => { const d = f - f0; return d >= 0 && d < dur ? Math.sin(Math.PI * (d + 0.5) / dur) : 0; };
/** Staggered marching crowd/army positions [{ x, y, z, step, seed, bob, tilt, headTilt, blink }]. */
export const crowdMarch = (f, f0, count = 6, { x0 = -2.2, z0 = 0, dx = 0.85, dz = -1.1, speed = 1.1, y = 0, seed0 = 10 } = {}) => {
  const out = [];
  for (let i = 0; i < count; i++) {
    const w = walk(f, f0 + (i % 3) * 2, speed);
    const id = idle(f, seed0 + i);
    out.push({
      x: x0 + (i % 3) * dx, y, z: z0 + Math.floor(i / 3) * dz + w.dist,
      step: w.phase, seed: seed0 + i, blink: blinkAt(f, seed0 + i),
      bob: id.bob + 0.04 * Math.abs(Math.sin(w.phase * Math.PI * 2)), tilt: id.tilt, headTilt: id.headTilt,
    });
  }
  return out;
};
/** Reference-calibrated lighting presets (from 2fps Ricks Clips study: lum_mean ~0.48, p2 ~0.12, p98 ~0.89). */
export const RICKS_LIGHTS = {
  day: { sky: '#9ecbff', ground: '#6d5e48', hemi: 0.95, sun: '#fff3d6', sunI: 2.1, az: 38, el: 46, fog: '#b9d8f4', fogNear: 45, fogFar: 520, skyTop: '#3e84d6', skyHor: '#cce5ff', sunDisc: '#fff7de', sunSize: 0.0025, sat: 1.15, gain: '#ffffff', lift: '#000000', vig: 0.20, waterDeep: '#245d7a', waterShal: '#4c93ad', glint: '#eef8ff' },
  golden: { sky: '#ffb77a', ground: '#5e3d28', hemi: 0.85, sun: '#ffc078', sunI: 2.3, az: 22, el: 18, fog: '#e8a87c', fogNear: 38, fogFar: 460, skyTop: '#4c4678', skyHor: '#ffba82', sunDisc: '#ffe0a8', sunSize: 0.004, sat: 1.22, gain: '#fff4e6', lift: '#080402', vig: 0.24, waterDeep: '#2b4159', waterShal: '#6b6f7a', glint: '#ffe5bd' },
  nightCamp: { sky: '#243a63', ground: '#2a1d14', hemi: 0.55, sun: '#9cb8e8', sunI: 0.9, az: -120, el: 34, fog: '#1c2a48', fogNear: 30, fogFar: 380, skyTop: '#0d152b', skyHor: '#253961', sunDisc: '#eef4ff', sunSize: 0.0032, sat: 1.10, gain: '#e8efff', lift: '#02040a', vig: 0.28, waterDeep: '#0d1d36', waterShal: '#1f3a5c', glint: '#b8d4ff' },
  stormBlue: { sky: '#526885', ground: '#2e333b', hemi: 0.65, sun: '#b5cbe6', sunI: 1.0, az: -60, el: 40, fog: '#485970', fogNear: 25, fogFar: 320, skyTop: '#1d2738', skyHor: '#566880', sunDisc: '#000000', sunSize: 0, sat: 0.95, gain: '#e0ecff', lift: '#02050c', vig: 0.26, waterDeep: '#182536', waterShal: '#304359', glint: '#a0bad6' },
  darbarTorch: { sky: '#8a583b', ground: '#4a2a1a', hemi: 0.78, sun: '#ffd399', sunI: 1.85, az: 55, el: 32, fog: '#6e452e', fogNear: 22, fogFar: 260, skyTop: '#2c1914', skyHor: '#8c5538', sunDisc: '#000000', sunSize: 0, sat: 1.18, gain: '#fff2de', lift: '#080302', vig: 0.25, waterDeep: '#261a14', waterShal: '#4a3222', glint: '#ffdca8' },
};
