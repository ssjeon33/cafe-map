// 요나고 미니어처 세계 — 모든 모형은 코드로 만든 것
import * as THREE from 'three';
import { MapControls } from './vendor/MapControls.js';
import { PLACES } from './data.js';

const P = {
  sea:0x3fa3bb, seaDeep:0x2f86a0, sand:0xe9d9b0, land:0x9cc67e, land2:0x86b46c, field:0xc9cf8d, field2:0xb7c67e,
  snow:0xf7fbfc, rock:0x8c9aa0, road:0xf7f3e6, rail:0x5d6b70, wood:0x8a6247, dark:0x2b3a42, white:0xfbfaf5,
  red:0xd8412a, tile:0xa8452f, glass:0x9fd3dc, water:0x7cc6d2, tree:0x5f9a62, tree2:0x78ab63, pine:0x3f7a58, gold:0xe7b63f
};
const mats = new Map();
const M = (c, o={}) => { const k=c+JSON.stringify(o); if(!mats.has(k)) mats.set(k,new THREE.MeshStandardMaterial({color:c,roughness:.85,metalness:0,flatShading:true,...o})); return mats.get(k); };
const box=(w,h,d,c,x=0,y=0,z=0,o)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c,o));m.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=true;return m;};
const cyl=(r1,r2,h,c,x=0,y=0,z=0,s=20,o)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,s),M(c,o));m.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=true;return m;};
const ball=(r,c,x=0,y=0,z=0,sx=1,sy=1,sz=1,o={flatShading:false})=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),M(c,o));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=m.receiveShadow=true;return m;};
const G=(...a)=>{const g=new THREE.Group();if(a.length)g.add(...a);return g;};
const roof=(w,h,d,c,x,y,z)=>{ // 박공지붕
  const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath();
  const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),M(c));m.position.set(x,y,z-d/2);m.castShadow=true;m.receiveShadow=true;return m;};
const hip=(w,h,d,c,x,y,z,top=.35)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.707*top,.707,1,4),M(c));m.rotation.y=Math.PI/4;const g=G(m);g.scale.set(w,h,d);g.position.set(x,y+h/2,z);m.castShadow=m.receiveShadow=true;return g;};
const windows=(g,w,h,d,rows,cols,y0,c=0x3f5a66)=>{const a=w/(cols+1),b=(h-y0)/rows;for(let r=0;r<rows;r++)for(let i=1;i<=cols;i++)for(const s of[1,-1])g.add(box(a*.55,b*.45,.04,c,-w/2+a*i,y0+b*r,s*(d/2+.01)));};
const robot=(s=1,c=0xf2ead8)=>{const g=G(box(.5,.55,.35,c,0,.6,0),box(.36,.32,.32,c,0,1.2,0),box(.3,.08,.02,P.gold,0,1.33,.17),box(.18,.6,.22,0x1f7f86,-.15,0,0),box(.18,.6,.22,0x1f7f86,.15,0,0),box(.16,.5,.2,0xee8a3c,-.36,.65,0),box(.16,.5,.2,0xee8a3c,.36,.65,0));g.scale.setScalar(s);return g;};
const pine=(s=1,snow=false)=>{const g=G(cyl(.08,.1,.4,P.wood,0,0,0,6),cyl(.02,.5,.7,P.pine,0,.35,0,7),cyl(.02,.38,.6,snow?P.snow:P.pine,0,.8,0,7));g.scale.setScalar(s);return g;};
const crab=(s=1)=>{const g=new THREE.Group();g.add(ball(.5,P.red,0,.3,0,1.15,.5,.85));for(const k of[1,-1]){for(let i=0;i<4;i++){const l=box(.75,.09,.09,0xc23722,k*.75,.2,-.35+i*.23);l.rotation.y=k*(-.5+i*.3);l.rotation.z=k*-.18;g.add(l);}g.add(ball(.2,P.red,k*.75,.35,.62,1,.7,1.3),ball(.05,P.dark,k*.16,.58,.38),box(.1,.09,.45,0xc23722,k*.6,.25,.42));}g.scale.setScalar(s);return g;};

export const MODELS = {
  hotel(){const g=G(box(3.4,4.6,2.1,P.white,0,0,0),box(3.6,.25,2.3,0x17343f,0,4.6,0),box(1.1,1.3,.4,0x17343f,0,4.8,0),box(1.6,.7,.7,0x17343f,0,0,1.3));windows(g,3.4,4.6,2.1,5,5,.9);
    const f=G(cyl(.05,.05,2,P.dark,1.3,4.8,0,6),box(1,.6,.05,P.red,1.8,6.1,0));f.userData.flag=1;g.add(f);return g;},
  station(){const g=G(box(4.4,1.3,1.5,0xe9ecec,0,0,0),box(4.8,.2,1.9,P.dark,0,1.3,0),box(1.4,1,1.2,P.glass,0,1.5,0),box(1.6,.15,1.4,P.white,0,2.5,0));windows(g,4.4,1.3,1.5,1,7,.35);return g;},
  airport(){const g=G(box(3,.9,1.2,P.white,0,0,-.4),box(3.2,.14,1.5,0x3a7f93,0,.9,-.4),cyl(.28,.22,1.9,P.white,1.9,0,-.4,10),cyl(.42,.34,.4,P.glass,1.9,1.9,-.4,10),box(1.8,.05,8.5,0x7b868a,-3,0,0));for(let i=-3;i<=3;i++)g.add(box(.12,.02,.6,P.white,-3,.05,i*1.15));
    const a=MODELS.plane();a.position.set(-3,.35,1.8);g.add(a);return g;},
  plane(){const b=cyl(.26,.26,2.2,P.white,0,0,0,12);b.rotation.x=Math.PI/2;b.position.set(0,.2,0);const g=G(b,ball(.26,P.white,0,.2,-1.1,1,1,1.4),box(2.8,.07,.5,0xdfe6e8,0,.12,0),box(1,.06,.3,0xdfe6e8,0,.25,1),box(.07,.6,.4,P.red,0,.3,1));return g;},
  dune(){const g=new THREE.Group();const geo=new THREE.PlaneGeometry(15,10,64,44);geo.rotateX(-Math.PI/2);const p=geo.attributes.position;
    for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),e=Math.max(0,1-Math.pow(x/7.4,2)-Math.pow(z/4.9,2));
      const crest=2.5*Math.exp(-Math.pow((z+1.4+Math.sin(x*.45)*.7)/1.25,2)),b=1.1*Math.exp(-(Math.pow(x-3.4,2)/5+Math.pow(z-1.7,2)/2.2)),c=.9*Math.exp(-(Math.pow(x+4,2)/4+Math.pow(z-1.4,2)/2));
      p.setY(i,-.25+Math.pow(e,.55)*(.35+crest+b+c+.05*Math.sin((x+z*2.2)*5)));}
    geo.computeVertexNormals();const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:0xe3c27f,roughness:1}));m.castShadow=m.receiveShadow=true;g.add(m);
    const cam=(x,y,z,r)=>{const c=0xb98249,k=G(ball(.42,c,0,.75,0,1.35,.85,.8),ball(.2,c,-.12,1.1,0,1,1.1,.8),box(.14,.62,.14,c,.55,.75,0),ball(.17,c,.7,1.42,0,1.5,.9,.9));for(const a of[-.32,.32])for(const b of[-.16,.16])k.add(box(.09,.6,.09,c,a,0,b));k.add(box(.4,.12,.62,P.red,-.12,1.05,0));k.position.set(x,y,z);k.rotation.y=r;return k;};
    g.add(cam(-1.6,.42,2.3,.4),cam(.6,.4,2.7,.2));return g;},
  sandmuseum(){const s=0xdcb871,g=G(box(4,1.7,2.6,0xe7e2d6,0,0,0),box(4.2,.2,2.8,0x7d6a4d,0,1.7,0),box(2.8,1.1,.1,P.glass,0,.3,1.32));const c=G(box(1.1,.6,1.1,s,0,0,0),cyl(.22,.26,1,s,-.38,.6,-.38,10),cyl(.22,.26,1.3,s,.38,.6,-.38,10),cyl(.18,.24,.8,s,0,.6,.35,10),cyl(0,.3,.5,s,-.38,1.6,-.38,10),cyl(0,.3,.5,s,.38,1.9,-.38,10),cyl(0,.26,.45,s,0,1.4,.35,10));c.position.set(2.9,0,1.6);g.add(c);return g;},
  figuremuseum(){const g=G(cyl(2,2,.2,0xd5cfc0,0,0,0,40));for(let i=0;i<3;i++){g.add(cyl(1.75,1.75,.85,P.white,0,.2+i*.95,0,40,{flatShading:false}),cyl(1.95,1.95,.1,0xd9b8a0,0,1.05+i*.95,0,40,{flatShading:false}));for(let a=0;a<18;a++){const w=box(.36,.46,.05,0x4d7480,Math.sin(a*Math.PI/9)*1.75,.4+i*.95,Math.cos(a*Math.PI/9)*1.75);w.rotation.y=a*Math.PI/9;g.add(w);}}
    g.add(cyl(.6,.6,.5,P.white,0,3.05,0,24));const r=robot(1.55);r.position.set(0,3.5,0);g.add(r);const q=robot(.95,0xf6d9e6);q.position.set(1.9,.1,1.9);g.add(q);return g;},
  storehouse(){const g=new THREE.Group();for(let i=0;i<4;i++){const x=-2.6+i*1.75;g.add(box(1.5,1.3,1.9,i%2?0xf6f3ea:0xffffff,x,.25,0),box(1.52,.45,1.92,0x4b3a30,x,.1,0),roof(1.8,.75,2.2,P.tile,x,1.55,0),box(.35,.5,.05,0x4b3a30,x,.75,.97));}
    g.add(box(7.6,.08,.9,P.water,0,.02,1.8,{roughness:.2}));for(let i=0;i<3;i++)g.add(box(.7,.14,1.1,0x9aa3a5,-1.8+i*1.8,.12,1.8));return g;},
  street(){const g=G(box(6.4,.06,1.3,0xd8d3c6,0,0,0));const cs=[0x8f6f56,0xb9ab91,0x6f8790,0xa98a6a,0x7d6a5c];for(const s of[1,-1])for(let i=0;i<5;i++){const x=-2.5+i*1.25;g.add(box(1.05,.95,.95,cs[(i+(s>0?2:0))%5],x,0,s*1.3),roof(1.2,.45,1.1,0x4a5358,x,.95,s*1.3));}
    for(let i=0;i<6;i++){const x=-2.7+i*1.08,z=i%2?.52:-.52;g.add(cyl(.03,.03,.7,P.dark,x,0,z,6),ball(.17,0xef8a4a,x,.82,z,1,1.25,1,{emissive:0xd8571f,emissiveIntensity:.45,flatShading:false}));}return g;},
  market(){const g=G(box(5,1.1,2.5,0xf3f1ea,0,0,0),roof(3.1,.95,5.4,0x2c7f8b,0,0,0));g.children[1].rotation.y=Math.PI/2;g.children[1].position.set(-2.7,1.1,0);for(let i=0;i<5;i++)g.add(box(.8,.55,.06,[0x35505a,0x4d6d78][i%2],-1.9+i*.95,.1,1.27),box(.85,.1,.6,[P.red,P.white][i%2],-1.9+i*.95,.8,1.5));const c=crab(1.25);c.position.set(0,1.85,0);g.add(c);return g;},
  boat(){const g=G(box(.7,.35,1.8,P.white,0,-.05,0),box(.72,.12,1.82,0x2c6fa0,0,.1,0),box(.45,.45,.5,P.white,0,.3,.3),cyl(.03,.03,.9,P.dark,0,.6,.1,5));return g;},
  garden(){const g=G(cyl(3.1,3.2,.15,0xe9e5d8,0,0,0,40,{flatShading:false}));const pond=cyl(1.25,1.25,.05,P.water,-.5,.14,.7,28,{roughness:.15,flatShading:false});pond.scale.z=.7;g.add(pond);
    for(const[x,z,s]of[[1.5,-.3,.7],[1.9,.5,.45],[-1.9,-.4,.55],[.7,-1.3,.6],[-.6,.55,.2]])g.add(ball(s*.55,P.rock,x,.2,z,1,.8,1,{flatShading:true}));
    for(const[x,z,s]of[[2.1,-.9,1.25],[-1.4,-1.4,1.5],[.1,-1.9,1.1],[-2.3,.7,1],[1.2,1.6,.9]]){const t=pine(s,true);t.position.set(x,.1,z);g.add(t);}
    g.add(box(2,.9,.9,0x5a4234,.3,.12,-2.5),roof(1.3,.5,2.4,0x3d474c,.3,1,-2.5));g.children.at(-1).rotation.y=Math.PI/2;g.children.at(-1).position.set(-.9,1,-2.5);return g;},
  castle(){const k=0x2a3237,g=G(hip(4.4,1.3,3.8,0x9aa19f,0,0,0,.82));const t=(w,h,d,y)=>{g.add(box(w,h*.45,d,P.white,0,y+h*.55,0),box(w+.04,h*.55,d+.04,k,0,y,0));};
    t(2.9,1,2.4,1.3);g.add(hip(3.7,.55,3.2,0x4b565b,0,2.3,0,.68));t(2.2,.9,1.8,2.75);g.add(hip(2.9,.5,2.5,0x4b565b,0,3.65,0,.6));t(1.4,.8,1.15,4.05);g.add(roof(2,.75,1.9,0x4b565b,0,4.85,0));for(const s of[1,-1])g.add(box(.12,.4,.12,P.gold,0,5.5,s*.85));return g;},
  ruins(){const g=G(cyl(2,3.6,1.8,P.land2,0,0,0,18),cyl(1.45,1.75,.9,0xa3aaa7,0,1.8,0,8),cyl(1.2,1.3,.4,0xb6bcb8,0,2.7,0,8));for(let i=0;i<9;i++){const a=i*.7+.2,t=pine(.85);t.position.set(Math.cos(a)*2.7,.75,Math.sin(a)*2.7);g.add(t);}g.add(box(.6,.12,.18,P.wood,.2,3.2,0));return g;},
  onsen(){const g=G(cyl(2,2.15,.3,P.rock,0,0,0,12));const w=cyl(1.65,1.65,.06,0x8fd6d6,0,.29,0,24,{roughness:.15,flatShading:false});g.add(w);for(let i=0;i<11;i++){const a=i*.571;g.add(ball(.36,[P.rock,0x77868c,0xa5b0b3][i%3],Math.cos(a)*1.85,.3,Math.sin(a)*1.85,1,.8,1,{flatShading:true}));}
    g.add(box(2.2,1.3,1.2,0xefe7d6,0,0,-2.4),roof(1.7,.6,2.6,0x5a4a6c,0,0,0));g.children.at(-1).rotation.y=Math.PI/2;g.children.at(-1).position.set(-1.3,1.3,-2.4);for(let i=0;i<3;i++)g.add(box(.46,.5,.04,0x7a56b8,-.5+i*.5,.6,-1.78));
    const s=[];for(let i=0;i<4;i++){const p=ball(.3,0xffffff,-.6+i*.4,1,(i%2)*.5-.2,1,1,1,{transparent:true,opacity:.6,flatShading:false});p.castShadow=false;p.userData.steam=i*.8;s.push(p);}g.add(...s);return g;},
  store(){const g=G(box(3.6,1.8,2.4,0xf0ead9,0,0,0),box(3.8,.7,2.6,0xeebc2d,0,1.4,0),box(2.4,.42,.08,P.dark,0,1.55,1.34),box(2.4,.9,.06,P.glass,0,.1,1.22));for(let i=0;i<3;i++)g.add(box(.28,.05,.55,P.white,-1.1+i*1.1,0,2));return g;},
  hobby(){const g=G(box(3,1.5,2.2,0xf6f4ef,0,0,0),box(3.2,.45,2.4,0xc23f86,0,1.4,0),box(2.2,.85,.06,P.glass,0,.15,1.12));const r=robot(1.35);r.position.set(-.7,1.85,0);const b=ball(.42,0xf3f3f0,.8,2.25,0),t=ball(.425,P.red,.8,2.27,0,1,1,1);b.scale.y=1;t.scale.set(1.01,1.01,1.01);const q=cyl(.44,.44,.07,P.dark,.8,2.22,0,20);g.add(r,cyl(.42,.42,.3,0xf3f3f0,.8,1.85,0,20,{flatShading:false}),ball(.42,0xf0c02f,.8,2.15,0,1,1,1),q);return g;},
  mystery(){const g=G(box(4.4,1.7,2.6,0xf3ead8,0,0,0),box(4.6,.22,2.8,0x9b3a34,0,1.7,0),box(1.5,2.5,1.6,0xe3d3b4,-1.1,0,.75),roof(1.9,.8,1.9,0x9b3a34,-1.1,2.5,.75),box(1.7,.9,.06,P.glass,1,.3,1.32));windows(g,4.4,1.7,2.6,1,5,.6);
    const r=new THREE.Mesh(new THREE.TorusGeometry(.72,.13,10,36),M(0x34424a,{flatShading:false}));r.position.set(1,3,0);const l=cyl(.66,.66,.06,P.glass,0,0,0,30,{flatShading:false});l.rotation.x=Math.PI/2;l.position.set(1,3,0);const h=cyl(.12,.15,1.1,P.wood,0,0,0,10);h.rotation.z=.75;h.position.set(1.95,2.12,0);r.castShadow=true;g.add(r,l,h);return g;},
  illum(){const g=G(box(6,.06,1.5,0xe6e0d4,0,0,0));for(let i=0;i<5;i++)for(const z of[-1.05,1.05]){const x=-2.4+i*1.2;g.add(cyl(.06,.09,.8,P.wood,x,0,z,6));const c=ball(.46,0xd9a93a,x,1.15,z,1,1.25,1);g.add(c);for(let k=0;k<8;k++){const a=k*2.4,y=.75+k*.12,r=.47*Math.sin(Math.PI*(k+1)/9.5)+.03;const l=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),new THREE.MeshBasicMaterial({color:0xfff3b8}));l.position.set(x+Math.cos(a)*r,y,z+Math.sin(a)*r);g.add(l);}}return g;},
  conanstreet(){const g=G(box(6.4,.06,1.3,0xe6d3bd,0,0,0));const cs=[0xb5563f,0xe9dcc0,0x8b4a3c,0xd9c39a,0xa9614a];for(let i=0;i<5;i++){const x=-2.5+i*1.25,t=1+(i%2)*.4;g.add(box(1.1,t,.95,cs[i],x,0,-1.3),roof(1.24,.5,1.1,0x4a3f45,x,t,-1.3),box(.6,.4,.05,P.glass,x,.25,-.8),box(1,.09,.4,[0x4459bd,P.red][i%2],x,.75,-.65));}
    for(let i=0;i<4;i++){const x=-2.4+i*1.6;g.add(cyl(.2,.24,.3,P.rock,x,0,1,10),cyl(.11,.16,.4,0x9a7a45,x,.3,1,10),ball(.13,0x9a7a45,x,.82,1));}return g;},
  // ── 음식 (카드 그림용)
  f_izakaya(){const g=G(box(3.4,.18,2,0x8a5f3d,0,0,0));const b=cyl(.42,.36,1.15,0xf0b338,-1,.18,-.2,20,{transparent:true,opacity:.92,flatShading:false});g.add(b,cyl(.45,.42,.28,0xfffdf6,-1,1.33,-.2,20,{flatShading:false}));const h=new THREE.Mesh(new THREE.TorusGeometry(.27,.07,8,20,3.3),M(0xe4ecec,{flatShading:false}));h.position.set(-1.38,.8,-.2);h.rotation.z=1.5;g.add(h);
    g.add(box(1.7,.09,1.1,0x35505a,.65,.18,.3));for(let i=0;i<3;i++){const z=.0+i*.32;const k=cyl(.025,.025,1.7,0xe8cf9a,0,0,0,6);k.rotation.z=Math.PI/2;k.position.set(.75,.42,z);g.add(k);for(let n=0;n<4;n++)g.add(box(.24,.2,.2,n%2?0x79b35a:0x9a5230,.2+n*.3,.32,z));}
    const l=ball(.42,P.red,1.15,1.75,-.75,1,1.2,1);g.add(l,cyl(.2,.2,.1,P.dark,1.15,2.2,-.75,14),cyl(.2,.2,.1,P.dark,1.15,1.2,-.75,14),cyl(.05,.05,2.4,P.dark,1.72,.1,-.75,8),box(.7,.06,.06,P.dark,1.42,2.42,-.75));return g;},
  f_diner(){const g=G(cyl(1.9,1.5,.16,P.white,0,0,0,40,{flatShading:false}),cyl(1.55,1.5,.03,0xe7efed,0,.15,0,40,{flatShading:false}));for(let i=0;i<5;i++){const c=box(.3,.34,1,0xc98a3c,-.75+i*.34,.17,.35);c.rotation.y=.12;c.rotation.z=.12;g.add(c);}
    g.add(ball(.55,0xfffdf6,-.65,.22,-.7,1.1,.75,1),ball(.4,0x79b35a,.55,.22,-.75,1.3,.7,1,{flatShading:true}),ball(.32,0x8fc26d,.95,.3,-.45,1,.8,1,{flatShading:true}),ball(.17,P.red,.2,.32,-.55),ball(.17,P.red,1.2,.3,-.05));return g;},
  f_cafe(){const g=G(cyl(1.15,.85,.12,P.white,-.55,0,.1,36,{flatShading:false}),cyl(.66,.46,.75,P.white,-.55,.12,.1,30,{flatShading:false}),cyl(.58,.58,.03,0x6b3f26,-.55,.85,.1,30,{flatShading:false}),ball(.2,0xf4e3cc,-.55,.87,.1,1.1,.15,1));const h=new THREE.Mesh(new THREE.TorusGeometry(.24,.07,8,20),M(P.white,{flatShading:false}));h.position.set(-1.22,.52,.1);g.add(h);
    g.add(cyl(.8,.6,.1,0xbfd6d2,1.15,0,.25,30,{flatShading:false}),cyl(.36,.48,.5,0xf2d48a,1.15,.1,.25,24,{flatShading:false}),cyl(.37,.36,.09,0x8a4b22,1.15,.58,.25,24,{flatShading:false}),ball(.13,0xfffdf6,1.15,.74,.25),ball(.09,P.red,1.15,.88,.25));return g;},
  f_crab(){const g=G(cyl(1.9,1.5,.2,0x2d3f47,0,0,0,40,{flatShading:false}),cyl(1.7,1.7,.03,0x3a515a,0,.19,0,40));const c=crab(1.35);c.position.y=.22;g.add(c);g.add(ball(.26,0xf2d34b,-1.15,.36,.95,1.2,.8,.9),box(.5,.05,.3,P.tree,1.1,.23,1,));return g;},
  f_sushi(){const g=G(box(3.6,.16,1.7,0xb98a5b,0,.2,0),box(.16,.2,1.5,0x9c7147,-1.2,0,0),box(.16,.2,1.5,0x9c7147,1.2,0,0));const c=[0xef7f55,0xc93a3f,0xf4efe6,0xf0c04a];for(let i=0;i<4;i++){const x=-1.25+i*.83;const r=ball(.36,0xfffdf6,x,.56,0,.8,.62,1.45),t=ball(.38,c[i],x,.8,0,.92,.36,1.6);g.add(r,t);if(i==3)g.add(box(.74,.36,.16,0x24352f,x,.5,0));else for(let k=0;k<3;k++){const l=box(.6,.02,.04,0xffffff,x,.93,-.28+k*.26,{transparent:true,opacity:.6});l.rotation.y=.35;l.castShadow=false;g.add(l);}}return g;},
  f_meat(){const g=G(cyl(1.75,1.35,.75,0x3a3f42,0,0,0,36,{flatShading:false}),cyl(1.55,1.55,.05,0xff7a3a,0,.6,0,30,{emissive:0xe2491c,emissiveIntensity:.8}));for(let i=-6;i<=6;i++){const x=i*.235,l=2*Math.sqrt(Math.max(0,2.6-x*x));g.add(box(.05,.05,l,0x8f979a,x,.78,0));}
    for(const[x,z,r]of[[-.6,-.45,.3],[.5,-.5,-.4],[-.45,.55,.9],[.65,.45,.1]]){const m=box(.82,.13,.52,0xb5413c,x,.84,z);m.rotation.y=r;const f=box(.1,.14,.5,0xf3d6c8,0,0,0);f.position.set(.12,0,0);const f2=f.clone();f2.position.x=-.2;m.add(f,f2);g.add(m);}return g;},
  bowl(c,soup){const pts=[[0,0],[.65,0],[.7,.14],[1.25,.55],[1.6,1.15],[1.5,1.15],[1.1,.6],[0,.35]].map(a=>new THREE.Vector2(...a));const m=new THREE.Mesh(new THREE.LatheGeometry(pts,44),M(c,{flatShading:false,side:THREE.DoubleSide,roughness:.4}));m.castShadow=m.receiveShadow=true;return G(m,cyl(1.44,1.36,.04,soup,0,.96,0,40,{roughness:.25,flatShading:false}));},
  noodles(g,c,n=16){for(let i=0;i<n;i++){const r=.3+((i*37)%60)/90,a=i*1.1;const t=new THREE.Mesh(new THREE.TorusGeometry(r,.055,6,26,3.6),M(c,{flatShading:false}));t.rotation.x=Math.PI/2+((i%5)-2)*.05;t.rotation.z=a;t.position.set(Math.cos(a)*.3,1.02+(i%4)*.03,Math.sin(a)*.3);t.castShadow=true;g.add(t);}},
  f_udon(){const g=MODELS.bowl(0x27506b,0xd9a55b);MODELS.noodles(g,0xfff6e2,18);g.add(cyl(.42,.42,.09,0xf6a9b0,.6,1.12,-.45,24),cyl(.3,.3,.1,0xfffdf8,.6,1.125,-.45,24));const t=box(.9,.12,.7,0xd99a3c,-.45,1.12,-.25);t.rotation.y=.4;g.add(t);for(let i=0;i<8;i++)g.add(cyl(.09,.09,.06,0x79b35a,.2+Math.cos(i*2)*.3,1.14,.6+Math.sin(i*2)*.2,8));return g;},
  f_ramen(){const g=MODELS.bowl(0xc23c2c,0xe3b878);MODELS.noodles(g,0xf2d071,16);for(let i=0;i<3;i++){const m=cyl(.42,.42,.09,0xb77a5a,-.55+i*.26,1.1+i*.05,-.5+i*.06,20);m.rotation.z=.12;g.add(m);}g.add(ball(.32,0xfffaf0,.65,1.12,.2,1,.6,1.2),ball(.19,0xf09a2a,.65,1.24,.2,1,.6,1.1),box(.75,.9,.05,0x223a33,.1,.95,-1.05));for(let i=0;i<9;i++)g.add(cyl(.08,.08,.06,0x79b35a,-.2+Math.cos(i*2.2)*.34,1.15,.6+Math.sin(i*2.2)*.24,8));return g;}
};

const coast=[[-62,28],[-62,-38],[-52,-45],[-43,-50],[-36,-52],[-33.5,-49.5],[-38,-46],[-45,-40],[-49,-33],[-51,-24],[-50,-13],[-46,-4],[-40,2],[-32,5],[-26,3.5],[-23,-3],[-22.5,-12],[-26,-20],[-30.5,-30],[-34,-38],[-34,-44],[-29,-48],[-21,-48.2],[-13.5,-45],[-12.5,-37],[-11.5,-31],[-7,-28.6],[2,-28.4],[12,-29.6],[21,-29.2],[28,-24.5],[34,-18],[41,-13.5],[50,-11.5],[60,-13],[69,-17],[78,-19.5],[87,-19],[92,-14],[92,28]];
const rails={ saka:[[-4.4,9],[1,7.5],[4.4,2.5],[4.4,-3],[1.5,-9],[-4,-13.5],[-11,-16],[-15.5,-21.5],[-20,-26.5],[-24.5,-32],[-28.5,-38],[-30,-41.5]],
  east:[[-4.4,9],[8,9.5],[20,5.5],[32,-3],[42,-6],[50,-3],[60,-5.5],[68,-3],[76,-.5]], west:[[-4.4,9],[-14,12.4],[-24,10.5],[-33,9.5],[-42,7.5],[-50,2]] };
const roads=[[[0,1.8],[-3,5],[-4.4,8]],[[0,-1.6],[-9,-3],[-17,-9],[-26,-26],[-27.5,-39]],[[-4.4,7.4],[-9.5,-5],[-11.5,-18],[-3,-26.4]],[[0,1.8],[9,-4],[14,-17],[17.5,-24]],[[9,-4],[20,-9],[26,-12]],[[7,8.6],[0,1.8]],[[-27.5,-39],[-18,-39.6],[-15.8,-32]],[[76,-1],[79,-7],[78,-10]],[[50,-2.6],[51,4],[56,5]]];
const v3=a=>new THREE.Vector3(a[0],0,a[1]);
const curveOf=pts=>new THREE.CatmullRomCurve3(pts.map(v3),false,'centripetal');
function ribbon(curve,w,y,mat,n=90){const pos=[],idx=[];for(let i=0;i<=n;i++){const p=curve.getPointAt(i/n),t=curve.getTangentAt(i/n),nx=-t.z*w/2,nz=t.x*w/2;pos.push(p.x+nx,y,p.z+nz,p.x-nx,y,p.z-nz);if(i<n){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.receiveShadow=true;return m;}
const inside=(x,z)=>{let c=false;for(let i=0,j=coast.length-1;i<coast.length;j=i++){const[a,b]=coast[i],[d,e]=coast[j];if((b>z)!==(e>z)&&x<(d-a)*(z-b)/(e-b)+a)c=!c;}return c;};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

export function lights(scene,big){scene.add(new THREE.HemisphereLight(0xf4fbff,0xb9b08f,1.75));const s=new THREE.DirectionalLight(0xfff0d6,2.5);s.castShadow=true;s.shadow.bias=-.0006;s.shadow.normalBias=.05;
  const c=s.shadow.camera;if(big){s.position.set(-32,58,38);s.target.position.set(15,0,-10);s.shadow.mapSize.set(4096,4096);c.left=-85;c.right=85;c.top=62;c.bottom=-62;c.far=190;}else{s.position.set(-4,8,5);s.shadow.mapSize.set(1024,1024);c.left=c.bottom=-6;c.right=c.top=6;c.far=30;}
  scene.add(s,s.target);return s;}

export function createWorld(canvas,{reduced=false}={}){
  const small=Math.min(innerWidth,innerHeight)<600;
  const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
  r.setPixelRatio(Math.min(devicePixelRatio||1,small?1.75:2));r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.02;
  const scene=new THREE.Scene();const sun=lights(scene,true);if(small)sun.shadow.mapSize.set(2048,2048);
  const cam=new THREE.PerspectiveCamera(30,1,2,1400);

  // 바다 판과 땅
  const slab=new THREE.Shape(),X0=-66,X1=96,Z0=-60,Z1=32,q=7;slab.moveTo(X0+q,-Z0);slab.lineTo(X1-q,-Z0);slab.quadraticCurveTo(X1,-Z0,X1,-Z0-q);slab.lineTo(X1,-Z1+q);slab.quadraticCurveTo(X1,-Z1,X1-q,-Z1);slab.lineTo(X0+q,-Z1);slab.quadraticCurveTo(X0,-Z1,X0,-Z1+q);slab.lineTo(X0,-Z0-q);slab.quadraticCurveTo(X0,-Z0,X0+q,-Z0);
  const sg=new THREE.ExtrudeGeometry(slab,{depth:4,bevelEnabled:true,bevelSize:.5,bevelThickness:.5,bevelSegments:3});sg.rotateX(-Math.PI/2);const sm=new THREE.Mesh(sg,[M(P.sea,{roughness:.35,flatShading:false}),M(P.seaDeep,{flatShading:false})]);sm.position.y=-5.9;sm.receiveShadow=true;scene.add(sm);
  const c=new THREE.SplineCurve(coast.slice(1,-1).map(a=>new THREE.Vector2(a[0],-a[1]))).getPoints(260);const ls=new THREE.Shape([new THREE.Vector2(-62,-28),...c,new THREE.Vector2(92,-28)]);
  const lg=new THREE.ExtrudeGeometry(ls,{depth:.7,bevelEnabled:true,bevelSize:.9,bevelThickness:.7,bevelSegments:2});lg.rotateX(-Math.PI/2);const land=new THREE.Mesh(lg,[M(P.land,{flatShading:false}),M(P.sand,{flatShading:false})]);land.position.y=-1.4;land.receiveShadow=true;scene.add(land);
  const isl=cyl(3.6,4.2,.9,P.land,-39,-1.2,-20,18);isl.scale.z=.7;scene.add(isl);
  // 다리
  for(let i=0;i<9;i++){const t=i/8,y=Math.sin(t*Math.PI)*2.2;const b=box(1.35,.18,.9,P.white,-34.2-t*8.4,y-.35,-45+t*2.4);b.rotation.y=.28;b.rotation.z=Math.cos(t*Math.PI)*-.5;scene.add(b);if(i>0&&i<8)scene.add(box(.3,y+1,.3,0xcfd6d6,-34.2-t*8.4,-1.3,-45+t*2.4));}

  // 밭
  for(let i=0;i<34;i++){const x=-60+rnd()*148,z=-30+rnd()*56;if(![[-2,-2],[2,2],[-2,2],[2,-2]].every(o=>inside(x+o[0],z+o[1]))||PLACES.some(p=>Math.hypot(p.pos[0]-x,p.pos[1]-z)<6)||Math.hypot(x-29,z-16)<15)continue;const m=box(2.6+rnd()*2.4,.05,2+rnd()*2,[P.field,P.field2,P.land2][i%3],x,0,z);m.rotation.y=rnd()*.5;m.castShadow=false;scene.add(m);}
  // 길과 철로
  const rm=M(P.road,{flatShading:false});roads.forEach((a,i)=>scene.add(ribbon(curveOf(a),.75,.045+i*.002,rm,60)));
  const RC={};for(const k in rails){RC[k]=curveOf(rails[k]);scene.add(ribbon(RC[k],.95,.07,M(0xc7bda9,{flatShading:false}),160),ribbon(RC[k],.62,.09,M(P.rail,{flatShading:false}),160),ribbon(RC[k],.38,.1,M(0xc7bda9,{flatShading:false}),160));}

  // 다이센
  const mg=new THREE.ConeGeometry(14,15,40,16);const mp=mg.attributes.position,col=[];const cc=new THREE.Color();for(let i=0;i<mp.count;i++){let x=mp.getX(i),y=mp.getY(i),z=mp.getZ(i);const a=Math.atan2(z,x),h=(y+7.5)/15,n=Math.sin(a*7)*.55+Math.sin(a*13+2)*.35;const k=1+n*.13*(1-h*.4);mp.setXYZ(i,x*k,h>.93?y-1.3+n*.5:y+n*.25*h,z*k);}
  const mg2=mg.toNonIndexed();const p2=mg2.attributes.position;for(let i=0;i<p2.count;i+=3){const y=(p2.getY(i)+p2.getY(i+1)+p2.getY(i+2))/3+7.5+Math.sin(i)*.7;cc.setHex(y>6.8?P.snow:y>4.6?(i%2?0xdfe8e6:0x9aa9a0):y>2?0x7fa074:P.land2);for(let k=0;k<3;k++)col.push(cc.r,cc.g,cc.b);}
  mg2.setAttribute('color',new THREE.Float32BufferAttribute(col,3));mg2.computeVertexNormals();const mt=new THREE.Mesh(mg2,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1}));mt.position.set(29,7.2,16);mt.castShadow=mt.receiveShadow=true;scene.add(mt);

  // 모형 놓기
  const spots=new THREE.Group();scene.add(spots);const steam=[],anchors={};
  const scaleOf={hotel:1.15,station:1,dune:1,castle:1,ruins:.95,store:.9,garden:1.05,street:.85,illum:.5,conanstreet:.72,mystery:.85};
  const rc={crab:0xd8412a,sea:0x1c7fb0,meat:0x9b3558,udon:0xa86c08,ramen:0xb5541f,izakaya:0x7a4a86,cafe:0x7b5a3c,diner:0x3f7a58,shop:0x6d5bb5,figure:0xc23f86};
  for(const p of PLACES){let g,top=1.9;
    if(p.cat==='market')g=MODELS.market();else if(p.model)g=MODELS[p.model]();
    else{g=G(box(1.05,.85,1,P.white,0,0,0),roof(1.3,.55,1.2,rc[p.cat]||P.tile,0,.85,0),box(.5,.45,.05,rc[p.cat]||P.dark,0,.05,.51));top=1.5;}
    if(scaleOf[p.model])g.scale.setScalar(scaleOf[p.model]);
    g.position.set(p.pos[0],0,p.pos[1]);
    if(p.id==='ouland')g.rotation.y=.2;if(p.id==='airport')g.rotation.y=-.5;
    if(p.model||p.cat==='market'){const b=new THREE.Box3().setFromObject(g);top=b.max.y;}else top+=g.position.y;
    anchors[p.id]=new THREE.Vector3(p.pos[0],top+.5,p.pos[1]);g.traverse(o=>{o.userData.pid=p.id;if(o.userData.steam!==undefined)steam.push(o);});spots.add(g);}
  for(const[x,z,a]of[[-15,-48.8,.6],[-10.6,-42,1.2],[-11,-39,1],[20,-34,.4],[-28,-54,2]]){const b=MODELS.boat();b.position.set(x,-1.2,z);b.rotation.y=a;b.userData.bob=x;steam.push(b);scene.add(b);}

  // 마을 집과 나무
  const railPts=Object.values(RC).flatMap(c=>c.getSpacedPoints(60)),roadPts=roads.flatMap(a=>curveOf(a).getSpacedPoints(24));
  const free=(x,z,d)=>inside(x,z)&&inside(x+1,z+1)&&inside(x-1,z-1)&&!PLACES.some(p=>Math.hypot(p.pos[0]-x,p.pos[1]-z)<(p.id==='dune'?9:p.model||p.cat==='market'?d+2.1:d))&&!railPts.some(p=>Math.hypot(p.x-x,p.z-z)<1.15)&&!roadPts.some(p=>Math.hypot(p.x-x,p.z-z)<1.05)&&Math.hypot(x-29,z-16)>14.5;
  const towns=[[-4,-1,14,230],[-26,-42,7,60],[15,-21,6,34],[26,-12,4,16],[52,2,6,46],[77,1,7,54],[-52,1,7,52],[-34,10,4,16]];const hs=[];for(const[a,b,R,n]of towns)for(let i=0;i<n;i++){const t=rnd()*6.283,k=Math.sqrt(rnd())*R,x=a+Math.cos(t)*k,z=b+Math.sin(t)*k;if(free(x,z,1.35)&&!hs.some(h=>Math.hypot(h[0]-x,h[1]-z)<1.05))hs.push([x,z,.45+rnd()*(k<R*.5?1.05:.4),rnd()]);}
  const D=new THREE.Object3D(),ig=new THREE.BoxGeometry(1,1,1);ig.translate(0,.5,0);const hm=new THREE.InstancedMesh(ig,new THREE.MeshStandardMaterial({roughness:.9}),hs.length),hr=new THREE.InstancedMesh(ig,new THREE.MeshStandardMaterial({roughness:.9}),hs.length);
  const wc=[0xf4efe3,0xe8e4d8,0xdfe5e4,0xf3e6d2],rc2=[0x6e8791,0x8a939a,0xb0826a,0x59707b,0x9aa58f];hs.forEach(([x,z,h,k],i)=>{const w=.7+k*.35;D.position.set(x,0,z);D.rotation.y=Math.round(k*4)*.39;D.scale.set(w,h,.75);D.updateMatrix();hm.setMatrixAt(i,D.matrix);hm.setColorAt(i,cc.setHex(wc[i%4]));D.position.y=h;D.scale.set(w+.1,.14,.86);D.updateMatrix();hr.setMatrixAt(i,D.matrix);hr.setColorAt(i,cc.setHex(rc2[i%5]));});
  hm.castShadow=hm.receiveShadow=hr.castShadow=true;scene.add(hm,hr);
  const ts=[];for(let i=0;i<1500&&ts.length<430;i++){const x=-61+rnd()*152,z=-50+rnd()*77;if(free(x,z,2)&&!hs.some(h=>Math.hypot(h[0]-x,h[1]-z)<.9))ts.push([x,z,.55+rnd()*.7]);}
  const tg=new THREE.IcosahedronGeometry(.62,0);tg.translate(0,.85,0);const tk=new THREE.CylinderGeometry(.07,.1,.5,5);tk.translate(0,.25,0);const tm=new THREE.InstancedMesh(tg,new THREE.MeshStandardMaterial({flatShading:true,roughness:1}),ts.length),tt=new THREE.InstancedMesh(tk,M(P.wood),ts.length);ts.forEach(([x,z,s],i)=>{D.position.set(x,0,z);D.rotation.set(0,x,0);D.scale.set(s,s*1.15,s);D.updateMatrix();tm.setMatrixAt(i,D.matrix);tt.setMatrixAt(i,D.matrix);tm.setColorAt(i,cc.setHex([P.tree,P.tree2,P.pine,0x8aa86a][i%4]));});tm.castShadow=true;scene.add(tm,tt);

  // 탈것
  const train=G();for(let i=0;i<2;i++){const w=G(box(.62,.6,1.7,P.white,0,.1,0),box(.64,.16,1.72,P.red,0,.22,0),box(.64,.2,1.4,0x34505b,0,.42,0));w.position.z=i*1.85;train.add(w);}
  const taxi=G(box(.7,.32,1.3,0x1d3b48,0,.12,0),box(.6,.3,.7,0x9fd3dc,0,.44,.05),box(.24,.12,.14,P.gold,0,.74,.05));const walkers=G();for(const[x,cl]of[[-.24,0x4459bd],[.24,P.red]]){walkers.add(cyl(.13,.18,.46,cl,x,.1,0,10),ball(.15,0xf3cda6,x,.72,0),ball(.155,P.dark,x,.77,.03,1,.75,1));}walkers.add(box(.2,.3,.14,P.gold,.52,.05,.12));
  train.scale.setScalar(1.25);taxi.scale.setScalar(1.15);walkers.scale.setScalar(1.7);for(const o of[train,taxi,walkers]){o.visible=false;scene.add(o);}
  const amb=train.clone();amb.visible=true;amb.scale.setScalar(1);scene.add(amb);

  // 선택한 곳까지 가는 길
  let route=null;const routeG=new THREE.Group();scene.add(routeG);const H=[0,1.6],byId=Object.fromEntries(PLACES.map(p=>[p.id,p]));
  const near=(c,x,z)=>{let b=0,bd=1e9;for(let i=0;i<=200;i++){const p=c.getPointAt(i/200),d=Math.hypot(p.x-x,p.z-z);if(d<bd){bd=d;b=i/200;}}return b;};
  function setRoute(id){routeG.clear();route=null;for(const o of[train,taxi,walkers])o.visible=false;const p=byId[id];if(!p||id==='hotel')return;const t=[p.pos[0],p.pos[1]+1.3],segs=[];
    if(p.area){const k=p.area==='saka'?'saka':p.area,c=RC[k],e=p.z==='air'?near(c,-21.5,-27.5):p.area==='saka'?1:p.z==='kura'?near(c,50,-3):p.z==='conan'?near(c,41,-5.8):p.z==='adachi'?near(c,-33,9.5):1;const pts=[];for(let i=0;i<=60;i++){const q=c.getPointAt(i/60*e);pts.push([q.x,q.z]);}
      segs.push(['walk',curveOf([H,[-2.6,5],rails.saka[0]])],['train',curveOf(pts)]);const s=pts.at(-1),wk=p.wk||['mizuki','uokura','airport','conanmuseum','conanstreet'].includes(id);if(Math.hypot(s[0]-t[0],s[1]-t[1])>1)segs.push([wk?'walk':'taxi',curveOf([s,[(s[0]+t[0])/2+.8,(s[1]+t[1])/2+.8],t])]);}
    else{const mx=(H[0]+t[0])/2,mz=(H[1]+t[1])/2,far=p.w>30||p.w===null;segs.push([far?'taxi':'walk',curveOf([H,[mx+(t[1]-H[1])*.08,mz-(t[0]-H[0])*.08],t])]);}
    const cm={walk:0xf2b632,train:P.red,taxi:0x1d3b48};for(const[k,c]of segs){const n=Math.max(4,Math.round(c.getLength()/(k==='train'?1.15:.75)));const im=new THREE.InstancedMesh(new THREE.SphereGeometry(k==='train'?.26:.2,10,8),new THREE.MeshBasicMaterial({color:cm[k]}),n);for(let i=0;i<n;i++){const q=c.getPointAt((i+.5)/n);D.position.set(q.x,.32,q.z);D.rotation.set(0,0,0);D.scale.set(1,.55,1);D.updateMatrix();im.setMatrixAt(i,D.matrix);}routeG.add(im);}
    const sp={walk:3.2,taxi:8,train:15};route={segs:segs.map(([k,c])=>({k,c,T:Math.max(.9,c.getLength()/sp[k])})),t:0};}
  const veh={walk:walkers,taxi,train};
  const place=(o,c,u)=>{const q=c.getPointAt(Math.min(.999,Math.max(.001,u))),t=c.getTangentAt(Math.min(.999,Math.max(.001,u)));o.position.set(q.x,.1,q.z);o.rotation.y=Math.atan2(-t.x,-t.z);};

  // 카메라
  const ctl=new MapControls(cam,canvas);ctl.enableDamping=true;ctl.dampingFactor=.09;ctl.minDistance=13;ctl.maxDistance=760;ctl.maxPolarAngle=1.18;ctl.minPolarAngle=.25;ctl.zoomToCursor=true;ctl.panSpeed=1.1;
  const pad={l:0,b:0,t:0};let W=1,Hh=1,fly=null;
  const lay=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;W=w;Hh=h;r.setSize(w,h,false);cam.aspect=w/h;
    cam.setViewOffset(w,h,-pad.l/2,(pad.b-pad.t)/2,w,h);cam.updateProjectionMatrix();};
  new ResizeObserver(()=>{lay();kick();}).observe(canvas);
  function flyTo(x,z,dist,az=-.32,pol=.83,ms=1100){const tg=new THREE.Vector3(x,0,z);const p=new THREE.Vector3(Math.sin(pol)*Math.sin(az),Math.cos(pol),Math.sin(pol)*Math.cos(az)).multiplyScalar(dist).add(tg);if(reduced||!ms){ctl.target.copy(tg);cam.position.copy(p);ctl.update();fly=null;}else fly={a:cam.position.clone(),b:p,c:ctl.target.clone(),d:tg,t:0,T:ms/1000};kick();}
  // 화면에 담을 가로·세로 크기에 맞춰 거리 계산
  const fit=(w,d)=>{const vh=Math.max(120,Hh-pad.b-pad.t),vw=Math.max(200,W-pad.l),f=Math.tan(cam.fov*Math.PI/360)*2;return Math.max(w/(f*vw/Hh),d*.8/(f*vh/Hh));};
  const VIEWS={all:[15,-13,172,98],city:[-4,.5,30,27],saka:[-23,-38,23,24],east:[63,-3,56,34],west:[-44,3,34,36],trip:[8,-20,84,56],wtrip:[-18,-7,50,88],eve:[5,-8,42,42],air:[-20,-26.5,14,14],conan:[40.6,-9.4,20,12],dune:[80.5,-9.5,20,14],kura:[55.5,5.5,17,12],matsue:[-52.4,-7.6,12,12],adachi:[-32.5,15.5,13,11]};
  const view=(k,ms)=>{const v=VIEWS[k];flyTo(v[0],v[1],fit(v[2],v[3]),k==='all'?-.12:-.28,k==='all'?.78:.84,ms);};
  const focus=(id)=>{const p=byId[id];flyTo(p.pos[0],p.pos[1],fit(p.model||p.cat==='market'?22:17,p.model||p.cat==='market'?20:15));};

  // 그리기
  let last=0,run=false,on=true,cb=()=>{},idle=0;const el=new THREE.Clock();const v=new THREE.Vector3();
  function kick(){idle=0;if(!run&&on&&!document.hidden){run=true;last=performance.now();requestAnimationFrame(tick);}}
  function step(dt,T){
    if(fly){fly.t+=dt/fly.T;const k=Math.min(1,fly.t),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;cam.position.lerpVectors(fly.a,fly.b,e);ctl.target.lerpVectors(fly.c,fly.d,e);if(k>=1)fly=null;cam.lookAt(ctl.target);}else ctl.update();
    const lx=Math.max(-62,Math.min(92,ctl.target.x))-ctl.target.x,lz=Math.max(-56,Math.min(28,ctl.target.z))-ctl.target.z;if(lx||lz){ctl.target.x+=lx;ctl.target.z+=lz;cam.position.x+=lx;cam.position.z+=lz;}
    if(!reduced){for(const s of steam){if(s.userData.bob!==undefined){s.position.y=-1.2+Math.sin(T*1.4+s.userData.bob)*.08;continue;}const k=((T*.35+s.userData.steam*.31)%1);s.position.y=.6+k*2.2;s.scale.setScalar(.5+k*1.1);}
      const u=(T*.035)%2;place(amb,RC.east,u<1?u:2-u);if(u>=1)amb.rotation.y+=Math.PI;}
    if(route){if(!reduced)route.t+=dt;let t=route.t,i=0;const sum=route.segs.reduce((a,s)=>a+s.T,0);if(t>sum+1.4)route.t=t=0;if(reduced){i=route.segs.length-1;t=route.segs[i].T*.72;}else while(i<route.segs.length-1&&t>route.segs[i].T){t-=route.segs[i].T;i++;}for(const o of[train,taxi,walkers])o.visible=false;const s=route.segs[i],o=veh[s.k];o.visible=true;place(o,s.c,Math.min(1,t/s.T));if(s.k==='walk'&&!reduced)o.position.y=.1+Math.abs(Math.sin(T*9))*.12;}
    r.render(scene,cam);cb();}
  function tick(now){if(!on||document.hidden){run=false;return;}const dt=(now-last)/1000;if(dt>=(small?.030:.015)){last=now;step(Math.min(.05,dt),el.getElapsedTime());idle+=dt;}if(reduced&&!fly&&idle>1.5){run=false;return;}requestAnimationFrame(tick);}
  ctl.addEventListener('start',()=>{fly=null;kick();});ctl.addEventListener('change',()=>{if(!run)kick();});document.addEventListener('visibilitychange',kick);
  const ray=new THREE.Raycaster();let down=null;canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];kick();});
  const pick=e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return null;const b=canvas.getBoundingClientRect(),n=new THREE.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(n,cam);const h=ray.intersectObjects(spots.children,true)[0];return h?h.object.userData.pid:'';};
  lay();
  return {anchors,setRoute,view,focus,pick,kick,step,cam,
    project(id){v.copy(anchors[id]).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*Hh,v.z<1];},
    dist:()=>cam.position.distanceTo(ctl.target),size:()=>[W,Hh],
    pad(o){Object.assign(pad,o);lay();},onFrame(f){cb=f;},pause(b){on=!b;kick();}};
}
