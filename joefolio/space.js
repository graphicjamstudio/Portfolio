import * as THREE from 'three';
import { GLTFLoader } from './vendor/GLTFLoader.js';

// The Projects space: 3D logos placed over the .item slots in the page, so CSS controls the layout.
const D=Math.PI/180, MAX_TILT=10*D, FOV=26;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;

// Per logo: resting pose (degrees), size within its slot, depth in open space (+ = nearer), surface.
const SET={
 'brwn':{rx:6,ry:-24,size:0.78,depth:0.05,mat:{metalness:1,envMapIntensity:1.25,roughness:.2,clearcoat:.3}},
 'render-clinic':{rx:8,ry:24,size:0.71,depth:0.1,mat:{metalness:0,envMapIntensity:.38,roughness:.22,clearcoat:1}},
 'agrixe':{rx:10,ry:-20,size:0.89,depth:-0.05,mat:{metalness:0,envMapIntensity:.38,roughness:.22,clearcoat:1}},
 'arcon':{rx:8,ry:-22,size:0.78,depth:0.08,mat:{metalness:0,envMapIntensity:.38,roughness:.22,clearcoat:1}},
 'cfs':{rx:10,ry:20,size:0.95,depth:-0.08,mat:{metalness:0,envMapIntensity:.38,roughness:.22,clearcoat:1}},
 'oneplus':{rx:10,ry:24,size:0.78,depth:0.05,mat:{metalness:0,envMapIntensity:.38,roughness:.22,clearcoat:1}},
 'fable':{rx:12,ry:-24,size:0.87,depth:-0.05,mat:{metalness:0,envMapIntensity:.38,roughness:.22,clearcoat:1}},
 'glow-lovely':{rx:8,ry:-24,size:0.71,depth:0.1,tint:{'GL pink':'#ff1673'},glow:.3,mat:{metalness:0,envMapIntensity:.42,roughness:.22,clearcoat:1}},
 'hccb':{rx:8,ry:22,size:0.75,depth:0,mat:{metalness:0,envMapIntensity:.38,roughness:.22,clearcoat:1}},
};
export function createSpace(){
const main=document.getElementById('space'), msg=document.getElementById('msg');
const renderer=new THREE.WebGLRenderer({canvas:document.getElementById('gl'),antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.05;
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(FOV,1,10,20000);

// Studio of softboxes: only ever seen as reflections on the logos.
const studio=new THREE.Scene();
const panel=(x,y,z,w,h,hex,p)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(hex).multiplyScalar(p),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);studio.add(m)};
studio.add(new THREE.Mesh(new THREE.SphereGeometry(30,32,16),new THREE.MeshBasicMaterial({color:0x0b0c0f,side:THREE.BackSide})));
panel(-3,7,7,11,3.2,'#ffffff',5);     // key, above
panel(9,2,3,2.2,9,'#a9c6ff',8);       // cool side strip
panel(-9,-1,3,2,8,'#ffd2a8',6);       // warm side strip
panel(4,-6,7,9,1.2,'#ffffff',3);      // low strip
panel(2.5,1.5,11,1.1,7,'#ffffff',2.2);// front strip, slides across the faces on tilt
panel(0,3,-9,12,4,'#cfd9ff',4);       // back rim
const reflections=r=>new THREE.PMREMGenerator(r).fromScene(studio,.025).texture;
scene.environment=reflections(renderer);
const key=new THREE.DirectionalLight(0xffffff,2.1); key.position.set(-.5,1,1.2); scene.add(key);

// Stars: small round points at different depths, sizes and brightness, each twinkling at its own pace.
const STARS=760, starPos=new Float32Array(STARS*3), starInfo=new Float32Array(STARS*4);
for(let i=0;i<STARS;i++){
  starPos.set([(Math.random()-.5)*3,(Math.random()-.5)*2.4,-.15-Math.random()*1.85],i*3);
  const big=Math.random()**5;   // mostly tiny, a few larger
  starInfo.set([1.9+big*2.4,.5+big*.4+Math.random()*.25,Math.random()*6.28,.4+Math.random()*1.1],i*4);   // size, brightness, phase, speed
}
const starGeo=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(starPos,3)).setAttribute('info',new THREE.BufferAttribute(starInfo,4));
const starMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},dpr:{value:1},twinkle:{value:still?0:1}},
  vertexShader:`attribute vec4 info;uniform float t,dpr,twinkle;varying float a;varying float w;
    void main(){a=info.y*(1.-twinkle*.55*(.5+.5*sin(t*info.w+info.z)));w=fract(info.z*7.);gl_PointSize=max(info.x*dpr,1.5);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying float a;varying float w;
    void main(){float d=length(gl_PointCoord-.5)*2.;vec3 c=w<.12?vec3(1.,.86,.68):w<.4?vec3(.7,.86,1.):vec3(.93,.96,1.);gl_FragColor=vec4(c,.8*a*smoothstep(1.,.35,d));}`});
const dust=new THREE.Points(starGeo,starMat); scene.add(dust);

const items=[...main.querySelectorAll('.item')].map((el,i)=>({el,i,stage:el.querySelector('.stage'),cfg:SET[el.dataset.m],g:new THREE.Group(),tx:0,ty:0,rx:0,ry:0,vx:0,vy:0,lift:0,on:false,x:null}));
items.forEach(o=>{o.g.visible=false;scene.add(o.g)});
let W=1,H=1,camZ=1,paused=false;
function size(){W=innerWidth;H=innerHeight;renderer.setSize(W,H,false);cam.aspect=W/H;camZ=H/2/Math.tan(FOV*D/2);cam.far=camZ*6;cam.updateProjectionMatrix();dust.scale.set(W,H,camZ*.6)}
addEventListener('resize',()=>{size();if(paused)renderer.render(scene,cam)}); size();

// Flat faces mirror a single point of the studio. Leaning their normals outwards slightly gives a gradient, like a softly domed surface.
function dome(src){const geo=src.toNonIndexed(),p=geo.attributes.position,n=geo.attributes.normal,v=new THREE.Vector3(),a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
  for(let i=0;i<p.count;i+=3){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1).sub(a);c.fromBufferAttribute(p,i+2).sub(a);
    if(Math.max(Math.abs(b.z),Math.abs(c.z))<1e-5){const z=p.getZ(i)>src.userData.mid?1:-1;for(let j=0;j<3;j++)n.setXYZ(i+j,0,0,z)}} // front and back faces: one clean normal
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(n,i);const k=.2*Math.abs(v.z);v.x+=p.getX(i)*k;v.y+=p.getY(i)*k;v.normalize();n.setXYZ(i,v.x,v.y,v.z)}return geo}
const loader=new GLTFLoader();
Promise.all(items.map(o=>loader.loadAsync('models/'+o.el.dataset.m+'.glb').then(r=>{
  r.scene.traverse(c=>{if(!c.isMesh)return;c.geometry.computeBoundingBox();const bb=c.geometry.boundingBox;c.geometry.userData.mid=(bb.min.z+bb.max.z)/2;c.geometry=dome(c.geometry);const col=o.cfg.tint?.[c.material.name]?new THREE.Color(o.cfg.tint[c.material.name]):c.material.color;c.material=new THREE.MeshPhysicalMaterial({color:col,emissive:col,emissiveIntensity:o.cfg.glow||0,clearcoatRoughness:.06,envMap:scene.environment,...o.cfg.mat})});
  r.scene.position.set(0,0,0);o.g.add(r.scene);o.g.visible=true;o.born=performance.now()+o.i*90
}))).then(()=>msg.remove()).catch(e=>{msg.textContent='The 3D logos could not load. Please refresh the page.';console.error(e)});

// Hover tilts the logo towards the pointer, 10° at most.
const canHover=matchMedia('(hover:hover) and (min-width:821px)');   // on phones the logos tilt with scrolling instead
const mouse={x:0,y:0};
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mouse.x=e.clientX/W*2-1;mouse.y=e.clientY/H*2-1}});
items.forEach(o=>{
  const move=e=>{if(!canHover.matches||e.pointerType!=='mouse')return;const r=o.stage.getBoundingClientRect();const c=v=>Math.max(-1,Math.min(1,v));o.tx=c((e.clientY-r.top)/r.height*2-1)*MAX_TILT;o.ty=c((e.clientX-r.left)/r.width*2-1)*MAX_TILT;o.on=true;o.el.classList.add('on');main.classList.add('hot')};
  const out=()=>{o.tx=o.ty=0;o.on=false;o.el.classList.remove('on');main.classList.toggle('hot',items.some(q=>q.on))};
  o.el.addEventListener('pointerenter',move);o.el.addEventListener('pointermove',move);o.el.addEventListener('pointerleave',out);o.el.addEventListener('pointercancel',out);
});

let raf=0,cx=0,cy=0,last=performance.now();
function frame(now){
  const dt=Math.min(.033,(now-last)/1000);last=now;const t=now/1000,small=W<=820;
  const pan=!small&&!still?1:0, ease=1-Math.exp(-dt*4);
  cx+=(mouse.x*W*.018*pan-cx)*ease;cy+=(-mouse.y*H*.018*pan-cy)*ease;
  cam.position.set(cx,cy,camZ);cam.lookAt(0,0,-camZ*.1);
  dust.rotation.z=still?0:Math.sin(t*.03)*.05;
  dust.position.y=still?0:scrollY*.1;   // stars drift slower than the logos while scrolling
  starMat.uniforms.t.value=t;starMat.uniforms.dpr.value=renderer.getPixelRatio();
  for(const o of items){
    if(!o.g.visible)continue;
    const r=o.stage.getBoundingClientRect(),c=o.cfg;
    const z=!small?c.depth*camZ*.45:0, k=(camZ-z)/camZ;
    const px=(r.left+r.width/2-W/2)*k, py=(H/2-r.top-r.height/2)*k, s=Math.min(r.width,r.height)*c.size/2*k;
    if(o.x===null)Object.assign(o,{x:px,y:py,z,s,sy:scrollY});
    const m=1-Math.exp(-dt*7), ds=(scrollY-o.sy)*k;o.sy=scrollY;o.y+=ds;
    o.x+=(px-o.x)*m;o.y+=(py-o.y)*m;o.z+=(z-o.z)*m;o.s+=(s-o.s)*m;
    // spring, for a soft settle
    o.vx+=((o.tx-o.rx)*70-o.vx*17)*dt;o.vy+=((o.ty-o.ry)*70-o.vy*17)*dt;o.rx+=o.vx*dt;o.ry+=o.vy*dt;
    o.lift+=((o.on?1:0)-o.lift)*ease;
    const calm=still?0:1-o.lift, ph=o.i*1.7;
    const b=still?1:Math.max(0,Math.min(1,(now-o.born)/1100)), grow=1-(1-b)**4;
    o.g.position.set(o.x,o.y+(still?0:Math.sin(t*.8+ph)*o.s*.05),o.z);
    const roll=small?Math.max(-1,Math.min(1,(r.top+r.height/2-H/2)/(H/2)))*MAX_TILT*.8:0;
    o.g.rotation.set(c.rx*D+o.rx+roll+Math.sin(t*.6+ph)*2.2*D*calm, c.ry*D+o.ry+Math.sin(t*.45+ph*1.3)*4*D*calm+(1-grow)*1.2, Math.sin(t*.35+ph)*1.2*D*calm);
    o.g.scale.setScalar(Math.max(.0001,o.s*(1+o.lift*.05)*grow));
  }
  renderer.render(scene,cam);raf=requestAnimationFrame(frame);
}
let running=false;

// The logo in the pop-up's header: a small scene of its own, with the same lights and the same tilt.
let mini,miniRaf=0;
function openLogo(name,canvas){
  if(!mini){
    const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.setPixelRatio(Math.min(devicePixelRatio,2));
    const s=new THREE.Scene(),c=new THREE.PerspectiveCamera(FOV,1,.1,50);c.position.z=5.4;s.add(key.clone());
    mini={r,s,c,env:reflections(r),tx:0,ty:0,x:0,y:0};
    canvas.addEventListener('pointermove',e=>{if(!canHover.matches)return;const b=canvas.getBoundingClientRect();mini.tx=((e.clientY-b.top)/b.height*2-1)*MAX_TILT;mini.ty=((e.clientX-b.left)/b.width*2-1)*MAX_TILT});
    canvas.addEventListener('pointerleave',()=>{mini.tx=mini.ty=0});
  }
  closeLogo();
  const o=items.find(q=>q.el.dataset.m===name);if(!o)return;
  const g=new THREE.Group(),b=canvas.getBoundingClientRect();mini.r.setSize(b.width,b.height,false);mini.s.add(g);mini.g=g;let ready=false;
  const t0=performance.now();
  const tick=now=>{
    if(!ready&&o.g.children[0]){const m=o.g.children[0].clone();m.traverse(q=>{if(q.isMesh){q.material=q.material.clone();q.material.envMap=mini.env}});g.add(m);ready=true;
      const box=new THREE.Box3().setFromObject(m).getSize(new THREE.Vector3());g.scale.setScalar(2.02/Math.max(box.x,box.y))}
    mini.x+=(mini.tx-mini.x)*.12;mini.y+=(mini.ty-mini.y)*.12;const t=(now-t0)/1000,e=still?0:Math.max(0,1-t/.9)**3;
    g.rotation.set(o.cfg.rx*D+mini.x,o.cfg.ry*D+mini.y+(still?0:Math.sin(t*.7)*5*D)-e*1.6,0);
    mini.r.render(mini.s,mini.c);miniRaf=requestAnimationFrame(tick)};
  miniRaf=requestAnimationFrame(tick);
}
function closeLogo(){cancelAnimationFrame(miniRaf);if(mini?.g){mini.s.remove(mini.g);mini.g.traverse(q=>q.isMesh&&q.material.dispose());mini.g=null}}
const settled=()=>items.every(o=>o.g.visible&&performance.now()-o.born>1200);
return {
  openLogo,closeLogo,
  // While a pop-up is open the space behind it holds still, which keeps the blur cheap.
  pause(){paused=true;const wait=()=>{if(!paused||!running)return;if(settled())cancelAnimationFrame(raf);else setTimeout(wait,200)};wait()},
  resume(){if(!paused)return;paused=false;if(running){cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(frame)}},
  start(){if(running)return;running=true;size();last=performance.now();items.forEach(o=>{o.x=null;o.born=last+o.i*90});raf=requestAnimationFrame(frame)},
  stop(){running=false;paused=false;cancelAnimationFrame(raf)}
};
}
