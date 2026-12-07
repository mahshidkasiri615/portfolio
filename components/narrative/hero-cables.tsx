'use client';

import {useEffect,useRef} from 'react';
import {observeCableMotion} from './cable-motion';

export function HeroCables(){
  const root=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    const stage=root.current;
    if(!stage)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const hover=matchMedia('(any-hover: hover) and (any-pointer: fine)');
    let disposed=false;
    let loading=false;
    let timer:number|undefined;
    let lastScroll=-Infinity;
    let cleanup:(()=>void)|undefined;

    async function start(){
      if(loading||cleanup||reduced.matches||disposed)return;
      loading=true;
      try{
        const [{WebGLRenderer},{createCableScene,width,height}]=await Promise.all([
          import('three'),import('./cable-scene.mjs'),
        ]);
        if(disposed||reduced.matches||!hover.matches||!stage?.matches(':hover')||performance.now()-lastScroll<180)return;
        const renderer=new WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
        let scene:ReturnType<typeof createCableScene>;
        try{
          scene=createCableScene(renderer,true);
        }catch(error){
          renderer.dispose();
          throw error;
        }
        const canvas=renderer.domElement;
        const resize=()=>{
          const available=Math.min(stage.clientWidth,stage.clientHeight*width/height);
          const pixels=Math.min(available,720);
          renderer.setSize(pixels,pixels*height/width,false);
          canvas.style.width=`${available}px`;
          canvas.style.height=`${available*height/width}px`;
          scene.draw();
        };
        const observer=new ResizeObserver(resize);
        const horizontalScale=getComputedStyle(stage).direction==='rtl'?-.17:.17;
        const stopMotion=observeCableMotion(stage,(x,y)=>scene.draw(x*horizontalScale,y*.18));
        cleanup=()=>{
          delete stage.dataset.live;
          stopMotion();
          observer.disconnect();
          canvas.removeEventListener('webglcontextlost',stop);
          canvas.remove();
          scene.dispose();
          renderer.dispose();
        };
        canvas.addEventListener('webglcontextlost',stop);
        stage.append(canvas);
        resize();
        observer.observe(stage);
        stage.dataset.live='true';
      }catch{
        stop();
      }finally{
        loading=false;
      }
    }

    function stop(){
      cleanup?.();
      cleanup=undefined;
    }
    function cancelStart(){
      clearTimeout(timer);
      timer=undefined;
    }
    function scheduleStart(event:PointerEvent){
      if(event.pointerType==='touch'||!hover.matches||reduced.matches||cleanup||loading||timer!==undefined)return;
      if(performance.now()-lastScroll<180)return;
      timer=window.setTimeout(()=>{
        timer=undefined;
        void start();
      },180);
    }
    function onScroll(){
      lastScroll=performance.now();
      cancelStart();
    }
    function sync(){
      cancelStart();
      if(reduced.matches||!hover.matches)stop();
    }
    stage.addEventListener('pointermove',scheduleStart,{passive:true});
    stage.addEventListener('pointerleave',cancelStart);
    addEventListener('scroll',onScroll,{passive:true});
    reduced.addEventListener('change',sync);
    hover.addEventListener('change',sync);
    return ()=>{
      disposed=true;
      cancelStart();
      stage.removeEventListener('pointermove',scheduleStart);
      stage.removeEventListener('pointerleave',cancelStart);
      removeEventListener('scroll',onScroll);
      reduced.removeEventListener('change',sync);
      hover.removeEventListener('change',sync);
      stop();
    };
  },[]);

  return <div ref={root} className="hero-wire-stage" aria-hidden="true"/>;
}
