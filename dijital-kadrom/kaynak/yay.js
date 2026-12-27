import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const SEG=960,RAD=9,SARIM=30,R=1.25,LEN=2*Math.PI*R;
export function yayKur(tuval,renkler){
  const r3=new THREE.WebGLRenderer({canvas:tuval,alpha:true,antialias:true,powerPreference:'high-performance'});
  r3.toneMapping=THREE.NoToneMapping;
  const sahne=new THREE.Scene(),kam=new THREE.PerspectiveCamera(35,1,.1,50);kam.position.z=8;
  const pm=new THREE.PMREMGenerator(r3);sahne.environment=pm.fromScene(new RoomEnvironment(),.04).texture;sahne.environmentIntensity=.42;
  const gun=new THREE.DirectionalLight(0xffffff,1.9);gun.position.set(-3,5,6);sahne.add(gun);
  const arka=new THREE.DirectionalLight(0xa88bff,1.1);arka.position.set(4,-3,-4);sahne.add(arka);
  const V=(SEG+1)*RAD,poz=new Float32Array(V*3),nor=new Float32Array(V*3),ren=new Float32Array(V*3),ix=[];
  for(let i=0;i<SEG;i++)for(let j=0;j<RAD;j++){const a=i*RAD+j,b=i*RAD+(j+1)%RAD,c=a+RAD,d=b+RAD;ix.push(a,b,c,b,d,c)}
  const geo=new THREE.BufferGeometry(),A=x=>new THREE.BufferAttribute(x,3).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position',A(poz));geo.setAttribute('normal',A(nor));geo.setAttribute('color',A(ren));geo.setIndex(ix);
  const mat=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.28,metalness:.12,clearcoat:1,clearcoatRoughness:.18});
  const ag=new THREE.Mesh(geo,mat);ag.frustumCulled=false;const grup=new THREE.Group();grup.add(ag);sahne.add(grup);
  const C=renkler.map(h=>new THREE.Color(h)),sonuk=new THREE.Color('#2f2360');
  const d={k:1,x:0,y:0,o:.4,rx:-.5,ry:.3,rz:0,kay:0,sonuk:0,goster:1};
  const agirlik=new Float32Array(6);let secili=-1,siddet=0,W=1,H=1,fx=0,fy=0,mx=0,my=0;
  const P=new THREE.Vector3(),Pn=new THREE.Vector3(),T=new THREE.Vector3(),N1=new THREE.Vector3(),N2=new THREE.Vector3(),c=new THREE.Color();
  function nokta(u,rad,t,vP,vN){
    const k=Math.max(d.k,.0001),a=k*2*Math.PI*(u-.5),q=LEN/(2*Math.PI*k),ca=Math.cos(a),sa=Math.sin(a);
    // merkez çizgisi yay, k=0'da düz
    const cx=q*sa,cy=q*(1-ca)-(k>.02?LEN*k*.1592*k:0),f=u*SARIM*2*Math.PI+t*.35,cf=Math.cos(f),sf=Math.sin(f);
    const nx=-sa*cf,ny=ca*cf,nz=sf;vN.set(nx,ny,nz);vP.set(cx+nx*rad,cy+ny*rad,nz*rad);
  }
  function yaricap(u,t){let b=0;for(let i=0;i<6;i++){const m=(i+.5)/6;let e=Math.abs(u-m);if(d.k>.5)e=Math.min(e,1-e);b+=agirlik[i]*Math.exp(-e*e*150)}
    return .36*(1+b*(.34+siddet*.5*(1+.5*Math.sin(t*11+u*60))))+.012*Math.sin(t*1.3+u*18)}
  function ciz(t){
    if(d.goster<.01){r3.clear();return}
    for(let i=0;i<6;i++)agirlik[i]+=((i===secili?1:0)-agirlik[i])*.09;
    fx+=(mx-fx)*.05;fy+=(my-fy)*.05;
    for(let i=0;i<=SEG;i++){const u=i/SEG;nokta(u,yaricap(u,t),t,P,N1);const u2=u+.0008;nokta(u2,yaricap(u2,t),t,Pn,N2);
      T.subVectors(Pn,P).normalize();N1.addScaledVector(T,-N1.dot(T)).normalize();N2.crossVectors(T,N1);
      const s=u*6-.5,i0=Math.floor(s),f0=THREE.MathUtils.smoothstep(s-i0,.36,.64),a0=(i0+6)%6,a1=(i0+1)%6;
      c.copy(C[a0]).lerp(C[a1],f0);const on=agirlik[a0]*(1-f0)+agirlik[a1]*f0;c.lerp(sonuk,d.sonuk*(1-Math.min(1,on)));
      const uc=d.k<.98?Math.min(1,Math.min(u,1-u)*160):1,tr=.05*uc;
      for(let j=0;j<RAD;j++){const w=j/RAD*2*Math.PI,cw=Math.cos(w),sw=Math.sin(w),v=(i*RAD+j)*3;
        const nx=N1.x*cw+N2.x*sw,ny=N1.y*cw+N2.y*sw,nz=N1.z*cw+N2.z*sw;
        nor[v]=nx;nor[v+1]=ny;nor[v+2]=nz;poz[v]=P.x+nx*tr;poz[v+1]=P.y+ny*tr;poz[v+2]=P.z+nz*tr;ren[v]=c.r;ren[v+1]=c.g;ren[v+2]=c.b}}
    geo.attributes.position.needsUpdate=geo.attributes.normal.needsUpdate=geo.attributes.color.needsUpdate=true;
    const HH=2*8*Math.tan(17.5*Math.PI/180),WW=HH*W/H,ol=d.o*Math.min(WW,HH*1.15)/2.9;
    grup.scale.setScalar(ol);
    ag.position.x=d.kay*LEN*(1-d.k);
    grup.position.set(d.x*WW/2,d.y*HH/2,0);
    grup.rotation.set(d.rx+fy*.18,d.ry+fx*.28+Math.sin(t*.3)*.06,d.rz+(d.k>.5?t*.07:0));
    r3.render(sahne,kam);
  }
  function boyut(){W=innerWidth;H=tuval.clientHeight||innerHeight;r3.setPixelRatio(Math.min(devicePixelRatio||1,W<800?1.75:2));r3.setSize(W,H,false);kam.aspect=W/H;kam.updateProjectionMatrix()}
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}},{passive:true});
  boyut();
  return{d,ciz,boyut,sec:i=>{secili=i},ses:v=>{siddet+=(v-siddet)*.25}};
}
