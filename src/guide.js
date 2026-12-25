// Accessible before a run and from pause; opening this pane never advances play.
let guideReturn='home';
function guideOpen(){
 guideReturn=state;changeState('guide');sfx.play('click')
}
function guideBack(){changeState(guideReturn);sfx.play('click')}
function guideButton(){
 const hot=hover==='guide',c=hot?gold:ice;
 rect(840,24,126,50,25,hot?'#14385d':'#041327e6',c,1.2);
 pen.save();pen.translate(874,49);
 path('M0 -7 Q-6 -12 -14 -10 V9 Q-5 7 0 11 Q6 7 14 9 V-10 Q7 -12 0 -7 Z M0 -6V10',null,c,2);
 path('M-10 -5L-4 -3 M4 -3L10 -5 M-10 0L-4 2 M4 2L10 0',null,gold,1.2);
 pen.restore();txt('玩法',923,49,21,c)
}
function guide(){
 box(0,0,1280,720,'#001020a3');
 rect(106,50,1068,620,26,grad(50,670,'#113952','#071a32','#041323'),gold,2);
 rect(114,58,1052,604,20,null,'#8cb3d366');
 rect(162,85,217,46,23,hover==='shake'?'#20495f':'#091e32',shakeMode?gold:ice,1.2);
 txt('N　畫面震動　'+shakeNames[shakeMode],270,108,19,shakeMode?gold:ice);
 if(guideReturn==='home'){
   rect(839,577,271,54,20,hover==='practice'?'#20495f':'#091e32','#91c7dc',1.2);
   txt('T　龍爪練習',974,604,20,'#ffdfac');
 }
 rect(901,85,217,46,23,hover==='music'?'#20495f':'#091e32',musicOn?gold:ice,1.2);
 txt('B　關卡配樂　'+(musicOn?'開':'關'),1009,108,19,musicOn?gold:ice);
 deco(494,107,-1);deco(786,107);
 txt('戰鬥指南',640,108,42,gold,700,'center',0,serif);
 txt(arena?.level===-1?'生存　每 15 秒進入下一波':arena?.chain?'連戰　九場單挑、三場雙首領，換場保留生命和冷卻。':'闖關　出口按 W 結算　　　連戰　九場單挑、三場雙首領，換場不補血',640,161,22,ice,500);
 const key=(label,x,y,w=48)=>{
   rect(x,y-19,w,39,8,'#1c4059','#9ad6e5',1.5);
   txt(label,x+w/2,y,22,ice,700,'center',0,'Georgia,serif')
 };

 for(let i=0;i<4;i++){
   const y=239+i*78;
   rect(155,y-34,435,67,12,'#102b40ad','#6987a94d');
   if(i===0){key('A',171,y);key('D',226,y)}
   else key('JKL'[i-1],171,y,103);
   txt(['左右移動，放開就停',role?'受傷後連中 5 刀回 1 格，冷卻 8 秒':skins[skin].id===5?'按住連發，手裡劍追蹤敵人':'連發追蹤最近的敵人，每擊 1 點','輕按小跳，長按高跳','向前衝刺，可以穿過敵彈'][i],292,y-(i===2||i===1?12:0),i===1?18:20,ice,600,'left');
   if(i===1&&!role)txt('首領戰射程約半屏，後段直飛',292,y+14,17,'#a0e0ea',500,'left');
   if(i===1&&role)txt(touch?'空中按下劈，擊中敵人時反彈':'空中 S / ↓ ＋ J 下劈，命中反彈',292,y+14,17,'#a0e0ea',500,'left');
   if(i===2)txt('空中再按一次可二段跳',292,y+14,17,'#a0e0ea',500,'left');
 }
 box(613,211,1,292,'#729cb479');
 slotKeys.forEach((key,n)=>{
   const id=belt[n],s=arts[id],y=239+n*78;
   if(s)drawPowerIcon(id,661,y,49);
   else oval(661,y,22,22,null,'#577991',1.5);
   txt(key+'　'+(s?.name||'空位'),704,y-15,21,s?skillTone[id]:ice,700,'left');
   if(s)txt('冷卻 '+s.cd+' 秒',1114,y-15,17,'#bad7e9',500,'right');
   txt(s?s.detail:'按 C 打開背包，分配已習得的技能',704,y+15,17,ice,500,'left');
 });
 const chosen=traits[role].find(t=>t.id===equipped[role]);
 if(chosen)traitIcon(chosen,661,473);
 else oval(661,473,22,22,null,'#577991',1.5);
 txt('被動　'+(chosen?.name??'未裝備'),704,458,21,gold,700,'left');
 txt(chosen?.detail??'按 C 打開背包，選一個被動技能',704,488,17,ice,500,'left');
 txt(touch?'首頁或地圖切換職業。戰鬥時左側移動，右側攻擊、跳躍和衝刺。':'C 背包　 X 換職業　 S 造型　 Esc 暫停　 M 靜音　 F 全螢幕　 G 切換繪圖',640,541,18,'#c7e8f7',500);
 wideButton('guideClose',guideReturn==='pause'?'返回暫停':guideReturn==='map'?'返回地圖':'返回首頁',true)
}

