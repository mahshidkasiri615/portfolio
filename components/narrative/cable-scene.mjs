import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

export const width=1440,height=1110;
const routes=[
  {color:'#633B62',radius:.098,points:[
    [.94,.32,0],[.85,.32,.08],[.72,.34,.29],[.55,.51,.56],
    [.29,.60,.69],[.13,.47,.47],[.18,.25,0],[.36,.16,-.51],
    [.53,.27,-.85],[.52,.47,-.74],[.45,.54,-.54],[.41,.62,-.25],
    [.28,.73,.23],[.25,.84,.35],
  ]},
  {color:'#B08048',radius:.096,points:[
    [.94,.41,0],[.84,.41,-.09],[.70,.42,-.36],[.51,.33,-.60],
    [.33,.23,-.70],[.16,.34,-.32],[.15,.58,.23],[.36,.68,.77],
    [.51,.63,.94],[.61,.54,.91],[.63,.45,.62],[.65,.35,.48],
    [.61,.20,.21],[.54,.19,-.02],[.45,.26,-.09],
  ]},
  {color:'#A36C80',radius:.094,points:[
    [.94,.50,0],[.85,.50,.05],[.74,.53,.06],[.65,.66,-.32],
    [.49,.83,-.47],[.31,.79,-.12],[.25,.65,-.48],[.32,.54,-.58],
    [.37,.44,-.52],[.38,.35,-.18],[.32,.29,.28],[.26,.32,.61],
    [.25,.39,.83],[.29,.44,.90],[.38,.46,.58],[.47,.48,-.18],
    [.56,.49,-.78],[.66,.44,-.38],[.73,.31,-.07],
    [.72,.20,.41],[.62,.14,.67],[.54,.29,.93],[.52,.44,1.10],
  ]},
  {color:'#B99264',radius:.090,points:[
    [.94,.59,0],[.86,.59,0],[.74,.64,.27],[.62,.73,.63],
    [.44,.70,.70],[.36,.57,.89],[.37,.44,.85],[.43,.34,.54],
    [.52,.30,.18],[.66,.43,-.12],[.67,.64,-.42],[.56,.76,-.10],
    [.37,.72,-.55],[.20,.68,-.70],[.12,.74,-.45],
  ]},
];

export function createCableScene(renderer,live=false){
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.08;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=!live;
  renderer.shadowMap.needsUpdate=true;
  const scene=new T.Scene();
  const cameraDistance=13;
  const fov=T.MathUtils.radToDeg(2*Math.atan(3.7/cameraDistance));
  const camera=new T.PerspectiveCamera(fov,width/height,.1,40);
  camera.position.z=cameraDistance;
  const pmrem=new T.PMREMGenerator(renderer);
  const room=new RoomEnvironment();
  const environment=pmrem.fromScene(room,.045);
  scene.environment=environment.texture;
  scene.environmentIntensity=.48;
  room.dispose();
  // Sample a broad key so the upper strands cast soft shadows at the crossings.
  const keyPositions=live?[[-3,5]]:[[-3,5],[-4.3,4],[-3.9,6.1],[-1.7,4.2],[-1.8,5.9]];
  for(const [x,y] of keyPositions){
    const key=new T.DirectionalLight('#fff1d9',3.3/keyPositions.length);
    key.position.set(x,y,7);
    key.castShadow=true;
    key.shadow.mapSize.setScalar(live?512:1024);
    key.shadow.normalBias=.012;
    key.shadow.bias=-.00015;
    scene.add(key);
  }
  scene.add(new T.HemisphereLight('#efe3ff','#33213b',.72));
  const rim=new T.DirectionalLight('#dec4ff',2.2);
  rim.position.set(4,-2,-5);
  scene.add(rim);

  const strands=[];
  const brass=new T.MeshPhysicalMaterial({color:'#bd8f54',metalness:.76,roughness:.28,clearcoat:.48});
  const dark=new T.MeshPhysicalMaterial({color:'#302338',metalness:.35,roughness:.42});
  const pin=new T.MeshPhysicalMaterial({color:'#e8c890',metalness:.78,roughness:.21});
  for(const {color,radius,points} of routes){
    // Project the anchors back onto the same screen coordinates at each depth.
    const path=new T.CatmullRomCurve3(points.map(([x,y,z])=>{
      const scale=(cameraDistance-z)/cameraDistance;
      return new T.Vector3((x-.5)*7.4*width/height*scale,(.5-y)*7.4*scale,z);
    }));
    const segments=live?150:230,sides=live?16:28;
    const tube=new T.TubeGeometry(path,segments,radius,sides,false);
    const vertices=tube.attributes.position;
    const centers=[];
    for(let i=0;i<=segments;i++){
      const t=i/segments;
      const center=path.getPointAt(t);
      centers.push(center);
      // Match the projected diameter used by the SVG at the four ports.
      const portScale=.038/radius;
      const scale=portScale+(1-portScale)*T.MathUtils.smoothstep(t,0,.13);
      for(let j=0;j<=sides;j++){
        const k=i*(sides+1)+j;
        vertices.setXYZ(k,center.x+(vertices.getX(k)-center.x)*scale,center.y+(vertices.getY(k)-center.y)*scale,center.z+(vertices.getZ(k)-center.z)*scale);
      }
    }
    tube.computeVertexNormals();
    const jacket=new T.MeshPhysicalMaterial({color,metalness:.19,roughness:.35,clearcoat:.68,clearcoatRoughness:.23});
    const mesh=new T.Mesh(tube,jacket);
    mesh.castShadow=mesh.receiveShadow=true;
    scene.add(mesh);

    const terminal=new T.Group();
    terminal.position.copy(path.getPointAt(1));
    terminal.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),path.getTangentAt(1));
    const bands=[
      [-.105,.148,.105,.092,dark],
      [.017,.115,.124,.121,brass],
      [.090,.031,.120,.120,dark],
      [.137,.066,.120,.107,brass],
      [.204,.070,.068,.068,pin],
    ];
    for(const [at,length,base,tip,material] of bands){
      const collar=new T.Mesh(new T.CylinderGeometry(tip,base,length,24),material);
      collar.position.y=at;
      collar.castShadow=collar.receiveShadow=true;
      terminal.add(collar);
    }
    scene.add(terminal);
    if(live){
      vertices.setUsage(T.DynamicDrawUsage);
      tube.attributes.normal.setUsage(T.DynamicDrawUsage);
      strands.push({mesh,tube,vertices,rest:vertices.array.slice(),centers,
        shape:centers.map(center=>center.clone()),offsets:new Float32Array(2*centers.length),
        segments,sides,terminal,restRotation:terminal.quaternion.clone(),edited:false,dirty:false});
    }
  }

  const vertical=new T.Vector3(0,1,0);
  const tangent=new T.Vector3();
  const previousTangent=new T.Vector3();
  const normal=new T.Vector3();
  const binormal=new T.Vector3();
  const radial=new T.Vector3();
  const rotation=new T.Quaternion();
  const raycaster=new T.Raycaster();
  const pointer=new T.Vector2();
  const projected=new T.Vector3();
  const targets=strands.flatMap(({mesh,terminal})=>[mesh,terminal]);
  let hoverX=0,hoverY=0;
  function flexAt(t){
    // Hold the first section still at the port. The free length takes up the pull.
    return T.MathUtils.smoothstep(t,.07,.45)*(.68+.32*t);
  }

  function pickCable(x,y){
    raycaster.setFromCamera(pointer.set(x,y),camera);
    const [hit]=raycaster.intersectObjects(targets);
    if(!hit)return;
    const strand=strands.findIndex(({mesh,terminal})=>hit.object===mesh||hit.object.parent===terminal);
    const t=hit.object===strands[strand].mesh?hit.uv?.x??1:1;
    const scale=(cameraDistance-hit.point.z)/cameraDistance*7.4;
    return {strand,t,scale,initial:/** @type {Float32Array|undefined} */(undefined)};
  }

  /** @param {NonNullable<ReturnType<typeof pickCable>>} grab */
  function moveCable(grab,x,y){
    const strand=strands[grab.strand];
    const {offsets,segments}=strand;
    grab.initial??=offsets.slice();
    const dx=x*grab.scale*width/height;
    const dy=y*grab.scale;
    const t=Math.max(1/segments,grab.t);
    // Let long pulls carry more of the wire while keeping earlier bends in place.
    const reach=.17+.24*T.MathUtils.smoothstep(Math.hypot(dx,dy),1,9);
    for(let ring=1;ring<=segments;ring++){
      const progress=ring/segments;
      const weight=T.MathUtils.smoothstep(progress,0,Math.min(t,.13))*
        (1-T.MathUtils.smoothstep(Math.abs(progress-t),0,reach));
      offsets[ring*2]=grab.initial[ring*2]+dx*weight;
      offsets[ring*2+1]=grab.initial[ring*2+1]+dy*weight;
    }
    strand.edited=strand.dirty=true;
    renderer.shadowMap.needsUpdate=true;
    redraw();
  }

  function resetCables(){
    for(const strand of strands){
      if(!strand.edited)continue;
      strand.offsets.fill(0);
      strand.edited=false;
      strand.dirty=true;
    }
    renderer.shadowMap.needsUpdate=true;
    draw();
  }

  function redraw(){
    draw(hoverX,hoverY);
  }

  function setView(fullWidth,fullHeight,left,top,viewWidth,viewHeight){
    camera.setViewOffset(fullWidth,fullHeight,left,top,viewWidth,viewHeight);
  }

  function hitPaths(viewWidth,viewHeight){
    function point(position){
      projected.copy(position).project(camera);
      return `${((projected.x+1)*viewWidth/2).toFixed(1)} ${((1-projected.y)*viewHeight/2).toFixed(1)}`;
    }
    return strands.map(({shape,terminal})=>{
      radial.set(0,.239,0).applyQuaternion(terminal.quaternion).add(terminal.position);
      return `M${shape.map(point).join('L')}L${point(radial)}`;
    });
  }

  function draw(horizontal=0,verticalPull=0){
    const hoverChanged=hoverX!==horizontal||hoverY!==verticalPull;
    hoverX=horizontal;
    hoverY=verticalPull;
    if(live){
      for(const [index,strand] of strands.entries()){
        if(!hoverChanged&&!strand.dirty)continue;
        strand.dirty=false;
        const {tube,vertices,rest,centers,shape,segments,sides,terminal,restRotation,offsets}=strand;
        const response=1-index*.08;
        const x=horizontal*response;
        const y=verticalPull*response;
        const z=horizontal*.35-verticalPull*.24;
        for(let ring=0;ring<=segments;ring++){
          const flex=flexAt(ring/segments);
          const center=centers[ring];
          shape[ring].set(center.x+x*flex+offsets[ring*2],center.y+y*flex+offsets[ring*2+1],center.z+z*flex);
        }
        if(!strand.edited&&!x&&!y&&!z){
          vertices.array.set(rest);
          terminal.quaternion.copy(restRotation);
        }else{
          // Transport each tube cross-section along the new centerline.
          previousTangent.copy(tube.tangents[0]);
          normal.copy(tube.normals[0]);
          for(let ring=0;ring<=segments;ring++){
            tangent.subVectors(shape[Math.min(ring+1,segments)],shape[Math.max(0,ring-1)]);
            if(tangent.lengthSq()<1e-10)tangent.copy(previousTangent);
            tangent.normalize();
            normal.applyQuaternion(rotation.setFromUnitVectors(previousTangent,tangent));
            binormal.crossVectors(tangent,normal);
            previousTangent.copy(tangent);
            const center=centers[ring];
            const position=shape[ring];
            for(let side=0;side<=sides;side++){
              const vertex=ring*(sides+1)+side;
              const offset=vertex*3;
              radial.set(rest[offset]-center.x,rest[offset+1]-center.y,rest[offset+2]-center.z);
              const u=radial.dot(tube.normals[ring]);
              const v=radial.dot(tube.binormals[ring]);
              radial.copy(position).addScaledVector(normal,u).addScaledVector(binormal,v);
              vertices.setXYZ(vertex,radial.x,radial.y,radial.z);
            }
          }
          terminal.quaternion.setFromUnitVectors(vertical,tangent);
        }
        vertices.needsUpdate=true;
        tube.computeVertexNormals();
        tube.computeBoundingSphere();
        terminal.position.copy(shape[segments]);
      }
    }
    renderer.render(scene,camera);
  }

  return {draw,redraw,setView,hitPaths,pickCable,moveCable,resetCables,dispose(){
    scene.traverse(object=>{
      object.geometry?.dispose();
      object.material?.dispose();
      object.shadow?.dispose();
    });
    environment.dispose();
    pmrem.dispose();
  }};
}
