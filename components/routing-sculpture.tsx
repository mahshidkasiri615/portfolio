'use client';

import {Environment,Lightformer} from '@react-three/drei';
import {useFrame,useThree} from '@react-three/fiber';
import {useEffect,useMemo,useRef} from 'react';
import {CatmullRomCurve3,Color,ExtrudeGeometry,Group,MathUtils,Mesh,Path,Shape,TubeGeometry,Vector3} from 'three';

type ThemeMode='light'|'dark';

const lightLook={
  gates:['#9B4FC4','#7A2F9E','#8E45B5','#5A1F7A','#C4892E'],
  inner:['#D4A8EA','#9B4FC4','#B45FE0','#7A2F9E','#E0B15A'],
  strands:['#B45FE0','#8E45B5','#E0B15A','#A855D4','#C4892E','#9B4FC4','#7A2F9E','#D4A44A'],
  pulse:'#F6E2B0',
  exit:'#EED9F8',
  rail:'#C4892E',
  hemi:['#FFF8F0','#E5D4F0'] as [string,string],
  key:'#FFF4E6',
  fill:'#E0B15A',
};
const darkLook={
  gates:['#8E6A88','#B889A8','#C9A06E','#E3BF91','#EED4A8'],
  inner:['#6B4F68','#8E5F86','#A67C6A','#C9A06E','#E3BF91'],
  strands:['#C9A8C0','#E3BF91','#D4B4C8','#B889A8','#EED4A8','#C4A3B8','#E8D5E0','#B889A8'],
  pulse:'#FFF1CD',
  exit:'#D9C4E0',
  rail:'#E3BF91',
  hemi:['#E8D5E0','#2A2030'] as [string,string],
  key:'#F7F1E8',
  fill:'#E3BF91',
};

/** Five hexagonal apertures: Understand (wide/open) → Simplify → Build (tight/precise) */
const gateSpecs=[
  {x:-1.48,radius:1.18,rim:.16,depth:.14,twist:-.18},
  {x:-.78,radius:1.02,rim:.14,depth:.16,twist:.1},
  {x:-.08,radius:.86,rim:.12,depth:.17,twist:.04},
  {x:.58,radius:.7,rim:.1,depth:.15,twist:-.03},
  {x:1.18,radius:.54,rim:.085,depth:.12,twist:0},
];

const strandSeeds=[
  {y:1.18,z:-1.05,mid:.62,end:.06},
  {y:.78,z:.92,mid:-.48,end:-.1},
  {y:.38,z:-1.12,mid:.22,end:.03},
  {y:.02,z:.98,mid:-.32,end:-.05},
  {y:-.36,z:-.88,mid:.4,end:.08},
  {y:-.74,z:.7,mid:-.18,end:-.03},
  {y:-1.08,z:-.52,mid:.28,end:.04},
  {y:-1.28,z:.34,mid:-.1,end:-.02},
];

function readTheme():ThemeMode {
  const forced=document.documentElement.dataset.theme;
  if(forced==='light'||forced==='dark') return forced;
  return matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
}

function hexPath(path:Path,radius:number,cut=0) {
  for(let i=0;i<6;i++){
    const angle=-Math.PI/2+i*Math.PI/3;
    const r=radius-cut;
    const x=Math.cos(angle)*r;
    const y=Math.sin(angle)*r;
    if(i===0) path.moveTo(x,y);
    else path.lineTo(x,y);
  }
  path.closePath();
}

function gateGeometry({radius,rim,depth}:typeof gateSpecs[number]) {
  const face=new Shape();
  hexPath(face,radius);
  const aperture=new Path();
  hexPath(aperture,radius-rim,.02);
  face.holes.push(aperture);
  const mesh=new ExtrudeGeometry(face,{depth,bevelEnabled:true,bevelThickness:.028,bevelSize:.02,bevelSegments:2});
  return mesh.translate(0,0,-depth/2);
}

function makeStrand(seed:typeof strandSeeds[number],index:number) {
  const chaos=1.25-index*.07;
  const sway=(n:number)=>Math.sin(index*1.7+n)*(.28-index*.02);
  const start=new Vector3(-2.65+index*.04,seed.y*1.08,seed.z*chaos);
  const curve=new CatmullRomCurve3([
    start,
    new Vector3(-2.2,seed.y+sway(0),seed.z*.95+sway(1)*.4),
    new Vector3(-1.7,seed.y*.75+sway(2)*.5,seed.z*.6+sway(3)*.55),
    new Vector3(-1.15,seed.y*.42+seed.mid*.4+sway(4)*.35,seed.z*.28+sway(5)*.3),
    new Vector3(-.45,seed.y*.18+seed.mid*.55,seed.z*.1),
    new Vector3(.25,seed.end*.55+seed.mid*.18,seed.z*.03),
    new Vector3(.9,seed.end*.3,0),
    new Vector3(1.45,seed.end*.12,0),
    new Vector3(2.28,0,0),
  ]);
  return {curve,start,tube:new TubeGeometry(curve,128,.016+index*.001,7,false)};
}

function heroProgress() {
  const hero=document.querySelector('.hero');
  if(!hero) return 0;
  const rect=hero.getBoundingClientRect();
  const span=rect.height+window.innerHeight*.35;
  return MathUtils.clamp((-rect.top+40)/span,0,1);
}

export function RoutingSculpture({alternate}:{alternate:boolean}) {
  const model=useRef<Group>(null);
  const gateGroup=useRef<Group>(null);
  const routeGroup=useRef<Group>(null);
  const exitGroup=useRef<Group>(null);
  const pulses=useRef<(Mesh|null)[]>([]);
  const time=useRef(0);
  const intro=useRef(0);
  const scroll=useRef(0);
  const target=useMemo(()=>new Vector3(),[]);
  const colorA=useMemo(()=>new Color(),[]);
  const colorB=useMemo(()=>new Color(),[]);
  const {width,height,gl}=useThree(state=>({width:state.size.width,height:state.size.height,gl:state.gl}));
  const theme=useRef<ThemeMode>('light');
  const look=useRef(lightLook);
  const frames=useMemo(()=>gateSpecs.map(gateGeometry),[]);
  const routes=useMemo(()=>strandSeeds.map(makeStrand),[]);

  useEffect(()=>{
    const sync=()=>{
      theme.current=readTheme();
      look.current=theme.current==='light'?lightLook:darkLook;
      gl.toneMappingExposure=theme.current==='light'?1.16:1.06;
    };
    sync();
    const media=matchMedia('(prefers-color-scheme: dark)');
    const observer=new MutationObserver(sync);
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    media.addEventListener('change',sync);
    return ()=>{
      observer.disconnect();
      media.removeEventListener('change',sync);
      frames.forEach(frame=>frame.dispose());
      routes.forEach(({tube})=>tube.dispose());
    };
  },[frames,gl,routes]);

  useFrame(({pointer},delta)=>{
    if(!model.current||!gateGroup.current||!routeGroup.current||!exitGroup.current) return;
    const dt=Math.min(delta,.05);
    time.current+=dt;
    intro.current=MathUtils.damp(intro.current,1,1.2,dt);
    scroll.current=MathUtils.damp(scroll.current,heroProgress(),3.1,dt);
    const t=time.current;
    const assemble=intro.current;
    const clarify=scroll.current;
    const palette=look.current;

    model.current.rotation.x=MathUtils.damp(model.current.rotation.x,.16-pointer.y*.14,4.4,dt);
    model.current.rotation.y=MathUtils.damp(model.current.rotation.y,-.55+pointer.x*.22+Math.sin(t*.4)*.04,4.4,dt);
    model.current.rotation.z=.36+Math.sin(t*.25)*.015;
    model.current.position.y=Math.sin(t*.5)*.03;
    model.current.scale.setScalar(Math.min(1,width/height)*(.84+.16*assemble));

    gateGroup.current.children.forEach((child,index)=>{
      const gate=child as Group;
      const settle=1-clarify;
      gate.position.y=Math.sin(t*.38+index)*.025*settle;
      gate.rotation.z=gateSpecs[index].twist*settle+settle*(index%2?.03:-.03);
      gate.scale.setScalar(.9+assemble*.1-index*.012*clarify);
    });

    routeGroup.current.children.forEach((child,index)=>{
      const bundle=child as Group;
      const spread=(1-clarify*.9)*(1-index*.04);
      bundle.position.y=Math.sin(t*.48+index*.65)*.035*spread;
      bundle.position.z=Math.cos(t*.32+index)*.025*spread;
      const tube=bundle.children[0] as Mesh;
      const material=tube.material as unknown as {color:Color;emissive:Color;emissiveIntensity:number};
      colorA.set(palette.strands[index%palette.strands.length]);
      colorB.set(palette.rail);
      material.color.copy(colorA).lerp(colorB,clarify*.6);
      material.emissive.copy(material.color);
      material.emissiveIntensity=alternate?.22:.06+clarify*.1;
    });

    exitGroup.current.scale.setScalar(.88+assemble*.12+clarify*.1);
    exitGroup.current.position.x=1.88-clarify*.05;

    pulses.current.forEach((pulse,index)=>{
      if(!pulse) return;
      const progress=(t*.12+index*.12)%1;
      pulse.position.copy(routes[index].curve.getPointAt(progress,target));
      const visible=assemble*.95;
      pulse.scale.setScalar(Math.min(1,progress*16,(1-progress)*16)*visible*(.65+clarify*.35));
      const mat=pulse.material as unknown as {color:Color};
      mat.color.set(palette.pulse);
    });
  });

  const palette=look.current;

  return <>
    <Environment resolution={128} frames={1}>
      <Lightformer intensity={5} color="#FFF6EA" position={[-3.1,4.1,4]} rotation={[.25,-.35,.2]} scale={[5.2,3,1]}/>
      <Lightformer intensity={3.4} color="#E8D5E0" position={[3.8,1.2,2]} rotation={[0,1.35,0]} scale={[2.1,5,1]}/>
      <Lightformer intensity={2.6} color="#E3BF91" position={[0,-3.1,3]} rotation={[.85,0,0]} scale={[5,1,1]}/>
      <Lightformer intensity={2.4} color="#F2EAF3" position={[0,1.2,-4]} rotation={[0,Math.PI,0]} scale={[5,3,1]}/>
    </Environment>
    <hemisphereLight args={[palette.hemi[0],palette.hemi[1],1.1]}/>
    <directionalLight position={[-2.1,4.1,5]} intensity={2.25} color={palette.key}/>
    <directionalLight position={[3.8,-1.1,-2]} intensity={1.35} color={palette.fill}/>

    <group ref={model} rotation={[.16,-.55,.36]}>
      <group ref={gateGroup}>
        {gateSpecs.map((gate,index)=><group key={gate.x} position-x={gate.x} rotation={[0,Math.PI/2,gate.twist]}>
          <mesh geometry={frames[index]}>
            <meshPhysicalMaterial attach="material-0" color={palette.gates[index]} metalness={.58} roughness={.32} clearcoat={.68}/>
            <meshPhysicalMaterial attach="material-1" color={palette.inner[index]} metalness={.66} roughness={.24} clearcoat={.8}/>
          </mesh>
        </group>)}
      </group>

      <group ref={routeGroup}>
        {routes.map(({tube,start},index)=><group key={index}>
          <mesh geometry={tube}>
            <meshPhysicalMaterial color={palette.strands[index%palette.strands.length]} metalness={.38} roughness={.3} clearcoat={.62} emissive={palette.strands[index%palette.strands.length]} emissiveIntensity={.08}/>
          </mesh>
          <mesh position={start} rotation-z={Math.PI/2}>
            <cylinderGeometry args={[.036,.026,.065,8]}/>
            <meshStandardMaterial color={palette.rail} metalness={.64} roughness={.28}/>
          </mesh>
          <mesh ref={node=>{pulses.current[index]=node;}}>
            <sphereGeometry args={[.022,8,6]}/>
            <meshBasicMaterial color={palette.pulse} toneMapped={false}/>
          </mesh>
        </group>)}
      </group>

      <group ref={exitGroup} position={[1.88,0,0]}>
        <mesh>
          <boxGeometry args={[.82,.34,.09]}/>
          <meshPhysicalMaterial color={palette.exit} transmission={.78} thickness={.12} ior={1.35} roughness={.18} attenuationColor={palette.strands[1]} attenuationDistance={.7} clearcoat={1}/>
        </mesh>
        <mesh position={[0,0,.05]}>
          <boxGeometry args={[.82,.01,.016]}/>
          <meshPhysicalMaterial color={palette.rail} metalness={.74} roughness={.22}/>
        </mesh>
        <mesh position={[.48,0,0]}>
          <boxGeometry args={[.14,.22,.07]}/>
          <meshPhysicalMaterial color={palette.gates[4]} metalness={.52} roughness={.26} clearcoat={.72}/>
        </mesh>
      </group>
    </group>
  </>;
}
