// Reusable multi-part Indian historical 3D set & prop builders (Ricks-grade detail, zero bare boxes).
import * as THREE from './lib/three.module.js';
import * as P from './paint.js';

export function makeSets(scene, grad2) {
  const mat = (tex, col = '#ffffff', opts = {}) => new THREE.MeshToonMaterial({ map: tex || null, color: col, gradientMap: grad2, ...opts });
  const add = (parent, geo, m, x = 0, y = 0, z = 0, cast = true) => {
    const mesh = new THREE.Mesh(geo, m); mesh.position.set(x, y, z); mesh.castShadow = cast; mesh.receiveShadow = true; parent.add(mesh); return mesh;
  };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

  const mSand = mat(P.tex(P.sandstone(21), 2, 2));
  const mSandDark = mat(P.tex(P.sandstone(22, 18, 42, 42), 2, 2));
  const mWood = mat(P.tex(P.planks(23), 1, 1));
  const mBeam = mat(P.tex(P.beam(24, [28, 36, 32]), 1, 1));
  const mCarpet = mat(P.tex(P.carpet(25), 1, 1));
  const mTent = mat(P.tex(P.tentFabric(26), 2, 1), '#ffffff', { side: THREE.DoubleSide });
  const mGold = mat(null, '#d9a845');
  const mIron = mat(null, '#3d424a');

  /** Indian sandstone fort gate with battlements, arched doorway, and studded wooden doors */
  function buildFortGate({ x = 0, y = 0, z = 0, w = 12, h = 7.5, rot = 0 } = {}) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; scene.add(g);
    const sideW = w * 0.32, archW = w - sideW * 2, d = 2.6;
    add(g, box(sideW, h, d), mSand, -w / 2 + sideW / 2, h / 2, 0);
    add(g, box(sideW, h, d), mSand, w / 2 - sideW / 2, h / 2, 0);
    add(g, box(archW, h * 0.38, d), mSand, 0, h - h * 0.19, 0);
    add(g, box(w + 0.4, 0.45, d + 0.3), mSandDark, 0, h + 0.22, 0);
    // Battlements (kanguras)
    for (let bx = -w / 2 + 0.7; bx <= w / 2 - 0.7; bx += 1.4) {
      add(g, box(0.85, 0.85, d * 0.55), mSand, bx, h + 0.85, d * 0.22);
    }
    // Wooden double doors inside arch
    const dh = h * 0.62;
    for (const s of [-1, 1]) {
      const door = add(g, box(archW * 0.46, dh, 0.22), mWood, s * archW * 0.24, dh / 2, -0.3);
      for (let r = 0.6; r < dh - 0.4; r += 0.9) add(g, new THREE.SphereGeometry(0.08, 6, 6), mGold, s * archW * 0.24, r, -0.15);
      door.userData.isDoor = true;
    }
    return g;
  }

  /** Royal darbar tent / shamiana with striped fabric, ornate carpet, ridge poles, and warm interior */
  function buildDarbarTent({ x = 0, y = 0, z = 0, w = 9, d = 10, h = 4.6, rot = 0 } = {}) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; scene.add(g);
    add(g, box(w * 0.78, 0.06, d * 0.82), mCarpet, 0, 0.03, 0, false);
    // Corner wooden poles
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      add(g, new THREE.CylinderGeometry(0.11, 0.13, h, 8), mBeam, sx * w * 0.46, h / 2, sz * d * 0.46);
      add(g, new THREE.SphereGeometry(0.18, 8, 8), mGold, sx * w * 0.46, h + 0.12, sz * d * 0.46);
    }
    // Pitched roof panels
    const slopeW = Math.hypot(w * 0.5, 1.35), ang = Math.atan2(1.35, w * 0.5);
    for (const s of [-1, 1]) {
      const rp = add(g, box(slopeW, 0.08, d + 0.4), mTent, s * w * 0.25, h + 0.65, 0);
      rp.rotation.z = -s * ang;
      const wall = add(g, box(0.08, h, d), mTent, s * w * 0.47, h / 2, 0);
      wall.castShadow = true;
    }
    add(g, box(w * 0.94, h, 0.08), mTent, 0, h / 2, -d * 0.48);
    return g;
  }

  /** Layered Indian leafy tree (banyan / neem / mango style) */
  function buildLeafyTree({ x = 0, y = 0, z = 0, h = 6.5, seed = 31 } = {}) {
    const r = P.rng(seed), g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
    const trunk = add(g, new THREE.CylinderGeometry(0.22, 0.42, h * 0.55, 8), mBeam, 0, h * 0.275, 0);
    trunk.rotation.z = (r() - 0.5) * 0.08;
    const cols = ['#3f782d', '#4d8a36', '#5a993f'];
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2 + r() * 0.5, rad = i === 0 ? 0 : 1.1 + r() * 0.7;
      const c = add(g, new THREE.SphereGeometry(1.35 + r() * 0.55, 10, 8), mat(null, cols[i % 3]), Math.cos(a) * rad, h * 0.62 + (i === 0 ? 0.8 : r() * 0.5), Math.sin(a) * rad);
      c.scale.y = 0.75;
    }
    return g;
  }

  /** 4-wheeled wooden supply cart with spoked wheels and crates */
  function buildWoodenCart({ x = 0, y = 0, z = 0, rot = 0 } = {}) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; scene.add(g);
    add(g, box(1.9, 0.2, 3.2), mWood, 0, 0.75, 0);
    for (const s of [-1, 1]) add(g, box(0.12, 0.75, 3.2), mWood, s * 0.9, 1.2, 0);
    add(g, box(1.9, 0.75, 0.12), mWood, 0, 1.2, -1.55);
    for (const sx of [-1, 1]) for (const sz of [-1.05, 1.05]) {
      const w = add(g, new THREE.CylinderGeometry(0.55, 0.55, 0.14, 12), mBeam, sx * 1.05, 0.55, sz);
      w.rotation.z = Math.PI / 2;
      add(g, new THREE.CylinderGeometry(0.14, 0.14, 0.22, 8), mIron, sx * 1.05, 0.55, sz).rotation.z = Math.PI / 2;
    }
    add(g, box(0.85, 0.75, 0.85), mWood, -0.35, 1.22, -0.4);
    add(g, box(0.75, 0.65, 0.75), mSandDark, 0.35, 1.18, 0.5);
    return g;
  }

  /** Brass lantern with warm flickering PointLight */
  function buildLantern({ x = 0, y = 2.6, z = 0, intensity = 3.2 } = {}) {
    const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
    add(g, new THREE.CylinderGeometry(0.03, 0.03, 0.5, 6), mIron, 0, 0.45, 0, false);
    add(g, new THREE.ConeGeometry(0.24, 0.18, 6), mGold, 0, 0.22, 0);
    const glow = add(g, new THREE.CylinderGeometry(0.13, 0.11, 0.28, 8), new THREE.MeshBasicMaterial({ color: '#ffd980' }), 0, 0, 0, false);
    glow.userData.ndSkip = true;
    const light = new THREE.PointLight('#ffaa44', intensity, 12, 1.6); g.add(light);
    return { group: g, light, update(f) { light.intensity = intensity * (0.9 + 0.1 * Math.sin(f * 0.35)); } };
  }

  /** Royal Indian throne (takht) */
  function buildThrone({ x = 0, y = 0, z = 0, rot = 0 } = {}) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; scene.add(g);
    add(g, box(2.4, 0.35, 2.2), mSandDark, 0, 0.175, 0);
    add(g, box(1.5, 0.65, 1.2), mGold, 0, 0.68, 0);
    add(g, box(1.4, 1.5, 0.22), mGold, 0, 1.5, -0.5);
    add(g, box(1.2, 0.18, 0.95), mat(null, '#a81e24'), 0, 1.06, 0.05);
    return g;
  }

  /** Domed Indian sandstone chhatri / pavilion */
  function buildChhatri({ x = 0, y = 0, z = 0, s = 1 } = {}) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); scene.add(g);
    add(g, box(3.4, 0.4, 3.4), mSandDark, 0, 0.2, 0);
    for (const sx of [-1.2, 1.2]) for (const sz of [-1.2, 1.2]) add(g, new THREE.CylinderGeometry(0.16, 0.2, 2.8, 8), mSand, sx, 1.8, sz);
    add(g, box(3.2, 0.35, 3.2), mSandDark, 0, 3.35, 0);
    add(g, new THREE.SphereGeometry(1.35, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mSand, 0, 3.5, 0);
    add(g, new THREE.ConeGeometry(0.14, 0.7, 6), mGold, 0, 5.1, 0);
    return g;
  }

  /** Wooden signboard with crisp readable text */
  function buildSignboard({ x = 0, y = 0, z = 0, text = 'FORT', rot = 0 } = {}) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ead9b3'; ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = '#3d2817'; ctx.lineWidth = 14; ctx.strokeRect(10, 10, 492, 236);
    ctx.fillStyle = '#1f140e'; ctx.font = 'bold 58px DejaVu Serif, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 128);
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; scene.add(g);
    add(g, box(0.16, 2.2, 0.16), mBeam, 0, 1.1, 0);
    add(g, box(1.8, 0.9, 0.12), mat(P.tex(c)), 0, 1.85, 0.08);
    return g;
  }

  return { buildFortGate, buildDarbarTent, buildLeafyTree, buildWoodenCart, buildLantern, buildThrone, buildChhatri, buildSignboard };
}
