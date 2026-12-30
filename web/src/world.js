import * as THREE from 'three';
import {
  createLaunchpadTexture,
  createSoftCloudTexture,
  createTerrainDetailTexture,
} from './textures.js';

export const WORLD_RADIUS = 265;
export const OCEAN_LEVEL = -4.2;
export const PAD_POS = new THREE.Vector3(0, 0, -11);

// Deterministic pseudo-random for consistent world landmarks
function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Exact height function for Aurelia open-world terrain.
 * Smooth flat launchpad plateau around (0, -11), crystal valley,
 * eastern ridge arch, western crater basin, and northern twin peaks.
 */
export function getGroundHeight(x, z) {
  const r = Math.hypot(x, z);
  const padDist = Math.hypot(x - PAD_POS.x, z - PAD_POS.z);

  // Rolling base alien hills
  let h =
    Math.sin(x * 0.024) * 4.2 +
    Math.cos(z * 0.027) * 3.8 +
    Math.sin((x + z) * 0.015) * 5.2 +
    Math.sin(x * 0.07 + 1.2) * Math.cos(z * 0.065) * 1.6 +
    Math.sin(x * 0.14) * Math.cos(z * 0.13) * 0.45;

  // Northern Twin Peaks mountain range (rising dramatically toward cloud line!)
  const p1 = Math.hypot(x - 58, z + 112);
  const p2 = Math.hypot(x + 68, z + 128);
  h += Math.exp(-(p1 * p1) / 2600) * 38;
  h += Math.exp(-(p2 * p2) / 2100) * 32;

  // Eastern scenic ridge for the Ancient Ring Gate
  const ridge = Math.hypot(x - 108, z - 8);
  h += Math.exp(-(ridge * ridge) / 1800) * 16;

  // Western Coral Crater Basin
  const craterDist = Math.hypot(x + 104, z - 34);
  if (craterDist < 42) {
    const t = craterDist / 42;
    const rim = Math.exp(-Math.pow((t - 0.82) / 0.18, 2)) * 8.5;
    const bowl = -(1 - t * t) * 3.8;
    h += rim + bowl;
  }

  // Southern overlook hills
  const sHill = Math.hypot(x - 20, z - 120);
  h += Math.exp(-(sHill * sHill) / 2800) * 18;

  // Flatten smoothly around the Starport Launchpad & spawn area
  const spawnDist = Math.hypot(x, z - 4);
  const flatDist = Math.min(padDist, spawnDist);
  if (flatDist < 34) {
    const t = THREE.MathUtils.smoothstep(flatDist, 14, 34);
    h *= t;
  }

  // Island falloff into shimmering cosmic ocean at outer edge
  if (r > 185) {
    const t = THREE.MathUtils.smoothstep(r, 185, WORLD_RADIUS);
    h = THREE.MathUtils.lerp(h, OCEAN_LEVEL - 5.5, t);
  }

  return h;
}

export function createAtmosphereSky() {
  const geo = new THREE.SphereGeometry(1400, 32, 24);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    transparent: true,
    uniforms: {
      uTopColor: { value: new THREE.Color(0x1f0d54) },
      uMidColor: { value: new THREE.Color(0x52299e) },
      uHorizonColor: { value: new THREE.Color(0xe18aff) },
      uSunDir: { value: new THREE.Vector3(-0.45, 0.38, -0.81).normalize() },
      uOpacity: { value: 1.0 },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunDir;
      uniform float uOpacity;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y, -0.25, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(-0.08, 0.32, h));
        col = mix(col, uTopColor, smoothstep(0.26, 0.88, h));

        // Warm cosmic sun halo
        float sunAmt = max(dot(normalize(vDir), uSunDir), 0.0);
        col += vec3(1.0, 0.72, 0.96) * pow(sunAmt, 14.0) * 0.48;
        col += vec3(1.0, 0.94, 0.85) * pow(sunAmt, 160.0) * 0.85;

        // Subtle pink-cyan horizon band
        float band = exp(-pow((vDir.y - 0.02) * 7.0, 2.0));
        col += vec3(0.35, 0.55, 0.9) * band * 0.16;

        gl_FragColor = vec4(col, uOpacity);
      }
    `,
  });
  const sky = new THREE.Mesh(geo, mat);
  sky.renderOrder = -10;
  return { sky, mat };
}

export function buildHomeWorld(scene) {
  const group = new THREE.Group();
  scene.add(group);

  // Terrain mesh with rich height + slope vertex coloring
  const segs = 136;
  const size = WORLD_RADIUS * 2.15;
  const groundGeo = new THREE.PlaneGeometry(size, size, segs, segs);
  groundGeo.rotateX(-Math.PI / 2);
  const pos = groundGeo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  const cSand = new THREE.Color(0x523b8f);
  const cMoss = new THREE.Color(0x4b2f88);
  const cGrass = new THREE.Color(0x3a6f9c);
  const cHigh = new THREE.Color(0x885bc9);
  const cPeak = new THREE.Color(0xe6dcff);
  const cPad = new THREE.Color(0x40336b);
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = getGroundHeight(x, z);
    pos.setY(i, y);

    const padDist = Math.hypot(x - PAD_POS.x, z - PAD_POS.z);
    if (y < OCEAN_LEVEL + 1.4) {
      tmp.copy(cSand);
    } else if (y < 6) {
      tmp.copy(cMoss).lerp(cGrass, THREE.MathUtils.clamp((y + 1) / 7, 0, 1) * 0.55);
    } else if (y < 19) {
      tmp.copy(cMoss).lerp(cHigh, THREE.MathUtils.clamp((y - 6) / 13, 0, 1));
    } else {
      tmp.copy(cHigh).lerp(cPeak, THREE.MathUtils.clamp((y - 19) / 18, 0, 1));
    }

    // Subtle alien cyan meadow shimmer around crystal grove
    const groveDist = Math.hypot(x + 48, z + 38);
    if (groveDist < 42) {
      tmp.lerp(new THREE.Color(0x389ea8), (1 - groveDist / 42) * 0.38);
    }

    if (padDist < 22) {
      tmp.lerp(cPad, 1 - THREE.MathUtils.smoothstep(padDist, 10, 22));
    }

    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }

  groundGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  groundGeo.computeVertexNormals();

  const detailTex = createTerrainDetailTexture();
  const groundMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: detailTex,
    roughness: 0.88,
    metalness: 0.06,
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.receiveShadow = true;
  group.add(ground);

  // Shimmering cosmic ocean surrounding the island
  const oceanGeo = new THREE.CircleGeometry(1150, 64);
  oceanGeo.rotateX(-Math.PI / 2);
  const oceanMat = new THREE.MeshStandardMaterial({
    color: 0x24347a,
    emissive: 0x160f42,
    emissiveIntensity: 0.55,
    roughness: 0.16,
    metalness: 0.65,
    transparent: true,
    opacity: 0.88,
  });
  const ocean = new THREE.Mesh(oceanGeo, oceanMat);
  ocean.position.y = OCEAN_LEVEL;
  group.add(ocean);

  // === STARPORT LAUNCHPAD ===
  const padGroup = new THREE.Group();
  padGroup.position.copy(PAD_POS);
  group.add(padGroup);

  const padBase = new THREE.Mesh(
    new THREE.CylinderGeometry(11.5, 13.5, 0.9, 40),
    new THREE.MeshStandardMaterial({ color: 0x30294c, roughness: 0.55, metalness: 0.35 })
  );
  padBase.position.y = 0.05;
  padBase.receiveShadow = true;
  padGroup.add(padBase);

  const padTop = new THREE.Mesh(
    new THREE.CircleGeometry(11.2, 48),
    new THREE.MeshStandardMaterial({
      map: createLaunchpadTexture(),
      roughness: 0.45,
      metalness: 0.3,
      emissive: 0x2a1455,
      emissiveIntensity: 0.4,
    })
  );
  padTop.rotation.x = -Math.PI / 2;
  padTop.position.y = 0.52;
  padTop.receiveShadow = true;
  padGroup.add(padTop);

  // Glowing beacon pillars around the pad
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0x5ff6ff });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.22, 2.2, 8),
      new THREE.MeshStandardMaterial({ color: 0x453b6e, metalness: 0.5, roughness: 0.4 })
    );
    pole.position.set(Math.cos(a) * 10.7, 1.1, Math.sin(a) * 10.7);
    padGroup.add(pole);

    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), beaconMat);
    bulb.position.set(Math.cos(a) * 10.7, 2.35, Math.sin(a) * 10.7);
    padGroup.add(bulb);
  }

  // Vertical sky guide beam above pad (subtle, visible from clouds & orbit!)
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 2.2, 170, 16, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0x62f2ff,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  beam.position.set(0, 85, 0);
  padGroup.add(beam);

  // Control Tower beside the launchpad
  const tower = new THREE.Group();
  tower.position.set(17, getGroundHeight(17, -14), -14);
  const tShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(1.1, 1.8, 11.5, 10),
    new THREE.MeshStandardMaterial({ color: 0xd8d3f2, roughness: 0.4, metalness: 0.25 })
  );
  tShaft.position.y = 5.75;
  tShaft.castShadow = true;
  tower.add(tShaft);

  const tCab = new THREE.Mesh(
    new THREE.CylinderGeometry(3.4, 2.1, 2.4, 12),
    new THREE.MeshStandardMaterial({ color: 0x3b2c68, roughness: 0.35, metalness: 0.45 })
  );
  tCab.position.y = 11.6;
  tCab.castShadow = true;
  tower.add(tCab);

  const tGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(3.15, 2.85, 1.05, 12),
    new THREE.MeshBasicMaterial({ color: 0x69f7ff })
  );
  tGlass.position.y = 11.7;
  tower.add(tGlass);

  const tRoof = new THREE.Mesh(
    new THREE.ConeGeometry(3.6, 1.6, 12),
    new THREE.MeshStandardMaterial({ color: 0x7c4dff, roughness: 0.35 })
  );
  tRoof.position.y = 13.5;
  tower.add(tRoof);

  // Spinning radar dish
  const radarPivot = new THREE.Group();
  radarPivot.position.y = 14.8;
  const dish = new THREE.Mesh(
    new THREE.SphereGeometry(1.2, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.42),
    new THREE.MeshStandardMaterial({ color: 0xeff2ff, side: THREE.DoubleSide, roughness: 0.4 })
  );
  dish.rotation.x = Math.PI * 0.65;
  radarPivot.add(dish);
  tower.add(radarPivot);
  group.add(tower);

  // Fuel Tanks near pad
  const tankMat = new THREE.MeshStandardMaterial({ color: 0xe3dcff, roughness: 0.35, metalness: 0.35 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0x9b4dff, roughness: 0.3 });
  for (let i = 0; i < 2; i++) {
    const tx = -15 - i * 3.5;
    const tz = -15 + i * 2;
    const tank = new THREE.Mesh(new THREE.CapsuleGeometry(1.15, 3.2, 6, 14), tankMat);
    tank.position.set(tx, getGroundHeight(tx, tz) + 2.6, tz);
    tank.castShadow = true;
    group.add(tank);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.55, 14), stripeMat);
    band.position.copy(tank.position);
    group.add(band);
  }

  // === ANCIENT RING GATE (Eastern Ridge) ===
  const archX = 108;
  const archZ = 8;
  const archY = getGroundHeight(archX, archZ);
  const arch = new THREE.Group();
  arch.position.set(archX, archY + 8, archZ);
  arch.rotation.y = Math.PI * 0.46;
  const archOuter = new THREE.Mesh(
    new THREE.TorusGeometry(11, 1.35, 12, 36),
    new THREE.MeshStandardMaterial({ color: 0x5f4694, roughness: 0.6, metalness: 0.25 })
  );
  archOuter.castShadow = true;
  arch.add(archOuter);
  const archGlow = new THREE.Mesh(
    new THREE.TorusGeometry(9.6, 0.22, 8, 48),
    new THREE.MeshBasicMaterial({ color: 0x62fff5 })
  );
  arch.add(archGlow);
  group.add(arch);

  // === TWIN PEAKS OBSERVATORY ===
  const obsX = 58;
  const obsZ = -112;
  const obsY = getGroundHeight(obsX, obsZ);
  const obs = new THREE.Group();
  obs.position.set(obsX, obsY - 1, obsZ);
  const obsBase = new THREE.Mesh(
    new THREE.CylinderGeometry(6, 7.4, 5, 16),
    new THREE.MeshStandardMaterial({ color: 0xd9d2f7, roughness: 0.4 })
  );
  obsBase.position.y = 2.5;
  obs.add(obsBase);
  const obsDome = new THREE.Mesh(
    new THREE.SphereGeometry(5.8, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
    new THREE.MeshStandardMaterial({ color: 0x6e44cf, roughness: 0.28, metalness: 0.5 })
  );
  obsDome.position.y = 5.0;
  obs.add(obsDome);
  const obsBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.9, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xffd778 })
  );
  obsBeacon.position.y = 11.4;
  obs.add(obsBeacon);
  group.add(obs);

  // === INSTANCED ROCKS ===
  const rockGeo = new THREE.DodecahedronGeometry(1, 0);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x634893, roughness: 0.92 });
  const rockCount = 135;
  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
  rocks.castShadow = true;
  rocks.receiveShadow = true;
  const dummy = new THREE.Object3D();
  for (let i = 0; i < rockCount; i++) {
    const a = hash(i * 3.1) * Math.PI * 2;
    const rad = 24 + hash(i * 7.3) * 165;
    const x = Math.cos(a) * rad;
    const z = Math.sin(a) * rad;
    const y = getGroundHeight(x, z);
    const s = 0.7 + hash(i * 11.7) * 2.8;
    dummy.position.set(x, y + s * 0.22, z);
    dummy.rotation.set(hash(i) * 3, hash(i * 2) * 3, hash(i * 5) * 3);
    dummy.scale.set(s * (0.8 + hash(i * 13) * 0.6), s * (0.45 + hash(i * 17) * 0.7), s);
    dummy.updateMatrix();
    rocks.setMatrixAt(i, dummy.matrix);
  }
  group.add(rocks);

  // === ALIEN TREES & GLOWING CRYSTAL GROVE ===
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x452b70, roughness: 0.85 });
  const leafPalette = [0xa855f7, 0xec4899, 0x38bdf8, 0x5ef0d4];
  const leafMats = leafPalette.map(
    (c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.26, roughness: 0.5 })
  );
  const treeCount = 64;
  for (let i = 0; i < treeCount; i++) {
    const a = hash(i * 5.7 + 10) * Math.PI * 2;
    const rad = 26 + hash(i * 9.1 + 2) * 145;
    const x = Math.cos(a) * rad;
    const z = Math.sin(a) * rad;
    if (Math.hypot(x - PAD_POS.x, z - PAD_POS.z) < 26) continue;
    const y = getGroundHeight(x, z);
    if (y < OCEAN_LEVEL + 1.5 || y > 24) continue;

    const tg = new THREE.Group();
    tg.position.set(x, y, z);
    const h = 3.2 + hash(i * 2.9) * 4.5;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.42, h, 7), trunkMat);
    trunk.position.y = h * 0.5;
    trunk.castShadow = true;
    tg.add(trunk);

    const lm = leafMats[i % leafMats.length];
    const cap = new THREE.Mesh(new THREE.SphereGeometry(1.6 + hash(i * 4.2) * 1.4, 9, 7), lm);
    cap.scale.set(1.25, 0.55, 1.25);
    cap.position.y = h + 0.2;
    cap.castShadow = true;
    tg.add(cap);
    group.add(tg);
  }

  // Luminous Crystal Spires (Northwest Grove + scattered clusters)
  const spireGeo = new THREE.ConeGeometry(1, 5.2, 6);
  const spireMat = new THREE.MeshStandardMaterial({
    color: 0x7df9ff,
    emissive: 0x3b6aff,
    emissiveIntensity: 0.85,
    roughness: 0.16,
    metalness: 0.3,
  });
  const spireCount = 46;
  const spires = new THREE.InstancedMesh(spireGeo, spireMat, spireCount);
  for (let i = 0; i < spireCount; i++) {
    let x, z;
    if (i < 24) {
      // Crystal Grove cluster
      const a = hash(i * 6.3) * Math.PI * 2;
      const r = 4 + hash(i * 8.1) * 32;
      x = -48 + Math.cos(a) * r;
      z = -38 + Math.sin(a) * r;
    } else {
      // Scattered spires around planet
      const a = hash(i * 12.1) * Math.PI * 2;
      const r = 36 + hash(i * 14.3) * 130;
      x = Math.cos(a) * r;
      z = Math.sin(a) * r;
    }
    const y = getGroundHeight(x, z);
    const s = 0.7 + hash(i * 15.7) * 1.9;
    dummy.position.set(x, y + s * 1.9, z);
    dummy.rotation.set((hash(i) - 0.5) * 0.45, hash(i * 3) * Math.PI, (hash(i * 7) - 0.5) * 0.45);
    dummy.scale.set(s * 0.55, s * 1.25, s * 0.55);
    dummy.updateMatrix();
    spires.setMatrixAt(i, dummy.matrix);
  }
  group.add(spires);

  // Giant glowing mushrooms in the western Coral Crater Basin
  for (let i = 0; i < 16; i++) {
    const a = hash(i * 3.9 + 5) * Math.PI * 2;
    const r = 6 + hash(i * 7.7) * 28;
    const x = -104 + Math.cos(a) * r;
    const z = 34 + Math.sin(a) * r;
    const y = getGroundHeight(x, z);
    const mg = new THREE.Group();
    mg.position.set(x, y, z);
    const mh = 2.5 + hash(i * 4.4) * 3.5;
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.55, mh, 8),
      new THREE.MeshStandardMaterial({ color: 0xe6d6ff, roughness: 0.65 })
    );
    stem.position.y = mh * 0.5;
    mg.add(stem);
    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(2.1 + hash(i * 2.1) * 1.4, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55),
      new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xff62c8 : 0x62ffe0,
        emissive: i % 2 === 0 ? 0xc02080 : 0x16a090,
        emissiveIntensity: 0.55,
        roughness: 0.35,
      })
    );
    cap.position.y = mh;
    mg.add(cap);
    group.add(mg);
  }

  // === FLOATING SKY ISLANDS (inside the cloud layer! Landable on foot or by rocket!) ===
  const floatingIslands = [];
  const islandSpecs = [
    { x: 0, y: 66, z: -78, r: 16 },
    { x: -66, y: 58, z: -18, r: 13 },
    { x: 74, y: 74, z: -34, r: 14 },
    { x: 24, y: 88, z: 58, r: 12 },
  ];
  const islandTopMat = new THREE.MeshStandardMaterial({ color: 0x5c3db5, roughness: 0.78 });
  const islandBottomMat = new THREE.MeshStandardMaterial({ color: 0x3b2663, roughness: 0.92 });
  for (const spec of islandSpecs) {
    const ig = new THREE.Group();
    ig.position.set(spec.x, spec.y, spec.z);

    // Flat grassy/purple walkable top deck
    const top = new THREE.Mesh(new THREE.CylinderGeometry(spec.r, spec.r * 0.88, 3.2, 18), islandTopMat);
    top.position.y = -1.6;
    top.receiveShadow = true;
    ig.add(top);

    // Tapered rocky underside
    const under = new THREE.Mesh(new THREE.ConeGeometry(spec.r * 0.86, spec.r * 1.1, 14), islandBottomMat);
    under.rotation.x = Math.PI;
    under.position.y = -3.2 - spec.r * 0.55;
    ig.add(under);

    // Glowing levitation crystal under the island
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(2.4, 0),
      new THREE.MeshBasicMaterial({ color: 0x62fff5 })
    );
    core.position.y = -3.4 - spec.r * 1.12;
    ig.add(core);

    // Mini glowing ring beacon on top
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(spec.r * 0.86, 0.2, 8, 36),
      new THREE.MeshBasicMaterial({ color: 0xc57aff })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.08;
    ig.add(ring);

    group.add(ig);
    floatingIslands.push({ x: spec.x, y: spec.y, z: spec.z, r: spec.r, mesh: ig, baseY: spec.y });
  }

  // === VOLUMETRIC-STYLE LAYERED 3D CLOUDS ===
  const cloudGroup = new THREE.Group();
  scene.add(cloudGroup);
  const clouds = [];
  const puffGeo = new THREE.SphereGeometry(1, 9, 7);
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xf7ecff,
    emissive: 0x9b6ae8,
    emissiveIntensity: 0.28,
    roughness: 0.95,
    metalness: 0,
    transparent: true,
    opacity: 0.88,
  });

  // Three cloud decks: low scenic wisps (46-62), dense main deck (78-98), high stratosphere cirrus (112-132)
  const cloudSpecs = [
    { count: 28, yMin: 46, yMax: 62, rMin: 35, rMax: 310, scaleMin: 1.0, scaleMax: 2.0 },
    { count: 38, yMin: 78, yMax: 98, rMin: 15, rMax: 420, scaleMin: 1.4, scaleMax: 2.8 },
    { count: 26, yMin: 112, yMax: 132, rMin: 10, rMax: 480, scaleMin: 1.8, scaleMax: 3.3 },
  ];

  let cloudId = 0;
  for (const deck of cloudSpecs) {
    for (let i = 0; i < deck.count; i++) {
      cloudId++;
      const cluster = new THREE.Group();
      const ang = hash(cloudId * 3.7) * Math.PI * 2;
      const dist = deck.rMin + hash(cloudId * 6.9) * (deck.rMax - deck.rMin);
      const cy = deck.yMin + hash(cloudId * 11.3) * (deck.yMax - deck.yMin);
      const baseScale = deck.scaleMin + hash(cloudId * 17.1) * (deck.scaleMax - deck.scaleMin);

      const puffs = 4 + (cloudId % 4);
      for (let p = 0; p < puffs; p++) {
        const pm = new THREE.Mesh(puffGeo, cloudMat);
        const px = (p - puffs / 2) * 5.2 + (hash(cloudId * 21 + p) - 0.5) * 4;
        const py = (hash(cloudId * 27 + p) - 0.35) * 2.8;
        const pz = (hash(cloudId * 31 + p) - 0.5) * 6.5;
        const pr = (4.2 + hash(cloudId * 37 + p) * 3.8) * baseScale;
        pm.position.set(px * baseScale * 0.55, py * baseScale * 0.45, pz * baseScale * 0.5);
        pm.scale.set(pr * 1.45, pr * 0.58, pr * 1.05);
        cluster.add(pm);
      }
      cluster.position.set(Math.cos(ang) * dist, cy, Math.sin(ang) * dist);
      cluster.rotation.y = hash(cloudId * 41) * Math.PI * 2;
      cloudGroup.add(cluster);
      clouds.push({
        mesh: cluster,
        speed: 1.4 + hash(cloudId * 47) * 2.2,
        y: cy,
        limit: 520,
      });
    }
  }

  // Soft misty cloud-layer sprites that rush past during ascent/descent
  const mistTex = createSoftCloudTexture();
  const mistMat = new THREE.SpriteMaterial({
    map: mistTex,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    color: 0xf4e4ff,
  });
  for (let i = 0; i < 36; i++) {
    const sp = new THREE.Sprite(mistMat);
    const a = hash(i * 9.3 + 200) * Math.PI * 2;
    const d = 15 + hash(i * 12.7 + 200) * 240;
    const y = 72 + hash(i * 5.1 + 200) * 52;
    sp.position.set(Math.cos(a) * d, y, Math.sin(a) * d);
    const s = 48 + hash(i * 8.4) * 56;
    sp.scale.set(s, s * 0.52, 1);
    cloudGroup.add(sp);
  }

  function update(dt, elapsed, camY) {
    radarPivot.rotation.y += dt * 0.9;
    archGlow.rotation.z += dt * 0.4;
    beam.rotation.y += dt * 0.25;

    // Gentle drift for clouds
    for (const c of clouds) {
      c.mesh.position.x += c.speed * dt;
      if (c.mesh.position.x > c.limit) c.mesh.position.x = -c.limit;
    }

    // Subtle breathing glow on floating islands
    for (let i = 0; i < floatingIslands.length; i++) {
      const fi = floatingIslands[i];
      fi.mesh.position.y = fi.baseY + Math.sin(elapsed * 0.6 + i * 1.7) * 0.35;
      fi.y = fi.mesh.position.y;
    }

    // Fade local home world smoothly once deep in outer space
    const vis = 1 - THREE.MathUtils.smoothstep(camY, 225, 310);
    group.visible = vis > 0.01;
    groundMat.opacity = vis;
    groundMat.transparent = vis < 0.99;
    oceanMat.opacity = vis * 0.88;

    const cloudVis = 1 - THREE.MathUtils.smoothstep(camY, 240, 340);
    cloudGroup.visible = cloudVis > 0.01;
    cloudMat.opacity = cloudVis * 0.88;
    mistMat.opacity = cloudVis * 0.42;
  }

  function getSurfaceHeight(x, z, curY) {
    let h = getGroundHeight(x, z);
    // Stand on top of the Launchpad deck cleanly
    if (Math.hypot(x - PAD_POS.x, z - PAD_POS.z) < 11.2 && curY >= -1) {
      h = Math.max(h, 0.52);
    }
    // Stand on Floating Sky Islands when above them!
    for (const fi of floatingIslands) {
      if (Math.hypot(x - fi.x, z - fi.z) < fi.r - 0.5 && curY >= fi.y - 2.5) {
        h = Math.max(h, fi.y);
      }
    }
    return h;
  }

  return {
    group,
    cloudGroup,
    floatingIslands,
    getSurfaceHeight,
    update,
  };
}
