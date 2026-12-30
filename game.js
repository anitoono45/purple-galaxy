import * as THREE from 'three';

const root=document.querySelector('#game');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x09051f);
scene.fog=new THREE.FogExp2(0x100a2c,.012);
const camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,300);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
root.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xb8baff,0x241337,2.1));
const sun=new THREE.DirectionalLight(0xe3dcff,2.4);sun.position.set(-12,24,10);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const fill=new THREE.PointLight(0x6b7dff,45,80);fill.position.set(12,9,-12);scene.add(fill);

const planetMat=new THREE.MeshStandardMaterial({color:0x34215f,roughness:.92});
const groundGeo=new THREE.PlaneGeometry(180,180,100,100);groundGeo.rotateX(-Math.PI/2);
const pos=groundGeo.attributes.position;
for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);pos.setY(i,Math.sin(x*.075)*.7+Math.cos(z*.09)*.65+Math.sin((x+z)*.035)*1.1);}
groundGeo.computeVertexNormals();
const ground=new THREE.Mesh(groundGeo,planetMat);ground.receiveShadow=true;scene.add(ground);
function groundY(x,z){return Math.sin(x*.075)*.7+Math.cos(z*.09)*.65+Math.sin((x+z)*.035)*1.1;}

const rockMat=new THREE.MeshStandardMaterial({color:0x59417c,roughness:1});
for(let i=0;i<70;i++){const a=Math.random()*Math.PI*2,r=8+Math.random()*68,x=Math.cos(a)*r,z=Math.sin(a)*r;const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.35+Math.random()*1.25,0),rockMat);rock.position.set(x,groundY(x,z)+.1,z);rock.rotation.set(Math.random(),Math.random(),Math.random());rock.scale.y=.5+Math.random();rock.castShadow=true;scene.add(rock);}

const starGeo=new THREE.BufferGeometry(),starPts=[];
for(let i=0;i<1300;i++)starPts.push((Math.random()-.5)*220,Math.random()*90+8,(Math.random()-.5)*220);
starGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPts,3));
scene.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xdedaff,size:.22,transparent:true,opacity:.9})));
const planet=new THREE.Mesh(new THREE.SphereGeometry(10,32,32),new THREE.MeshBasicMaterial({color:0x5d42ad}));
planet.position.set(42,30,-85);scene.add(planet);
const ring=new THREE.Mesh(new THREE.TorusGeometry(14,.16,8,90),new THREE.MeshBasicMaterial({color:0xb7a4ff}));ring.position.copy(planet.position);ring.rotation.x=1.25;scene.add(ring);

function makeAstronaut(){
 const g=new THREE.Group();
 const white=new THREE.MeshStandardMaterial({color:0xe8eaff,roughness:.55});
 const dark=new THREE.MeshStandardMaterial({color:0x252344,roughness:.7});
 const visor=new THREE.MeshStandardMaterial({color:0x4de7f2,metalness:.65,roughness:.18,emissive:0x123d55});
 const body=new THREE.Mesh(new THREE.CapsuleGeometry(.42,.72,5,10),white);body.position.y=1.15;body.castShadow=true;g.add(body);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.42,20,16),white);head.position.y=1.95;head.castShadow=true;g.add(head);
 const glass=new THREE.Mesh(new THREE.SphereGeometry(.32,20,16),visor);glass.scale.set(1,.78,.45);glass.position.set(0,2,.29);g.add(glass);
 const pack=new THREE.Mesh(new THREE.BoxGeometry(.58,.72,.25),dark);pack.position.set(0,1.25,-.43);g.add(pack);
 for(const x of [-.22,.22]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.42,4,8),dark);leg.position.set(x,.38,0);g.add(leg);const boot=new THREE.Mesh(new THREE.BoxGeometry(.3,.18,.42),white);boot.position.set(x,.13,.08);g.add(boot);}
 for(const x of [-.5,.5]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.5,4,8),white);arm.position.set(x,1.25,0);arm.rotation.z=x*.45;g.add(arm);}
 const light=new THREE.PointLight(0x6df7ff,1.5,5);light.position.y=2;g.add(light);
 return g;
}
const player=makeAstronaut();player.position.set(0,groundY(0,0),0);scene.add(player);

const crystalMat=new THREE.MeshStandardMaterial({color:0x72faff,emissive:0x1bcddd,emissiveIntensity:2,metalness:.25,roughness:.2});
const crystals=[];
for(let i=0;i<12;i++){
 const a=i/12*Math.PI*2+.3,r=10+(i%3)*5,x=Math.cos(a)*r,z=Math.sin(a)*r;
 const group=new THREE.Group();group.position.set(x,groundY(x,z)+1.15,z);
 const gem=new THREE.Mesh(new THREE.OctahedronGeometry(.58,0),crystalMat);gem.castShadow=true;group.add(gem);
 const halo=new THREE.Mesh(new THREE.TorusGeometry(.8,.025,6,32),new THREE.MeshBasicMaterial({color:0x9ffcff,transparent:true,opacity:.7}));halo.rotation.x=Math.PI/2;group.add(halo);
 const glow=new THREE.PointLight(0x54eaff,2.2,5);group.add(glow);
 group.userData={baseY:group.position.y,phase:Math.random()*6};scene.add(group);crystals.push(group);
}

let collected=0,started=false,paused=false,vertical=0,velocityY=0;
const keys={};let joyX=0,joyY=0;
const count=document.querySelector('#crystal-count'),menu=document.querySelector('#menu'),complete=document.querySelector('#complete'),pauseLabel=document.querySelector('#pause-label');
function updateCount(){count.textContent=collected+' / 12';}
function start(){started=true;paused=false;menu.classList.add('hidden');complete.classList.add('hidden');pauseLabel.classList.add('hidden');}
document.querySelector('#start-button').addEventListener('click',start);
document.querySelector('#again-button').addEventListener('click',()=>{collected=0;updateCount();crystals.forEach(c=>c.visible=true);player.position.set(0,groundY(0,0),0);start();});
document.querySelector('#pause-button').addEventListener('click',()=>{if(!started)return;paused=!paused;pauseLabel.classList.toggle('hidden',!paused);});
document.querySelector('#jump-button').addEventListener('pointerdown',e=>{e.preventDefault();if(started&&!paused&&player.position.y<=groundY(player.position.x,player.position.z)+.04)velocityY=7.5;});

addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(e.key.toLowerCase()))e.preventDefault();if(e.key==='Escape'&&started){paused=!paused;pauseLabel.classList.toggle('hidden',!paused);}});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
const joy=document.querySelector('#joystick'),stick=document.querySelector('#stick');let joyPointer=null;
joy.addEventListener('pointerdown',e=>{joyPointer=e.pointerId;joy.setPointerCapture(joyPointer);moveJoy(e);});
joy.addEventListener('pointermove',e=>{if(e.pointerId===joyPointer)moveJoy(e);});
function moveJoy(e){const r=joy.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),max=37,len=Math.hypot(dx,dy),scale=len>max?max/len:1;joyX=dx*scale/max;joyY=dy*scale/max;stick.style.transform=`translate(${dx*scale}px,${dy*scale}px)`;}
function resetJoy(){joyPointer=null;joyX=joyY=0;stick.style.transform='translate(0,0)';}
joy.addEventListener('pointerup',resetJoy);joy.addEventListener('pointercancel',resetJoy);joy.addEventListener('lostpointercapture',resetJoy);

const clock=new THREE.Clock();let elapsed=0;
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);elapsed+=dt;
 if(started&&!paused){
  const forward=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-joyY;
  const side=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joyX;
  const moving=Math.hypot(forward,side)>.08;
  if(moving){const len=Math.hypot(forward,side),f=forward/len,s=side/len;const angle=Math.atan2(s,f);player.rotation.y=angle;player.position.x+=s*7*dt;player.position.z-=f*7*dt;}
  const floor=groundY(player.position.x,player.position.z);
  velocityY-=18*dt;player.position.y+=velocityY*dt;if(player.position.y<floor){player.position.y=floor;velocityY=0;}
  if(moving&&player.position.y<=floor+.05){player.rotation.z=Math.sin(elapsed*12)*.035;}
  crystals.forEach(c=>{if(!c.visible)return;c.rotation.y+=dt*1.5;c.position.y=c.userData.baseY+Math.sin(elapsed*2+c.userData.phase)*.18;const d=player.position.distanceTo(c.position);if(d<1.5){c.visible=false;collected++;updateCount();if(collected===12){started=false;complete.classList.remove('hidden');}}});
 }
 const desired=new THREE.Vector3(player.position.x,player.position.y+5.2,player.position.z+9.5);camera.position.lerp(desired,.08);camera.lookAt(player.position.x,player.position.y+1.1,player.position.z);
 renderer.render(scene,camera);
}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));});
