import * as THREE from 'three';

function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function createGlowTexture(innerColor = 'rgba(255,255,255,1)', midColor = 'rgba(180,120,255,0.45)') {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, innerColor);
  g.addColorStop(0.35, midColor);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createSoftCloudTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const rand = seeded(42);
  for (let i = 0; i < 18; i++) {
    const x = 60 + rand() * 136;
    const y = 76 + rand() * 104;
    const r = 36 + rand() * 48;
    const g = ctx.createRadialGradient(x, y, r * 0.1, x, y, r);
    g.addColorStop(0, 'rgba(255,245,255,0.42)');
    g.addColorStop(0.6, 'rgba(225,205,255,0.18)');
    g.addColorStop(1, 'rgba(190,160,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createLaunchpadTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  const cx = 256;
  const cy = 256;

  // Base metallic concrete
  ctx.fillStyle = '#2c2548';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle tile grid
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 512; i += 32) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
  }

  // Outer hazard ring
  ctx.beginPath();
  ctx.arc(cx, cy, 224, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffcb6b';
  ctx.lineWidth = 20;
  ctx.setLineDash([28, 18]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Inner dark deck
  ctx.beginPath();
  ctx.arc(cx, cy, 198, 0, Math.PI * 2);
  ctx.fillStyle = '#1f1a37';
  ctx.fill();

  // Glowing cyan ring
  ctx.beginPath();
  ctx.arc(cx, cy, 152, 0, Math.PI * 2);
  ctx.strokeStyle = '#52f0ff';
  ctx.lineWidth = 8;
  ctx.stroke();

  // Purple core ring
  ctx.beginPath();
  ctx.arc(cx, cy, 92, 0, Math.PI * 2);
  ctx.strokeStyle = '#c57aff';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Crosshair markings
  ctx.strokeStyle = 'rgba(130, 240, 255, 0.55)';
  ctx.lineWidth = 4;
  for (let a = 0; a < 4; a++) {
    const ang = (a * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * 44, cy + Math.sin(ang) * 44);
    ctx.lineTo(cx + Math.cos(ang) * 190, cy + Math.sin(ang) * 190);
    ctx.stroke();
  }

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function createTerrainDetailTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const rand = seeded(101);
  ctx.fillStyle = '#e8e4f5';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1600; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const r = 1 + rand() * 4;
    const v = 200 + Math.floor(rand() * 55);
    ctx.fillStyle = `rgba(${v},${v - 10},${Math.min(255, v + 12)},0.25)`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(22, 22);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createNebulaTexture() {
  const c = makeCanvas(1024, 512);
  const ctx = c.getContext('2d');
  const rand = seeded(777);

  // Deep cosmic purple-black gradient
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#090418');
  bg.addColorStop(0.5, '#160930');
  bg.addColorStop(1, '#070312');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 512);

  // Diagonal Milky-Way / Purple Galaxy band
  ctx.save();
  ctx.translate(512, 256);
  ctx.rotate(-0.28);
  const band = ctx.createLinearGradient(0, -140, 0, 140);
  band.addColorStop(0, 'rgba(90, 20, 160, 0)');
  band.addColorStop(0.35, 'rgba(130, 50, 210, 0.28)');
  band.addColorStop(0.5, 'rgba(200, 95, 255, 0.36)');
  band.addColorStop(0.65, 'rgba(70, 150, 240, 0.22)');
  band.addColorStop(1, 'rgba(40, 10, 90, 0)');
  ctx.fillStyle = band;
  ctx.fillRect(-700, -160, 1400, 320);
  ctx.restore();

  // Colorful nebula clouds
  const colors = [
    'rgba(182, 72, 255, 0.20)',
    'rgba(255, 88, 196, 0.16)',
    'rgba(66, 214, 255, 0.14)',
    'rgba(120, 82, 255, 0.20)',
    'rgba(255, 192, 110, 0.08)',
  ];
  for (let i = 0; i < 65; i++) {
    const x = rand() * 1024;
    const y = rand() * 512;
    const r = 45 + rand() * 120;
    const col = colors[Math.floor(rand() * colors.length)];
    const g = ctx.createRadialGradient(x, y, 4, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle baked star dust
  for (let i = 0; i < 900; i++) {
    const x = rand() * 1024;
    const y = rand() * 512;
    const s = rand() < 0.9 ? 1 : 2;
    ctx.fillStyle = `rgba(255,245,255,${0.25 + rand() * 0.7})`;
    ctx.fillRect(x, y, s, s);
  }

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createGasGiantTexture() {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');
  const rand = seeded(2025);

  const palette = ['#2d1358', '#5f2b9c', '#9b48db', '#d978f7', '#6a58e8', '#3c1e74', '#f2a7ff', '#4e247d'];
  for (let y = 0; y < 256; y++) {
    const t = y / 256;
    const idx = Math.floor(Math.abs(Math.sin(t * Math.PI * 7 + Math.sin(t * 14) * 0.5)) * palette.length) % palette.length;
    ctx.fillStyle = palette[idx];
    ctx.fillRect(0, y, 512, 2);
  }

  // Swirling storm bands
  for (let i = 0; i < 90; i++) {
    const y = rand() * 256;
    const h = 2 + rand() * 10;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 200, 255, 0.16)' : 'rgba(25, 8, 60, 0.22)';
    ctx.fillRect(0, y, 512, h);
  }

  // Great violet storm eye
  const sx = 310;
  const sy = 148;
  const sg = ctx.createRadialGradient(sx, sy, 4, sx, sy, 38);
  sg.addColorStop(0, 'rgba(255, 196, 120, 0.8)');
  sg.addColorStop(0.5, 'rgba(235, 92, 210, 0.65)');
  sg.addColorStop(1, 'rgba(130, 50, 200, 0)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.ellipse(sx, sy, 42, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPlanetRingTexture() {
  const c = makeCanvas(512, 64);
  const ctx = c.getContext('2d');
  const rand = seeded(88);
  for (let x = 0; x < 512; x++) {
    const u = x / 512;
    const edgeFade = Math.sin(u * Math.PI);
    const gap = Math.abs(u - 0.62) < 0.045 || Math.abs(u - 0.34) < 0.025 ? 0.08 : 1;
    const alpha = Math.max(0, edgeFade * gap * (0.35 + Math.sin(u * 68) * 0.2 + rand() * 0.25));
    const r = Math.floor(175 + u * 75);
    const g = Math.floor(125 + Math.sin(u * 14) * 55 + 40);
    const b = 255;
    ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
    ctx.fillRect(x, 0, 1, 64);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMoonTexture() {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');
  const rand = seeded(555);
  ctx.fillStyle = '#9aa0c8';
  ctx.fillRect(0, 0, 512, 256);

  for (let i = 0; i < 65; i++) {
    const x = rand() * 512;
    const y = rand() * 256;
    const r = 6 + rand() * 28;
    ctx.fillStyle = rand() > 0.4 ? 'rgba(65, 68, 108, 0.36)' : 'rgba(205, 212, 248, 0.28)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(235, 240, 255, 0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createEmberTexture() {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');
  const rand = seeded(303);
  ctx.fillStyle = '#33161f';
  ctx.fillRect(0, 0, 512, 256);

  // Dark volcanic patches
  for (let i = 0; i < 90; i++) {
    const x = rand() * 512;
    const y = rand() * 256;
    const r = 10 + rand() * 35;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(85, 28, 30, 0.5)' : 'rgba(25, 10, 18, 0.5)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Glowing lava rivers
  ctx.strokeStyle = 'rgba(255, 130, 48, 0.85)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 16; i++) {
    let x = rand() * 512;
    let y = rand() * 256;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 10; s++) {
      x += (rand() - 0.5) * 60;
      y += (rand() - 0.5) * 30;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createAureliaGlobeTexture() {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');
  const rand = seeded(1234);

  // Deep luminous violet ocean
  const bg = ctx.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0, '#44358a');
  bg.addColorStop(0.5, '#1d3268');
  bg.addColorStop(1, '#322066');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);

  // Alien purple-teal continents
  for (let i = 0; i < 34; i++) {
    const x = rand() * 512;
    const y = 30 + rand() * 196;
    const rx = 18 + rand() * 52;
    const ry = 10 + rand() * 28;
    const g = ctx.createRadialGradient(x, y, 2, x, y, rx);
    g.addColorStop(0, rand() > 0.35 ? '#7c4fd6' : '#3ed6c5');
    g.addColorStop(0.7, '#513199');
    g.addColorStop(1, 'rgba(81,49,153,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Swirling white-lavender cloud ribbons
  for (let i = 0; i < 40; i++) {
    const x = rand() * 512;
    const y = rand() * 256;
    ctx.fillStyle = 'rgba(240, 232, 255, 0.25)';
    ctx.beginPath();
    ctx.ellipse(x, y, 24 + rand() * 56, 4 + rand() * 8, (rand() - 0.5) * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
