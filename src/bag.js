const forgeAt=[0,1,3,6,9];
const bookOrder=[2,0,1,3,4];
let forge=clamp(Math.floor(Number(readLocal('forge',0)))||0,0,forgeAt.findLastIndex(n=>n<=progress()));
function readBelt(which){
  const seen=new Set(),decode=s=>{try{return JSON.parse(s)}catch{return null}};
  const current=decode(readLocal('five_'+which,'null'));
  const latest=Array.isArray(current)&&current.length===3;
  const saved=latest?current:decode(readLocal('slots3_'+which,'null'));
  const old=decode(readLocal('belt'+which,which?'null':readLocal('belt','null')));
  const valid=id=>Number.isInteger(id)&&arts[id]&&arts[id].stage<=progress()&&!seen.has(id);
  const migrate=(!Array.isArray(saved)||saved.length!==3)&&Array.isArray(old)&&old.length===4;
  const list=migrate?old.slice(1):Array.isArray(saved)&&saved.length===3?saved:[0,1,2];
  const convert=id=>!latest&&!which?(id===6?4:id===4?-1:id):id;
  const out=list.map(raw=>{
    const id=convert(raw);
    if(!valid(id))return -1;
    seen.add(id);return id;
  });
  if(migrate&&valid(convert(old[0]))&&out.includes(-1)){
    out[out.indexOf(-1)]=convert(old[0]);seen.add(convert(old[0]));
  }
  if(!latest&&(migrate||Array.isArray(saved))){
    out.forEach((v,j)=>{
      if(v<0&&list[j]>=0){
        const id=[j===2?2:j,...bookOrder].find(valid);
        if(id!==undefined){out[j]=id;seen.add(id)}
      }
    });
    saveLocal('five_'+which,JSON.stringify(out))
  }
  return out
}
const traits=[
 [{id:'swift',name:'快投',detail:'普攻飛行速度提高 25%',c:'#8ce6ff'},
  {id:'guard',name:'護身',detail:'受傷後無敵時間延長 0.35 秒',c:'#97efdc'}],
 [{id:'quick',name:'快斬',detail:'普攻與下劈攻速提高 25%',c:'#ffce83'},
  {id:'step',name:'輕步',detail:'衝刺冷卻縮短 20%',c:'#90e9ff'}]
];
const equipped=traits.map((list,r)=>list.find(t=>t.id===readLocal('trait'+r,''))?.id??null);
let traitFocus=-1;
function toggleTrait(j){
  const t=traits[role][j];
  equipped[role]=equipped[role]===t.id?null:t.id;
  if(arena)arena.trait=equipped[role];
  saveLocal('trait'+role,equipped[role]||'');
  traitFocus=j;bagNotice='';updateButtons();sfx.play('click');
}
function traitIcon(t,x,y){
  pen.save();pen.translate(x,y);
  path('M0 -22L21 -10V10L0 22L-21 10V-10Z',grad(-22,22,'#245264','#06172c'),t.c,1.5);
  if(t.id==='guard')rune(5,t.c);
  else if(t.id==='step')rune(4,t.c);
  else if(t.id==='quick'){
    path('M-15 9Q-9 -7 9 -13Q-3 -5 -8 8Z M-6 13Q-1 -2 16 -6Q7 0 1 11Z',t.c);
    glint(9,-10,2,ice)
  }else{path('M-16 -5H2L-1 -11L16 0L-1 11L2 5H-16L-6 0Z',t.c);glint(7,0,2,ice)}
  pen.restore()
}
const belts=[readBelt(0),readBelt(1)];let belt=belts[0];
let inspect=2,bagReturn='home',bagNotice='',noticeAt=0;
function storeBelt(){saveLocal('five_'+role,JSON.stringify(belt))}
function newArt(id){
  const preferred=[0,1,2][id];
  belts.forEach((b,j)=>{
    const pos=b[preferred]===-1?preferred:b.indexOf(-1);
    if(pos>=0&&!b.includes(id)){b[pos]=id;saveLocal('five_'+j,JSON.stringify(b))}
  })
}
function openBag(){
  bagReturn=state;bagNotice='';traitFocus=-1;
  inspect=state==='victory'&&!arena.chain&&!arena.practice&&rewards[arena.level]?arts.indexOf(rewards[arena.level]):belt.find(i=>i>=0)??2;
  changeState('bag');sfx.play('click')
}
function closeBag(){
  changeState(bagReturn);last=performance.now();accumulator=0;sfx.play('click')
}
function bagMessage(s){bagNotice=s;noticeAt=age}
function inspectArt(id){traitFocus=-1;inspect=id;bagNotice='';updateButtons();sfx.play('click')}
function assign(slot){
  if(slot<0||slot>=slotKeys.length)return;
  traitFocus=-1;
  if(arts[inspect].stage>progress()){
    bagMessage('擊敗第 '+arts[inspect].stage+' 關首領後解鎖');return
  }
  const old=belt.indexOf(inspect);
  if(old===slot){removeArt();return}
  if(old>=0)belt[old]=belt[slot];
  belt[slot]=inspect;storeBelt();updateButtons();sfx.play('click');
  bagMessage(arts[inspect].name+'　已裝在 '+slotKeys[slot])
}
function removeArt(){
  const i=belt.indexOf(inspect);if(i<0)return;
  belt[i]=-1;storeBelt();updateButtons();sfx.play('click');bagMessage('已卸下'+arts[inspect].name)
}
function upgrade(){
  if(forge>=4||progress()<forgeAt[forge+1])return;
  forge++;saveLocal('forge',forge);
  if(arena){arena.forge=forge;arena.strikes=0}
  sfx.play('level');updateButtons()
}
function bagControls(code){
  const i=slotKeys.indexOf(code.slice(3));
  if(code==='KeyC'||code==='Escape')closeBag();
  else if(traitFocus>=0&&['Space','Enter'].includes(code))toggleTrait(traitFocus);
  else if(i>=0&&traitFocus<0)assign(i);
  else if(code==='Delete'||code==='Backspace'){
    if(traitFocus<0)removeArt();
    else if(equipped[role]===traits[role][traitFocus].id)toggleTrait(traitFocus)
  }
  else if(code==='KeyR')upgrade();
  else{
    const v=({KeyA:-1,ArrowLeft:-1,KeyD:1,ArrowRight:1,ArrowUp:-5,ArrowDown:5})[code];
    const j=bookOrder.indexOf(inspect);
    if(!v)return;
    if(traitFocus>=0){
      if(Math.abs(v)===1)traitFocus=1-traitFocus;
      else inspectArt(bookOrder[traitFocus?3:1]);
    }else if(Math.abs(v)===5)traitFocus=j%5<3?0:1;
    else inspectArt(bookOrder[(j+5+v)%5])
  }
}
function addBag(){
  button('bag','背包 (C)',987,21,56,56,openBag);
  button('bagClose','關閉背包',1120,55,54,54,closeBag);
  button('forge','強化武器',886,554,262,66,upgrade);
  button('remove','卸下技能',652,382,133,40,removeArt);
  slotKeys.forEach((k,j)=>button('slot'+j,k+' 技能欄',114+j*233,148,222,63,()=>assign(j)));
  bookOrder.forEach((id,i)=>button('art'+id,arts[id].name,114+(i%5)*140,260,128,98,()=>inspectArt(id)));
  for(let i=0;i<2;i++)button('trait'+i,'被動',114+i*350,568,338,73,()=>toggleTrait(i))
}
function bagButtons(){
  const on=state==='bag';
  show('bag',['play','map','pause','over','victory','home'].includes(state));
  show('bagClose',on);show('forge',on&&forge<4&&progress()>=forgeAt[forge+1]);
  show('remove',on&&belt.includes(inspect));
  traits[role].forEach((t,j)=>{
    show('trait'+j,on,t.name+'　'+t.detail);
    ui['trait'+j].e.setAttribute('aria-pressed',String(equipped[role]===t.id))
  });
  slotKeys.forEach((k,j)=>show('slot'+j,on,k+' 技能欄　'+(arts[belt[j]]?.name||'空位')));
  arts.forEach((s,id)=>{show('art'+id,on,s.name);ui['art'+id].e.setAttribute('aria-pressed',String(inspect===id))});
}

// A slot click and U/I/O still go through the same assign() swap logic.
function bagSlots(){
 const active=belt.filter(id=>id>=0).length;
 txt('主動技能',114,127,20,pearl,700,'left');
 txt(active+' / 3',212,127,18,parchment,700,'left',0,figures);
 txt(touch?'點選技能，再點上方欄位':'選好技能後按 U、I 或 O',801,127,17,mistText,500,'right');
 slotKeys.forEach((key,i)=>{
   const name='slot'+i,{x,y,w,h}=ui[name];
   const id=belt[i],filled=id>=0,sel=id===inspect&&traitFocus<0,hot=hover===name;
   const c=filled?skillTone[id]:mistText,cy=y+h/2;
   pane(x,y,w,h,9,hot?'#203e4c':filled?hgrad(x,x+w,'#122d3b','#0a1d30'):'#091a27',
      hot||sel?parchment:filled?'#688493':'#345364',sel?1.6:1);
   keycap(key,x+28,cy,31,30,filled?parchment:mistText,'#071827',18);
   if(filled)drawPowerIcon(id,x+81,cy,44);
   else{oval(x+81,cy,17,17,null,'#547583',1.2);txt('+',x+81,cy-1,21,'#84a3ae')}
   txt(filled?arts[id].name:'空位',x+121,cy,20,filled?pearl:'#87a3b3',600,'left');
   if(filled)diamond(x+w-16,cy,3,c)
 })
}
function bagSkills(){
 const n=progress(),a=arts[inspect],owned=a.stage<=n;
 txt('技能圖鑑',114,236,20,pearl,700,'left');
 txt(arts.filter(v=>v.stage<=n).length+' / 5',212,236,18,parchment,700,'left',0,figures);
 bookOrder.forEach(id=>{
   const name='art'+id,{x,y,w,h}=ui[name],cx=x+w/2;
   const skill=arts[id],lit=skill.stage<=n,sel=traitFocus<0&&inspect===id,key=belt.indexOf(id);
   const hot=hover===name;
   pane(x,y,w,h,10,sel?grad(y,y+h,'#3f433a','#202a2d'):hot?'#183344':'#091a29',
     sel?parchment:hot?'#aec6ca':lit?'#597889':'#324a5a',sel?1.7:1);
   if(sel){
     halo(cx,y+34,60,skillTone[id]+'29');
     diamond(cx,y+h,5.5,parchment,ink)
   }
   pen.save();
   if(!lit)pen.globalAlpha=.52;
   drawPowerIcon(id,cx,y+37,52);
   pen.restore();
   txt(skill.name,cx,y+78,19,sel?parchment:lit?pearl:'#98b4c4');
   if(key>=0)keycap(slotKeys[key],x+18,y+18,22,22,parchment,'#071827',15);
   if(!lit)glyph('lock',x+17,y+18,sel?parchment:'#92acbc',.69)
 });
 const tone=skillTone[inspect];
 pane(114,373,688,145,10,hgrad(114,802,'#0f2c3c','#091925'),tone+'4a');
 box(115,390,2,110,grad(390,500,tone+'10',tone,tone+'10'));
 txt(a.name,139,402,24,tone,700,'left',0,serif);
 glyph('clock',247,402,mistText,.7);txt('冷卻 '+a.cd+' 秒',266,402,17,mistText,500,'left');
 if(!owned){
   txt('第 '+a.stage+' 關擊敗'+chapters[a.stage-1].boss+'後解鎖',781,402,17,parchment,600,'right')
 }else if(belt.includes(inspect)){
   sealButton('remove','卸下技能',false,17)
 }
 txt(a.detail,139,444,19,pearl,500,'left');
 box(139,469,635,1,hgrad(139,775,'#46657891','#37576832'));
 const linked=a.combo!=null&&belt.includes(a.combo)&&belt.includes(inspect);
 const c=linked?gold:'#a1c9d7';
 pen.save();pen.translate(150,493);pen.rotate(-.6);
 rect(-11,-5,14,10,5,null,c,1.7);rect(-3,-5,14,10,5,null,c,1.7);pen.restore();
 txt(a.link,176,493,17,c,500,'left')
}
function bagTraits(){
 txt('被動技能',114,545,20,pearl,700,'left');
 txt((equipped[role]?1:0)+' / 1',212,545,18,parchment,700,'left',0,figures);
 txt(traitFocus>=0&&!touch?'按 Enter 裝備或卸下':'點選裝卸',801,545,17,mistText,500,'right');
 traits[role].forEach((t,j)=>{
   const id='trait'+j,{x,y,w,h}=ui[id],on=t.id===equipped[role],focus=traitFocus===j||hover===id;
   pane(x,y,w,h,10,on?hgrad(x,x+w,'#293c3e','#152933'):focus?'#153244':'#091a29',on?parchment:focus?pearl:'#426274',on||focus?1.6:1);
   traitIcon(t,x+37,y+36);
   txt(t.name,x+78,y+22,20,on?parchment:t.c,700,'left');
   txt(t.detail,x+78,y+50,16.5,pearl,500,'left');
   if(on){glyph('check',x+w-79,y+21,parchment,.7);txt('已裝備',x+w-17,y+21,15,parchment,600,'right')}
 })
}
function bagForge(){
 const x=1017,cy=256,t=motionPreference.matches?0:age;
 const full=forge===4,need=full?0:forgeAt[forge+1]-forgeAt[forge],stock=progress()-forgeAt[forge];
 const color=forge?gold:skins[skin].a;
 const disk=uiSheet('forge',334,311,skin*10+forge,()=>{
   sceneSlice(skins[skin].scene,0,0,334,311);
   box(0,0,334,311,grad(0,311,'#0c2133','#08192a9c','#04132185','#071929'));
   box(0,0,334,311,hgrad(0,334,'#091d30','#07172700','#091c2c'));
   halo(167,151,151,color+'70');
   pen.globalCompositeOperation='destination-in';
   box(0,0,334,311,grad(0,311,'#0000','#000','#000','#0000'));
   box(0,0,334,311,hgrad(0,334,'#0000','#000','#000','#0000'));
   pen.globalCompositeOperation='source-over';
   pen.translate(167,151);
   oval(0,0,90,90,'#0a1d2b86',color+'a6',1.3);
   oval(0,0,83,83,null,color+'4c');
   for(let j=0;j<48;j++){
     pen.rotate(TAU/48);
     path(j%4?'M0 93L0 97':'M0 93L0 104',null,color+'a3');
   }
 });
 paint(disk,x-167,cy-151);
 txt('武器鍛造',x,128,23,parchment,700,'center',0,serif);titleFlanks(x,130,60,46);
 pen.save();pen.translate(x,cy);
 pen.save();pen.rotate(t*.11);
 for(let j=0;j<8;j++){pen.rotate(TAU/8);diamond(0,90,3,ink,color)}
 pen.restore();
 pen.translate(0,3*Math.sin(t*1.8));
 if(role)katana(-46,50,-.77,2.23,skins[skin].id);
 else if(skins[skin].id===7)frogPearl(.09*Math.sin(t*2),47);
 else if(skins[skin].id===5)shuriken(t*.6,3.26);
 else{pen.rotate(t*.24);Powers.star(50)}
 pen.restore();
 txt(weaponNames[skin]+' ＋'+forge,x,383,25,pearl,700,'center',0,serif);
 box(x-60,417,120,1,'#8aaabc6b');
 for(let i=0;i<4;i++)diamond(x-60+i*40,417,8,i<forge?gold:'#142b3d',i<forge?pearl:'#6990a2',1.35);
 txt(forge?'每 '+bonusMarks[forge]+' 次普攻強化一擊':'尚未強化',x,458,18,pearl);
 txt('強化一擊額外造成 '+(role?2:1)+' 點傷害',x,487,17,mistText,500);
 if(full){
   sunSeal(x,552,23);txt('武器已達最高等級',x,602,20,parchment)
 }else{
   shard(x-105,532,13);txt('持有 '+stock+' 片　需要 '+need+' 片',x+14,532,19,parchment);
   if(stock>=need)sealButton('forge',touch?'強化武器':'強化武器  R',true,22);
   else txt('再通過 '+(need-stock)+' 個新關卡即可強化',x,583,18,pearl,500)
 }
 txt('兩種職業共用強化等級',x,643,16,mistText,500)
}
function bagPage(){
 menuFrame(68,35,1144,650);
 glyph('bag',132,80,parchment,1.08);
 txt('背包',164,78,31,parchment,700,'left',0,serif);
 diamond(254,80,3,brass);
 txt((role?'近戰':'遠程')+'　·　'+skins[skin].name,282,80,19,'#d6e5e7',600,'left');
 if(!touch){keycap('C',1042,80,26,26,mistText);txt('返回',1091,80,17,mistText)}
 closeIcon('bagClose');
 box(837,103,1,549,grad(103,652,'#96bfbd00','#96bfbd7a','#96bfbd00'));
 bagSlots();bagSkills();bagTraits();bagForge();
 if(bagNotice&&age-noticeAt<1.9)txt(bagNotice,459,660,16,gold)
}
