import * as THREE from 'three';
import { createGlowTexture } from './textures.js';
import { getGroundHeight } from './world.js';

export function createAstronaut() {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const suitWhite = new THREE.MeshStandardMaterial({ color: 0xf1f0ff, roughness: 0.42, metalness: 0.08 });
  const suitPurple = new THREE.MeshStandardMaterial({ color: 0xa855ff, emissive: 0x5a16b8, emissiveIntensity: 0.35, roughness: 0.4, metalness: 0.25 });
  const suitDark = new THREE.MeshStandardMaterial({ color: 0x261f47, roughness: 0.65 });
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0x4df4ff,
    emissive: 0x1688aa,
    emissiveIntensity: 0.65,
    metalness: 0.78,
    roughness: 0.14,
  });

  // Torso
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.68, 6, 12), suitWhite);
  torso.position.y = 1.24;
  torso.castShadow = true;
  bodyPivot.add(torso);

  // Chest belt & badge
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.22, 12), suitPurple);
  belt.position.y = 1.05;
  bodyPivot.add(belt);
  const badge = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.18, 0.1),
    new THREE.MeshBasicMaterial({ color: 0x62fff5 })
  );
  badge.position.set(0, 1.32, 0.4);
  bodyPivot.add(badge);

  // Helmet & glowing visor
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 20, 16), suitWhite);
  head.position.y = 2.02;
  head.castShadow = true;
  bodyPivot.add(head);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.07, 8, 18), suitPurple);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 1.66;
  bodyPivot.add(collar);

  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.35, 18, 14), visorMat);
  visor.scale.set(1.02, 0.76, 0.52);
  visor.position.set(0, 2.03, 0.31);
  bodyPivot.add(visor);

  // Antenna on helmet
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.35, 6), suitDark);
  ant.position.set(0.34, 2.38, -0.05);
  bodyPivot.add(ant);
  const antTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xff70d8 })
  );
  antTip.position.set(0.34, 2.57, -0.05);
  bodyPivot.add(antTip);

  // Jetpack with twin thrusters
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.76, 0.32), suitDark);
  pack.position.set(0, 1.34, -0.44);
  pack.castShadow = true;
  bodyPivot.add(pack);
  const jetFlames = [];
  for (const x of [-0.2, 0.2]) {
    const noz = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.26, 8), suitPurple);
    noz.position.set(x, 0.88, -0.46);
    bodyPivot.add(noz);

    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.75, 8),
      new THREE.MeshBasicMaterial({
        color: 0x5ff6ff,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    flame.rotation.x = Math.PI;
    flame.position.set(x, 0.42, -0.46);
    flame.visible = false;
    bodyPivot.add(flame);
    jetFlames.push(flame);
  }

  // Articulated legs
  const legs = [];
  for (const x of [-0.21, 0.21]) {
    const legPivot = new THREE.Group();
    legPivot.position.set(x, 0.78, 0);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.36, 4, 8), suitDark);
    leg.position.y = -0.32;
    leg.castShadow = true;
    legPivot.add(leg);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.2, 0.42), suitWhite);
    boot.position.set(0, -0.66, 0.08);
    legPivot.add(boot);
    bodyPivot.add(legPivot);
    legs.push(legPivot);
  }

  // Articulated arms
  const arms = [];
  for (const x of [-0.52, 0.52]) {
    const armPivot = new THREE.Group();
    armPivot.position.set(x, 1.54, 0);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.42, 4, 8), suitWhite);
    arm.position.y = -0.26;
    arm.rotation.z = x > 0 ? 0.16 : -0.16;
    arm.castShadow = true;
    armPivot.add(arm);
    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), suitPurple);
    glove.position.set(x > 0 ? 0.06 : -0.06, -0.54, 0);
    armPivot.add(glove);
    bodyPivot.add(armPivot);
    arms.push(armPivot);
  }

  // Soft cyan ground aura for crisp silhouette visibility
  const shadowGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowTexture('rgba(130,245,255,0.45)', 'rgba(130,80,255,0.12)'),
      transparent: true,
      depthWrite: false,
    })
  );
  shadowGlow.scale.set(2.2, 2.2, 1);
  shadowGlow.position.y = 0.05;
  root.add(shadowGlow);

  return {
    mesh: root,
    bodyPivot,
    legs,
    arms,
    jetFlames,
    setSuit(colorHex) {
      suitPurple.color.setHex(colorHex);
      suitPurple.emissive.setHex(colorHex).multiplyScalar(0.35);
    },
    setJetpack(on, elapsed) {
      for (const f of jetFlames) {
        f.visible = on;
        if (on) {
          const s = 0.85 + Math.sin(elapsed * 45) * 0.25;
          f.scale.set(0.95, s * 1.15, 0.95);
        }
      }
    },
    animateWalk(speedFactor, airborne, elapsed) {
      if (airborne) {
        legs[0].rotation.x = THREE.MathUtils.lerp(legs[0].rotation.x, 0.28, 0.15);
        legs[1].rotation.x = THREE.MathUtils.lerp(legs[1].rotation.x, -0.2, 0.15);
        arms[0].rotation.x = THREE.MathUtils.lerp(arms[0].rotation.x, -0.55, 0.15);
        arms[1].rotation.x = THREE.MathUtils.lerp(arms[1].rotation.x, -0.55, 0.15);
        bodyPivot.position.y = THREE.MathUtils.lerp(bodyPivot.position.y, 0.05, 0.15);
      } else if (speedFactor > 0.08) {
        const swing = Math.sin(elapsed * 11.5) * 0.72 * speedFactor;
        legs[0].rotation.x = swing;
        legs[1].rotation.x = -swing;
        arms[0].rotation.x = -swing * 0.7;
        arms[1].rotation.x = swing * 0.7;
        bodyPivot.position.y = Math.abs(Math.sin(elapsed * 11.5)) * 0.11 * speedFactor;
        bodyPivot.rotation.x = 0.1 * speedFactor;
      } else {
        legs[0].rotation.x = THREE.MathUtils.lerp(legs[0].rotation.x, 0, 0.18);
        legs[1].rotation.x = THREE.MathUtils.lerp(legs[1].rotation.x, 0, 0.18);
        arms[0].rotation.x = THREE.MathUtils.lerp(arms[0].rotation.x, 0, 0.18);
        arms[1].rotation.x = THREE.MathUtils.lerp(arms[1].rotation.x, 0, 0.18);
        bodyPivot.position.y = Math.sin(elapsed * 2.2) * 0.025;
        bodyPivot.rotation.x = THREE.MathUtils.lerp(bodyPivot.rotation.x, 0, 0.18);
      }
    },
  };
}

export function createRocket() {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  // Local +Y is nose up! When grounded on pad, legs touch y = 0.
  root.add(bodyGroup);

  const hullMat = new THREE.MeshStandardMaterial({ color: 0xf4f2ff, roughness: 0.28, metalness: 0.32 });
  const purpleMat = new THREE.MeshStandardMaterial({ color: 0x7e40ff, roughness: 0.32, metalness: 0.42 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffc864, roughness: 0.26, metalness: 0.72 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x262042, roughness: 0.52, metalness: 0.55 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x5ff6ff,
    emissive: 0x1680aa,
    emissiveIntensity: 0.72,
    metalness: 0.85,
    roughness: 0.12,
  });

  // Main fuselage
  const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 2.05, 8.8, 20), hullMat);
  fuselage.position.y = 6.2;
  fuselage.castShadow = true;
  bodyGroup.add(fuselage);

  // Decorative galaxy stripes
  const stripe1 = new THREE.Mesh(new THREE.CylinderGeometry(1.74, 1.82, 1.35, 20), purpleMat);
  stripe1.position.y = 8.4;
  bodyGroup.add(stripe1);
  const stripeRainbow = new THREE.Mesh(
    new THREE.CylinderGeometry(1.86, 1.94, 0.5, 20),
    new THREE.MeshStandardMaterial({ color: 0xff5fd2, emissive: 0xff2fae, emissiveIntensity: 0.5, roughness: 0.3 })
  );
  stripeRainbow.position.y = 5.6;
  bodyGroup.add(stripeRainbow);
  const stripe2 = new THREE.Mesh(new THREE.CylinderGeometry(1.94, 2.0, 0.55, 20), goldMat);
  stripe2.position.y = 3.35;
  bodyGroup.add(stripe2);

  // Nose cone
  const nose = new THREE.Mesh(new THREE.ConeGeometry(1.55, 3.8, 20), purpleMat);
  nose.position.y = 12.5;
  nose.castShadow = true;
  bodyGroup.add(nose);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 12), goldMat);
  tip.position.y = 14.35;
  bodyGroup.add(tip);

  // Cockpit glowing porthole window
  const windowFrame = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.12, 10, 22), darkMat);
  windowFrame.position.set(0, 8.5, 1.72);
  bodyGroup.add(windowFrame);
  const windowGlass = new THREE.Mesh(new THREE.SphereGeometry(0.82, 16, 12), glassMat);
  windowGlass.scale.set(1, 1, 0.42);
  windowGlass.position.set(0, 8.5, 1.66);
  bodyGroup.add(windowGlass);

  // Twin Side Boosters
  const sideFlames = [];
  for (const sx of [-2.45, 2.45]) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.68, 5.2, 12), hullMat);
    b.position.set(sx, 4.1, 0);
    b.castShadow = true;
    bodyGroup.add(b);
    const bCap = new THREE.Mesh(new THREE.ConeGeometry(0.56, 1.3, 12), goldMat);
    bCap.position.set(sx, 7.35, 0);
    bodyGroup.add(bCap);
    const bNoz = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.52, 0.75, 10), darkMat);
    bNoz.position.set(sx, 1.2, 0);
    bodyGroup.add(bNoz);

    const sf = new THREE.Mesh(
      new THREE.ConeGeometry(0.46, 3.6, 10),
      new THREE.MeshBasicMaterial({
        color: 0x74f5ff,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    sf.rotation.x = Math.PI;
    sf.position.set(sx, -0.8, 0);
    sf.visible = false;
    bodyGroup.add(sf);
    sideFlames.push(sf);
  }

  // Swept Delta Fins (3 around rocket, rainbow colours!)
  const finGeo = new THREE.BoxGeometry(0.26, 3.6, 2.4);
  const finMats = [0xff3fa4, 0xff9a3d, 0xb86eff].map((c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.35, roughness: 0.3, metalness: 0.4 }));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const fin = new THREE.Mesh(finGeo, finMats[i]);
    fin.position.set(Math.sin(a) * 2.35, 3.1, Math.cos(a) * 2.35);
    fin.rotation.y = a;
    fin.castShadow = true;
    bodyGroup.add(fin);
  }

  // Main Engine Bell
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.48, 1.35, 16), darkMat);
  nozzle.position.y = 1.25;
  bodyGroup.add(nozzle);

  // Main Plasma Flame Plume (outer violet-orange + inner white-cyan core)
  const flameGroup = new THREE.Group();
  flameGroup.position.y = 0.65;
  const outerFlame = new THREE.Mesh(
    new THREE.ConeGeometry(1.38, 7.2, 14),
    new THREE.MeshBasicMaterial({
      color: 0xff62c8,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  outerFlame.rotation.x = Math.PI;
  outerFlame.position.y = -3.4;
  flameGroup.add(outerFlame);

  const innerFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.76, 5.2, 12),
    new THREE.MeshBasicMaterial({
      color: 0x9fffff,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  innerFlame.rotation.x = Math.PI;
  innerFlame.position.y = -2.3;
  flameGroup.add(innerFlame);

  const glowSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowTexture('rgba(255,255,255,0.95)', 'rgba(195,90,255,0.55)'),
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  glowSprite.scale.set(6.5, 6.5, 1);
  glowSprite.position.y = -0.7;
  flameGroup.add(glowSprite);
  flameGroup.visible = false;
  bodyGroup.add(flameGroup);

  // Re-entry Plasma Shield Glow (lights up on high-speed atmospheric re-entry!)
  const reentryCone = new THREE.Mesh(
    new THREE.ConeGeometry(3.5, 6.5, 20, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xff8a3d,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  reentryCone.position.y = 12.2;
  bodyGroup.add(reentryCone);

  // 4 Articulated Landing Legs
  const legs = [];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const legPivot = new THREE.Group();
    legPivot.position.set(Math.sin(a) * 1.9, 2.35, Math.cos(a) * 1.9);
    legPivot.rotation.y = a;
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.8, 0.34), darkMat);
    strut.position.set(0, -1.25, 0.72);
    strut.rotation.x = -0.46;
    legPivot.add(strut);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.56, 0.2, 8), goldMat);
    foot.position.set(0, -2.28, 1.35);
    legPivot.add(foot);
    bodyGroup.add(legPivot);
    legs.push(legPivot);
  }

  let legDeploy = 1; // 1 = extended, 0 = retracted
  return {
    mesh: root,
    bodyGroup,
    setPaint(colorHex) {
      purpleMat.color.setHex(colorHex);
      purpleMat.emissive.setHex(colorHex);
      purpleMat.emissiveIntensity = 0.18;
    },
    setThrust(amount, boost, elapsed) {
      const active = amount > 0.05;
      flameGroup.visible = active;
      for (const sf of sideFlames) sf.visible = active && (amount > 0.45 || boost);
      if (active) {
        const flicker = 0.86 + Math.sin(elapsed * 58) * 0.16;
        const boostMul = boost ? 1.85 : 1.0;
        const len = (0.6 + amount * 0.9) * boostMul * flicker;
        flameGroup.scale.set(0.95 + (boost ? 0.35 : 0), len, 0.95 + (boost ? 0.35 : 0));
        outerFlame.material.color.setHex(boost ? 0x66f8ff : 0xff66cc);
        for (const sf of sideFlames) {
          sf.scale.set(1, len * 0.8, 1);
          sf.material.color.setHex(boost ? 0xffffff : 0x66f6ff);
        }
      }
    },
    setReentry(intensity) {
      reentryCone.material.opacity = THREE.MathUtils.clamp(intensity * 0.58, 0, 0.58);
      reentryCone.visible = intensity > 0.02;
    },
    updateLegs(deployed, dt) {
      const target = deployed ? 1 : 0;
      legDeploy = THREE.MathUtils.lerp(legDeploy, target, Math.min(1, dt * 4.5));
      for (const lp of legs) {
        lp.rotation.x = -(1 - legDeploy) * 1.15;
      }
    },
  };
}

export function createParticlePool(scene, maxCount = 240) {
  const geo = new THREE.SphereGeometry(0.42, 6, 5);
  const mat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, maxCount);
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const colors = [];
  for (let i = 0; i < maxCount; i++) colors.push(new THREE.Color(0xffffff));

  const dummy = new THREE.Object3D();
  const particles = Array.from({ length: maxCount }, () => ({
    active: false,
    life: 0,
    maxLife: 1,
    pos: new THREE.Vector3(),
    vel: new THREE.Vector3(),
    size: 1,
    grow: 1.5,
  }));
  let cursor = 0;

  // Hide all initially
  dummy.scale.set(0, 0, 0);
  dummy.updateMatrix();
  for (let i = 0; i < maxCount; i++) {
    mesh.setMatrixAt(i, dummy.matrix);
    mesh.setColorAt(i, colors[i]);
  }
  scene.add(mesh);

  return {
    spawn(x, y, z, vx, vy, vz, size, maxLife, colorHex = 0xe8d8ff, grow = 1.6) {
      const p = particles[cursor];
      cursor = (cursor + 1) % maxCount;
      p.active = true;
      p.life = 0;
      p.maxLife = maxLife;
      p.pos.set(x, y, z);
      p.vel.set(vx, vy, vz);
      p.size = size;
      p.grow = grow;
      mesh.setColorAt(cursor === 0 ? maxCount - 1 : cursor - 1, new THREE.Color(colorHex));
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    },
    update(dt) {
      let changed = false;
      for (let i = 0; i < maxCount; i++) {
        const p = particles[i];
        if (!p.active) continue;
        changed = true;
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.active = false;
          dummy.scale.set(0, 0, 0);
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
          continue;
        }
        const t = p.life / p.maxLife;
        p.pos.addScaledVector(p.vel, dt);
        const s = p.size * (1 + t * p.grow) * (1 - t * t);
        dummy.position.copy(p.pos);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      if (changed) mesh.instanceMatrix.needsUpdate = true;
    },
  };
}

export function createRelics(scene, world, space, city, districts) {
  const relics = [];
  const gemGeo = new THREE.OctahedronGeometry(1.05, 0);
  const haloGeo = new THREE.TorusGeometry(1.5, 0.08, 8, 28);
  const glowTex = createGlowTexture('rgba(160,255,255,0.95)', 'rgba(180,90,255,0.35)');

  const specs = [
    // Aurelia surface biomes (8 relics)
    { x: 0, z: -28, ground: true, zone: 'Launchpad North' },
    { x: -38, z: -28, ground: true, zone: 'Crystal Grove' },
    { x: -56, z: -48, ground: true, zone: 'Deep Grove' },
    { x: 108, z: 8, ground: true, yOffset: 4.5, zone: 'Ancient Ring Gate' },
    { x: 58, z: -112, ground: true, yOffset: 12.2, zone: 'Observatory Peak' },
    { x: -104, z: 34, ground: true, zone: 'Coral Crater' },
    { x: 34, z: 68, ground: true, zone: 'South Meadow' },
    { x: -72, z: -124, ground: true, zone: 'West Peak' },
    // Expanded outer biomes (8 more surface relics)
    { x: 165, z: 150, ground: true, zone: 'Prism Mesa' },
    { x: -150, z: -145, ground: true, zone: 'Aurora Village' },
    { x: -175, z: 125, ground: true, zone: 'Sunflower Valley' },
    { x: 215, z: 55, ground: true, zone: 'Coral Coast' },
    { x: 6, z: 205, ground: true, zone: 'South Shrine' },
    { x: 30, z: -235, ground: true, zone: 'Aurora Peaks' },
    { x: -104, z: 34, ground: true, yOffset: 7, zone: 'Coral Mushrooms' },
    { x: 108, z: 8, ground: true, yOffset: 11, zone: 'Ring Gate Crown' },
    // Sky City deck (plaza + terminal)
    ...(city ? [
      { x: city.center.x, y: city.top + 4.5, z: city.center.z, zone: 'Sky City Plaza', scale: 1.4, color: 0xff5fd2 },
      { x: city.center.x + city.radius * 0.76, y: city.top + 5, z: city.center.z - 2, zone: 'Sky City Terminal', scale: 1.4, color: 0xffd470 },
    ] : []),
    // Floating Sky Islands in the Clouds (4 relics!)
    ...world.floatingIslands.map((fi, idx) => ({
      x: fi.x,
      y: fi.y + 2.4,
      z: fi.z,
      zone: `Sky Island ${idx + 1}`,
      scale: 1.15,
    })),
    // Outer Space Destinations (8 relics — rewarding rocket exploration!)
    { x: space.stationPos.x, y: space.stationPos.y, z: space.stationPos.z, zone: 'Nova Station', scale: 2.3, color: 0x5ff6ff },
    { x: space.moonPos.x - 4, y: space.moonPos.y + space.moonRadius + 2.8, z: space.moonPos.z + 2, zone: 'Luna-V Moon', scale: 1.35, color: 0xa5e8ff },
    { x: space.moonPos.x + 6, y: space.moonPos.y + space.moonRadius + 4.5, z: space.moonPos.z - 4, zone: 'Luna-V Ridge', scale: 1.35, color: 0xd9a8ff },
    { x: space.emberPos.x + 3, y: space.emberPos.y + space.emberRadius + 2.8, z: space.emberPos.z + 3, zone: 'Ember World', scale: 1.5, color: 0xffaa55 },
    { x: space.giantPos.x - 245, y: space.giantPos.y + 25, z: space.giantPos.z + 40, zone: 'Amethyst Rings', scale: 2.8, color: 0xf472ff },
    { x: space.giantPos.x + 210, y: space.giantPos.y - 30, z: space.giantPos.z - 120, zone: 'Outer Rings', scale: 2.8, color: 0x9b82ff },
    { x: space.gatePos.x, y: space.gatePos.y, z: space.gatePos.z, zone: 'Warp Gate', scale: 3.4, color: 0xffe07a },
    { x: 0, y: 200, z: 0, zone: 'High Orbit', scale: 2.2, color: 0x70f8ff },
    { x: space.prismPos.x - 3, y: space.prismPos.y + space.prismRadius + 3, z: space.prismPos.z + 3, zone: 'Prism-9', scale: 1.6, color: 0xffd470 },
    { x: space.prismPos.x + 14, y: space.prismPos.y + space.prismRadius + 6, z: space.prismPos.z - 10, zone: 'Prism Spires', scale: 1.5, color: 0xff5fd2 },
    // Ground districts: interiors, rooftops, elevator top, underwater domes…
    ...(districts && districts.relicSpots ? districts.relicSpots : []),
  ];

  specs.forEach((s, idx) => {
    const g = new THREE.Group();
    const colorHex = s.color || 0x67f8ff;
    const gem = new THREE.Mesh(
      gemGeo,
      new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 1.55,
        metalness: 0.25,
        roughness: 0.15,
      })
    );
    g.add(gem);
    const halo = new THREE.Mesh(
      haloGeo,
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.78 })
    );
    halo.rotation.x = Math.PI / 2;
    g.add(halo);
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    sp.scale.set(5.2, 5.2, 1);
    g.add(sp);

    const baseY = s.ground ? getGroundHeight(s.x, s.z) + (s.yOffset ?? 2.2) : s.y;
    const sc = s.scale || 1.0;
    g.scale.setScalar(sc);
    g.position.set(s.x, baseY, s.z);
    scene.add(g);

    relics.push({
      mesh: g,
      baseY,
      phase: idx * 0.9,
      collected: false,
      collectRadius: Math.max(3.6, sc * 3.8),
      zone: s.zone,
    });
  });

  return {
    relics,
    total: relics.length,
    update(elapsed, dt) {
      for (const r of relics) {
        if (r.collected) continue;
        r.mesh.rotation.y += dt * 1.65;
        r.mesh.position.y = r.baseY + Math.sin(elapsed * 2.2 + r.phase) * 0.42;
      }
    },
    reset() {
      for (const r of relics) {
        r.collected = false;
        r.mesh.visible = true;
      }
    },
    setCollected(indexes) {
      const set = new Set(indexes || []);
      relics.forEach((r, i) => {
        r.collected = set.has(i);
        r.mesh.visible = !r.collected;
      });
    },
    collectedIndexes() {
      const out = [];
      relics.forEach((r, i) => { if (r.collected) out.push(i); });
      return out;
    },
  };
}
