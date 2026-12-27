'use strict';
// A render must not advance damage, movement, skill state, or combat RNG.
// Draw the same scripted casts and articulated parts with both painters.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');
const url=pathToFileURL(path.resolve(__dirname,'../index.html')).href;
async function audit(browser,small){
  const errors=[],page=await browser.newPage({viewport:{width:1280,height:720},hasTouch:small});
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,170))});
  await page.context().setOffline(true);
  await page.addInitScript(small=>{
    window.requestAnimationFrame=()=>0;
    if(small){
      Object.defineProperty(navigator,'deviceMemory',{value:2});
      window.createImageBitmap=undefined;
      localStorage.setItem('mistrun.01.renderer','canvas')
    }
    localStorage.setItem('mistrun.01.mute','1')
  },small);
  await page.goto(url);
  await page.waitForFunction('typeof ready!=="undefined"&&ready',null,{polling:40,timeout:25000});
  const report=await page.evaluate(small=>{
    function check(pass,id){if(!pass)throw Error(id)}
    check(usingGL===!small,'initial renderer');
    if(small)check(sceneImages[0]===sky,'fallback backdrop');
    muted=true;sfx.setMuted(true);times.fill(51);
    let seed=77;
    Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
    const checkDraw=a=>{
      const snapshot=()=>JSON.stringify([seed,a.time,a.life,a.shield,a.cool,a.player.x,a.player.y,a.player.vx,a.player.vy,
        a.boss?.hp,a.shots.length,a.friendly.length,a.kills,a.enemies.map(e=>[e.x,e.y,e.hp,e.frozen]),
        a.powers.cd,a.powers.effects,a.powers.stars.map(s=>[s.x,s.y,s.age,s.trail.length])]);
      const before=snapshot();
      render();
      check(before===snapshot(),'render mutated simulation');
      if(usingGL)check(!brush.depth,'WebGL stack not balanced')
    };
    function drawRoster(){
      for(let i=0;i<9;i++){
        arena=new Arena(i,9,role,null);
        const a=arena;
        a.enemies=[0,1].map(lesson=>({variant:i,lesson,id:4+lesson,age:2.4,kind:'bat',
          x:600+lesson*290,y:507-112*lesson,face:-1,hp:3,maxHp:3}));
        checkDraw(a);
        a.enemies.forEach(e=>{e.face=1;e.windup=.47;e.age+=.8});
        checkDraw(a);
        arena=new Arena(i,9,role,{time:5,kills:4});
        checkDraw(arena);
        arena.hurtEnemy(arena.boss,Math.ceil(arena.boss.maxHp/2));checkDraw(arena)
      }
      arena=new Arena(-1,9,role,null);
      arena.enemies=['bat','jelly','beetle','wisp'].map((kind,i)=>({kind,x:470+180*i,y:i===2?587:365,id:44+i,face:-1,age:1,hp:3,maxHp:3}));
      checkDraw(arena)
    }
    function castGroup(outfit,kit){
      role=outfit>1?1:0;looks[role]=outfit;belts[role]=kit;syncRole();
      arena=new Arena(0,9,role,null);
      const a=arena,p=a.player,b=a.powers;
      p.x=501;p.face=1;
      a.enemies=[{variant:0,lesson:1,id:20,x:674,y:556,age:1.3,until:3,face:-1,kind:'bat',hp:60,maxHp:60}];
      for(const index of kit){
        b.cast(a,index);check(b.cd[index]>0,'cast failed '+[outfit,index]);
        checkDraw(a);
        if(role&&index===2&&kit.includes(0)){
          b.block(a,{caster:20,x:529,y:554});checkDraw(a)
        }
      }
      if(!role&&kit.includes(0)&&kit.includes(4))check(b.stars.length===7,'rapid fire count');
      if(role&&kit.includes(2)&&kit.includes(0))check(b.effects[0].bonus,'parry combo');
      if(role&&kit.includes(1)&&kit.includes(3))check(b.effects[3].bonus,'stun combo');
      for(let j=1;j<=103;j++){
        a.time+=STEP;b.update(a,STEP,-1);
        if(j===7||j===18||j===25||j===37||j===56||j===84||j===103)checkDraw(a);
        if(j===45&&!role&&kit.includes(3)){
          b.counter(a,{caster:20,x:p.x,y:p.y-27});checkDraw(a)
        }
      }
      if(!role&&kit.includes(2)){
        const x=p.x;p.x+=99;b.cast(a,2);check(p.x===x&&!b.effects[2],'return position');checkDraw(a)
      }
    }
    const snapshots=[];
    for(let pass=0;pass<3;pass++){
      usingGL=!small&&pass!==1;
      seed=25;home();arena=new Arena(0,9,role,null);changeState('play');
      for(let outfit=0;outfit<4;outfit++){
        const kits=outfit<2?[[4,1,0],[2,3,4]]:[[2,0,4],[1,3,2]];
        for(const kit of kits)castGroup(outfit,kit)
      }
      drawRoster();
      if(usingGL)check(brush.renderer.gl.getError()===0,'WebGL error');
      snapshots.push({parts:inkParts.size,pages:brush?.pages.length||0,textures:brush?.tex.size||0});
    }
    check(snapshots[2].parts===snapshots[1].parts,'growing part cache');
    check(snapshots[2].pages===snapshots[0].pages,'growing sprite atlas');
    check(snapshots[2].pages<=18,'texture atlas overflow');
    const edge=[];
    for(const [key,c] of inkParts){
      if(!current(c))continue;
      const w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data;
      let nx=0,ny=0;
      for(let y=0;y<h;y++)if(d[y*w*4+3]>160||d[((y+1)*w-1)*4+3]>160)nx++;
      for(let x=0;x<w;x++)if(d[x*4+3]>160||d[((h-1)*w+x)*4+3]>160)ny++;
      // Both short ends of a beam segment intentionally meet the next tile.
      const join=key==='sunwake'||key==='moonwake';
      if(nx&&!join||ny)edge.push([key,nx,ny])
    }
    return {small,snapshots,edge}
  },small);
  assert.deepEqual(report.edge,[],'clipped sprite edges');
  console.log('Draw checks',JSON.stringify(report));
  assert.deepEqual(errors,[]);
  await page.close()
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{await audit(browser,false);await audit(browser,true)}
  finally{await browser.close()}
  console.log('PASS all looks, skills, combos, both renderers, low-memory fallback and fixed part cache')
})().catch(e=>{console.error(e.stack.slice(0,1250));process.exitCode=1})
