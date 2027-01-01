import * as THREE from 'three';
import {
  createLaunchpadTexture,
  createSoftCloudTexture,
  createTerrainDetailTexture,
} from './textures.js';

export const WORLD_RADIUS = 410;
export const OCEAN_LEVEL = -4.2;
export const PAD_POS = new THREE.Vector3(0, 0, -11);

// Fast-travel portal rings on the ground (main.js adds the Sky City pad and cycles destinations).
// Standing on a ring teleports you to the NEXT pad in the loop.
export const GROUND_PORTALS = [
  { name: 'LAUNCHPAD', x: 10, z: 5 },
  { name: 'CRYSTAL GROVE', x: -34, z: -14 },
  { name: 'RING GATE', x: 96, z: 24 },
  { name: 'CORAL CRATER', x: -86, z: 56 },
  { name: 'AURORA VILLAGE', x: -132, z: -128 },
  { name: 'PRISM MESA', x: 148, z: 132 },
  { name: 'SOUTH SHRINE', x: 6, z: 196 },
];

// Deterministic pseudo-random for consistent world landmarks
function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

// Flattened pads for the ground districts (blended in getGroundHeight)
const DISTRICT_PLATEAUS = [
  { x: 120, z: -40, h: 13, inner: 58, outer: 82 },   // Central Megacity
  { x: -40, z: 80, h: 2.5, inner: 42, outer: 60 },   // Residential
  { x: -165, z: -45, h: 4.5, inner: 45, outer: 64 }, // Industrial
  { x: 45, z: -40, h: 5, inner: 30, outer: 44 },     // Spaceport East (elevator)
  { x: 42, z: -96, h: 22, inner: 20, outer: 34 },    // Mountain Resort pad
];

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

  // Raised plateaus so the Crystal Grove & Coral Crater villages sit above the surf
  const grovePlateau = Math.hypot(x + 44, z + 30);
  h += Math.exp(-(grovePlateau * grovePlateau) / 1500) * 7.5;
  const coralPlateau = Math.hypot(x + 102, z - 36);
  h += Math.exp(-(coralPlateau * coralPlateau) / 1300) * 11;

  // Southern overlook hills
  const sHill = Math.hypot(x - 20, z - 120);
  h += Math.exp(-(sHill * sHill) / 2800) * 18;

  // --- EXPANDED OUTER BIOMES (the wider open world) ---
  // Prism Mesa: rainbow mesa in the far south-east
  const mesa = Math.hypot(x - 165, z - 155);
  h += Math.exp(-(mesa * mesa) / 3200) * 20;
  // Aurora Village plateau in the far north-west
  const aurora = Math.hypot(x + 150, z + 150);
  h += Math.exp(-(aurora * aurora) / 3400) * 17;
  // Sunflower Valley rolling hills in the far south-west
  const sunV = Math.hypot(x + 175, z - 125);
  h += Math.exp(-(sunV * sunV) / 3600) * 13;
  // Eastern Coral Coast headland
  const coast = Math.hypot(x - 215, z - 55);
  h += Math.exp(-(coast * coast) / 2800) * 15;
  // Far northern Aurora Peaks (dramatic skyline from the pad!)
  const np1 = Math.hypot(x - 30, z + 235);
  const np2 = Math.hypot(x + 95, z + 215);
  h += Math.exp(-(np1 * np1) / 3000) * 34;
  h += Math.exp(-(np2 * np2) / 2400) * 27;
  // Far southern shrine hill
  const shrine = Math.hypot(x - 6, z - 205);
  h += Math.exp(-(shrine * shrine) / 2600) * 16;
  // Gentle outer-ring swells so the horizon never looks empty
  h += Math.sin(x * 0.011 + 2.0) * Math.cos(z * 0.013) * 4.5 * THREE.MathUtils.smoothstep(r, 170, 330);

  // Flatten smoothly around the Starport Launchpad & spawn area
  const spawnDist = Math.hypot(x, z - 4);
  const flatDist = Math.min(padDist, spawnDist);
  if (flatDist < 34) {
    const t = THREE.MathUtils.smoothstep(flatDist, 14, 34);
    h *= t;
  }

  // District plateaus: flattened building pads for the ground cities
  for (const p of DISTRICT_PLATEAUS) {
    const pd = Math.hypot(x - p.x, z - p.z);
    if (pd < p.outer) {
      const t = THREE.MathUtils.smoothstep(pd, p.inner, p.outer);
      h = THREE.MathUtils.lerp(p.h, h, t);
    }
  }

  // Island falloff into shimmering cosmic ocean at outer edge
  if (r > 315) {
    const t = THREE.MathUtils.smoothstep(r, 315, WORLD_RADIUS);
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
      uTopColor: { value: new THREE.Color(0x2a1270) },
      uMidColor: { value: new THREE.Color(0x6d34c4) },
      uHorizonColor: { value: new THREE.Color(0xff8ae0) },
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
        col += vec3(1.0, 0.62, 0.92) * pow(sunAmt, 12.0) * 0.62;
        col += vec3(1.0, 0.9, 0.75) * pow(sunAmt, 140.0) * 1.05;

        // Subtle pink-cyan horizon band
        float band = exp(-pow((vDir.y - 0.02) * 7.0, 2.0));
        col += vec3(0.35, 0.55, 0.9) * band * 0.22;

        // Rainbow aurora ribbons drifting over the horizon
        float az = atan(vDir.z, vDir.x);
        float aur = sin(az * 3.0 + vDir.y * 9.0) * 0.5 + 0.5;
        float aurBand = exp(-pow((vDir.y - 0.16 - aur * 0.09) * 5.5, 2.0));
        col += vec3(0.25, 0.95, 0.75) * aurBand * 0.16 * (0.5 + aur * 0.5);
        float aurBand2 = exp(-pow((vDir.y - 0.3 - aur * 0.07) * 6.5, 2.0));
        col += vec3(1.0, 0.45, 0.85) * aurBand2 * 0.13 * (0.5 + aur * 0.5);
        float aurBand3 = exp(-pow((vDir.y - 0.05) * 8.0, 2.0));
        col += vec3(1.0, 0.75, 0.35) * aurBand3 * 0.10;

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
  const segs = 190;
  const size = WORLD_RADIUS * 2.15;
  const groundGeo = new THREE.PlaneGeometry(size, size, segs, segs);
  groundGeo.rotateX(-Math.PI / 2);
  const pos = groundGeo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  const cSand = new THREE.Color(0xe89a63);
  const cMoss = new THREE.Color(0x8a4fe0);
  const cGrass = new THREE.Color(0x2ec8b8);
  const cHigh = new THREE.Color(0xa86fe8);
  const cPeak = new THREE.Color(0xffe9f8);
  const cPad = new THREE.Color(0x40336b);
  const cGrove = new THREE.Color(0x2ee6ff);
  const cCoral = new THREE.Color(0xff6ab0);
  const cGold = new THREE.Color(0xffc95e);
  const cMint = new THREE.Color(0x5effb0);
  const cAurora = new THREE.Color(0x4e9bff);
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

    // Vivid biome tints so every region reads differently from the air
    const groveDist = Math.hypot(x + 48, z + 38);
    if (groveDist < 48) tmp.lerp(cGrove, (1 - groveDist / 48) * 0.5);
    const craterD = Math.hypot(x + 104, z - 34);
    if (craterD < 46) tmp.lerp(cCoral, (1 - craterD / 46) * 0.45);
    const mesaD = Math.hypot(x - 165, z - 155);
    if (mesaD < 55) tmp.lerp(cGold, (1 - mesaD / 55) * 0.38);
    const sunD = Math.hypot(x + 175, z - 125);
    if (sunD < 58) tmp.lerp(cMint, (1 - sunD / 58) * 0.4);
    const aurD = Math.hypot(x + 150, z + 150);
    if (aurD < 58) tmp.lerp(cAurora, (1 - aurD / 58) * 0.42);
    const coastD = Math.hypot(x - 215, z - 55);
    if (coastD < 45) tmp.lerp(cCoral, (1 - coastD / 45) * 0.3);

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
    color: 0x2a5ce8,
    emissive: 0x3a1a9e,
    emissiveIntensity: 0.85,
    roughness: 0.12,
    metalness: 0.55,
    transparent: true,
    opacity: 0.92,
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

  // Glowing beacon pillars around the pad (rainbow cycle)
  const beaconCols = [0x5ff6ff, 0xff6ad5, 0xffd470, 0x7dff6a, 0xb86eff, 0xff8a5c];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.22, 2.2, 8),
      new THREE.MeshStandardMaterial({ color: 0x453b6e, metalness: 0.5, roughness: 0.4 })
    );
    pole.position.set(Math.cos(a) * 10.7, 1.1, Math.sin(a) * 10.7);
    padGroup.add(pole);

    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), new THREE.MeshBasicMaterial({ color: beaconCols[i] }));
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
  const rockCount = 220;
  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
  rocks.castShadow = true;
  rocks.receiveShadow = true;
  const dummy = new THREE.Object3D();
  for (let i = 0; i < rockCount; i++) {
    const a = hash(i * 3.1) * Math.PI * 2;
    const rad = 24 + hash(i * 7.3) * 270;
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
  const leafPalette = [0xc44dff, 0xff3fa4, 0x2ecbff, 0x2effc0, 0xffa02e, 0xffe14d, 0xff5c5c, 0x7dff6a];
  const leafMats = leafPalette.map(
    (c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.5, roughness: 0.45 })
  );
  const treeCount = 140;
  for (let i = 0; i < treeCount; i++) {
    const a = hash(i * 5.7 + 10) * Math.PI * 2;
    const rad = 26 + hash(i * 9.1 + 2) * 255;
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
    color: 0xffffff,
    emissive: 0x8844ff,
    emissiveIntensity: 0.55,
    roughness: 0.16,
    metalness: 0.3,
  });
  const spireCols = [new THREE.Color(0x54f2ff), new THREE.Color(0xff5fd2), new THREE.Color(0xffd470), new THREE.Color(0x7dff6a), new THREE.Color(0xb86eff), new THREE.Color(0xff8a5c)];
  const spireCount = 80;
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
      const r = 36 + hash(i * 14.3) * 240;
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
    spires.setColorAt(i, spireCols[i % spireCols.length]);
  }
  if (spires.instanceColor) spires.instanceColor.needsUpdate = true;
  group.add(spires);

  // Giant glowing mushrooms in the western Coral Crater Basin
  for (let i = 0; i < 26; i++) {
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
        color: [0xff3fa4, 0x2effc0, 0xffa02e, 0x2ecbff][i % 4],
        emissive: [0xe0158a, 0x0fd8a0, 0xd87800, 0x0098d8][i % 4],
        emissiveIntensity: 0.8,
        roughness: 0.35,
      })
    );
    cap.position.y = mh;
    mg.add(cap);
    group.add(mg);
  }

  // === GLOWING FLOWER FIELDS (cheap instanced colour pops across the whole island) ===
  {
    const flowerGeo = new THREE.SphereGeometry(0.3, 7, 6);
    const flowerMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const flowerCount = 520;
    const flowers = new THREE.InstancedMesh(flowerGeo, flowerMat, flowerCount);
    const fCols = [0xff5fd2, 0x52f0ff, 0xffd470, 0x7dff6a, 0xff8a5c, 0xb86eff].map((c) => new THREE.Color(c));
    let placed = 0;
    for (let i = 0; i < flowerCount * 2 && placed < flowerCount; i++) {
      const a = hash(i * 4.7 + 400) * Math.PI * 2;
      const rad = 18 + hash(i * 6.1 + 400) * 290;
      const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      const y = getGroundHeight(x, z);
      if (y < OCEAN_LEVEL + 1.2 || Math.hypot(x - PAD_POS.x, z - PAD_POS.z) < 15) continue;
      const s = 0.7 + hash(i * 8.3) * 1.3;
      dummy.position.set(x, y + 0.55 * s, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(s, s * 0.75, s);
      dummy.updateMatrix();
      flowers.setMatrixAt(placed, dummy.matrix);
      flowers.setColorAt(placed, fCols[placed % fCols.length]);
      placed++;
    }
    flowers.count = placed;
    if (flowers.instanceColor) flowers.instanceColor.needsUpdate = true;
    group.add(flowers);
  }

  // === VILLAGES (colourful dome huts so settlements feel lived-in) ===
  const hutRoofCols = [0xff3fa4, 0x2ecbff, 0xffa02e, 0x2effc0, 0xb86eff, 0xffd470];
  function makeHut(parent, x, z, roofCol, angle) {
    const y = getGroundHeight(x, z);
    const hut = new THREE.Group();
    hut.position.set(x, y, z);
    hut.rotation.y = angle;
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(2.3, 2.6, 2.3, 12),
      new THREE.MeshStandardMaterial({ color: 0xf2e9ff, roughness: 0.6 })
    );
    base.position.y = 1.15; base.castShadow = true; base.receiveShadow = true;
    hut.add(base);
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(3.1, 2.1, 12),
      new THREE.MeshStandardMaterial({ color: roofCol, emissive: roofCol, emissiveIntensity: 0.35, roughness: 0.45 })
    );
    roof.position.y = 3.3; roof.castShadow = true;
    hut.add(roof);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.8, 0.14), new THREE.MeshBasicMaterial({ color: 0xffd470 }));
    door.position.set(0, 0.95, 2.45);
    hut.add(door);
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.12), new THREE.MeshBasicMaterial({ color: 0x7df9ff }));
    win.position.set(1.7, 1.5, 1.55); win.rotation.y = Math.PI / 4;
    hut.add(win);
    const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.6, 6), new THREE.MeshStandardMaterial({ color: 0x453b6e, roughness: 0.5 }));
    lampPole.position.set(2.9, 1.3, 1.4);
    hut.add(lampPole);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), new THREE.MeshBasicMaterial({ color: roofCol }));
    lamp.position.set(2.9, 2.7, 1.4);
    hut.add(lamp);
    parent.add(hut);
  }
  const villageSpecs = [
    { cx: -42, cz: -26, spots: [[-9, -4], [7, -9], [11, 5], [-5, 11], [0, -15]] },        // Crystal Grove
    { cx: -100, cz: 38, spots: [[-10, 2], [8, -8], [12, 7], [-4, 13], [2, -14]] },        // Coral Crater
    { cx: 165, cz: 150, spots: [[-12, -3], [9, -11], [13, 6], [-6, 13], [1, -17]] },     // Prism Mesa
    { cx: -150, cz: -145, spots: [[-11, 0], [8, -10], [12, 8], [-5, 14], [0, -16]] },    // Aurora Village
    { cx: 212, cz: 52, spots: [[-8, -5], [9, 3], [4, 12], [-3, -13]] },                  // Coral Coast
  ];
  villageSpecs.forEach((v, vi) => {
    v.spots.forEach(([dx, dz], i) => {
      makeHut(group, v.cx + dx, v.cz + dz, hutRoofCols[(vi + i) % hutRoofCols.length], hash((vi + 1) * (i + 3) * 7) * Math.PI * 2);
    });
  });

  // === GLOWING ENERGY PATHS linking the launchpad to every biome ===
  {
    const routes = [
      { pts: [[0, -11], [-24, -24], [-48, -38]], col: 0x52f0ff },
      { pts: [[0, -11], [52, -6], [108, 8]], col: 0xffd470 },
      { pts: [[0, -11], [30, -62], [58, -112]], col: 0xb86eff },
      { pts: [[0, -11], [-52, 14], [-104, 34]], col: 0xff6ad5 },
      { pts: [[0, -11], [70, 66], [165, 155]], col: 0xff8a5c },
      { pts: [[0, -11], [-78, -84], [-150, -150]], col: 0x4e9bff },
      { pts: [[0, -11], [2, 100], [6, 205]], col: 0x7dff6a },
      { pts: [[0, -11], [110, 26], [215, 55]], col: 0x2effc0 },
    ];
    const mats = [], cols = [];
    const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpS = new THREE.Vector3(1, 1, 1);
    for (const r of routes) {
      const v3 = r.pts.map(([x, z]) => new THREE.Vector3(x, getGroundHeight(x, z) + 0.35, z));
      const curve = new THREE.CatmullRomCurve3(v3);
      const n = 42;
      for (let i = 0; i <= n; i++) {
        const p = curve.getPoint(i / n);
        if (Math.hypot(p.x - PAD_POS.x, p.z - PAD_POS.z) < 13) continue;
        p.y = getGroundHeight(p.x, p.z) + 0.3;
        tmpM.compose(p, tmpQ, tmpS);
        mats.push(tmpM.clone());
        cols.push(new THREE.Color(r.col));
      }
    }
    const pathMesh = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(1.25, 1.25, 0.16, 10),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }),
      mats.length
    );
    mats.forEach((m, i) => { pathMesh.setMatrixAt(i, m); pathMesh.setColorAt(i, cols[i]); });
    if (pathMesh.instanceColor) pathMesh.instanceColor.needsUpdate = true;
    group.add(pathMesh);
  }

  // === FAST-TRAVEL PORTAL RINGS ===
  const portalGroups = [];
  const teleportPads = GROUND_PORTALS.map((p) => {
    const y = getGroundHeight(p.x, p.z);
    const g = new THREE.Group();
    g.position.set(p.x, y + 0.3, p.z);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.3, 10, 32), new THREE.MeshBasicMaterial({ color: 0xffd470 }));
    ring.rotation.x = Math.PI / 2;
    g.add(ring);
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(2.9, 32),
      new THREE.MeshBasicMaterial({ color: 0x52f0ff, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false })
    );
    disc.rotation.x = -Math.PI / 2;
    g.add(disc);
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 1.6, 26, 10, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffd470, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
    );
    beam.position.y = 13;
    g.add(beam);
    group.add(g);
    portalGroups.push(g);
    return { name: p.name, pos: new THREE.Vector3(p.x, y + 0.5, p.z) };
  });

  // === ROCKET BOOST RINGS scattered over the biomes (fly through for fuel + surge!) ===
  const boostRings = [];
  {
    const ringSpecs = [
      { x: -48, y: 34, z: -38, col: 0xff5fd2 },
      { x: 108, y: 46, z: 8, col: 0xffd470 },
      { x: -104, y: 40, z: 34, col: 0x2effc0 },
      { x: 100, y: 72, z: 88, col: 0x52f0ff },
      { x: 165, y: 58, z: 155, col: 0xff8a5c },
      { x: -150, y: 52, z: -150, col: 0x4e9bff },
      { x: 6, y: 44, z: 205, col: 0x7dff6a },
      { x: 215, y: 38, z: 55, col: 0xb86eff },
    ];
    for (const s of ringSpecs) {
      const g = new THREE.Group();
      g.position.set(s.x, s.y, s.z);
      const outer = new THREE.Mesh(new THREE.TorusGeometry(9, 0.65, 10, 40), new THREE.MeshBasicMaterial({ color: s.col }));
      g.add(outer);
      const inner = new THREE.Mesh(
        new THREE.TorusGeometry(7.6, 0.22, 8, 40),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 })
      );
      g.add(inner);
      g.rotation.y = hash(s.x + s.z) * Math.PI;
      group.add(g);
      boostRings.push({ pos: new THREE.Vector3(s.x, s.y, s.z), mesh: g, radius: 9 });
    }
  }

  // === FLOATING SKY ISLANDS (inside the cloud layer! Landable on foot or by rocket!) ===
  const floatingIslands = [];
  const islandSpecs = [
    { x: 0, y: 66, z: -78, r: 16 },
    { x: -66, y: 58, z: -18, r: 13 },
    { x: 74, y: 74, z: -34, r: 14 },
    { x: 24, y: 88, z: 58, r: 12 },
    // Outer chain reaching the new biomes (jetpack / rocket hops between them!)
    { x: -140, y: 78, z: -120, r: 15, col: 0x4e9bff },
    { x: 150, y: 82, z: 130, r: 16, col: 0xff8a5c },
    { x: -185, y: 70, z: 95, r: 13, col: 0x2effc0 },
    { x: 205, y: 64, z: 45, r: 12, col: 0xff6ad5 },
    { x: 20, y: 96, z: 185, r: 14, col: 0x7dff6a },
    { x: -40, y: 104, z: -215, r: 15, col: 0xb86eff },
    { x: 240, y: 92, z: -120, r: 17, col: 0xffd470 },
    { x: -250, y: 86, z: -40, r: 14, col: 0x52f0ff },
  ];
  const islandBottomMat = new THREE.MeshStandardMaterial({ color: 0x4a2d85, roughness: 0.92 });
  const islandCols = [0xc57aff, 0x52f0ff, 0xffd470, 0xff6ad5];
  islandSpecs.forEach((spec, idx) => {
    const ig = new THREE.Group();
    ig.position.set(spec.x, spec.y, spec.z);
    const accent = spec.col || islandCols[idx % islandCols.length];
    const islandTopMat = new THREE.MeshStandardMaterial({ color: 0x6d45c8, emissive: accent, emissiveIntensity: 0.1, roughness: 0.78 });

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

    // Glowing levitation crystal under the island (colour-coded per island)
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(2.4, 0),
      new THREE.MeshBasicMaterial({ color: accent })
    );
    core.position.y = -3.4 - spec.r * 1.12;
    ig.add(core);

    // Mini glowing ring beacon on top
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(spec.r * 0.86, 0.2, 8, 36),
      new THREE.MeshBasicMaterial({ color: accent })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.08;
    ig.add(ring);

    // A tiny glowing tree + lamp pair so each island feels like a destination
    const miniTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.4, 3.4, 7), new THREE.MeshStandardMaterial({ color: 0x452b70, roughness: 0.85 }));
    miniTrunk.position.set(-spec.r * 0.35, 1.7, -spec.r * 0.2);
    ig.add(miniTrunk);
    const miniCap = new THREE.Mesh(
      new THREE.SphereGeometry(2.1, 10, 8),
      new THREE.MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: 0.55, roughness: 0.45 })
    );
    miniCap.scale.set(1.3, 0.55, 1.3);
    miniCap.position.set(-spec.r * 0.35, 3.7, -spec.r * 0.2);
    ig.add(miniCap);
    for (const sgn of [-1, 1]) {
      const lampBall = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd470 }));
      lampBall.position.set(sgn * spec.r * 0.55, 1.1, spec.r * 0.3);
      ig.add(lampBall);
    }

    group.add(ig);
    floatingIslands.push({ x: spec.x, y: spec.y, z: spec.z, r: spec.r, mesh: ig, baseY: spec.y });
  });

  // Translucent energy bridges arcing between the original inner islands
  {
    const bridgePairs = [[0, 1], [0, 2], [0, 3]];
    const bridgeMat = new THREE.MeshBasicMaterial({ color: 0x7df9ff, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false });
    for (const [a, b] of bridgePairs) {
      const A = islandSpecs[a], B = islandSpecs[b];
      const mid = new THREE.Vector3((A.x + B.x) / 2, Math.min(A.y, B.y) - 3.5, (A.z + B.z) / 2);
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(A.x, A.y, A.z), mid, new THREE.Vector3(B.x, B.y, B.z)
      );
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.55, 6), bridgeMat);
      group.add(tube);
    }
  }

  // === VOLUMETRIC-STYLE LAYERED 3D CLOUDS ===
  const cloudGroup = new THREE.Group();
  scene.add(cloudGroup);
  const clouds = [];
  const puffGeo = new THREE.SphereGeometry(1, 9, 7);
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xffe4fa,
    emissive: 0xc05cff,
    emissiveIntensity: 0.42,
    roughness: 0.95,
    metalness: 0,
    transparent: true,
    opacity: 0.9,
  });

  // Three cloud decks: low scenic wisps (46-62), dense main deck (78-98), high stratosphere cirrus (112-132)
  const cloudSpecs = [
    { count: 36, yMin: 46, yMax: 62, rMin: 35, rMax: 410, scaleMin: 1.0, scaleMax: 2.0 },
    { count: 48, yMin: 78, yMax: 98, rMin: 15, rMax: 540, scaleMin: 1.4, scaleMax: 2.8 },
    { count: 32, yMin: 112, yMax: 132, rMin: 10, rMax: 580, scaleMin: 1.8, scaleMax: 3.3 },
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
    for (let i = 0; i < portalGroups.length; i++) portalGroups[i].rotation.y = elapsed * (0.5 + (i % 3) * 0.18);
    for (let i = 0; i < boostRings.length; i++) {
      boostRings[i].mesh.rotation.z = elapsed * (0.35 + (i % 4) * 0.09);
      boostRings[i].mesh.rotation.y += dt * 0.12;
    }
    oceanMat.emissiveIntensity = 0.75 + Math.sin(elapsed * 0.9) * 0.18;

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
    teleportPads,
    boostRings,
    getSurfaceHeight,
    update,
  };
}
