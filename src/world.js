function phaseAura(color,t,charge){
  // A second, fractured aureole appears when the guardian enrages.
  pen.save();pen.rotate(t*.53);
  pen.globalAlpha=.69+.24*charge;
  const r=100+2*Math.sin(4*t);
  oval(0,0,r,r,null,color+'a9',1.5);
  for(let i=0;i<8;i++){
    pen.rotate(TAU/8);
    if(pen.gpu){
      pen.save();pen.scale((r+4)/104,(r+4)/104);
      path('M103.667 8.311 A104 104 0 0 1 79.181 67.44',null,'#ffecae',1.65);
      pen.restore();
    }else{
      pen.beginPath();pen.arc(0,0,r+4,.08,TAU/8-.08);
      pen.lineWidth=1.65;pen.strokeStyle='#ffecae';pen.stroke();
    }
    pen.save();pen.translate(r+4,0);
    path('M-6 0 L0 -4 L10 0 L0 4Z',color,ink,1.5);
    glint(0,0,1.35,'white');pen.restore();
  }
  pen.restore();
}
function enemyHealth(e,c,offset){
  const n=e.maxHp||Math.max(2,e.hp),w=n>2?42:36;
  pen.save();pen.translate(-w*.5,offset);
  rect(-1,-1,w+2,7,3.5,'#051928','#10152b',1);
  const segment=w/n;
  for(let j=0;j<n;j++)rect(segment*j+.6,0,Math.max(.5,segment-1.2),5,2.4,e.hp>j?c:'#284260');
  pen.restore();
}
function encounterArt(a){
  const t=a.time,cam=a.cam||0;

  for(const e of a.enemies){
    if(e.phaseAt!=null)continue;
    if(e.x<cam-180||e.x>cam+1460||e.hp<=0)continue;
    const boss=e.boss||e.kind==='boss',bug=e.kind==='beetle';
    const level=e.variant??a.level;
    const charge=e.windup>0?clamp(1-e.windup/(bug ? .85:.8),0,1):0;
    const col=boss||e.lesson!=null?chapters[level].color:bug?'#ffb25c':e.kind==='bat'?'#cc90ff':'#ff7698';
    const age=e.age??1, opening=clamp(age/(boss?.48:.26),0,1);
    pen.save();pen.translate(e.x,e.y);
    if(bug)oval(0,620-e.y,37,4.5,'#04162bc9');
    if(opening<1){
      pen.save();pen.globalAlpha=1-opening;
      const r=(boss?136:66)*(1-.46*opening);
      halo(0,0,r,col+'82');oval(0,0,r,r,null,col,2.2);pen.restore();
      const k=1-.43*(1-opening)**3;
      if(bug)pen.translate(0,(620-e.y)*(1-k));
      pen.scale(k,k);
    }
    if(boss && level<6 && e.phase>=2 && !floorHeight(level))phaseAura(col,t,charge);
    const blink=clamp((e.blink||0)/.15,0,1);
    if(e.lesson!=null)drawLocal(e,charge);
    else if(boss&&floorHeight(level))drawGroundBoss(e,charge,blink);
    else if(boss&&level>=3){
      drawElder(level,0,0,e.face,e.age,charge,blink,e.phase);
    }else if(e.kind==='wisp'){
      halo(0,0,45,'#7fffe9a2');
      pen.save();pen.rotate(t*2);
      for(let j=0;j<4;j++){
        pen.rotate(TAU/4);
        path('M0 -39 Q17 -21 7 -5 L0 0 L-7 -11Z',grad(-39,0,'#ffeda0','#45cabb','#0b2c5a'),ink,1.7);
      }
      pen.restore();oval(0,0,10,10,'#135086',gold,2);glint(0,0,3,'white');
    }else if(boss||bug){
      drawGuardian(bug?3:level,0,bug?620-e.y-32:0,e.face||1,t+(e.id||0),charge,blink);
    }else{
      drawEnemy(e.kind,0,0,e.face||1,t+(e.id||0),charge,1-.36*blink);
    }
    if(e.dive){
      const d=e.dive;
      pen.save();pen.scale(d.side,1);
      if(d.live){
        halo(8,5,51,'#ae74ffad');
        path('M-54 4 Q12 52 38 -19 Q47 50 -27 35 L-16 32Z',grad(-9,44,'#e4daff','#8a53e7','#511f82'),ink,1.5);
        path('M-31 20 Q16 39 39 -12 Q28 50 -31 20Z',ice)
      }else if(d.age<.52){
        glint(12,-1,1+5*d.age,'#ffebaa')
      }
      pen.restore()
    }
    if(e.frozen>0){
      const r=boss?91:37;
      pen.save();pen.globalAlpha=Math.min(1,e.frozen*4);
      pen.scale(r/40,r/40);
      path('M0 -44 L34 -24 L40 19 L0 42 L-40 19 L-34 -24Z','#62dfff4a','#d5ffff',1.4);
      path('M-34 -24 L0 42 L-40 19 M0 -44 L15 -22 L34 -24 L0 42Z','#abfaff40','#9ef4ff',.8);
      pen.restore();
      pen.save();pen.translate(0,-r-10);Powers.flake(13);pen.restore();
    }
    if(blink>0)glint(0,0,(boss?10:5)*Math.sqrt(blink),'white');
    if(!boss)enemyHealth(e,col,e.lesson!=null?-55:bug?-40:-48);
    pen.restore();
  }
  for(const r of a.rings){
    const k=clamp(1-(t-r.start)*2,0,1);
    if(!k)continue;
    const boss=r.kind==='boss',radius=(boss?70:25)+(boss?118:62)*(1-k);
    pen.save();pen.globalAlpha=k;
    oval(r.x,r.y,radius,radius,null,'white',2.8*k);
    for(let j=0;j<8;j++){
      const ang=j*TAU/8+k*.31;
      glint(r.x+radius*Math.cos(ang),r.y+radius*Math.sin(ang),k*(boss?3.7:2),gold);
    }
    if(!boss)txt('+1',r.x,r.y-65*(1-k),24,gold,800,'center',4);
    pen.restore();
  }
  const c=skins[skin].a, progress=(t-a.castAt)/.18;
  if(progress>=0&&progress<1){
    pen.save();pen.translate(a.castX,a.castY);pen.rotate(a.castAngle);pen.scale(1+progress*.5,1);
    pen.globalAlpha=1-progress;path('M12 -41 Q81 0 12 41 Q54 0 12 -41Z','#ffffff',c,3);
    pen.restore();
  }
  for(const b of a.friendly){
    pen.save();pen.translate(b.x,b.y);pen.rotate(b.angle);
    if(b.travel>b.limit-98)pen.globalAlpha*=.28+.72*(b.limit-b.travel)/98;
    if(b.charged){halo(0,0,51,'#ffbd38e6');oval(0,0,19,19,null,'#ffe98e',2.5);glint(0,0,6,ice)}
    if(skins[skin].id===5){
      path('M-67 -5Q-23 -10 2 -6L-15 -2Z M-55 7L0 3L-26 8Z','#ae87ffb0');
      path('M-55 -2L1 -5L-15 -2Z M-45 6L0 4L-14 6Z',ice);
      shuriken(b.age*24,1.09);pen.restore();continue
    }
    halo(-9,0,34,c+'d8');
    path('M-57 0 Q-27 -4 -6 -9 L16 0 L-6 9 Q-27 4 -57 0',c,'#1c4869',1.5);
    path('M-40 0 L-4 -4 L14 0 L-4 4Z','white');
    pen.rotate(b.age*10);Powers.star(11);pen.restore();
  }
}
function exitBeacon(t){
  const pulse=Math.sin(t*4.5);
  pen.save();pen.translate(1176+7*pulse,455+4*Math.cos(3*t));
  halo(0,0,73,'#ffc96c82');
  for(let j=0;j<7;j++){
    const p=(t*.54+j*.33)%1,x=-91+105*p,y=Math.sin(j*8+t*1.7)*22;
    glint(x,y,Math.sin(p*Math.PI)*(1.8+j%2),'#fff4bc');
  }
  const arrow='M-44 0 L-25 -6 L6 -6 L-4 -22 Q19 -12 40 0 Q19 12 -4 22 L6 6 L-25 6Z';
  path(arrow,'#1b2941','#0a1829',5);
  path(arrow,grad(-19,19,'#ffca6b','#fff8cd','#ffbe56'),'#fff1bb',1.4);
  path('M-26 0 L17 -3 L9 -10 L30 0 L9 10 L17 3Z','#c9873c');
  path('M-26 0 H24',null,'#ffefb5',2);
  glint(-22,0,4.8,'#fffeea');glint(36,0,2.9,'#fffede');
  pen.restore();
}
function paintWorld(a){
  const t=a.time,p=a.player,cam=a.cam||0;
  pen.save();pen.beginPath();pen.rect(0,0,1280,645);pen.clip();
  pen.lineJoin=pen.lineCap='round';
  if(a.boss?.phaseAt!=null){
    if(pen.gpu)pen.plane(1);
    dragonBody(a);
    if(pen.gpu)pen.plane(2);
    if(a.boss.frozen>0){
      const b=a.boss;pen.save();pen.translate(b.x-cam,b.y);Powers.flake(42);pen.restore();
    }
  }
  pen.save();pen.translate(-cam,0);
  const front=a.field&&a.field.kind>=11&&a.field.kind<=14;
  if(a.field&&!front)drawField(a);
  if(a.boss?.signature?.world)drawRite(a,a.boss,a.boss.signature);
  if(a.ending)drawFinish(a);
  if(a.exit)drawGate(a);
  encounterArt(a);
  drawMotifs(a);
  if(a.boss?.signature)drawSignature(a,a.boss);
  if(front)drawField(a);
  drawGroundStrikes(a);
  shadow(p.x,p.y);
  for(const g of a.ghosts){
    drawHero(g.x,g.y,g.face,3,'dash',0,false,false,(1-g.age/.175)*.47);
    oval(g.x-45*g.face,g.y-29,15,1.3,'#ebfffd');
  }
  if(a.doubleAt&&t-a.doubleAt<.25){
    const k=(t-a.doubleAt)*4;
    pen.save();pen.globalAlpha=1-k;
    oval(a.doubleX,a.doubleY,17+k*44,4+k*8,null,'#fffae3',2.5);
    pen.restore();
  }
  const pose=t-a.lastImpact<.16?'hurt':p.dash?'dash':p.grounded?(Math.abs(p.vx)>40?'run':'idle'):p.vy<0?'up':'down';
  const step=pose==='run'?Math.floor(a.walk/24)%4:Math.floor(t*2.6)%2;
  const alpha=a.shield>0&&Math.floor(t*14)%2===0?.52:1;
  drawHero(p.x,p.y,p.face,3,pose,step,t%3.21>3.08,Math.floor(t*9)%2,alpha);
  if(!p.grounded&&p.canDouble)glint(p.x-p.face*40,p.y-15,2,'#ffde21');
  if(a.role){
    if(a.slash?.charged&&t-a.slash.at<.23){
      pen.save();pen.globalAlpha=1-(t-a.slash.at)/.23;
      halo(a.slash.x,a.slash.y,134,'#ffb642be');oval(a.slash.x,a.slash.y,144,142,null,'#fff7b7',4);pen.restore()
    }
    drawBlade(a);
  }
  if(!a.ending)a.powers?.draw(a);
  for(const s of a.shots)if(s.ttl<=0){
    if(s.curve==='return'){
      pen.save();pen.translate(s.x,s.y);pen.rotate(s.elapsed*11);
      halo(0,0,37,'#63ffdcbd');
      path('M-25 -7 Q1 -23 26 -8 L7 -2 L-3 10 L-10 -3Z',grad(-19,11,'#d7fff6','#4dfbd1','#116e8c'),ink,2);
      path('M-22 -7 Q0 -18 22 -8 Q1 -12 -22 -7Z',ice);
      glint(0,-5,2.5,ice);pen.restore()
    }else if(s.kind==='fire')fire(s.x,s.y,s.angle,3,t,s.id);
    else spell(s.kind,s.x,s.y,s.angle,t,s.id);
  }
  for(const f of a.fx){
    if(f.y>626)continue;
    const r=1+f.size*(1-f.age/f.life)*.44;
    oval(f.x,f.y,r,r,f.color);
  }
  drawContact(a);
  if(a.boss?.signature?.world)drawRiteFront(a,a.boss.signature);
  pen.restore();
  if(a.cleared&&!a.won)exitBeacon(t);
  pen.restore();
}

