// Combat time stops on the killing tick. Cinematic time is separate, so the
// next duel cannot silently replenish cooldowns or consume buffs.
function beginFinish(a){
  const e=a.slain;
  a.ending={t:0,span:a.chain?1.14:1.58,e,poses:[e],...a.fall};
  a.fall=null;
  a.fx=[];a.rings=[];a.contacts=[];a.groundStrikes=[];a.ghosts=[];
  a.friendly=[];a.motifs=[];a.kick=null;
  a.powers.stars.length=0;
  if(!a.practice&&!a.chain){
    const lv=a.level;a.clearTime=a.time;
    markDuel(lv,null);firstClear=!times[lv];
    times[lv]=Math.min(times[lv]||Infinity,a.time);
    saveLocal('time'+lv,times[lv]);
    if(firstClear&&rewards[lv])newArt(arts.indexOf(rewards[lv]));
  }
  sfx.play('record')
}
function finishTick(a){
  const f=a.ending;
  f.t+=STEP;
  jumpEdges.length=skills.length=0;downEdge=dashEdge=attackEdge=false;tapDir=0;
  if(f.t<f.span)return;
  a.ending=null;a.slain=null;a.slash=null;
  if(a.chain){
    roundClear(a);
    if(!a.chain.rest)changeState('victory');
  }else if(a.practice)changeState('victory');
  else{
    a.exit=true;a.cleared=false;a.jBuffer=0;
    a.player.jumpBuffer=0;a.shield=0;
    a.powers.effects.fill(null);
    updateButtons()
  }
}
function nearGate(a){return a?.exit&&Math.abs(a.player.x-a.cam-1100)<95&&a.player.y>480}
function leaveGate(){
  if(state==='play'&&nearGate(arena)){changeState('victory');sfx.play('level')}
}
function drawGate(a){
  const t=a.time,c=chapters[a.level].color;
  pen.save();pen.translate(a.cam+1100,618);
  halo(0,-86,151,c+'69');
  path('M-55 0V-106Q-54 -160 0 -185Q54 -160 55 -106V0Z',grad(-184,0,'#fffbc6ec',c+'6b','#fffeea58'),gold,3);
  path('M-44 0V-102Q-42 -151 0 -173Q42 -151 44 -102V0',null,ice,1.8);
  for(const d of [-1,1]){
    pen.save();pen.scale(d,1);
    path('M-79 0L-69 -15L-66 -99L-56 -127L-48 -106L-50 -19L-39 -3Z',grad(-119,0,'#fff3b8','#4c8791','#11354c'),ink,2);
    path('M-65 -12V-97L-56 -112',null,gold,1.7);pen.restore()
  }
  oval(0,0,85,8,'#ffdda783','#fff7cf',2);
  for(let i=0;i<12;i++){
    const k=(i*.618+t*.48)%1;
    glint(Math.sin(i*9+t)*40,-165*k,3.6*Math.sin(k*Math.PI),ice)
  }
  pen.translate(0,-129+Math.sin(4*t)*6);pen.rotate(Math.PI*.25);
  rect(-12,-12,24,24,3,gold,ice,2);glint(0,0,4,ice);pen.restore()
}
function gateLabel(a){
  if(!nearGate(a))return;
  pane(1024,375,152,46,10,'#061523f5',parchment,1.4);
  if(!touch)keycap('W',1065,398,30,27,parchment);
  txt(touch?'點此結算':'結算',touch?1100:1122,398,20,parchment);
}
function drawFinish(a){
  const {e,t,span,poses,field}=a.ending,u=t/span,c=chapters[e.variant].color,giant=e.phaseAt!=null;
  const death=clamp((u-.17)/.42,0,1),burst=clamp((u-.2)/.8,0,1);
  const side=e.x>=a.player.x?1:-1;
  pen.save();
  pen.save();pen.globalAlpha=.46*Math.sin(Math.PI*Math.min(1,u*1.24));
  box(a.cam,0,1280,645,'#030c1f');pen.restore();
  if(death<1)for(const actor of poses){
    pen.save();pen.globalAlpha*=1-death;
    const blink=clamp(((actor.blink||0)-t)/.15,0,1);
    if(giant){
      pen.translate(a.cam,0);
      dragonBody({...a,field,boss:{...actor,blink:blink*.15}});
    }else{
      const dir=actor.x>=a.player.x?1:-1;
      pen.translate(actor.x+dir*death*32,actor.y+death**2*79);
      pen.rotate(death*.23*dir);
      const charge=actor.windup>0?clamp(1-actor.windup/.8,0,1):0;
      paintBossModel(actor,a.time,charge,blink);
    }
    pen.restore()
  }
  pen.translate(e.x,e.y);
  if(u<.51){
    pen.save();pen.rotate(side*-.58);
    const s=clamp(u*7,0,1),k=clamp((u-.16)/.35,0,1);
    pen.globalAlpha=1-k;
    pen.scale(.12+1.36*s,1+.52*Math.sin(s*Math.PI));
    path('M-402 0L-71 -8L11 -33L53 -7L417 0L47 6L-13 26L-76 6Z',c+'bf');
    path('M-390 0L-7 -7L399 0L2 8Z',ice);
    glint(0,0,17+12*s,gold);pen.restore()
  }
  if(burst>0){
    const r=1-(1-burst)**3;
    pen.save();pen.globalAlpha=1-burst;
    halo(0,0,100+120*r,c+'d1');
    oval(0,0,24+225*r,24+225*r,null,ice,4*(1-burst)+.5);
    oval(0,0,21+192*r,21+192*r,null,gold,1.4);
    for(let i=0;i<34;i++){
      pen.save();pen.rotate(i*2.4);
      pen.translate((45+(i*57%251))*r,0);
      pen.rotate(i+burst*3);
      const q=.45+(i%4)*.27;pen.scale(q,q);
      path('M-16 0L2 -5L17 0L1 5Z',i%3?c:gold,ice,1);
      if(i%3===0)glint(2,0,4,ice);
      pen.restore()
    }
    pen.restore()
  }
  pen.restore()
}
