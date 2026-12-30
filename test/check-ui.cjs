'use strict';
// Real hit tests on the displayed game. This suite does not dispatch synthetic
// click events to hidden controls or depend on any particular text in a tooltip.
const {chromium}=require('playwright');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const entry=process.argv[2]||path.resolve(__dirname,'../index.html');
const online=/^https?:/.test(entry),url=online?entry:pathToFileURL(path.resolve(entry)).href;
const errors=[];
async function open(browser,mobile){
 const page=await browser.newPage({viewport:mobile?{width:844,height:390}:{width:1366,height:768},
   hasTouch:mobile,isMobile:mobile,deviceScaleFactor:1});
 if(!online)await page.context().setOffline(true);
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',e=>{if(e.type()==='error'&&!e.text().includes('404'))errors.push(e.text().slice(0,200))});
 await page.addInitScript(()=>{
   try{localStorage.setItem('mistrun.01.mute','1')}catch{}
 });
 await page.goto(url,{timeout:90000});
 await page.waitForFunction('typeof ready!=="undefined"&&ready');
 return page
}
function controls(page,touchMode=false){
 const read=source=>page.evaluate(source);
 const key=code=>page.keyboard.press(code);
 const hit=async id=>{
   const pos=await page.evaluate(id=>{
     const b=ui[id],r=b.e.getBoundingClientRect();
     if(b.e.hidden||!r.width)throw Error(id+' inaccessible in '+state);
     return [r.x+r.width/2,r.y+r.height/2]
   },id);
   if(touchMode)await page.touchscreen.tap(...pos);else await page.mouse.click(...pos)
 };
 const expect=async expected=>{
   assert.equal(await read('state'),expected);
   const bad=await read(()=>{
     const rect=stage.getBoundingClientRect(),problems=[];
     const check=(id,b)=>{
       if(b.e.hidden)return;
       const r=b.e.getBoundingClientRect();
       if(!r.width||!r.height||r.left<rect.left-.3||r.right>rect.right+.3||
          r.top<rect.top-.3||r.bottom>rect.bottom+.3||!b.e.getAttribute('aria-label'))problems.push([id,'bounds']);
       for(const f of [.12,.5,.88])for(const g of [.12,.5,.88]){
         const x=rect.left+(b.x+b.w*f)*rect.width/1280,y=rect.top+(b.y+b.h*g)*rect.height/720;
         if(document.elementFromPoint(x,y)!==b.e)problems.push([id,'hit',f,g])
       }
     };
     for(const [id,btn] of Object.entries(ui))check(id,btn);
     combatPads.forEach((pad,i)=>check(pad.code,{...pad,e:pads[i]}));
     if(failures||surfaceLost||assetProgress.value!==18)problems.push('renderer or loader');
     return problems
   });
   assert.deepEqual(bad,[],expected+' '+JSON.stringify(bad));
 };
 return {read,key,hit,expect}
}
async function frogOutfits(p,{read,hit,expect}){
 const saved='[skin,looks,readLocal("skin0",null),readLocal("skin1",null)]';
 for(const [r,index,name,weapon] of [[0,4,'奶蛙遊俠','露珠彈'],[1,5,'奶蛙劍士','青荷刃']]){
   await hit('role'+r);
   const before=await read(saved);
   await hit('wardrobe');await expect('wardrobe');
   const label=await p.evaluate(i=>ui['s'+i].e.getAttribute('aria-label'),index);
   assert(label.includes(name)&&label.includes(weapon),label);
   await hit('s'+index);
   assert.deepEqual(await read('[choice,skins.flatMap((_,i)=>ui["s"+i].e.getAttribute("aria-pressed")==="true"?[i]:[])]'),[index,[index]]);
   assert.deepEqual(await read(saved),before);
   await hit('cancel');await expect('home');
   assert.deepEqual(await read(saved),before);
   await hit('wardrobe');assert.equal(await read('choice'),before[0]);
   await hit('s'+index);await hit('apply');await expect('home');
   assert.deepEqual(await read('[role,skin,looks[role]]'),[r,index,index]);
   await hit('bag');await expect('bag');await hit('bagClose')
 }
 assert.deepEqual(await read(saved),[5,[4,5],'7','8']);
 await p.reload({timeout:90000});await p.waitForFunction('typeof ready!=="undefined"&&ready');
 await expect('home');
 assert.deepEqual(await read(saved),[5,[4,5],'7','8'])
}
async function desktop(browser){
 const p=await open(browser,false);
 const actions=controls(p),{read,key,hit,expect}=actions;
 await expect('home');
 assert.deepEqual(await read('[role,progress(),touch]'),[0,0,false]);
 for(const [width,height] of [[1024,768],[1920,1080],[1536,680],[1280,720]]){
   await p.setViewportSize({width,height});await expect('home')
 }
 await hit('role1');assert.equal(await read('role'),1);
 await hit('wardrobe');await expect('wardrobe');await hit('s2');await hit('apply');
 assert.equal(await read('skin'),2);
 await key('s');await hit('s3');await hit('cancel');assert.equal(await read('skin'),2);
 await hit('bag');await expect('bag');await hit('art0');await hit('slot1');
 assert.equal(await read('belt[1]'),-1);
 await hit('art2');await hit('slot0');await hit('trait1');await hit('bagClose');
 assert.deepEqual(await read('[belt,equipped[role]]'),[[2,-1,-1],'step']);
 // Muted gameplay must not open a device. Re-enabling sound must still
 // unlock it synchronously during the pointer or keyboard gesture.
 assert.deepEqual(await read('[muted,sfx.muted,!!sfx.ctx]'),[true,true,false]);
 await hit('audio');
 assert.deepEqual(await read('[muted,sfx.muted,!!sfx.ctx]'),[false,false,true]);
 await key('m');
 assert.deepEqual(await read('[muted,sfx.muted,readLocal("mute")]'),[true,true,'1']);
 await p.reload({timeout:90000});await p.waitForFunction('typeof ready!=="undefined"&&ready');
 assert.deepEqual(await read('[role,skin,belt,equipped[role]]'),[1,2,[2,-1,-1],'step']);
 await frogOutfits(p,actions);
 assert.deepEqual(await read('[role,belt,equipped[role]]'),[1,[2,-1,-1],'step']);
 await hit('guide');await expect('guide');
 const opts=await read('[shakeMode,musicOn]');
 await hit('music');await hit('shake');
 assert.deepEqual(await read('[shakeMode,musicOn]'),[(opts[0]+1)%3,!opts[1]]);
 await hit('guideClose');await hit('journey');await expect('map');
 for(let i=8;i>=0;i--){
   await hit('ch'+i);await expect('map');
   assert.deepEqual(await read('[selected,ui.enterStage.e.hidden]'),[i,i!==0])
 }
 await hit('cycleRole');assert.deepEqual(await read('[role,skin]'),[0,4]);
 await hit('guide');await expect('guide');await key('Escape');await expect('map');
 await hit('enterStage');await expect('play');
 const x=await read('arena.player.x');
 await p.keyboard.down('d');await p.keyboard.down('j');await p.keyboard.down('k');
 await p.waitForFunction(x=>arena.player.x>x&&arena.player.y<585&&arena.cool>0,x,{timeout:3000});
 await p.keyboard.up('k');await key('k');await key('l');
 await p.waitForFunction(()=>!arena.player.canDouble&&arena.player.airDashUsed,null,{timeout:2500});
 await p.keyboard.up('d');await p.keyboard.up('j');
 await hit('bag');await expect('bag');const t=await read('arena.time');await key('ArrowRight');
 assert.equal(await read('arena.time'),t);await key('c');await expect('play');
 await hit('pause');await expect('pause');await hit('guide');await expect('guide');await hit('guideClose');
 await expect('pause');
 const paused=await read('arena.time');
 await key('s');await expect('wardrobe');await key('d');await key('Enter');await expect('pause');
 assert.deepEqual(await read('[arena.time,skin]'),[paused,0]);
 await key('s');await key('a');await key('Enter');
 assert.deepEqual(await read('[arena.time,skin]'),[paused,4]);
 await hit('resume');await expect('play');await key('Escape');await hit('back');await expect('map');
 await hit('home');await hit('survival');await expect('play');assert.equal(await read('arena.level'),-1);
 await key('Escape');await hit('back');await hit('relay');await expect('play');assert.equal(await read('arena.chain.index'),0);
 await key('Escape');await hit('back');await key('h');await hit('practice');await expect('play');
 assert.equal(await read('arena.claws'),true);
 await key('r');await hit('pause');await hit('back');await expect('home');
 // Force Canvas presentation, then re-enter a run by keyboard.
 if(await read('usingGL'))await key('g');
 await key('Enter');await key('Enter');await expect('play');assert.equal(await read('usingGL'),false);
 await key('Escape');await expect('pause');
 console.log('PASS native keyboard and mouse, menu bounds, outfit and belt saves, map, all modes, Canvas');
 await p.close()
}
async function mobile(browser){
 const p=await open(browser,true);
 const actions=controls(p,true),{read,hit,expect}=actions;
 await expect('home');assert.equal(await read('touch'),true);
 await p.setViewportSize({width:390,height:844});await expect('home');
 await hit('wardrobe');await expect('wardrobe');await hit('s4');await hit('cancel');
 await p.setViewportSize({width:844,height:390});await expect('home');
 await hit('role1');await hit('wardrobe');await expect('wardrobe');await hit('s3');await hit('apply');
 await frogOutfits(p,actions);
 await hit('guide');await expect('guide');await hit('guideClose');
 await hit('journey');await expect('map');await hit('cycleRole');await hit('enterStage');await expect('play');
 const attack='pads[combatPads.findIndex(p=>p.code==="KeyJ")].getAttribute("aria-label")';
 assert.match(await read(attack),/露珠彈/);
 await p.getByRole('button',{name:/露珠彈/}).tap();
 await p.waitForFunction(()=>arena.castAt>=0);
 await hit('pause');await hit('back');await hit('cycleRole');await hit('enterStage');await expect('play');
 assert.deepEqual(await read('[role,skin,arena.role]'),[1,5,1]);
 assert.match(await read(attack),/斬擊|青荷刃/);
 const client=await p.context().newCDPSession(p);
 const pts=await read(()=>Object.fromEntries(combatPads.map((pad,i)=>{
   const r=pads[i].getBoundingClientRect();
   return [pad.code,{id:i+1,x:r.x+r.width/2,y:r.y+r.height/2}]
 })));
 const send=(type,...names)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:names.map(n=>pts[n])});
 await send('touchStart','KeyD','KeyJ','KeyK');
 await p.waitForFunction(()=>keys.has('KeyD')&&keys.has('KeyJ')&&keys.has('KeyK')&&arena.player.vy<0&&arena.cool>0&&arena.player.x>280,null,{timeout:3000});
 await send('touchEnd');
 await p.waitForFunction(()=>keys.size===0,null,{timeout:2500});
 await send('touchStart','KeyL','Plunge');await p.waitForFunction(()=>keys.has('Plunge')&&keys.has('KeyL'),null,{timeout:2000});
 await send('touchCancel');await p.waitForFunction(()=>keys.size===0,null,{timeout:2500});
 await hit('bag');await expect('bag');await hit('trait0');await hit('bagClose');await expect('play');
 await hit('pause');await expect('pause');await hit('back');await expect('map');
 await hit('home');await expect('home');
 console.log('PASS phone emulation, real touch targets, three-finger movement/attack/jump, release/cancel');
 await p.close()
}
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
   await desktop(b);await mobile(b);assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(err=>{console.error(err.stack.slice(0,1300),errors.slice(0,3));process.exitCode=1});
