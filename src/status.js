// Screen-space rectangles. The extra strip above the artwork gives fingers
// room at small scales without covering the character or any projectiles.
const combatPads=['KeyA','KeyD','Plunge','KeyU','KeyI','KeyO','KeyJ','KeyK','KeyL'].map((code,i)=>{
  const edges=[0,144,288,404,520,636,752,922,1092,1280];
  return {code,x:edges[i],y:628,w:edges[i+1]-edges[i],h:92};
});

const battleStrip=(()=>{
  const face='Georgia,Cambria,"Times New Roman",serif';
  const tones=['#ffd47b','#86e4ff','#87fbc2','#ddbcff','#a4efff','#8df3de'];
  const codes=['KeyU','KeyI','KeyO','KeyJ','KeyK','KeyL'];
  const sprites=[];

  function panel(x,y,w,h,border){
    pen.save();pen.translate(x,y);
    const d='M16 0H'+(w-16)+'L'+w+' '+h/2+'L'+(w-16)+' '+h+'H16L0 '+h/2+'Z';
    path(d,grad(0,h,'#0b3046f2','#061b31f2','#031125ed'),'#041325',4);
    path(d,null,border,1.4);
    for(let i=0;i<2;i++){
      pen.save();
      if(i){pen.translate(w,0);pen.scale(-1,1)}
      path('M9 '+h/2+'L20 4H61L21 5Z','#c4edf780');
      path('M8 '+h/2+'L20 '+(h-4)+'H46L20 '+(h-5)+'Z','#b1e0ff73');
      pen.restore();
    }
    pen.restore();
  }
  function status(a){
    const count=a.maxLife,step=Math.min(31,186/count),w=count*step+146;
    panel(15,22,w,54,'#88c6d7');
    for(let j=0;j<count;j++){
      const on=j<a.life;
      pen.save();pen.translate(34.5+step*(j+.5),49);pen.scale(Math.min(1,step/26),1);
      if(on){
        halo(0,0,21,a.life===1?'#ff434dbe':'#14f5ff87');
        if(a.life===1){const pulse=1+.08*Math.sin(7*a.time);pen.scale(pulse,pulse)}
      }
      const live=a.life===1?['#fff0c3','#ff797d','#d72158']:['#f6ffff','#69fbff','#1472ae'];
      path('M0 -17 C2 -10 11 -7 10 2 Q9 9 0 17 Q-9 9 -10 2 C-11 -7 -2 -10 0 -17Z',
        on?grad(-17,17,...live):'#102639',on?'#eaffff':'#54819b',1.65);
      if(on){
        path('M0 -13 L-2 -1 L-8 1 Q-9 -2 0 -13 M0 13 L2 4 L7 3Z','#ffffff86');
        glint(0,0,2.65,'#fff');
      }
      pen.restore();
    }
    if(a.role&&a.life<a.maxLife){
      for(let j=0;j<5;j++){
        const x=41+j*13,lit=j<a.drainHits;
        pen.save();pen.translate(x,81);pen.rotate(Math.PI/4);
        box(-3.6,-3.6,7.2,7.2,'#071e2c');
        box(-2.6,-2.6,5.2,5.2,lit?'#87ffd5':'#55788e');pen.restore()
      }
      if(a.time<a.drainReady)box(37,78,60*(a.drainReady-a.time)/8,5,'#7fdcbe');
    }
    const end=15+w;
    box(end-124,34,1,30,'#7cb2cb91');
    if(a.kills<1000)glint(end-109,49,2.9,gold);
    txt('擊退',end-(a.kills<1000?96:112),49,18,ice,600,'left');
    txt(a.kills,end-22,49,a.kills<100?22:16,gold,700,'right',0,face);
    if(a.shield>0){
      rect(40,70,step*count-10,3,1.5,'#1b4262');
      rect(40,70,(step*count-10)*Math.min(1,a.shield/(a.hurtDelay||1.55)),3,1.5,'#bdffff');
    }
  }
  function crown(x,y,c){
    pen.save();pen.translate(x,y);
    path('M-10 -6 L-5 -2 L0 -9 L5 -2 L10 -6 L7 5 H-7Z',c,ink,1);
    path('M-6 7 H6',null,c,1.9);
    path('M0 -4 L2 0 L0 3 L-2 0Z','#4d3753');
    pen.restore();
  }
  function boss(a,chapter){
    const b=a.boss,phase=b.phase===2;
    const bar=clamp(b.hp/b.maxHp,0,1)*498;
    panel(360,15,560,66,phase?'#ffac8f':'#eac782');
    crown(397,37,gold);
    txt(b.signature?.type==='tandem'?'雙守衛':chapter.boss,419,37,22,'#fff2ca',700,'left');
    txt(b.frozen>0?'凍結 '+b.frozen.toFixed(1)+' 秒':phase?'第二階段':'第一階段',649,37,18,b.frozen>0?'#8effff':phase?'#ffae90':'#d1edff',700);
    txt(b.hp+' / '+b.maxHp,887,37,22,'#ffefdb',700,'right',0,face);
    rect(389,54,502,15,7.5,'#190e29','#b19082',1.3);
    if(bar>0){
      rect(391,56,bar,11,5.5,grad(56,67,'#fff0ba',phase?'#ff632d':'#f34d78',phase?'#cc222d':'#a22166'));
      if(b.blink>0)rect(391,56,bar,11,5.5,'#fffde967');
      glint(389+bar,61.5,2.55,'#ffedcd');
    }
    for(let j=1;j<10;j++){
      const x=391+49.8*j;
      if(j===5)path('M636 53L640 60L644 53Z M636 70L640 63L644 70Z',gold,ink,.9);
      else box(x,57,1.2,9,'#41083181');
    }
  }
  function objective(a){
    if(a.level<0){
      panel(437,22,406,54,'#a3c6d5');
      txt('生存',498,49,20,gold,700);
      glint(546,49,2.1,'#7fbdcf');
      txt('第 '+a.wave+' 波',604,49,20,ice,700);
      glint(665,49,2.1,'#7fbdcf');
      digits(a.time,745,49,26,'#fff2cf');
      rect(462,72,356,2.4,1.2,'#315369');
      rect(462,72,356*((a.time%15)/15),2.4,1.2,gold);
      return;
    }
    const chapter=chapters[a.level];
    if(a.boss){boss(a,chapter);return}
    panel(389,22,502,54,'#e1c592');
    txt(chapter.name,496,49,21,gold,700);
    box(602,48,76,2,'#67899a');
    for(let i=0;i<3;i++){
      const x=602+38*i,reached=i<=a.zone,done=i<a.zone||i===a.zone&&(a.cleared||a.won);
      const c=done?'#74f7cf':reached?gold:'#8fa8c5';
      if(reached)halo(x,49,19,done?'#66f8be5b':'#ffc5675e');
      oval(x,49,13,13,done?'#104841':'#0b2037',c,1.6);
      if(done){
        pen.save();pen.translate(x,49);path('M-6 0L-2 4L6 -5',null,c,2.7);pen.restore();
      }else if(i===2)crown(x,49,c);
      else txt(i+1,x,49,18,c,700,'center',0,face);
    }
    if(a.cleared&&!a.won){
      txt('向右前進',761,49,20,'#a2ffe6',700);
      pen.save();pen.translate(833+3*Math.sin(6*a.time),49);
      path('M-12 -3 H1 L-2 -10 L14 0 L-2 10 L1 3 H-12Z','#a2ffe6');pen.restore();
    }else txt(a.won?'首領已擊退':'剩餘 '+a.remaining+' 隻',782,49,21,ice,700);
  }
  function gem(i,x,y,size){
    if(!current(sprites[i])){
      sprites[i]=layer(120,120,()=>{
        pen.scale(2.5,2.5);pen.translate(24,24);
        pen.lineCap=pen.lineJoin='round';
        if(i<3){drawPowerIcon(i,0,0,44);return}
        oval(0,0,21,21,grad(-21,21,['#6b438d','#1c6ca4','#17666c'][i-3],'#06142b'),'#031226',2);
        oval(0,0,20,20,null,tones[i],1.5);
        path('M-16 -7 Q-12 -17 0 -18 M9 15 L13 12',null,'#ffffffad',1.3);
        if(i===3){
          path('M-14 11 Q-3 -8 7 -10 L12 -12 L10 -5 Q7 3 -14 11Z',
            grad(-12,11,'#fffced','#ddaaff','#9267ee'),'#3d296a',1);
          path('M-10 7 L6 -6 L2 0Z M-7 11 L10 0 L4 6Z','#fbe8ff');
          glint(6,-6,3.8,'#fff6a1');glint(-8,-6,1.6,'#fffef9');
        }else if(i===4){
          path('M-13 -1 L0 -14 L13 -1 L8 0 L0 -6 L-8 0Z','#f7ffff','#83e3ff',1);
          path('M-12 10 L0 -1 L12 10 L6 9 L0 6 L-6 9Z','#97faff');
          path('M-4 14 Q0 12 4 14',null,'#90e6ff',1.6);
        }else{
          path('M-11 -9 L-2 0 L-11 9 L-4 9 L5 0 L-4 -9Z','#6bf4db');
          path('M-1 -11 L8 0 L-1 11 L5 11 L16 0 L5 -11Z','#edfff5');
          path('M-15 0 H-9 M-14 -4 H-12 M-14 4 H-12',null,'#e8fffc',1.65);
        }
      });
    }
    const w=size*48/44;
    paint(sprites[i],x-w/2,y-w/2,w,w);
  }
  function dial(i,x,y,r,cd,max,locked){
    if(cd<=0&&!locked)return;
    const progress=locked?0:1-clamp(cd/max,0,1);
    oval(x,y,r-1,r-1,i<3?'#021326c7':'#02132683');
    if(progress>0){
      pen.beginPath();pen.arc(x,y,r-2,-TAU/4,TAU*(progress-.25));
      pen.strokeStyle=tones[i];pen.lineWidth=3;pen.stroke();
    }
    if(i<3)txt(Math.ceil(cd),x,y,24,'#fffdfa',700,'center',2,face);
  }
  function action(a,i,x,w,mobile){
    const p=a.player,held=keys.has(codes[i]),known=i>=3||a.powers.learned(i);
    if(!known)return;
    const cd=i<3?a.powers.cd[i]:i===3?a.cool:i===5?p.cooldown:0;
    const max=i<3?a.powers.max[i]:i===3?(a.role?(a.swingDelay||.50):.30):a.dashDelay;
    const cy=681+(held?2:0),cx=x+w/2,diameter=mobile?50:43;
    if(mobile)button(x,w,held,tones[i]);
    if(held||i<3&&cd>max-.2)halo(cx,cy,34,tones[i]+'7e');
    if(i===3&&(a.role||skins[skin].id===5)){
      if(a.role)katana(cx-17,cy+15,-.8,.64,skins[skin].id);
      else{pen.save();pen.translate(cx,cy);shuriken(0,1.1);pen.restore()}
    }else gem(i,cx,cy,diameter);
    dial(i,cx,cy,diameter/2,cd,max,i===4?!p.canDouble:i===5&&p.airDashUsed);
  }
  function button(x,w,held,c){
    rect(x+4,649,w-8,64,12,held?grad(649,713,'#397486','#10365b'):grad(649,713,'#173851cf','#0a1b32c7'),
      held?gold:c+'70',held?2.5:1.3);
    rect(x+16,651,w-32,1,1,held?'#fff4ce':'#94e6f63d');
  }
  function direction(x,sign,held,large){
    pen.save();pen.translate(x,681+(held?2:0));pen.scale(sign*(large?1.25:.57),large?1.25:.57);
    path('M-22 -5 H-3 L-6 -15 L22 0 L-6 15 L-3 5 H-22 L-16 0Z',
      held?gold:grad(-14,15,'#ffffff','#bcefff','#6db5da'),'#06203a',1.6);
    pen.restore();
  }
  function skillSlot(a,slot,x,w,mobile){
    const i=belt[slot];if(i<0)return;
    const y=681,cx=x+w/2,cd=a.powers.cd[i],tone=skillTone[i];
    if(mobile)button(x,w,keys.has('Key'+slotKeys[slot]),tone);
    const active=a.powers.effects[i];
    if(active)halo(cx,y,37,tone+'ba');
    drawPowerIcon(i,cx,y,mobile?51:47);
    if(cd>0&&!(active&&!a.role&&i===2)){
      oval(cx,y,22,22,'#021326bd');
      pen.beginPath();pen.arc(cx,y,22,-TAU/4,TAU*(.75-cd/a.powers.max[i]));
      pen.strokeStyle=tone;pen.lineWidth=3;pen.stroke();
      txt(Math.ceil(cd),cx,y,21,ice,700);
    }
    if(active)box(cx-19,y+25,38*(1-active.age/active.duration),3,tone);
    rect(cx-34,y+5,21,21,6,'#051724','#7193a8');
    txt(slotKeys[slot],cx-23,y+16,14,ice,700,'center',0,face);
  }
  function bar(a){
    const left=keys.has('KeyA')||keys.has('ArrowLeft'),right=keys.has('KeyD')||keys.has('ArrowRight');
    box(0,642,1280,78,grad(642,720,'#112f45ef','#061a30ed','#021025f2'));
    box(0,642,1280,1.5,'#99d1dbb0');box(0,646,1280,1,'#7bbcd93d');
    box(0,714,1280,1,'#5a91b12b');
    if(a.exit&&!touch){glint(640,681,4,gold);return}
    if(touch){
      for(const pad of combatPads){
        const {code,x,w}=pad,i=codes.indexOf(code);
        const slot=slotKeys.indexOf(code.slice(3));
        if(a.exit&&code!=='KeyA'&&code!=='KeyD'&&code!=='KeyK'&&code!=='KeyL')continue;
        if(code==='Plunge'){
          if(a.role){
            const held=keys.has(code);
            button(x,w,held,'#75e5ea');txt('下劈',x+w/2,681,21,held?gold:ice);
          }
        }else if(slot>=0)skillSlot(a,slot,x,w,true);
        else if(i>=0)action(a,i,x,w,true);
        else{
          const isLeft=code==='KeyA',held=isLeft?left:right;
          button(x,w,held,'#94cddf');direction(x+w/2,isLeft?-1:1,held,true);
        }
      }
      return;
    }
    const list=slotKeys.map((k,j)=>j).filter(j=>belt[j]>=0);
    const width=list.length*83;
    list.forEach((slot,j)=>skillSlot(a,slot,640-width/2+j*83,83,false));
    for(const sign of [-1,1]){
      pen.save();pen.translate(640,681);pen.scale(sign,1);
      const start=width/2+10;
      box(start,0,115,1,'#739bac');glint(start,0,2,gold);pen.restore()
    }
  }
  return {status,objective,bar};
})();

function battleHud(a){
  pen.save();
  pen.imageSmoothingEnabled=true;pen.lineCap=pen.lineJoin='round';
  battleStrip.status(a);
  battleStrip.bar(a);
  if(state==='play'){
    if(a.exit)gateLabel(a);
    if(!a.exit&&!a.ending&&!a.pair&&!a.chain?.rest)battleStrip.objective(a);
    if(a.chain)relayHUD(a)
  }
  pen.restore();
}

