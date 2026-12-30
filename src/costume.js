// Keep the original save IDs. Layout offsets centre the outfit including its weapon.
const skins=[
 {id:0,name:'暮光旅人',a:'#79eaff',weapon:'星芒',scene:0,preview:4,homeX:4,size:6.5,c:['#89deeb','#337799','#193455','#101b34','#6bd6dc','#237599','#0f3356','#124060','#2aabbe','#94ebde','#214063','#ffcf57','#df6729','#ffad35','#ffe486','#b7ffff','#30ffffb3','#6bcfdf','#bfffff']},
 {id:5,name:'夜行忍者',a:'#90f4ff',weapon:'手裡劍',scene:1,preview:15,homeX:18,size:6.4,c:['#687eac','#38406e','#171537','#0e1022','#41416c','#242143','#0c1636','#241744','#486aaa','#95d8ff','#6874de','#ff3762','#8a103f','#bd1346','#ff7162','#c2ffff','#9495ffc2','#6977b3','#d0ffff']},
 {id:6,name:'赤甲武士',a:'#ffca65',weapon:'長刀',scene:2,preview:-14,homeX:-12,size:5.95,c:['#eb7349','#942d38','#53142b','#201024','#ca493a','#812132','#280f29','#4e1833','#dc5434','#ffe688','#de462c','#ffc971','#cf282c','#fc8c2a','#ffe586','#ffe4b8','#ff6347bc','#f09b49','#ffdb85']},
 {id:3,name:'熾焰赤狐',a:'#ffa075',weapon:'焰刃',scene:6,preview:4,homeX:4,size:6.32,c:['#ffe7ab','#ee6744','#a5322b','#471738','#ffcf84','#d53c2d','#601d35','#892333','#f66427','#ffc280','#b53738','#ffac34','#e1322a','#ff5d2b','#ffca52','#fff5b8','#ff6c18df','#ffc07c','#ffde6c']},
 {id:7,name:'奶蛙遊俠',a:'#ffda78',weapon:'露珠彈',scene:4,preview:3,homeX:3,size:6.38},
 {id:8,name:'奶蛙劍士',a:'#ffe288',weapon:'青荷刃',scene:0,preview:-8,homeX:-8,size:6.18}
];
// Stable IDs in saves, indices in the painting code. A legacy look only
// carries over to a class which can actually use its weapon.
const wardrobes=[[0,1,4],[3,2,5]];
const looks=wardrobes.map((list,r)=>{
 const id=Number(readLocal('skin'+r,readLocal('skin',-1)));
 return list.find(i=>skins[i].id===id)??list[0];
});
const weaponNames=skins.map(s=>s.weapon);
let skin=looks[0],choice=skin,prevState='home';
function cycleLook(delta){
 const list=wardrobes[role];
 selectSkin(list[(list.indexOf(choice)+delta+list.length)%list.length])
}
function openWardrobe(){
 prevState=state;choice=skin;changeState('wardrobe');sfx.play('click')
}
function selectSkin(i){
 if(!wardrobes[role].includes(i))return;
 choice=i;sfx.play('click');
 skins.forEach((s,j)=>ui['s'+j].e.setAttribute('aria-pressed',String(choice===j)));
}
function wardrobeDone(apply){
 if(apply&&wardrobes[role].includes(choice)){skin=looks[role]=choice;saveLocal('skin'+role,skins[skin].id);sfx.play('level')}
 changeState(prevState)
}
function addWardrobe(){
 button('wardrobe','更換造型 (S)',984,21,131,55,openWardrobe);
 wardrobes.forEach(list=>list.forEach((i,j)=>button('s'+i,skins[i].name+' · '+weaponNames[i],172+j*318,154,300,348,()=>selectSkin(i))));
 button('apply','套用造型',495,544,290,71,()=>wardrobeDone(true));
 button('cancel','取消更換',1060,77,48,48,()=>wardrobeDone(false))
}
function costumeButtons(){
 const w=state==='wardrobe';
 show('wardrobe',!w&&state!=='play');
 show('apply',w);show('cancel',w);
 skins.forEach((s,i)=>{
  show('s'+i,w&&wardrobes[role].includes(i));ui['s'+i].e.setAttribute('aria-pressed',String(choice===i))
 });
 document.body.classList.toggle('choosing',w)
}
// Arched windows frame the animated outfit previews. Art is cached by outfit,
// never by animation time. Choosing an outfit does not equip it until apply.
function lookArch(x,y,w,h){
 const r=71,cx=x+w/2;
 pen.beginPath();pen.moveTo(x,y+h-15);pen.lineTo(x,y+r);
 pen.bezierCurveTo(x,y+6,cx-47,y+26,cx,y);
 pen.bezierCurveTo(cx+47,y+26,x+w,y+6,x+w,y+r);
 pen.lineTo(x+w,y+h-15);pen.lineTo(x+w-15,y+h);pen.lineTo(x+15,y+h);pen.closePath()
}
function outfitWindow(id,w,h){
 const tint=skins[id].a,level=skins[id].scene;
 return uiSheet('costume'+id,w,h,0,()=>{
   lookArch(3,4,w-6,h-7);pen.clip();
   sceneSlice(level,0,0,w,h,.5);
   box(0,0,w,h,grad(0,h,'#03162965','#06122814','#04142726','#020b18ad','#010d1afc'));
   const x=w/2,y=151;
   halo(x,y,143,tint+'75');
   pen.save();pen.translate(x,y);
   for(let j=0;j<36;j++){
     pen.rotate(TAU/36);
     path(j%3?'M-1 -98L0 -104L1 -98Z':'M-2 -98L0 -112L2 -98Z','#ffecbcad')
   }
   oval(0,0,95,95,null,'#ffeda6ad',1.1);
   oval(0,0,90,90,null,'#fff7cb78');
   pen.restore();
   oval(x,249,99,12,'#010917ad',tint+'97',1.2);
   oval(x,248,74,7,'#06162aa8',tint+'90',1.3);
   rule(22,269,w-44,tint);
   box(0,270,w,84,grad(270,354,'#04132447','#03101cee'))
 })
}
function wardrobe(){
 menuFrame(147,54,986,608);
 const list=wardrobes[role],t=motionPreference.matches?0:age;
 titleFlanks(640,105,96,95);
 txt(role?'近戰造型':'遠程造型',640,103,36,parchment,700,'center',0,serif);
 closeIcon('cancel');
 list.forEach(i=>{
   const s=skins[i],id='s'+i,on=i===choice,hot=hover===id;
   const {x,y,w,h}=ui[id],cx=x+w/2,accent=on?parchment:hot?pearl:'#92aeb2';
   pen.save();
   if(!on&&!hot)pen.globalAlpha=.70;
   paint(outfitWindow(i,w,h),x,y);
   pen.restore();
   pen.save();lookArch(x+3,y+4,w-6,h-7);pen.clip();
   for(let n=0;n<14;n++){
     const k=(n*.618+t*.096)%1;
     glint(cx+Math.sin(5.3*n+t*.3)*133,389-k*182,1.9*Math.sin(k*Math.PI),s.a)
   }
   drawHero(cx+s.preview,402,1,on?6.35:6.01,'idle',0,(age+i*.6)%4>3.85,0,1,i);
   txt(s.name,cx,446,27,on?parchment:pearl,700,'center',0,serif);
   txt(weaponNames[i],cx,480,18,s.a,600);
   if(skin===i){
     pane(x+17,y+58,72,27,7,'#061423e5',s.a);
     txt('使用中',x+53,y+71,15,pearl)
   }
   if(on){
     diamond(x+w-36,y+71,16,parchment,ink,1.5);
     glyph('check',x+w-36,y+71,ink,.91)
   }
   pen.restore();
   lookArch(x+3,y+4,w-6,h-7);pen.strokeStyle=accent;pen.lineWidth=on?2.5:1.3;pen.stroke();
   if(on){
     lookArch(x+9,y+11,w-18,h-20);pen.strokeStyle='#ffebaa90';pen.lineWidth=1;pen.stroke();
     diamond(cx,y+5,7,ink,parchment,1.5);glint(cx,y+5,1.3,parchment)
   }
 });
 sealButton('apply','套用造型',true,26);
 if(!touch){
   keycap('A',280,581);keycap('D',317,581);txt('切換',373,581,18,mistText);
   keycap('Esc',905,581,52);txt('取消',977,581,18,mistText)
 }
}
