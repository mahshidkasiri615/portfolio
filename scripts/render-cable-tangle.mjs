import {readFile,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';

const modules=new Map([
  ['/three.module.js','../node_modules/three/build/three.module.js'],
  ['/three.core.js','../node_modules/three/build/three.core.js'],
  ['/room.js','../node_modules/three/examples/jsm/environments/RoomEnvironment.js'],
  ['/cable-scene.mjs','../components/narrative/cable-scene.mjs'],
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
      return route.fulfill({contentType:'text/html',body:'<!doctype html><script type="importmap">{"imports":{"three":"/three.module.js","three/addons/environments/RoomEnvironment.js":"/room.js"}}</script>'});
    }
    const source=modules.get(path);
    if(!source)return route.fulfill({status:404});
    return route.fulfill({contentType:'text/javascript',body:await readFile(new URL(source,import.meta.url))});
  });
  await page.goto('https://render.test/');
  const poster=await page.evaluate(async ()=>{
    const {WebGLRenderer}=await import('/three.module.js');
    const {createCableScene,width,height}=await import('/cable-scene.mjs');
    const renderer=new WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
    renderer.setSize(width,height);
    const scene=createCableScene(renderer);
    scene.draw();
    return renderer.domElement.toDataURL('image/webp',.91).split(',')[1];
  });
  await writeFile(new URL('../public/cable-tangle.webp',import.meta.url),Buffer.from(poster,'base64'));
}finally{
  await browser.close();
}

