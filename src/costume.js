// Persist the seven-edition IDs so older saves still resolve to the same outfit.
const skins=[
 {id:0,name:'暮光旅人',a:'#79eaff',c:['#89deeb','#337799','#193455','#101b34','#6bd6dc','#237599','#0f3356','#124060','#2aabbe','#94ebde','#214063','#ffcf57','#df6729','#ffad35','#ffe486','#b7ffff','#30ffffb3','#6bcfdf','#bfffff']},
 {id:5,name:'夜行忍者',a:'#90f4ff',c:['#687eac','#38406e','#171537','#0e1022','#41416c','#242143','#0c1636','#241744','#486aaa','#95d8ff','#6874de','#ff3762','#8a103f','#bd1346','#ff7162','#c2ffff','#9495ffc2','#6977b3','#d0ffff']},
 {id:6,name:'赤甲武士',a:'#ffca65',c:['#eb7349','#942d38','#53142b','#201024','#ca493a','#812132','#280f29','#4e1833','#dc5434','#ffe688','#de462c','#ffc971','#cf282c','#fc8c2a','#ffe586','#ffe4b8','#ff6347bc','#f09b49','#ffdb85']},
 {id:3,name:'熾焰赤狐',a:'#ffa075',c:['#ffe7ab','#ee6744','#a5322b','#471738','#ffcf84','#d53c2d','#601d35','#892333','#f66427','#ffc280','#b53738','#ffac34','#e1322a','#ff5d2b','#ffca52','#fff5b8','#ff6c18df','#ffc07c','#ffde6c']}
];
// Stable IDs in saves, indices in the painting code. A legacy look only
// carries over to a class which can actually use its weapon.
const wardrobes=[[0,1],[3,2]];
const looks=wardrobes.map((list,r)=>{
 const id=Number(readLocal('skin'+r,readLocal('skin',-1)));
 return list.find(i=>skins[i].id===id)??list[0];
});
const weaponNames=['星芒','手裡劍','長刀','焰刃'];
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
 wardrobes.forEach(list=>list.forEach((i,j)=>button('s'+i,skins[i].name+' · '+weaponNames[i],218+j*434,154,410,348,()=>selectSkin(i))));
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
function hanger(){
 const h=hover==='wardrobe';
 rect(984,24,131,50,25,h?'#123e61':'#041327e6',h?gold:'#aadcf6ad',1.6);
 const c=skins[skin].a;
 path('M1012 42 C1012 35 1021 35 1021 42 C1021 46 1016 45 1016 48 L1030 56 Q1033 59 1029 60 H1003 Q1000 60 1002 56 L1016 48',null,c,2.3);
 txt('造型',1070,49,21,h?gold:ice)
}
function wardrobe(){
 box(0,0,1280,720,'#000c1bc7');
 rect(147,54,986,608,27,grad(54,662,'#123348','#051726','#040e1b'),'#e7c989',1.6);
 rect(155,62,970,592,21,null,'#a9cfe64f');
 deco(508,104,-1);deco(772,104);
 txt(role?'近戰造型':'遠程造型',640,105,39,'#ffe1ac',700,'center',0,serif);
 path('M1074 91 L1094 111 M1074 111 L1094 91',null,hover==='cancel'?gold:ice,2.6);
 wardrobes[role].forEach((i,j)=>{
   const s=skins[i],selected=i===choice,hot=hover==='s'+i,x=218+j*434,cx=x+205;
   const c=s.a,accent=selected?gold:hot?ice:c;
   const img=[sky,moon,eclipse,wood][i],h=i===3?img.height/2:img.height;
   pen.save();pen.beginPath();pen.roundRect(x,154,410,348,17);pen.clip();
   pen.drawImage(img,(img.width-h*1.32)/2,0,h*1.32,h,x,154,410,311);
   box(x,154,410,348,grad(154,494,'#011125ba','#01101c45','#04102095','#010c1afc','#010c19'));
   halo(cx,302,132,c+(selected?'a0':'65'));
   oval(cx,292,99,99,'#02112430',accent+'81',1.1);
   oval(cx,292,94,94,null,accent+'45',1);
   for(let j=0;j<10;j++){
     const k=(j*.618+age*.102)%1;
     glint(cx+Math.sin(5.3*j+age*.3)*110,408-k*210,2.4*Math.sin(k*Math.PI),c);
   }
   oval(cx,399,90,12,'#011122b2');oval(cx,399,70,7,null,c+'8a',1.3);
   drawHero(cx+[2,19,-14,4][i],400,1,selected?6.48:6.22,'idle',0,(age+i*.6)%4>3.85,0,1,i);
   txt(s.name,cx,441,28,selected?gold:ice,700,'center',0,serif);
   txt(weaponNames[i],cx,477,18,c,600);
   pen.restore();
   rect(x,154,410,348,17,null,selected?gold:hot?ice:c+'80',selected?2.8:1.3);
   if(selected)rect(x+6,160,398,336,13,null,gold+'66');
   if(skin===i){
     rect(x+14,168,70,26,13,'#041729db',c,1);txt('使用中',x+49,181,15,ice)
   }
   if(selected){
     oval(x+382,182,13,13,gold);
     path('M'+(x+376)+' 182 l4 4 8 -9',null,ink,2.5)
   }
 });

 primary('apply','套用造型')
}
