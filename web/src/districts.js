import * as THREE from 'three';
import { getGroundHeight, OCEAN_LEVEL } from './world.js';
import {
  createBuildingFacadeTexture,
  createHoloSignTexture,
  createRoadTexture,
  createWaterfallTexture,
  createGlowTexture,
} from './textures.js';

// Ground districts: Central Megacity, Residential + Mansions, Industrial,
// Waterfront/Marina, Mountain Resort, Spaceport + Space Elevator, Underwater Domes.
// Everything here is functional: enterable interiors (auto doors, stairs),
// property ownership data, NPCs with routines, aerial traffic, rides.

function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export function createDistricts(scene) {
  const group = new THREE.Group();
  scene.add(group);
  const G = getGroundHeight;

  const colliders = [];   // {minX,maxX,minZ,maxZ,minY,maxY} axis-aligned boxes
  const discColliders = []; // {x,z,r,minY,maxY}
  const surfaces = [];    // {kind,... ,y,zone} walkable/landable surfaces
  const doors = [];       // automatic doors
  const npcs = [];
  const mansions = [];
  const rides = [];       // {id,pos:Vector3,destPos,destName,kind}
  const relicSpots = [];
  const jobSpots = [];
  const infoBoards = [];
  const landmarks = [];
  const districtCenters = [];
  const animRefs = { ads: [], yachts: [], fishes: [], smoke: [], robotArms: [], rotors: [], falls: [], blinkMats: [], gondolas: [], lighthouseBeam: null, poolMats: [] };
  let elevatorPod = null;
  let elevatorOverride = null; // 0..1 while the player rides
  const elevatorBase = { x: 45, z: -40 };
  const elevatorBaseY = 5; // spaceport-east plateau height

  // ---------- material / mesh helpers ----------
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({
    color: c,
    roughness: o.r ?? 0.55,
    metalness: o.m ?? 0.3,
    ...(o.e !== undefined ? { emissive: o.e, emissiveIntensity: o.ei ?? 0.5 } : {}),
    ...(o.map ? { map: o.map } : {}),
    ...(o.transparent ? { transparent: true, opacity: o.o ?? 0.5, side: o.side ?? THREE.FrontSide, depthWrite: o.dw ?? true } : {}),
  });
  const BASIC = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...(o.map ? { map: o.map } : {}), ...(o.transparent ? { transparent: true, opacity: o.o ?? 0.9, side: o.side ?? THREE.FrontSide, depthWrite: o.dw ?? true } : {}), ...(o.blending ? { blending: o.blending } : {}) });

  function box(parent, w, h, d, x, y, z, mat, ry = 0) {
    const ms = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    ms.position.set(x, y, z);
    if (ry) ms.rotation.y = ry;
    ms.castShadow = true; ms.receiveShadow = true;
    parent.add(ms);
    return ms;
  }
  function cyl(parent, rt, rb, h, x, y, z, mat, seg = 14) {
    const ms = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
    ms.position.set(x, y, z);
    ms.castShadow = true; ms.receiveShadow = true;
    parent.add(ms);
    return ms;
  }
  function sph(parent, r, x, y, z, mat, w = 12, h = 9) {
    const ms = new THREE.Mesh(new THREE.SphereGeometry(r, w, h), mat);
    ms.position.set(x, y, z);
    ms.castShadow = true;
    parent.add(ms);
    return ms;
  }
  function addCollider(cx, cz, w, d, minY, maxY) {
    colliders.push({ minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, minY, maxY });
  }
  function addSurface(s) { surfaces.push(s); }
  function boxSurface(cx, cz, w, d, y, zone) {
    addSurface({ kind: 'aabb', minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, y, zone });
  }
  function discSurface(cx, cz, r, y, zone, underwater = false) {
    addSurface({ kind: 'disc', x: cx, z: cz, r, y, zone, underwater });
  }

  // ---------- automatic sliding / lifting doors ----------
  function makeDoor(parent, { x, y, z, axis = 'x', gapW = 3.2, h = 3.1, type = 'slide', panelMat, frameMat, worldCenter, locked = false }) {
    const fm = frameMat || M(0x8a5cff, { e: 0x3b1299, ei: 0.5, m: 0.6, r: 0.3 });
    const pm = panelMat || new THREE.MeshPhysicalMaterial({ color: 0x54eaff, metalness: 0.3, roughness: 0.15, transparent: true, opacity: 0.55 });
    const doorGroup = new THREE.Group();
    doorGroup.position.set(x, y, z);
    parent.add(doorGroup);
    const panels = [];
    let header;
    if (type === 'lift') {
      const p = box(doorGroup, gapW, h, 0.22, 0, h / 2, 0, pm);
      // ribs ride along with the lift panel (children of the panel mesh)
      for (let i = -1; i <= 1; i++) box(p, gapW * 0.96, 0.16, 0.3, 0, i * h * 0.24, 0, fm);
      panels.push({ mesh: p, base: p.position.clone(), dir: new THREE.Vector3(0, 1, 0), amount: h - 0.35 });
      header = box(doorGroup, gapW + 0.8, 0.4, 0.6, 0, h + 0.2, 0, fm);
    } else {
      const pw = gapW / 2 + 0.15;
      const l = box(doorGroup, pw, h, 0.14, -gapW / 4, h / 2, 0, pm);
      const r = box(doorGroup, pw, h, 0.14, gapW / 4, h / 2, 0, pm);
      box(l, pw * 0.9, 0.14, 0.18, 0, h / 2 - 0.12, 0, fm).position.set(0, h / 2 - 0.08, 0);
      panels.push({ mesh: l, base: l.position.clone(), dir: new THREE.Vector3(-1, 0, 0), amount: gapW / 2 - 0.1 });
      panels.push({ mesh: r, base: r.position.clone(), dir: new THREE.Vector3(1, 0, 0), amount: gapW / 2 - 0.1 });
      header = box(doorGroup, gapW + 0.7, 0.35, 0.55, 0, h + 0.17, 0, fm);
      // side posts (along the slide axis)
      box(doorGroup, 0.32, h + 0.35, 0.55, -gapW / 2 - 0.16, (h + 0.35) / 2, 0, fm);
      box(doorGroup, 0.32, h + 0.35, 0.55, gapW / 2 + 0.16, (h + 0.35) / 2, 0, fm);
    }
    void header;
    const door = {
      group: doorGroup, panels, type, axis, gapW, h, open01: 0, locked,
      center: worldCenter ? worldCenter.clone() : new THREE.Vector3(),
      // world-space gap box for collision (axis-aligned assumptions, doors face ±z or ±x)
      gapBox: worldCenter ? {
        minX: worldCenter.x - (axis === 'x' ? gapW / 2 : 0.45), maxX: worldCenter.x + (axis === 'x' ? gapW / 2 : 0.45),
        minZ: worldCenter.z - (axis === 'z' ? gapW / 2 : 0.45), maxZ: worldCenter.z + (axis === 'z' ? gapW / 2 : 0.45),
        minY: worldCenter.y - 0.6, maxY: worldCenter.y + h + 0.4,
      } : null,
    };
    doors.push(door);
    return door;
  }

  // ---------- enterable building shell (door on +z side, local coords) ----------
  const facadeMats = [
    new THREE.MeshStandardMaterial({ map: createBuildingFacadeTexture('#4a357f', 3), roughness: 0.5, metalness: 0.35 }),
    new THREE.MeshStandardMaterial({ map: createBuildingFacadeTexture('#2c4a7a', 11), roughness: 0.5, metalness: 0.35 }),
    new THREE.MeshStandardMaterial({ map: createBuildingFacadeTexture('#6e2a72', 23), roughness: 0.5, metalness: 0.35 }),
    new THREE.MeshStandardMaterial({ map: createBuildingFacadeTexture('#274a5e', 37), roughness: 0.5, metalness: 0.35 }),
  ];
  const winLitMats = [BASIC(0x9feaff), BASIC(0xffd470), BASIC(0xff9fe0)];

  function buildShell({ cx, cz, w, d, h, zone, mat = null, roofMat = null, baseY = null, doorGap = 3.2, doorH = 3.1, glassRoof = false, parent = group }) {
    const by = baseY ?? G(cx, cz);
    const g2 = new THREE.Group();
    g2.position.set(cx, by, cz);
    parent.add(g2);
    const wallMat = mat || facadeMats[Math.floor(hash(cx + cz) * facadeMats.length) % facadeMats.length];
    const rMat = roofMat || M(0x352a5e, { r: 0.6 });
    // foundation + floor slab (floor top at local +0.45)
    box(g2, w + 1.4, 5, d + 1.4, 0, -2.95, 0, M(0x4a4066, { r: 0.8 }));
    box(g2, w + 0.6, 0.9, d + 0.6, 0, 0, 0, M(0x6a5f9e, { r: 0.5 }));
    const T = 0.35;
    // front wall (+z) with door gap
    const segW = (w / 2 - doorGap / 2);
    if (segW > 0.3) {
      box(g2, segW, h, T, -(doorGap / 2 + segW / 2), h / 2, d / 2 - T / 2, wallMat);
      box(g2, segW, h, T, doorGap / 2 + segW / 2, h / 2, d / 2 - T / 2, wallMat);
    }
    box(g2, doorGap, h - doorH, T, 0, doorH + (h - doorH) / 2, d / 2 - T / 2, wallMat); // lintel
    // back + side walls
    box(g2, w, h, T, 0, h / 2, -d / 2 + T / 2, wallMat);
    box(g2, T, h, d - T * 2, -w / 2 + T / 2, h / 2, 0, wallMat);
    box(g2, T, h, d - T * 2, w / 2 - T / 2, h / 2, 0, wallMat);
    // windows (glowing panes on exterior faces)
    const rows = Math.max(1, Math.floor(h / 3));
    for (let r2 = 0; r2 < rows; r2++) {
      const wy = 2 + r2 * 3;
      if (wy > h - 1) break;
      for (let i = 0; i < Math.floor(w / 3); i++) {
        const wx = -w / 2 + 2 + i * 3;
        if (Math.abs(wx) < doorGap / 2 + 1 && wy < doorH + 1) continue;
        if (hash(cx * 3 + wx * 7 + wy) < 0.75) box(g2, 1.5, 1.4, 0.08, wx, wy, d / 2 + 0.03, winLitMats[Math.floor(hash(wx + wy) * 3) % 3]);
        if (hash(cz * 5 + wx * 3 + wy) < 0.6) box(g2, 1.5, 1.4, 0.08, wx, wy, -d / 2 - 0.03, winLitMats[Math.floor(hash(wx - wy) * 3) % 3]);
      }
      for (let i = 0; i < Math.floor(d / 3); i++) {
        const wz = -d / 2 + 2 + i * 3;
        if (hash(cx + wz * 11 + wy) < 0.7) box(g2, 0.08, 1.4, 1.5, w / 2 + 0.03, wy, wz, winLitMats[Math.floor(hash(wz + wy) * 3) % 3]);
        if (hash(cz + wz * 13 + wy) < 0.7) box(g2, 0.08, 1.4, 1.5, -w / 2 - 0.03, wy, wz, winLitMats[Math.floor(hash(wz - wy) * 3) % 3]);
      }
    }
    // ceiling light panels (emissive)
    const ceilMat = BASIC(0xfff2cf);
    for (let i = -1; i <= 1; i++) box(g2, w * 0.22, 0.08, 1.2, i * w * 0.28, h - 0.18, 0, ceilMat);
    // roof
    if (glassRoof) {
      box(g2, w + 0.8, 0.3, d + 0.8, 0, h + 0.15, 0, new THREE.MeshPhysicalMaterial({ color: 0x9feaff, transparent: true, opacity: 0.28, roughness: 0.1, metalness: 0.4, side: THREE.DoubleSide }));
    } else {
      box(g2, w + 0.8, 0.35, d + 0.8, 0, h + 0.17, 0, rMat);
    }
    // parapet + rooftop props
    box(g2, w + 0.8, 0.55, 0.3, 0, h + 0.6, d / 2 + 0.25, rMat);
    box(g2, w + 0.8, 0.55, 0.3, 0, h + 0.6, -d / 2 - 0.25, rMat);
    box(g2, 0.3, 0.55, d + 0.8, -w / 2 - 0.25, h + 0.6, 0, rMat);
    box(g2, 0.3, 0.55, d + 0.8, w / 2 + 0.25, h + 0.6, 0, rMat);
    box(g2, 2.2, 1.1, 1.6, -w / 4, h + 0.9, -d / 4, M(0x8a93b8, { m: 0.6, r: 0.35 }));
    cyl(g2, 0.5, 0.5, 1.4, w / 4, h + 1.05, d / 4, M(0xff8a5c, { e: 0xcc4400, ei: 0.4 }));
    // door
    const door = makeDoor(g2, {
      x: 0, y: 0.45, z: d / 2 - T / 2, axis: 'x', gapW: doorGap, h: doorH,
      worldCenter: new THREE.Vector3(cx, by + 0.45, cz + d / 2 - T / 2),
    });
    // surfaces + colliders (world space, axis-aligned)
    const floorY = by + 0.45, roofY = by + h + 0.35;
    boxSurface(cx, cz, w, d, floorY, zone);
    boxSurface(cx, cz, w + 0.8, d + 0.8, roofY, zone);
    addCollider(cx - w / 2 + T / 2, cz, T, d, by, by + h);
    addCollider(cx + w / 2 - T / 2, cz, T, d, by, by + h);
    addCollider(cx, cz - d / 2 + T / 2, w, T, by, by + h);
    if (segW > 0.3) {
      addCollider(cx - (doorGap / 2 + segW / 2), cz + d / 2 - T / 2, segW, T, by, by + h);
      addCollider(cx + (doorGap / 2 + segW / 2), cz + d / 2 - T / 2, segW, T, by, by + h);
    }
    return { group: g2, cx, cz, w, d, h, baseY: by, floorY, roofY, door, wallMat };
  }

  // Solid background tower (facade texture, no interior)
  function facadeTower(cx, cz, w, d, h, zone, curved = false) {
    const by = G(cx, cz);
    const g2 = new THREE.Group();
    g2.position.set(cx, by, cz);
    group.add(g2);
    const tex = createBuildingFacadeTexture(['#4a357f', '#2c4a7a', '#6e2a72', '#274a5e'][Math.floor(hash(cx * 7 + cz) * 4) % 4], Math.floor(hash(cx + cz * 3) * 900) + 3, 0.5);
    tex.repeat.set(Math.max(1, Math.round(w / 7)), Math.max(1, Math.round(h / 9)));
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.4, emissive: 0x181040, emissiveIntensity: 0.55 });
    let body;
    if (curved) {
      body = cyl(g2, w * 0.42, w * 0.55, h, 0, h / 2, 0, mat, 20);
    } else {
      body = box(g2, w, h, d, 0, h / 2, 0, mat);
      // stepped crown + neon edge strips
      box(g2, w * 0.7, 2.2, d * 0.7, 0, h + 1.1, 0, mat);
      const neon = BASIC([0x52f0ff, 0xff5fd2, 0xffd470][Math.floor(hash(cx) * 3) % 3]);
      box(g2, w + 0.15, 0.28, d + 0.15, 0, h + 0.15, 0, neon);
      box(g2, w + 0.15, 0.22, d + 0.15, 0, h * 0.55, 0, neon);
    }
    // foundation skirt buried into slope
    box(g2, w + 2.5, 7, d + 2.5, 0, -3, 0, M(0x453a66, { r: 0.8 }));
    sph(g2, 0.4, 0, h + 2.6, 0, BASIC(0xff5566));
    if (curved) {
      discColliders.push({ x: cx, z: cz, r: w * 0.58, minY: by, maxY: by + h });
      discSurface(cx, cz, w * 0.5, by + h, zone);
    } else {
      addCollider(cx, cz, w, d, by, by + h);
      boxSurface(cx, cz, w, d, by + h, zone);
    }
    void body;
    return { group: g2, baseY: by, topY: by + h };
  }

  // Interior point light, only enabled when the player is near (perf)
  const interiorLights = [];
  function addInteriorLight(x, y, z, color = 0xffe9c4, intensity = 14, dist = 26, zone = null) {
    const li = new THREE.PointLight(color, intensity, dist, 1.6);
    li.position.set(x, y, z);
    li.visible = false;
    group.add(li);
    const entry = { light: li, x, z, zone, mansion: null };
    li.userData.entry = entry;
    interiorLights.push(entry);
    return li;
  }

  // Stairs: solid steps built in WORLD coords (parent = districts group)
  function addStairs({ x0, z0, y0, dirX, dirZ, steps, rise, run, width, zone, mat = null }) {
    const m = mat || M(0x7a6fb8, { r: 0.5 });
    const ry = Math.atan2(dirX, dirZ);
    for (let i = 0; i < steps; i++) {
      const topY = y0 + (i + 1) * rise;
      const hh = (i + 1) * rise;
      box(group, width, hh, run + 0.06, x0 + dirX * (i + 0.5) * run, y0 + hh / 2, z0 + dirZ * (i + 0.5) * run, m, ry);
    }
    addSurface({ kind: 'stairs', x0, z0, dirX, dirZ, len: steps * run, width, y0, y1: y0 + steps * rise, zone });
  }

  // ---------- people ----------
  function makePerson({ suit = 0x54b9cf, pants = 0x2a2448, skin = 0xd9a77c, hat = null, hair = 0x33241f } = {}) {
    const g2 = new THREE.Group();
    const suitMat = M(suit, { r: 0.7, m: 0.1 });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.62, 4, 10), suitMat);
    body.position.y = 1.02; body.castShadow = true; g2.add(body);
    const head = sph(g2, 0.26, 0, 1.74, 0, M(skin, { r: 0.75 }));
    head.castShadow = true;
    const hairCap = sph(g2, 0.27, 0, 1.8, -0.02, M(hair, { r: 0.9 }), 10, 7);
    hairCap.scale.set(1, 0.62, 1);
    if (hat !== null) {
      const hm = M(hat, { r: 0.5 });
      cyl(g2, 0.34, 0.36, 0.08, 0, 1.92, 0, hm, 12);
      cyl(g2, 0.24, 0.26, 0.28, 0, 2.06, 0, hm, 12);
    }
    const legs = [], arms = [];
    for (const sx of [-0.16, 0.16]) {
      const piv = new THREE.Group(); piv.position.set(sx, 0.74, 0); g2.add(piv);
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.4, 3, 8), M(pants, { r: 0.8 }));
      leg.position.y = -0.3; leg.castShadow = true; piv.add(leg);
      legs.push(piv);
    }
    for (const sx of [-0.42, 0.42]) {
      const piv = new THREE.Group(); piv.position.set(sx, 1.4, 0); g2.add(piv);
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.4, 3, 8), suitMat);
      arm.position.y = -0.26; arm.castShadow = true; piv.add(arm);
      arms.push(piv);
    }
    return { group: g2, legs, arms, phase: Math.random() * 6 };
  }

  const PROFESSIONS = {
    worker: ['Working hard to build the future!', 'Have you seen the new space elevator? Amazing!'],
    shopkeeper: ['Welcome! Everything is 20% off today!', 'Try our new star-silk scarves!'],
    doctor: ['Stay hydrated under the twin suns.', 'The clinic is open day and night.'],
    chef: ['Today\'s special: nebula noodles!', 'Fresh ingredients daily from the sky farms.'],
    guard: ['All areas secure. Move along, citizen.', 'Keep the sky lanes clear, please.'],
    engineer: ['The elevator climbers are running perfectly.', 'I maintain the industrial robots.'],
    scientist: ['The dome corals are glowing beautifully this cycle.', 'My research on crystal gravity is going well!'],
    teacher: ['Class is in session at the lakeside school.', 'Remember to visit the library after lessons.'],
    resident: ['I love living in the residential district.', 'The parks here are so peaceful at dusk.'],
    technician: ['Hangar 1 shuttle is ready for launch!', 'Mind the fuel lines, please.'],
    officer: ['Patrol report: all districts calm.', 'Nice flying — stay safe up there.'],
  };

  function addNpc({ name, profession = 'resident', suit = 0x54b9cf, hat = null, route, speed = 2.1, pauses = null, floorY = null, lines = null, tag = null, zone = null }) {
    const person = makePerson({ suit, hat });
    const pts = route.map(([x, z, y]) => new THREE.Vector3(x, y ?? (floorY ?? G(x, z)), z));
    person.group.position.copy(pts[0]);
    group.add(person.group);
    const npc = {
      name, profession, tag, zone,
      mesh: person.group, legs: person.legs, arms: person.arms, phase: person.phase,
      route: pts, seg: 1 % pts.length, speed,
      pauses: pauses || pts.map(() => 0),
      pauseT: 0, yaw: person.group.rotation.y, moving: true,
      lines: lines || PROFESSIONS[profession] || PROFESSIONS.resident,
      lineIdx: 0,
    };
    npcs.push(npc);
    return npc;
  }

  // ---------- roads (terrain-following neon-edged strips) ----------
  const roadTex = createRoadTexture();
  const roadMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.85, metalness: 0.15 });
  function addRoad(points, width = 7) {
    // expand by interpolation every ~7 units
    const expanded = [];
    for (let i = 0; i < points.length - 1; i++) {
      const [ax, az] = points[i], [bx, bz] = points[i + 1];
      const len = Math.hypot(bx - ax, bz - az);
      const n = Math.max(1, Math.round(len / 7));
      for (let k = 0; k < n; k++) expanded.push([ax + (bx - ax) * (k / n), az + (bz - az) * (k / n)]);
    }
    expanded.push(points[points.length - 1]);
    const verts = [], uvs = [], idx = [];
    let dist = 0;
    for (let i = 0; i < expanded.length; i++) {
      const [x, z] = expanded[i];
      const prev = expanded[Math.max(0, i - 1)], next = expanded[Math.min(expanded.length - 1, i + 1)];
      let dx = next[0] - prev[0], dz = next[1] - prev[1];
      const dl = Math.hypot(dx, dz) || 1; dx /= dl; dz /= dl;
      const px = -dz * width / 2, pz = dx * width / 2;
      if (i > 0) dist += Math.hypot(x - expanded[i - 1][0], z - expanded[i - 1][1]);
      verts.push(x + px, Math.max(G(x + px, z + pz), G(x, z)) + 0.28, z + pz, x - px, Math.max(G(x - px, z - pz), G(x, z)) + 0.28, z - pz);
      uvs.push(0, dist / 11, 1, dist / 11);
      if (i > 0) {
        const b = i * 2;
        idx.push(b - 2, b - 1, b, b - 1, b + 1, b);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const road = new THREE.Mesh(geo, roadMat);
    road.receiveShadow = true;
    group.add(road);
    return road;
  }

  // Bridge between two terrain points at a flat deck height
  function addBridge(ax, az, bx, bz, { width = 6, deckY = null, zone = 'bridge', railColor = 0x52f0ff } = {}) {
    const dy = deckY ?? (Math.max(G(ax, az), G(bx, bz)) + 1.5);
    const len = Math.hypot(bx - ax, bz - az);
    const ry = Math.atan2(bx - ax, bz - az);
    const segs = Math.max(3, Math.round(len / 9));
    const railMat = BASIC(railColor);
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs, t1 = (i + 1) / segs;
      const x0 = ax + (bx - ax) * t0, z0 = az + (bz - az) * t0;
      const x1 = ax + (bx - ax) * t1, z1 = az + (bz - az) * t1;
      const segLen = Math.hypot(x1 - x0, z1 - z0);
      const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
      box(group, width, 0.5, segLen + 0.4, mx, dy - 0.25, mz, M(0x4a4478, { m: 0.5, r: 0.4 }), ry);
      const perpX = Math.cos(ry), perpZ = -Math.sin(ry);
      for (const s of [-1, 1]) {
        const rail = box(group, 0.18, 0.18, segLen + 0.4, mx + perpX * s * (width / 2), dy + 0.85, mz + perpZ * s * (width / 2), railMat, ry);
        rail.castShadow = false;
        box(group, 0.14, 0.85, 0.14, x0 + perpX * s * (width / 2), dy + 0.42, z0 + perpZ * s * (width / 2), M(0x8a93b8, { m: 0.6 }));
      }
      addSurface({ kind: 'segment', ax: x0, az: z0, bx: x1, bz: z1, width, y: dy, zone });
      if (i % 2 === 0) {
        const groundY = Math.min(G(mx, mz), OCEAN_LEVEL - 2);
        const ph = Math.max(2, dy - groundY);
        cyl(group, 1.1, 1.5, ph, mx, groundY + ph / 2, mz, M(0x5a4f8e, { r: 0.7 }), 10);
      }
    }
    return dy;
  }

  // Holographic info sign (interactable)
  function makeSign(x, z, title, sub, color = '#52f0ff', ry = 0, y = null) {
    const by = y ?? G(x, z);
    const g2 = new THREE.Group();
    g2.position.set(x, by, z);
    g2.rotation.y = ry;
    group.add(g2);
    cyl(g2, 0.12, 0.16, 3.2, 0, 1.6, 0, M(0x453b6e, { m: 0.6 }));
    const tex = createHoloSignTexture(title, sub, color);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(6.4, 2.4, 0.18), [
      M(0x1a1440), M(0x1a1440), M(0x1a1440), M(0x1a1440),
      new THREE.MeshBasicMaterial({ map: tex }), new THREE.MeshBasicMaterial({ map: tex }),
    ]);
    panel.position.y = 3.9;
    panel.castShadow = true;
    g2.add(panel);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: createGlowTexture(), color: 0x66d9ff, transparent: true, opacity: 0.35, depthWrite: false }));
    glow.scale.set(8, 4, 1); glow.position.y = 3.9;
    g2.add(glow);
    infoBoards.push({ pos: new THREE.Vector3(x, by + 1.6, z), title, body: sub });
    return g2;
  }

  // Holo advertisement plane (flickers gently)
  function makeAd(parent, w, h, x, y, z, ry, words, color = '#ff5fd2') {
    const tex = createHoloSignTexture(words[0], words[1] || '', color);
    const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.92, side: THREE.DoubleSide });
    const ad = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
    ad.position.set(x, y, z); ad.rotation.y = ry;
    parent.add(ad);
    animRefs.ads.push({ mat: m, phase: hash(x + z) * 6 });
    return ad;
  }

  const cinematicShots = [];

  // ---------- flying vehicles ----------
  function makeVehicle(type = 'car', color = 0xf2e9ff) {
    const g2 = new THREE.Group();
    g2.rotation.order = 'YXZ';
    const lights = [], rotors = [];
    const bodyMat = M(color, { m: 0.65, r: 0.25 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x54eaff, metalness: 0.4, roughness: 0.12, transparent: true, opacity: 0.75 });
    const darkMat = M(0x262042, { m: 0.55, r: 0.45 });
    function engine(x, y, z, r = 0.24) {
      const e = cyl(g2, r, r * 1.25, 0.8, x, y, z, darkMat, 10);
      e.rotation.x = Math.PI / 2;
      const glow = sph(g2, r * 0.8, x, y, z - 0.45, BASIC(0x7df9ff), 8, 6);
      glow.castShadow = false;
      return e;
    }
    function navLight(x, y, z, colorHex, mode = 'steady', phase = 0) {
      const m = BASIC(colorHex);
      sph(g2, 0.14, x, y, z, m, 8, 6).castShadow = false;
      const rec = { mat: m, mode, phase, hex: colorHex };
      lights.push(rec);
      animRefs.blinkMats.push(rec);
      return rec;
    }
    if (type === 'bus') {
      box(g2, 2.7, 2.2, 9.5, 0, 0.4, 0, bodyMat);
      box(g2, 2.75, 0.95, 9.2, 0, 0.95, 0, BASIC(0x8ef4ff));
      box(g2, 2.75, 0.3, 9.55, 0, -0.35, 0, BASIC(0xffd470));
      engine(-1.5, -0.5, -4.6); engine(1.5, -0.5, -4.6);
      navLight(-1.1, 0.2, 4.8, 0x7dff6a, 'steady'); navLight(1.1, 0.2, 4.8, 0x7dff6a, 'steady');
      navLight(0, 1.8, -4.8, 0xffaa33, 'beacon');
    } else if (type === 'cargo') {
      box(g2, 2.7, 1.7, 6.4, 0, 0.5, 1.2, bodyMat);
      box(g2, 2.4, 1.5, 2.6, 0, 0.75, -2.6, M(0xff9a3d, { m: 0.4, r: 0.5 }));
      box(g2, 2.4, 1.1, 2, 0, 0.45, 3.4, M(0x2ec8b8, { m: 0.4, r: 0.5 }));
      box(g2, 2.2, 0.8, 1.6, 0, 1.15, 0.8, glassMat);
      engine(-1.8, 0.2, -1.5, 0.34); engine(1.8, 0.2, -1.5, 0.34);
      engine(-1.8, 0.2, 2.5, 0.3); engine(1.8, 0.2, 2.5, 0.3);
      navLight(0, 1.7, 1.2, 0xffaa33, 'beacon');
      navLight(-1.4, 0.5, 4.5, 0xffffff, 'steady'); navLight(1.4, 0.5, 4.5, 0xffffff, 'steady');
    } else if (type === 'emergency') {
      box(g2, 2.2, 0.9, 4.8, 0, 0, 0, M(0xf5f5ff, { m: 0.5, r: 0.3 }));
      box(g2, 2.25, 0.3, 4.85, 0, -0.15, 0, BASIC(0xff3355));
      box(g2, 1.9, 0.65, 2.3, 0, 0.7, -0.2, glassMat);
      const lbR = BASIC(0xff2233), lbB = BASIC(0x3388ff);
      box(g2, 0.8, 0.28, 0.5, -0.5, 1.15, -0.2, lbR).castShadow = false;
      box(g2, 0.8, 0.28, 0.5, 0.5, 1.15, -0.2, lbB).castShadow = false;
      animRefs.blinkMats.push({ mat: lbR, mode: 'emergR', phase: 0, hex: 0xff2233 });
      animRefs.blinkMats.push({ mat: lbB, mode: 'emergB', phase: 0, hex: 0x3388ff });
      engine(-1.2, -0.3, -2.5); engine(1.2, -0.3, -2.5);
    } else if (type === 'drone') {
      cyl(g2, 0.85, 0.95, 0.4, 0, 0, 0, bodyMat, 14);
      sph(g2, 0.35, 0, 0.25, 0, glassMat, 10, 8);
      for (const [rx, rz] of [[-1.1, -1.1], [1.1, -1.1], [-1.1, 1.1], [1.1, 1.1]]) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.07, 6, 16), darkMat);
        ring.rotation.x = Math.PI / 2; ring.position.set(rx, 0.12, rz);
        g2.add(ring);
        const rotor = new THREE.Group(); rotor.position.set(rx, 0.22, rz); g2.add(rotor);
        box(rotor, 0.75, 0.04, 0.12, 0, 0, 0, BASIC(0x9feaff)).castShadow = false;
        box(rotor, 0.12, 0.04, 0.75, 0, 0, 0, BASIC(0x9feaff)).castShadow = false;
        rotors.push(rotor);
      }
      navLight(0, -0.3, 0, 0x7dff6a, 'beacon');
    } else { // car / taxi / personal
      const hull = sph(g2, 1.15, 0, 0, 0, bodyMat, 14, 10);
      hull.scale.set(1, 0.45, 2.1);
      const canopy = sph(g2, 0.85, 0, 0.42, -0.25, glassMat, 12, 9);
      canopy.scale.set(1, 0.55, 1.5);
      box(g2, 2.3, 0.22, 0.5, 0, -0.25, -2.2, darkMat);
      engine(-1.25, -0.1, -1.7); engine(1.25, -0.1, -1.7);
      engine(-1.25, -0.1, 1.4, 0.18); engine(1.25, -0.1, 1.4, 0.18);
      if (type === 'taxi') {
        box(g2, 1.1, 0.4, 0.5, 0, 1.0, -0.3, BASIC(0xffd470)).castShadow = false;
        navLight(0, 1.3, -0.3, 0xffaa33, 'beacon');
      }
      navLight(-0.9, 0.05, 2.3, 0x7dff6a, 'steady'); navLight(0.9, 0.05, 2.3, 0x7dff6a, 'steady');
      navLight(-0.9, 0.05, -2.35, 0xff3355, 'steady'); navLight(0.9, 0.05, -2.35, 0xff3355, 'steady');
    }
    g2.userData.lights = lights;
    g2.userData.rotors = rotors;
    rotors.forEach((r) => animRefs.rotors.push(r));
    group.add(g2);
    return g2;
  }

  const traffic = [];
  function addTrafficAgent(type, color, curvePts, alt, speed, u0 = 0, dir = 1) {
    const mesh = makeVehicle(type, color);
    const pts = curvePts.map(([x, z]) => new THREE.Vector3(x, alt, z));
    const curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.6);
    const len = curve.getLength();
    traffic.push({ mesh, curve, len, u: u0, speed: speed * dir, yaw: 0, roll: 0 });
    return mesh;
  }
  function ovalPts(cx, cz, rx, rz, n = 10, phase = 0) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = phase + (i / n) * Math.PI * 2;
      pts.push([cx + Math.cos(a) * rx, cz + Math.sin(a) * rz]);
    }
    return pts;
  }

  // Landing/takeoff shuttle cycling at the mall roof pad
  const shuttle = { mesh: null, padPos: new THREE.Vector3(), state: 'dwell', t: 3, angle: 0 };
  function updateShuttle(dt, elapsed) {
    if (!shuttle.mesh) return;
    const m = shuttle.mesh;
    const P = shuttle.padPos;
    shuttle.t -= dt;
    if (shuttle.state === 'dwell') {
      m.position.copy(P);
      m.rotation.set(0, 0.6, 0);
      if (shuttle.t <= 0) { shuttle.state = 'takeoff'; shuttle.t = 2.6; }
    } else if (shuttle.state === 'takeoff') {
      const k = 1 - Math.max(0, shuttle.t) / 2.6;
      m.position.set(P.x, P.y + k * k * 22, P.z);
      m.rotation.set(-k * 0.18, 0.6 + k * 1.4, 0);
      if (shuttle.t <= 0) { shuttle.state = 'circuit'; shuttle.t = 30; shuttle.angle = 0.6; }
    } else if (shuttle.state === 'circuit') {
      shuttle.angle += dt * 0.22;
      const a = shuttle.angle;
      const cxp = P.x, czp = P.z;
      m.position.set(cxp + Math.cos(a) * 58, P.y + 26 + Math.sin(a * 2) * 2, czp + Math.sin(a) * 42);
      const tx = -Math.sin(a), tz = Math.cos(a);
      m.rotation.order = 'YXZ';
      m.rotation.y = Math.atan2(tx, tz);
      m.rotation.x = -0.06;
      m.rotation.z = 0.22;
      if (shuttle.t <= 0) { shuttle.state = 'land'; shuttle.t = 3.2; }
    } else if (shuttle.state === 'land') {
      const k = 1 - Math.max(0, shuttle.t) / 3.2;
      const a = shuttle.angle + k * 1.2;
      const lx = P.x + Math.cos(a) * 58 * (1 - k), lz = P.z + Math.sin(a) * 42 * (1 - k);
      m.position.set(lx + (P.x - lx) * k, P.y + 26 * (1 - k) * (1 - k) + k * 0, lz + (P.z - lz) * k);
      m.rotation.y = 0.6 + (1 - k) * 2;
      m.rotation.x = -0.15 * (1 - k);
      m.rotation.z = 0.2 * (1 - k);
      if (shuttle.t <= 0) { shuttle.state = 'dwell'; shuttle.t = 6; m.position.copy(P); m.rotation.set(0, 0.6, 0); }
    }
    void elapsed;
  }

  // ---------- DISTRICT A: CENTRAL MEGACITY (plateau 13) ----------
  const CZ = { x: 120, z: -40, h: 13 };
  districtCenters.push({ name: 'CENTRAL MEGACITY', x: CZ.x, z: CZ.z, color: '#ff5fd2' });
  function furnCounter(parent, x, z, w2, ry = 0, shell = null) {
    box(parent, w2, 1.05, 1.1, x, 0.98, z, M(0xe8e2ff, { r: 0.4 }), ry);
    box(parent, w2, 0.12, 1.25, x, 1.56, z, M(0xffd470, { m: 0.7, r: 0.3 }), ry);
    if (shell) addCollider(shell.cx + x, shell.cz + z, ry ? 1.3 : w2, ry ? w2 : 1.3, shell.floorY, shell.floorY + 2);
  }
  function cafeTable(parent, x, z, shell) {
    cyl(parent, 0.75, 0.75, 0.09, x, 1.35, z, M(0xf2e9ff, { r: 0.35 }), 14);
    cyl(parent, 0.07, 0.09, 0.9, x, 0.9, z, M(0x453b6e, { m: 0.6 }), 8);
    box(parent, 0.5, 0.55, 0.5, x + 1.1, 0.72, z, M(0xff5fd2, { r: 0.6 }));
    box(parent, 0.5, 0.55, 0.5, x - 1.1, 0.72, z, M(0x2ecbff, { r: 0.6 }));
    cyl(parent, 0.32, 0.32, 0.08, x, 1.45, z, M(0xffd470, { m: 0.7 }), 10);
    if (shell) discColliders.push({ x: shell.cx + x, z: shell.cz + z, r: 1.15, minY: shell.floorY, maxY: shell.floorY + 2 });
  }

  // roads
  addRoad([[44, -40], [120, -40], [200, -40]], 9);
  addRoad([[120, -104], [120, -40], [120, 22]], 8);
  addRoad([[72, -86], [168, -86], [168, 6], [72, 6], [72, -86]], 7);
  addRoad([[44, -40], [66, 30], [40, 76]], 7); // to residential

  // --- Shopping mall (enterable, mezzanine food court, roof landing pad) ---
  const mall = buildShell({ cx: 96, cz: -18, w: 44, d: 30, h: 13, zone: 'central', doorGap: 5, doorH: 3.6, glassRoof: true });
  {
    const g2 = mall.group;
    // shop counters around the ground floor
    const shops = [[-16, 10], [-6, 11.5], [6, 11.5], [16, 10], [-18, -2], [18, -4]];
    shops.forEach(([sx, sz], i) => {
      furnCounter(g2, sx, sz, 5.5, sz > 6 ? 0 : Math.PI / 2, mall);
      box(g2, 5, 2.2, 0.3, sx, 2.4, sz + (sz > 6 ? -1.2 : 1.4), M([0xff3fa4, 0x2ecbff, 0xffa02e, 0x2effc0, 0xb86eff, 0xffd470][i], { e: [0xff3fa4, 0x2ecbff, 0xffa02e, 0x2effc0, 0xb86eff, 0xffd470][i], ei: 0.35 }));
      // colorful merchandise cubes on counters
      for (let k = 0; k < 4; k++) box(g2, 0.55, 0.55, 0.55, sx - 1.8 + k * 1.2, 1.9, sz, M([0xff5fd2, 0x52f0ff, 0xffd470, 0x7dff6a][(i + k) % 4], { e: 0x333333, ei: 0.4 }));
    });
    // atrium fountain
    const fB = cyl(g2, 3.6, 3.9, 0.8, -4, 0.85, -1, M(0x8a93b8, { m: 0.6, r: 0.3 }), 20);
    void fB;
    const fW = cyl(g2, 3.2, 3.2, 0.15, -4, 1.25, -1, BASIC(0x54eaff, { transparent: true, o: 0.85 }), 20);
    fW.castShadow = false;
    cyl(g2, 0.3, 0.45, 2, -4, 1.9, -1, M(0xd9e0ff, { m: 0.6 }), 10);
    const orb = sph(g2, 0.85, -4, 3.1, -1, BASIC(0xff5fd2));
    animRefs.ads.push({ mat: orb.material, phase: 1.3, orb: true });
    // mezzanine deck (north half) + railing + food court
    const mezzY = mall.floorY + 6.2;
    box(g2, 38, 0.5, 10.5, 0, 5.95, -9.6, M(0x5a4f9e, { r: 0.45 }));
    boxSurface(mall.cx, mall.cz - 9.6, 38, 10.5, mezzY, 'central');
    box(g2, 13, 1, 0.18, -12.5, 6.7, -4.4, M(0x8a93b8, { m: 0.7 }));
    box(g2, 8, 1, 0.18, 15, 6.7, -4.4, M(0x8a93b8, { m: 0.7 }));
    addCollider(mall.cx - 12.5, mall.cz - 4.4, 13, 0.3, mezzY, mezzY + 1.4);
    addCollider(mall.cx + 15, mall.cz - 4.4, 8, 0.3, mezzY, mezzY + 1.4);
    addCollider(mall.cx, mall.cz - 9.6, 38, 10.5, mezzY - 0.6, mezzY - 0.1); // keep ground walkers from falling... (thin, low)
    colliders.pop(); // (the slab itself is handled by surfaces; no fake collider)
    for (let i = 0; i < 5; i++) {
      const tx = -14 + i * 7;
      cyl(g2, 1.1, 1.1, 0.1, tx, 7.05, -10.5, M(0xf2e9ff, { r: 0.35 }), 12);
      cyl(g2, 0.08, 0.08, 1.1, tx, 6.6, -10.5, M(0x453b6e, { m: 0.6 }), 8);
      const umb = new THREE.Mesh(new THREE.ConeGeometry(1.7, 0.7, 10), M([0xff3fa4, 0x2ecbff, 0xffa02e, 0x2effc0, 0xb86eff][i], { e: 0x662244, ei: 0.4 }));
      umb.position.set(tx, 7.9, -10.5); umb.castShadow = true; g2.add(umb);
      discColliders.push({ x: mall.cx + tx, z: mall.cz - 10.5, r: 1.3, minY: mezzY, maxY: mezzY + 2 });
    }
    // staircase to mezzanine (functional)
    addStairs({ x0: mall.cx + 15, z0: mall.cz + 8, y0: mall.floorY, dirX: 0, dirZ: -1, steps: 13, rise: 6.2 / 13, run: 0.96, width: 4.2, zone: 'central' });
    // escalator beside the stairs (inclined glowing ramp)
    const esc = box(g2, 3, 0.5, 14.5, 20.5, 3.2, 1.5, M(0x35306e, { m: 0.7, r: 0.3 }));
    esc.rotation.x = -0.42;
    box(g2, 0.25, 0.9, 14.5, 19.1, 3.5, 1.5, BASIC(0x54eaff)).rotation.x = -0.42;
    box(g2, 0.25, 0.9, 14.5, 21.9, 3.5, 1.5, BASIC(0xff5fd2)).rotation.x = -0.42;
    addSurface({ kind: 'stairs', x0: mall.cx + 20.5, z0: mall.cz + 8.2, dirX: 0, dirZ: -1, len: 12.6, width: 3, y0: mall.floorY, y1: mezzY, zone: 'central' });
    // roof landing pad + parked flyer
    cyl(g2, 6, 6.6, 0.35, -13, 13.5, 0, M(0x35497a, { m: 0.6, r: 0.35 }), 24);
    const padRing = new THREE.Mesh(new THREE.TorusGeometry(5.2, 0.22, 8, 32), BASIC(0xffd470));
    padRing.rotation.x = Math.PI / 2; padRing.position.set(-13, 13.72, 0); g2.add(padRing);
    addInteriorLight(mall.cx, mall.floorY + 9, mall.cz, 0xffe9c4, 30, 60);
    makeAd(g2, 17, 6.4, 0, 10.5, 15.4, 0, ['NEO MALL', 'SHOP • EAT • FLY'], '#ff5fd2');
    shuttle.padPos.set(mall.cx - 13, mall.roofY + 0.6, mall.cz);
    relicSpots.push({ x: mall.cx - 2, z: mall.cz - 11, y: mezzY + 2.3, zone: 'Mall Food Court', color: 0xff5fd2, scale: 1.25 });
    jobSpots.push({ name: 'Neo Mall', pos: new THREE.Vector3(mall.cx, mall.floorY + 0.5, mall.cz + 17) });
  }
  addNpc({ name: "Mika", profession: 'shopkeeper', tag: 'shop', suit: 0xff5fa0, hat: 0xffd470, floorY: mall.floorY, route: [[mall.cx - 14, mall.cz + 9.6], [mall.cx + 2, mall.cz + 10], [mall.cx + 14, mall.cz + 9]], pauses: [2, 3, 2], lines: ['Welcome to Neo Mall! Press E to shop.', 'Fuel cells, paints and star maps — all in stock!'] });
  addNpc({ name: 'Juno', profession: 'resident', suit: 0xff9a3d, floorY: mall.floorY, route: [[mall.cx, mall.cz + 13], [mall.cx + 14, mall.cz + 9], [mall.cx + 15, mall.cz + 3, mall.floorY + 3.1], [mall.cx + 13, mall.cz - 8, mall.floorY + 6.2], [mall.cx - 10, mall.cz - 10, mall.floorY + 6.2], [mall.cx + 15, mall.cz + 3, mall.floorY + 3.1]], speed: 1.9, pauses: [1, 1, 0, 3, 2, 0] });
  addNpc({ name: 'Pax', profession: 'worker', suit: 0x5f8eff, floorY: mall.floorY, route: [[mall.cx - 16, mall.cz + 8], [mall.cx - 6, mall.cz + 12], [mall.cx + 8, mall.cz + 12]], pauses: [2, 2, 2] });

  // --- Café ---
  const cafe = buildShell({ cx: 138, cz: -16, w: 16, d: 12, h: 6, zone: 'central', mat: M(0xffe9f4, { r: 0.5 }) });
  {
    furnCounter(cafe.group, 0, -3.6, 10, 0, cafe);
    box(cafe.group, 9, 1.6, 2.2, 0, 1.25, -4.6, M(0x8a5a3a, { r: 0.6 }));
    makeAd(cafe.group, 8, 2.6, 0, 4.4, -5.7, 0, ['STAR CAFÉ', 'nebula noodles • 12cr'], '#ffb35c');
    [[-4.5, 2.5], [0.5, 3], [4.5, 2], [-2, -0.5], [3, -1]].forEach(([tx, tz]) => cafeTable(cafe.group, tx, tz, cafe));
    addInteriorLight(cafe.cx, cafe.floorY + 4.4, cafe.cz, 0xffd9a8, 16, 24);
    relicSpots.push({ x: cafe.cx + 3, y: cafe.floorY + 2.4, z: cafe.cz - 1, zone: 'Star Café', color: 0xffb35c });
  }
  addNpc({ name: 'Chef Ren', profession: 'chef', suit: 0xffffff, hat: 0xff5fa0, floorY: cafe.floorY, route: [[cafe.cx - 3.5, cafe.cz - 4.4], [cafe.cx + 3.5, cafe.cz - 4.4]], pauses: [3, 3], speed: 1.4 });
  addNpc({ name: 'Sora', profession: 'resident', suit: 0x2ec8b8, floorY: cafe.floorY, route: [[cafe.cx - 4.5, cafe.cz + 3.6], [cafe.cx + 0.5, cafe.cz + 4.1]], pauses: [6, 6], speed: 0.8 });

  // --- Clinic ---
  const clinic = buildShell({ cx: 140, cz: -58, w: 20, d: 16, h: 9, zone: 'central', mat: M(0xeaf6ff, { r: 0.45 }) });
  {
    furnCounter(clinic.group, -4, 4.5, 8, 0, clinic);
    makeAd(clinic.group, 12, 3, 0, 7.2, 8.4, 0, ['GALAXY CLINIC', 'OPEN 24/7'], '#54eaff');
    for (let i = 0; i < 4; i++) {
      const bx = 5.5, bz = -5 + i * 3.2;
      box(clinic.group, 3.4, 0.7, 1.7, bx, 0.8, bz, M(0xffffff, { r: 0.5 }));
      box(clinic.group, 3.3, 0.25, 1.6, bx, 1.25, bz, M([0x54b9cf, 0xff9ab0, 0xffd470, 0x9fe8b0][i], { r: 0.7 }));
      box(clinic.group, 0.7, 0.3, 1.2, bx - 1.2, 1.35, bz, M(0xffffff, { r: 0.6 }));
      box(clinic.group, 0.9, 1.7, 0.6, bx + 2.2, 1.3, bz, M(0xd9e0ff, { m: 0.5 }));
      addCollider(clinic.cx + bx, clinic.cz + bz, 3.6, 1.9, clinic.floorY, clinic.floorY + 2);
    }
    cyl(clinic.group, 0.5, 0.6, 2.2, -7.5, 1.55, -5, M(0x54eaff, { e: 0x1688aa, ei: 0.7, transparent: true, o: 0.7 }), 12);
    addInteriorLight(clinic.cx, clinic.floorY + 7, clinic.cz, 0xd8f4ff, 18, 30);
    relicSpots.push({ x: clinic.cx - 6, y: clinic.floorY + 2.4, z: clinic.cz - 4, zone: 'Galaxy Clinic', color: 0x54eaff });
  }
  addNpc({ name: 'Dr. Aoi', profession: 'doctor', suit: 0xffffff, hat: 0x54eaff, floorY: clinic.floorY, route: [[clinic.cx - 4, clinic.cz + 3], [clinic.cx + 4, clinic.cz - 2], [clinic.cx + 2, clinic.cz - 5]], pauses: [2, 3, 3], speed: 1.7 });
  addNpc({ name: 'Nurse Bea', profession: 'doctor', suit: 0x5fe0c0, floorY: clinic.floorY, route: [[clinic.cx + 6, clinic.cz + 4], [clinic.cx + 6, clinic.cz - 4]], pauses: [3, 3], speed: 1.5 });

  // --- Office tower with lobby + elevator to rooftop garden ---
  const office = buildShell({ cx: 104, cz: -62, w: 18, d: 18, h: 34, zone: 'central', doorGap: 4, doorH: 3.4 });
  let officeRoofPadPos, officeLobbyPadPos;
  {
    const g2 = office.group;
    // lobby: reception ring desk, sofas, holo ad
    const desk = cyl(g2, 2.6, 2.8, 1.1, 0, 1, 2, M(0x2c3a6e, { m: 0.6, r: 0.3 }), 18);
    void desk;
    discColliders.push({ x: office.cx, z: office.cz + 2, r: 3.1, minY: office.floorY, maxY: office.floorY + 2 });
    box(g2, 4.5, 1, 1.6, -5.5, 0.95, 5, M(0xb86eff, { r: 0.7 }));
    box(g2, 4.5, 1, 1.6, 5.5, 0.95, 5, M(0x2ecbff, { r: 0.7 }));
    makeAd(g2, 10, 3.4, 0, 4.6, -8.6, 0, ['AURORA TOWER', 'elevator to roof garden →'], '#b86eff');
    // elevator shaft at back + gold pad in front of it
    box(g2, 4.6, 6, 1.2, 0, 3.45, -8.2, M(0x8a93b8, { m: 0.75, r: 0.25 }));
    box(g2, 2.6, 3.4, 0.25, 0, 2.15, -7.5, M(0xffd470, { m: 0.7, e: 0x996600, ei: 0.5 }));
    const padDisc = cyl(g2, 1.9, 1.9, 0.16, 0, 0.53, -5.2, BASIC(0xffd470), 20);
    padDisc.castShadow = false;
    officeLobbyPadPos = new THREE.Vector3(office.cx, office.floorY + 0.4, office.cz - 5.2);
    // rooftop garden (on the shell roof)
    const ry = office.roofY;
    box(g2, 16, 0.3, 16, 0, 34.5, 0, M(0x2e9e62, { r: 0.9 }));
    boxSurface(office.cx, office.cz, 16, 16, ry + 0.28, 'central');
    for (const [tx, tz, col] of [[-5, -5, 0xff3fa4], [5.5, -4, 0x2ecbff], [-4, 5, 0x2effc0]]) {
      cyl(g2, 0.22, 0.4, 2.6, tx, 35.9, tz, M(0x452b70, { r: 0.85 }), 8);
      const cap = sph(g2, 1.9, tx, 37.4, tz, M(col, { e: col, ei: 0.5, r: 0.45 }), 10, 8);
      cap.scale.set(1.3, 0.55, 1.3);
    }
    cyl(g2, 4.2, 4.2, 0.3, 5, 34.65, 4.5, M(0x35497a, { m: 0.6 }), 24);
    const pr2 = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.2, 8, 28), BASIC(0x54eaff));
    pr2.rotation.x = Math.PI / 2; pr2.position.set(5, 34.85, 4.5); g2.add(pr2);
    box(g2, 4.4, 3, 4.4, 0, 36, -5.2, M(0x8a93b8, { m: 0.7, r: 0.3 })); // elevator housing on roof
    officeRoofPadPos = new THREE.Vector3(office.cx + 5, ry + 0.4, office.cz + 4.5);
    addInteriorLight(office.cx, office.floorY + 12, office.cz, 0xffe9c4, 18, 34);
    relicSpots.push({ x: office.cx - 5, y: ry + 3, z: office.cz - 5, zone: 'Aurora Tower Roof Garden', color: 0xb86eff, scale: 1.25 });
  }
  rides.push({ id: 'officeUp', pos: officeLobbyPadPos, destPos: officeRoofPadPos.clone().add(new THREE.Vector3(-2.5, 0.4, -1)), destName: 'AURORA TOWER ROOF', kind: 'fade' });
  rides.push({ id: 'officeDown', pos: officeRoofPadPos, destPos: officeLobbyPadPos.clone().add(new THREE.Vector3(2.5, 0.3, 2.5)), destName: 'AURORA TOWER LOBBY', kind: 'fade' });
  addNpc({ name: 'Rei (Reception)', profession: 'worker', suit: 0x8a5cff, hat: 0xffffff, floorY: office.floorY, route: [[office.cx - 2.5, office.cz + 3.4], [office.cx + 2.5, office.cz + 3.4]], pauses: [4, 4], speed: 1.2 });

  // --- Central Park ---
  {
    const fy = G(CZ.x, CZ.z);
    cyl(group, 5.2, 5.6, 0.9, CZ.x, fy + 0.45, CZ.z, M(0x8a93b8, { m: 0.6, r: 0.3 }), 24);
    cyl(group, 4.6, 4.6, 0.16, CZ.x, fy + 0.95, CZ.z, BASIC(0x54eaff, { transparent: true, o: 0.85 }), 24).castShadow = false;
    cyl(group, 0.4, 0.6, 2.6, CZ.x, fy + 1.8, CZ.z, M(0xd9e0ff, { m: 0.6 }), 10);
    sph(group, 1.1, CZ.x, fy + 3.6, CZ.z, BASIC(0xff5fd2));
    discColliders.push({ x: CZ.x, z: CZ.z, r: 5.9, minY: fy, maxY: fy + 2 });
    discSurface(CZ.x, CZ.z, 5.4, fy + 0.9, 'central'); // wade in the fountain!
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const bx = CZ.x + Math.cos(a) * 10, bz = CZ.z + Math.sin(a) * 10;
      box(group, 3, 0.7, 1, bx, fy + 0.55, bz, M(0x8a5a3a, { r: 0.7 }), -a + Math.PI / 2);
      const lp = cyl(group, 0.09, 0.12, 3.4, CZ.x + Math.cos(a + 0.4) * 14, fy + 1.7, CZ.z + Math.sin(a + 0.4) * 14, M(0x453b6e, { m: 0.6 }), 8);
      void lp;
      sph(group, 0.38, CZ.x + Math.cos(a + 0.4) * 14, fy + 3.6, CZ.z + Math.sin(a + 0.4) * 14, BASIC(i % 2 ? 0xffd470 : 0xff9fe0), 10, 8).castShadow = false;
    }
    for (let i = 0; i < 6; i++) {
      const a = i * 1.13 + 0.4;
      const tx = CZ.x + Math.cos(a) * 20, tz = CZ.z + Math.sin(a) * 20;
      cyl(group, 0.3, 0.5, 3.6, tx, fy + 1.8, tz, M(0x452b70, { r: 0.85 }), 8);
      const cap = sph(group, 2.3, tx, fy + 4.3, tz, M([0xc44dff, 0xff3fa4, 0x2ecbff, 0x2effc0][i % 4], { e: [0xc44dff, 0xff3fa4, 0x2ecbff, 0x2effc0][i % 4], ei: 0.5, r: 0.45 }), 10, 8);
      cap.scale.set(1.3, 0.55, 1.3);
      discColliders.push({ x: tx, z: tz, r: 0.8, minY: fy, maxY: fy + 4 });
    }
    makeSign(CZ.x - 13, CZ.z + 12, 'CENTRAL PARK', 'mind the fountain sprites', '#7dff6a', 0.5);
    landmarks.push({ name: 'CENTRAL PARK', pos: new THREE.Vector3(CZ.x, fy + 9, CZ.z), color: '#7dff6a' });
  }
  addNpc({ name: 'Officer Vale', profession: 'officer', suit: 0x2c4a9e, hat: 0x2c4a9e, route: [[CZ.x - 15, CZ.z - 15], [CZ.x + 15, CZ.z - 15], [CZ.x + 15, CZ.z + 15], [CZ.x - 15, CZ.z + 15]], pauses: [1, 1, 1, 1], speed: 2.6 });
  addNpc({ name: 'Toma', profession: 'resident', suit: 0xffd470, route: [[CZ.x - 9, CZ.z + 4], [CZ.x + 9, CZ.z + 4], [CZ.x + 4, CZ.z - 10]], pauses: [4, 6, 3], speed: 1.8 });
  addNpc({ name: 'Eng. Kira', profession: 'engineer', suit: 0xff8a3d, hat: 0xffd470, route: [[CZ.x - 30, CZ.z], [96, -4], [mall.cx, mall.cz + 17]], pauses: [2, 2, 3], speed: 2.3 });
  landmarks.push({ name: 'NEO MALL', pos: new THREE.Vector3(mall.cx, mall.floorY + 12, mall.cz), color: '#ff5fd2' });
  jobSpots.push({ name: 'Central Park', pos: new THREE.Vector3(CZ.x, CZ.h + 1, CZ.z + 12) });

  // --- Metro station (functional fast transit) ---
  const metroPads = [];
  function metroStation(x, z, name, zone) {
    const sh = buildShell({ cx: x, cz: z, w: 9, d: 7, h: 4.2, zone, mat: M(0x2c3a6e, { m: 0.6, r: 0.35 }), doorGap: 3, doorH: 2.8 });
    makeAd(sh.group, 7.5, 2.2, 0, 3.8, 3.9, 0, ['SKYLINE METRO', name], '#54eaff');
    cyl(sh.group, 2, 2, 0.14, 0, 0.53, -0.5, BASIC(0x54eaff), 20).castShadow = false;
    box(sh.group, 3.4, 0.9, 1, -2.6, 0.9, -2.2, M(0x8a93b8, { m: 0.6 }));
    const pad = new THREE.Vector3(x, sh.floorY + 0.4, z - 0.5);
    metroPads.push({ name, pad });
    return sh;
  }
  metroStation(120, -2, 'CENTRAL STATION', 'central');
  // background towers around central (facade-textured, landmark silhouettes)
  for (let i = 0; i < 15; i++) {
    const a = (i / 15) * Math.PI * 2 + hash(i * 3.3) * 0.5;
    const r = 54 + hash(i * 7.1) * 22;
    const tx = CZ.x + Math.cos(a) * r, tz = CZ.z + Math.sin(a) * r;
    if (Math.hypot(tx - mall.cx, tz - mall.cz) < 30) continue;
    if (Math.hypot(tx - office.cx, tz - office.cz) < 24) continue;
    if (Math.hypot(tx - clinic.cx, tz - clinic.cz) < 24) continue;
    if (Math.hypot(tx - cafe.cx, tz - cafe.cz) < 22) continue;
    facadeTower(tx, tz, 11 + hash(i * 9.7) * 7, 11 + hash(i * 5.3) * 7, 24 + hash(i * 11.9) * 38, 'central', i % 5 === 0);
  }
  facadeTower(74, -72, 30, 30, 52, 'central', true);
  facadeTower(166, -68, 34, 34, 58, 'central', true);
  // holo ads on the curved towers
  makeAd(group, 20, 7, 74, 38, -72 + 17, 0, ['ORBITAL TRAVEL', 'ride the space elevator!'], '#52f0ff');
  makeAd(group, 22, 8, 166, 42, -68 + 19, 0, ['CYBER PETS', 'adopt a moon-dragon'], '#ff5fd2');

  // aerial traffic over Central (two counter-rotating lanes + express)
  addTrafficAgent('taxi', 0xffd470, ovalPts(CZ.x, CZ.z, 78, 62, 12), CZ.h + 30, 17, 0.1, 1);
  addTrafficAgent('car', 0xff5fa0, ovalPts(CZ.x, CZ.z, 78, 62, 12), CZ.h + 30, 17, 0.55, 1);
  addTrafficAgent('car', 0x2ecbff, ovalPts(CZ.x, CZ.z, 92, 74, 12), CZ.h + 40, 20, 0.3, -1);
  addTrafficAgent('bus', 0x9b6dc4, ovalPts(CZ.x, CZ.z, 92, 74, 12, 0.4), CZ.h + 40, 15, 0.8, -1);
  addTrafficAgent('emergency', 0xffffff, ovalPts(CZ.x, CZ.z, 64, 50, 12, 1.1), CZ.h + 36, 24, 0.45, 1);
  addTrafficAgent('cargo', 0x9aa8c8, [[40, -40], [120, -92], [205, -40], [120, 12]], 62, 16, 0.2, 1);
  addTrafficAgent('drone', 0xffd470, ovalPts(CZ.x, CZ.z, 40, 32, 8), CZ.h + 22, 13, 0.7, -1);
  shuttle.mesh = makeVehicle('taxi', 0xff9ad9);

  cinematicShots.push({
    a: new THREE.Vector3(58, 22, 6), b: new THREE.Vector3(104, 26, -34),
    la: new THREE.Vector3(96, 20, -18), lb: new THREE.Vector3(120, 18, -40), dur: 10,
  });

  // ---------- DISTRICT C: RESIDENTIAL + MANSIONS ----------
  function makePalm(x, z, s = 1, y = null) {
    const by = y ?? G(x, z);
    const g2 = new THREE.Group();
    g2.position.set(x, by, z);
    g2.scale.setScalar(s);
    group.add(g2);
    const trunk = cyl(g2, 0.16, 0.3, 4.6, 0, 2.3, 0, M(0x8a6a44, { r: 0.85 }), 8);
    trunk.rotation.z = 0.12;
    const leafMat = M(0x2e9e62, { e: 0x0d5a30, ei: 0.35, r: 0.6 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const frond = box(g2, 0.28, 0.06, 2.6, Math.cos(a) * 1.1, 4.9, Math.sin(a) * 1.1, leafMat);
      frond.rotation.y = -a + Math.PI / 2;
      frond.rotation.x = 0.5;
    }
    discColliders.push({ x, z, r: 0.55 * s, minY: by - 1, maxY: by + 5 * s });
    return g2;
  }
  function glowTree(x, z, capColor, s = 1, baseY = null) {
    const by = baseY ?? G(x, z);
    const g2 = new THREE.Group();
    g2.position.set(x, by, z);
    g2.scale.setScalar(s);
    group.add(g2);
    cyl(g2, 0.22, 0.42, 3.4, 0, 1.7, 0, M(0x452b70, { r: 0.85 }), 8);
    const cap = sph(g2, 2.1, 0, 4.1, 0, M(capColor, { e: capColor, ei: 0.5, r: 0.45 }), 10, 8);
    cap.scale.set(1.3, 0.6, 1.3);
    discColliders.push({ x, z, r: 0.7 * s, minY: by - 1, maxY: by + 4 * s });
    return g2;
  }

  function buildMansion(opts) {
    const { id, name, x, z, ry = 0, price, bodyColor, accent, pool = true, skyPad = false, zone = 'residential' } = opts;
    const W = 18, D = 13, H = 8.4;
    const baseY = G(x, z);
    const mGroup = new THREE.Group();
    mGroup.position.set(x, baseY, z);
    mGroup.rotation.y = ry;
    group.add(mGroup);
    const cosRy = Math.cos(ry), sinRy = Math.sin(ry);
    const toWorld = (lx, ly, lz) => new THREE.Vector3(x + lx * cosRy + lz * sinRy, baseY + ly, z - lx * sinRy + lz * cosRy);
    const wallMat = M(bodyColor, { r: 0.45 });
    const accentMat = M(accent, { e: accent, ei: 0.25, r: 0.45 });
    const roofMat = M(0x352a5e, { r: 0.55 });
    const woodMat = M(0x9a6a44, { r: 0.6 });
    const upperY = 3.93; // local top of upper floor slab
    // plinth + lot
    box(mGroup, W + 4, 6, D + 13, 0, -3.05, 2.5, M(0x5a5178, { r: 0.85 }));
    boxSurface(x, z + cosRy * 2.5, W + 4, D + 13, baseY + 0.02, zone);
    // ground floor slab (wood) + upper slab (carpet)
    box(mGroup, W, 0.9, D, 0, 0, 0, woodMat);
    box(mGroup, W, 0.35, D, 0, 3.75, 0, M(0x7a4a8e, { r: 0.8 }));
    boxSurface(x, z, W, D, baseY + 0.45, zone);
    boxSurface(x, z, W, D, baseY + upperY, zone);
    const T = 0.35, fz = D / 2 - T / 2;
    // front wall (+z local): full-height side segments, ground lintel, balcony lintel
    for (const s of [-1, 1]) box(mGroup, W / 2 - 1.5, H, T, s * (1.5 + (W / 2 - 1.5) / 2), H / 2, fz, wallMat);
    box(mGroup, 3, 0.55, T, 0, 3.7, fz, wallMat);
    box(mGroup, 2.6, H - 6.85, T, 0, (6.85 + H) / 2, fz, wallMat);
    // back + side walls
    box(mGroup, W, H, T, 0, H / 2, -D / 2 + T / 2, wallMat);
    box(mGroup, T, H, D - T * 2, -W / 2 + T / 2, H / 2, 0, wallMat);
    box(mGroup, T, H, D - T * 2, W / 2 - T / 2, H / 2, 0, wallMat);
    // windows
    for (const wy of [2.2, 5.6]) {
      for (const wx of [-6.5, -4, 4, 6.5]) if (Math.abs(wx) > 2) box(mGroup, 1.6, 1.5, 0.08, wx, wy, D / 2 + 0.03, winLitMats[Math.floor(hash(wx + wy + x) * 3) % 3]);
      for (const wz of [-4, 0, 4]) {
        box(mGroup, 0.08, 1.5, 1.6, W / 2 + 0.03, wy, wz, winLitMats[Math.floor(hash(wz + wy) * 3) % 3]);
        box(mGroup, 0.08, 1.5, 1.6, -W / 2 - 0.03, wy, wz, winLitMats[Math.floor(hash(wz - wy) * 3) % 3]);
      }
      box(mGroup, 1.8, 1.5, 0.08, -3, wy, -D / 2 - 0.03, BASIC(0x9feaff));
      box(mGroup, 1.8, 1.5, 0.08, 3, wy, -D / 2 - 0.03, BASIC(0xffd470));
    }
    // curtains behind upper front windows
    const curtainMats = [];
    for (const wx of [-5.2, 5.2]) {
      const cm = BASIC(0xffffff, { transparent: true, o: 0 });
      const cur = box(mGroup, 2, 1.9, 0.06, wx, 5.6, D / 2 - 0.42, cm);
      cur.castShadow = false;
      curtainMats.push(cm);
    }
    // roof slab + parapet
    box(mGroup, W + 0.7, 0.35, D + 0.7, 0, H + 0.17, 0, roofMat);
    boxSurface(x, z, W + 0.7, D + 0.7, baseY + H + 0.35, zone);
    box(mGroup, W + 0.7, 0.5, 0.28, 0, H + 0.6, D / 2 + 0.2, roofMat);
    box(mGroup, W + 0.7, 0.5, 0.28, 0, H + 0.6, -D / 2 - 0.2, roofMat);
    box(mGroup, 0.28, 0.5, D + 0.7, -W / 2 - 0.2, H + 0.6, 0, roofMat);
    box(mGroup, 0.28, 0.5, D + 0.7, W / 2 + 0.2, H + 0.6, 0, roofMat);
    if (skyPad) {
      cyl(mGroup, 4.6, 4.6, 0.3, 0, H + 0.5, 0, M(0x35497a, { m: 0.6 }), 24);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(3.9, 0.2, 8, 32), BASIC(0xffd470));
      ring.rotation.x = Math.PI / 2; ring.position.set(0, H + 0.68, 0); mGroup.add(ring);
      boxSurface(x, z, 9.4, 9.4, baseY + H + 0.68, zone);
      const flyer = makeVehicle('car', accent);
      mGroup.add(flyer);
      flyer.position.set(0, H + 1.5, 0); flyer.rotation.y = 0.5;
    } else {
      // pergola + tilted solar panels
      for (const px of [-6, 0, 6]) for (const pz of [-4, 4]) cyl(mGroup, 0.14, 0.14, 2.4, px, H + 1.5, pz, M(0x8a5a3a, { r: 0.7 }), 8);
      for (let i = -1; i <= 1; i++) box(mGroup, 13, 0.16, 0.3, 0, H + 2.75, i * 4, M(0x8a5a3a, { r: 0.7 }));
      for (let i = 0; i < 3; i++) {
        const sp = box(mGroup, 4.5, 0.12, 3, -5 + i * 5, H + 0.75, -3.5, M(0x1c3a8e, { m: 0.85, r: 0.2 }));
        sp.rotation.x = -0.38;
      }
    }
    // balcony (front, upper floor)
    const balZ = D / 2 + 1.6;
    box(mGroup, W * 0.64, 0.35, 3.2, 0, 3.85, balZ, accentMat);
    {
      const bw = toWorld(0, 4.02, balZ);
      boxSurface(bw.x, bw.z, W * 0.64, 3.2, baseY + 4.02, zone);
    }
    box(mGroup, W * 0.64, 0.9, 0.12, 0, 4.5, D / 2 + 3.14, M(0x8a93b8, { m: 0.7 }));
    box(mGroup, 0.12, 0.9, 3.2, -W * 0.32, 4.5, balZ, M(0x8a93b8, { m: 0.7 }));
    box(mGroup, 0.12, 0.9, 3.2, W * 0.32, 4.5, balZ, M(0x8a93b8, { m: 0.7 }));
    // doors (ground + balcony), locked until owned
    const frontDoor = makeDoor(mGroup, { x: 0, y: 0.45, z: fz, axis: 'x', gapW: 3, h: 3, locked: true, worldCenter: toWorld(0, 0.45, fz) });
    const balDoor = makeDoor(mGroup, { x: 0, y: upperY, z: fz, axis: 'x', gapW: 2.6, h: 2.9, locked: true, worldCenter: toWorld(0, upperY, fz) });
    // interior furniture — living room (east), TV on east wall
    const tvMat = BASIC(0x10101e);
    box(mGroup, 0.18, 2, 3.8, W / 2 - 0.32, 2.2, -0.5, M(0x141024, { r: 0.4 }));
    const tvScreen = box(mGroup, 0.1, 1.7, 3.4, W / 2 - 0.45, 2.2, -0.5, tvMat);
    tvScreen.castShadow = false;
    box(mGroup, 1.5, 0.85, 3.4, 5.4, 0.88, -0.5, M(accent, { r: 0.75 }));
    box(mGroup, 0.5, 1.5, 3.4, 4.6, 1.2, -0.5, M(accent, { r: 0.75 }));
    box(mGroup, 4.2, 0.07, 4.2, 6.2, 0.49, -0.5, M(0x8e3a7a, { r: 0.9 }));
    box(mGroup, 1.8, 0.5, 1, 6.9, 0.7, -0.5, M(0x8a5a3a, { r: 0.6 }));
    // kitchen (north-west)
    box(mGroup, 7, 1.1, 1.3, -4.6, 1, -5.5, M(0xe8e2ff, { r: 0.4 }));
    box(mGroup, 7.2, 0.14, 1.5, -4.6, 1.62, -5.5, M(0x35306e, { m: 0.5 }));
    box(mGroup, 3.2, 1.1, 1.5, -4, 1, -2.6, M(0xe8e2ff, { r: 0.4 }));
    box(mGroup, 1.5, 2.7, 1.3, -8.1, 1.8, -5.3, M(0xb8c4e8, { m: 0.7, r: 0.3 }));
    for (let i = 0; i < 3; i++) cyl(mGroup, 0.32, 0.32, 0.1, -6 + i * 1.4, 1.72, -5.5, M(0x222038, { r: 0.4 }), 12);
    // dining (centre-north)
    box(mGroup, 4.2, 0.18, 2.1, 1.6, 1.25, -3.9, woodMat);
    for (const dx of [-1.8, 1.8]) for (const dz of [-0.8, 0.8]) box(mGroup, 0.18, 0.8, 0.18, 1.6 + dx, 0.85, -3.9 + dz, woodMat);
    for (let i = 0; i < 4; i++) box(mGroup, 0.55, 0.9, 0.55, 0.4 + i * 1.4, 0.9, -2.4, M(0xff5fd2, { r: 0.6 }));
    // hall pedestal (smart-home control)
    cyl(mGroup, 0.32, 0.42, 1.05, 2.5, 0.98, D / 2 - 2.3, M(0x2c3a6e, { m: 0.6 }), 10);
    const holo = sph(mGroup, 0.42, 2.5, 2, D / 2 - 2.3, BASIC(0x54eaff, { transparent: true, o: 0.85 }), 12, 10);
    holo.castShadow = false;
    animRefs.ads.push({ mat: holo.material, phase: 2.2, orb: true });
    const pedestalPos = toWorld(2.5, 0.45, D / 2 - 2.3);
    // stairs along west wall (world-space builder)
    {
      const s0 = toWorld(-7.4, 0.45, 4.6);
      const dirX = -sinRy * 0 + (0 * cosRy + -1 * sinRy);
      const dirZ = -(0 * sinRy) + (-1 * cosRy);
      addStairs({ x0: s0.x, z0: s0.z, y0: baseY + 0.45, dirX, dirZ, steps: 12, rise: (upperY - 0.45) / 12, run: 0.78, width: 2.6, zone });
    }
    // upper floor: bedroom (west), bath (east-north), study (east-south)
    box(mGroup, 0.25, 3.4, 5, -1, upperY + 1.7, -3.4, M(bodyColor, { r: 0.6 })); // divider
    {
      const dv = toWorld(-1, upperY, -3.4);
      addCollider(dv.x, dv.z, 0.45, 5, baseY + upperY, baseY + upperY + 3.4);
    }
    box(mGroup, 3.8, 0.75, 2.7, -5.4, upperY + 0.83, -0.5, M(0xffffff, { r: 0.6 }));
    box(mGroup, 3.7, 0.3, 2.6, -5.4, upperY + 1.35, -0.5, accentMat);
    box(mGroup, 0.8, 0.35, 1.8, -7, upperY + 1.45, -0.5, M(0xffffff, { r: 0.6 }));
    box(mGroup, 1.2, 3.1, 3.6, -8.2, upperY + 1.55, -4, woodMat); // wardrobe
    box(mGroup, 3.6, 0.9, 1.7, 6.4, upperY + 0.9, -5, M(0xdff4ff, { r: 0.3 })); // tub
    box(mGroup, 3.3, 0.14, 1.45, 6.4, upperY + 1.32, -5, BASIC(0x54eaff, { transparent: true, o: 0.8 }));
    box(mGroup, 2.2, 1, 1, 7.6, upperY + 0.95, -2.6, M(0xe8e2ff, { r: 0.4 }));
    box(mGroup, 3, 1.05, 1.3, 6.6, upperY + 0.95, 3.4, woodMat); // study desk
    const deskScr = box(mGroup, 1.7, 1.05, 0.1, 6.6, upperY + 2, 2.85, BASIC(0x7df9ff));
    deskScr.castShadow = false;
    // wall fan (spins when AC on)
    const fan = new THREE.Group();
    fan.position.set(3.2, upperY + 2.7, -D / 2 + 0.5);
    mGroup.add(fan);
    const fanRing = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.09, 8, 20), M(0x8a93b8, { m: 0.7 }));
    fan.add(fanRing);
    const blades = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const bl = box(blades, 0.28, 1.3, 0.05, 0, 0, 0, M(0xbfeaff, { transparent: true, o: 0.8 }));
      bl.rotation.z = (i / 3) * Math.PI * 2;
      bl.position.set(Math.sin((i / 3) * Math.PI * 2) * 0.3, Math.cos((i / 3) * Math.PI * 2) * 0.3, 0);
    }
    fan.add(blades);
    // garage (separate block, lift door, display flyer)
    const gx = (opts.garageSide ?? 1) * (W / 2 + 6.8), gz = 0.5;
    const garage = new THREE.Group();
    garage.position.set(gx, 0, gz);
    mGroup.add(garage);
    box(garage, 10.6, 0.9, 8.6, 0, -0.05, 0, M(0x5a5178, { r: 0.7 }));
    box(garage, 10, 4.2, 0.35, 0, 2.55, -4, wallMat);
    box(garage, 0.35, 4.2, 8, -5, 2.55, 0, wallMat);
    box(garage, 0.35, 4.2, 8, 5, 2.55, 0, wallMat);
    box(garage, 2.5, 4.2, 0.35, -3.75, 2.55, 4, wallMat);
    box(garage, 2.5, 4.2, 0.35, 3.75, 2.55, 4, wallMat);
    box(garage, 5, 0.8, 0.35, 0, 4.25, 4, wallMat);
    box(garage, 10.8, 0.35, 8.8, 0, 4.85, 0, roofMat);
    const garageDoor = makeDoor(garage, { x: 0, y: 0.45, z: 4, axis: 'x', gapW: 5, h: 3.4, type: 'lift', locked: true, panelMat: M(0x9a7a34, { m: 0.8, r: 0.3 }), worldCenter: toWorld(gx, 0.45, gz + 4) });
    cyl(garage, 2.9, 3.2, 0.4, 0, 0.65, -0.5, M(0x2c3a6e, { m: 0.6 }), 20);
    const chargeRing = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.14, 8, 28), BASIC(0x7dff6a));
    chargeRing.rotation.x = Math.PI / 2; chargeRing.position.set(0, 0.88, -0.5); garage.add(chargeRing);
    const flyer = makeVehicle('car', accent);
    garage.add(flyer);
    flyer.position.set(0, 1.6, -0.5); flyer.rotation.y = 0.3;
    box(garage, 3.4, 2.2, 1, -3.4, 1.55, -3.3, M(0x8a5a3a, { r: 0.6 }));
    box(garage, 2.4, 1.6, 1, 3.8, 1.25, -3.4, M(0xff8a3d, { m: 0.5 }));
    const gWorld = toWorld(gx, 0, gz);
    boxSurface(gWorld.x, gWorld.z, 10, 8, baseY + 0.45, zone);
    for (const s of [-1, 1]) {
      const fw = toWorld(gx + s * 3.75, 0, gz + 4);
      addCollider(fw.x, fw.z, 2.5, 0.4, baseY, baseY + 4.2);
      const sw = toWorld(gx + s * 5, 0, gz);
      addCollider(sw.x, sw.z, 0.4, 8, baseY, baseY + 4.2);
    }
    const bw2 = toWorld(gx, 0, gz - 4);
    addCollider(bw2.x, bw2.z, 10, 0.4, baseY, baseY + 4.2);
    // pool (beside the house, opposite the garage)
    const poolLightMats = [];
    let poolMat = null;
    if (pool) {
      const px2 = -(opts.garageSide ?? 1) * (W / 2 + 5.6), pz2 = 1;
      const poolG = new THREE.Group();
      poolG.position.set(px2, 0, pz2);
      mGroup.add(poolG);
      box(poolG, 8, 1.6, 11.5, 0, -0.3, 0, M(0x5a5178, { r: 0.8 })); // plinth (top at 0.5)
      box(poolG, 7.5, 0.55, 11, 0, 0.55, 0, M(0xd9c9a8, { r: 0.6 })); // deck (top 0.82)
      poolMat = new THREE.MeshBasicMaterial({ color: 0x35d5ff, transparent: true, opacity: 0.78 });
      box(poolG, 5.8, 0.16, 9.3, 0, 0.66, 0, poolMat).castShadow = false;
      const pl1 = sph(poolG, 0.3, -3.2, 1.1, -4.5, BASIC(0xffd470)); pl1.castShadow = false;
      const pl2 = sph(poolG, 0.3, 3.2, 1.1, 4.5, BASIC(0xffd470)); pl2.castShadow = false;
      poolLightMats.push(pl1.material, pl2.material);
      cyl(poolG, 0.07, 0.07, 2.6, -3, 2.1, -4.8, M(0x8a5a3a, { r: 0.6 }), 8);
      const umb = new THREE.Mesh(new THREE.ConeGeometry(1.9, 0.7, 10), accentMat);
      umb.position.set(-3, 3.5, -4.8); umb.castShadow = true; poolG.add(umb);
      box(poolG, 0.8, 0.35, 2, 3.1, 1, -3, M(0xffffff, { r: 0.6 }));
      const pWorld = toWorld(px2, 0, pz2);
      // deck frame surfaces (edges) + waist-deep water surface
      boxSurface(pWorld.x, pWorld.z - 5.1, 7.5, 0.9, baseY + 0.82, zone);
      boxSurface(pWorld.x, pWorld.z + 5.1, 7.5, 0.9, baseY + 0.82, zone);
      boxSurface(pWorld.x - 3.3, pWorld.z, 0.9, 11, baseY + 0.82, zone);
      boxSurface(pWorld.x + 3.3, pWorld.z, 0.9, 11, baseY + 0.82, zone);
      addSurface({ kind: 'aabb', minX: pWorld.x - 2.9, maxX: pWorld.x + 2.9, minZ: pWorld.z - 4.65, maxZ: pWorld.z + 4.65, y: baseY + 0.05, zone, priority: 3 });
      if (poolMat) animRefs.poolMats.push(poolMat);
    }
    // garden: hedges, flowers, path, gate
    const pathMat = M(0xd9c9a8, { r: 0.8 });
    for (let i = 0; i < 5; i++) cyl(mGroup, 1.15, 1.15, 0.18, 0, 0.12, D / 2 + 1.8 + i * 1.7, pathMat, 14);
    for (const s of [-1, 1]) {
      box(mGroup, 0.9, 1.2, 8.5, s * 5.4, 0.6, D / 2 + 4.6, M(0x2e7a4a, { e: 0x0d4020, ei: 0.4, r: 0.8 }));
      const hw = toWorld(s * 5.4, 0, D / 2 + 4.6);
      addCollider(hw.x, hw.z, 1, 8.5, baseY, baseY + 1.6);
    }
    const flowerCols = [0xff5fd2, 0xffd470, 0x54eaff, 0xff8a5c];
    for (let i = 0; i < 14; i++) {
      const fx = (hash(i * 7 + x) - 0.5) * 11, fz2 = D / 2 + 1.5 + hash(i * 13 + z) * 7;
      sph(mGroup, 0.3, fx, 0.55, fz2, BASIC(flowerCols[i % 4]), 8, 6).castShadow = false;
    }
    // gate + posts at the lot edge
    box(mGroup, 0.7, 3.2, 0.7, -3.4, 1.6, D / 2 + 8.8, M(0xd9e0ff, { m: 0.5 }));
    box(mGroup, 0.7, 3.2, 0.7, 3.4, 1.6, D / 2 + 8.8, M(0xd9e0ff, { m: 0.5 }));
    sph(mGroup, 0.42, -3.4, 3.5, D / 2 + 8.8, BASIC(0xffd470));
    sph(mGroup, 0.42, 3.4, 3.5, D / 2 + 8.8, BASIC(0xffd470));
    const gateDoor = makeDoor(mGroup, { x: 0, y: 0.05, z: D / 2 + 8.8, axis: 'x', gapW: 6.2, h: 2.7, locked: true, panelMat: M(0x9a7a34, { m: 0.85, r: 0.28 }), worldCenter: toWorld(0, 0.05, D / 2 + 8.8) });
    const secMat1 = BASIC(0xff3344), secMat2 = BASIC(0xff3344);
    sph(mGroup, 0.2, -3.4, 3.9, D / 2 + 8.8, secMat1).castShadow = false;
    sph(mGroup, 0.2, 3.4, 3.9, D / 2 + 8.8, secMat2).castShadow = false;
    // exterior wall colliders (axis-aligned mansions only: ry 0 or PI)
    const frontZ = z + cosRy * (D / 2 - T / 2);
    addCollider(x - 5.25, frontZ, W / 2 - 1.5, T, baseY, baseY + H);
    addCollider(x + 5.25, frontZ, W / 2 - 1.5, T, baseY, baseY + H);
    addCollider(x, z - cosRy * (D / 2 - T / 2), W, T, baseY, baseY + H);
    addCollider(x - W / 2 + T / 2, z, T, D, baseY, baseY + H);
    addCollider(x + W / 2 - T / 2, z, T, D, baseY, baseY + H);
    // furniture colliders (world)
    const sofaW = toWorld(5.4, 0, -0.5);
    discColliders.push({ x: sofaW.x, z: sofaW.z, r: 2.1, minY: baseY, maxY: baseY + 2.4 });
    const islW = toWorld(-4, 0, -2.6);
    addCollider(islW.x, islW.z, 3.4, 1.7, baseY, baseY + 2);
    const bedW = toWorld(-5.4, 0, -0.5);
    addCollider(bedW.x, bedW.z, 4, 2.9, baseY + upperY, baseY + upperY + 2);
    // interior light linked to this mansion's smart-home state
    const lightPos = toWorld(0, 0, 0);
    const li = addInteriorLight(lightPos.x, baseY + 6.4, lightPos.z, 0xffe9c4, 20, 34);
    const mObj = {
      id, name, price, x, z, baseY, ry, zone,
      group: mGroup, wallMat, accentMat,
      doors: { front: frontDoor, balcony: balDoor, garage: garageDoor, gate: gateDoor },
      tvMat, poolMat, poolLightMats, curtainMats, fanBlades: blades, securityMats: [secMat1, secMat2],
      pedestalPos, signPos: toWorld(5.4, 0, D / 2 + 7.6),
      homeSpawn: toWorld(0, 0.45, D / 2 - 3.4),
      owned: false, smart: { lights: true, tv: true, pool: true, garageAuto: true, garageOpen: false, curtains: false, ac: false, music: false, security: true },
    };
    li.userData.entry.mansion = mObj;
    mObj.interiorLight = li;
    mansions.push(mObj);
    // purchase sign at the gate
    makeSign(mObj.signPos.x, mObj.signPos.z, name.toUpperCase(), `${price} CR • TAP E`, '#ffd470', ry, baseY);
    // staff NPCs
    const gardenRoute = [[-7, D / 2 + 3], [7, D / 2 + 3], [7, D / 2 + 7.6], [-7, D / 2 + 7.6]].map(([lx, lz]) => { const v = toWorld(lx, 0, lz); return [v.x, v.z, baseY + 0.1]; });
    addNpc({ name: `${name.split(' ')[0]} Gardener`, profession: 'resident', suit: 0x3f9e5f, hat: 0xffd470, route: gardenRoute, pauses: [2, 2, 2, 2], speed: 1.6 });
    const houseRoute = [[3, 2], [-4, -1], [-5, -4], [1.5, -3]].map(([lx, lz]) => { const v = toWorld(lx, 0, lz); return [v.x, v.z, baseY + 0.45]; });
    addNpc({ name: `${name.split(' ')[0]} Housekeeper`, profession: 'resident', suit: 0xffe9f4, route: houseRoute, pauses: [3, 3, 4, 2], speed: 1.5 });
    relicSpots.push({ x: toWorld(6.8, 0, -0.5).x, y: baseY + 2.6, z: toWorld(6.8, 0, -0.5).z, zone: `${name} Living Room`, color: accent, scale: 1.15 });
    return mObj;
  }

  // Residential district dressing
  districtCenters.push({ name: 'PALM RESIDENTIAL', x: -40, z: 80, color: '#7dff6a' });
  addRoad([[-72, 48], [-8, 48], [-8, 112], [-72, 112], [-72, 48]], 7);
  addRoad([[40, 76], [-20, 78], [-48, 80]], 6);
  const m1 = buildMansion({ id: 'mansion1', name: 'Palm Breeze Mansion', x: -58, z: 74, ry: 0, price: 800, bodyColor: 0xf2e9ff, accent: 0x2ec8b8, pool: true, garageSide: 1 });
  const m2 = buildMansion({ id: 'mansion2', name: 'Sakura House', x: -22, z: 94, ry: Math.PI, price: 1500, bodyColor: 0xffe9f4, accent: 0xff5fa0, pool: false, garageSide: -1 });
  const m3 = buildMansion({ id: 'mansion3', name: 'Skyline Smart Villa', x: -44, z: 104, ry: 0, price: 2500, bodyColor: 0x3a4a8e, accent: 0x54eaff, pool: true, skyPad: true, garageSide: -1 });
  void m1; void m2; void m3;
  // sakura trees at m2
  for (const [lx, lz] of [[-8, 4], [8, 5], [-9, -3]]) {
    const wp = new THREE.Vector3(-22 + lx * Math.cos(Math.PI) + lz * Math.sin(Math.PI), 0, 94 - lx * Math.sin(Math.PI) + lz * Math.cos(Math.PI));
    glowTree(wp.x, wp.z, 0xff9fd8, 1.25);
  }
  // apartment towers + cottages + school + community centre
  facadeTower(-70, 54, 13, 13, 24, 'residential');
  facadeTower(-12, 56, 12, 12, 20, 'residential');
  facadeTower(-68, 106, 14, 12, 26, 'residential', true);
  facadeTower(-10, 104, 12, 12, 22, 'residential');
  function cottage(x, z, ry, colA, colB) {
    const sh = buildShell({ cx: x, cz: z, w: 10, d: 8, h: 4.6, zone: 'residential', mat: M(0xfff2e0, { r: 0.6 }) });
    box(sh.group, 3.4, 0.9, 1.6, -2, 0.9, -1, M(colA, { r: 0.7 }));
    box(sh.group, 2, 1.1, 1.4, 2.5, 1, -2, M(colB, { r: 0.6 }));
    box(sh.group, 3, 0.7, 1.8, 1, 0.85, 2.4, M(0xffffff, { r: 0.6 }));
    box(sh.group, 3, 0.25, 1.7, 1, 1.3, 2.4, M(colA, { r: 0.7 }));
    addInteriorLight(x, sh.floorY + 3.4, z, 0xffe9c4, 10, 18);
    void ry;
    return sh;
  }
  cottage(-30, 60, 0, 0xff5fa0, 0x8a5a3a);
  cottage(-64, 90, 0, 0x2ecbff, 0x8a5a3a);
  const school = buildShell({ cx: -12, cz: 82, w: 18, d: 12, h: 7, zone: 'residential', mat: M(0xffe9c9, { r: 0.55 }) });
  {
    makeAd(school.group, 10, 2.4, 0, 4.6, -5.7, 0, ['LAKESIDE SCHOOL', 'now enrolling ★'], '#7dff6a');
    for (let i = 0; i < 6; i++) {
      const dx = -6 + (i % 3) * 5, dz = -2 + Math.floor(i / 3) * 4;
      box(school.group, 2.2, 0.9, 1.2, dx, 0.9, dz, M(0xd9a77c, { r: 0.6 }));
      box(school.group, 0.7, 0.9, 0.7, dx, 0.9, dz + 1.6, M(0x54b9cf, { r: 0.6 }));
      addCollider(school.cx + dx, school.cz + dz, 2.4, 1.4, school.floorY, school.floorY + 2);
    }
    addInteriorLight(school.cx, school.floorY + 5.4, school.cz, 0xfff2cf, 16, 28);
    relicSpots.push({ x: school.cx, y: school.floorY + 2.4, z: school.cz - 3, zone: 'Lakeside School', color: 0x7dff6a });
  }
  const tN = addNpc({ name: 'Ms. Kato', profession: 'teacher', suit: 0xffd470, floorY: school.floorY, route: [[school.cx - 6, school.cz - 4], [school.cx + 6, school.cz - 4], [school.cx, school.cz + 2]], pauses: [4, 4, 3], speed: 1.5 });
  void tN;
  const centre = buildShell({ cx: -66, cz: 88, w: 16, d: 12, h: 6, zone: 'residential', mat: M(0xe8f4ff, { r: 0.55 }) });
  {
    makeAd(centre.group, 9, 2.2, 0, 4.2, -5.7, 0, ['COMMUNITY CENTRE', 'clubs • markets • yoga'], '#54eaff');
    for (let i = 0; i < 3; i++) {
      cyl(centre.group, 1.3, 1.3, 0.12, -4 + i * 4, 1.3, 0, M(0xffffff, { r: 0.4 }), 14);
      cyl(centre.group, 0.09, 0.09, 0.85, -4 + i * 4, 0.88, 0, M(0x453b6e, { m: 0.6 }), 8);
      discColliders.push({ x: centre.cx - 4 + i * 4, z: centre.cz, r: 1.5, minY: centre.floorY, maxY: centre.floorY + 2 });
    }
    addInteriorLight(centre.cx, centre.floorY + 4.6, centre.cz, 0xffe9c4, 14, 26);
  }
  addNpc({ name: 'Eli', profession: 'resident', suit: 0x9b7cff, route: [[-40, 56], [-16, 70], [-38, 96], [-58, 62]], pauses: [2, 3, 2, 3], speed: 2.2 });
  addNpc({ name: 'Aunt Flower', profession: 'resident', suit: 0xff8ab0, hat: 0xffffff, route: [[-52, 66], [-30, 62], [-34, 74]], pauses: [4, 4, 4], speed: 1.5 });
  addNpc({ name: 'Coach Rio', profession: 'resident', suit: 0x5fe0a0, route: [[-20, 100], [-46, 112], [-66, 100]], pauses: [1, 1, 1], speed: 3.4 });
  metroStation(-20, 44, 'RESIDENTIAL STATION', 'residential');
  makeSign(-14, 50, 'PALM RESIDENTIAL', 'mansions • school • park', '#7dff6a', Math.PI);
  makePalm(-16, 62, 1.1); makePalm(-62, 58, 1.2); makePalm(-30, 108, 1.0);
  glowTree(-36, 92, 0xc44dff, 1.2); glowTree(-58, 100, 0x2ecbff, 1.15);
  landmarks.push({ name: 'PALM RESIDENTIAL', pos: new THREE.Vector3(-40, 16, 80), color: '#7dff6a' });
  jobSpots.push({ name: 'Residential Park', pos: new THREE.Vector3(-40, 4, 66) });
  addTrafficAgent('car', 0xff8ab0, ovalPts(-40, 80, 42, 34, 10), 30, 16, 0.2, 1);
  addTrafficAgent('taxi', 0xffd470, ovalPts(-40, 80, 42, 34, 10, 0.5), 30, 16, 0.6, -1);
  cinematicShots.push({
    a: new THREE.Vector3(-84, 14, 52), b: new THREE.Vector3(-52, 11, 92),
    la: new THREE.Vector3(-58, 8, 74), lb: new THREE.Vector3(-44, 10, 104), dur: 9,
  });

  // ---------- DISTRICT D: INDUSTRIAL CITY (plateau 4.5) ----------
  districtCenters.push({ name: 'INDUSTRIAL PARK', x: -165, z: -45, color: '#ff9a3d' });
  addRoad([[44, -40], [-80, -42], [-165, -45]], 8);
  addRoad([[-198, -78], [-132, -78], [-132, -12], [-198, -12], [-198, -78]], 7);
  animRefs.conveyorItems = [];
  const factory = buildShell({ cx: -165, cz: -28, w: 32, d: 22, h: 11, zone: 'industrial', mat: M(0x5a6a8a, { m: 0.65, r: 0.4 }), doorGap: 10, doorH: 6 });
  {
    const g2 = factory.group;
    makeAd(g2, 20, 4.5, 0, 9.4, 11.4, 0, ['ORBITAL WORKS', 'rocraft assembly plant'], '#ff9a3d');
    // conveyor belt with moving cargo (functional animation)
    box(g2, 20, 0.9, 1.8, 0, 1.5, -2, M(0x35306e, { m: 0.7 }));
    box(g2, 20, 0.15, 1.5, 0, 2.02, -2, M(0x222038, { r: 0.5 }));
    for (let i = 0; i < 6; i++) {
      const item = box(g2, 1, 0.8, 1, -9 + i * 3.4, 2.5, -2, M([0xff9a3d, 0x2ecbff, 0xffd470, 0xff5fa0, 0x7dff6a, 0xb86eff][i], { m: 0.4, r: 0.4 }));
      animRefs.conveyorItems.push({ mesh: item, minX: -9.5, maxX: 9.5, speed: 1.6 });
    }
    // robot arms
    for (const ax of [-7, 7]) {
      const base = cyl(g2, 0.9, 1.1, 1.6, ax, 1.25, -6, M(0xff8a3d, { m: 0.7, r: 0.3 }), 12);
      void base;
      const shoulder = new THREE.Group();
      shoulder.position.set(ax, 2.1, -6);
      g2.add(shoulder);
      box(shoulder, 0.55, 3.2, 0.55, 0, 1.6, 0, M(0xffd470, { m: 0.7, r: 0.3 }));
      const elbow = new THREE.Group();
      elbow.position.set(0, 3.2, 0);
      shoulder.add(elbow);
      box(elbow, 0.45, 2.6, 0.45, 0, 1.3, 0, M(0x8a93b8, { m: 0.8, r: 0.25 }));
      box(elbow, 0.9, 0.5, 0.9, 0, 2.7, 0, M(0xff3355, { m: 0.6 }));
      animRefs.robotArms.push({ shoulder, elbow, phase: ax });
      discColliders.push({ x: factory.cx + ax, z: factory.cz - 6, r: 1.4, minY: factory.floorY, maxY: factory.floorY + 3 });
    }
    // crate stacks + shelving inside
    for (const [px3, pz3] of [[-12, 5], [-12, 8], [12, 6], [13, -6]]) {
      for (let s = 0; s < 3; s++) box(g2, 2, 1.6, 2, px3, 1.25 + s * 1.62, pz3, M([0xff9a3d, 0x2e9e62, 0x3a6ac8][s], { r: 0.65 }));
      addCollider(factory.cx + px3, factory.cz + pz3, 2.3, 2.3, factory.floorY, factory.floorY + 5);
    }
    addInteriorLight(factory.cx, factory.floorY + 9, factory.cz, 0xffe2b8, 22, 44);
    relicSpots.push({ x: factory.cx + 9, y: factory.floorY + 2.6, z: factory.cz - 5, zone: 'Orbital Works Factory', color: 0xff9a3d, scale: 1.2 });
    jobSpots.push({ name: 'Orbital Works', pos: new THREE.Vector3(factory.cx, factory.floorY + 0.5, factory.cz + 13) });
  }
  addNpc({ name: 'Wrench', profession: 'engineer', suit: 0xff8a3d, hat: 0xff3355, floorY: factory.floorY, route: [[factory.cx - 8, factory.cz - 1], [factory.cx + 8, factory.cz - 1]], pauses: [4, 4], speed: 1.6 });
  addNpc({ name: 'Bolt', profession: 'worker', suit: 0x3a6ac8, floorY: factory.floorY, route: [[factory.cx - 12, factory.cz + 6], [factory.cx + 12, factory.cz + 7], [factory.cx + 12, factory.cz - 6]], pauses: [3, 3, 3], speed: 2.0 });
  // research lab (enterable glass building)
  const lab = buildShell({ cx: -148, cz: -62, w: 18, d: 13, h: 8, zone: 'industrial', mat: new THREE.MeshPhysicalMaterial({ color: 0xbfeaff, metalness: 0.2, roughness: 0.15, transparent: true, opacity: 0.75 }) });
  {
    makeAd(lab.group, 11, 2.6, 0, 6.6, 6.9, 0, ['CRYSTAL LABS', 'gravity research'], '#54eaff');
    for (let i = 0; i < 3; i++) {
      cyl(lab.group, 0.9, 0.9, 2.6, -5 + i * 5, 1.75, -4, M(i % 2 ? 0x7dff6a : 0x54eaff, { e: i % 2 ? 0x1a8a3a : 0x1688aa, ei: 0.9, transparent: true, o: 0.75 }), 14);
      box(lab.group, 2.4, 0.9, 1.2, -5 + i * 5, 0.9, 1.5, M(0xe8e2ff, { m: 0.5 }));
      const scr = box(lab.group, 1.8, 1.1, 0.1, -5 + i * 5, 2.1, 0.8, BASIC(0x9feaff));
      scr.castShadow = false;
      addCollider(lab.cx - 5 + i * 5, lab.cz - 4, 2.1, 2.1, lab.floorY, lab.floorY + 3);
    }
    addInteriorLight(lab.cx, lab.floorY + 6.4, lab.cz, 0xc8f4ff, 16, 28);
    relicSpots.push({ x: lab.cx, y: lab.floorY + 2.5, z: lab.cz + 2, zone: 'Crystal Labs', color: 0x7dff6a });
  }
  addNpc({ name: 'Dr. Prisma', profession: 'scientist', suit: 0xffffff, hat: 0x7dff6a, floorY: lab.floorY, route: [[lab.cx - 5, lab.cz - 2], [lab.cx + 5, lab.cz - 2], [lab.cx, lab.cz + 3]], pauses: [4, 4, 3], speed: 1.5 });
  // power plant: cooling tower + smoking chimneys + fuel spheres
  {
    const ct = cyl(group, 6, 9.5, 21, -186, G(-186, -62) + 10.5, -62, M(0x8a93b8, { r: 0.7 }), 20);
    void ct;
    sph(group, 1.3, -186, G(-186, -62) + 21.6, -62, BASIC(0xff9a3d));
    const glowOrb = sph(group, 2.2, -186, G(-186, -62) + 20.2, -62, BASIC(0xffaa33));
    animRefs.ads.push({ mat: glowOrb.material, mesh: glowOrb, phase: 0.7, orb: true, hex: 0xffaa33 });
    discColliders.push({ x: -186, z: -62, r: 9.8, minY: G(-186, -62), maxY: G(-186, -62) + 21 });
    for (const [chx, chz] of [[-192, -24], [-178, -24]]) {
      cyl(group, 1.1, 1.5, 15, chx, G(chx, chz) + 7.5, chz, M(0x9a4a4a, { r: 0.7 }), 12);
      for (let i = 0; i < 6; i++) {
        const sm = new THREE.SpriteMaterial({ map: createGlowTexture('rgba(230,220,255,0.55)', 'rgba(160,140,220,0.18)'), transparent: true, opacity: 0.4, depthWrite: false });
        const sp = new THREE.Sprite(sm);
        sp.position.set(chx, G(chx, chz) + 16, chz);
        group.add(sp);
        animRefs.smoke.push({ sprite: sp, mat: sm, x: chx, y: G(chx, chz) + 16, z: chz, phase: i / 6 });
      }
    }
    // container yard
    const cCols = [0xff5fa0, 0x2ecbff, 0xffd470, 0x7dff6a, 0xff8a3d, 0xb86eff];
    for (let i = 0; i < 8; i++) {
      const cxp = -144 + (i % 4) * 5.4, czp = -18 + Math.floor(i / 4) * 6;
      box(group, 4.8, 2.4, 2.4, cxp, G(cxp, czp) + 1.2 + (i % 2) * 2.4, czp, M(cCols[i % 6], { m: 0.5, r: 0.5 }), (i % 2) * Math.PI / 2);
      addCollider(cxp, czp, 5, 2.6, G(cxp, czp), G(cxp, czp) + 5);
    }
    // cargo landing pad + parked hauler
    cyl(group, 9, 9.6, 0.5, -166, G(-166, -72) + 0.25, -72, M(0x35497a, { m: 0.6 }), 28);
    const cr = new THREE.Mesh(new THREE.TorusGeometry(7.8, 0.25, 8, 36), BASIC(0xff9a3d));
    cr.rotation.x = Math.PI / 2; cr.position.set(-166, G(-166, -72) + 0.55, -72); group.add(cr);
    discSurface(-166, -72, 9, G(-166, -72) + 0.5, 'industrial');
    const hauler = makeVehicle('cargo', 0xffb84d);
    hauler.position.set(-166, G(-166, -72) + 2.2, -72); hauler.rotation.y = 0.7;
    for (const [fx, fz] of [[-136, -38], [-136, -52]]) {
      sph(group, 3.1, fx, G(fx, fz) + 3.4, fz, M(0xf2e9ff, { m: 0.5, r: 0.3 }), 16, 12);
      cyl(group, 0.3, 0.4, 3.4, fx, G(fx, fz) + 1.2, fz, M(0x8a93b8, { m: 0.6 }), 8);
      discColliders.push({ x: fx, z: fz, r: 3.4, minY: G(fx, fz), maxY: G(fx, fz) + 7 });
    }
    makeSign(-150, -12, 'INDUSTRIAL PARK', 'factories • labs • cargo', '#ff9a3d', 0);
    landmarks.push({ name: 'INDUSTRIAL PARK', pos: new THREE.Vector3(-165, 22, -45), color: '#ff9a3d' });
  }
  addNpc({ name: 'Foreman Iggy', profession: 'engineer', suit: 0xff3355, hat: 0xffffff, route: [[-160, -34], [-180, -40], [-166, -64]], pauses: [2, 3, 2], speed: 2.4 });
  addTrafficAgent('cargo', 0xffb84d, ovalPts(-165, -45, 56, 44, 10), 40, 15, 0.15, 1);
  addTrafficAgent('drone', 0xff9a3d, ovalPts(-165, -45, 38, 30, 8, 0.4), 32, 12, 0.5, -1);

  // ---------- DISTRICT E: WATERFRONT + MARINA ----------
  districtCenters.push({ name: 'WATERFRONT MARINA', x: 225, z: 60, color: '#54eaff' });
  addRoad([[168, -40], [200, 10], [206, 34]], 8);
  addRoad([[206, 34], [216, 54], [232, 84]], 7);
  const hotel = buildShell({ cx: 206, cz: 38, w: 20, d: 15, h: 19, zone: 'waterfront', mat: M(0xf4f8ff, { r: 0.4 }) });
  {
    furnCounter(hotel.group, 0, 3, 10, 0, hotel);
    makeAd(hotel.group, 13, 3, 0, 8, 7.9, 0, ['WAVECREST HOTEL', 'rooms from 80cr'], '#54eaff');
    box(hotel.group, 5, 1, 1.8, -5, 0.95, 0, M(0x2ecbff, { r: 0.7 }));
    box(hotel.group, 5, 1, 1.8, 5, 0.95, 0, M(0xff9ab0, { r: 0.7 }));
    cyl(hotel.group, 1.1, 1.3, 1.6, 0, 1.25, -4, M(0x54eaff, { e: 0x1688aa, ei: 0.8, transparent: true, o: 0.7 }), 14);
    addInteriorLight(hotel.cx, hotel.floorY + 8, hotel.cz, 0xffe9c4, 18, 32);
    relicSpots.push({ x: hotel.cx + 4, y: hotel.floorY + 2.5, z: hotel.cz - 3, zone: 'Wavecrest Hotel', color: 0x54eaff });
  }
  addNpc({ name: 'Marina Desk', profession: 'shopkeeper', suit: 0x2ecbff, hat: 0xffffff, floorY: hotel.floorY, route: [[hotel.cx - 3, hotel.cz + 4.2], [hotel.cx + 3, hotel.cz + 4.2]], pauses: [5, 5], speed: 1.1 });
  const seafood = buildShell({ cx: 198, cz: 66, w: 16, d: 12, h: 6, zone: 'waterfront', mat: M(0xffe9c9, { r: 0.55 }) });
  {
    furnCounter(seafood.group, -2, -4, 9, 0, seafood);
    makeAd(seafood.group, 9, 2.4, 0, 4.4, -5.7, 0, ['SKY-SEA SEAFOOD', 'catch of the day'], '#ff9a3d');
    [[-4, 2], [0.5, 2.6], [4.5, 1.6]].forEach(([tx, tz]) => cafeTable(seafood.group, tx, tz, seafood));
    // terrace deck over the water (south side)
    const deckY = seafood.baseY + 0.45;
    box(group, 15, 0.4, 6, seafood.cx, deckY - 0.2, seafood.cz + 9, M(0x8a5a3a, { r: 0.7 }));
    boxSurface(seafood.cx, seafood.cz + 9, 15, 6, deckY, 'waterfront');
    for (const px4 of [-6, 0, 6]) cyl(group, 0.3, 0.35, 5, seafood.cx + px4, deckY - 2.6, seafood.cz + 11.5, M(0x6a4a34, { r: 0.8 }), 8);
    box(group, 15, 0.8, 0.18, seafood.cx, deckY + 0.9, seafood.cz + 11.9, M(0x8a93b8, { m: 0.6 }));
    addInteriorLight(seafood.cx, seafood.floorY + 4.6, seafood.cz, 0xffd9a8, 15, 26);
    relicSpots.push({ x: seafood.cx - 4, y: seafood.floorY + 2.4, z: seafood.cz + 1, zone: 'Sky-Sea Seafood', color: 0xff9a3d });
  }
  addNpc({ name: 'Chef Brine', profession: 'chef', suit: 0xffffff, hat: 0x2ecbff, floorY: seafood.floorY, route: [[seafood.cx - 4, seafood.cz - 4.8], [seafood.cx + 2, seafood.cz - 4.8]], pauses: [3, 3], speed: 1.4 });
  const m4 = buildMansion({ id: 'mansion4', name: 'Azure Bay Mansion', x: 230, z: 80, ry: 0, price: 1800, bodyColor: 0xf4f8ff, accent: 0xff9a3d, pool: true, garageSide: -1, zone: 'waterfront' });
  void m4;
  // marina docks + yachts
  function makeYacht(x, z, ry, color) {
    const yg = new THREE.Group();
    yg.position.set(x, -3.1, z);
    yg.rotation.y = ry;
    group.add(yg);
    const hull = sph(yg, 1.7, 0, 0.4, 0, M(color, { m: 0.5, r: 0.3 }), 14, 10);
    hull.scale.set(1, 0.42, 2.6);
    sph(yg, 1.15, 0, 1.05, -0.4, new THREE.MeshPhysicalMaterial({ color: 0x54eaff, transparent: true, opacity: 0.7, roughness: 0.15, metalness: 0.3 }), 12, 9).scale.set(1, 0.55, 1.8);
    box(yg, 2.6, 0.18, 0.8, 0, 0.85, -3.4, M(0xffd470, { m: 0.7 }));
    const sail = box(yg, 0.1, 3.4, 2.2, 0, 2.6, 1.8, M(0xff9fe0, { e: 0xaa2277, ei: 0.5, r: 0.4 }));
    sail.rotation.x = 0.16;
    const lampM = BASIC(0xffd470);
    sph(yg, 0.22, 0, 1.55, 2.6, lampM);
    animRefs.blinkMats.push({ mat: lampM, mode: 'beacon', phase: hash(x) * 3, hex: 0xffd470 });
    animRefs.yachts.push({ mesh: yg, baseY: -3.1, phase: hash(x + z) * 6, ry });
    return yg;
  }
  {
    const dockY = -2.4;
    // main pier (segments so players can walk to the bridge head)
    for (let i = 0; i < 6; i++) {
      const px5 = 246 + i * 9, pz5 = 54 + i * 1.2;
      box(group, 9.4, 0.5, 5.4, px5, dockY, pz5, M(0x8a6a4a, { r: 0.65 }), -0.13);
      addSurface({ kind: 'segment', ax: px5 - 4.5, az: pz5 + 0.6, bx: px5 + 4.5, bz: pz5 - 0.6, width: 5.2, y: dockY + 0.28, zone: 'waterfront' });
      cyl(group, 0.35, 0.4, 4.5, px5 - 3, dockY - 2.2, pz5 - 1.8, M(0x6a4a34, { r: 0.8 }), 8);
      cyl(group, 0.35, 0.4, 4.5, px5 + 3, dockY - 2.2, pz5 + 1.8, M(0x6a4a34, { r: 0.8 }), 8);
      const lp = sph(group, 0.3, px5, dockY + 2.2, pz5 - 2.4, BASIC(0xffd470), 10, 8);
      lp.castShadow = false;
      cyl(group, 0.08, 0.1, 2, px5, dockY + 1.1, pz5 - 2.4, M(0x453b6e, { m: 0.6 }), 8);
    }
    makeYacht(252, 62, 0.2, 0xffffff);
    makeYacht(264, 47, -0.4, 0xff5fd2);
    makeYacht(278, 63, 0.9, 0x2ecbff);
    makeYacht(292, 50, 2.6, 0xffd470);
    makeYacht(258, 44, 2.9, 0x7dff6a);
    addNpc({ name: 'Captain Wren', profession: 'resident', suit: 0xffffff, hat: 0x2c4a9e, route: [[244, 54, dockY + 0.3], [268, 57, dockY + 0.3], [292, 59, dockY + 0.3]], pauses: [3, 2, 4], speed: 2.2 });
    // lighthouse island + ocean bridge
    const liX = 324, liZ = 110;
    cyl(group, 12.5, 15, 13, liX, -3.6, liZ, M(0x7a6a8e, { r: 0.85 }), 20);
    discSurface(liX, liZ, 12.3, 3.05, 'waterfront');
    discColliders.push({ x: liX, z: liZ, r: 12.8, minY: -10, maxY: 3 });
    const towerBaseY = 3;
    for (let i = 0; i < 4; i++) {
      cyl(group, 2.6 - i * 0.18, 2.9 - i * 0.18, 4, liX, towerBaseY + 2 + i * 4, liZ, M(i % 2 ? 0xffffff : 0xff3355, { r: 0.5 }), 14);
    }
    cyl(group, 3.4, 3.4, 0.4, liX, towerBaseY + 16.2, liZ, M(0x2c3a6e, { m: 0.6 }), 16);
    discSurface(liX, liZ, 3.4, towerBaseY + 16.4, 'waterfront');
    const lampBall = sph(group, 1.15, liX, towerBaseY + 17.6, liZ, BASIC(0xffe9a8));
    lampBall.castShadow = false;
    animRefs.blinkMats.push({ mat: lampBall.material, mode: 'lighthouse', hex: 0xffe9a8, phase: 0 });
    const beamPivot = new THREE.Group();
    beamPivot.position.set(liX, towerBaseY + 17.6, liZ);
    group.add(beamPivot);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(3.2, 30, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    beam.rotation.z = Math.PI / 2;
    beam.position.x = 16;
    beamPivot.add(beam);
    animRefs.lighthouseBeam = beamPivot;
    box(group, 4.5, 2.6, 3.5, liX - 6, 4.3, liZ + 4, M(0xf4f8ff, { r: 0.5 }));
    box(group, 5.2, 0.4, 4.2, liX - 6, 5.8, liZ + 4, M(0xff3355, { r: 0.5 }));
    const bridgeY = addBridge(240, 86, 316, 104, { width: 6.5, deckY: 5, zone: 'waterfront', railColor: 0xffd470 });
    void bridgeY;
    // beach dressing
    const umbCols = [0xff3fa4, 0x2ecbff, 0xffd470, 0x7dff6a, 0xff8a5c, 0xb86eff];
    [[228, 34], [234, 44], [224, 52], [236, 64], [226, 72], [238, 78]].forEach(([ux, uz], i) => {
      const uy = Math.max(G(ux, uz), OCEAN_LEVEL + 0.4);
      cyl(group, 0.07, 0.07, 2.4, ux, uy + 1.2, uz, M(0xd9e0ff, { m: 0.5 }), 8);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(2.1, 0.9, 12), M(umbCols[i % 6], { e: umbCols[i % 6], ei: 0.3, r: 0.6 }));
      cone.position.set(ux, uy + 2.6, uz); cone.castShadow = true; group.add(cone);
      box(group, 0.9, 0.3, 2, ux + 1.6, uy + 0.45, uz + 0.6, M(0xffffff, { r: 0.6 }), 0.4);
    });
    // lifeguard tower
    {
      const lx2 = 225, lz2 = 58, ly2 = Math.max(G(lx2, lz2), OCEAN_LEVEL + 0.3);
      for (const [ox, oz] of [[-1.2, -1.2], [1.2, -1.2], [-1.2, 1.2], [1.2, 1.2]]) cyl(group, 0.14, 0.18, 4.4, lx2 + ox, ly2 + 2.2, lz2 + oz, M(0xff8a3d, { r: 0.6 }), 8);
      box(group, 3.4, 0.3, 3.4, lx2, ly2 + 4.5, lz2, M(0xffffff, { r: 0.5 }));
      box(group, 3.8, 0.25, 3.8, lx2, ly2 + 6.6, lz2, M(0xff3355, { r: 0.5 }));
      box(group, 2.6, 1.1, 0.2, lx2, ly2 + 5.5, lz2 + 1.7, M(0xffffff, { r: 0.5 }));
      discColliders.push({ x: lx2, z: lz2, r: 2.2, minY: ly2, maxY: ly2 + 4.4 });
    }
    makePalm(220, 30, 1.1); makePalm(238, 42, 1.2); makePalm(222, 66, 1.0); makePalm(240, 92, 1.15); makePalm(214, 52, 0.95);
    makeSign(214, 46, 'WAVECREST', 'marina • hotel • ocean bridge', '#54eaff', Math.PI / 2);
    landmarks.push({ name: 'WATERFRONT MARINA', pos: new THREE.Vector3(252, 10, 60), color: '#54eaff' });
    landmarks.push({ name: 'LIGHTHOUSE', pos: new THREE.Vector3(liX, 24, liZ), color: '#ffd470' });
    jobSpots.push({ name: 'Marina Pier', pos: new THREE.Vector3(252, -1, 56) });
    relicSpots.push({ x: liX, y: towerBaseY + 19.4, z: liZ, zone: 'Lighthouse Lamp Room', color: 0xffe9a8, scale: 1.1 });
  }
  addNpc({ name: 'Jogger Finn', profession: 'resident', suit: 0x7dff6a, route: [[214, 44], [230, 60], [222, 76], [208, 58]], pauses: [1, 1, 1, 1], speed: 4.2 });
  addTrafficAgent('car', 0x54eaff, ovalPts(225, 60, 46, 36, 10), 26, 17, 0.25, 1);
  addTrafficAgent('drone', 0xffffff, ovalPts(250, 58, 30, 20, 8, 0.5), 18, 11, 0.6, -1);

  // ---------- DISTRICT B: MOUNTAIN REGION + RESORT ----------
  districtCenters.push({ name: 'MOUNTAIN RESORT', x: 42, z: -96, color: '#9feaff' });
  const lodge = buildShell({ cx: 40, cz: -94, w: 20, d: 14, h: 8, zone: 'mountain', mat: M(0x9a7a66, { r: 0.7 }) });
  let resortPadPos, obsPadPos;
  {
    const g2 = lodge.group;
    // stone fireplace + seating + reception
    box(g2, 3.6, 3.2, 1.2, 0, 2.05, -6.2, M(0x7a6a8e, { r: 0.85 }));
    const fire = box(g2, 2.2, 1.4, 0.4, 0, 1.35, -5.5, BASIC(0xff8a3d));
    fire.castShadow = false;
    animRefs.ads.push({ mat: fire.material, phase: 2.9, orb: false, hex: 0xff8a3d, fire: true });
    furnCounter(g2, -6, 3.5, 7, 0, lodge);
    cafeTable(g2, 5, 2, lodge);
    cafeTable(g2, -3, -1, lodge);
    makeAd(g2, 11, 2.8, 0, 6.2, -6.85, 0, ['SUMMIT LODGE', 'telescope terrace →'], '#9feaff');
    addInteriorLight(lodge.cx, lodge.floorY + 6, lodge.cz, 0xffc98a, 16, 30);
    // south terrace deck + telescope
    const deckTopY = lodge.floorY;
    box(group, 18, 0.5, 7.5, lodge.cx, deckTopY - 0.25, lodge.cz + 10.6, M(0x8a5a3a, { r: 0.65 }));
    boxSurface(lodge.cx, lodge.cz + 10.6, 18, 7.5, deckTopY, 'mountain');
    box(group, 18, 0.85, 0.16, lodge.cx, deckTopY + 0.85, lodge.cz + 14.2, M(0x8a93b8, { m: 0.6 }));
    addCollider(lodge.cx, lodge.cz + 14.2, 18, 0.3, deckTopY, deckTopY + 1.3);
    for (const px6 of [-7, 7]) cyl(group, 0.35, 0.4, 3.4, lodge.cx + px6, deckTopY - 1.8, lodge.cz + 13.6, M(0x6a4a34, { r: 0.8 }), 8);
    const scope = new THREE.Group();
    scope.position.set(lodge.cx, deckTopY, lodge.cz + 12.6);
    group.add(scope);
    for (let i = 0; i < 3; i++) {
      const leg = cyl(scope, 0.07, 0.07, 1.9, Math.cos(i * 2.1) * 0.55, 0.9, Math.sin(i * 2.1) * 0.55, M(0x8a93b8, { m: 0.7 }), 6);
      leg.rotation.z = Math.cos(i * 2.1) * 0.35;
      leg.rotation.x = -Math.sin(i * 2.1) * 0.35;
    }
    const tube = cyl(scope, 0.34, 0.42, 3.4, 0, 2.1, 0.4, M(0xffd470, { m: 0.8, r: 0.25 }), 14);
    tube.rotation.x = 1.05;
    sph(scope, 0.3, 0, 2.9, 1.6, BASIC(0x9feaff));
    discColliders.push({ x: lodge.cx, z: lodge.cz + 12.6, r: 1.1, minY: deckTopY, maxY: deckTopY + 3 });
    // gondola pads
    const rpY = G(40, -77);
    cyl(group, 3.6, 4, 0.7, 40, rpY + 0.3, -77, M(0x35497a, { m: 0.6 }), 20);
    discSurface(40, -77, 3.6, rpY + 0.68, 'mountain');
    resortPadPos = new THREE.Vector3(40, rpY + 0.7, -77);
    const opY = G(50, -104);
    cyl(group, 3.6, 4.2, 1.4, 50, opY + 0.3, -104, M(0x8a93b8, { m: 0.5 }), 20);
    discSurface(50, -104, 3.6, opY + 1.05, 'mountain');
    obsPadPos = new THREE.Vector3(50, opY + 1.1, -104);
    relicSpots.push({ x: lodge.cx + 4, y: lodge.floorY + 2.5, z: lodge.cz - 2, zone: 'Summit Lodge', color: 0xffc98a });
    jobSpots.push({ name: 'Summit Lodge', pos: new THREE.Vector3(lodge.cx, lodge.floorY + 0.5, lodge.cz + 9) });
  }
  rides.push({ id: 'gondolaUp', pos: resortPadPos, destPos: obsPadPos.clone().add(new THREE.Vector3(3, 0.4, 2)), destName: 'OBSERVATORY PEAK', kind: 'fade' });
  rides.push({ id: 'gondolaDown', pos: obsPadPos, destPos: resortPadPos.clone().add(new THREE.Vector3(3, 0.4, 2)), destName: 'SUMMIT LODGE', kind: 'fade' });
  addNpc({ name: 'Lodge Keeper', profession: 'resident', suit: 0xff8a3d, floorY: lodge.floorY, route: [[lodge.cx - 6, lodge.cz + 3.5], [lodge.cx + 4, lodge.cz - 3]], pauses: [4, 4], speed: 1.5 });
  addNpc({ name: 'Guest Yuki', profession: 'resident', suit: 0x54eaff, floorY: lodge.floorY, route: [[lodge.cx, lodge.cz + 12.6, lodge.floorY], [lodge.cx + 3, lodge.cz + 4, lodge.floorY]], pauses: [7, 3], speed: 1.6 });
  // gondola line cabins
  {
    const A = new THREE.Vector3(40, resortPadPos.y + 7, -77);
    const B = new THREE.Vector3(50, obsPadPos.y + 7, -104);
    for (const f of [0.33, 0.66]) {
      const px7 = A.x + (B.x - A.x) * f, pz7 = A.z + (B.z - A.z) * f, py7 = A.y + (B.y - A.y) * f;
      const gy = G(px7, pz7);
      cyl(group, 0.5, 0.8, py7 - gy, px7, (py7 + gy) / 2, pz7, M(0x8a93b8, { m: 0.7 }), 10);
      const arm = box(group, 5, 0.5, 0.5, px7, py7 - 0.3, pz7, M(0x8a93b8, { m: 0.7 }));
      arm.rotation.y = Math.atan2(B.x - A.x, B.z - A.z) + Math.PI / 2;
    }
    for (let i = 0; i < 2; i++) {
      const cab = new THREE.Group();
      group.add(cab);
      cyl(cab, 0.09, 0.09, 1.8, 0, -0.9, 0, M(0x8a93b8, { m: 0.7 }), 8);
      box(cab, 2.7, 2.3, 2.7, 0, -3, 0, M(0xff5fd2, { m: 0.5, r: 0.35 }));
      box(cab, 2.75, 1, 2.75, 0, -2.7, 0, BASIC(0x9feaff)).castShadow = false;
      box(cab, 3, 0.3, 3, 0, -1.75, 0, M(0x35306e, { m: 0.6 }));
      sph(cab, 0.22, 0, -4.4, 0, BASIC(0x7dff6a)).castShadow = false;
      animRefs.gondolas.push({ mesh: cab, a: A.clone(), b: B.clone(), len: A.distanceTo(B), phase: i * 0.5, speed: 6.5 });
    }
    // support cable (thin long box approximates the line)
    const mid = A.clone().add(B).multiplyScalar(0.5);
    const cableLen = A.distanceTo(B);
    const cable = box(group, 0.12, 0.12, cableLen, mid.x, mid.y, mid.z, M(0x222038, { m: 0.8 }));
    cable.rotation.y = Math.atan2(B.x - A.x, B.z - A.z);
    cable.rotation.x = Math.atan2(B.y - A.y, Math.hypot(B.x - A.x, B.z - A.z));
  }
  // waterfall + pool
  {
    const topP = new THREE.Vector3(28, G(28, -109) + 1, -109);
    const poolP = new THREE.Vector3(37, G(37, -87), -87);
    const fallTex = createWaterfallTexture();
    fallTex.repeat.set(2, 3);
    const fallMat = new THREE.MeshBasicMaterial({ map: fallTex, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false });
    const dir = poolP.clone().sub(topP);
    const len = dir.length();
    const fall = new THREE.Mesh(new THREE.BoxGeometry(7, len, 0.3), fallMat);
    fall.position.copy(topP).add(poolP).multiplyScalar(0.5);
    fall.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize().negate());
    group.add(fall);
    animRefs.falls.push(fallTex);
    cyl(group, 7.5, 8.2, 0.5, poolP.x, poolP.y + 0.2, poolP.z, BASIC(0x35d5ff, { transparent: true, o: 0.85 }), 22).castShadow = false;
    discSurface(poolP.x, poolP.z, 7.5, poolP.y + 0.1, 'mountain');
    const foam = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.5, 8, 24), BASIC(0xffffff, { transparent: true, o: 0.55 }));
    foam.rotation.x = Math.PI / 2; foam.position.set(poolP.x, poolP.y + 0.55, poolP.z); foam.castShadow = false; group.add(foam);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.4;
      const rock = sph(group, 1.4 + hash(i * 3) * 1.2, poolP.x + Math.cos(a) * 8.5, G(poolP.x + Math.cos(a) * 8.5, poolP.z + Math.sin(a) * 8.5) + 0.5, poolP.z + Math.sin(a) * 8.5, M(0x7a6a8e, { r: 0.9 }), 9, 7);
      rock.scale.y = 0.65;
    }
    makeSign(40, -80, 'SUMMIT FALLS', 'gondola to observatory ↑', '#9feaff', 0);
  }
  // twin peaks bridge + abutments
  addBridge(-8, -122, 94, -114, { width: 7, deckY: 40, zone: 'mountain', railColor: 0x9feaff });
  for (const [ax2, az2] of [[-8, -122], [94, -114]]) {
    const gy2 = G(ax2, az2);
    box(group, 9, 40 - gy2 + 3, 11, ax2, gy2 + (40 - gy2) / 2, az2, M(0x6a5f9e, { r: 0.75 }));
  }
  makeSign(2, -118, 'TWIN PEAKS BRIDGE', 'mind the wind', '#9feaff', Math.PI / 2);
  relicSpots.push({ x: 43, y: 42.5, z: -118, zone: 'Twin Peaks Bridge', color: 0x9feaff, scale: 1.3 });
  addNpc({ name: 'Hiker Sol', profession: 'resident', suit: 0xffd470, hat: 0xff5fa0, route: [[-4, -121], [43, -118, 40.2], [90, -115]], pauses: [2, 3, 2], speed: 3.2 });
  // snow pines on the peaks
  for (let i = 0; i < 22; i++) {
    const peak = i % 2 ? [58, -112] : [-68, -128];
    const px8 = peak[0] + (hash(i * 3.7) - 0.5) * 85;
    const pz8 = peak[1] + (hash(i * 9.1) - 0.5) * 85;
    const py8 = G(px8, pz8);
    if (py8 < 12) continue;
    const pg = new THREE.Group();
    pg.position.set(px8, py8, pz8);
    group.add(pg);
    cyl(pg, 0.2, 0.34, 1.8, 0, 0.9, 0, M(0x5a3a26, { r: 0.9 }), 7);
    const c1 = new THREE.Mesh(new THREE.ConeGeometry(2.1, 3.2, 10), M(0x1e6a4a, { r: 0.8 }));
    c1.position.y = 3; c1.castShadow = true; pg.add(c1);
    const c2 = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.6, 10), M(0x2a8a5e, { r: 0.8 }));
    c2.position.y = 4.9; c2.castShadow = true; pg.add(c2);
    const c3 = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.7, 10), M(0xffffff, { r: 0.6 }));
    c3.position.y = 6.6; c3.castShadow = true; pg.add(c3);
    discColliders.push({ x: px8, z: pz8, r: 0.7, minY: py8, maxY: py8 + 3 });
  }
  landmarks.push({ name: 'MOUNTAIN RESORT', pos: new THREE.Vector3(42, lodge.floorY + 8, -96), color: '#9feaff' });
  cinematicShots.push({
    a: new THREE.Vector3(-6, 30, -66), b: new THREE.Vector3(46, 42, -98),
    la: new THREE.Vector3(58, 36, -112), lb: new THREE.Vector3(58, 38, -112), dur: 10,
  });

  // ---------- DISTRICT F: SPACEPORT + SPACE ELEVATOR ----------
  districtCenters.push({ name: 'SPACEPORT', x: 20, z: -28, color: '#ffd470' });
  addRoad([[2, -14], [26, -26], [45, -34]], 7);
  addRoad([[-48, -54], [20, -62], [78, -44], [80, -12], [-48, -10], [-48, -54]], 7);
  // elevator tower (45,-40) on the east plateau (base 5.6)
  {
    const ex = elevatorBase.x, ez = elevatorBase.z, eBaseY = 5.6;
    cyl(group, 11.5, 13, 1.4, ex, eBaseY + 0.3, ez, M(0x8a93b8, { m: 0.6, r: 0.35 }), 28);
    discSurface(ex, ez, 11.5, eBaseY + 1.05, 'spaceport');
    discColliders.push({ x: ex, z: ez, r: 6.4, minY: eBaseY, maxY: eBaseY + 235 });
    const tower = new THREE.Group();
    tower.position.set(ex, eBaseY, ez);
    group.add(tower);
    const frameMat = M(0xb8c4e8, { m: 0.75, r: 0.28 });
    for (const [ox, oz] of [[-4.5, -4.5], [4.5, -4.5], [-4.5, 4.5], [4.5, 4.5]]) {
      box(tower, 1.3, 219, 1.3, ox, 109.5, oz, frameMat);
    }
    const glowCols = [0x54eaff, 0xffd470, 0xff5fd2];
    for (let lvl = 0; lvl < 10; lvl++) {
      const ly = 12 + lvl * 22;
      box(tower, 10.3, 0.8, 0.8, 0, ly, 4.5, frameMat);
      box(tower, 10.3, 0.8, 0.8, 0, ly, -4.5, frameMat);
      box(tower, 0.8, 0.8, 10.3, -4.5, ly, 0, frameMat);
      box(tower, 0.8, 0.8, 10.3, 4.5, ly, 0, frameMat);
      const seg = box(tower, 0.55, 19, 0.2, 0, ly + 11, 5.35, BASIC(glowCols[lvl % 3]));
      seg.castShadow = false;
      const segB = box(tower, 0.55, 19, 0.2, 0, ly + 11, -5.35, BASIC(glowCols[(lvl + 1) % 3]));
      segB.castShadow = false;
    }
    // top station box + beacon
    box(tower, 17, 6, 17, 0, 222, 0, M(0xd9e0ff, { m: 0.6, r: 0.3 }));
    const topRing = new THREE.Mesh(new THREE.TorusGeometry(11, 0.5, 8, 40), BASIC(0xffd470));
    topRing.rotation.x = Math.PI / 2; topRing.position.y = 222; tower.add(topRing);
    const topWin = box(tower, 17.2, 1.6, 17.2, 0, 222.6, 0, BASIC(0x7df9ff));
    topWin.castShadow = false;
    const topBeaconMat = BASIC(0xff5566);
    sph(tower, 0.9, 0, 226.2, 0, topBeaconMat);
    animRefs.blinkMats.push({ mat: topBeaconMat, mode: 'beacon', phase: 1, hex: 0xff5566 });
    discSurface(ex, ez, 9, eBaseY + 225.1, 'spaceport');
    relicSpots.push({ x: ex, y: eBaseY + 228, z: ez, zone: 'Space Elevator Top', color: 0xffd470, scale: 1.4 });
    // climber pod
    elevatorPod = new THREE.Group();
    elevatorPod.position.set(ex, 14, ez);
    group.add(elevatorPod);
    box(elevatorPod, 7, 9, 7, 0, 0, 0, M(0xf2e9ff, { m: 0.55, r: 0.28 }));
    box(elevatorPod, 7.25, 2.1, 7.25, 0, 1.1, 0, BASIC(0x7df9ff)).castShadow = false;
    box(elevatorPod, 7.25, 0.5, 7.25, 0, -2.6, 0, BASIC(0xffd470)).castShadow = false;
    box(elevatorPod, 5, 1.4, 5, 0, 5.2, 0, M(0x35306e, { m: 0.65 }));
    const podBlink = BASIC(0xff5566);
    sph(elevatorPod, 0.4, 0, 6.1, 0, podBlink).castShadow = false;
    animRefs.blinkMats.push({ mat: podBlink, mode: 'beacon', phase: 2.4, hex: 0xff5566 });
    sph(elevatorPod, 0.9, 0, -4.9, 0, BASIC(0x54eaff)).castShadow = false;
  }
  // elevator terminal hall (ride pad inside, at its north end)
  const terminal = buildShell({ cx: 45, cz: -24, w: 14, d: 10, h: 6.5, zone: 'spaceport', mat: M(0xd9e0ff, { m: 0.55, r: 0.3 }), doorGap: 3.6, doorH: 3 });
  {
    makeAd(terminal.group, 10, 2.6, 0, 5, 5.4, 0, ['SPACE ELEVATOR', 'rides to Nova Station ↑'], '#ffd470');
    for (let i = 0; i < 3; i++) {
      box(terminal.group, 4.5, 0.8, 1.1, -3.5, 0.85, -1 + i * 2.2, M(0x2c3a6e, { r: 0.5 }));
      box(terminal.group, 4.5, 0.8, 1.1, 3.5, 0.85, -1 + i * 2.2, M(0x2c3a6e, { r: 0.5 }));
    }
    furnCounter(terminal.group, -4.5, 2.8, 4, 0, terminal);
    cyl(terminal.group, 0.35, 0.45, 1.1, 0, 1, 0.5, M(0x2c3a6e, { m: 0.6 }), 10);
    const earth = sph(terminal.group, 0.95, 0, 2.6, 0.5, M(0x3a7aff, { e: 0x1a3a99, ei: 0.7, r: 0.3 }), 18, 14);
    earth.rotation.z = 0.4;
    const ering = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.09, 8, 28), BASIC(0xffd470));
    ering.position.set(0, 2.6, 0.5); ering.rotation.x = 1.1; terminal.group.add(ering);
    const padD = cyl(terminal.group, 2, 2, 0.14, 0, 0.53, -4, BASIC(0xffd470), 20);
    padD.castShadow = false;
    addInteriorLight(terminal.cx, terminal.floorY + 5, terminal.cz, 0xffe9c4, 16, 26);
    jobSpots.push({ name: 'Space Elevator Terminal', pos: new THREE.Vector3(terminal.cx, terminal.floorY + 0.5, terminal.cz + 6) });
  }
  addNpc({ name: 'Lift Operator', profession: 'technician', tag: 'info', suit: 0xffd470, hat: 0x2c3a6e, floorY: terminal.floorY, route: [[terminal.cx - 3, terminal.cz - 3], [terminal.cx + 3, terminal.cz - 3]], pauses: [5, 5], speed: 1.1, lines: ['Step on the gold pad to ride the elevator to Nova Station!', 'The climber takes about ten seconds. Mind the view!'] });
  // hangars + astronaut dorms + fuel farm
  const hangarA = buildShell({ cx: -32, cz: -34, w: 24, d: 20, h: 10, zone: 'spaceport', mat: M(0x6a7aa8, { m: 0.65, r: 0.4 }), doorGap: 10, doorH: 6 });
  {
    makeAd(hangarA.group, 14, 3, 0, 8.8, 10.4, 0, ['HANGAR 01', 'shuttle maintenance'], '#54eaff');
    const shuttle3 = makeVehicle('cargo', 0xf2e9ff);
    hangarA.group.add(shuttle3);
    shuttle3.position.set(-4, 2.4, -2); shuttle3.rotation.y = 0.2; shuttle3.scale.setScalar(1.7);
    for (const [px9, pz9] of [[8, 4], [9, -3], [-10, 6]]) {
      box(hangarA.group, 2, 1.6, 2, px9, 1.25, pz9, M(0xff8a3d, { r: 0.6 }));
      addCollider(hangarA.cx + px9, hangarA.cz + pz9, 2.3, 2.3, hangarA.floorY, hangarA.floorY + 2.5);
    }
    for (let i = 0; i < 3; i++) cyl(hangarA.group, 0.55, 0.55, 1.5, 6 + i * 1.5, 1.2, 7.5, M(0xffd470, { m: 0.6 }), 10);
    addInteriorLight(hangarA.cx, hangarA.floorY + 8, hangarA.cz, 0xfff2cf, 20, 38);
    relicSpots.push({ x: hangarA.cx + 7, y: hangarA.floorY + 2.6, z: hangarA.cz - 5, zone: 'Hangar 01', color: 0x54eaff });
  }
  addNpc({ name: 'Mech Ola', profession: 'engineer', suit: 0xff8a3d, hat: 0xffffff, floorY: hangarA.floorY, route: [[hangarA.cx - 6, hangarA.cz + 2], [hangarA.cx + 5, hangarA.cz - 4], [hangarA.cx + 8, hangarA.cz + 6]], pauses: [3, 4, 3], speed: 1.9 });
  const hangarB = buildShell({ cx: -32, cz: -13, w: 18, d: 15, h: 8.5, zone: 'spaceport', mat: M(0x7a5a9e, { m: 0.6, r: 0.4 }), doorGap: 8, doorH: 5 });
  {
    makeAd(hangarB.group, 11, 2.6, 0, 7.4, 7.9, 0, ['HANGAR 02', 'personal flyers'], '#ff5fd2');
    for (const [vx9, col9] of [[-4.5, 0xff5fa0], [4.5, 0x2ecbff]]) {
      const veh = makeVehicle('car', col9);
      hangarB.group.add(veh);
      veh.position.set(vx9, 1.4, -2);
      veh.rotation.y = vx9 < 0 ? 0.15 : -0.1;
      cyl(hangarB.group, 2, 2.2, 0.3, vx9, 0.6, -2, M(0x2c3a6e, { m: 0.6 }), 18);
    }
    box(hangarB.group, 5, 2.2, 1.2, 0, 1.55, -6.4, M(0x8a5a3a, { r: 0.6 }));
    addInteriorLight(hangarB.cx, hangarB.floorY + 7, hangarB.cz, 0xffe9c4, 18, 34);
  }
  addNpc({ name: 'Tech Bram', profession: 'technician', suit: 0x5f8eff, floorY: hangarB.floorY, route: [[hangarB.cx - 4, hangarB.cz + 2], [hangarB.cx + 4, hangarB.cz + 2]], pauses: [3, 3], speed: 1.6 });
  const dorms = buildShell({ cx: 64, cz: -60, w: 16, d: 11, h: 7, zone: 'spaceport', mat: M(0xf4f8ff, { r: 0.45 }) });
  {
    makeAd(dorms.group, 10, 2.4, 0, 5.8, 5.9, 0, ['ASTRONAUT DORMS', 'crew quarters'], '#7dff6a');
    for (let i = 0; i < 4; i++) {
      box(dorms.group, 3, 0.7, 1.7, -5.5 + i * 3.6, 0.8, -3, M(0xffffff, { r: 0.6 }));
      box(dorms.group, 2.9, 0.25, 1.6, -5.5 + i * 3.6, 1.28, -3, M(0x2c6ac8, { r: 0.7 }));
      box(dorms.group, 1.1, 2.4, 0.8, -7 + i * 3.6, 1.65, -3, M(0x8a93b8, { m: 0.6 }));
      addCollider(dorms.cx - 5.5 + i * 3.6, dorms.cz - 3, 3.2, 1.9, dorms.floorY, dorms.floorY + 2);
    }
    addInteriorLight(dorms.cx, dorms.floorY + 5.6, dorms.cz, 0xffe9c4, 14, 26);
  }
  addNpc({ name: 'Cmdr. Vega', profession: 'resident', suit: 0xffffff, hat: 0xff3355, floorY: dorms.floorY, route: [[dorms.cx - 4, dorms.cz + 1], [dorms.cx + 4, dorms.cz + 1]], pauses: [4, 4], speed: 1.4 });
  facadeTower(24, -34, 10, 10, 21, 'spaceport');
  {
    // fuel farm
    for (const [fx, fz] of [[14, -56], [21, -59], [27, -53]]) {
      sph(group, 3, fx, G(fx, fz) + 3.6, fz, M(0xffd470, { m: 0.55, r: 0.3 }), 16, 12);
      cyl(group, 0.28, 0.4, 3.6, fx, G(fx, fz) + 1.2, fz, M(0x8a93b8, { m: 0.6 }), 8);
      discColliders.push({ x: fx, z: fz, r: 3.3, minY: G(fx, fz), maxY: G(fx, fz) + 7 });
    }
    makeSign(30, -22, 'ORBITAL SPACEPORT', 'elevator terminal → east', '#ffd470', Math.PI / 2);
    landmarks.push({ name: 'SPACE ELEVATOR', pos: new THREE.Vector3(45, 90, -40), color: '#ffd470' });
    landmarks.push({ name: 'HANGAR 01', pos: new THREE.Vector3(-32, 18, -34), color: '#54eaff' });
  }
  addTrafficAgent('car', 0x54eaff, ovalPts(25, -28, 88, 48, 12), 58, 21, 0.1, 1);
  addTrafficAgent('drone', 0xffd470, ovalPts(25, -28, 70, 38, 10, 0.4), 46, 13, 0.55, -1);
  metroStation(18, -16, 'SPACEPORT STATION', 'spaceport');
  cinematicShots.push({
    a: new THREE.Vector3(-14, 10, 8), b: new THREE.Vector3(34, 96, -14),
    la: new THREE.Vector3(45, 130, -40), lb: new THREE.Vector3(45, 190, -40), dur: 11,
  });

  // ---------- DISTRICT G: UNDERWATER NEPTUNE DOMES ----------
  districtCenters.push({ name: 'NEPTUNE DOMES', x: -285, z: 255, color: '#35d5ff' });
  const dome1 = { x: -285, z: 255, r: 26 };
  const dome2 = { x: -319, z: 221, r: 15 };
  dome1.floorY = Math.max(G(dome1.x, dome1.z) + 0.8, -10);
  dome2.floorY = Math.max(G(dome2.x, dome2.z) + 0.8, -11);
  function buildDomeShell(dc, name) {
    const { x, z, r, floorY } = dc;
    cyl(group, r + 3, r + 5.5, 3.4, x, floorY - 1.7, z, M(0x6a5f8e, { r: 0.85 }), 36);
    cyl(group, r, r, 1.2, x, floorY - 0.6, z, M(0x8aa8c8, { m: 0.4, r: 0.4 }), 36);
    discSurface(x, z, r - 0.5, floorY, 'underwater', true);
    const glass = new THREE.Mesh(
      new THREE.SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshPhysicalMaterial({ color: 0x9feaff, transparent: true, opacity: 0.16, roughness: 0.06, metalness: 0.1, side: THREE.DoubleSide, depthWrite: false })
    );
    glass.position.set(x, floorY, z);
    glass.renderOrder = 4;
    group.add(glass);
    for (const ry2 of [0, Math.PI / 3, (2 * Math.PI) / 3]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.16, 6, 48), BASIC(0x54eaff));
      ring.position.set(x, floorY, z);
      ring.rotation.y = ry2;
      group.add(ring);
    }
    const eq = new THREE.Mesh(new THREE.TorusGeometry(r, 0.3, 8, 48), M(0x8a93b8, { m: 0.7 }));
    eq.rotation.x = Math.PI / 2; eq.position.set(x, floorY + 0.2, z); group.add(eq);
    const beaconMat = BASIC(0x54eaff);
    sph(group, 0.8, x, floorY + r + 0.8, z, beaconMat).castShadow = false;
    animRefs.blinkMats.push({ mat: beaconMat, mode: 'beacon', phase: x, hex: 0x54eaff });
    void name;
    return dc;
  }
  buildDomeShell(dome1, 'Neptune Dome');
  buildDomeShell(dome2, 'Coral Lab Dome');
  // corridor tube between domes (walkable)
  {
    const ax = dome1.x, az = dome1.z, bx = dome2.x, bz = dome2.z;
    const len = Math.hypot(bx - ax, bz - az);
    const midY = (dome1.floorY + dome2.floorY) / 2;
    // tube spans only from dome1 edge to dome2 edge (not through floor centres)
    const ux = (bx - ax) / len, uz = (bz - az) / len;
    const ex1x = ax + ux * (dome1.r - 2), ex1z = az + uz * (dome1.r - 2);
    const ex2x = bx - ux * (dome2.r - 2), ex2z = bz - uz * (dome2.r - 2);
    const segLen = Math.hypot(ex2x - ex1x, ex2z - ex1z);
    const y1 = dome1.floorY + 2.4, y2 = dome2.floorY + 2.4;
    const tubeLen = Math.hypot(segLen, y2 - y1);
    const tube = new THREE.Mesh(
      new THREE.CylinderGeometry(2.7, 2.7, tubeLen, 16, 1, true),
      new THREE.MeshPhysicalMaterial({ color: 0x9feaff, transparent: true, opacity: 0.22, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false })
    );
    tube.position.set((ex1x + ex2x) / 2, (y1 + y2) / 2, (ex1z + ex2z) / 2);
    const dirU = new THREE.Vector3(ux, (y2 - y1) / tubeLen, uz);
    tube.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirU);
    tube.renderOrder = 4;
    group.add(tube);
    addSurface({ kind: 'segment', ax: ex1x, az: ex1z, bx: ex2x, bz: ex2z, width: 4.4, y: dome1.floorY, y2: dome2.floorY, zone: 'underwater' });
    // floor strip inside tube
    box(group, 4.2, 0.3, segLen, (ex1x + ex2x) / 2, midY + 0.1, (ex1z + ex2z) / 2, M(0x8aa8c8, { m: 0.4 }), Math.atan2(ex2x - ex1x, ex2z - ex1z));
  }
  // dome 1 interior: labs, pods, plaza
  const domeLab1 = buildShell({ cx: -297, cz: 246, w: 10, d: 8, h: 6, zone: 'underwater', baseY: dome1.floorY - 0.45, mat: M(0xdff4ff, { r: 0.4 }) });
  buildShell({ cx: -272, cz: 263, w: 10, d: 8, h: 6, zone: 'underwater', baseY: dome1.floorY - 0.45, mat: M(0xffe9f4, { r: 0.4 }) });
  {
    for (let i = 0; i < 3; i++) {
      cyl(domeLab1.group, 0.8, 0.8, 2.4, -2.5 + i * 2.5, 1.65, -2.5, M(0x7dff6a, { e: 0x1a8a3a, ei: 0.9, transparent: true, o: 0.75 }), 12);
    }
    const pods = [[-275, 243], [-292, 267], [-268, 253]];
    for (const [px10, pz10] of pods) {
      cyl(group, 3.1, 3.4, 7, px10, dome1.floorY + 3.5, pz10, facadeMats[1], 16);
      const cap = sph(group, 3.2, px10, dome1.floorY + 7, pz10, M(0x54eaff, { e: 0x1688aa, ei: 0.5, r: 0.3 }), 16, 10);
      cap.scale.y = 0.55;
      discColliders.push({ x: px10, z: pz10, r: 3.6, minY: dome1.floorY, maxY: dome1.floorY + 8 });
    }
    // plaza ring + lamps + planters
    const pring = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.2, 8, 32), BASIC(0xffd470));
    pring.rotation.x = Math.PI / 2; pring.position.set(dome1.x, dome1.floorY + 0.25, dome1.z); group.add(pring);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      cyl(group, 0.08, 0.1, 2.8, dome1.x + Math.cos(a) * 7, dome1.floorY + 1.4, dome1.z + Math.sin(a) * 7, M(0x453b6e, { m: 0.6 }), 8);
      sph(group, 0.34, dome1.x + Math.cos(a) * 7, dome1.floorY + 2.9, dome1.z + Math.sin(a) * 7, BASIC(0x9feaff)).castShadow = false;
    }
    addInteriorLight(dome1.x, dome1.floorY + 14, dome1.z, 0x9feaff, 26, 60);
    makeSign(dome1.x + 8, dome1.z - 7, 'NEPTUNE DOME', 'pop. 212 • mind the glass', '#35d5ff', Math.PI * 0.75, dome1.floorY);
    // airlock / tram pad (ride back to shore)
    cyl(group, 2.2, 2.4, 0.5, dome1.x + 17, dome1.floorY + 0.25, dome1.z + 13, M(0x35497a, { m: 0.6 }), 20);
    relicSpots.push({ x: dome1.x, y: dome1.floorY + 2.6, z: dome1.z, zone: 'Neptune Dome Plaza', color: 0x35d5ff, scale: 1.35 });
    jobSpots.push({ name: 'Neptune Dome', pos: new THREE.Vector3(dome1.x + 6, dome1.floorY + 1, dome1.z + 6) });
  }
  addNpc({ name: 'Dr. Pelagia', profession: 'scientist', suit: 0xffffff, hat: 0x54eaff, route: [[-297, 250, dome1.floorY + 0.45], [-285, 255, dome1.floorY + 0.45], [-272, 262, dome1.floorY + 0.45]], pauses: [4, 2, 4], speed: 2.0 });
  addNpc({ name: 'Marin', profession: 'resident', suit: 0x2ec8b8, route: [[-275, 247, dome1.floorY + 0.45], [-285, 259, dome1.floorY + 0.45], [-292, 263, dome1.floorY + 0.45]], pauses: [3, 3, 3], speed: 2.1 });
  // dome 2 interior + relic
  buildShell({ cx: dome2.x, cz: dome2.z, w: 11, d: 8, h: 5.5, zone: 'underwater', baseY: dome2.floorY - 0.45, mat: M(0xdff4ff, { r: 0.4 }) });
  addNpc({ name: 'Reefkeeper', profession: 'scientist', suit: 0x7dff6a, route: [[dome2.x - 6, dome2.z + 4, dome2.floorY + 0.45], [dome2.x, dome2.z, dome2.floorY + 0.45], [dome2.x + 6, dome2.z - 4, dome2.floorY + 0.45]], pauses: [4, 2, 4], speed: 1.9 });
  relicSpots.push({ x: dome2.x + 3, y: dome2.floorY + 2.5, z: dome2.z - 2, zone: 'Coral Reef Lab', color: 0x7dff6a, scale: 1.2 });
  // corals + fish + seaweed outside the glass
  {
    const coralGeo = new THREE.ConeGeometry(0.55, 2.4, 7);
    const coralMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x662244, emissiveIntensity: 0.35, roughness: 0.5 });
    const corals = new THREE.InstancedMesh(coralGeo, coralMat, 150);
    const dummy2 = new THREE.Object3D();
    const cCols = [0xff5fa0, 0xff9a3d, 0x35d5ff, 0xb86eff, 0xffd470].map((c) => new THREE.Color(c));
    for (let i = 0; i < 150; i++) {
      const dc = i % 3 === 2 ? dome2 : dome1;
      const a = hash(i * 3.9) * Math.PI * 2;
      const rr = dc.r + 2.5 + hash(i * 7.3) * 24;
      const cxp = dc.x + Math.cos(a) * rr, czp = dc.z + Math.sin(a) * rr;
      const onPlinth = rr < dc.r + 4;
      const cy = onPlinth ? dc.floorY : G(cxp, czp);
      const s = 0.6 + hash(i * 11) * 1.7;
      dummy2.position.set(cxp, cy + 1.1 * s, czp);
      dummy2.rotation.set((hash(i) - 0.5) * 0.5, hash(i * 2) * Math.PI, (hash(i * 3) - 0.5) * 0.5);
      dummy2.scale.set(s, s * (0.8 + hash(i * 5) * 0.9), s);
      dummy2.updateMatrix();
      corals.setMatrixAt(i, dummy2.matrix);
      corals.setColorAt(i, cCols[i % cCols.length]);
    }
    if (corals.instanceColor) corals.instanceColor.needsUpdate = true;
    group.add(corals);
    for (let i = 0; i < 12; i++) {
      const fish = new THREE.Group();
      const fcol = [0xff9a3d, 0x35d5ff, 0xff5fa0, 0xffd470][i % 4];
      const fbody = new THREE.Mesh(new THREE.ConeGeometry(0.34, 1.5, 8), M(fcol, { e: fcol, ei: 0.55, r: 0.4 }));
      fbody.rotation.x = Math.PI / 2;
      fish.add(fbody);
      const tail = box(fish, 0.08, 0.75, 0.5, 0, 0, -0.95, M(fcol, { e: fcol, ei: 0.4 }));
      tail.rotation.y = 0.3;
      group.add(fish);
      animRefs.fishes.push({ mesh: fish, cx: dome1.x, cz: dome1.z, r: 30 + hash(i * 7) * 9, speed: 0.14 + hash(i * 3) * 0.12, phase: hash(i * 11) * 6, y: -2 - hash(i * 5) * 9 });
    }
    animRefs.seaweed = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.3;
      const dc = dome1;
      const sx3 = dc.x + Math.cos(a) * (dc.r + 6 + hash(i * 7) * 8);
      const sz3 = dc.z + Math.sin(a) * (dc.r + 6 + hash(i * 7) * 8);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.22, 4.6, 6), M(0x1e9e62, { e: 0x0d5a30, ei: 0.4, r: 0.7 }));
      cone.position.set(sx3, G(sx3, sz3) + 2.2, sz3);
      group.add(cone);
      animRefs.seaweed.push({ mesh: cone, phase: i * 1.3 });
    }
    // rising bubbles inside dome 1
    const bubCount = 70;
    const bubPos = new Float32Array(bubCount * 3);
    for (let i = 0; i < bubCount; i++) {
      const a = hash(i * 3) * Math.PI * 2, rr = hash(i * 7) * 22;
      bubPos[i * 3] = dome1.x + Math.cos(a) * rr;
      bubPos[i * 3 + 1] = dome1.floorY + hash(i * 11) * 18;
      bubPos[i * 3 + 2] = dome1.z + Math.sin(a) * rr;
    }
    const bubGeo = new THREE.BufferGeometry();
    bubGeo.setAttribute('position', new THREE.BufferAttribute(bubPos, 3));
    const bubbles = new THREE.Points(bubGeo, new THREE.PointsMaterial({ size: 0.55, map: createGlowTexture('rgba(200,245,255,0.9)', 'rgba(120,200,255,0.25)'), transparent: true, opacity: 0.55, depthWrite: false }));
    bubbles.frustumCulled = false;
    group.add(bubbles);
    animRefs.bubbles = { points: bubbles, geo: bubGeo, floorY: dome1.floorY, topY: dome1.floorY + 19 };
  }
  // shore tram station + rides
  const shore = buildShell({ cx: -205, cz: 220, w: 12, d: 10, h: 6, zone: 'aurelia', mat: M(0xdff4ff, { r: 0.4 }) });
  {
    makeAd(shore.group, 9, 2.4, 0, 4.8, 5.4, 0, ['NEPTUNE TRAM', 'underwater city ↓'], '#35d5ff');
    cyl(shore.group, 2.1, 2.1, 0.14, 0, 0.53, -1.5, BASIC(0x35d5ff), 20).castShadow = false;
    box(shore.group, 6, 1.4, 2.4, 0, 0.9, -4.2, M(0x35306e, { m: 0.6 }));
    addInteriorLight(shore.cx, shore.floorY + 4.8, shore.cz, 0xbfefff, 14, 24);
  }
  addNpc({ name: 'Tram Officer', profession: 'officer', suit: 0x2c6ac8, hat: 0xffffff, floorY: shore.floorY, route: [[shore.cx - 3, shore.cz + 2], [shore.cx + 3, shore.cz + 2]], pauses: [5, 5], speed: 1.2 });
  rides.push({ id: 'domeIn', pos: new THREE.Vector3(shore.cx, shore.floorY + 0.4, shore.cz - 1.5), destPos: new THREE.Vector3(dome1.x + 12, dome1.floorY + 0.5, dome1.z + 9), destName: 'NEPTUNE DOME CITY', kind: 'fade' });
  rides.push({ id: 'domeOut', pos: new THREE.Vector3(dome1.x + 17, dome1.floorY + 0.5, dome1.z + 13), destPos: new THREE.Vector3(shore.cx, shore.floorY + 0.5, shore.cz + 3), destName: 'SHORE TRAM STATION', kind: 'fade' });
  addRoad([[6, 200], [-90, 212], [-205, 220]], 7);
  makeSign(-198, 214, 'NEPTUNE TRAM', 'underwater domes ↓', '#35d5ff', Math.PI / 3);
  landmarks.push({ name: 'NEPTUNE DOME', pos: new THREE.Vector3(dome1.x, dome1.floorY + 24, dome1.z), color: '#35d5ff' });
  cinematicShots.push({
    a: new THREE.Vector3(-228, 16, 198), b: new THREE.Vector3(-266, 3, 240),
    la: new THREE.Vector3(dome1.x, 2, dome1.z), lb: new THREE.Vector3(dome1.x, -4, dome1.z), dur: 10,
  });

  // metro rides: cycle central -> residential -> spaceport -> central
  for (let i = 0; i < metroPads.length; i++) {
    const cur = metroPads[i];
    const nxt = metroPads[(i + 1) % metroPads.length];
    rides.push({ id: `metro${i}`, pos: cur.pad, destPos: nxt.pad.clone().add(new THREE.Vector3(3, 0.3, 3)), destName: nxt.name, kind: 'metro' });
  }

  // ---------- surface lookup (walking / landing support) ----------
  // Returns the highest support at (x,z) not more than a step above refY:
  // { y, zone, underwater, kind, priority }. Terrain is always a candidate,
  // so the result is never null. Pool-water surfaces (priority >= 3) and
  // underwater dome floors accept a bigger step so the player can wade in
  // from the deck edge / step up the 0.8 dome plinth from the seabed.
  function surfaceAt(x, z, refY) {
    let best = { y: G(x, z), zone: 'aurelia', underwater: false, kind: 'terrain', priority: 0 };
    for (const s of surfaces) {
      let y = -Infinity;
      if (s.kind === 'aabb') {
        if (x < s.minX || x > s.maxX || z < s.minZ || z > s.maxZ) continue;
        y = s.y;
      } else if (s.kind === 'disc') {
        const dx = x - s.x, dz = z - s.z;
        if (dx * dx + dz * dz > s.r * s.r) continue;
        y = s.y;
      } else if (s.kind === 'segment') {
        const abx = s.bx - s.ax, abz = s.bz - s.az;
        const len2 = abx * abx + abz * abz || 1;
        const t = ((x - s.ax) * abx + (z - s.az) * abz) / len2;
        if (t < 0 || t > 1) continue;
        const px2 = s.ax + abx * t, pz2 = s.az + abz * t;
        const dx = x - px2, dz = z - pz2;
        if (dx * dx + dz * dz > (s.width / 2) * (s.width / 2)) continue;
        y = s.y2 !== undefined ? s.y + (s.y2 - s.y) * t : s.y;
      } else if (s.kind === 'stairs') {
        const rx = x - s.x0, rz = z - s.z0;
        const along = rx * s.dirX + rz * s.dirZ;
        if (along < 0 || along > s.len) continue;
        const perp = Math.abs(rz * s.dirX - rx * s.dirZ);
        if (perp > s.width / 2) continue;
        y = s.y0 + (s.y1 - s.y0) * (along / s.len);
      } else {
        continue;
      }
      const tol = ((s.priority ?? 0) >= 3 || s.zone === 'underwater') ? 1.5 : 0.55;
      if (y > refY + tol) continue;
      if (y > best.y || (y === best.y && (s.priority ?? 0) > best.priority)) {
        best = {
          y, zone: s.zone ?? 'aurelia',
          underwater: !!s.underwater || s.zone === 'underwater',
          kind: s.kind, priority: s.priority ?? 0,
        };
      }
    }
    return best;
  }

  // ---------- collision resolution (push the player capsule out) ----------
  // pos is the feet position (Vector3, mutated in place). Only XZ push-out;
  // vertical support is handled via surfaceAt by the caller.
  function pushOutOfBox(pos, radius, b, axisFallback) {
    const nx = Math.max(b.minX, Math.min(pos.x, b.maxX));
    const nz = Math.max(b.minZ, Math.min(pos.z, b.maxZ));
    const dx = pos.x - nx, dz = pos.z - nz;
    const d2 = dx * dx + dz * dz;
    if (d2 >= radius * radius) return;
    if (d2 > 1e-8) {
      const d = Math.sqrt(d2);
      pos.x = nx + (dx / d) * radius;
      pos.z = nz + (dz / d) * radius;
    } else if (axisFallback === 'x') {
      pos.x += (pos.x >= (b.minX + b.maxX) / 2 ? 1 : -1) * (radius + 0.15);
    } else {
      pos.z += (pos.z >= (b.minZ + b.maxZ) / 2 ? 1 : -1) * (radius + 0.15);
    }
  }
  function resolvePosition(pos, radius = 0.45, height = 1.8) {
    const feetY = pos.y;
    for (const c of colliders) {
      if (feetY >= c.maxY || feetY + height <= c.minY) continue;
      pushOutOfBox(pos, radius, c, null);
    }
    for (const c of discColliders) {
      if (feetY >= c.maxY || feetY + height <= c.minY) continue;
      const dx = pos.x - c.x, dz = pos.z - c.z;
      const rr = c.r + radius;
      const d2 = dx * dx + dz * dz;
      if (d2 >= rr * rr) continue;
      const d = Math.sqrt(d2) || 1e-4;
      pos.x = c.x + (dx / d) * rr;
      pos.z = c.z + (dz / d) * rr;
    }
    for (const d of doors) {
      if (!d.gapBox || d.open01 > 0.65) continue;
      const gb = d.gapBox;
      if (feetY >= gb.maxY || feetY + height <= gb.minY) continue;
      pushOutOfBox(pos, radius, gb, d.axis === 'z' ? 'x' : 'z');
    }
    return pos;
  }

  // ---------- space elevator pod ----------
  // The player rides standing on the pod roof (deck = pod.y + 5.9). While a
  // ride is active main.js pins the player to the deck and should skip
  // resolvePosition (the tower's disc collider would shove them off).
  const POD_MIN_Y = 11.2;
  const POD_MAX_Y = 224.8;
  let podT = 0;
  let podResume = null;
  let lastElapsed = 0;
  function positionPod(t) {
    podT = t;
    if (!elevatorPod) return;
    elevatorPod.position.set(elevatorBase.x, POD_MIN_Y + (POD_MAX_Y - POD_MIN_Y) * t, elevatorBase.z);
  }
  function setElevatorProgress(t) {
    if (t === null || t === undefined) {
      elevatorOverride = null;
      podResume = { t: podT, at: lastElapsed };
      return;
    }
    elevatorOverride = Math.max(0, Math.min(1, t));
    positionPod(elevatorOverride);
  }
  function getElevatorPodPos() {
    return elevatorPod ? elevatorPod.position.clone() : new THREE.Vector3(elevatorBase.x, POD_MIN_Y, elevatorBase.z);
  }

  // ---------- mansion ownership + smart home ----------
  function mansionById(id) {
    return mansions.find((m) => m.id === id) || null;
  }
  function applySmartHome(m) {
    if (!m) return;
    const s = m.smart;
    if (m.interiorLight) {
      if (m.interiorLight.userData.baseI === undefined) m.interiorLight.userData.baseI = m.interiorLight.intensity;
      m.interiorLight.intensity = s.lights ? m.interiorLight.userData.baseI : 0;
    }
    if (m.tvMat) m.tvMat.color.setHex(s.tv ? 0x35c8ff : 0x10101e);
    if (m.poolMat) {
      m.poolMat.opacity = s.pool ? 0.78 : 0.32;
      m.poolMat.color.setHex(s.pool ? 0x35d5ff : 0x2a7a9e);
    }
    for (const lm of m.poolLightMats) lm.color.setHex(s.pool ? 0xffd470 : 0x554433);
    for (const cm of m.curtainMats) cm.opacity = s.curtains ? 0.15 : 0.9;
    if (m.doors.garage) m.doors.garage.locked = !(m.owned && s.garageAuto);
    for (const sm of m.securityMats) sm.color.setHex(0xff3344);
  }
  function setMansionOwned(id, owned) {
    const m = mansionById(id);
    if (!m) return null;
    m.owned = !!owned;
    m.doors.front.locked = !m.owned;
    m.doors.balcony.locked = !m.owned;
    m.doors.gate.locked = !m.owned;
    applySmartHome(m);
    return m;
  }
  function setMansionWall(id, hex) {
    const m = mansionById(id);
    if (m && m.wallMat) m.wallMat.color.setHex(hex);
  }

  // ---------- per-frame animation ----------
  let poolMansionMats = null;
  function easeOut(t) { return 1 - (1 - t) * (1 - t); }
  function turnToward(cur, target, dt, rate = 6) {
    let d = target - cur;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return cur + d * Math.min(1, dt * rate);
  }

  function update(dt, elapsed, playerPos) {
    lastElapsed = elapsed;
    const px = playerPos ? playerPos.x : 0;
    const pz = playerPos ? playerPos.z : 0;
    const py = playerPos ? playerPos.y : 0;

    // space elevator ambient cycle (suspended while the player rides)
    if (elevatorOverride === null && elevatorPod) {
      if (podResume) {
        const ph = Math.acos(Math.max(-1, Math.min(1, 1 - 2 * podResume.t)));
        positionPod(0.5 - 0.5 * Math.cos(ph + (elapsed - podResume.at) * ((Math.PI * 2) / 55)));
      } else {
        positionPod(0.5 - 0.5 * Math.cos(elapsed * ((Math.PI * 2) / 55)));
      }
    }

    // mansion garage doors forced open by the smart-home app
    const forcedOpen = new Set();
    for (const m of mansions) {
      if (m.owned && m.smart.garageOpen && m.doors.garage) forcedOpen.add(m.doors.garage);
    }

    // automatic doors
    for (const d of doors) {
      let target = 0;
      if (forcedOpen.has(d)) {
        target = 1;
      } else if (!d.locked && d.center) {
        const dx = px - d.center.x, dz = pz - d.center.z, dy2 = py - d.center.y;
        if (dx * dx + dz * dz < 12 && dy2 > -2.5 && dy2 < 3.5) target = 1;
      }
      d.open01 += (target - d.open01) * Math.min(1, dt * 4.5);
      if (Math.abs(target - d.open01) < 0.002) d.open01 = target;
      const o = easeOut(d.open01);
      for (const p of d.panels) p.mesh.position.copy(p.base).addScaledVector(p.dir, p.amount * o);
    }

    // NPC routines
    for (const n of npcs) {
      const pos = n.mesh.position;
      if (n.pauseT > 0) {
        n.pauseT -= dt;
        if (n.legs[0]) {
          n.legs[0].rotation.x *= 0.8; n.legs[1].rotation.x *= 0.8;
          n.arms[0].rotation.x *= 0.85; n.arms[1].rotation.x *= 0.85;
        }
        continue;
      }
      const tgt = n.route[n.seg];
      const dx = tgt.x - pos.x, dz = tgt.z - pos.z, dy = tgt.y - pos.y;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.3) {
        n.pauseT = n.pauses[n.seg] || 0;
        n.seg = (n.seg + 1) % n.route.length;
        continue;
      }
      const step = Math.min(dist, n.speed * dt);
      pos.x += (dx / dist) * step;
      pos.z += (dz / dist) * step;
      pos.y += dy * (step / dist);
      n.yaw = turnToward(n.yaw, Math.atan2(dx, dz), dt);
      n.mesh.rotation.y = n.yaw;
      n.phase += dt * n.speed * 2.7;
      const sw = Math.sin(n.phase) * 0.55;
      if (n.legs[0]) {
        n.legs[0].rotation.x = sw; n.legs[1].rotation.x = -sw;
        n.arms[0].rotation.x = -sw * 0.7; n.arms[1].rotation.x = sw * 0.7;
      }
    }

    // aerial traffic on closed Catmull-Rom loops
    for (const t of traffic) {
      t.u = (((t.u + (t.speed * dt) / t.len) % 1) + 1) % 1;
      t.mesh.position.copy(t.curve.getPointAt(t.u));
      const tan = t.curve.getTangentAt(t.u);
      const dirS = t.speed < 0 ? -1 : 1;
      const yaw = Math.atan2(tan.x * dirS, tan.z * dirS);
      let dyaw = yaw - t.yaw;
      while (dyaw > Math.PI) dyaw -= Math.PI * 2;
      while (dyaw < -Math.PI) dyaw += Math.PI * 2;
      const bankTarget = Math.max(-0.45, Math.min(0.45, dyaw * 1.6));
      t.roll += (bankTarget - t.roll) * Math.min(1, dt * 2.5);
      t.yaw = yaw;
      t.mesh.rotation.order = 'YXZ';
      t.mesh.rotation.y = yaw;
      t.mesh.rotation.z = -t.roll;
    }
    for (const r of animRefs.rotors) r.rotation.y += dt * 28;

    updateShuttle(dt, elapsed);

    // gondola cabins ping-ponging along the cable
    for (const g of animRefs.gondolas) {
      const u = ((elapsed * g.speed) / g.len + g.phase) % 1;
      const tri = u < 0.5 ? u * 2 : 2 - u * 2;
      const dirSign = u < 0.5 ? 1 : -1;
      g.mesh.position.lerpVectors(g.a, g.b, tri);
      g.mesh.rotation.y = Math.atan2((g.b.x - g.a.x) * dirSign, (g.b.z - g.a.z) * dirSign);
    }

    // factory conveyor + robot arms + chimney smoke
    if (animRefs.conveyorItems) {
      for (const ci of animRefs.conveyorItems) {
        ci.mesh.position.x += ci.speed * dt;
        if (ci.mesh.position.x > ci.maxX) ci.mesh.position.x -= (ci.maxX - ci.minX);
      }
    }
    for (const ra of animRefs.robotArms) {
      ra.shoulder.rotation.y = Math.sin(elapsed * 0.7 + ra.phase) * 0.7;
      ra.shoulder.rotation.z = Math.sin(elapsed * 0.5 + ra.phase * 1.3) * 0.15;
      ra.elbow.rotation.z = 0.6 + Math.sin(elapsed * 0.9 + ra.phase * 2) * 0.5;
      ra.elbow.rotation.x = Math.cos(elapsed * 0.6 + ra.phase) * 0.3;
    }
    for (const s of animRefs.smoke) {
      const t = (elapsed * 0.09 + s.phase) % 1;
      s.sprite.position.set(s.x + t * 3.5, s.y + t * 9, s.z + t * 1.6);
      const sc = 2.2 + t * 6.5;
      s.sprite.scale.set(sc, sc, 1);
      s.mat.opacity = (1 - t) * 0.42;
    }

    // marina yachts + lighthouse beam
    for (const y of animRefs.yachts) {
      y.mesh.position.y = y.baseY + Math.sin(elapsed * 0.9 + y.phase) * 0.22;
      y.mesh.rotation.z = Math.sin(elapsed * 0.7 + y.phase) * 0.03;
      y.mesh.rotation.x = Math.cos(elapsed * 0.55 + y.phase * 1.4) * 0.02;
    }
    if (animRefs.lighthouseBeam) animRefs.lighthouseBeam.rotation.y = elapsed * 0.45;

    // underwater life
    for (const f of animRefs.fishes) {
      const a = f.phase + elapsed * f.speed;
      f.mesh.position.set(f.cx + Math.cos(a) * f.r, f.y + Math.sin(elapsed * 0.8 + f.phase) * 0.8, f.cz + Math.sin(a) * f.r);
      f.mesh.rotation.y = Math.atan2(-Math.sin(a), Math.cos(a));
    }
    if (animRefs.seaweed) {
      for (const sw2 of animRefs.seaweed) {
        sw2.mesh.rotation.z = Math.sin(elapsed * 0.9 + sw2.phase) * 0.16;
        sw2.mesh.rotation.x = Math.cos(elapsed * 0.7 + sw2.phase) * 0.1;
      }
    }
    if (animRefs.bubbles) {
      const bb = animRefs.bubbles;
      const arr = bb.geo.attributes.position.array;
      for (let i = 1; i < arr.length; i += 3) {
        arr[i] += dt * (1.1 + (i % 5) * 0.3);
        if (arr[i] > bb.topY) arr[i] = bb.floorY + 0.5;
      }
      bb.geo.attributes.position.needsUpdate = true;
    }

    // waterfall scroll
    for (const tex of animRefs.falls) {
      if (tex.wrapT !== THREE.RepeatWrapping) tex.wrapT = THREE.RepeatWrapping;
      tex.offset.y = -((elapsed * 0.75) % 1);
    }

    // blinking lights (nav lights, beacons, emergency strobes)
    for (const b of animRefs.blinkMats) {
      let on = 1;
      const s2 = Math.sin(elapsed * 2.6 + b.phase * 1.7);
      if (b.mode === 'beacon') on = s2 > 0.25 ? 1 : 0.12;
      else if (b.mode === 'lighthouse') on = 0.85 + 0.15 * Math.sin(elapsed * 1.3 + b.phase);
      else if (b.mode === 'emergR') on = Math.sin(elapsed * 9) > 0 ? 1 : 0.15;
      else if (b.mode === 'emergB') on = Math.sin(elapsed * 9) > 0 ? 0.15 : 1;
      else if (b.mode === 'steady') on = 1;
      else on = 0.72 + 0.28 * s2;
      if (b.hex !== undefined) b.mat.color.setHex(b.hex).multiplyScalar(on);
    }

    // ad panels, holo orbs, fireplace flicker
    for (const a of animRefs.ads) {
      let k;
      if (a.fire) k = 0.85 + 0.15 * Math.sin(elapsed * 11 + a.phase * 7) * Math.sin(elapsed * 5.3 + a.phase);
      else k = 0.82 + 0.18 * Math.sin(elapsed * 2.2 + a.phase * 3);
      if (a.hex !== undefined) a.mat.color.setHex(a.hex).multiplyScalar(k);
      else {
        if (!a.mat.userData._base) a.mat.userData._base = a.mat.color.clone();
        a.mat.color.copy(a.mat.userData._base).multiplyScalar(k);
      }
      if (a.orb && a.mesh) {
        const sc = 1 + 0.1 * Math.sin(elapsed * 2 + a.phase * 2);
        a.mesh.scale.setScalar(sc);
      }
    }

    // pool water shimmer (mansion pools respect the smart-home toggle)
    if (!poolMansionMats) {
      poolMansionMats = new Map();
      for (const m of mansions) if (m.poolMat) poolMansionMats.set(m.poolMat, m);
    }
    animRefs.poolMats.forEach((pm, i) => {
      const m = poolMansionMats.get(pm);
      if (m && !m.smart.pool) return;
      pm.opacity = 0.72 + 0.1 * Math.sin(elapsed * 1.4 + i * 1.7);
    });

    // mansion dynamic props: ceiling fans, TV shimmer, security strobes
    for (const m of mansions) {
      if (m.smart.ac && m.fanBlades) m.fanBlades.rotation.z += dt * 9;
      if (m.smart.tv && m.tvMat) {
        const k = 0.85 + 0.15 * Math.sin(elapsed * 3.1 + m.x);
        m.tvMat.color.setHex(0x35c8ff).multiplyScalar(k);
      }
      if (m.smart.security) {
        const on = Math.sin(elapsed * 3.4 + m.x) > 0;
        for (const sm of m.securityMats) sm.color.setHex(on ? 0xff3344 : 0x550011);
      }
    }

    // interior point lights: only the ones near the player (perf)
    for (const e of interiorLights) {
      const dx = px - e.x, dz = pz - e.z;
      const range = (e.light.distance || 26) + 12;
      e.light.visible = dx * dx + dz * dz < range * range;
    }
  }

  return {
    group, colliders, surfaces, doors, npcs, mansions,
    surfaceAt, resolvePosition, update,
    landmarks, districtCenters, relicSpots, jobSpots, rides, infoBoards,
    elevatorBasePad: new THREE.Vector3(elevatorBase.x, 6.7, elevatorBase.z + 12),
    elevatorDeckOffset: 5.9, // player stands on the pod roof: deckY = podPos.y + this
    setElevatorProgress, getElevatorPodPos,
    applySmartHome, setMansionOwned, setMansionWall, mansionById,
    cinematicShots,
  };
}
