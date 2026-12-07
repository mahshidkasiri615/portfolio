import {readFile,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';

const width=960,height=740;
const routes=[
  {color:'#633B62',points:[[.94,.32,.0],[.85,.32,.08],[.72,.34,.21],[.55,.51,.38],[.29,.60,.48],[.13,.47,.35],[.18,.25,.0],[.36,.16,-.39],[.53,.27,-.61],[.52,.47,-.54],[.41,.62,-.19],[.28,.73,.13],[.25,.84,.20]]},
  {color:'#B08048',points:[[.94,.41,.0],[.84,.41,-.08],[.70,.42,-.24],[.51,.33,-.36],[.33,.23,-.45],[.16,.34,-.24],[.15,.58,.14],[.36,.68,.52],[.58,.55,.66],[.65,.35,.40],[.61,.20,.13],[.54,.19,-.02],[.45,.26,-.06]]},
  {color:'#A36C80',points:[[.94,.50,.0],[.85,.50,.05],[.74,.53,.04],[.65,.66,-.25],[.49,.83,-.34],[.31,.79,-.10],[.25,.65,-.43],[.38,.51,-.61],[.63,.45,-.40],[.73,.31,-.07],[.72,.20,.32],[.62,.14,.51],[.54,.29,.71],[.52,.44,.83]]},
  {color:'#B99264',points:[[.94,.59,.0],[.86,.59,.0],[.74,.64,.20],[.62,.73,.50],[.44,.70,.55],[.36,.57,.61],[.40,.35,.48],[.52,.30,.16],[.66,.43,-.03],[.67,.64,-.28],[.56,.76,-.01],[.37,.72,-.38],[.20,.68,-.52],[.12,.74,-.33]]},
];
const modules=new Map([
  ['/three.module.js','../node_modules/three/build/three.module.js'],
  ['/three.core.js','../node_modules/three/build/three.core.js'],
  ['/room.js','../node_modules/three/examples/jsm/environments/RoomEnvironment.js'],
]);

const browser=await chromium.launch({
  channel:process.env.PORTFOLIO_BROWSER_CHANNEL || undefined,
  args:['--use-angle=swiftshader','--enable-unsafe-swiftshader'],
});

try {
  const page=await browser.newPage();
  await page.route('https://render.test/**',async route=>{
    const path=new URL(route.request().url()).pathname;
    if(path==='/'){
      return route.fulfill({contentType:'text/html',body:'<!doctype html><script type="importmap">{"imports":{"three":"/three.module.js"}}</script>'});
    }
    const source=modules.get(path);
    if(!source)return route.fulfill({status:404});
    return route.fulfill({contentType:'text/javascript',body:await readFile(new URL(source,import.meta.url))});
  });
  await page.goto('https://render.test/');
  const poster=await page.evaluate(async ({width,height,routes})=>{
    const T=await import('/three.module.js');
    const {RoomEnvironment}=await import('/room.js');
    const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
    renderer.setSize(width,height);
    renderer.toneMapping=T.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.13;
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=T.PCFSoftShadowMap;
    const scene=new T.Scene();
    const camera=new T.OrthographicCamera(-4.8,4.8,3.7,-3.7,.1,40);
    camera.position.z=14;
    const pmrem=new T.PMREMGenerator(renderer);
    const room=new RoomEnvironment();
    scene.environment=pmrem.fromScene(room,.045).texture;
    scene.environmentIntensity=.64;
    room.dispose();
    const key=new T.DirectionalLight('#fff1d9',2.35);
    key.position.set(-3,6,8);
    key.castShadow=true;
    key.shadow.mapSize.set(2048,2048);
    key.shadow.normalBias=.022;
    scene.add(key,new T.HemisphereLight('#efe3ff','#33213b',1.15));
    const rim=new T.DirectionalLight('#d4b4ff',1.65);
    rim.position.set(4,-3,3);
    scene.add(rim);

    const brass=new T.MeshPhysicalMaterial({color:'#bd8f54',metalness:.76,roughness:.28,clearcoat:.48});
    const dark=new T.MeshPhysicalMaterial({color:'#302338',metalness:.35,roughness:.42});
    const pin=new T.MeshPhysicalMaterial({color:'#e8c890',metalness:.78,roughness:.21});
    for(const {color,points} of routes){
      const path=new T.CatmullRomCurve3(points.map(([x,y,z])=>new T.Vector3((x-.5)*9.6,(.5-y)*7.4,z)));
      const segments=150,sides=16;
      const tube=new T.TubeGeometry(path,segments,.092,sides,false);
      const vertices=tube.attributes.position;
      for(let i=0;i<=segments;i++){
        const t=i/segments;
        const center=path.getPointAt(t);
        const scale=.37+.63*T.MathUtils.smoothstep(t,0,.105);
        for(let j=0;j<=sides;j++){
          const k=i*(sides+1)+j;
          vertices.setXYZ(k,center.x+(vertices.getX(k)-center.x)*scale,center.y+(vertices.getY(k)-center.y)*scale,center.z+(vertices.getZ(k)-center.z)*scale);
        }
      }
      const jacket=new T.MeshPhysicalMaterial({color,metalness:.23,roughness:.29,clearcoat:.87,clearcoatRoughness:.24});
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
    }
    renderer.render(scene,camera);
    return renderer.domElement.toDataURL('image/webp',.91).split(',')[1];
  },{width,height,routes});
  await writeFile(new URL('../public/cable-tangle.webp',import.meta.url),Buffer.from(poster,'base64'));
}finally{
  await browser.close();
}

