import * as THREE from 'three';
import { createAtmosphereSky, buildHomeWorld, OCEAN_LEVEL, PAD_POS, WORLD_RADIUS, getGroundHeight } from './world.js';
import { buildSpace } from './space.js';
import { createAstronaut, createParticlePool, createRelics, createRocket } from './entities.js';
import { createAudio } from './audio.js';
import { createLivingCity } from './city.js';
import { createControls } from './controls.js';
import { createDistricts } from './districts.js';
import { createWeatherStreakTexture } from './textures.js';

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
const districts = createDistricts(scene);
const relicsCtrl = createRelics(scene, world, space, city, districts);
for (const m of districts.mansions) m._defWall = m.wallMat.color.getHex();

// Rain streaks (weather system): points in a box that follows the camera
const RAIN_COUNT = 900;
const rainPos = new Float32Array(RAIN_COUNT * 3);
for (let i = 0; i < RAIN_COUNT; i++) {
  rainPos[i * 3] = (Math.random() - 0.5) * 80;
  rainPos[i * 3 + 1] = Math.random() * 42;
  rainPos[i * 3 + 2] = (Math.random() - 0.5) * 80;
}
const rainGeo = new THREE.BufferGeometry();
rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
const rainMat = new THREE.PointsMaterial({
  size: 1.7, map: createWeatherStreakTexture(), color: 0xbfe8ff,
  transparent: true, opacity: 0, depthWrite: false, sizeAttenuation: true,
});
const rainPoints = new THREE.Points(rainGeo, rainMat);
rainPoints.frustumCulled = false;
rainPoints.visible = false;
scene.add(rainPoints);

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
const boardLabel = document.getElementById('board-label');
const creditVal = document.getElementById('credit-val');
const fadeEl = document.getElementById('fade');
const customizePanel = document.getElementById('customize-panel');
const settingsPanel = document.getElementById('settings-panel');
const homePanel = document.getElementById('home-panel');
const worldMapEl = document.getElementById('world-map');
const mapCanvas = document.getElementById('map-canvas');
const mapCtx = mapCanvas ? mapCanvas.getContext('2d') : null;

// Create waypoint DOM pips
const wpNodes = [...space.landmarks, ...districts.landmarks].map((lm) => {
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

// === EXPANSION SYSTEMS: credits, saves, settings, homes, elevator, jobs ===
let credits = 0;
function updateCreditHUD() { if (creditVal) creditVal.textContent = String(credits); }
function addCredits(n) { credits += n; updateCreditHUD(); }

const settings = { volume: 0.85, music: true, quality: 'high' };
function applySettings() {
  audio.setVolume(settings.volume);
  audio.setMusic(settings.music);
  const dpr = window.devicePixelRatio || 1;
  renderer.setPixelRatio(settings.quality === 'low' ? 1 : settings.quality === 'med' ? 1.3 : Math.min(dpr, 1.75));
  const shSize = settings.quality === 'low' ? 1024 : settings.quality === 'med' ? 1536 : 2048;
  if (sunLight.shadow.mapSize.x !== shSize) {
    sunLight.shadow.mapSize.set(shSize, shSize);
    if (sunLight.shadow.map) { sunLight.shadow.map.dispose(); sunLight.shadow.map = null; }
  }
  const vol = document.getElementById('vol-slider');
  if (vol) vol.value = String(Math.round(settings.volume * 100));
  const mt = document.getElementById('music-toggle');
  if (mt) mt.textContent = settings.music ? 'MUSIC: ON 🎵' : 'MUSIC: OFF 🔇';
  document.querySelectorAll('.qual-btn').forEach((b) => b.classList.toggle('active', b.dataset.q === settings.quality));
}

const SUIT_COLORS = [0xa855ff, 0x54eaff, 0xff5fa0, 0xffd470, 0x7dff6a, 0xff8a3d, 0x5f8eff, 0xf2e9ff];
const PAINT_COLORS = [0xf2e9ff, 0xff5fa0, 0x2ecbff, 0xffd470, 0x7dff6a, 0xff8a3d, 0xb86eff, 0x35306e];
let suitColor = SUIT_COLORS[0];
let paintColor = PAINT_COLORS[0];
function buildSwatches(elId, colors, current, onPick) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.innerHTML = '';
  for (const c of colors) {
    const b = document.createElement('button');
    b.className = 'swatch' + (c === current ? ' selected' : '');
    b.style.background = '#' + c.toString(16).padStart(6, '0');
    b.addEventListener('click', () => { onPick(c); buildSwatches(elId, colors, c, onPick); });
    el.appendChild(b);
  }
}
function refreshCustomizationUI() {
  buildSwatches('paint-swatches', PAINT_COLORS, paintColor, (c) => { paintColor = c; rocket.setPaint(c); audio.playClick(); saveGame(); });
  buildSwatches('suit-swatches', SUIT_COLORS, suitColor, (c) => { suitColor = c; player.setSuit(c); audio.playClick(); saveGame(); });
}

const SAVE_KEY = 'purple-galaxy-save-v2';
function saveGame() {
  try {
    const data = {
      v: 2,
      credits,
      relics: relicsCtrl.collectedIndexes ? relicsCtrl.collectedIndexes() : [],
      mansions: districts.mansions.map((m) => ({ id: m.id, owned: m.owned, smart: { ...m.smart }, wall: m.wallMat.color.getHex() })),
      suit: suitColor,
      paint: paintColor,
      settings: { ...settings },
      pos: mode === 'foot' ? [player.mesh.position.x, player.mesh.position.y, player.mesh.position.z] : null,
      body: currentBody,
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch (e) { /* storage unavailable */ }
}
function loadSaveData() {
  try {
    const s = localStorage.getItem(SAVE_KEY);
    return s ? JSON.parse(s) : null;
  } catch (e) { return null; }
}
function applySave(d) {
  if (!d) return;
  credits = d.credits || 0;
  updateCreditHUD();
  if (Array.isArray(d.relics)) {
    relicsCtrl.setCollected(d.relics);
    collected = d.relics.length;
    updateRelicHUD();
  }
  if (Array.isArray(d.mansions)) {
    for (const sm of d.mansions) {
      const m = districts.mansionById(sm.id);
      if (!m) continue;
      if (sm.smart) Object.assign(m.smart, sm.smart);
      if (typeof sm.wall === 'number') districts.setMansionWall(m.id, sm.wall);
      districts.setMansionOwned(m.id, !!sm.owned);
      districts.applySmartHome(m);
    }
  }
  if (typeof d.suit === 'number') { suitColor = d.suit; player.setSuit(d.suit); }
  if (typeof d.paint === 'number') { paintColor = d.paint; rocket.setPaint(d.paint); }
  refreshCustomizationUI();
  if (d.settings) Object.assign(settings, d.settings);
  applySettings();
  if (Array.isArray(d.pos) && d.body === 'aurelia') {
    player.mesh.position.set(d.pos[0], d.pos[1], d.pos[2]);
    playerVel.set(0, 0, 0);
    playerGrounded = true;
  }
}
function hardReset() {
  collected = 0;
  victoryShown = false;
  relicsCtrl.reset();
  updateRelicHUD();
  credits = 0;
  updateCreditHUD();
  for (const m of districts.mansions) {
    districts.setMansionOwned(m.id, false);
    Object.assign(m.smart, { lights: true, tv: true, pool: true, garageAuto: true, garageOpen: false, curtains: false, ac: false, music: false, security: true });
    if (m._defWall !== undefined) districts.setMansionWall(m.id, m._defWall);
    districts.applySmartHome(m);
  }
  jobChannel = null;
  elevatorRide = null;
  elevatorHeld = false;
  districts.setElevatorProgress(null);
  try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
  resetToPad();
}
function startPlaying() {
  audio.unlock();
  audio.playClick();
  audio.vibrate(18);
  gameState = 'playing';
  menuEl.classList.add('hidden');
  hudEl.classList.remove('hidden');
  controlsEl.classList.remove('hidden');
}

let prevGameState = null;
function openPanel(el) {
  el.classList.remove('hidden');
  prevGameState = gameState;
  if (gameState === 'playing') gameState = 'paused';
  audio.playClick();
}
function closePanel(el) {
  el.classList.add('hidden');
  audio.playClick();
  if (prevGameState === 'playing' && gameState === 'paused') gameState = 'playing';
  prevGameState = null;
  saveGame();
}

let fading = false;
function fadeScreen(cb) {
  if (fading) { if (cb) cb(); return; }
  fading = true;
  fadeEl.style.opacity = '1';
  setTimeout(() => {
    if (cb) cb();
    fadeEl.style.opacity = '0';
    setTimeout(() => { fading = false; }, 240);
  }, 230);
}

// --- context interactions (elevator, rides, homes, jobs, boards, NPCs) ---
let elevatorRide = null;
let elevatorHeld = false;
let jobChannel = null;
let currentPromptAction = null;
let lastSurf = null;
const terminalFloorY = getGroundHeight(45, -24) + 0.45;

function useRide(r) {
  fadeScreen(() => {
    player.mesh.position.copy(r.destPos);
    playerVel.set(0, 0, 0);
    playerGrounded = true;
  });
  audio.playBoard();
  audio.vibrate(20);
  showToast(`✨ → ${r.destName}`, 2.4);
  saveGame();
}

function startElevator(dir, teleport) {
  const begin = () => {
    districts.setElevatorProgress(dir === 'up' ? 0 : 1);
    const pod = districts.getElevatorPodPos();
    player.mesh.position.set(pod.x, pod.y + districts.elevatorDeckOffset, pod.z);
    playerVel.set(0, 0, 0);
    playerGrounded = true;
    elevatorRide = { dir, t: 0, dur: 12 };
    camYaw = Math.PI;
    camPitch = 0.8;
    showToast(dir === 'up' ? '🛗 CLIMBER ASCENDING TO NOVA STATION…' : '🛗 CLIMBER DESCENDING…', 3);
  };
  audio.playBoard();
  audio.vibrate(25);
  if (teleport) fadeScreen(begin); else begin();
}
function updateElevatorRide(dt) {
  elevatorRide.t += dt;
  const k = Math.min(1, elevatorRide.t / elevatorRide.dur);
  const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  districts.setElevatorProgress(elevatorRide.dir === 'up' ? e : 1 - e);
  const pod = districts.getElevatorPodPos();
  player.mesh.position.set(pod.x, pod.y + districts.elevatorDeckOffset, pod.z);
  playerVel.set(0, 0, 0);
  playerGrounded = true;
  if (Math.random() < 0.25) {
    particles.spawn(pod.x + (Math.random() - 0.5) * 6, pod.y - 5, pod.z + (Math.random() - 0.5) * 6,
      (Math.random() - 0.5) * 2, -3, (Math.random() - 0.5) * 2, 0.6, 0.5, 0xffd470, 1.2);
  }
  if (k >= 1) {
    const wasUp = elevatorRide.dir === 'up';
    elevatorRide = null;
    if (wasUp) {
      elevatorHeld = true;
      showToast('✦ CLIMBER DOCKED AT NOVA STATION — STEP OFF!', 3.4);
      audio.playCollect();
    } else {
      districts.setElevatorProgress(null);
      elevatorHeld = false;
      fadeScreen(() => {
        player.mesh.position.copy(districts.elevatorBasePad);
        playerVel.set(0, 0, 0);
        playerGrounded = true;
      });
      showToast('SPACEPORT REACHED', 2.6);
    }
    saveGame();
  }
}
function elevatorInteraction(pp) {
  if (elevatorRide) return null;
  const pod = districts.getElevatorPodPos();
  const dAxis = Math.hypot(pp.x - 45, pp.z + 40);
  // Terminal pad works anytime (the climber is recalled to the base during the fade)
  if (Math.hypot(pp.x - 45, pp.z + 28) < 2.4 && Math.abs(pp.y - terminalFloorY) < 3.2) {
    return { label: '🛗 RIDE SPACE ELEVATOR → NOVA STATION', action: () => startElevator('up', true) };
  }
  if (pod.y < 20) {
    if (dAxis < 5.5 && pp.y < 13) {
      return { label: '🛗 BOARD THE CLIMBER → NOVA STATION', action: () => startElevator('up', true) };
    }
  }
  if (pod.y > 210 && dAxis < 5 && pp.y > 200) {
    return { label: '🛗 RIDE CLIMBER DOWN ↓ SPACEPORT', action: () => startElevator('down', true) };
  }
  return null;
}

function startJob(j) {
  jobChannel = { spot: j, t: 0 };
  audio.playClick();
  showToast(`💼 WORKING AT ${j.name}… STAY HERE!`, 2.2);
}
function updateJobChannel(dt, pp) {
  if (!jobChannel) return;
  const j = jobChannel.spot;
  const d = Math.hypot(pp.x - j.pos.x, pp.z - j.pos.z);
  if (d > 3.2 || Math.abs(pp.y - j.pos.y) > 4) {
    jobChannel = null;
    showToast('SHIFT INTERRUPTED', 1.8);
    return;
  }
  jobChannel.t += dt;
  if (Math.random() < 0.3) {
    particles.spawn(pp.x, pp.y + 1.4, pp.z, (Math.random() - 0.5) * 2, 2.2, (Math.random() - 0.5) * 2, 0.5, 0.5, 0xffd470, 1.1);
  }
  if (jobChannel.t >= 5) {
    jobChannel = null;
    addCredits(200);
    audio.playCollect();
    audio.vibrate(25);
    showToast(`💼 SHIFT COMPLETE AT ${j.name} — +200 🪙`, 3);
    saveGame();
  }
}

function buyMansion(m) {
  if (credits >= m.price) {
    credits -= m.price;
    updateCreditHUD();
    districts.setMansionOwned(m.id, true);
    audio.playCollect();
    audio.vibrate(40);
    showToast(`🏡 ${m.name.toUpperCase()} IS YOURS! ENTER & FIND THE HOLO PEDESTAL ⌂`, 4);
    for (let i = 0; i < 22; i++) {
      particles.spawn(m.signPos.x, m.baseY + 2, m.signPos.z,
        (Math.random() - 0.5) * 10, Math.random() * 7, (Math.random() - 0.5) * 10, 0.8, 0.8, 0xffd470, 1.3);
    }
    saveGame();
  } else {
    audio.playClick();
    showToast(`NOT ENOUGH CREDITS — ${credits}/${m.price} 🪙 · RELICS +25 · SHIFTS +200`, 3.4);
  }
}

function findInteraction(pp) {
  const el = elevatorInteraction(pp);
  if (el) return el;
  for (const r of districts.rides) {
    if (Math.abs(pp.x - r.pos.x) < 2.4 && Math.abs(pp.z - r.pos.z) < 2.4 && Math.abs(pp.y - r.pos.y) < 3.4) {
      return { label: `✨ RIDE → ${r.destName}`, action: () => useRide(r) };
    }
  }
  for (const m of districts.mansions) {
    if (!m.owned) {
      if (Math.hypot(pp.x - m.signPos.x, pp.z - m.signPos.z) < 4.6 && Math.abs(pp.y - m.baseY) < 4.5) {
        return { label: `🏡 BUY ${m.name.toUpperCase()} — ${m.price} 🪙`, action: () => buyMansion(m) };
      }
    } else if (Math.hypot(pp.x - m.pedestalPos.x, pp.z - m.pedestalPos.z) < 3.4 && Math.abs(pp.y - m.baseY) < 5.5) {
      return { label: `⌂ SMART HOME — ${m.name.toUpperCase()}`, action: () => openHomePanel(m) };
    }
  }
  for (const j of districts.jobSpots) {
    if (Math.hypot(pp.x - j.pos.x, pp.z - j.pos.z) < 3.2 && Math.abs(pp.y - j.pos.y) < 3.5) {
      return { label: `💼 WORK AT ${j.name.toUpperCase()} (+200 🪙)`, action: () => startJob(j) };
    }
  }
  for (const b of districts.infoBoards) {
    if (Math.hypot(pp.x - b.pos.x, pp.z - b.pos.z) < 4.4 && Math.abs(pp.y - b.pos.y) < 4) {
      return { label: `ℹ ${b.title}`, action: () => { showToast(`${b.title} — ${b.body}`, 6); audio.playClick(); } };
    }
  }
  let best = null, bestD = 3.6;
  for (const n of districts.npcs) {
    const dx = pp.x - n.mesh.position.x, dz = pp.z - n.mesh.position.z, dy = pp.y + 1 - n.mesh.position.y;
    const d = Math.hypot(dx, dz) + Math.abs(dy) * 0.5;
    if (d < bestD) { bestD = d; best = n; }
  }
  if (best) {
    return {
      label: `💬 TALK TO ${best.name.toUpperCase()}`,
      action: () => {
        const line = best.lines[best.lineIdx % best.lines.length];
        best.lineIdx++;
        showToast(`💬 ${best.name}: “${line}”`, 4.5);
        audio.playClick();
      },
    };
  }
  return null;
}

// --- mansion smart-home panel ---
let currentHome = null;
const HOME_TOGGLES = [
  ['lights', '💡 Interior Lights'], ['tv', '📺 TV Wall'], ['pool', '🏊 Pool & Lights'],
  ['garageAuto', '🚗 Garage Auto-Door'], ['garageOpen', '⬆ Garage Door Open'],
  ['curtains', '🪟 Curtains Open'], ['ac', '❄ Air Conditioning'],
  ['music', '🎵 Home Music'], ['security', '🛡 Security Strobes'],
];
const WALL_COLORS = [0xf2e9ff, 0xffe9f4, 0x3a4a8e, 0x2ec8b8, 0xff9a3d, 0xff5fa0, 0x54eaff, 0xffd470, 0x7dff6a, 0x8a93b8];
function openHomePanel(m) {
  currentHome = m;
  document.getElementById('home-title').textContent = m.name.toUpperCase();
  buildHomeUI();
  openPanel(homePanel);
}
function buildHomeUI() {
  const m = currentHome;
  if (!m) return;
  const wrap = document.getElementById('home-toggles');
  wrap.innerHTML = '';
  for (const [key, label] of HOME_TOGGLES) {
    const row = document.createElement('div');
    row.className = 'toggle-row';
    const lab = document.createElement('span');
    lab.textContent = label;
    const btn = document.createElement('button');
    btn.className = 'toggle-btn' + (m.smart[key] ? ' on' : '');
    btn.textContent = m.smart[key] ? 'ON' : 'OFF';
    btn.addEventListener('click', () => {
      m.smart[key] = !m.smart[key];
      if (key === 'music') { settings.music = m.smart.music; applySettings(); }
      districts.applySmartHome(m);
      btn.classList.toggle('on', m.smart[key]);
      btn.textContent = m.smart[key] ? 'ON' : 'OFF';
      audio.playClick();
      saveGame();
    });
    row.appendChild(lab);
    row.appendChild(btn);
    wrap.appendChild(row);
  }
  const sw = document.getElementById('wall-swatches');
  sw.innerHTML = '';
  const curWall = m.wallMat.color.getHex();
  for (const c of WALL_COLORS) {
    const b = document.createElement('button');
    b.className = 'swatch' + (c === curWall ? ' selected' : '');
    b.style.background = '#' + c.toString(16).padStart(6, '0');
    b.addEventListener('click', () => { districts.setMansionWall(m.id, c); audio.playClick(); buildHomeUI(); saveGame(); });
    sw.appendChild(b);
  }
}

// --- world map toggle ---
let mapOpen = false;
function toggleMap(force) {
  mapOpen = force !== undefined ? force : !mapOpen;
  worldMapEl.classList.toggle('hidden', !mapOpen);
  if (mapOpen && gameState === 'playing') drawWorldMap(player.mesh.position);
  saveGame();
}
window.addEventListener('keydown', (e) => {
  if (e.code === 'KeyM' && gameState === 'playing') toggleMap();
});

// --- wire up expansion UI buttons ---
document.getElementById('menu-customize-btn').addEventListener('click', () => { refreshCustomizationUI(); openPanel(customizePanel); });
document.getElementById('pause-customize-btn').addEventListener('click', () => { refreshCustomizationUI(); openPanel(customizePanel); });
document.getElementById('menu-settings-btn').addEventListener('click', () => openPanel(settingsPanel));
document.getElementById('pause-settings-btn').addEventListener('click', () => openPanel(settingsPanel));
document.getElementById('customize-close').addEventListener('click', () => closePanel(customizePanel));
document.getElementById('settings-close').addEventListener('click', () => closePanel(settingsPanel));
document.getElementById('home-close').addEventListener('click', () => closePanel(homePanel));
document.getElementById('map-btn').addEventListener('click', () => { if (gameState === 'playing') toggleMap(); });
document.getElementById('map-close').addEventListener('click', () => toggleMap(false));
document.getElementById('vol-slider').addEventListener('input', (e) => { settings.volume = Number(e.target.value) / 100; audio.setVolume(settings.volume); });
document.getElementById('vol-slider').addEventListener('change', () => saveGame());
document.getElementById('music-toggle').addEventListener('click', () => { settings.music = !settings.music; applySettings(); audio.playClick(); saveGame(); });
document.querySelectorAll('.qual-btn').forEach((b) => b.addEventListener('click', () => { settings.quality = b.dataset.q; applySettings(); audio.playClick(); saveGame(); }));
document.getElementById('home-teleport').addEventListener('click', () => {
  const m = currentHome;
  closePanel(homePanel);
  if (!m) return;
  fadeScreen(() => {
    player.mesh.position.copy(m.homeSpawn);
    player.mesh.rotation.y = m.ry + Math.PI;
    playerVel.set(0, 0, 0);
    playerGrounded = true;
    camYaw = Math.PI + m.ry;
    camPitch = 0.3;
  });
  showToast(`⌂ HOME — ${m.name.toUpperCase()}`, 2.4);
});
window.addEventListener('beforeunload', () => saveGame());

applySettings();
refreshCustomizationUI();
updateCreditHUD();
if (loadSaveData()) document.getElementById('continue-btn').classList.remove('hidden');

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
// === WORLD MAP (full-screen overlay, M key) ===
function drawWorldMap(activePos) {
  if (!mapCtx) return;
  const ctx = mapCtx;
  const W = mapCanvas.width, H = mapCanvas.height;
  const range = 950;
  const mx = (wx) => W / 2 + (wx / range) * W;
  const mz = (wz) => H / 2 + (wz / range) * H;
  ctx.clearRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * 0.62);
  g.addColorStop(0, '#2a1270');
  g.addColorStop(1, '#0d0526');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(140,220,255,0.18)';
  ctx.lineWidth = 1;
  for (const rr of [120, 240, 360, 470]) {
    ctx.beginPath(); ctx.arc(W / 2, H / 2, (rr / range) * W, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = '#9ee8ff';
  ctx.font = 'bold 11px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('N', W / 2, 16);
  // Aurelia coast
  ctx.strokeStyle = 'rgba(255,150,225,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(mx(0), mz(0), (WORLD_RADIUS / range) * W, 0, Math.PI * 2); ctx.stroke();
  // Launchpad
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 9px sans-serif';
  ctx.beginPath(); ctx.arc(mx(PAD_POS.x), mz(PAD_POS.z), 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillText('LAUNCHPAD', mx(PAD_POS.x), mz(PAD_POS.z) - 7);
  // Districts
  for (const dc of districts.districtCenters) {
    const x = mx(dc.x), y = mz(dc.z);
    if (x < -40 || x > W + 40 || y < -40 || y > H + 40) continue;
    ctx.globalAlpha = 0.32;
    ctx.fillStyle = dc.color;
    ctx.beginPath(); ctx.arc(x, y, 30, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText(dc.name, x, y - 36);
  }
  // Landmarks
  ctx.font = '9px sans-serif';
  for (const lm of districts.landmarks) {
    const x = mx(lm.pos.x), y = mz(lm.pos.z);
    if (x < -30 || x > W + 30 || y < -30 || y > H + 30) continue;
    ctx.fillStyle = lm.color;
    ctx.beginPath();
    ctx.moveTo(x, y - 4); ctx.lineTo(x + 4, y); ctx.lineTo(x, y + 4); ctx.lineTo(x - 4, y); ctx.closePath(); ctx.fill();
    ctx.fillText(lm.name, x, y - 8);
  }
  // Sky City
  ctx.fillStyle = 'rgba(255,95,210,0.4)';
  ctx.beginPath(); ctx.arc(mx(city.center.x), mz(city.center.z), (city.radius / range) * W, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ff5fd2';
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText('SKY CITY', mx(city.center.x), mz(city.center.z) + 4);
  // Portals
  ctx.strokeStyle = '#ffd470';
  ctx.lineWidth = 1.6;
  for (const pad of teleportPads) {
    ctx.beginPath(); ctx.arc(mx(pad.pos.x), mz(pad.pos.z), 5, 0, Math.PI * 2); ctx.stroke();
  }
  // Uncollected relics (Aurelia only)
  ctx.fillStyle = '#54f0ff';
  for (const r of relicsCtrl.relics) {
    if (r.collected) continue;
    const p = r.mesh.position;
    if (p.y > 215 || Math.abs(p.x) > 480 || Math.abs(p.z) > 480) continue;
    const x = mx(p.x), y = mz(p.z);
    if (x < 0 || x > W || y < 0 || y > H) continue;
    ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
  }
  // Rocket
  if (mode === 'foot') {
    ctx.font = '13px sans-serif';
    ctx.fillText('🚀', mx(rocket.mesh.position.x), mz(rocket.mesh.position.z) + 4);
  }
  // Player arrow
  const pxp = mx(activePos.x), pyp = mz(activePos.z);
  if (pxp > -20 && pxp < W + 20 && pyp > -20 && pyp < H + 20) {
    ctx.save();
    ctx.translate(pxp, pyp);
    let heading = 0;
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
    ctx.moveTo(0, -9); ctx.lineTo(6, 7); ctx.lineTo(-6, 7); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = 'rgba(220,205,255,0.75)';
  ctx.font = '10px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('AURELIA SURFACE MAP — districts, portals & relics', 10, H - 10);
  ctx.textAlign = 'right';
  ctx.fillText(`🪙 ${credits}`, W - 10, H - 10);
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
  hardReset();
  startPlaying();
  document.getElementById('continue-btn').classList.remove('hidden');
  showToast('EXPLORE FREELY! GOLD PORTALS, METRO & RIDES FAST-TRAVEL', 3.4);
});

document.getElementById('continue-btn').addEventListener('click', () => {
  const d = loadSaveData();
  if (d) applySave(d);
  startPlaying();
  showToast('WELCOME BACK, EXPLORER! ✦', 3);
});

document.getElementById('pause-btn').addEventListener('click', () => {
  audio.playClick();
  saveGame();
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
  hardReset();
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
  if (gameState === 'playing' && mode === 'foot' && currentPromptAction) currentPromptAction();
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
  // Check Aurelia home world + floating sky islands + ground districts
  const r = Math.hypot(x, z);
  if (r < WORLD_RADIUS + 60 && y < 262) {
    const h = world.getSurfaceHeight(x, z, y);
    // District interiors / rooftops / domes (refY boost prevents tunnelling on fast falls & rocket dives)
    const refBoost = mode === 'rocket' ? 3.2 : Math.min(2, Math.max(0, -playerVel.y * 0.017));
    const ds = districts.surfaceAt(x, z, y + refBoost);
    if (ds && ds.y >= h) {
      return { y: ds.y, body: 'aurelia', gravity: 19.5, zone: ds.zone, underwater: ds.underwater, kind: ds.kind };
    }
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
let saveTimer = 0;
let mapTimer = 0;
let dayTime = 0.3;
let weatherState = 'clear';
let weatherTimer = 50;
let rainAmt = 0;
let lightning = 0;
let submergedNow = false;
const _fogGrey = new THREE.Color(0x6a5a9e);
const _fogNight = new THREE.Color(0x1a0b33);
const _fogSea = new THREE.Color(0x0a4a66);
const _sunNight = new THREE.Color(0x8fa8ff);
const _sunDay = new THREE.Color(0xfff0d6);
const _sunSet = new THREE.Color(0xff9a52);
const _bgNight = new THREE.Color(0x0d0624);
const _bgDay = new THREE.Color(0x1c0b3d);
const _skyTopNight = new THREE.Color(0x07031f);
const _skyTopDay = new THREE.Color(0x2a1270);
const _skyMidNight = new THREE.Color(0x1c0b44);
const _skyMidDay = new THREE.Color(0x6d34c4);
const _skyHorNight = new THREE.Color(0x3a1a66);
const _skyHorDay = new THREE.Color(0xff8ae0);
const _sunDirTmp = new THREE.Vector3();
const DISTRICT_ZONE_NAMES = {
  central: ['CENTRAL MEGACITY', 'NEO MALL DISTRICT', '#ff5fd2'],
  residential: ['PALM RESIDENTIAL', 'MANSIONS & PARKS', '#7dff6a'],
  industrial: ['INDUSTRIAL PARK', 'ORBITAL WORKS', '#ff9a3d'],
  waterfront: ['WATERFRONT MARINA', 'PIER & LIGHTHOUSE', '#35d5ff'],
  mountain: ['MOUNTAIN RESORT', 'SUMMIT LODGE', '#9feaff'],
  spaceport: ['ORBITAL SPACEPORT', 'SPACE ELEVATOR', '#ffd470'],
  underwater: ['NEPTUNE DOMES', 'UNDERWATER CITY', '#35d5ff'],
  aurelia: ['AURELIA', 'SURFACE', '#5ef6ff'],
};

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  elapsed += dt;
  city.update(elapsed, dt);
  districts.update(dt, elapsed, player.mesh.position);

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
    // Cinematic world tour: cycle through district establishing shots
    const shots = districts.cinematicShots;
    if (shots && shots.length) {
      let total = 0;
      for (const s of shots) total += s.dur;
      let tt = elapsed % total;
      let shot = shots[0];
      for (const s of shots) { if (tt < s.dur) { shot = s; break; } tt -= s.dur; }
      const k0 = Math.min(1, Math.max(0, tt / shot.dur));
      const k = k0 * k0 * (3 - 2 * k0);
      camera.position.lerpVectors(shot.a, shot.b, k);
      camera.position.y += Math.sin(elapsed * 0.5) * 0.6;
      lookTarget.lerpVectors(shot.la, shot.lb, k);
      camera.lookAt(lookTarget);
    } else {
      const ang = elapsed * 0.16 + 0.6;
      camera.position.set(
        PAD_POS.x + Math.sin(ang) * 26,
        9.5 + Math.sin(elapsed * 0.4) * 1.4,
        PAD_POS.z + Math.cos(ang) * 28
      );
      camera.lookAt(PAD_POS.x, 6.2, PAD_POS.z);
    }
    rocket.updateLegs(true, dt);
    rocket.setThrust(0, false, elapsed);
    player.animateWalk(0, false, elapsed);
  } else if (gameState === 'playing') {
    boostCooldown = Math.max(0, boostCooldown - dt);
    gateCooldown = Math.max(0, gateCooldown - dt);
    teleportCooldown = Math.max(0, teleportCooldown - dt);
    saveTimer += dt;
    if (saveTimer > 12) { saveTimer = 0; saveGame(); }

    if (mode === 'foot') {
      // Camera drag look
      camYaw -= dx * 0.0055;
      camPitch = THREE.MathUtils.clamp(camPitch + dy * 0.0042, -0.25, 1.15);

      const moveLen = Math.hypot(ctrl.moveX, ctrl.moveY);
      const speed = (ctrl.sprintHeld ? 21 : 13) * Math.min(1, moveLen);

      if (moveLen > 0.06 && !elevatorRide) {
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
        districts.resolvePosition(player.mesh.position, 0.45, 1.8);

        const targetAngle = Math.atan2(vx, vz);
        let diff = targetAngle - player.mesh.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        player.mesh.rotation.y += diff * Math.min(1, dt * 12);
      }

      // Check surface under player
      const surf = querySurface(player.mesh.position.x, player.mesh.position.y, player.mesh.position.z);
      const gravity = surf ? surf.gravity : 4.8;
      if (surf) { currentBody = surf.body; lastSurf = surf; }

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
      if (!elevatorRide && jumpPressed && playerGrounded) {
        playerVel.y = currentBody === 'aurelia' ? 11.2 : 8.5;
        playerGrounded = false;
        audio.playJump();
        audio.vibrate(12);
      } else if (!elevatorRide && wantsJump && !playerGrounded && jetFuel > 1) {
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

      if (!elevatorRide) {
        playerVel.y -= gravity * dt;
        player.mesh.position.y += playerVel.y * dt;
      }

      const floorY = surf ? surf.y : OCEAN_LEVEL;
      if (elevatorRide) {
        playerGrounded = true;
      } else if (player.mesh.position.y <= floorY && playerVel.y <= 0.5) {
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

      // Context interaction prompt (rocket / elevator / rides / homes / jobs / NPCs)
      let promptLabel = null;
      let promptAction = null;
      if (elevatorRide) {
        promptLabel = '🛗 SPACE ELEVATOR — CLIMBING…';
      } else if (jobChannel) {
        promptLabel = '💼 WORKING… STAY HERE!';
      } else if (playerGrounded) {
        const pp = player.mesh.position;
        if (pp.distanceTo(rocket.mesh.position) < 10.5) {
          promptLabel = 'BOARD ROCKET';
          promptAction = () => setMode('rocket');
        } else {
          const hit = findInteraction(pp);
          if (hit) { promptLabel = hit.label; promptAction = hit.action; }
        }
      }
      if (boardLabel) boardLabel.textContent = promptLabel || 'BOARD ROCKET';
      actionPrompt.classList.toggle('hidden', !promptLabel);
      currentPromptAction = promptAction;
      if (promptAction && actionPressed) promptAction();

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
        lastSurf = surf;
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
        addCredits(25);
        saveGame();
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

  // === DAY / NIGHT CYCLE + WEATHER + UNDERWATER FOG ===
  dayTime = (dayTime + dt / 540) % 1;
  const sunAng = dayTime * Math.PI * 2;
  const sunElev = Math.sin(sunAng);
  const dayF = THREE.MathUtils.smoothstep(sunElev, -0.08, 0.3);
  const nightF = 1 - dayF;
  weatherTimer -= dt;
  if (weatherTimer <= 0) {
    const wr = Math.random();
    weatherState = wr < 0.45 ? 'clear' : wr < 0.75 ? 'cloudy' : 'rain';
    weatherTimer = weatherState === 'rain' ? 35 + Math.random() * 30 : 45 + Math.random() * 55;
  }
  const rainTarget = weatherState === 'rain' ? 1 : 0;
  rainAmt += (rainTarget - rainAmt) * Math.min(1, dt * 0.6);
  if (rainAmt > 0.02 && activePos.y < 215) {
    rainPoints.visible = true;
    rainPoints.position.set(camera.position.x, camera.position.y - 8, camera.position.z);
    rainMat.opacity = rainAmt * 0.55;
    const rp = rainGeo.attributes.position.array;
    for (let i = 0; i < RAIN_COUNT; i++) {
      rp[i * 3 + 1] -= dt * 34;
      if (rp[i * 3 + 1] < 0) rp[i * 3 + 1] += 42;
    }
    rainGeo.attributes.position.needsUpdate = true;
    scene.fog.density *= 1 + rainAmt * 1.3;
    scene.fog.color.lerp(_fogGrey, rainAmt * 0.4);
    if (rainAmt > 0.5 && Math.random() < dt * 0.05) { lightning = 1; audio.playThunder(); }
  } else {
    rainPoints.visible = false;
  }
  lightning = Math.max(0, lightning - dt * 2.6);
  sunLight.position.set(
    activePos.x + Math.cos(sunAng) * 120,
    activePos.y + 28 + Math.max(0.1, sunElev) * 115,
    activePos.z - 80
  );
  sunLight.intensity = (0.32 + dayF * 2.6) * (1 - rainAmt * 0.4) + lightning * 2.6;
  sunLight.color.lerpColors(_sunNight, _sunDay, dayF);
  const sunsetBand = Math.max(0, 1 - Math.abs(sunElev) / 0.22) * (sunElev > -0.25 ? 1 : 0);
  if (sunsetBand > 0) sunLight.color.lerp(_sunSet, sunsetBand * 0.55);
  hemiLight.intensity = (0.5 + dayF * 1.45) * (1 - rainAmt * 0.18) + lightning * 1.1;
  scene.background.lerpColors(_bgNight, _bgDay, dayF);
  if (skyMat.uniforms.uTopColor) {
    skyMat.uniforms.uTopColor.value.lerpColors(_skyTopNight, _skyTopDay, dayF);
    skyMat.uniforms.uMidColor.value.lerpColors(_skyMidNight, _skyMidDay, dayF);
    skyMat.uniforms.uHorizonColor.value.lerpColors(_skyHorNight, _skyHorDay, dayF);
    _sunDirTmp.set(sunLight.position.x - activePos.x, sunLight.position.y - activePos.y, sunLight.position.z - activePos.z).normalize();
    skyMat.uniforms.uSunDir.value.copy(_sunDirTmp);
  }
  if (atmFactor > 0.03) {
    scene.fog.color.lerp(_fogNight, nightF * 0.55);
    scene.fog.density *= 1 + nightF * 0.25;
  }
  // Underwater volume on the open seabed (dome interiors are air-filled pockets)
  submergedNow = currentBody === 'aurelia' && activePos.y < OCEAN_LEVEL - 1 && !(lastSurf && lastSurf.zone === 'underwater');
  if (submergedNow && atmFactor > 0.03) {
    const kk = Math.min(1, dt * 2.2);
    scene.fog.density += (0.03 - scene.fog.density) * kk;
    scene.fog.color.lerp(_fogSea, kk);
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
  } else if (submergedNow) {
    speedVignette.style.background = 'radial-gradient(circle at center, transparent 40%, rgba(10,90,140,0.55) 100%)';
    speedVignette.style.opacity = '0.85';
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
    const ZN = lastSurf && currentBody === 'aurelia' && activePos.y < 215 ? DISTRICT_ZONE_NAMES[lastSurf.zone] : null;
    if (ZN) {
      zoneText = ZN[0]; subText = ZN[1]; dotCol = ZN[2];
    } else if (currentBody === 'sky-city') {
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
    if (mapOpen) {
      mapTimer -= dt;
      if (mapTimer <= 0) { drawWorldMap(activePos); mapTimer = 0.2; }
    }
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
