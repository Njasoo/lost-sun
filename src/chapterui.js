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

function sceneSlice(level,x,y,w,h,center=.42){
 const img=sceneImages[level]||sky;
 const rows=level<3?1:level<6?3:2,row=level<3?0:level<6?level-3:level===8?1:0;
 const iw=img.naturalWidth||img.width,ih=(img.naturalHeight||img.height)/rows;
 const sw=Math.min(iw,ih*w/h),sh=sw*h/w;
 pen.drawImage(img,(iw-sw)/2,row*ih+(ih-sh)*center,sw,sh,x,y,w,h);
}
function bossPortrait(level,x,y,r,t){
 const c=chapters[level].color;
 pen.save();pen.translate(x,y);
 halo(0,0,r*1.6,c+'40');
 oval(0,0,r+4,r+4,'#061625',c+'63',1.25);
 pen.save();pen.beginPath();pen.arc(0,0,r,0,TAU);pen.clip();
 sceneSlice(level,-r,-r,r*2,r*2);
 box(-r,-r,r*2,r*2,grad(-r,r,'#08182a47','#05121db0','#05121de8'));
 // Keep the full silhouette inside the medallion, including tails and outer wings.
 const k=r/75*[.443,.477,.48,.416,.397,.45,.34,.403,.446][level];
 pen.translate(r/75*[8,0,3,9,0,4,0,0,0][level],0);
 pen.imageSmoothingEnabled=true;
 pen.imageSmoothingQuality='high';
 pen.scale(k,k);
 paintBossModel({variant:level,age:t,face:1,y:floorHeight(level),phase:1},t,0,0);
 pen.restore();
 oval(0,0,r,r,null,c+'e6',1.3);
 for(let i=0;i<4;i++){
   diamond(r+3,0,4,c,ink);pen.rotate(Math.PI/2)
 }
 pen.restore()
}
function mapPath(n){
 const a=chapters[n-1],b=chapters[n],lit=n<=progress();
 pen.save();
 pen.beginPath();pen.moveTo(a.x,a.y);
 const m=n===6?-70:n===5?45:n===3?38:n%2?-20:25;
 pen.quadraticCurveTo((a.x+b.x)/2+m,(a.y+b.y)/2+(n===6?-38:n%2?18:-20),b.x,b.y);
 pen.lineCap='round';
 if(!lit)pen.setLineDash([4,7]);
 pen.strokeStyle=lit?'#24190ded':'#182230cb';pen.lineWidth=lit?5.6:4.7;pen.stroke();
 pen.strokeStyle=lit?'#ffd475':'#efe2bdce';pen.lineWidth=lit?2.8:1.65;pen.stroke();
 pen.restore()
}
function mapPost(i,t){
 const {x,y,name}=chapters[i],sel=selected===i,hot=hover==='ch'+i,open=i<=progress(),done=!!times[i];
 const hi=sel||hot,light=sel?'#fff4c9':hot?'#ffe198':done?'#83f7d4':open?parchment:'#d6d8cb';
 pen.save();pen.translate(x,y);
 if(sel){
   halo(0,-2,61,'#ffc452a1');
   const dy=motionPreference.matches?0:Math.sin(t*3)*2;
   pen.save();pen.translate(0,dy);
   path('M-8 -40L0 -31L8 -40L0 -37Z','#ffda84',ink,1.4);pen.restore();
   for(const d of [-1,1]){
     pen.save();pen.scale(d,1);path('M18 0L27 -4L39 0L27 4Z',parchment,ink,1.2);pen.restore()
   }
 }
 const r=hi?23:19;
 oval(0,0,r+2,r+2,'#11212a','#071524',2);
 oval(0,0,r,r,sel?grad(-20,20,'#fff4c5','#efba5f'):open?'#123747':'#273644',light,hi?2:1);
 if(sel)oval(0,0,r-4,r-4,null,'#99713f');
 txt(i+1,0,-1,hi?24:20,sel?ink:light,700,'center',0,figures);
 const w=hi?118:106;
 pane(-w/2,22,w,34,8,sel?'#ffdf99':open?'#061925f7':'#0a1b2bed','#10202b',2.6);
 pane(-w/2,22,w,34,8,null,hi?light:'#d3c492ad',1.2);
 const mark=sel?ink:light;
 if(!open||done)glyph(done?'check':'lock',-(name.length*9+5),39,mark,.65);
 txt(name,!open||done?11:0,39,hi?20:18,mark,700);
 pen.restore()
}
function mapPage(t){
 const p=progress(),c=chapters[selected],r=rewards[selected],locked=selected>p;
 box(0,0,1280,540,grad(0,540,'#04152699','#17334e10','#0a1d330b','#061a2e9a'));
 for(let i=1;i<9;i++)mapPath(i);
 for(let i=0;i<9;i++)mapPost(i,t);
 // Keep the upper-right chapter marker clear of the utility buttons.
 box(0,0,1280,88,grad(0,88,'#061422','#081a28f8'));
 box(0,87,1280,1,'#d0aa67');
 txt('關卡地圖',183,46,27,parchment,700,'left',0,serif);
 fragmentCount(340,47);
 for(const x of [153,564,716,844,972,1110])box(x,31,1,34,'#d2ece733');
 box(0,517,1280,203,grad(517,720,'#0f2435','#071827','#051320'));
 box(0,518,1280,1.5,'#ccab70');
 box(0,522,1280,1,'#b491513d');
 bossPortrait(selected,110,619,77,t);
 txt(c.name,222,562,33,parchment,700,'left',0,serif);
 const bx=222+35*c.name.length;
 glyph('crown',bx+32,565,c.color,.84);
 txt(c.boss,bx+53,564,21,c.color,600,'left');
 const lore=p===9&&selected===8?'九塊碎片拼回了太陽。林間的露水落下，天亮了。':c.lore;
 txt(lore,222,610,18,pearl,500,'left');
 box(222,637,684,1,hgrad(222,906,'#507387','#5d7e8d28'));
 if(r){
   drawPowerIcon(arts.indexOf(r),243,676,40);
   txt((times[selected]?'已學會':'首次通關')+'  '+r.name,280,676,19,gold,600,'left');
   txt(r.detail,450,676,17,'#c6dfeb',500,'left')
 }else{
   shard(244,676,16);txt(times[selected]?'已取得太陽碎片':'首次通關　太陽碎片 ＋1',274,676,19,gold,600,'left')
 }
 const open=ui.enterStage;
 const cx=open.x+open.w/2;
 if(locked){
   glyph('lock',cx,594,mistText,1.1);
   txt('先通過第 '+selected+' 關',cx,638,21,pearl)
 }else{
   sealButton('enterStage',stageLabel(),true,27);
   if(duels[selected]){
     const hot=hover==='freshStage';
     txt('從本關起點重打',cx,684,19,hot?gold:pearl);
     if(hot)rule(cx-100,701,200,gold)
   }else if(times[selected])txt('最快通關   '+timecode(times[selected]),cx,680,18,parchment,500)
 }
}
function endPanel(){
 const a=arena,v=state==='victory',p=state==='pause',sur=a.level<0,intro=practiceIntro();
 const head=intro?(a.twins?'雙守衛':chapters[a.level].boss):p?'暫停':a.practice&&v?'練習完成':a.chain?(v?'連戰完成':'連戰結束'):v?(a.level===8?'旅程完成':'關卡完成'):(sur&&record?'新紀錄':'挑戰結束');
 const sub=a.chain?'第 '+(a.chain.index+1)+' 戰　'+roundTitle(a.chain.index):
   a.practice?(intro?(a.twins?'王宮　·　第二階段':chapters[a.level].name):a.claws?'龍爪練習':chapters[a.level].boss+'　·　練習'):
   sur?'無盡生存':chapters[a.level].name+'　·　'+chapters[a.level].boss;
 menuFrame(333,106,614,514);
 pen.save();bevel(341,114,598,498,15);pen.clip();
 sceneSlice(a.level,341,114,598,208);
 box(341,114,598,210,grad(114,324,'#0411226e','#051323aa','#081a2b'));
 pen.restore();
 const titleColor=v||intro?parchment:state==='over'&&!record?'#ffccb0':pearl;
 if(intro){
   bossPortrait(a.level,640,196,67,age);
   txt(head,640,295,35,titleColor,700,'center',0,serif);
   titleFlanks(640,297,head.length*18+15,73);
   txt(sub+'　·　'+(role?'近戰':'遠程')+'　·　'+skins[skin].name,640,348,21,pearl);
   txt('練習不影響闖關進度',640,383,17,mistText,500)
 }else{
   const special=v||sur&&record;
   if(p){oval(640,152,21,21,'#061824ab',parchment);glyph('pause',640,152,parchment,.92)}
   else if(special)sunSeal(640,152,27);
   else{diamond(640,152,17,'#243040',parchment);glint(640,152,3.5,parchment)}
   titleFlanks(640,152,33,85);
   pen.save();pen.shadowColor='#000c1a';pen.shadowBlur=7;
   txt(head,640,207,43,titleColor,700,'center',2,serif);
   txt(sub,640,256,21,pearl,600,'center',2);pen.restore();
   rule(384,282,512,'#ebcd87');
   glyph('clock',488,315,mistText,.85);
   digits(a.clearTime??a.time,570,315,24);
   diamond(655,315,3,brass);
   txt('擊退',710,315,18,mistText);txt(a.kills,775,315,25,pearl,700,'center',0,figures);
   if(a.chain){
     txt('通過 '+a.chain.done+' / '+rounds.length+'　　最佳 '+relayBest+' 戰',640,372,21,gold)
   }else if(a.practice){
     txt(a.claws?'火龍　第二階段':(role?'近戰':'遠程')+'　·　'+skins[skin].name,640,359,21,gold);
     txt('練習不影響闖關進度',640,392,17,mistText,500)
   }else if(v){
     const skill=rewards[a.level];
     if(skill){
       drawPowerIcon(arts.indexOf(skill),405,373,51);
       txt((firstClear?'學會 '+skill.name+'　·　碎片 +1':'已學會　'+skill.name)+'　 C 背包',665,357,20,gold);
       txt(skill.detail,665,390,17,ice,500)
     }else{
       shard(533,373,15);txt(firstClear?'太陽碎片 ＋1':'已取得太陽碎片',663,373,22,gold)
     }
   }else txt(sur?'生存紀錄　'+timecode(best):a.exit?'在出口按 W 結算':a.boss?'首領戰':('區域 '+(a.zone+1)+' / 3'),640,373,21,gold);
 }
 sealButton('resume',retryLabel(),true,28);
 sealButton('back',sur||a.practice||a.chain?'返回首頁':'關卡地圖',false,21);
 sealButton('alt',altLabel(),false,21);
}
