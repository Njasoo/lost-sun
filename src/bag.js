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
  const on=state==='bag',ingame=state==='play';
  const pos=ingame?[989,21]:state==='map'?[26,103]:[26,23];
  const b=ui.bag;b.x=pos[0];b.y=pos[1];b.e.style.left=b.x/12.8+'%';b.e.style.top=b.y/7.2+'%';
  if(state==='home'){b.x=253;b.e.style.left=b.x/12.8+'%'}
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
function bagIcon(){
  if(ui.bag.e.hidden)return;
  const {x,y}=ui.bag;
  pen.save();pen.translate(x+28,y+28);
  oval(0,0,27,27,hover==='bag'?'#224a60':'#031627e8',hover==='bag'?gold:'#91c7d8',1.4);
  path('M-5 -10V-13Q0 -18 5 -13V-10M-13 8L-11 -6Q-10 -11 -6 -11H6Q10 -11 11 -6L13 8Q13 12 9 12H-9Q-13 12 -13 8ZM-11 -4Q0 5 11 -4M0 -2V4',null,ice,2.1);
  if(progress()>=forgeAt[forge+1]){oval(18,-18,6,6,gold,ink,2);glint(18,-18,1.5,ice)}
  pen.restore()
}
function bagPage(){
  box(0,0,1280,720,'#020b1cc1');
  rect(68,35,1144,650,24,grad(35,685,'#103449','#081d2e','#030f1e'),gold,1.9);
  rect(76,43,1128,634,18,null,'#619ab755');
  txt('背包',114,87,36,gold,700,'left',0,serif);
  txt((role?'近戰':'遠程')+'　/　'+weaponNames[skin],222,88,20,ice,500,'left');
  txt('C  返回',1109,82,17,'#afccdd',600,'right');
  path('M1136 71l22 22M1158 71l-22 22',null,hover==='bagClose'?gold:ice,2.3);
  box(835,118,1,507,'#76a7b955');
  const unlocked=progress(),a=arts[inspect],owned=a.stage<=unlocked;
  txt('主動技能　'+belt.filter(i=>i>=0).length+' / 3',115,128,20,ice,600,'left');
  txt('選取後按 U、I、O',799,128,17,'#a8c9da',500,'right');
  slotKeys.forEach((key,i)=>{
    const id=belt[i],x=114+233*i,sel=id===inspect,hot=hover==='slot'+i;
    rect(x,148,222,63,11,sel?'#214154':hot?'#183952':'#051524',hot||sel?gold:'#53758c',hot||sel?2:1);
    if(id>=0)drawPowerIcon(id,x+39,179,48);
    else {oval(x+39,179,19,19,null,'#496478',1.5);txt('+',x+39,179,22,'#7da2b5')}
    txt(key,x+188,179,20,gold,700,'center',0,'Georgia');
    txt(id>=0?arts[id].name:'空位',x+78,179,21,id<0?'#93acbc':ice,600,'left')
  });
  txt('已學會　'+arts.filter(v=>v.stage<=unlocked).length+' / 5',115,235,20,ice,600,'left');

  bookOrder.forEach((id,j)=>{
    const x=114+j%5*140,y=260,lit=arts[id].stage<=unlocked,sel=traitFocus<0&&inspect===id,key=belt.indexOf(id);
    rect(x,y,128,98,11,sel?'#244653':'#081928',sel?gold:hover==='art'+id?ice:'#3d6376',sel?2.3:1);
    pen.save();if(!lit)pen.globalAlpha=.48;
    drawPowerIcon(id,x+64,y+40,51);
    txt(arts[id].name,x+64,y+79,19,sel?gold:ice);pen.restore();
    if(key>=0)txt(slotKeys[key],x+17,y+17,16,gold,700,'center',0,'Georgia');
    if(!lit)txt('第'+arts[id].stage+'關',x+5,y+13,12,'#a3bfcd',500,'left')
  });
  rect(114,372,688,146,12,'#071728','#35586d');
  drawPowerIcon(inspect,159,413,55);
  txt(a.name,201,402,24,skillTone[inspect],700,'left',0,serif);
  txt('冷卻 '+a.cd+' 秒',308,402,17,'#a4c8d9',500,'left');
  if(!owned)txt('擊敗'+chapters[a.stage-1].boss+'後解鎖',780,402,17,gold,500,'right');
  if(belt.includes(inspect)){
    rect(652,382,133,40,18,hover==='remove'?'#244258':'#132d3f','#7291a6');txt('卸下技能',718,402,17,ice)
  }
  txt(a.detail,201,442,19,ice,500,'left');
  box(135,467,644,1,'#365465');
  const linked=a.combo!=null&&belt.includes(a.combo)&&belt.includes(inspect);
  glint(151,493,linked?3.4:2,linked?gold:'#83bfce');
  txt(a.link,173,493,17,linked?gold:'#abd4e4',500,'left');
  txt('被動技能　'+(equipped[role]?1:0)+' / 1',115,544,20,ice,600,'left');
  txt(traitFocus>=0?'Enter 裝備或卸下':'點選裝卸',800,544,17,'#a8c9da',500,'right');
  traits[role].forEach((t,j)=>{
    const x=114+350*j,on=t.id===equipped[role],focus=traitFocus===j;
    rect(x,568,338,73,11,on?'#204252':'#081928',on?gold:focus||hover==='trait'+j?ice:'#3d6376',on||focus?2:1);
    traitIcon(t,x+38,604);
    txt(t.name,x+78,590,20,on?gold:t.c,700,'left');
    txt(t.detail,x+78,618,16,ice,500,'left');
    if(on)txt('已裝備',x+316,589,15,gold,600,'right')
  });
  if(bagNotice&&age-noticeAt<1.9)txt(bagNotice,459,659,16,gold);
  txt('武器鍛造',1017,131,26,gold,700,'center',0,serif);
  const n=forge<4?forgeAt[forge+1]-forgeAt[forge]:0,stock=unlocked-forgeAt[forge];
  const color=forge?gold:'#8be5ff';
  halo(1017,256,133,color+'56');
  oval(1017,256,88,88,'#0414238c',color+'88',1.3);
  pen.save();pen.translate(1017,256);pen.rotate(age*.16);
  for(let j=0;j<12;j++){pen.rotate(TAU/12);glint(0,88,j%3?1.1:2.3,color)}pen.restore();
  pen.save();pen.translate(1017,255+3*Math.sin(age*2));
  if(role)katana(-49,53,-.77,2.6,skins[skin].id);
  else if(skins[skin].id===5)shuriken(age*.65,3.46);
  else {pen.rotate(age*.31);Powers.star(56)}
  pen.restore();
  txt(weaponNames[skin]+'   ＋'+forge,1017,377,28,ice,700,'center',0,serif);
  for(let i=0;i<4;i++){const x=951+i*44;path('M'+x+' 405l9 9-9 9-9-9Z',i<forge?gold:'#142a41',i<forge?ice:'#65869d',1.4)}
  txt(forge?'每 '+bonusMarks[forge]+' 次普攻強化一擊':'尚未強化',1017,451,18,ice);
  txt('強化一擊　額外 '+(role?2:1)+' 點傷害',1017,479,17,'#abcbd8',500);
  txt(forge===4?'武器已達最高等級':'太陽碎片　'+stock+' / '+n,1017,527,20,gold);
  if(forge<4&&stock>=n)wideButton('forge','強化  R',true);
  else txt(forge===4?'已完成強化':'再通過 '+(n-stock)+' 個新關卡即可強化',1017,584,18,'#bed5de');
  txt('兩種職業共用強化等級',1017,645,16,'#89afc3',500)
}
