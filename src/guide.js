// Accessible before a run and from pause; opening this pane never advances play.
let guideReturn='home';
function guideOpen(){
 guideReturn=state;changeState('guide');sfx.play('click')
}
function guideBack(){changeState(guideReturn);sfx.play('click')}
function guideOption(id,k,label,value){
 const {x,y,w,h}=ui[id],hot=hover===id,cy=y+h/2;
 pane(x,y,w,h,10,hot?'#254657':'#0b1c2a',hot?parchment:'#4f7181');
 if(!touch)keycap(k,x+27,cy,28,26,parchment);
 txt(label,x+(touch?26:53),cy,18,pearl,600,'left');
 txt(value,x+w-20,cy,18,parchment,700,'right')
}
function guide(){
 menuFrame(106,50,1068,620);
 guideOption('shake','N','畫面震動',shakeNames[shakeMode]);
 guideOption('music','B','關卡配樂',musicOn?'開':'關');
 titleFlanks(640,108,95,80);
 txt('戰鬥指南',640,105,36,parchment,700,'center',0,serif);
 const info=arena?.level===-1?'每 15 秒進入下一波。':
   arena?.chain?'九場單挑、三場雙首領。換場保留生命和冷卻。':
   touch?'闖關時靠近出口，點選結算。連戰換場不補血。':'闖關時在出口按 W 結算。連戰有九場單挑、三場雙首領，換場不補血。';
 txt(info,640,162,19,'#c4dce6',500);
 rule(127,193,1026);
 const controls=[
   ['A D','左右移動',touch?'按住方向鍵移動，放開就停':'放開按鍵就停下來'],
   ['J',role?'按住連斬':skins[skin].id===5?'按住連發手裡劍':'按住連發星芒',role?
     touch?'空中按下劈，擊中敵人時反彈':'空中 S 或 ↓ 加 J 下劈，命中反彈':'自動追蹤。首領戰射程約半個畫面'],
   ['K','跳躍','輕按小跳，長按高跳，空中再按可二段跳'],
   ['L','衝刺','朝面向的方向衝刺，可以穿過敵彈']
 ];
 for(let i=0;i<4;i++){
   const y=239+i*76,[key,name,detail]=controls[i];
   if(i===0){keycap('A',184,y,36,36,parchment);keycap('D',227,y,36,36,parchment)}
   else keycap(key,205,y,57,39,parchment,'#142e3e',22);
   txt(name,268,y-14,21,pearl,700,'left');
   txt(detail,268,y+15,17,mistText,500,'left');
   if(i===1&&role)txt('連中 5 刀回 1 格，冷卻 8 秒',587,y-14,15,parchment,500,'right');
   if(i<3){
     box(164,y+39,420,1,'#9ecad619');
     box(638,y+39,477,1,'#9ecad619')
   }
 }
 box(611,208,1,294,grad(208,502,'#6c8a9511','#9db6b999','#6c8a9511'));
 const chosen=traits[role].find(t=>t.id===equipped[role]);
 for(let n=0;n<4;n++){
   const id=belt[n],passive=n===3,s=passive?chosen:arts[id],y=239+n*76;
   if(s){
     if(passive)traitIcon(chosen,667,y);else drawPowerIcon(id,667,y,49)
   }else{
     oval(667,y,21,21,'#071622','#557382',1.4);diamond(667,y,4,'#6b899a')
   }
   if(passive)txt('被動',705,y-12,17,parchment,600,'left');
   else keycap(slotKeys[n],720,y-12,27,25,s?pearl:mistText);
   txt(s?.name||(passive?'未裝備':'空位'),752,y-13,20,s?passive?gold:skillTone[id]:mistText,700,'left');
   if(!passive&&s)txt('冷卻 '+s.cd+' 秒',1116,y-14,16,mistText,500,'right');
   if(s)txt(s.detail,705,y+16,16.5,pearl,500,'left');
   else if(passive)txt('在背包裡選一個被動技能',705,y+16,17,mistText,500,'left');
   else if(n===belt.indexOf(-1))txt('在背包裡裝備已學會的技能',705,y+16,17,mistText,500,'left')
 }
 rule(127,509,1026);
 txt(touch?'左側移動，右側攻擊、跳躍和衝刺。點選上方的背包可更換技能。':'C 背包　 X 換職業　 S 造型　 Esc 暫停　 M 靜音　 F 全螢幕　 G 切換繪圖',640,542,18,'#c7dce5',500);
 sealButton('guideClose',guideReturn==='pause'?'返回暫停':guideReturn==='map'?'返回地圖':'返回首頁',true,25);
 if(guideReturn==='home'){
   sealButton('practice',touch?'龍爪練習':'T　龍爪練習',false,20)
 }
}
