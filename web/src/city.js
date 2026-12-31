import * as THREE from 'three';
import { getGroundHeight } from './world.js';

// A compact procedural city designed to run without external assets.
export function createLivingCity(scene) {
  const root = new THREE.Group();
  scene.add(root);
  const center = new THREE.Vector3(82, 0, 72);
  const baseY = getGroundHeight(center.x, center.z);
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x171b2d, roughness: 0.82 });
  const laneMat = new THREE.MeshBasicMaterial({ color: 0x5ef6ff });
  const glassMats = [0x263d66, 0x344b78, 0x28365a, 0x4b386e].map(c =>
    new THREE.MeshPhysicalMaterial({ color: c, metalness: 0.58, roughness: 0.24, clearcoat: 0.8 })
  );
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x9a70ff, emissive: 0x482080, emissiveIntensity: 0.65, metalness: 0.65 });
  const windowMat = new THREE.MeshBasicMaterial({ color: 0x7cecff });
  const ground = new THREE.Mesh(new THREE.CylinderGeometry(48, 52, 1.2, 48), new THREE.MeshStandardMaterial({ color: 0x34334f, roughness: 0.9 }));
  ground.position.set(center.x, baseY - 0.55, center.z);
  ground.receiveShadow = true;
  root.add(ground);

  // Four broad streets and a central plaza.
  const road = new THREE.Mesh(new THREE.CircleGeometry(43, 48), roadMat);
  road.rotation.x = -Math.PI / 2;
  road.position.set(center.x, baseY + 0.08, center.z);
  root.add(road);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 76), laneMat);
    line.position.set(center.x + Math.cos(a) * 0.3, baseY + 0.12, center.z);
    line.rotation.y = a;
    root.add(line);
  }
  const plaza = new THREE.Mesh(new THREE.CylinderGeometry(10, 10, 0.35, 32), new THREE.MeshStandardMaterial({ color: 0x55516f, metalness: 0.35, roughness: 0.48 }));
  plaza.position.set(center.x, baseY + 0.55, center.z);
  root.add(plaza);
  const fountain = new THREE.Mesh(new THREE.TorusGeometry(6.2, 0.24, 8, 40), laneMat);
  fountain.rotation.x = Math.PI / 2;
  fountain.position.set(center.x, baseY + 1, center.z);
  root.add(fountain);

  // Distinct towers with lit windows and rooftop beacons.
  const buildings = [];
  for (let i = 0; i < 22; i++) {
    const angle = i * 2.399;
    const radius = 17 + (i % 4) * 5.3;
    const x = center.x + Math.cos(angle) * radius;
    const z = center.z + Math.sin(angle) * radius;
    const h = 8 + (i % 6) * 3.8;
    const w = 4.4 + (i % 3) * 1.4;
    const building = new THREE.Group();
    building.position.set(x, baseY + 0.2, z);
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), glassMats[i % glassMats.length]);
    body.position.y = h / 2;
    body.castShadow = true; body.receiveShadow = true;
    building.add(body);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 0.35, w + 0.35), trimMat);
    roof.position.y = h + 0.12;
    building.add(roof);
    for (let level = 1; level < Math.floor(h / 2.8); level++) {
      for (const side of [-1, 1]) {
        const pane = new THREE.Mesh(new THREE.BoxGeometry(w * 0.27, 0.72, 0.06), windowMat);
        pane.position.set(side * w * 0.25, level * 2.7, w / 2 + 0.035);
        building.add(pane);
      }
    }
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), laneMat);
    beacon.position.y = h + 0.7;
    building.add(beacon);
    root.add(building);
    buildings.push(building);
  }

  // Stylized citizens with separate head/body/limbs and independent walking routes.
  const citizens = [];
  const skinMats = [0xd69a78, 0x8c604f, 0xe0b18e].map(color => new THREE.MeshStandardMaterial({ color, roughness: 0.8 }));
  const clothes = [0x55c9df, 0xb66cff, 0xf0b85b, 0x64c58a].map(color => new THREE.MeshStandardMaterial({ color, roughness: 0.7 }));
  for (let i = 0; i < 14; i++) {
    const person = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.72, 4, 8), clothes[i % clothes.length]);
    body.position.y = 1.05; body.castShadow = true; person.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), skinMats[i % skinMats.length]);
    head.position.y = 1.88; person.add(head);
    const legs = [];
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.42, 3, 6), clothes[(i + 1) % clothes.length]);
      leg.position.set(side * 0.2, 0.35, 0); person.add(leg); legs.push(leg);
    }
    const start = i / 14 * Math.PI * 2;
    citizens.push({ mesh: person, angle: start, radius: 12 + (i % 3) * 4, speed: (i % 2 ? 1 : -1) * (0.12 + (i % 4) * 0.025), legs });
    root.add(person);
  }

  // Small autonomous air taxis circle the skyline on separate flight lanes.
  const taxis = [];
  const taxiColors = [0x56d9ff, 0xff7bd5, 0xb6ff83, 0xffc56a];
  for (let i = 0; i < 6; i++) {
    const taxi = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.7, 1.65), new THREE.MeshStandardMaterial({ color: taxiColors[i % taxiColors.length], metalness: 0.65, roughness: 0.28 }));
    hull.castShadow = true; taxi.add(hull);
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.48, 1.25), new THREE.MeshPhysicalMaterial({ color: 0x9ceeff, metalness: 0.35, roughness: 0.12, transparent: true, opacity: 0.78 }));
    canopy.position.y = 0.52; taxi.add(canopy);
    for (const side of [-1, 1]) {
      const thruster = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.65, 10), trimMat);
      thruster.rotation.z = Math.PI / 2;
      thruster.position.set(side * 1.65, -0.08, 0);
      taxi.add(thruster);
    }
    taxis.push({ mesh: taxi, phase: i / 6 * Math.PI * 2, radius: 28 + (i % 3) * 5, speed: 0.12 + (i % 3) * 0.025, height: 13 + (i % 3) * 4 });
    root.add(taxi);
  }

  return {
    update(time, dt) {
      for (const c of citizens) {
        c.angle += c.speed * dt / c.radius;
        const x = center.x + Math.cos(c.angle) * c.radius;
        const z = center.z + Math.sin(c.angle) * c.radius;
        c.mesh.position.set(x, baseY + 0.9, z);
        c.mesh.rotation.y = -c.angle + Math.PI / 2;
        c.legs[0].rotation.x = Math.sin(time * 5 + c.angle) * 0.55;
        c.legs[1].rotation.x = -c.legs[0].rotation.x;
      }
      for (const t of taxis) {
        const a = t.phase + time * t.speed;
        t.mesh.position.set(center.x + Math.cos(a) * t.radius, baseY + t.height + Math.sin(time * 1.7 + t.phase) * 1.1, center.z + Math.sin(a) * t.radius);
        t.mesh.rotation.y = -a;
        t.mesh.rotation.z = Math.sin(time * 1.7 + t.phase) * 0.035;
      }
      fountain.rotation.z = time * 0.35;
    }
  };
}
