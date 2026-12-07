type Point=readonly [x:number,y:number];
type Curve=readonly [Point,Point,Point];
type Box={x:number;y:number;width:number;height:number};
export type Switchback={y:number;height:number;spread:number;guide?:boolean};

const sockets:Point[]=[[87,451],[130,571],[275,581],[209,637]];
const heroPorts:Point[]=[[.94,.32],[.94,.41],[.94,.50],[.94,.59]];
const strandDepths=[.30,-.70,.84,-.36];
const twistStart=.23;
const twistEnd=.77;
const point=([x,y]:Point)=>`${x.toFixed(1)} ${y.toFixed(1)}`;
const cubic=([a,b,c]:Curve)=>`C${point(a)} ${point(b)} ${point(c)}`;

function makeBend(from:number,to:number,{y,height}:Switchback){
  const delta=to-from;
  // The first and second horizontal derivatives vanish at both joins.
  // The sweep meets the stems with no sudden change in tangent or curvature.
  return (t:number)=>({
    x:from+delta*t**3*(10-15*t+6*t*t),
    y:y+height*t,
    dx:30*delta*t*t*(1-t)**2,
    dy:height,
  });
}

function makeStrand(sample:ReturnType<typeof makeBend>,spread:number,spacing:number,index:number){
  return (t:number)=>{
    const {x,y,dx,dy}=sample(t);
    const normal=Math.hypot(dx,dy);
    const progress=Math.max(0,Math.min(1,(t-twistStart)/(twistEnd-twistStart)));
    const angle=2*Math.PI*progress*progress*(3-2*progress);
    const scale=spacing*(1+spread*Math.sin(Math.PI*t)**2);
    const across=(1.5-index)*scale;
    const depth=strandDepths[index]*scale;
    // Project a rotating cross-section into the screen plane.
    const lateral=across*Math.cos(angle)-depth*Math.sin(angle);
    const z=across*Math.sin(angle)+depth*Math.cos(angle);
    const p:Point=[x+lateral*dy/normal,y-lateral*dx/normal];
    return {p,lateral,z};
  };
}

type Strand=ReturnType<typeof makeStrand>;

function drawStrand(sample:Strand,start=0,end=1,count=91){
  const samples=Array.from({length:count},(_,index)=>sample(start+(end-start)*index/(count-1)).p);
  const first=samples[0],last=samples[samples.length-1];
  // Midpoint joins preserve a round jacket through the changing bend radius.
  let segment='';
  for(let i=1;i<samples.length-1;i++){
    const [x,y]=samples[i], [nextX,nextY]=samples[i+1];
    const end:Point=i===samples.length-2?last:[(x+nextX)/2,(y+nextY)/2];
    segment+=`Q${point(samples[i])} ${point(end)}`;
  }
  return {first,segment,motion:`M${point(first)}${segment}`};
}

function findCrossings(strands:Strand[],profile:ReturnType<typeof makeBend>){
  const crossings:{wire:number;path:string;depth:number;time:number}[]=[];
  for(let a=0;a<strands.length-1;a++){
    for(let b=a+1;b<strands.length;b++){
      const difference=(t:number)=>strands[a](t).lateral-strands[b](t).lateral;
      let previous=twistStart, sign=difference(previous)>0;
      for(let step=1;step<=80;step++){
        const next=twistStart+(twistEnd-twistStart)*step/80;
        const nextSign=difference(next)>0;
        if(sign!==nextSign){
          let left=previous,right=next;
          for(let iteration=0;iteration<9;iteration++){
            const middle=(left+right)/2;
            if((difference(middle)>0)===sign)left=middle;
            else right=middle;
          }
          const t=(left+right)/2;
          const wire=strands[a](t).z>strands[b](t).z?a:b;
          const {dx,dy}=profile(t);
          const span=10/Math.hypot(dx,dy);
          if(!crossings.some(crossing=>crossing.wire===wire&&Math.abs(crossing.time-t)<span*.65)){
            crossings.push({wire,time:t,depth:strands[wire](t).z,path:drawStrand(strands[wire],t-span,t+span,9).motion});
          }
        }
        previous=next;
        sign=nextSign;
      }
    }
  }
  return crossings.sort((a,b)=>a.depth-b.depth);
}

function sweepFromHero(mouth:Point,exit:Point,heroEnd:number,width:number,index:number){
  const [x,y]=mouth;
  const available=width-x-5;
  const fan=(index-1.5)*Math.min(4,available*.06);
  const stemX=x+Math.min(55,available*.58)-fan;
  const loopWidth=Math.min(37,available*.29);
  const loopY=heroEnd-14+fan;
  const loopHeight=Math.min(36,available*.53);
  const acrossY=heroEnd+66-fan;
  const landingX=exit[0];
  const corner=Math.min(56,width*.09);
  const crossingWidth=stemX-landingX;
  const curves:Curve[]=[
    [[x+(stemX-x)*.89,y],[stemX,y+17],[stemX,y+Math.min(74,available*.93)]],
    [[stemX,loopY-124],[stemX+4,loopY-68],[stemX-6,loopY-27]],
    [[stemX-12,loopY-2],[stemX+loopWidth,loopY-37],[stemX+loopWidth,loopY+3]],
    [[stemX+loopWidth,loopY+loopHeight],[stemX+12,loopY+loopHeight],[stemX-10,loopY+loopHeight]],
    [[stemX-33,loopY+loopHeight],[stemX-22,loopY-10],[stemX-9,loopY-10]],
    [[stemX+9,loopY-10],[stemX-19,acrossY-17],[stemX-crossingWidth*.19,acrossY-9]],
    [[stemX-crossingWidth*.38,acrossY+4],[landingX+crossingWidth*.25,acrossY+3],[landingX+corner,acrossY-12]],
    [[landingX+corner*.22,acrossY-12],[landingX,acrossY-4],[landingX,exit[1]]],
  ];
  return {
    heroPath:`M${point(mouth)}${curves.map(cubic).join('')}`,
    heroLead:`M${point(mouth)}${cubic(curves[0])}`,
  };
}

function sweepIntoDock(lane:number,socket:Point,firstSocket:Point,top:number,width:number,index:number){
  const fan=(index-1.5)*(width<681?2.4:4);
  const ceiling=top+fan;
  const stem=Math.min(width-18,firstSocket[0]+Math.min(28,width*.064))+fan;
  const turn=Math.min(66,width*.13);
  const bend=stem-turn;
  const sideLoop=Math.min(35,width-stem-6);
  const wideApproach=lane<width/2;
  const incoming:Curve[]=wideApproach?[
    [[lane,ceiling-12],[lane+18,ceiling],[lane+turn,ceiling]],
    [[lane+turn+width*.27,ceiling+7],[bend-width*.23,ceiling-8],[bend,ceiling+13]],
    [[stem-13,ceiling+15],[stem+sideLoop,ceiling+46],[stem+sideLoop*.43,ceiling+59]],
    [[stem-16,ceiling+72],[stem-turn,ceiling+65],[stem-turn,ceiling+49]],
    [[stem-turn,ceiling+31],[stem,ceiling+30],[stem,ceiling+80]],
  ]:[
    [[lane,ceiling-14],[stem,ceiling+2],[stem,ceiling+80]],
  ];
  const entryY=Math.max(ceiling+80,socket[1]-Math.max(24,Math.abs(stem-socket[0])*.6));
  const socketLead=(stem+socket[0])/2;
  return `L${point([lane,ceiling-55])}${incoming.map(cubic).join('')}L${point([stem,entryY])}${cubic([
    [stem,(entryY+socket[1])/2],
    [socketLead,socket[1]+4],
    socket,
  ])}`;
}

export function traceWires(width:number,hero:Box,dock:Box,switchbacks:Switchback[],gutter:number,heroEnd:number,contactY:number){
  const spacing=width<681?4.5:7.3;
  const inset=Math.max(12,gutter-(width<681?9:16));
  const sides=[inset,width-inset];
  const size=Math.min(dock.width,dock.height);
  const origin:Point=[dock.x+(dock.width-size)/2,dock.y+(dock.height-size)/2];
  const ports:Point[]=sockets.map(([x,y])=>[origin[0]+size*(1-x/840),origin[1]+size*y/840]);
  const dockTop=width<=750 ? dock.y+10 : contactY+Math.min(66,width*.13);
  const artWidth=Math.min(hero.width,hero.height*960/740);
  const artHeight=artWidth*740/960;
  const artLeft=hero.x+(hero.width-artWidth)/2;
  const artTop=hero.y+(hero.height-artHeight)/2;
  const leadX=artLeft+artWidth*heroPorts[0][0]-5;
  const leadFade=Math.min(38,(width-leadX)*.38);
  const departure=heroEnd+116;
  const bends=switchbacks.filter(({y,height})=>y>departure+20&&y+height<dockTop-65);
  const profiles=bends.map((bend,index)=>makeBend(sides[index%2],sides[1-index%2],bend));
  const bundles=bends.map(({spread},i)=>sockets.map((_,j)=>makeStrand(profiles[i],spread,spacing,j)));

  const wires=ports.map((socket,index)=>{
    const offset=(1.5-index)*spacing;
    const [,portY]=heroPorts[index];
    // Hide the SVG end beneath the rounded poster jacket at the join.
    const mouth:Point=[leadX,artTop+artHeight*portY];
    const start:Point=[sides[0]+offset,departure];
    const heroSweep=sweepFromHero(mouth,start,heroEnd,width,index);
    let path=`M${point(start)}`;
    const turns=bundles.map(bundle=>{
      const {first,segment,motion}=drawStrand(bundle[index]);
      path+=`L${point(first)}${segment}`;
      return motion;
    });

    const lane=sides[bends.length%2]+offset;
    path+=sweepIntoDock(lane,socket,ports[0],dockTop,width,index);
    return {...heroSweep,path,turns};
  });

  const turns=bends.map((bend,index)=>{
    const guideAt=.82;
    const guide=profiles[index](guideAt);
    return {
      y:profiles[index](.5).y,
      paths:[wires[0].turns[index],wires[2].turns[index]],
      crossings:findCrossings(bundles[index],profiles[index]),
      guide:bend.guide?{
        x:guide.x,y:guide.y,span:spacing*(1+bend.spread*Math.sin(Math.PI*guideAt)**2)*3+10,
        rotation:Math.atan2(guide.dy,guide.dx)*180/Math.PI,
      }:undefined,
    };
  });
  const gutterOpacity=.07;
  const stops=[
    {y:0,opacity:1},
    {y:heroEnd-8,opacity:.88},
    {y:heroEnd+72,opacity:.82},
    {y:departure-12,opacity:.34},
    {y:departure+82,opacity:gutterOpacity},
    ...bends.flatMap(({y,height})=>[
      {y:y+height*.12,opacity:gutterOpacity},
      {y:y+height*.36,opacity:.92},
      {y:y+height*.64,opacity:.92},
      {y:y+height*.88,opacity:gutterOpacity},
    ]),
    {y:dockTop-64,opacity:gutterOpacity},
    {y:dockTop-12,opacity:.9},
    {y:ports[0][1]-28,opacity:1},
  ].sort((a,b)=>a.y-b.y);
  return {wires,turns,stops,lead:{x:leadX,fade:leadFade,limit:heroEnd}};
}
