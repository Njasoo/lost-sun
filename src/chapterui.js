// The nine shrines sit on the same landscape. Locked places can be inspected.
const chapters=[
 ['霧林','鹿王','#79f8e4',136,375,'天亮前的最後一刻，太陽裂成九片。第一片落在鹿角上，森林從此長夜不醒。'],
 ['櫻花宮','蝶后','#ffb2e0',260,217,'櫻花記住了光消失的那一瞬。蝶后讓那一刻不停重演，連你的腳步也留下倒影。'],
 ['龍窟','火龍','#ffb682',464,400,'火龍吞下了第三塊碎片。牠一張口，積雪之下就傳來了冰河破裂的聲音。'],
 ['雪山','白狼','#a9eaff',659,205,'雪線向北退去，狼群的足跡停在山巔。崖下的海裡，竟有一座城還亮著燈。'],
 ['海底城','守鐘人','#68ffde',904,421,'守鐘人每敲一次鐘，潮水就升高一丈。讓鐘聲停下，通往王宮的石階就會露出來。'],
 ['王宮','金甲守衛','#ffe49c',1137,329,'王宮石壁刻著當年的誓言。為了留住最後一日，守衛親手擊碎了太陽。'],
 ['神木','風鈴','#9dffc2',895,284,'高過王城的大樹上懸著一口風鈴。它的影子指向星空中空出來的位置。'],
 ['星空','星盤','#bce6ff',834,130,'第八片歸位，星盤重新轉動。最亮的星帶著八道微光，向天門飛去。'],
 ['天門','黑日','#ffdb88',1100,151,'最後一塊碎片藏在黑日裡。穿過天門，就能找回太陽。']
].map(([name,boss,color,x,y,lore])=>({name,boss,color,x,y,lore}));
let times=chapters.map((_,i)=>Math.max(0,Number(readLocal('time'+i,0))||0));
const progress=()=>{const next=times.findIndex(t=>!t);return next<0?9:next};
let selected=Math.min(8,progress()),firstClear=false;
function wideButton(id,label,main=false){
 const {x,y,w,h}=ui[id],hot=hover===id;
 const cx=x+w/2,cy=y+h/2+(down===id?2:hot?-2:0);
 pen.save();pen.translate(cx,cy);
 const w2=w/2-4,h2=h/2-4;
 const d='M'+(-w2+23)+' '+-h2+' Q'+(-w2+17)+' -13 '+(-w2)+' 0 Q'+(-w2+17)+' 13 '+(-w2+23)+' '+h2+' H'+(w2-23)+' Q'+(w2-17)+' 13 '+w2+' 0 Q'+(w2-17)+' -13 '+(w2-23)+' '+(-h2)+' Z';
 const color=main?gold:'#b6effb';
 path(d,main?grad(-h2,h2,hot?'#fffbd2':'#fff4be','#ffcf7a','#cf813b'):grad(-h2,h2,hot?'#327895':'#1b4765','#071326'),'#031028',5);
 path(d,null,color,1.8);
 pen.save();pen.scale(.955,.823);path(d,null,main?'#9f5930':'#6bb6c7',1);pen.restore();
 if(w>=264)for(let off of [-1,1])glint((w2-54)*off,0,2.2,main?'#7d3717':gold);
 txt(label,0,0,h>65?30:24,main?'#18253b':hot?gold:ice,700,'center',0,serif);
 pen.restore()
}
function toolbar3(){
 bagIcon();
 if(['home','pause','map'].includes(state))guideButton();
 if(state==='play')icon('pause',1093,49);
 if(['home','map','pause','over','victory'].includes(state))hanger();
 icon('audio',document.fullscreenEnabled?1161:1229,49);
 if(document.fullscreenEnabled)icon('full',1229,49)
}
function gameTitle(t){
  pen.save();pen.translate(640,178);
  halo(0,0,237,'#fff2c6f2');
  oval(0,0,120,120,grad(-120,120,'#fffce0ae','#ffdf9ebe','#ffad553d'),'#fff8cb',1.9);
  pen.save();pen.rotate(-.048*t);
  for(let j=0;j<9;j++){
    pen.rotate(TAU/9);
    pen.beginPath();pen.arc(0,0,130,.05,.63);
    pen.strokeStyle=j<progress()?'#ffeb94':'#945925ad';pen.lineWidth=j<progress()?4:1.5;pen.stroke();
    glint(130,0,j<progress()?4:2,'#fff8cb')
  }
  pen.restore();
  for(let s of [-1,1]){
    pen.save();pen.scale(s,1);
    path('M21 80Q147 69 310 75Q174 74 96 81Z','#0e2a3b');
    glint(214,76,3.8,ice);glint(294,75,2.9,gold);
    pen.restore()
  }
  pen.font='bold 116px '+serif;pen.textAlign='center';pen.textBaseline='middle';
  pen.lineJoin='round';
  pen.strokeStyle='#ffebae';pen.lineWidth=3.8;
  for(let i=0;i<5;i++){
    const x=(i-2)*128,y=2*Math.sin(t*1.7+i*.7);
    pen.strokeText('失落的太陽'[i],x,y);
    pen.fillStyle=grad(-67,57,'#2c4952','#061425','#0b2033');pen.fillText('失落的太陽'[i],x,y);
  }
  pen.restore()
}
function landing(t){
 card(25,23,211,50);txt('太陽碎片　'+progress()+' / 9',130,49,20,gold);
 gameTitle(t);
 wideButton('journey','闖關冒險',true);wideButton('relay','連戰');wideButton('survival','無盡生存');
 pen.save();pen.translate(168,389+Math.sin(t*2.4)*9);pen.scale(1.45,1.45);
 drawEnemy('bat',0,0,1,t,.25,1);pen.restore();
 pen.save();pen.translate(1112,378+Math.sin(t*2)*11);pen.scale(1.47,1.47);
 drawEnemy('jelly',0,0,-1,t,.3,1);pen.restore();
 shadow(640,620,1.7);drawHero(640,620,1,5.45,'idle',0,t%3.9>3.77,0);
 for(let i=0;i<2;i++){
   const x=i?811:248,on=role===i,c=on?gold:'#a9c6d9',hot=hover==='role'+i;
   rect(x,508,221,72,18,grad(508,580,on?'#214a60f5':'#0b2439ec','#041425f5'),hot?ice:c,on?2.6:1.2);
   pen.save();pen.translate(x+48,544);
   if(i)katana(-22,19,-.76,.79,skins[looks[i]].id);
   else if(skins[looks[i]].id===5)shuriken(t*1.5,1.35);
   else{halo(0,0,33,'#67cfffdf');Powers.star(22)}
   pen.restore();
   txt(i?'近戰':'遠程',x+121,544,28,c,700,'center',0,serif);
   if(on)path('M'+(x+178)+' 543l6 6 13 -14',null,gold,3)
 }
 deco(590,677,-1);deco(690,677);glint(640,677,4,gold);
}
function mapPage(t){
 const p=progress(),c=chapters[selected],r=rewards[selected],locked=selected>p;
 // The scroll is drawn beneath the fixed labels by the active renderer.
 box(0,0,1280,540,grad(0,540,'#011423ee','#01253610','#062a3910','#02192979'));
 for(let i=1;i<9;i++){
   const u=chapters[i-1],v=chapters[i],lit=i<=p;
   pen.save();pen.beginPath();pen.moveTo(u.x,u.y);
   pen.quadraticCurveTo((u.x+v.x)/2+(i%2?45:-34),(u.y+v.y)/2,v.x,v.y);
   pen.strokeStyle='#1b2737bf';pen.lineWidth=6;pen.stroke();
   pen.strokeStyle=lit?'#ffde8b':'#c3d2cdc9';pen.lineWidth=2.5;pen.stroke();pen.restore()
 }
 chapters.forEach(({x,y,name},i)=>{
   const on=selected===i,open=i<=p,hot=hover==='ch'+i,c=on||hot?gold:open?'#d5fffc':'#cecdc0';
   if(on){halo(x,y,59,'#fff49be6');oval(x,y,28+2*Math.sin(4*t),28+2*Math.sin(4*t),null,'#fff2a9',2)}
   oval(x,y,21,21,on?'#fbe7ab':open?'#114251':'#2d3b40',ink,4);
   oval(x,y,20,20,null,c,2);
   txt(i+1,x,y,22,on?ink:c,800,'center',0,'Georgia');
   if(times[i])glint(x+15,y-16,4,gold);
   rect(x-65,y+23,130,32,16,on?'#1a2637':'#041624dc',c,1);
   txt(name,x,y+39,18,c,600)
 });
 box(0,0,1280,86,grad(0,86,'#001424','#0a243bea','#071e31be'));
 card(24,23,148,50,hover==='home');txt('‹  返回首頁',98,48,20,ice);
 txt('地圖',247,47,32,gold,700,'left',0,serif);
 txt('太陽碎片   '+p+' / 9',529,49,19,ice);
 card(668,24,155,50,hover==='cycleRole');
 txt((role?'近戰':'遠程')+'  ⇄',745,49,18,gold);
 box(0,518,1280,202,grad(518,720,'#082a3d','#041321','#031120'));
 box(0,518,1280,2,'#ffde8a');
 pen.save();pen.beginPath();pen.rect(0,521,213,199);pen.clip();
 pen.translate(105,622);const scale=selected>=6?.545:.69;pen.scale(scale,scale);
 if(selected<3)drawGuardian(selected,0,0,1,t,0,0);
 else drawElder(selected,0,0,1,t);
 pen.restore();
 txt(c.name,216,560,32,c.color,700,'left',0,serif);
 txt(c.boss,384,560,21,ice,600,'left');

 const lore=p===9&&selected===8?'九塊碎片拼回了太陽。林間的露水落下，天亮了。':c.lore;
 txt(lore,216,607,18,ice,500,'left');
 box(216,637,677,1,'#345267');
 if(r){
 drawPowerIcon(arts.indexOf(r),238,675,40);
 txt((times[selected]?'已學會':'首次通關')+'  '+r.name,273,675,19,gold,600,'left');
 txt(r.detail,444,675,17,'#c8e3ef',500,'left');
 }else{
   glint(238,675,5,gold);txt(times[selected]?'已取得太陽碎片':'首次通關　太陽碎片 ＋1',273,675,19,gold,600,'left');
 }
 if(locked)txt('先通過第 '+selected+' 關',1092,630,22,'#d3e3f8');
 else wideButton('enterStage',stageLabel(),true);
 if(!locked&&duels[selected])txt('從本關起點重打',1092,686,18,hover==='freshStage'?gold:ice);
 else if(times[selected])txt('最快通關   '+timecode(times[selected]),1092,683,17,'#ffe8b6',500);
}
function endPanel(){
 const a=arena,v=state==='victory',p=state==='pause',sur=a.level<0;
 box(0,0,1280,720,'#01091e9e');
 rect(337,116,606,491,20,grad(116,607,'#133e57','#071d30','#041122'),gold,2);
 rect(345,124,590,475,15,null,'#99c1cd66');
 const intro=practiceIntro();
 const head=intro?(a.twins?'雙守衛':chapters[a.level].boss):p?'暫停':a.practice&&v?'練習完成':a.chain?(v?'連戰完成':'連戰結束'):v?(a.level===8?'旅程完成':'關卡完成'):(sur&&record?'新紀錄':'挑戰結束');
 deco(486,178,-1);deco(794,178);
 txt(head,640,178,43,gold,700,'center',0,serif);
 txt(a.chain?'第 '+(a.chain.index+1)+' 戰　'+roundTitle(a.chain.index):a.practice?(intro?(a.twins?'王宮　·　第二階段':chapters[a.level].name):a.claws?'龍爪練習':chapters[a.level].boss+'　·　練習'):sur?'無盡生存':chapters[a.level].name+'　·　'+chapters[a.level].boss,640,233,24,'#a1e6fa');
 if(!intro)txt('擊退 '+a.kills+' 隻　　'+timecode(a.clearTime??a.time),640,278,25,ice);
 rect(376,312,528,83,10,'#041528da','#99c5d251');
 if(a.chain){
   txt('通過 '+a.chain.done+' / '+rounds.length+'　　最佳 '+relayBest,640,353,22,gold);

 }else if(a.practice){
   txt(a.claws?'火龍　第二階段':(role?'近戰':'遠程')+'　·　'+skins[skin].name,640,338,21,gold);
   txt(a.claws?'練習不影響闖關進度　·　按 N 調整震動':'練習不影響闖關進度',640,372,18,ice,500);
 }else if(v){
   const skill=rewards[a.level];
   if(skill){
   drawPowerIcon(arts.indexOf(skill),420,353,57);
   txt((firstClear?'學會 '+skill.name+'　·　碎片 +1':'已學會　'+skill.name)+'　 C 背包',671,337,21,gold);
   txt(skill.detail,671,371,17,ice,500);
   }else{
     glint(425,353,6,gold);txt(firstClear?'太陽碎片 ＋1':'已取得太陽碎片',661,353,23,gold)
   }
 }else{
   txt(sur?'生存紀錄　'+timecode(best):a.exit?'在出口按 W 結算':a.boss?'首領戰':('區域 '+(a.zone+1)+' / 3'),640,353,21,gold);
 }
 wideButton('resume',retryLabel(),true);
 txt(sur||a.practice||a.chain?'返回首頁':'關卡地圖',523,545,22,hover==='back'?gold:ice);
 txt(altLabel(),757,545,22,hover==='alt'?gold:ice);
 glint(640,545,2.6,gold)
}
