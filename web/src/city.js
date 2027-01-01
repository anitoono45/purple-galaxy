import * as THREE from 'three';
import { getGroundHeight } from './world.js';
import { createCityDeckTexture } from './textures.js';

// Floating megacity district in the north-east sky (visible from the launchpad!).
// Geometry is procedural and fully offline.
export function createLivingCity(scene) {
  const root = new THREE.Group();
  scene.add(root);
  const center = new THREE.Vector3(152, getGroundHeight(152, -88) + 36, -88);
  const radius = 80;
  const top = center.y;
  const solid = [];
  const mat = (color, metalness=0.45, roughness=0.32, emissive=0) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness, emissive, emissiveIntensity: emissive ? 0.65 : 0 });
  const deckMat = new THREE.MeshStandardMaterial({ map: createCityDeckTexture(), color: 0xbfd4ff, metalness: 0.55, roughness: 0.38, emissive: 0x1a1040, emissiveIntensity: 0.5 });
  const deckSideMat = mat(0x2a3c66,0.72,0.38);
  const dark = mat(0x101b2d,0.65,0.3);
  const cyan = new THREE.MeshBasicMaterial({color:0x54eaff});
  const gold = new THREE.MeshBasicMaterial({color:0xffc66d});
  const neonCols = [0x54eaff,0xff5fd2,0xffd470,0x7dff6a,0xff8a5c,0xb86eff].map(c=>new THREE.MeshBasicMaterial({color:c}));
  const glass = [0x3d7ab8,0x8a4fe0,0x2ec8b8,0xc44dff,0xe8973d,0x3a5f9e].map(c=>new THREE.MeshPhysicalMaterial({color:c,metalness:0.55,roughness:0.18,clearcoat:1,emissive:c,emissiveIntensity:0.12}));
  const trim = mat(0x6b8fb5,0.8,0.22,0x164a70);

  // Suspended megastructure: layered underside, broad walkable deck and glowing rim.
  const underside = new THREE.Mesh(new THREE.CylinderGeometry(radius*0.86,radius*0.66,18,64,4),dark);
  underside.position.set(center.x,top-10,center.z); underside.castShadow=true; root.add(underside);
  const deck = new THREE.Mesh(new THREE.CylinderGeometry(radius,radius*0.98,2.4,64),[deckSideMat,deckMat,deckSideMat]);
  deck.position.set(center.x,top,center.z); deck.receiveShadow=true; deck.castShadow=true; root.add(deck);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(radius-0.5,0.75,10,96),cyan);
  rim.rotation.x=Math.PI/2; rim.position.set(center.x,top+0.8,center.z); root.add(rim);
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    const pylon=new THREE.Mesh(new THREE.CylinderGeometry(0.55,1.4,17,8),trim);
    pylon.position.set(center.x+Math.cos(a)*radius*0.73,top-10,center.z+Math.sin(a)*radius*0.73);
    root.add(pylon);
  }

  // Roads and plaza.
  const road=new THREE.Mesh(new THREE.RingGeometry(22,27,64),dark);
  road.rotation.x=-Math.PI/2; road.position.set(center.x,top+1.25,center.z); root.add(road);
  const plaza=new THREE.Mesh(new THREE.CylinderGeometry(13,13,0.35,48),mat(0x3b536a,0.6,0.35));
  plaza.position.set(center.x,top+1.45,center.z); root.add(plaza);
  const plazaRing=new THREE.Mesh(new THREE.TorusGeometry(10,0.22,8,48),cyan);
  plazaRing.rotation.x=Math.PI/2; plazaRing.position.set(center.x,top+1.7,center.z); root.add(plazaRing);

  // Towers have solid collision volumes. Doorways are marked entrances, not fake walk-through holes.
  const buildings=[];
  for(let i=0;i<46;i++){
    const a=i*2.399;
    const r=16+((i*7)%9)*6.2;
    const x=center.x+Math.cos(a)*r, z=center.z+Math.sin(a)*r;
    const h=19+(i%7)*8.5, w=5.2+(i%3)*1.8, d=5.2+(i%2)*1.6;
    const neon = neonCols[i % neonCols.length];
    const b=new THREE.Group(); b.position.set(x,top+1.2,z);
    const body=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),glass[i%glass.length]);
    body.position.y=h/2; body.castShadow=true; body.receiveShadow=true; b.add(body);
    const crown=new THREE.Mesh(new THREE.BoxGeometry(w+1,0.7,d+1),trim);
    crown.position.y=h+0.35; b.add(crown);
    for(let level=1;level<h/3;level++){
      const band=new THREE.Mesh(new THREE.BoxGeometry(w+0.08,0.12,d+0.08),neon);
      band.position.y=level*3; b.add(band);
    }
    // Vertical neon sign on every third tower
    if(i%3===0){
      const sign=new THREE.Mesh(new THREE.BoxGeometry(0.5,h*0.55,0.18),neonCols[(i+2)%neonCols.length]);
      sign.position.set(w/2+0.35,h*0.55,d/2+0.15); b.add(sign);
    }
    const door=new THREE.Mesh(new THREE.BoxGeometry(1.9,3.1,0.16),new THREE.MeshPhysicalMaterial({color:0x3bd9f4,metalness:0.5,roughness:0.18,transparent:true,opacity:0.72}));
    door.position.set(0,1.55,d/2+0.1); b.add(door);
    const lintel=new THREE.Mesh(new THREE.BoxGeometry(2.3,0.2,0.35),gold);
    lintel.position.set(0,3.25,d/2+0.12); b.add(lintel);
    const beacon=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,Math.max(4,h*0.18),8),cyan);
    beacon.position.y=h+2.8; b.add(beacon);
    root.add(b); buildings.push({x,z,w,d,h});
    solid.push({x,z,rx:w/2+1.0,rz:d/2+1.0});
  }

  // Aerial terminal with a visible open hangar mouth.
  const hangar=new THREE.Group();
  const hx=center.x+radius*0.76, hz=center.z-2;
  hangar.position.set(hx,top+1.2,hz);
  const hangarMat=mat(0x1a2c40,0.75,0.27);
  const left=new THREE.Mesh(new THREE.BoxGeometry(2.2,9,15),hangarMat); left.position.set(-6,4.5,0); hangar.add(left);
  const right=new THREE.Mesh(new THREE.BoxGeometry(2.2,9,15),hangarMat); right.position.set(6,4.5,0); hangar.add(right);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(14,1.4,15),trim); roof.position.y=9; hangar.add(roof);
  const back=new THREE.Mesh(new THREE.BoxGeometry(14,9,1),dark); back.position.z=-7; back.position.y=4.5; hangar.add(back);
  const portal=new THREE.Mesh(new THREE.BoxGeometry(10,7.4,0.12),new THREE.MeshBasicMaterial({color:0x39dfff,transparent:true,opacity:0.18}));
  portal.position.set(0,4,7.6); hangar.add(portal); root.add(hangar);

  // Plaza fountain (pulses in update)
  const fountainWater = new THREE.Mesh(new THREE.CylinderGeometry(4.4,4.4,0.5,24), new THREE.MeshBasicMaterial({color:0x54eaff,transparent:true,opacity:0.8}));
  fountainWater.position.set(center.x, top+1.85, center.z); root.add(fountainWater);
  const fountainOrb = new THREE.Mesh(new THREE.SphereGeometry(1.1,14,12), new THREE.MeshBasicMaterial({color:0xff5fd2}));
  fountainOrb.position.set(center.x, top+4.2, center.z); root.add(fountainOrb);
  const fountainPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.35,0.55,2.6,8), trim);
  fountainPillar.position.set(center.x, top+2.9, center.z); root.add(fountainPillar);

  // Market stalls ring the plaza with rainbow canopies
  const canopyMats = [0xff3fa4,0x2ecbff,0xffa02e,0x2effc0,0xb86eff,0xffd470].map(c=>mat(c,0.2,0.55,c));
  for(let i=0;i<10;i++){
    const a=(i/10)*Math.PI*2 + 0.31;
    const sx=center.x+Math.cos(a)*17.5, sz=center.z+Math.sin(a)*17.5;
    const stall=new THREE.Group(); stall.position.set(sx,top+1.2,sz); stall.rotation.y=-a+Math.PI/2;
    const counter=new THREE.Mesh(new THREE.BoxGeometry(3.4,1.1,1.6),mat(0xe8e2ff,0.3,0.5)); counter.position.y=0.55; stall.add(counter);
    const canopy=new THREE.Mesh(new THREE.ConeGeometry(2.6,1.1,4),canopyMats[i%canopyMats.length]); canopy.position.y=2.9; canopy.rotation.y=Math.PI/4; stall.add(canopy);
    for(const px of [-1.5,1.5]){ const post=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,2.2,6),dark); post.position.set(px,1.6,0.6); stall.add(post); }
    for(let k=0;k<3;k++){ const crate=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.7,0.7),neonCols[(i+k)%neonCols.length]); crate.position.set(-1.1+k*1.1,1.45,0); stall.add(crate); }
    root.add(stall);
    solid.push({x:sx,z:sz,rx:2.2,rz:1.6});
  }

  // Lamp posts + glowing park trees around the deck
  for(let i=0;i<12;i++){
    const a=(i/12)*Math.PI*2;
    const lx=center.x+Math.cos(a)*(radius-6), lz=center.z+Math.sin(a)*(radius-6);
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.16,3.4,6),dark); pole.position.set(lx,top+2.9,lz); root.add(pole);
    const bulb=new THREE.Mesh(new THREE.SphereGeometry(0.42,10,8),neonCols[i%neonCols.length]); bulb.position.set(lx,top+4.8,lz); root.add(bulb);
  }
  for(let i=0;i<9;i++){
    const a=i*2.4+0.8;
    const tx=center.x+Math.cos(a)*(radius*0.68), tz=center.z+Math.sin(a)*(radius*0.68);
    const treeG=new THREE.Group(); treeG.position.set(tx,top+1.2,tz);
    const trunk=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.45,3.2,7),mat(0x452b70,0.1,0.85)); trunk.position.y=1.6; treeG.add(trunk);
    const capMat=new THREE.MeshStandardMaterial({color:[0xff3fa4,0x2ecbff,0x2effc0,0xffa02e][i%4],emissive:[0xff3fa4,0x2ecbff,0x2effc0,0xffa02e][i%4],emissiveIntensity:0.5,roughness:0.45});
    const cap=new THREE.Mesh(new THREE.SphereGeometry(2.2,10,8),capMat); cap.scale.set(1.3,0.55,1.3); cap.position.y=3.8; treeG.add(cap);
    root.add(treeG);
  }

  // Landing pads with parked shuttles on the deck rim
  for(let i=0;i<4;i++){
    const a=(i/4)*Math.PI*2 + Math.PI/4;
    const px=center.x+Math.cos(a)*(radius-11), pz=center.z+Math.sin(a)*(radius-11);
    const pad=new THREE.Mesh(new THREE.CylinderGeometry(6.5,7,0.4,24),mat(0x35497a,0.6,0.35)); pad.position.set(px,top+1.4,pz); pad.receiveShadow=true; root.add(pad);
    const padRing=new THREE.Mesh(new THREE.TorusGeometry(5.6,0.22,8,32),neonCols[i%neonCols.length]); padRing.rotation.x=Math.PI/2; padRing.position.set(px,top+1.65,pz); root.add(padRing);
    if(i%2===0){
      const shuttle=new THREE.Group(); shuttle.position.set(px,top+2.3,pz); shuttle.rotation.y=a;
      const hull=new THREE.Mesh(new THREE.CapsuleGeometry(1.1,3.4,4,10),mat(0xf2e9ff,0.5,0.3)); hull.rotation.z=Math.PI/2; shuttle.add(hull);
      const canopy=new THREE.Mesh(new THREE.SphereGeometry(0.85,12,10),new THREE.MeshPhysicalMaterial({color:0x54eaff,metalness:0.4,roughness:0.15,transparent:true,opacity:0.8})); canopy.position.set(1.2,0.7,0); shuttle.add(canopy);
      const fin=new THREE.Mesh(new THREE.BoxGeometry(1.4,1.6,0.2),neonCols[(i+1)%neonCols.length]); fin.position.set(-2.4,0.8,0); shuttle.add(fin);
      root.add(shuttle);
    }
  }

  // Fast-travel portal pad on the west rim (main.js wires it into the portal loop)
  const portalPadPos = new THREE.Vector3(center.x-radius+9, top+1.6, center.z);
  const portalRingMesh = new THREE.Mesh(new THREE.TorusGeometry(3.1,0.3,10,32), gold);
  portalRingMesh.rotation.x = Math.PI/2; portalRingMesh.position.copy(portalPadPos).y += 0.25; root.add(portalRingMesh);
  const portalDiscMesh = new THREE.Mesh(new THREE.CircleGeometry(2.9,28), new THREE.MeshBasicMaterial({color:0x54eaff,transparent:true,opacity:0.35,side:THREE.DoubleSide,depthWrite:false}));
  portalDiscMesh.rotation.x = -Math.PI/2; portalDiscMesh.position.copy(portalPadPos).y += 0.1; root.add(portalDiscMesh);

  // Citizens, including workers carrying visible cargo between plaza and service points.
  const citizens=[];
  const outfits=[0x54b9cf,0x9b7cff,0xff9a3d,0x3fe0a0,0xff5fa0,0xffd470,0x5f8eff];
  for(let i=0;i<36;i++){
    const person=new THREE.Group();
    const uniform=mat(outfits[i%outfits.length],0.15,0.72);
    const body=new THREE.Mesh(new THREE.CapsuleGeometry(0.34,0.7,4,8),uniform); body.position.y=1.05; person.add(body);
    const head=new THREE.Mesh(new THREE.SphereGeometry(0.27,12,10),mat(0xb88d73,0.05,0.8)); head.position.y=1.82; person.add(head);
    const arms=[];
    for(const side of [-1,1]){
      const arm=new THREE.Mesh(new THREE.CapsuleGeometry(0.11,0.48,3,6),uniform);
      arm.position.set(side*0.43,1.1,0); person.add(arm); arms.push(arm);
    }
    const legs=[];
    for(const side of [-1,1]){
      const leg=new THREE.Mesh(new THREE.CapsuleGeometry(0.13,0.42,3,6),dark);
      leg.position.set(side*0.17,0.34,0); person.add(leg); legs.push(leg);
    }
    const worker=i%4===0;
    let cargo=null;
    if(worker){cargo=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.55,0.55),gold);cargo.position.set(0.55,1.45,0);person.add(cargo);}
    root.add(person);
    citizens.push({mesh:person,legs,arms,worker,phase:i*1.7,radius:10+(i%7)*7,speed:0.16+(i%3)*0.035});
  }

  // Autonomous flying taxis follow lanes and visibly dock through the hangar portal.
  const taxis=[];
  for(let i=0;i<8;i++){
    const taxi=new THREE.Group();
    const hull=new THREE.Mesh(new THREE.BoxGeometry(4,0.8,2.1),mat([0x4c9fc2,0x9b6dc4,0xff7ad9,0xffb84d,0x3fe0a0][i%5],0.78,0.22));
    taxi.add(hull);
    const canopy=new THREE.Mesh(new THREE.BoxGeometry(1.7,0.55,1.55),new THREE.MeshPhysicalMaterial({color:0x9cecff,metalness:0.4,roughness:0.12,transparent:true,opacity:0.7}));
    canopy.position.y=0.62; taxi.add(canopy);
    for(const s of [-1,1]){
      const engine=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.3,0.7,10),cyan);
      engine.rotation.z=Math.PI/2; engine.position.set(s*2.05,-0.1,0); taxi.add(engine);
    }
    root.add(taxi); taxis.push({mesh:taxi,phase:i/5,alt:13+(i%3)*3});
  }

  // Cargo drones move between the service platform and tower roofs.
  const drones=[];
  for(let i=0;i<7;i++){
    const drone=new THREE.Group();
    const box=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.8,1.2),gold); drone.add(box);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(1,0.07,6,20),cyan); ring.rotation.x=Math.PI/2; drone.add(ring);
    root.add(drone); drones.push({mesh:drone,phase:i*1.55});
  }

  function resolvePosition(position){
    // Only constrain people who are actually up on the city deck — never
    // pull ground explorers from elsewhere in the open world toward the city.
    if(position.y < top-6 || position.y > top+20) return;
    const dx=position.x-center.x, dz=position.z-center.z;
    if(Math.hypot(dx,dz)>radius-2){const k=(radius-2)/Math.hypot(dx,dz);position.x=center.x+dx*k;position.z=center.z+dz*k;}
    for(const b of solid){
      const ox=position.x-b.x, oz=position.z-b.z;
      if(Math.abs(ox)<b.rx+0.55 && Math.abs(oz)<b.rz+0.55){
        const px=b.rx+0.55-Math.abs(ox), pz=b.rz+0.55-Math.abs(oz);
        if(px<pz)position.x=b.x+Math.sign(ox||1)*(b.rx+0.56);
        else position.z=b.z+Math.sign(oz||1)*(b.rz+0.56);
      }
    }
  }

  return {
    center, top, radius,
    teleportPad: { name: 'SKY CITY', pos: portalPadPos.clone() },
    surfaceAt(x,z){return Math.hypot(x-center.x,z-center.z)<radius ? top+1.2 : null;},
    resolvePosition,
    update(time,dt){
      for(const c of citizens){
        const a=c.phase+time*c.speed/c.radius;
        c.mesh.position.set(center.x+Math.cos(a)*c.radius,top+1.2,center.z+Math.sin(a)*c.radius);
        c.mesh.rotation.y=-a+Math.PI/2;
        c.legs[0].rotation.x=Math.sin(time*4+c.phase)*0.48;
        c.legs[1].rotation.x=-c.legs[0].rotation.x;
        c.arms[0].rotation.x=c.worker?-0.3+Math.sin(time*2+c.phase)*0.12:Math.sin(time*4+c.phase+1)*0.35;
        c.arms[1].rotation.x=c.worker?-0.3: -c.arms[0].rotation.x;
      }
      for(const t of taxis){
        const p=(t.phase+time*0.045)%1;
        let x,z,y,heading;
        if(p<0.72){
          const a=p/0.72*Math.PI*2;
          x=center.x+Math.cos(a)*radius*0.78; z=center.z+Math.sin(a)*radius*0.62;
          y=top+t.alt+Math.sin(time*1.3+t.phase)*0.5; heading=-a;
        }else{
          const q=(p-0.72)/0.28;
          x=THREE.MathUtils.lerp(center.x+radius*0.78, hx, q);
          z=THREE.MathUtils.lerp(center.z+radius*0.62, hz+8, q);
          y=top+t.alt*(1-q)+4*q; heading=Math.PI;
        }
        t.mesh.position.set(x,y,z); t.mesh.rotation.y=heading;
      }
      for(const d of drones){
        const q=(time*0.12+d.phase)%(Math.PI*2);
        d.mesh.position.set(center.x+Math.cos(q)*30,top+7+Math.sin(time*1.8+d.phase)*1.2,center.z+Math.sin(q)*30);
        d.mesh.rotation.y=-q;
      }
      plazaRing.rotation.z=time*0.3;
      const fp=1+Math.sin(time*2.4)*0.12;
      fountainWater.scale.set(fp,1,fp);
      fountainOrb.position.y=top+4.2+Math.sin(time*1.8)*0.35;
      portalRingMesh.rotation.z=time*0.8;
    }
  };
}
