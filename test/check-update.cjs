const {chromium}=require('playwright'),path=require('node:path'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
process.chdir(__dirname);
require('node:fs').mkdirSync('screenshots',{recursive:true});
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
 const p=await b.newPage({viewport:{width:1280,height:720}}),errors=[];
 await p.context().setOffline(true);
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack.slice(0,400))});
 p.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,200))});
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
 await p.goto(pathToFileURL(path.resolve(process.argv[2]||'../index.html')).href);
 const wait=()=>p.waitForFunction('typeof ready!=="undefined"&&ready',null,{polling:20,timeout:10000});
 const snap=async n=>{await p.evaluate('render()');await p.screenshot({path:'screenshots/check-'+n+'.png'})};
 const key=k=>p.keyboard.press(k),read=x=>p.evaluate(x);
 const click=k=>p.evaluate(k=>{if(ui[k].e.hidden)throw Error('hidden '+k);ui[k].e.click()},k);
 await wait();
 await read(()=>{muted=true;sfx.setMuted(true);saveLocal('mute',1);saveLocal('skin',6);saveLocal('belt0','[4,3,1,2]');saveLocal('belt1','[3,0,-1,2]');for(let i=0;i<5;i++)saveLocal('time'+i,60)});
 await p.reload();await wait();
 assert.deepEqual(await read('[looks,belts,slotKeys,skin]'),[[0,2],[[3,1,2],[0,3,2]],['U','I','O'],0]);
 await key('s');assert.deepEqual(await read('skins.map((_,i)=>!ui["s"+i].e.hidden)'),[true,true,false,false]);
 await key('a');await key('Enter');await key('x');await key('s');
 assert.deepEqual(await read('skins.map((_,i)=>!ui["s"+i].e.hidden)'),[false,false,true,true]);
 await key('d');await key('Enter');await key('c');await click('trait0');await click('art1');await key('y');
 assert.deepEqual(await read('belt'),[0,3,2]);await key('i');
 assert.deepEqual(await read('belt'),[0,1,2]);await snap('skills');await key('c');
 await p.reload();await wait();assert.deepEqual(await read('[role,skin,equipped,belt]'),[1,3,[null,'quick'],[0,1,2]]);
 await key('x');assert.equal(await read('skin'),1);await key('x');await key('q');
 await key('y');assert.deepEqual(await read('skills'),[]);
 await key('u');assert.deepEqual(await read('skills'),[0]);await read('step()');
 const stats=await read(()=>{const a=arena;a.life=3;a.powers.cd[2]=8;a.powers.effects[2]={age:.29,duration:5,count:1};a.cool=.33;a.hurtEnemy(a.boss,1000);finish();
  const prev=[a.life,a.powers.cd[2],a.powers.effects[2].age,a.cool,a.trait];
  for(let k=0;k<350&&a.chain.index===0;k++)step();
  return [prev,[a.life,a.powers.cd[2],a.powers.effects[2].age,a.cool,a.trait],a.chain.index]});
 assert.deepEqual(stats[0],stats[1]);assert.equal(stats[2],1);
 await key('c');await click('trait1');assert.equal(await read('arena.trait'),'step');await click('trait1');assert.equal(await read('arena.trait'),null);
 await key('c');await key('Escape');await key('Escape');await read('home();start(0,true)');
 const probe=await read(()=>{
  const a=arena,p=a.player,e=a.enemies[0];p.x=e.x=a.cam+354;p.y=e.y-95;p.grounded=false;p.vy=330;p.canDouble=false;p.airDashUsed=true;p.cooldown=.22;
  e.frozen=1;const hp=e.hp;
  input('KeyS');input('KeyJ');keys.clear();step();render();
  return [p.vy,p.canDouble,p.canDash,hp-e.hp,a.slash.down,a.cool]
 });
 assert.deepEqual(probe,[-804,true,true,2,true,.46]);await snap('pogo');
 assert(await read(()=>{for(let k=0;k<20;k++)step();return arena.player.vy<0&&arena.enemies[0].hp===2}));
 const miss=await read(()=>{start(0,true);const a=arena;a.player.y=391;a.player.grounded=false;input('KeyJ');input('ArrowDown');keys.clear();for(let k=0;k<20;k++)step();return [a.slash.down,a.player.vy>0,!a.slash.hitAt]});
 assert.deepEqual(miss,[true,true,true]);
 await read('arena.cool=0;arena.shoot()');assert.equal(await read('arena.cool'),.5);await key('c');await click('trait0');await key('c');
 await read('arena.shoot()');assert.equal(await read('arena.cool'),.4);
 await read('home();setRole(0);start(0,true);input("KeyS");input("KeyJ");keys.clear();step()');
 assert.deepEqual(await read('[arena.friendly.length,!!arena.slash,skin]'),[1,false,1]);
 console.log('PASS legacy save, clothes, controls, passive speed, impact + miss, transfer',stats);
 await read('home();localStorage.clear();saveLocal("mute",1)');await p.reload();await wait();
 for(let i=0;i<9;i++){
  const report=await p.evaluate(level=>{
   if(state!=='play')start(level,true);
   const a=arena,seen=new Set(),forms=new Set();
   const count=()=>{for(const e of a.enemies)if(!e.boss)seen.add(e.species);
     for(const h of a.motifs)forms.add(h.form);
     if(a.shots.some(s=>!s.caster))throw Error('ambient');
   };
   for(let k=0;k<445;k++){step();count();if(k%70===0)render()}
   render();return [a.level,seen.size,[...forms],a.shots.length,usingGL]
  },i);
  console.log('Road',i+1,report);assert.equal(report[0],i);assert.equal(report[1],2);assert.equal(report[3],0);
  await snap('land'+i);
  const result=await p.evaluate(()=>{
    const a=arena;
    for(let k=0;k<15000&&!a.boss&&a.life;k++){
      if(a.cleared)keys.add('KeyD');else keys.delete('KeyD');keys.add('KeyJ');
      if(a.life<=4&&!a.powers.cd[2])skills.push(2);
      step();
      if(a.shots.some(s=>!s.caster))throw Error('road projectile');
      if(k%120===0)render()
    }
    keys.clear();
    if(!a.boss)throw Error('road failed '+state+' life '+a.life+' remaining '+a.remaining);
    if(!duels[a.level])throw Error('checkpoint');
    a.hurtEnemy(a.boss,999);finish();for(let k=0;k<35;k++)step();render();
    return [!!a.ending,state,progress(),firstClear]
  });
  assert.deepEqual(result,[true,'play',i+1,true]);if(i===1)await snap('finish');
  const frozen=await read(()=>{
    for(let k=0;k<500;k++){step();if(k%80===0)render()}
    keys.add('KeyA');for(let k=0;k<190;k++)step();keys.clear();input('KeyW');input('Enter');
    return [state,arena.exit,arena.won,arena.clearTime===times[arena.level]]
  });
  assert.deepEqual(frozen,['play',true,true,true]);
  await read('keys.add("KeyD");for(let k=0;k<400&&!nearGate(arena);k++)step();keys.clear()');
  if(i===0)await snap('gate');
  if(i===5)await click('exitGate');else await key('w');
  assert.equal(await read('state'),'victory');
  if(i===8)await snap('clear');
  if(i<8){await click('resume');assert.equal(await read('arena.level'),i+1)}
 }
 assert.equal(await read('progress()'),9);
 await read('home();start(-1);for(let n=0;n<95;n++)step();render()');
 assert(await read('arena.shots.some(s=>!s.caster)'));
 await read('home();usingGL=false;setRole(1);touch=true;start(3,true);for(let k=0;k<348;k++){step();if(k%24===0)render()}');
 await snap('touch');
 // Exercise each chapter's attacks on the actual renderers, including both
 // dragon phases. A simulation-only test cannot detect atlas or frame errors.
 const checks=await read(()=>{
   const result=[];
   for(const gpu of [true,false]){
     usingGL=gpu;
     const seen=new Set();
     const duel=(l,r,s)=>{
       home();setRole(r);skin=s;
       arena=new Arena(l,9,r,{time:5,kills:6});changeState('play');
       const a=arena,e=a.boss;
       e.age=5;e.x=a.player.x+108;e.y=529;
       return a
     };
     for(let l=0;l<9;l++)for(const phase of [1,2]){
       const a=duel(l,0,1),e=a.boss;
       e.phase=phase;
       if(l===2&&phase===2){e.phaseAt=1;e.y=386;e.x=a.cam+640}
       for(let turn=0;turn<12;turn++){
         e.fired=turn;a.shots.length=a.motifs.length=0;a.field=null;a.telegraph(e);
         const f=a.field;if(!f)continue;
         const mark=f.kind===10&&f.high?'ceiling':f.kind;
         if(seen.has(mark))continue;
         seen.add(mark);
         for(const offset of [-.26,.13,f.hold*.81]){
           a.time=f.start+f.warn+offset;render()
         }
       }
     }
     let casts=0;
     for(let s=0;s<4;s++)for(let i=0;i<5;i++){
       const a=duel(0,s>1?1:0,s);a.life=2;
       a.powers.cast(a,i);
       if(!a.powers.cd[i])throw Error('failed cast '+s+' / '+i);
       for(let j=0;j<50;j++){
         a.time+=STEP;a.powers.update(a,STEP,-1);
         if(j===4||j===21||j===49)render()
       }
       casts++
     }
     result.push([seen.size,casts,gpu?brush.renderer.gl.getError():0])
   }
   usingGL=true;
   return result
 });
 assert.deepEqual(checks,[[21,20,0],[21,20,0]]);
 const combos=await read(()=>{
   const fight=r=>{
     const a=new Arena(8,9,r,{time:1,kills:0});
     a.boss.x=a.player.x+113;a.boss.y=551;
     return a
   };
   const x=fight(0),m=fight(1),r=fight(0),b=fight(1),u=fight(1);
   const hit=a=>({caster:a.boss.id,bossShot:true,x:a.boss.x,y:a.boss.y});
   const cast=(a,...ids)=>{for(const id of ids)a.powers.cast(a,id)};
   cast(x,4,1,0);
   const n=x.powers.stars.length;
   for(let j=0;j<120;j++)x.powers.update(x,STEP,-1);
   cast(m,2);m.impact(hit(m),false);cast(m,0);
   r.powers.cd[2]=10;cast(r,3);r.impact(hit(r),false);
   cast(b,1,3);cast(u,4);u.powers.afterBounce(u);u.powers.afterBounce(u);
   return [n,x.boss.maxHp-x.boss.hp,m.boss.maxHp-m.boss.hp,r.powers.cd[2],b.boss.maxHp-b.boss.hp,u.powers.cd[4],
     [0,1].map(r=>Array.from({length:10},(_,i)=>{
       const p=new Powers(i,r);return p.book.filter((_,id)=>p.learned(id)).length
     }))]
 });
 const unlocks=[1,2,2,3,3,4,4,5,5,5];
 assert.deepEqual(combos,[7,24,20,5,22,3,[unlocks,unlocks]]);
 const timings=await read(()=>{
   const delays=[];
   for(let l=0;l<9;l++){
     const a=new Arena(l,0,0);
     a.queue=[];a.arrival=Infinity;a.life=99;
     const fired=new Set(),at=[];
     for(let j=0;j<780;j++){
       a.step(STEP,0,false,false,false,false);
       for(const h of a.motifs)if(h.frame&&!fired.has(h)){
         fired.add(h);at.push(a.time)
       }
     }
     delays.push(at)
   }
   return delays
 });
 for(const t of timings)assert(t.length===2&&t[0]>=.95&&t[0]<1.14&&t[1]-t[0]>=4&&t[1]-t[0]<4.5);
 console.log('PASS 20 fields + ceiling variant and all outfits in both renderers, five skill unlocks, combos, patrol clocks');
 assert.deepEqual(errors,[]);console.log('PASS 9 roads, no outside attacks, all nine W exits, survival, touch layout and Canvas fallback');
 }finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(0,1300));process.exitCode=1})
