import * as THREE from 'three';
import { createAtmosphereSky, buildHomeWorld, OCEAN_LEVEL, PAD_POS, WORLD_RADIUS } from './world.js';
import { buildSpace } from './space.js';
import { createAstronaut, createParticlePool, createRelics, createRocket } from './entities.js';
import { createAudio } from './audio.js';
import { createLivingCity } from './city.js';
import { createControls } from './controls.js';

// === RENDERER & SCENE ===
const root = document.getElementById('game-root');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1c0b3d);
scene.fog = new THREE.FogExp2(0x7a3fd1, 0.00135);

const camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.25, 4600);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.34;
renderer.outputColorSpace = THREE.SRGBColorSpace;
root.appendChild(renderer.domElement);

// === LIGHTING ===
const hemiLight = new THREE.HemisphereLight(0xe9d5ff, 0x3a2066, 1.95);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff0d6, 2.9);
sunLight.position.set(-65, 115, -90);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1536, 1536);
sunLight.shadow.camera.near = 10;
sunLight.shadow.camera.far = 380;
const sBound = 125;
sunLight.shadow.camera.left = -sBound;
sunLight.shadow.camera.right = sBound;
sunLight.shadow.camera.top = sBound;
sunLight.shadow.camera.bottom = -sBound;
scene.add(sunLight);
scene.add(sunLight.target);

const rimLight = new THREE.DirectionalLight(0x52d4ff, 1.0);
rimLight.position.set(80, 40, 120);
scene.add(rimLight);

const magentaFill = new THREE.DirectionalLight(0xff6ad5, 0.55);
magentaFill.position.set(-120, 30, 90);
scene.add(magentaFill);

// === WORLD, CLOUDS, SKY & OUTER SPACE ===
const { sky, mat: skyMat } = createAtmosphereSky();
scene.add(sky);
const world = buildHomeWorld(scene);
const city = createLivingCity(scene);
const space = buildSpace(scene);
const particles = createParticlePool(scene, 420);
const relicsCtrl = createRelics(scene, world, space, city);

// Fast-travel portal loop: ground pads (world) + Sky City pad, cycling in order.
const teleportPads = [...world.teleportPads, city.teleportPad];
let teleportCooldown = 0;

// === ENTITIES ===
const player = createAstronaut();
player.mesh.position.set(0, 0.52, -3.5);
scene.add(player.mesh);

const rocket = createRocket();
rocket.mesh.position.set(PAD_POS.x, 0.52, PAD_POS.z);
scene.add(rocket.mesh);

// === AUDIO & CONTROLS ===
const audio = createAudio();
const controls = createControls(renderer.domElement);

// === DOM REFERENCES ===
const hudEl = document.getElementById('hud');
const controlsEl = document.getElementById('controls');
const menuEl = document.getElementById('menu');
const pauseEl = document.getElementById('pause-overlay');
const victoryEl = document.getElementById('victory-overlay');
const waypointsEl = document.getElementById('waypoints');
const speedVignette = document.getElementById('speed-vignette');
const toastEl = document.getElementById('toast');

const zoneLabel = document.getElementById('zone-label');
const subzoneLabel = document.getElementById('subzone-label');
const zoneDot = document.getElementById('zone-dot');
const altVal = document.getElementById('alt-val');
const spdVal = document.getElementById('spd-val');
const relicVal = document.getElementById('relic-val');
const fuelLabel = document.getElementById('fuel-label');
const fuelFill = document.getElementById('fuel-fill');

const minimapEl = document.getElementById('minimap');
const minimapCtx = minimapEl ? minimapEl.getContext('2d') : null;
const victoryTotalEl = document.getElementById('victory-total');
if (victoryTotalEl) victoryTotalEl.textContent = String(relicsCtrl.total);

const actionPrompt = document.getElementById('action-prompt');
const boardBtn = document.getElementById('board-btn');
const footButtons = document.getElementById('foot-buttons');
const rocketButtons = document.getElementById('rocket-buttons');
const exitBtn = document.getElementById('exit-btn');
const thrustLabel = document.getElementById('thrust-label');
const audioBtn = document.getElementById('audio-btn');

// Create waypoint DOM pips
const wpNodes = space.landmarks.map((lm) => {
  const el = document.createElement('div');
  el.className = 'waypoint';
  el.style.color = lm.color;
  el.innerHTML = `<div class="wp-dot"></div><span class="wp-name"></span>`;
  waypointsEl.appendChild(el);
  return { lm, el, nameEl: el.querySelector('.wp-name') };
});

// === GAME STATE ===
let gameState = 'menu'; // 'menu' | 'playing' | 'paused'
let mode = 'foot'; // 'foot' | 'rocket'
let currentBody = 'aurelia'; // 'aurelia' | 'luna' | 'ember'
let collected = 0;
let victoryShown = false;

// Astronaut physics
const playerVel = new THREE.Vector3();
let playerGrounded = true;
let jetFuel = 100;
let camYaw = Math.PI; // looking north (-Z) toward rocket & twin peaks!
let camPitch = 0.22;

// Rocket physics
const rocketVel = new THREE.Vector3();
let rocketYaw = 0;
let rocketPitch = 0; // 0 = straight up (+Y nose); >0 tilts nose forward toward -Z!
let rocketGrounded = true;
let rocketFuel = 100;
let boostCooldown = 0;
let gateCooldown = 0;
let rocketCamYawOffset = 0;
let shakeAmount = 0;

let toastTimer = 0;
function showToast(msg, dur = 2.4) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  toastTimer = dur;
}

function updateRelicHUD() {
  relicVal.textContent = `${collected} / ${relicsCtrl.total}`;
}
updateRelicHUD();

// === MINIMAP (north-up canvas: relics, portals, rocket, landmarks) ===
function drawMinimap(activePos) {
  if (!minimapCtx) return;
  const ctx = minimapCtx;
  const cw = minimapEl.width, ch = minimapEl.height, c = cw / 2;
  const inSpaceMap = activePos.y > 215;
  const range = inSpaceMap ? 1150 : (currentBody === 'aurelia' || currentBody === 'sky-city' ? 340 : 175);
  const px = (wx) => c + ((wx - activePos.x) / range) * cw;
  const py = (wz) => c + ((wz - activePos.z) / range) * ch;

  ctx.clearRect(0, 0, cw, ch);
  ctx.save();
  ctx.beginPath(); ctx.arc(c, c, c - 1, 0, Math.PI * 2); ctx.clip();
  const g = ctx.createRadialGradient(c, c, 8, c, c, c);
  g.addColorStop(0, inSpaceMap ? '#2a1160' : '#3d1a78');
  g.addColorStop(1, '#140830');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, cw, ch);

  // Range rings + north marker
  ctx.strokeStyle = 'rgba(140,220,255,0.25)';
  ctx.lineWidth = 1;
  for (const rr of [0.33, 0.66, 0.98]) { ctx.beginPath(); ctx.arc(c, c, c * rr, 0, Math.PI * 2); ctx.stroke(); }
  ctx.fillStyle = '#9ee8ff';
  ctx.font = 'bold 10px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('N', c, 12);

  // Aurelia island outline (ground map only)
  if (!inSpaceMap && (currentBody === 'aurelia' || currentBody === 'sky-city')) {
    ctx.beginPath();
    ctx.arc(px(0), py(0), (WORLD_RADIUS / range) * cw, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,150,225,0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();
    // Sky City block
    const cityR = (city.radius / range) * cw;
    if (px(city.center.x) > -cityR && px(city.center.x) < cw + cityR) {
      ctx.fillStyle = 'rgba(255,95,210,0.35)';
      ctx.beginPath(); ctx.arc(px(city.center.x), py(city.center.z), Math.max(3, cityR), 0, Math.PI * 2); ctx.fill();
    }
  }

  // Uncollected relics
  ctx.fillStyle = '#54f0ff';
  for (const r of relicsCtrl.relics) {
    if (r.collected) continue;
    const x = px(r.mesh.position.x), y = py(r.mesh.position.z);
    if (x < 0 || x > cw || y < 0 || y > ch) continue;
    ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
  }
  // Portal pads (gold rings)
  for (const pad of teleportPads) {
    const x = px(pad.pos.x), y = py(pad.pos.z);
    if (x < -4 || x > cw + 4 || y < -4 || y > ch + 4) continue;
    ctx.strokeStyle = '#ffd470'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(x, y, 3.4, 0, Math.PI * 2); ctx.stroke();
  }
  // Celestial landmarks
  for (const lm of space.landmarks) {
    const x = px(lm.pos.x), y = py(lm.pos.z);
    if (x < -6 || x > cw + 6 || y < -6 || y > ch + 6) continue;
    ctx.fillStyle = lm.color;
    ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
  }
  // Rocket marker (on foot)
  if (mode === 'foot') {
    const x = px(rocket.mesh.position.x), y = py(rocket.mesh.position.z);
    if (x >= 0 && x <= cw && y >= 0 && y <= ch) {
      ctx.font = '11px sans-serif';
      ctx.fillText('🚀', x, y + 4);
    }
  }
  ctx.restore();

  // Player / rocket heading wedge in the centre
  ctx.save();
  ctx.translate(c, c);
  let heading = -camYaw;
  if (mode === 'rocket') {
    heading = rocketVel.lengthSq() > 4
      ? Math.atan2(rocketVel.x, -rocketVel.z)
      : Math.atan2(-Math.sin(rocketYaw), Math.cos(rocketYaw));
  } else {
    heading = Math.atan2(Math.sin(camYaw), -Math.cos(camYaw));
  }
  ctx.rotate(heading);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(0, -6); ctx.lineTo(4.5, 5); ctx.lineTo(-4.5, 5); ctx.closePath(); ctx.fill();
  ctx.restore();
}
let minimapFrame = 0;

function setMode(nextMode) {
  mode = nextMode;
  if (mode === 'rocket') {
    player.mesh.visible = false;
    footButtons.classList.add('hidden');
    rocketButtons.classList.remove('hidden');
    actionPrompt.classList.add('hidden');
    fuelLabel.textContent = 'BOOST';
    rocketCamYawOffset = 0;
    audio.playBoard();
    audio.vibrate(25);
    showToast(rocketGrounded ? 'HOLD LAUNCH TO BLAST OFF!' : 'FLIGHT MODE ENGAGED');
  } else {
    player.mesh.visible = true;
    footButtons.classList.remove('hidden');
    rocketButtons.classList.add('hidden');
    fuelLabel.textContent = 'JET';
    // Place astronaut safely beside the rocket
    const sideOffset = new THREE.Vector3(Math.cos(rocketYaw) * 4.8, 0.4, -Math.sin(rocketYaw) * 4.8);
    player.mesh.position.copy(rocket.mesh.position).add(sideOffset);
    playerVel.set(0, 0, 0);
    playerGrounded = true;
    audio.playBoard();
    audio.vibrate(20);
  }
}

function resetToPad() {
  currentBody = 'aurelia';
  rocket.mesh.position.set(PAD_POS.x, 0.52, PAD_POS.z);
  rocket.mesh.rotation.set(0, 0, 0);
  rocketVel.set(0, 0, 0);
  rocketYaw = 0;
  rocketPitch = 0;
  rocketGrounded = true;
  rocketFuel = 100;
  jetFuel = 100;
  player.mesh.position.set(0, 0.52, -3.5);
  playerVel.set(0, 0, 0);
  playerGrounded = true;
  camYaw = Math.PI;
  camPitch = 0.22;
  if (mode === 'rocket') setMode('foot');
  showToast('RETURNED TO LAUNCHPAD');
}

// === UI BUTTON HANDLERS ===
document.getElementById('play-btn').addEventListener('click', () => {
  audio.unlock();
  audio.playClick();
  audio.vibrate(18);
  gameState = 'playing';
  menuEl.classList.add('hidden');
  hudEl.classList.remove('hidden');
  controlsEl.classList.remove('hidden');
  showToast('EXPLORE FREELY! STEP ON GOLD PORTALS TO FAST-TRAVEL', 3.4);
});

document.getElementById('pause-btn').addEventListener('click', () => {
  audio.playClick();
  gameState = 'paused';
  pauseEl.classList.remove('hidden');
});

document.getElementById('resume-btn').addEventListener('click', () => {
  audio.playClick();
  gameState = 'playing';
  pauseEl.classList.add('hidden');
});

document.getElementById('reset-btn').addEventListener('click', () => {
  audio.playClick();
  resetToPad();
  gameState = 'playing';
  pauseEl.classList.add('hidden');
});

document.getElementById('keep-playing-btn').addEventListener('click', () => {
  audio.playClick();
  gameState = 'playing';
  victoryEl.classList.add('hidden');
});

document.getElementById('restart-btn').addEventListener('click', () => {
  audio.playClick();
  collected = 0;
  victoryShown = false;
  relicsCtrl.reset();
  updateRelicHUD();
  resetToPad();
  gameState = 'playing';
  victoryEl.classList.add('hidden');
});

audioBtn.addEventListener('click', () => {
  audio.unlock();
  const next = !audio.isEnabled();
  audio.setEnabled(next);
  audioBtn.textContent = next ? '🔊' : '🔇';
  audio.playClick();
});

document.getElementById('rocket-recall-btn').addEventListener('click', () => {
  audio.unlock();
  audio.playClick();
  if (mode === 'rocket') {
    resetToPad();
  } else {
    // Teleport player next to their rocket wherever it is parked!
    player.mesh.position.set(rocket.mesh.position.x, rocket.mesh.position.y + 0.5, rocket.mesh.position.z + 5.2);
    playerVel.set(0, 0, 0);
    camYaw = Math.PI;
    showToast('RETURNED TO ROCKET');
  }
});

boardBtn.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  e.stopPropagation();
  audio.unlock();
  if (gameState === 'playing' && mode === 'foot') setMode('rocket');
});

exitBtn.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  e.stopPropagation();
  audio.unlock();
  if (gameState === 'playing' && mode === 'rocket') setMode('foot');
});

// Helper: find active landable surface height under (x, y, z)
function querySurface(x, y, z) {
  // Check off-world moons / planets first (Luna-V, Ember)
  for (const b of space.landableBodies) {
    const dist = Math.hypot(x - b.center.x, z - b.center.z);
    if (dist < b.padRadius + 1.5 && Math.abs(y - (b.center.y + b.radius + 0.5)) < 18) {
      return { y: b.center.y + b.radius + 0.5, body: b.name.toLowerCase(), gravity: b.gravity };
    }
  }
  // Floating megacity deck has its own walkable collision surface.
  const cityDeck = city.surfaceAt(x, z);
  if (cityDeck !== null && y >= cityDeck - 16 && y <= cityDeck + 5) {
    return { y: cityDeck, body: 'sky-city', gravity: 19.5 };
  }
  // Check Aurelia home world + floating sky islands
  const r = Math.hypot(x, z);
  if (r < WORLD_RADIUS + 40 && y < 220) {
    const h = world.getSurfaceHeight(x, z, y);
    if (h > OCEAN_LEVEL) return { y: h, body: 'aurelia', gravity: 19.5 };
    return { y: OCEAN_LEVEL, body: 'aurelia', gravity: 19.5 };
  }
  return null;
}

// Reusable math vectors
const forwardVec = new THREE.Vector3();
const rightVec = new THREE.Vector3();
const upVec = new THREE.Vector3(0, 1, 0);
const desiredCam = new THREE.Vector3();
const lookTarget = new THREE.Vector3();
const projVec = new THREE.Vector3();
const rocketQuat = new THREE.Quaternion();
const eulerTmp = new THREE.Euler(0, 0, 0, 'YXZ');

// === MAIN LOOP ===
const clock = new THREE.Clock();
let elapsed = 0;

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  elapsed += dt;
  city.update(elapsed, dt);

  const ctrl = controls.sample();
  const { dx, dy, jumpPressed, actionPressed } = controls.consumeDeltas();

  if (toastTimer > 0) {
    toastTimer -= dt;
    if (toastTimer <= 0) toastEl.classList.add('hidden');
  }

  let activePos = mode === 'rocket' ? rocket.mesh.position : player.mesh.position;

  // Shadow-casting sun follows the explorer so the whole expanded world stays lit
  sunLight.position.set(activePos.x - 65, activePos.y + 115, activePos.z - 90);
  sunLight.target.position.copy(activePos);
  sunLight.target.updateMatrixWorld();

  let activeSpeed = 0;
  let activeThrust = 0;
  let activeBoost = false;
  let reentryIntensity = 0;

  if (gameState === 'menu') {
    // Gorgeous live orbiting title shot of launchpad, rocket, clouds & ringed planet!
    const ang = elapsed * 0.16 + 0.6;
    camera.position.set(
      PAD_POS.x + Math.sin(ang) * 26,
      9.5 + Math.sin(elapsed * 0.4) * 1.4,
      PAD_POS.z + Math.cos(ang) * 28
    );
    camera.lookAt(PAD_POS.x, 6.2, PAD_POS.z);
    rocket.updateLegs(true, dt);
    rocket.setThrust(0, false, elapsed);
    player.animateWalk(0, false, elapsed);
  } else if (gameState === 'playing') {
    boostCooldown = Math.max(0, boostCooldown - dt);
    gateCooldown = Math.max(0, gateCooldown - dt);
    teleportCooldown = Math.max(0, teleportCooldown - dt);

    if (mode === 'foot') {
      // Camera drag look
      camYaw -= dx * 0.0055;
      camPitch = THREE.MathUtils.clamp(camPitch + dy * 0.0042, -0.25, 1.15);

      const moveLen = Math.hypot(ctrl.moveX, ctrl.moveY);
      const speed = (ctrl.sprintHeld ? 21 : 13) * Math.min(1, moveLen);

      if (moveLen > 0.06) {
        // Move relative to camera horizontal direction
        const sinY = Math.sin(camYaw);
        const cosY = Math.cos(camYaw);
        const fwdX = sinY;
        const fwdZ = cosY;
        const rtX = -cosY;
        const rtZ = sinY;
        const vx = (fwdX * -ctrl.moveY + rtX * ctrl.moveX) / moveLen;
        const vz = (fwdZ * -ctrl.moveY + rtZ * ctrl.moveX) / moveLen;

        player.mesh.position.x += vx * speed * dt;
        player.mesh.position.z += vz * speed * dt;
        city.resolvePosition(player.mesh.position);

        const targetAngle = Math.atan2(vx, vz);
        let diff = targetAngle - player.mesh.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        player.mesh.rotation.y += diff * Math.min(1, dt * 12);
      }

      // Check surface under player
      const surf = querySurface(player.mesh.position.x, player.mesh.position.y, player.mesh.position.z);
      const gravity = surf ? surf.gravity : 4.8;
      if (surf) currentBody = surf.body;

      // Clamp gently to moon/ember pad rim or Aurelia island edge
      if (currentBody === 'aurelia') {
        const distFromOrigin = Math.hypot(player.mesh.position.x, player.mesh.position.z);
        if (distFromOrigin > WORLD_RADIUS - 12) {
          const s = (WORLD_RADIUS - 12) / distFromOrigin;
          player.mesh.position.x *= s;
          player.mesh.position.z *= s;
        }
      } else {
        const b = space.landableBodies.find((lb) => lb.name.toLowerCase() === currentBody);
        if (b) {
          const dxB = player.mesh.position.x - b.center.x;
          const dzB = player.mesh.position.z - b.center.z;
          const d = Math.hypot(dxB, dzB);
          if (d > b.padRadius - 1.1) {
            const s = (b.padRadius - 1.1) / d;
            player.mesh.position.x = b.center.x + dxB * s;
            player.mesh.position.z = b.center.z + dzB * s;
          }
        }
      }

      // Jump & Jetpack!
      const wantsJump = ctrl.jumpHeld || ctrl.kbJump;
      if (jumpPressed && playerGrounded) {
        playerVel.y = currentBody === 'aurelia' ? 11.2 : 8.5;
        playerGrounded = false;
        audio.playJump();
        audio.vibrate(12);
      } else if (wantsJump && !playerGrounded && jetFuel > 1) {
        playerVel.y = Math.min(playerVel.y + 42 * dt, 23);
        jetFuel = Math.max(0, jetFuel - 22 * dt);
        activeThrust = 0.35;
        player.setJetpack(true, elapsed);
        if (Math.random() < 0.7) {
          particles.spawn(
            player.mesh.position.x + (Math.random() - 0.5) * 0.4,
            player.mesh.position.y + 0.5,
            player.mesh.position.z + (Math.random() - 0.5) * 0.4,
            (Math.random() - 0.5) * 1.6,
            -5,
            (Math.random() - 0.5) * 1.6,
            0.38,
            0.35,
            0x67f8ff,
            1.4
          );
        }
      } else {
        player.setJetpack(false, elapsed);
        jetFuel = Math.min(100, jetFuel + (playerGrounded ? 55 : 12) * dt);
      }

      playerVel.y -= gravity * dt;
      player.mesh.position.y += playerVel.y * dt;

      const floorY = surf ? surf.y : OCEAN_LEVEL;
      if (player.mesh.position.y <= floorY) {
        player.mesh.position.y = floorY;
        playerVel.y = 0;
        playerGrounded = true;
      } else if (player.mesh.position.y > floorY + 0.15) {
        playerGrounded = false;
      }

      // Fast-travel: step onto a gold portal ring to hop to the next destination!
      if (playerGrounded && teleportCooldown <= 0) {
        for (let pi = 0; pi < teleportPads.length; pi++) {
          const pad = teleportPads[pi];
          const dxP = player.mesh.position.x - pad.pos.x;
          const dzP = player.mesh.position.z - pad.pos.z;
          if (Math.hypot(dxP, dzP) < 2.7 && Math.abs(player.mesh.position.y - pad.pos.y) < 3.5) {
            const dest = teleportPads[(pi + 1) % teleportPads.length];
            teleportCooldown = 2.5;
            player.mesh.position.set(dest.pos.x + 5.5, dest.pos.y + 0.6, dest.pos.z + 2);
            if (dest.name === 'SKY CITY') currentBody = 'sky-city';
            playerVel.set(0, 0, 0);
            playerGrounded = true;
            audio.playBoostGate();
            audio.vibrate(35);
            showToast(`🌀 PORTAL → ${dest.name}`, 2.6);
            for (let k = 0; k < 16; k++) {
              particles.spawn(dest.pos.x + 5.5, dest.pos.y + 1.2, dest.pos.z + 2,
                (Math.random() - 0.5) * 10, Math.random() * 8, (Math.random() - 0.5) * 10,
                0.7, 0.7, 0xffd470, 1.3);
            }
            break;
          }
        }
      }

      // Gentle bounce out of deep ocean
      if (currentBody === 'aurelia' && player.mesh.position.y <= OCEAN_LEVEL + 0.05 && playerVel.y <= 0) {
        playerVel.y = 0;
      }

      player.animateWalk(moveLen > 0.06 ? (ctrl.sprintHeld ? 1.2 : 0.9) : 0, !playerGrounded, elapsed);
      activeSpeed = Math.hypot(speed, Math.abs(playerVel.y) * 0.3);

      // Proximity board rocket prompt
      const distToRocket = player.mesh.position.distanceTo(rocket.mesh.position);
      const nearRocket = distToRocket < 10.5;
      actionPrompt.classList.toggle('hidden', !nearRocket);
      if (nearRocket && actionPressed) {
        setMode('rocket');
      }

      // Orbit camera behind astronaut
      const camDist = 11.2;
      const horiz = camDist * Math.cos(camPitch);
      desiredCam.set(
        player.mesh.position.x - Math.sin(camYaw) * horiz,
        player.mesh.position.y + 3.2 + camDist * Math.sin(camPitch),
        player.mesh.position.z - Math.cos(camYaw) * horiz
      );
      // Keep camera above terrain
      const camGround = world.getSurfaceHeight(desiredCam.x, desiredCam.z, desiredCam.y);
      if (currentBody === 'aurelia' && desiredCam.y < camGround + 1.4 && player.mesh.position.y < 140) {
        desiredCam.y = camGround + 1.4;
      }
      camera.position.lerp(desiredCam, Math.min(1, dt * 10));
      lookTarget.set(player.mesh.position.x, player.mesh.position.y + 2.0, player.mesh.position.z);
      camera.lookAt(lookTarget);
      camera.fov = THREE.MathUtils.lerp(camera.fov, 64, dt * 5);
      camera.updateProjectionMatrix();

      rocket.updateLegs(true, dt);
      rocket.setThrust(0, false, elapsed);
      rocket.setReentry(0);
      fuelFill.style.width = `${jetFuel}%`;
    } else {
      // === ROCKET FLIGHT MODE (Seamless Ground -> Clouds -> Outer Space!) ===
      const thrusting = ctrl.thrustHeld || ctrl.kbJump;
      const boosting = (ctrl.boostHeld || ctrl.kbBoost) && rocketFuel > 1;
      const braking = ctrl.brakeHeld || ctrl.kbBrake;

      // Right-side drag orbits look around rocket
      rocketCamYawOffset -= dx * 0.0045;
      if (Math.abs(dx) < 0.5) rocketCamYawOffset = THREE.MathUtils.lerp(rocketCamYawOffset, 0, dt * 1.4);

      const alt = rocket.mesh.position.y;
      const inSpace = alt > 215;

      // Steering with left joystick / WASD
      if (!rocketGrounded) {
        rocketYaw -= ctrl.moveX * dt * (inSpace ? 1.85 : 1.55);
        rocketPitch = THREE.MathUtils.clamp(
          rocketPitch - ctrl.moveY * dt * (inSpace ? 1.45 : 1.15),
          -Math.PI * 0.42,
          Math.PI * 0.88
        );
      } else {
        rocketPitch = THREE.MathUtils.lerp(rocketPitch, 0, dt * 6);
      }

      // Compute rocket orientation quaternion (nose points along local +Y; positive rocketPitch tilts nose forward toward -Z)
      eulerTmp.set(-rocketPitch, rocketYaw, -ctrl.moveX * 0.25, 'YXZ');
      rocketQuat.setFromEuler(eulerTmp);
      rocket.mesh.quaternion.slerp(rocketQuat, Math.min(1, dt * 8));

      // Nose direction vector
      forwardVec.set(0, 1, 0).applyQuaternion(rocket.mesh.quaternion).normalize();

      // Apply thrust!
      if (thrusting || boosting) {
        if (rocketGrounded) {
          rocketGrounded = false;
          shakeAmount = 0.7;
          audio.vibrate(40);
          showToast('LIFTOFF! 🚀', 2.0);
        }
        const accel = boosting ? 115 : 54;
        rocketVel.addScaledVector(forwardVec, accel * dt);
        activeThrust = boosting ? 1.0 : 0.78;
        activeBoost = boosting;
        shakeAmount = Math.max(shakeAmount, boosting ? 0.32 : 0.14);

        if (boosting) {
          rocketFuel = Math.max(0, rocketFuel - 20 * dt);
        } else {
          rocketFuel = Math.min(100, rocketFuel + 8 * dt);
        }

        // Exhaust smoke & plasma sparks
        const nozPos = rocket.mesh.position.clone().addScaledVector(forwardVec, -1.2);
        const exhaustColor = boosting ? 0x62f8ff : alt < 24 ? 0xf2e4ff : 0xff7ae0;
        particles.spawn(
          nozPos.x + (Math.random() - 0.5) * 1.1,
          nozPos.y + (Math.random() - 0.5) * 1.1,
          nozPos.z + (Math.random() - 0.5) * 1.1,
          -forwardVec.x * 16 + (Math.random() - 0.5) * 6,
          -forwardVec.y * 16 + (Math.random() - 0.5) * 6,
          -forwardVec.z * 16 + (Math.random() - 0.5) * 6,
          boosting ? 1.35 : 0.95,
          0.55,
          exhaustColor,
          2.1
        );

        // Liftoff dust billowing across launchpad
        if (alt < 12 && Math.random() < 0.9) {
          const ang = Math.random() * Math.PI * 2;
          particles.spawn(
            rocket.mesh.position.x + Math.cos(ang) * 2.5,
            Math.max(0.6, alt - 0.2),
            rocket.mesh.position.z + Math.sin(ang) * 2.5,
            Math.cos(ang) * 12,
            1.5,
            Math.sin(ang) * 12,
            1.6,
            0.9,
            0xe8dcff,
            2.4
          );
        }
      } else {
        rocketFuel = Math.min(100, rocketFuel + 16 * dt);
      }

      // Gentle gravity inside atmospheres; zero-G cruise in deep space!
      if (!inSpace && Math.hypot(rocket.mesh.position.x, rocket.mesh.position.z) < 340) {
        const gScale = 1 - THREE.MathUtils.smoothstep(alt, 130, 215);
        rocketVel.y -= 13.5 * gScale * dt;
      } else {
        // Gentle orbital pull toward nearby landable moons so landing feels intuitive
        for (const b of space.landableBodies) {
          const d = rocket.mesh.position.distanceTo(b.center);
          if (d < b.radius + 55) {
            rocketVel.y -= b.gravity * 0.45 * dt;
          }
        }
      }

      // Retro-brake / hover assist
      if (braking) {
        rocketVel.multiplyScalar(Math.max(0, 1 - dt * 3.8));
      } else {
        // Comfortable arcade space drag
        rocketVel.multiplyScalar(Math.max(0, 1 - dt * (inSpace ? 0.35 : 0.55)));
      }

      // Speed cap
      const maxSpd = boosting || boostCooldown > 0 ? 200 : 122;
      if (rocketVel.length() > maxSpd) rocketVel.setLength(maxSpd);

      // Move rocket
      rocket.mesh.position.addScaledVector(rocketVel, dt);

      // Collide gently with solid gas giant & Aurelia underside sphere so you never clip inside
      for (const sp of space.solidSpheres) {
        if (sp.center === space.aureliaCenter && rocket.mesh.position.y > -10) continue;
        const delta = rocket.mesh.position.clone().sub(sp.center);
        const dist = delta.length();
        if (dist < sp.radius) {
          delta.normalize();
          rocket.mesh.position.copy(sp.center).addScaledVector(delta, sp.radius);
          rocketVel.reflect(delta).multiplyScalar(0.3);
        }
      }

      // Check landing on Aurelia, Sky Islands, Luna-V Moon, or Ember World!
      const surf = querySurface(rocket.mesh.position.x, rocket.mesh.position.y, rocket.mesh.position.z);
      if (surf) {
        currentBody = surf.body;
        if (rocket.mesh.position.y <= surf.y) {
          rocket.mesh.position.y = surf.y;
          if (rocketVel.y < -16) {
            shakeAmount = 0.55;
            audio.vibrate(30);
          }
          if (rocketVel.y < 0) rocketVel.y = 0;
          rocketVel.x *= 0.84;
          rocketVel.z *= 0.84;
          rocketGrounded = !thrusting && !boosting && Math.abs(rocketVel.y) < 1;
          rocketPitch = THREE.MathUtils.lerp(rocketPitch, 0, dt * 8);
        } else {
          rocketGrounded = false;
        }
      } else {
        rocketGrounded = false;
      }

      // Re-entry plasma glow when diving rapidly back through Aurelia's atmosphere
      if (rocket.mesh.position.y > 65 && rocket.mesh.position.y < 215 && rocketVel.y < -22) {
        reentryIntensity = THREE.MathUtils.clamp((-rocketVel.y - 22) / 55, 0, 1);
      }

      // Nova Orbital Station Boost Hoop!
      if (gateCooldown <= 0 && rocket.mesh.position.distanceTo(space.stationPos) < 28) {
        gateCooldown = 3.0;
        boostCooldown = 2.6;
        rocketFuel = 100;
        rocketVel.addScaledVector(forwardVec, 85);
        audio.playBoostGate();
        audio.vibrate(35);
        showToast('⚡ NOVA STATION BOOST!');
      }

      // Biome boost rings: fly through for a fuel refill + surge!
      if (gateCooldown <= 0) {
        for (const br of world.boostRings) {
          if (rocket.mesh.position.distanceTo(br.pos) < 8.5) {
            gateCooldown = 2.5;
            boostCooldown = 2.2;
            rocketFuel = 100;
            rocketVel.addScaledVector(forwardVec, 55);
            audio.playBoostGate();
            audio.vibrate(30);
            showToast('◎ BOOST RING! FUEL REFILLED');
            break;
          }
        }
      }

      // Deep Space Starlight Warp Gate!
      if (gateCooldown <= 0 && rocket.mesh.position.distanceTo(space.gatePos) < 50) {
        gateCooldown = 4.0;
        boostCooldown = 3.2;
        rocketFuel = 100;
        audio.playBoostGate();
        audio.vibrate(50);
        showToast('✦ WARP GATE SURGE! FULL FUEL');
      }

      // Visual polish
      rocket.setThrust(activeThrust, activeBoost, elapsed);
      rocket.setReentry(reentryIntensity);
      rocket.updateLegs(rocketGrounded || (surf && rocket.mesh.position.y - surf.y < 14), dt);

      activeSpeed = rocketVel.length();
      thrustLabel.textContent = rocketGrounded ? 'LAUNCH' : 'THRUST';
      fuelFill.style.width = `${rocketFuel}%`;

      // Show EXIT button only when landed or hovering slow near a surface
      const canExit = rocketGrounded || (surf && rocket.mesh.position.y - surf.y < 8 && activeSpeed < 10);
      exitBtn.classList.toggle('hidden', !canExit);
      if (canExit && actionPressed) setMode('foot');

      // Dynamic smooth chase camera behind rocket (with subtle shake!)
      const camYawTotal = rocketYaw + rocketCamYawOffset;
      const distBack = boosting ? 28 : 22 + Math.min(8, activeSpeed * 0.08);
      rightVec.set(Math.sin(camYawTotal), 0, Math.cos(camYawTotal));
      desiredCam
        .copy(rocket.mesh.position)
        .addScaledVector(rightVec, distBack)
        .addScaledVector(upVec, rocketGrounded ? 8.5 : 5.5 - Math.sin(rocketPitch) * 6.5);
      if (surf && desiredCam.y < surf.y + 2.5) desiredCam.y = surf.y + 2.5;

      camera.position.lerp(desiredCam, Math.min(1, dt * 7.5));
      shakeAmount = Math.max(0, shakeAmount - dt * 1.8);
      if (shakeAmount > 0.01) {
        camera.position.x += (Math.random() - 0.5) * shakeAmount;
        camera.position.y += (Math.random() - 0.5) * shakeAmount;
      }
      lookTarget.copy(rocket.mesh.position).addScaledVector(forwardVec, 8.5);
      camera.lookAt(lookTarget);

      const targetFov = boosting ? 80 : 64 + Math.min(12, activeSpeed * 0.1);
      camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, dt * 5);
      camera.updateProjectionMatrix();
    }

    // === COLLECT STAR RELICS ===
    for (const r of relicsCtrl.relics) {
      if (r.collected) continue;
      if (activePos.distanceTo(r.mesh.position) < r.collectRadius) {
        r.collected = true;
        r.mesh.visible = false;
        collected++;
        updateRelicHUD();
        audio.playCollect();
        audio.vibrate(28);
        showToast(`✦ ${r.zone.toUpperCase()} (${collected}/${relicsCtrl.total})`);
        // Celebratory sparkle burst
        for (let k = 0; k < 14; k++) {
          particles.spawn(
            r.mesh.position.x,
            r.mesh.position.y,
            r.mesh.position.z,
            (Math.random() - 0.5) * 14,
            (Math.random() - 0.5) * 14,
            (Math.random() - 0.5) * 14,
            0.7,
            0.7,
            0xffd978,
            1.2
          );
        }
        if (collected === relicsCtrl.total && !victoryShown) {
          victoryShown = true;
          setTimeout(() => {
            gameState = 'paused';
            victoryEl.classList.remove('hidden');
          }, 800);
        }
      }
    }
  }

  // === DYNAMIC SKY, CLOUDS & ATMOSPHERE TRANSITION ===
  const camY = camera.position.y;
  const atmFactor = 1 - THREE.MathUtils.smoothstep(camY, 88, 225);
  const inCloud = camY >= 46 && camY <= 128 && Math.hypot(camera.position.x, camera.position.z) < 420;

  sky.position.copy(camera.position);
  skyMat.uniforms.uOpacity.value = atmFactor;
  sky.visible = atmFactor > 0.01;

  // Dynamic fog thickens softly right inside the cloud deck, vanishes in space!
  // (Lighter than before so the bigger world stays visible from peaks & orbit)
  if (atmFactor < 0.03) {
    scene.fog.density = 0;
  } else {
    const cloudFogBoost = inCloud ? 0.002 : 0;
    scene.fog.density = atmFactor * (0.00125 + cloudFogBoost);
    scene.fog.color.setHex(inCloud ? 0xc084fc : 0x7a3fd1);
  }

  // Update world, space, relics, particles
  world.update(dt, elapsed, camY);
  space.update(dt, elapsed, camera.position);
  relicsCtrl.update(elapsed, dt);
  particles.update(dt);

  // Adaptive audio
  audio.updateAmbience(activePos.y, activeSpeed, activeThrust, activeBoost, inCloud, reentryIntensity);

  // Speed / Cloud / Re-entry Vignette
  if (reentryIntensity > 0.05) {
    speedVignette.style.background = 'radial-gradient(circle at center, transparent 42%, rgba(255,120,45,0.52) 100%)';
    speedVignette.style.opacity = String(reentryIntensity * 0.9);
  } else if (activeBoost) {
    speedVignette.style.background = 'radial-gradient(circle at center, transparent 48%, rgba(95,246,255,0.34) 100%)';
    speedVignette.style.opacity = '0.85';
  } else if (inCloud && mode === 'rocket') {
    speedVignette.style.background = 'radial-gradient(circle at center, transparent 36%, rgba(240,225,255,0.32) 100%)';
    speedVignette.style.opacity = '0.75';
  } else {
    speedVignette.style.opacity = '0';
  }

  // === UPDATE HUD TELEMETRY & 3D WAYPOINTS ===
  if (gameState === 'playing') {
    const altDisplay = Math.max(0, Math.round(activePos.y));
    altVal.textContent = altDisplay >= 1000 ? `${(altDisplay / 1000).toFixed(1)}km` : `${altDisplay}m`;
    spdVal.textContent = `${Math.round(activeSpeed)}`;

    let zoneText = 'AURELIA';
    let subText = 'SURFACE';
    let dotCol = '#5ef6ff';
    if (currentBody === 'sky-city') {
      zoneText = 'SKY CITY';
      subText = 'FLOATING MEGACITY';
      dotCol = '#ff5fd2';
    } else if (currentBody === 'prism-9' && activePos.distanceTo(space.prismPos) < space.prismRadius + 45) {
      zoneText = 'PRISM-9';
      subText = 'CRYSTAL PLANETOID';
      dotCol = '#ffd470';
    } else if (currentBody === 'luna' && activePos.distanceTo(space.moonPos) < space.moonRadius + 45) {
      zoneText = 'LUNA-V';
      subText = 'LOW GRAVITY MOON';
      dotCol = '#a8e6ff';
    } else if (currentBody === 'ember' && activePos.distanceTo(space.emberPos) < space.emberRadius + 45) {
      zoneText = 'EMBER WORLD';
      subText = 'VOLCANIC PLATEAU';
      dotCol = '#ff9a52';
    } else if (activePos.y > 220) {
      zoneText = 'PURPLE GALAXY';
      subText = 'OUTER SPACE';
      dotCol = '#d88aff';
    } else if (activePos.y > 128) {
      zoneText = 'AURELIA';
      subText = 'STRATOSPHERE';
      dotCol = '#a78bfa';
    } else if (activePos.y > 46) {
      zoneText = 'AURELIA';
      subText = 'CLOUD SEA';
      dotCol = '#f0abfc';
    }
    zoneLabel.textContent = zoneText;
    subzoneLabel.textContent = subText;
    zoneDot.style.background = dotCol;
    zoneDot.style.boxShadow = `0 0 10px ${dotCol}`;

    // Project celestial waypoints onto screen
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (const wp of wpNodes) {
      if (wp.lm.spaceOnly && activePos.y < 140) {
        wp.el.style.display = 'none';
        continue;
      }
      const dist = activePos.distanceTo(wp.lm.pos);
      if (dist < 42) {
        wp.el.style.display = 'none';
        continue;
      }
      projVec.copy(wp.lm.pos).project(camera);
      if (projVec.z > 1) {
        wp.el.style.display = 'none';
        continue;
      }
      const sx = (projVec.x * 0.5 + 0.5) * w;
      const sy = (-projVec.y * 0.5 + 0.5) * h;
      if (sx < 24 || sx > w - 24 || sy < 56 || sy > h - 24) {
        wp.el.style.display = 'none';
        continue;
      }
      wp.el.style.display = 'flex';
      wp.el.style.left = `${sx}px`;
      wp.el.style.top = `${sy}px`;
      const distTxt = dist >= 1000 ? `${(dist / 1000).toFixed(1)}km` : `${Math.round(dist)}m`;
      wp.nameEl.textContent = `${wp.lm.name} · ${distTxt}`;
    }
    if (minimapCtx && (++minimapFrame % 5 === 0)) drawMinimap(activePos);
  } else {
    for (const wp of wpNodes) wp.el.style.display = 'none';
  }

  renderer.render(scene, camera);
}

animate();

// Handle resize & orientation changes cleanly
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
});
