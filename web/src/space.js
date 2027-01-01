import * as THREE from 'three';
import {
  createAureliaGlobeTexture,
  createEmberTexture,
  createGasGiantTexture,
  createGlowTexture,
  createMoonTexture,
  createNebulaTexture,
  createPlanetRingTexture,
  createPrismTexture,
} from './textures.js';

function createFresnelHalo(radius, colorHex, power = 3.2, intensity = 0.95) {
  const geo = new THREE.SphereGeometry(radius, 36, 28);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uPower: { value: power },
      uIntensity: { value: intensity },
      uOpacity: { value: 1.0 },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uPower;
      uniform float uIntensity;
      uniform float uOpacity;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        float rim = pow(clamp(1.0 + dot(normalize(vNormal), normalize(vViewPos)), 0.0, 1.0), uPower);
        gl_FragColor = vec4(uColor, rim * uIntensity * uOpacity);
      }
    `,
  });
  return { mesh: new THREE.Mesh(geo, mat), mat };
}

export function buildSpace(scene) {
  const spaceGroup = new THREE.Group();
  scene.add(spaceGroup);

  // === PURPLE GALAXY NEBULA SKYBOX (surrounds everything; revealed above clouds!) ===
  const nebulaGeo = new THREE.SphereGeometry(2600, 32, 20);
  const nebulaMat = new THREE.MeshBasicMaterial({
    map: createNebulaTexture(),
    side: THREE.BackSide,
    depthWrite: false,
  });
  const nebula = new THREE.Mesh(nebulaGeo, nebulaMat);
  nebula.renderOrder = -20;
  spaceGroup.add(nebula);

  // === 6,500 MULTI-COLOR TWINKLING STARS ===
  const starCount = 6500;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const cList = [
    new THREE.Color(0xffffff),
    new THREE.Color(0xdcb8ff),
    new THREE.Color(0x9ceeff),
    new THREE.Color(0xffe1a8),
    new THREE.Color(0xffb5ee),
  ];
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 900 + Math.random() * 1450;
    starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPositions[i * 3 + 1] = r * Math.cos(phi);
    starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const col = cList[i % cList.length];
    starColors[i * 3] = col.r;
    starColors[i * 3 + 1] = col.g;
    starColors[i * 3 + 2] = col.b;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
  const starMat = new THREE.PointsMaterial({
    size: 6.4,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    map: createGlowTexture('rgba(255,255,255,1)', 'rgba(200,170,255,0.4)'),
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });
  const stars = new THREE.Points(starGeo, starMat);
  spaceGroup.add(stars);

  // === AURELIA (Home Planet Sphere seen from high altitude & outer space!) ===
  const aureliaCenter = new THREE.Vector3(0, -235, 0);
  const aureliaRadius = 215;
  const aureliaGroup = new THREE.Group();
  aureliaGroup.position.copy(aureliaCenter);
  const aureliaMat = new THREE.MeshStandardMaterial({
    map: createAureliaGlobeTexture(),
    roughness: 0.72,
    metalness: 0.08,
    emissive: 0x261254,
    emissiveIntensity: 0.35,
    transparent: true,
    opacity: 0,
  });
  const aureliaMesh = new THREE.Mesh(new THREE.SphereGeometry(aureliaRadius, 48, 36), aureliaMat);
  aureliaGroup.add(aureliaMesh);
  const aureliaHalo = createFresnelHalo(aureliaRadius * 1.13, 0xa87aff, 3.0, 1.0);
  aureliaGroup.add(aureliaHalo.mesh);
  spaceGroup.add(aureliaGroup);

  // === LUNA-V (Landable Cratered Moon with Low-Gravity Surface!) ===
  const moonPos = new THREE.Vector3(-290, 410, -260);
  const moonRadius = 64;
  const moonGroup = new THREE.Group();
  moonGroup.position.copy(moonPos);
  const moonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(moonRadius, 42, 32),
    new THREE.MeshStandardMaterial({
      map: createMoonTexture(),
      roughness: 0.92,
      metalness: 0.05,
    })
  );
  moonGroup.add(moonMesh);
  const moonHalo = createFresnelHalo(moonRadius * 1.12, 0x99ccff, 3.6, 0.55);
  moonGroup.add(moonHalo.mesh);

  // Flat illuminated landing pad on top of Luna-V so player can land & walk around!
  const moonPad = new THREE.Mesh(
    new THREE.CylinderGeometry(13, 14.5, 2.2, 32),
    new THREE.MeshStandardMaterial({ color: 0x454a75, roughness: 0.5, metalness: 0.35 })
  );
  moonPad.position.set(0, moonRadius - 0.6, 0);
  moonGroup.add(moonPad);
  const moonRing = new THREE.Mesh(
    new THREE.TorusGeometry(11.5, 0.25, 8, 36),
    new THREE.MeshBasicMaterial({ color: 0x62fff5 })
  );
  moonRing.rotation.x = Math.PI / 2;
  moonRing.position.set(0, moonRadius + 0.6, 0);
  moonGroup.add(moonRing);
  // Lunar flag beacon
  const flagPole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 6, 8),
    new THREE.MeshBasicMaterial({ color: 0xe6e8ff })
  );
  flagPole.position.set(8.5, moonRadius + 3.2, 0);
  moonGroup.add(flagPole);
  const flagCloth = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 1.5, 0.12),
    new THREE.MeshBasicMaterial({ color: 0xc068ff })
  );
  flagCloth.position.set(9.9, moonRadius + 5.2, 0);
  moonGroup.add(flagCloth);
  spaceGroup.add(moonGroup);

  // === AMETHYST GAS GIANT (Massive Ringed Purple Planet!) ===
  const giantPos = new THREE.Vector3(560, 520, -760);
  const giantRadius = 148;
  const giantGroup = new THREE.Group();
  giantGroup.position.copy(giantPos);
  const giantMesh = new THREE.Mesh(
    new THREE.SphereGeometry(giantRadius, 48, 36),
    new THREE.MeshStandardMaterial({
      map: createGasGiantTexture(),
      roughness: 0.65,
      emissive: 0x381366,
      emissiveIntensity: 0.4,
    })
  );
  giantGroup.add(giantMesh);
  const giantHalo = createFresnelHalo(giantRadius * 1.12, 0xd980ff, 2.8, 0.95);
  giantGroup.add(giantHalo.mesh);

  const ringGeo = new THREE.RingGeometry(giantRadius * 1.32, giantRadius * 2.28, 96);
  // Fix ring UVs radially for concentric stripes
  const rPos = ringGeo.attributes.position;
  const rUv = ringGeo.attributes.uv;
  for (let i = 0; i < rPos.count; i++) {
    const x = rPos.getX(i);
    const y = rPos.getY(i);
    const d = Math.hypot(x, y);
    const u = (d - giantRadius * 1.32) / (giantRadius * (2.28 - 1.32));
    rUv.setXY(i, u, 0.5);
  }
  const giantRing = new THREE.Mesh(
    ringGeo,
    new THREE.MeshBasicMaterial({
      map: createPlanetRingTexture(),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
    })
  );
  giantRing.rotation.x = Math.PI * 0.42;
  giantRing.rotation.y = 0.25;
  giantGroup.add(giantRing);
  spaceGroup.add(giantGroup);

  // === EMBER WORLD (Landable Volcanic Planet!) ===
  const emberPos = new THREE.Vector3(-620, 480, -780);
  const emberRadius = 86;
  const emberGroup = new THREE.Group();
  emberGroup.position.copy(emberPos);
  const emberMesh = new THREE.Mesh(
    new THREE.SphereGeometry(emberRadius, 42, 32),
    new THREE.MeshStandardMaterial({
      map: createEmberTexture(),
      emissive: 0xff5a1a,
      emissiveIntensity: 0.35,
      roughness: 0.78,
    })
  );
  emberGroup.add(emberMesh);
  const emberHalo = createFresnelHalo(emberRadius * 1.14, 0xff7a3b, 3.0, 0.85);
  emberGroup.add(emberHalo.mesh);
  // Cooled basalt landing plateau at north pole
  const emberPad = new THREE.Mesh(
    new THREE.CylinderGeometry(14, 16, 2.2, 24),
    new THREE.MeshStandardMaterial({ color: 0x3b232e, roughness: 0.55, metalness: 0.3 })
  );
  emberPad.position.set(0, emberRadius - 0.6, 0);
  emberGroup.add(emberPad);
  const emberRing = new THREE.Mesh(
    new THREE.TorusGeometry(12.2, 0.25, 8, 36),
    new THREE.MeshBasicMaterial({ color: 0xffb347 })
  );
  emberRing.rotation.x = Math.PI / 2;
  emberRing.position.set(0, emberRadius + 0.6, 0);
  emberGroup.add(emberRing);
  spaceGroup.add(emberGroup);

  // === PRISM-9 (Landable Rainbow Crystal Planetoid!) ===
  const prismPos = new THREE.Vector3(430, 470, 300);
  const prismRadius = 66;
  const prismGroup = new THREE.Group();
  prismGroup.position.copy(prismPos);
  const prismMesh = new THREE.Mesh(
    new THREE.SphereGeometry(prismRadius, 42, 32),
    new THREE.MeshStandardMaterial({
      map: createPrismTexture(),
      emissive: 0x7722cc,
      emissiveIntensity: 0.5,
      roughness: 0.35,
      metalness: 0.3,
    })
  );
  prismGroup.add(prismMesh);
  const prismHalo = createFresnelHalo(prismRadius * 1.14, 0xffc95e, 2.9, 1.05);
  prismGroup.add(prismHalo.mesh);
  const prismPad = new THREE.Mesh(
    new THREE.CylinderGeometry(13.5, 15.5, 2.2, 28),
    new THREE.MeshStandardMaterial({ color: 0x3b2a6e, roughness: 0.4, metalness: 0.4 })
  );
  prismPad.position.set(0, prismRadius - 0.6, 0);
  prismGroup.add(prismPad);
  const prismRing = new THREE.Mesh(
    new THREE.TorusGeometry(11.8, 0.28, 8, 36),
    new THREE.MeshBasicMaterial({ color: 0x54f0ff })
  );
  prismRing.rotation.x = Math.PI / 2;
  prismRing.position.set(0, prismRadius + 0.6, 0);
  prismGroup.add(prismRing);
  // Crystal spires sprouting around the landing pad
  const prismSpireCols = [0xff5fd2, 0x54f0ff, 0xffd470, 0x7dff6a, 0xff8a5c, 0xb86eff];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const col = prismSpireCols[i % prismSpireCols.length];
    const spire = new THREE.Mesh(
      new THREE.ConeGeometry(1.2 + (i % 3) * 0.5, 6 + (i % 4) * 2.2, 6),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.9, roughness: 0.2 })
    );
    const rr = 16 + (i % 3) * 7;
    spire.position.set(Math.cos(a) * rr, prismRadius - 4 + (i % 4), Math.sin(a) * rr);
    spire.rotation.set(Math.sin(a) * 0.25, 0, Math.cos(a) * 0.25);
    prismGroup.add(spire);
  }
  spaceGroup.add(prismGroup);

  // === GUIDE RINGS tracing the flight lanes to stations & moons ===
  const routeRings = [];
  {
    const lanes = [
      { from: new THREE.Vector3(0, 235, 0), to: new THREE.Vector3(195, 365, -170), col: 0x54f0ff },
      { from: new THREE.Vector3(0, 235, 0), to: new THREE.Vector3(-290, 410, -260), col: 0xff5fd2 },
      { from: new THREE.Vector3(195, 365, -170), to: new THREE.Vector3(430, 470, 300), col: 0xffd470 },
    ];
    for (const lane of lanes) {
      for (const f of [0.28, 0.52, 0.76]) {
        const p = lane.from.clone().lerp(lane.to, f);
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(11, 0.5, 8, 36),
          new THREE.MeshBasicMaterial({ color: lane.col, transparent: true, opacity: 0.75 })
        );
        ring.position.copy(p);
        ring.lookAt(lane.to);
        spaceGroup.add(ring);
        routeRings.push(ring);
      }
    }
  }

  // === DISTANT DECORATIVE PLANETOIDS (colourful landmarks on the horizon) ===
  {
    const specs = [
      { p: [720, 620, 420], r: 20, c: 0x2ec8b8 },
      { p: [-760, 560, 380], r: 26, c: 0xff8a5c },
      { p: [300, 700, -900], r: 17, c: 0xff5fd2 },
      { p: [-480, 740, -520], r: 22, c: 0x7dff6a },
      { p: [820, 420, -380], r: 14, c: 0xffd470 },
      { p: [-180, 620, 860], r: 24, c: 0x4e9bff },
    ];
    for (const s of specs) {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(s.r, 24, 18),
        new THREE.MeshStandardMaterial({ color: s.c, emissive: s.c, emissiveIntensity: 0.35, roughness: 0.6 })
      );
      m.position.set(...s.p);
      spaceGroup.add(m);
      const halo = createFresnelHalo(s.r * 1.18, s.c, 3.2, 0.7);
      halo.mesh.position.set(...s.p);
      spaceGroup.add(halo.mesh);
    }
  }

  // === NOVA ORBITAL STATION (Rotating Sci-Fi Ring + Boost Gate!) ===
  const stationPos = new THREE.Vector3(195, 365, -170);
  const stationGroup = new THREE.Group();
  stationGroup.position.copy(stationPos);
  const stHullMat = new THREE.MeshStandardMaterial({ color: 0xd9e0ff, metalness: 0.65, roughness: 0.28 });
  const stRing = new THREE.Mesh(new THREE.TorusGeometry(30, 3.2, 12, 48), stHullMat);
  stRing.rotation.x = Math.PI * 0.12;
  stationGroup.add(stRing);
  const stInnerGlow = new THREE.Mesh(
    new THREE.TorusGeometry(26.5, 0.55, 8, 48),
    new THREE.MeshBasicMaterial({ color: 0x5ef6ff })
  );
  stInnerGlow.rotation.copy(stRing.rotation);
  stationGroup.add(stInnerGlow);

  // Solar panel wings
  const solarMat = new THREE.MeshStandardMaterial({
    color: 0x2a66ff,
    emissive: 0x2244cc,
    emissiveIntensity: 0.75,
    metalness: 0.8,
    roughness: 0.2,
  });
  for (const dir of [-1, 1]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(26, 1.4, 1.4), stHullMat);
    strut.position.x = dir * 43;
    stationGroup.add(strut);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(22, 12, 0.5), solarMat);
    panel.position.x = dir * 46;
    stationGroup.add(panel);
  }
  spaceGroup.add(stationGroup);

  // Static landing deck at the station hub (the ring keeps spinning around it).
  // Landable on foot/rocket once you arrive via the space elevator or by ship!
  const stationDeck = new THREE.Group();
  stationDeck.position.copy(stationPos);
  const deckSlab = new THREE.Mesh(
    new THREE.CylinderGeometry(20, 21.5, 2, 36),
    new THREE.MeshStandardMaterial({ color: 0x8f9fd8, metalness: 0.6, roughness: 0.35 })
  );
  deckSlab.position.y = -0.5;
  stationDeck.add(deckSlab);
  const deckRingGlow = new THREE.Mesh(new THREE.TorusGeometry(18.2, 0.28, 8, 48), new THREE.MeshBasicMaterial({ color: 0xffd470 }));
  deckRingGlow.rotation.x = Math.PI / 2;
  deckRingGlow.position.y = 0.55;
  stationDeck.add(deckRingGlow);
  const termMat = new THREE.MeshStandardMaterial({ color: 0xd9e0ff, metalness: 0.55, roughness: 0.3 });
  const term1 = new THREE.Mesh(new THREE.BoxGeometry(9, 4.5, 6), termMat);
  term1.position.set(-10, 2.7, -7); stationDeck.add(term1);
  const term2 = new THREE.Mesh(new THREE.BoxGeometry(6, 3, 5), new THREE.MeshStandardMaterial({ color: 0xb86eff, emissive: 0x5a16b8, emissiveIntensity: 0.4, roughness: 0.4 }));
  term2.position.set(11, 2, 6); stationDeck.add(term2);
  const termWin = new THREE.Mesh(new THREE.BoxGeometry(9.2, 1.2, 6.2), new THREE.MeshBasicMaterial({ color: 0x7df9ff }));
  termWin.position.set(-10, 3.4, -7); stationDeck.add(termWin);
  const stationBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.7, 12, 10), new THREE.MeshBasicMaterial({ color: 0xff5566 }));
  stationBeacon.position.set(-10, 5.8, -7);
  stationDeck.add(stationBeacon);
  const antPole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 9, 6), termMat);
  antPole.position.set(13, 5, -10);
  stationDeck.add(antPole);
  const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd470 }));
  antTip.position.set(13, 9.6, -10);
  stationDeck.add(antTip);
  spaceGroup.add(stationDeck);

  // === STARLIGHT WARP GATE (Deep Space Mega-Ring!) ===
  const gatePos = new THREE.Vector3(0, 620, -1020);
  const gateGroup = new THREE.Group();
  gateGroup.position.copy(gatePos);
  const gateRing = new THREE.Mesh(
    new THREE.TorusGeometry(54, 4.2, 14, 64),
    new THREE.MeshStandardMaterial({ color: 0x7a4cff, emissive: 0x3b1299, emissiveIntensity: 0.7, metalness: 0.6, roughness: 0.25 })
  );
  gateGroup.add(gateRing);
  const gateAura = new THREE.Mesh(
    new THREE.TorusGeometry(49, 1.1, 10, 64),
    new THREE.MeshBasicMaterial({ color: 0x62fff5 })
  );
  gateGroup.add(gateAura);
  const gateVortex = new THREE.Mesh(
    new THREE.CircleGeometry(48, 48),
    new THREE.MeshBasicMaterial({
      color: 0xb768ff,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  gateGroup.add(gateVortex);
  spaceGroup.add(gateGroup);

  // === TUMBLING ASTEROID BELT ===
  const astCount = 260;
  const astGeo = new THREE.DodecahedronGeometry(1, 0);
  const astMat = new THREE.MeshStandardMaterial({ color: 0x6f608f, roughness: 0.9, metalness: 0.12 });
  const asteroids = new THREE.InstancedMesh(astGeo, astMat, astCount);
  const astData = [];
  const dummy = new THREE.Object3D();
  for (let i = 0; i < astCount; i++) {
    const a = (i / astCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.2;
    const r = 390 + Math.random() * 520;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r - 280;
    const y = 330 + Math.random() * 340;
    const s = 3.5 + Math.random() * 14;
    astData.push({
      x, y, z, s,
      rx: Math.random() * 6,
      ry: Math.random() * 6,
      vrx: (Math.random() - 0.5) * 0.5,
      vry: (Math.random() - 0.5) * 0.6,
    });
    dummy.position.set(x, y, z);
    dummy.scale.set(s, s * 0.78, s * 0.92);
    dummy.updateMatrix();
    asteroids.setMatrixAt(i, dummy.matrix);
  }
  spaceGroup.add(asteroids);

  // === ORBITING COMET WITH GLOWING TAIL ===
  const cometGroup = new THREE.Group();
  const cometHead = new THREE.Mesh(
    new THREE.SphereGeometry(5.5, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xdffeff })
  );
  cometGroup.add(cometHead);
  const cometTail = new THREE.Mesh(
    new THREE.ConeGeometry(8, 120, 12, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  cometTail.rotation.x = Math.PI / 2;
  cometTail.position.z = 60;
  cometGroup.add(cometTail);
  spaceGroup.add(cometGroup);

  // Second, pink comet on a wider orbit
  const comet2Group = new THREE.Group();
  const comet2Head = new THREE.Mesh(new THREE.SphereGeometry(4, 14, 10), new THREE.MeshBasicMaterial({ color: 0xffe0f8 }));
  comet2Group.add(comet2Head);
  const comet2Tail = new THREE.Mesh(
    new THREE.ConeGeometry(6, 90, 12, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xff6ad5, transparent: true, opacity: 0.8, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  comet2Tail.rotation.x = Math.PI / 2;
  comet2Tail.position.z = 45;
  comet2Group.add(comet2Tail);
  spaceGroup.add(comet2Group);

  // === BRIGHT COSMIC SUN (distant landmark light source) ===
  const sunSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowTexture('rgba(255,250,225,1)', 'rgba(255,130,220,0.45)'),
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  sunSprite.position.set(-1000, 820, -1700);
  sunSprite.scale.set(360, 360, 1);
  spaceGroup.add(sunSprite);

  // Distant sky moon always visible from Aurelia ground!
  // (Luna-V is already at (-290, 410, -260) — right above Aurelia's western horizon!)

  // Waypoints for sleek HUD direction markers
  const landmarks = [
    { name: 'AURELIA', pos: new THREE.Vector3(0, 15, 0), color: '#c57aff', spaceOnly: true },
    { name: 'LUNA-V', pos: new THREE.Vector3(moonPos.x, moonPos.y + moonRadius + 6, moonPos.z), color: '#9ee8ff', radius: moonRadius, padY: moonPos.y + moonRadius + 0.5 },
    { name: 'AMETHYST', pos: giantPos.clone(), color: '#e879ff', radius: giantRadius },
    { name: 'EMBER', pos: new THREE.Vector3(emberPos.x, emberPos.y + emberRadius + 6, emberPos.z), color: '#ff9d5c', radius: emberRadius, padY: emberPos.y + emberRadius + 0.5 },
    { name: 'PRISM-9', pos: new THREE.Vector3(prismPos.x, prismPos.y + prismRadius + 6, prismPos.z), color: '#ffd470', radius: prismRadius, padY: prismPos.y + prismRadius + 0.5 },
    { name: 'SKY CITY', pos: new THREE.Vector3(152, 46, -88), color: '#ff5fd2', spaceOnly: false },
    { name: 'NOVA STN', pos: stationPos.clone(), color: '#5ef6ff', radius: 30 },
    { name: 'WARP GATE', pos: gatePos.clone(), color: '#a5b4fc', radius: 54 },
  ];

  // Landable celestial moons/planets besides home Aurelia
  const landableBodies = [
    { name: 'LUNA-V', center: moonPos, radius: moonRadius, padRadius: 13.5, gravity: 4.8 },
    { name: 'EMBER', center: emberPos, radius: emberRadius, padRadius: 14.5, gravity: 6.4 },
    { name: 'PRISM-9', center: prismPos, radius: prismRadius, padRadius: 14, gravity: 7.2 },
    // Surface sits at stationPos.y + 0.5 (deck slab top) — centre faked 24 below deck centre
    { name: 'NOVA STATION', center: new THREE.Vector3(stationPos.x, stationPos.y - 24, stationPos.z), radius: 24, padRadius: 19, gravity: 6 },
  ];

  const solidSpheres = [
    { center: giantPos, radius: giantRadius + 4 },
    { center: aureliaCenter, radius: aureliaRadius - 8 },
  ];

  function update(dt, elapsed, camPos) {
    const camY = camPos.y;
    // Fade in Aurelia sphere smoothly as player climbs out of atmosphere
    const sphereAlpha = THREE.MathUtils.smoothstep(camY, 150, 235);
    aureliaMesh.visible = sphereAlpha > 0.01;
    aureliaHalo.mesh.visible = sphereAlpha > 0.01;
    aureliaMat.opacity = sphereAlpha;
    aureliaHalo.mat.uniforms.uOpacity.value = sphereAlpha;
    aureliaMesh.rotation.y += dt * 0.015;

    stationBeacon.material.color.setHex(Math.sin(elapsed * 4.2) > 0 ? 0xff5566 : 0x661122);
    // Spin gas giant, station, warp gate
    giantMesh.rotation.y += dt * 0.035;
    stationGroup.rotation.z += dt * 0.24;
    stationGroup.rotation.y += dt * 0.06;
    gateAura.rotation.z -= dt * 0.55;
    gateVortex.rotation.z += dt * 0.35;

    // Stars & nebula track camera slightly so they feel infinitely far
    nebula.position.copy(camPos);
    stars.position.copy(camPos);

    // Brighten stars dramatically once leaving atmosphere
    starMat.opacity = THREE.MathUtils.lerp(0.32, 0.98, THREE.MathUtils.smoothstep(camY, 55, 195));

    // Orbit comets across the purple sky
    const ca = elapsed * 0.045;
    cometGroup.position.set(Math.cos(ca) * 760, 560 + Math.sin(ca * 2) * 80, Math.sin(ca) * 760 - 260);
    cometGroup.rotation.y = -ca;
    const ca2 = elapsed * 0.028 + 2.6;
    comet2Group.position.set(Math.cos(ca2) * 950, 700 + Math.sin(ca2 * 2) * 90, Math.sin(ca2) * 950 + 120);
    comet2Group.rotation.y = -ca2;
    prismMesh.rotation.y += dt * 0.05;
    for (const r of routeRings) r.rotation.z += dt * 0.4;

    // Tumble asteroids
    for (let i = 0; i < astCount; i++) {
      const a = astData[i];
      a.rx += a.vrx * dt;
      a.ry += a.vry * dt;
      dummy.position.set(a.x, a.y, a.z);
      dummy.rotation.set(a.rx, a.ry, 0);
      dummy.scale.set(a.s, a.s * 0.78, a.s * 0.92);
      dummy.updateMatrix();
      asteroids.setMatrixAt(i, dummy.matrix);
    }
    asteroids.instanceMatrix.needsUpdate = true;
  }

  return {
    spaceGroup,
    landmarks,
    landableBodies,
    solidSpheres,
    stationPos,
    gatePos,
    moonPos,
    moonRadius,
    giantPos,
    giantRadius,
    emberPos,
    emberRadius,
    prismPos,
    prismRadius,
    aureliaCenter,
    aureliaRadius,
    update,
  };
}
