// Clean Ricks-grade Indian History starter story.js (rewrite SHOTS, buildWorld, camAt, actorsAt for each story).
import { camFromKeys, idle, blinkAt, q, RICKS_LIGHTS, impactKick, flashAt, crowdMarch } from './motion.js';

export const TOTAL = 180; // replace with round(voiceDuration * 30)
export const LIGHTS = RICKS_LIGHTS;
export const SHOTS = [
  { id: 1, a: 0, b: 90, light: 'day' },
  { id: 2, a: 90, b: 180, light: 'golden' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f < s.b) || SHOTS[SHOTS.length - 1];
export const lightFor = (S) => LIGHTS[S.light] || LIGHTS.day;

export function buildWorld({ world, sets, add, tbox, texM, addGrassPatch, addSunBeam, addCampfire, P }) {
  // Cobble courtyard path leading through the fort gate
  add(tbox(7.5, 0.08, 46, 3), texM(P.cobble(5), 1, 1), 0, 0.04, 4, world, { cast: false });
  sets.buildFortGate({ x: 0, z: -12, w: 15, h: 8 });
  sets.buildDarbarTent({ x: -7, z: 6, w: 8, d: 9, rot: 0.25 });
  sets.buildThrone({ x: -7, z: 4.5, rot: 0.25 });
  sets.buildWoodenCart({ x: 6.5, z: 2, rot: -0.4 });
  sets.buildChhatri({ x: 10, z: -8, s: 1 });
  sets.buildSignboard({ x: 3.4, z: -2, text: 'DECCAN', rot: -0.2 });
  for (const [tx, tz, s] of [[-13, -6, 1], [14, -4, 2], [-14, 10, 3], [13, 12, 4]]) sets.buildLeafyTree({ x: tx, z: tz, seed: s });
  addSunBeam(world, { x: 0, y: 4.5, z: -8, rTop: 0.9, rBot: 3.2, h: 10, rz: -0.3 });
  return [
    addGrassPatch(world, { x: -4.5, z: 3, w: 7, d: 14, count: 320, seed: 12 }),
    addGrassPatch(world, { x: 5.5, z: 3, w: 7, d: 14, count: 320, seed: 13 }),
    addCampfire(world, { x: 3.2, z: 6.5, intensity: 4.5 }),
    sets.buildLantern({ x: -5.5, y: 2.9, z: 8, intensity: 3 }),
  ];
}

export const camAt = (f) => camFromKeys([
  { f: 0, pos: [0.6, 1.7, 13.5], look: [0, 1.5, 0], fov: 38 },
  { f: 90, pos: [-2.2, 1.9, 9.5], look: [-1.5, 1.4, 2], fov: 36, ease: 'easeOut' },
  { f: 180, pos: [-4.5, 1.75, 10.2], look: [-6.5, 1.35, 4.5], fov: 34, roll: 3 },
], f, { kicks: [impactKick(92, 0.12)] });

export const dofAt = (f) => ({ focus: f < 90 ? 11 : 7.5, cinf: f < 90 ? 6 : 11, near: 1 });
export const worldAt = (f) => ({ flash: flashAt(f, 88, 5), scope: false });
export const worldState = () => {};

export const actorsAt = (f, T) => {
  const id1 = idle(f, 3), bl1 = blinkAt(f, 3);
  return [
    {
      x: 0.2, y: 0, z: 2.5, s: 1,
      key: `king_${q(id1.bob)}_${q(id1.tilt)}_${bl1}`,
      draw: (p) => T.romanFront(p, 'rajput_king', { expr: f > 90 ? 'angry' : 'neutral', blink: bl1, L: 'hip', R: 'spear', ...id1 }),
    },
    ...crowdMarch(f, 0, 3, { x0: -1.8, z0: -4, dx: 1.6, dz: -1.8, speed: 0.8 }).map((m, i) => ({
      x: m.x, y: m.y, z: m.z, s: 0.95, alpha: f > 90 ? 0.55 : 1,
      key: `g${i}_${q(m.step, 1)}_${m.blink}`,
      draw: (p) => T.romanFront(p, 'maratha_armor', { expr: 'neutral', step: m.step, blink: m.blink, bob: m.bob, tilt: m.tilt }),
    })),
  ];
};

export const fxAt = (f, T) => (f >= 92 && f < 108 ? [{
  x: 0.2, y: 1.2, z: 2.7, s: 1.4, shadow: false, blob: false,
  key: `sw_${f}`, draw: (p) => T.fxShockwave(p, (f - 92) / 16),
}] : []);
