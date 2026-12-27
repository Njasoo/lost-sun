const sfx=new SoundKit();
function readLocal(k,def){try{return localStorage.getItem('mistrun.01.'+k)??def}catch(_){return def}}
function saveLocal(k,val){try{localStorage.setItem('mistrun.01.'+k,String(val))}catch(_){}}
let muted=readLocal('mute','0')==='1',best=Math.max(0,Number(readLocal('best',0))||0);
let arena=null,state='home',record=false,ready=false,age=0,screenAge=0;
// A single audio element keeps memory bounded across level changes.
const musicPlayer=new Audio();
musicPlayer.loop=true;musicPlayer.preload='none';musicPlayer.volume=.31;
let musicOn=readLocal('music','1')!=='0',musicLevel=-1,musicPending=false;
function syncScore(){
  const level=arena?.level??-1;
  if(state!=='play'||level<0||muted||sfx.muted||!musicOn||document.hidden){
    musicPlayer.pause();musicPending=false;
    if(!arena||level<0||state==='victory')musicLevel=-1;
    return;
  }
  if(musicLevel!==level){
    musicPlayer.pause();musicPlayer.src=scores[level];musicLevel=level;
    musicPending=false;
  }
  if(musicPlayer.paused&&!musicPending){
    musicPending=true;
    musicPlayer.play().catch(()=>{}).finally(()=>{musicPending=false});
  }
}
function switchScore(){
  musicOn=!musicOn;saveLocal('music',Number(musicOn));syncScore();updateButtons();
}
const keys=new Set(),jumpEdges=[],skills=[],directions=['KeyA','KeyD','ArrowLeft','ArrowRight'];
let downEdge=false,lastDir=0,tapDir=0,dashEdge=false,attackEdge=false;
sfx.setMuted(muted);
const STEP=1/120;
let last=0,accumulator=0;
// Keep the time and defeats from the road, never enemy state or outstanding projectiles.
const duels=Array.from({length:9},(_,level)=>{
  const time=Number(readLocal('duel'+level,0));
  return Number.isFinite(time)&&time>0?{time,kills:ROOM_ROSTERS[level][0].length+ROOM_ROSTERS[level][1].length}:null;
});
function markDuel(level,data){
  duels[level]=data;saveLocal('duel'+level,data?.time||0)
}
function stageLabel(){
  return duels[selected]?'續戰首領':times[selected]?'再次挑戰':'進入關卡'
}
function practiceIntro(){return arena?.practice&&arena.time===0&&state==='pause'}
function retryLabel(){
  if(practiceIntro())return '開始練習';
  if(state==='pause')return '繼續遊戲';
 if(arena?.chain)return '重新連戰';
 if(arena?.practice)return '再次練習';
  if(state==='victory')return arena.level===8?'返回地圖':'下一關';
  return arena?.boss?'重戰首領':'再試一次'
}
function altLabel(){
 if(practiceIntro())return '切換職業';
 if(arena?.chain)return state==='pause'?'重新連戰':'切換職業';
 if(arena?.practice)return state==='pause'?'重新練習':'切換職業';
  if(state==='pause')return arena.boss?'重戰首領':'重新開始';
  if(state==='victory'||arena?.boss)return '重打本關';
  return arena?.level<0?'闖關冒險':'返回首頁'
}
const landImages=[sky,moon,eclipse,beyond,beyond,beyond,wood,spire,temple];
let role=readLocal('role',0)==='1'?1:0;
function syncRole(){chooseArts(role);belt=belts[role];skin=looks[role]}
syncRole();
function setRole(n){
 if(state!=='home'&&state!=='map')return;
 role=n;syncRole();saveLocal('role',n);updateButtons();sfx.play('click')
}
function moveDir(){
 const l=keys.has('KeyA')||keys.has('ArrowLeft'),r=keys.has('KeyD')||keys.has('ArrowRight');
 return l&&r?lastDir:l?-1:r?1:0;
}
function updateButtons(){
 const play=state==='play',pause=state==='pause',map=state==='map',win=state==='victory',over=state==='over';
 const boxOpen=state==='guide'||state==='wardrobe'||state==='bag';
 // Only non-combat controls change position between menus.
 const title=state==='home';
 positionButton('guide',...(title?[337,593,132,60]:[976,20,120,58]));
 positionButton('wardrobe',...(title?[199,593,132,60]:[848,20,120,58]));
 positionButton('bag',...(play?[989,21,56,56]:title?[61,593,132,60]:[720,20,120,58]));
 positionButton('audio',document.fullscreenEnabled?1133:1201,21,56,56);
 bagButtons();
 show('guide',pause||state==='home'||map);
 show('music',state==='guide',musicOn?'關閉配樂 (B)':'開啟配樂 (B)');
 show('shake',state==='guide','畫面震動 (N)　'+shakeNames[shakeMode]);
 show('practice',state==='guide'&&guideReturn==='home');
 for(let i=0;i<2;i++){
   show('role'+i,state==='home');
   ui['role'+i].e.setAttribute('aria-pressed',String(role===i));
 }
 show('cycleRole',map,role?'近戰 · 切換為遠程':'遠程 · 切換為近戰');
 show('guideClose',state==='guide',guideReturn==='pause'?'返回暫停':guideReturn==='map'?'返回地圖':'返回首頁');
 show('journey',state==='home');show('survival',state==='home');show('relay',state==='home');
 costumeButtons();
 show('wardrobe',['home','map','over','pause','victory'].includes(state));
 show('home',map);show('enterStage',map&&selected<=progress(),stageLabel());
 if(map)positionButton('enterStage',949,duels[selected]||times[selected]?580:590,286,72);
 show('freshStage',map&&selected<=progress()&&!!duels[selected]);
 chapters.forEach((c,i)=>{
    show('ch'+i,map);
    ui['ch'+i].e.title=c.name+(i>progress()?' · 查看未開放關卡':'');
    ui['ch'+i].e.setAttribute('aria-pressed',String(i===selected))
 });
 show('resume',pause||over||win,retryLabel());
 show('back',pause||over||win,arena?.level<0||arena?.practice||arena?.chain?'返回首頁':'關卡地圖');
 show('alt',pause||over||win,altLabel());
 show('pause',play);show('exitGate',play&&!!arena?.exit);
 show('audio',!boxOpen,muted?'開啟全部聲音 (M)':'關閉全部聲音 (M)');
 show('full',!boxOpen&&!!document.fullscreenEnabled,document.fullscreenElement?'退出全螢幕 (F)':'全螢幕 (F)');

 pads.forEach((el,n)=>{
   const i=slotKeys.indexOf(combatPads[n].code.slice(3));
   if(i>=0)el.setAttribute('aria-label',slotKeys[i]+' '+(arts[belt[i]]?.name||'空位'));
   if(i<0&&combatPads[n].code==='KeyJ')el.setAttribute('aria-label',role?'斬擊':skins[skin].id===5?'手裡劍':'星芒');
   el.hidden=!play||!touch||i>=0&&belt[i]<0||combatPads[n].code==='Plunge'&&!role||
     arena?.exit&&!['KeyA','KeyD','KeyK','KeyL'].includes(combatPads[n].code);
 });
}
function changeState(next) {
 state=next;screenAge=0;
 keys.clear();jumpEdges.length=skills.length=0;lastDir=tapDir=0;downEdge=dashEdge=attackEdge=false;
 hover=down='';updateButtons();syncScore();
}
function practice(level=arena?.practice?arena.level:2,preview=false,claws=level===2&&(arena?.practice?arena.claws:true)){
 if(!ready)return;
 syncRole();
 arena=new Arena(level,progress(),role,{time:0,kills:0});
 arena.forge=forge;arena.trait=equipped[role];arena.practice=true;
 arena.claws=claws;
 arena.twins=level===5&&new URLSearchParams(location.search).get('phase')==='2';
 if(claws||arena.twins)arena.hurtEnemy(arena.boss,Math.ceil(arena.boss.maxHp/2));
 record=firstClear=false;last=performance.now();accumulator=0;
 changeState(preview?'pause':'play');if(!preview)sfx.play('start');
}
function start(level=selected,fresh=false){
 if(!ready||level>progress()||level>8||level< -1)return;
 syncRole();if(level>=0)selected=level;
 if(fresh&&duels[level])markDuel(level,null);
 arena=new Arena(level,progress(),role,duels[level]);arena.forge=forge;arena.trait=equipped[role];record=false;firstClear=false;
 last=performance.now();accumulator=0;changeState('play');sfx.play('start')
}
function pauseGame(){
 if(state==='play'){changeState('pause');sfx.play('click')}
 else if(state==='pause'){changeState('play');last=performance.now();accumulator=0;sfx.play('click')}
}
function finish() {
 if(state!=='play')return;
 if(arena.won){beginFinish(arena);return}
 if(arena.chain||arena.practice){changeState('over');sfx.play('over');return}
 record=arena.level<0&&arena.time>best;
 if(record){best=arena.time;saveLocal('best',best)}
 changeState('over');sfx.play(record?'record':'over');
}
function home(){arena=null;changeState('home');sfx.play('click')}
function chapterPage(focus){
 selected=focus??Math.min(8,progress());arena=null;changeState('map');sfx.play('click')
}
function choose(i){if(i<0||i>8)return;selected=i;updateButtons();sfx.play('click')}
function advanceChoice(){
 if(state==='pause')pauseGame();
 else if(arena?.chain)relayStart();
 else if(arena?.practice)practice();
 else if(state==='victory')arena.level===8?chapterPage(8):start(arena.level+1);
 else if(state==='over')start(arena.level);
}
function goBack(){
 if(!arena||arena.level<0||arena.practice||arena.chain)home();else chapterPage(arena.level)
}
function audioToggle(){
 muted=!muted;sfx.setMuted(muted);
 if(!muted)sfx.unlock();
 saveLocal('mute',muted?1:0);sfx.play('click');syncScore();updateButtons()
}
async function fullToggle(){
 try{
   if(document.fullscreenElement)await document.exitFullscreen();
   else await document.documentElement.requestFullscreen()
 }catch(_){}
 updateButtons()
}
button('role0','選擇遠程',727,591,180,73,()=>setRole(0));
button('role1','選擇近戰',914,591,180,73,()=>setRole(1));
button('cycleRole','切換職業',592,20,120,58,()=>setRole(1-role));
button('journey','闖關冒險',73,297,385,79,()=>chapterPage());
button('music','關閉配樂 (B)',901,85,217,46,switchScore);
button('shake','畫面震動 (N)',162,85,217,46,toggleShake);
button('practice','龍爪練習 (T)',839,577,271,54,()=>practice(2));
button('guide','玩法 (H)',976,20,120,58,guideOpen);
button('guideClose','返回首頁',496,571,288,70,guideBack);
button('relay','連戰 (Q)',73,386,385,74,relayStart);
button('survival','無盡生存',73,470,385,74,()=>start(-1));
button('home','返回首頁',20,20,120,58,home);
chapters.forEach((c,i)=>button('ch'+i,c.name,c.x-76,c.y-26,152,82,()=>choose(i)));
button('enterStage','進入關卡',949,594,286,72,()=>start());
button('freshStage','從本關起點重打',966,665,252,46,()=>start(selected,true));
button('exitGate','靠近出口後按 W 結算',984,349,232,287,leaveGate);
button('pause','暫停 (Esc)',1065,21,56,56,pauseGame);
button('audio','關閉音效 (M)',1133,21,56,56,audioToggle);
button('full','全螢幕 (F)',1201,21,56,56,fullToggle);
button('resume','繼續遊戲',493,423,294,74,advanceChoice);
button('back','關卡地圖',418,514,210,62,goBack);
button('alt','重新開始',652,514,210,62,()=>{
 if(arena.chain){
   if(state!=='pause'){home();setRole(1-role)}
   relayStart();return
 }
 if(arena.practice){
   const level=arena.level,preview=practiceIntro(),claws=arena.claws;
   if(state!=='pause'||preview){home();setRole(1-role)}
   practice(level,preview,claws)
   return
 }
 if(state==='over'&&arena.boss)start(arena.level,true);
 else if(state==='pause'||state==='victory')start(arena.level);
 else if(arena.level<0)chapterPage();else home()
});
addWardrobe();addBag();
const pads=combatPads.map(({code,x,y,w,h})=>{
 const el=document.createElement('button');el.hidden=true;el.tabIndex=-1;
 el.setAttribute('aria-label',({Plunge:'空中下劈',KeyA:'向左',KeyD:'向右',KeyJ:'星芒',KeyK:'跳躍',KeyL:'衝刺',KeyU:'星雨',KeyI:'霜環',KeyO:'換位'})[code]);
 Object.assign(el.style,{left:x/12.8+'%',top:y/7.2+'%',width:w/12.8+'%',height:h/7.2+'%'});
 el.addEventListener('pointerdown',e=>{e.preventDefault();el.setPointerCapture(e.pointerId);input(code)});
 function release(){keys.delete(code)}
 el.addEventListener('lostpointercapture',release);el.addEventListener('pointercancel',release);el.addEventListener('pointerup',release);
 stage.append(el);return el
});
document.addEventListener('fullscreenchange',()=>{if(ready)updateButtons()});
window.addEventListener('pointerup',()=>down='');
window.addEventListener('pointercancel',()=>down='');
window.addEventListener('blur',()=>{if(state==='play')pauseGame()});
document.addEventListener('visibilitychange',()=>{
 last=0;accumulator=0;
 if(document.hidden&&state==='play')pauseGame()
});
function input(code){
 if(!ready||surfaceLost)return;
 sfx.unlock();
 if(code==='KeyB'){switchScore();return}
 if(state==='play'&&musicPlayer.paused&&!musicPending&&musicOn&&!muted)syncScore();
 if(code==='KeyG'){switchEngine();return}
 if(code==='KeyN'){toggleShake();return}
 if(code==='KeyT'&&(state==='home'||(state==='guide'&&guideReturn==='home'))){practice();return}
 if(code==='KeyR'&&arena?.practice&&['play','over','victory','pause'].includes(state)){practice();return}
 if(code==='KeyM'){audioToggle();return}
 if(code==='KeyF'){fullToggle();return}
 const yes=code==='Space'||code==='Enter',esc=code==='Escape',s=state;
 if(s==='bag'){bagControls(code);return}
 if(code==='KeyC'&&s!=='wardrobe'&&s!=='guide'){openBag();return}
 if(s==='guide'){
   if(yes||esc||code==='KeyH')guideBack();
   return;
 }
 if(code==='KeyH'&&(s==='home'||s==='pause'||s==='map')){guideOpen();return}
 if(s==='wardrobe'){
   if(code==='KeyA'||code==='ArrowLeft')cycleLook(-1);
   if(code==='KeyD'||code==='ArrowRight')cycleLook(1);
   if(esc||code==='KeyS')wardrobeDone(false);
   if(yes)wardrobeDone(true);
   return
 }
 if(code==='KeyS'&&s!=='play'){openWardrobe();return}
 if((s==='home'||s==='map')&&code==='KeyX'){setRole(1-role);return}
 if(s==='map'){
   if(esc){home();return}
   const dx=code==='KeyA'||code==='ArrowLeft'?-1:code==='KeyD'||code==='ArrowRight'?1:0;
   if(dx)choose((selected+dx+9)%9);
   if(yes)start();return
 }
 if(s==='home'&&code==='KeyQ'){relayStart();return}
 if(s==='home'){if(yes||code==='KeyJ')chapterPage();return}
 if(s==='pause'||s==='victory'||s==='over'){
   if(esc){if(s==='pause'&&!practiceIntro())pauseGame();else goBack()}
   else if(code==='KeyR')arena.chain?relayStart():start(arena.level);
   else if(code==='KeyP'&&s==='pause')pauseGame();
   else if(yes&&screenAge>.25)advanceChoice();
   return
 }
 if(esc||code==='KeyP'){pauseGame();return}
 if(code==='KeyW'){leaveGate();return}
 if(directions.includes(code))tapDir=lastDir=code==='KeyA'||code==='ArrowLeft'?-1:1;
 if(!keys.has(code)){
   if(code==='KeyK')jumpEdges.push(moveDir());
   if(code==='KeyL')dashEdge=true;
   if(code==='KeyJ'||code==='Plunge'){
     attackEdge=true;
     downEdge=code==='Plunge'||keys.has('KeyS')||keys.has('ArrowDown');
   }
   if(attackEdge&&(code==='KeyS'||code==='ArrowDown'))downEdge=true;
   const slot=slotKeys.indexOf(code.slice(3));
   if(slot>=0){
     const i=belt[slot];if(i<0||!arena.powers.learned(i))return;
     skills.push(i)
   }
 }
 keys.add(code)
}
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(!(state==='bag'&&['Backspace','Delete'].includes(e.code))&&![...directions,'ArrowUp','ArrowDown','KeyK','KeyL','KeyJ','KeyS','KeyC','KeyH','KeyX','KeyW','KeyQ','KeyU','KeyI','KeyO','Space','Enter','Escape','KeyP','KeyR','KeyF','KeyM','KeyB','KeyG','KeyT','KeyN'].includes(e.code))return;
 if(e.target instanceof HTMLButtonElement&&(e.code==='Space'||e.code==='Enter'))return;
 e.preventDefault();if(!e.repeat)input(e.code)
});
window.addEventListener('keyup',e=>keys.delete(e.code));
document.addEventListener('contextmenu',e=>e.preventDefault());
function step(){
 if(arena.ending){finishTick(arena);return}
 if(arena.chain?.rest){
   jumpEdges.length=skills.length=0;downEdge=dashEdge=attackEdge=false;tapDir=0;
   if((arena.chain.rest-=STEP)<=0)nextDuel(arena);
   return
 }
 const road=arena.level>=0&&arena.zone<2;
 const jump=jumpEdges.length>0;
 const dirWhenTapped=jump?jumpEdges.shift():0;
 arena.step(STEP,moveDir()||tapDir||dirWhenTapped,jump,keys.has('KeyK'),dashEdge,
   attackEdge||keys.has('KeyJ')||keys.has('Plunge'),skills.length?skills.shift():-1,
   downEdge||keys.has('KeyS')||keys.has('ArrowDown')||keys.has('Plunge'));
 downEdge=dashEdge=attackEdge=false;tapDir=0;
 if(road&&arena.boss)markDuel(arena.level,{time:arena.time,kills:arena.kills});
 if(!arena.exit&&(!arena.life||arena.won))finish()
}
let surfaceLost=false,lostAt=0,failures=0;
const recovery=document.createElement('div');
Object.assign(recovery.style,{position:'absolute',inset:'0',background:'#03182b',color:'#ffda8e',
 display:'none',placeItems:'center',zIndex:10,fontSize:'1.25rem'});
stage.append(recovery);
function waitForSurface(){
 if(surfaceLost)return;
 surfaceLost=true;last=accumulator=0;lostAt=performance.now();
 if(state==='play'){
   keys.clear();skills.length=jumpEdges.length=arena.ghosts.length=0;
   downEdge=dashEdge=attackEdge=false;lastDir=tapDir=arena.jBuffer=arena.player.jumpBuffer=0;
 }
 recovery.textContent='正在恢復畫面…';recovery.style.display='grid';
}
function restoreSurface(replace){
 if(replace){
   // If the original surface cannot recover, try a fresh software-backed canvas.
   const c=canvas.cloneNode(false);
   const next=c.getContext('2d',{alpha:false,willReadFrequently:true});
   if(!next||next.isContextLost?.())throw Error('Drawing surface unavailable');
   canvas.replaceWith(c);canvas=c;ctx=next;bindSurface(c);
 }
 pen=ctx;generation++;prepareLand();
 last=accumulator=0;surfaceLost=false;
}
function bindSurface(el){
 el.addEventListener('contextlost',()=>{if(el===canvas)waitForSurface()});
 el.addEventListener('contextrestored',()=>{
   if(el===canvas&&surfaceLost&&failures<3)restoreSurface(false);
 });
}
bindSurface(canvas);
recovery.onclick=()=>{
 if(failures>=3){failures=0;lostAt=-1000;recovery.textContent='正在恢復畫面…'}
};
function frame(now){
 try{
   if(failures>=3)return;
   if(!usingGL&&ctx.isContextLost?.())waitForSurface();
   if(surfaceLost){
     if(performance.now()-lostAt<750)return;
     restoreSurface(true);
   }
   advanceFrame(now);
   if(!surfaceLost&&recovery.style.display!=='none')recovery.style.display='none';
   failures=0;
 }catch(error){
   console.error('Mistwalker frame',error);
   if(usingGL){fallback('WebGL 畫面中斷，已改用 Canvas 2D');return}
   waitForSurface();
   if(++failures>=3){
     if(state==='play')pauseGame();
     recovery.textContent='畫面中斷，點此重試';
   }
 }finally{requestAnimationFrame(frame)}
}
function advanceFrame(now){
 const delta=last?clamp((now-last)/1000,0,.1):0;
 last=now;age+=delta;screenAge+=delta;
 if(state==='play'){
   accumulator+=delta;
   while(accumulator+1e-8>=STEP&&state==='play'){step();accumulator-=STEP}
 }
 render()
}
let sceneImages=landImages;
async function loadScenes(){
 // Some engines decode a WebP again on the first WebGL upload. Prepare
 // each unique panorama once, without retaining a copy for every chapter.
 const unique=Array.from(new Set(landImages));
 const bitmap=typeof createImageBitmap==='function'&&!lightweightArt();
 const decoded=await Promise.all(unique.map(async img=>{
   await img.decode();
   if(bitmap){
     try{return await createImageBitmap(img)}catch(_){}
   }
   return img
 }));
 return landImages.map(img=>decoded[unique.indexOf(img)])
}
async function boot([scenes]){
 sceneImages=scenes;
 prepareLand(sceneImages);
 // Survival uses the original forest. Warm it off the gameplay clock.
 prepareArt();
 await setupDisplay();
 dragonBody.prepare();prepareGroundArt();primeStage();
 ready=true;updateButtons();document.getElementById('load').hidden=true;
 // Practice deep links never set a checkpoint, unlock a stage or write a time.
 const level=Number(new URLSearchParams(location.search).get('boss'))-1;
 if(Number.isInteger(level)&&level>=0&&level<chapters.length)practice(level,true,false);
 frame(performance.now())
}
Promise.all([loadScenes(),chart.decode(),dusk.decode()]).then(boot).catch((error)=>{
 console.error(error.stack);document.getElementById('load').textContent='畫面載入失敗，請重新整理頁面'
});
