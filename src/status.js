// Screen-space rectangles. The extra strip above the artwork gives fingers
// room at small scales without covering the character or any projectiles.
const combatPads=['KeyA','KeyD','Plunge','KeyU','KeyI','KeyO','KeyJ','KeyK','KeyL'].map((code,i)=>{
  const edges=[0,144,288,404,520,636,752,922,1092,1280];
  return {code,x:edges[i],y:628,w:edges[i+1]-edges[i],h:92};
});

// Repaint only the moving parts. Plate, pip and emblem caches stay fixed in
// size regardless of elapsed time, life, score or the number of skill casts.
const battleStrip=(()=>{
  const face='Cambria,Georgia,serif';
  const tones=['#ffd47b','#86e4ff','#87fbc2','#ddbcff','#a4efff','#8df3de'];
  const codes=['KeyU','KeyI','KeyO','KeyJ','KeyK','KeyL'];
  const sprites=[];

  function panel(id,x,y,w,h,tint){
    paint(uiSheet(id,w+6,h+6,w+tint,()=>{
      pen.translate(3,3);
      pane(0,1,w,h,12,'#0312229e','#04101a94',2);
      pane(0,0,w,h,12,grad(0,h,'#132e41f7','#081a2af5','#041220f7'),tint+'bc',1.25);
      rule(9,3,w-18,tint,.46);
      for(let i=0;i<2;i++){
        pen.save();if(i){pen.translate(w,0);pen.scale(-1,1)}
        path('M0 21V12L12 0H38L13 2L2 13Z',tint);
        path('M0 '+(h-21)+'V'+(h-12)+'L12 '+h+'H34L13 '+(h-2)+'L2 '+(h-13)+'Z',tint);
        pen.restore()
      }
    }),x-3,y-3)
  }
  function sparkLife(kind){
    return uiSheet('life'+kind,44,46,0,()=>{
      const warn=kind===2,live=kind>0;
      pen.translate(22,23);
      if(live)halo(0,0,21,warn?'#ff4c5d9c':'#28d7e099');
      const c=warn?['#fff0cd','#ff6c65','#b3214c']:['#efffff','#63faff','#137d98'];
      path('M0 -16Q3 -11 8 -5L10 2L6 10L0 16L-6 10L-10 2L-8 -5Z',
        live?grad(-16,16,...c):'#102638',live?warn?'#ffc89c':'#baffff':'#54768b',1.45);
      if(live){
        path('M0 -14L1 -3L-8 2L-6 -5Z M0 14L1 4L8 1L5 9Z','#ffffff7d');
        path('M0 -8L2 -1L6 1L1 3L0 10L-2 3L-6 1L-1 -1Z',ice)
      }
    })
  }
  function status(a){
    const n=a.maxLife,step=Math.min(30,184/n),span=Math.round(n*step),end=18+span+139;
    panel('vitals',18,20,span+139,56,'#a3c8cc');
    for(let i=0;i<n;i++){
      const x=Math.round(35+step*(i+.5)),last=i<a.life&&a.life===1;
      if(last&&!motionPreference.matches)halo(x,48,22+4*Math.sin(7*a.time),'#ff526588');
      paint(sparkLife(i>=a.life?0:last?2:1),x-22,25)
    }
    const barrier=a.shield>0;
    if(barrier){
      box(39,68,span-8,3,'#1c435a');
      box(39,68,(span-8)*clamp(a.shield/(a.hurtDelay||1.55),0,1),3,'#b2ffff')
    }
    if(a.role&&a.life<n){
      // Keep the drain timer distinct from the invulnerability line.
      const remaining=a.drainReady-a.time;
      if(remaining>0){
        rect(37,77,span-4,5,2,'#092335');
        rect(37,78,(span-4)*clamp(remaining/8,0,1),3,1,'#b6fbe3')
      }else{
        const unit=span/5;
        for(let j=0;j<5;j++)rect(37+j*unit,77,unit-4,5,2,j<a.drainHits?'#6dffd6':'#486577','#061425',1)
      }
    }
    box(end-111,33,1,30,'#abdbdd6b');
    txt('擊退',end-94,48,17,'#c4d8df',600,'left');
    txt(a.kills,end-18,48,a.kills<1000?23:17,parchment,700,'right',0,face);
  }
  function boss(a,chapter){
    const b=a.boss,phase=b.phase===2,frozen=b.frozen>0;
    const bar=clamp(b.hp/b.maxHp,0,1)*510;
    panel('bossHud',360,14,560,65,phase?'#ffae87':'#edc584');
    glyph('crown',390,36,parchment,.9);
    txt(b.signature?.type==='tandem'?'雙守衛':chapter.boss,412,35,21,pearl,700,'left');
    txt(frozen?'凍結 '+b.frozen.toFixed(1)+' 秒':phase?'第二階段':'第一階段',640,36,18,
      frozen?'#91ffff':phase?'#ffb393':'#c4dae5',700);
    txt(b.hp+' / '+b.maxHp,895,35,22,parchment,700,'right',0,face);
    pane(383,52,514,15,5,'#28192a','#ad8680',1);
    if(bar>0){
      const tone=frozen?'#51e0e2':phase?'#ff6733':'#f85474';
      pane(385,54,bar,11,Math.min(bar/2,4),grad(54,65,frozen?ice:'#ffdfae',tone,frozen?'#188ead':phase?'#b92c23':'#a6204c'));
      if(b.blink>0)pane(385,54,bar,11,Math.min(bar/2,4),'#fffdef7a');
      diamond(384+bar,59.5,3.9,'#fff1d3')
    }
    for(let j=1;j<10;j++){
      if(j===5)path('M636 51L640 58L644 51Z M636 68L640 61L644 68Z',gold,ink,.95);
      else box(385+j*51,55,1.15,9,'#41083173')
    }
    sweepGauge(a);
  }
  // Draw this on the fixed HUD after effects, shake and the world clip.
  // The two tips meet exactly on impact. A solid band lasts for the hit.
  function sweepGauge(a){
    const f=a.field,m=a.boss.signature;
    let q,live;
    if(f?.kind===2){
      const age=a.time-f.start;
      if(age-f.warn>f.hold)return;
      live=age>=f.warn;q=age/f.warn
    }else if(m?.type==='kiln'){
      const left=kilnLead(m);
      if(-left>=kilnHit)return;
      live=left<=0;q=kilnProgress(m)
    }else if(m?.type==='peal'){
      const high=m.score[m.index][1],left=pealLeft(m);
      if(high||left>pealWind(high)||-left>=pealHit)return;
      live=left<=0;q=1-left/pealWind(high)
    }else return;
    const w=198*clamp(q,0,1);
    pen.save();pen.translate(640,92);
    path('M-211 0L-201 -10H201L211 0L201 10H-201Z','#100e1d','#ff6672',1.6);
    if(live){
      box(-198,-5,396,10,'#ff3243');
      box(-198,-2,396,4,'#fff6d6')
    }else{
      for(const side of [-1,1]){
        pen.save();pen.scale(side,1);
        box(0,-4,198,8,'#4c2132');
        box(198-w,-5,w,10,'#ef2345');
        box(198-w,-4,w,3,'#ff8b91');
        for(let i=1;i<4;i++)box(49.5*i,-5,1,10,'#1b0e2882');
        box(196-w,-6,4,12,'#fff2e0');
        pen.restore()
      }
    }
    diamond(0,0,6,live?'#fff8dd':'#ffb3ab');pen.restore()
  }
  function objective(a){
    if(a.level<0){
      panel('survival',437,20,406,56,'#8cbcca');
      txt('生存',497,48,20,parchment);
      diamond(546,48,2.8,brass);txt('第 '+a.wave+' 波',604,48,20,pearl);
      diamond(665,48,2.8,brass);digits(a.time,745,48,24,pearl);
      box(460,70,360,2,'#315369');box(460,70,360*((a.time%15)/15),2,gold);
      return
    }
    const chapter=chapters[a.level];
    if(a.boss){boss(a,chapter);return}
    panel('road',399,20,482,56,'#e7c990');
    txt(chapter.name,486,47,22,parchment,700,'center',0,serif);
    box(599,47,82,2,'#6d939b');
    for(let i=0;i<3;i++){
      const x=599+41*i,reached=i<=a.zone,done=i<a.zone||i===a.zone&&(a.cleared||a.won);
      const c=done?'#7ffdd6':reached?gold:'#9eb4c5';
      if(reached)halo(x,48,22,done?'#69ffd670':'#ffc56763');
      oval(x,48,13,13,done?'#104841':'#0a1b2c',c,1.5);
      if(done)glyph('check',x,48,c,.69);
      else if(i===2)glyph('crown',x,48,c,.76);
      else txt(i+1,x,48,18,c,700,'center',0,face)
    }
    if(a.cleared&&!a.won){
      txt('向右前進',768,48,19,'#a2ffe6');
      glyph('arrow',829+3*Math.sin(6*a.time),48,'#a2ffe6',1.1)
    }else txt(a.won?'首領已擊退':'剩餘 '+a.remaining+' 隻',786,48,20,pearl);
  }
  function gem(i,x,y,size){
    if(!current(sprites[i])){
      sprites[i]=layer(120,120,()=>{
        pen.scale(2.5,2.5);pen.translate(24,24);
        pen.lineCap=pen.lineJoin='round';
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
    oval(x,y,r-1,r-1,'#02132683');
    if(progress>0){
      pen.beginPath();pen.arc(x,y,r-2,-TAU/4,TAU*(progress-.25));
      pen.strokeStyle=tones[i];pen.lineWidth=3;pen.stroke();
    }
  }
  function action(a,i,x,w){
    const p=a.player,held=keys.has(codes[i]);
    const cd=i===3?a.cool:i===5?p.cooldown:0;
    const max=i===3?(a.role?(a.swingDelay||.50):.30):a.dashDelay;
    const cy=681+(held?2:0),cx=x+w/2,diameter=50;
    button(x,w,held,tones[i]);
    if(held)halo(cx,cy,34,tones[i]+'7e');
    if(i===3&&(a.role||skins[skin].id===5||skins[skin].id===7)){
      if(a.role)katana(cx-17,cy+15,-.8,.64,skins[skin].id);
      else{
        pen.save();pen.translate(cx,cy);
        if(skins[skin].id===7)frogPearl(0,17);else shuriken(0,1.1);
        pen.restore()
      }
    }else gem(i,cx,cy,diameter);
    dial(i,cx,cy,diameter/2,cd,max,i===4?!p.canDouble:i===5&&p.airDashUsed);
  }
  function button(x,w,held,c){
    pane(x+4,649,w-8,64,10,held?grad(649,713,'#397486','#10365b'):grad(649,713,'#173851cf','#0a1b32c7'),
      held?gold:c+'70',held?2.5:1.3);
    rule(x+16,653,w-32,held?parchment:c);
  }
  function direction(x,sign,held,large){
    pen.save();pen.translate(x,681+(held?2:0));pen.scale(sign*(large?1.25:.57),large?1.25:.57);
    path('M-22 -5 H-3 L-6 -15 L22 0 L-6 15 L-3 5 H-22 L-16 0Z',
      held?gold:grad(-14,15,'#ffffff','#bcefff','#6db5da'),'#06203a',1.6);
    pen.restore();
  }
  function skillSlot(a,slot,x,w,mobile){
    const i=belt[slot];if(i<0)return;
    const y=681,cd=a.powers.cd[i],tone=skillTone[i],active=a.powers.effects[i];
    const held=keys.has(codes[slot]),cx=Math.round(x+(mobile?w/2:34)),cy=y+(held?2:0);
    if(mobile)button(x,w,held,tone);
    const icon=uiSheet('equipped'+slot,60,60,(a.role*5+i)*2+Number(mobile),()=>{
      drawPowerIcon(i,30,30,mobile?50:48)
    });
    if(active||held)halo(cx,cy,34,tone+'bf');
    paint(icon,cx-30,cy-30);
    // During the marked return window the assigned key remains usable. Don't paint a lock.
    if(cd>0&&!(active&&!a.role&&i===2)){
      oval(cx,cy,22,22,'#031223cf');
      pen.beginPath();pen.arc(cx,cy,22,-TAU/4,TAU*(.75-cd/a.powers.max[i]));
      pen.strokeStyle=tone;pen.lineWidth=3;pen.stroke();
      txt(Math.ceil(cd),cx,cy,23,pearl,700,'center',2,face)
    }
    if(active){
      box(cx-20,y+26,40,3,'#2d4958');
      box(cx-20,y+26,40*(1-active.age/active.duration),3,tone)
    }
    if(mobile)keycap(slotKeys[slot],cx-32,cy+12,22,23,ice,'#061625',15);
    else{
      keycap(slotKeys[slot],x+82,y,28,27,held||active?tone:parchment,'#081827',18);
      txt(arts[i].name,x+106,y,18,cd>0&&!active?mistText:active?tone:pearl,600,'left')
    }
  }
  function bar(a){
    paint(uiSheet('lower',1280,78,0,()=>{
      box(0,0,1280,78,grad(0,78,'#10283a','#061626','#04101c'));
      box(0,0,1280,1.35,hgrad(0,1280,'#618693','#e8d094','#618693'));
      box(0,4,1280,1,'#99d1db33');
      box(0,72,1280,1,'#66808733')
    }),0,642);
    if(a.exit&&!touch){sunSeal(640,681,20);return}
    if(touch){
      const left=keys.has('KeyA')||keys.has('ArrowLeft'),right=keys.has('KeyD')||keys.has('ArrowRight');
      for(const pad of combatPads){
        const {code,x,w}=pad,i=codes.indexOf(code);
        if(a.exit&&code!=='KeyA'&&code!=='KeyD'&&code!=='KeyK'&&code!=='KeyL')continue;
        if(code==='Plunge'){
          if(a.role){
            const held=keys.has(code);
            button(x,w,held,'#75e5ea');txt('下劈',x+w/2,681,21,held?gold:ice)
          }
        }else if(i>=0&&i<3)skillSlot(a,i,x,w,true);
        else if(i>=3)action(a,i,x,w);
        else{
          const isLeft=code==='KeyA',held=isLeft?left:right;
          button(x,w,held,'#94cddf');direction(x+w/2,isLeft?-1:1,held,true)
        }
      }
      return
    }
    let count=0;
    for(let i=0;i<3;i++)if(belt[i]>=0)count++;
    if(!count){sunSeal(640,681,20);return}
    const half=count*91;
    let x=640-half;
    for(let i=0;i<3;i++){
      if(belt[i]<0)continue;
      if(x>640-half)box(x-2,663,1,36,'#afc9c84a');
      skillSlot(a,i,x,182,false);x+=182
    }
    titleFlanks(640,681,half+9,102,'#ceac72')
  }
  return {status,objective,bar,panel};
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
