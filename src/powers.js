// Stable skill IDs are separate from the three assignable keyboard slots.
const BOSS_RANGE=580;
const rangedArts=[
 {name:'追蹤彈',stage:1,cd:6,detail:'中距離內鎖定首領，發射 5 枚追擊彈，每枚 2 點',combo:1,link:'冰凍中的敵人每枚多受 1 點傷害'},
 {name:'冰凍',stage:3,cd:12,detail:'冰環內清彈，凍結首領 1.6 秒並造成 3 點傷害',combo:0,link:'先冰凍再射出追蹤彈，每枚傷害提高至 3 點'},
 {name:'換位',stage:0,cd:12,detail:'留下記號，4 秒內再按一次返回原位',combo:3,link:'成功反彈攻擊，換位剩餘冷卻縮短 5 秒'},
 {name:'反彈',stage:5,cd:8,detail:'1.6 秒內擋下首次攻擊，反擊 8 點傷害',combo:2,link:'擋下攻擊時，換位剩餘冷卻縮短 5 秒'},
 {name:'速射',stage:7,cd:15,detail:'接下來 4 秒，普攻間隔縮短四成',combo:0,link:'速射期間使用追蹤彈，額外發射 2 枚'}
];
const bladeArts=[
 {name:'迴旋斬',stage:1,cd:6,detail:'環斬周圍的敵人，造成 11 點傷害',combo:2,link:'招架成功後 3 秒內，下一次迴旋斬多造成 4 點傷害'},
 {name:'震地',stage:3,cd:10,detail:'震裂前方地面，擊暈 1 秒並造成 8 點傷害',combo:3,link:'趁敵人暈眩時背刺，傷害提高至 14 點'},
 {name:'招架',stage:0,cd:5,detail:'0.8 秒內擋一擊，回 1 格、反擊 5 點，冷卻減 2 秒',combo:0,link:'招架成功後 3 秒內，下一次迴旋斬多造成 4 點傷害'},
 {name:'背刺',stage:5,cd:7,detail:'瞬移到最近的敵人身後，刺擊造成 9 點傷害',combo:1,link:'背刺被震地擊暈的敵人，額外造成 5 點傷害'},
 {name:'上挑',stage:7,cd:6,detail:'向上斬擊 8 點傷害，重置空中衝刺',link:'起跳後 1.5 秒內下劈命中，上挑冷卻縮短 3 秒，限一次'}
];
let arts=rangedArts;
const rewardTable=book=>Array.from({length:9},(_,i)=>book.find(s=>s.stage===i+1));
let rewards=rewardTable(arts);
function chooseArts(r){arts=r?bladeArts:rangedArts;rewards=rewardTable(arts)}
const slotKeys=['U','I','O'];
const skillTone=['#ffce77','#99e9ff','#79fac5','#d2baff','#ffd69b'];
const skillPaint=['#653555','#205ba8','#166954','#6046ab','#99532b'];
const bonusMarks=[0,5,4,3,2];
function rune(i,c){
  if(i===4){
    for(const side of [1,-1]){
      pen.save();pen.scale(side,1);
      path('M1 9 Q4 -7 16 -12 Q15 -6 11 -3 L15 -4 L8 5 L10 5Z',c,ice,1);pen.restore()
    }
  }else if(i===5){
    path('M0 -14Q7 -8 13 -9 Q15 6 0 16 Q-14 6 -13 -9 Q-6 -8 0 -14Z','#0d8d9c',ice,1.7);
    path('M-9 -2 Q-5 -6 0 -3 Q5 1 9 -4 L6 3 L0 9Z',c);
  }else if(i===6){
    for(let s of [-1,1]){halo(s*6,s*5,12,'#ffa632dc');glint(s*6,s*5,3.1,ice)}
    oval(0,0,14,14,null,c,1.3)
  }else if(i===7){
    path('M-14 10 L6 -12 L15 -14 L4 1 L11 0 L-6 12 L-2 4Z',c,ice,1.1)
  }else if(i===8){
    oval(0,0,11,11,null,c,2);path('M-14 -3L-10 4L-6 -4 M-4 5L0 -3L5 5',null,ice,1.8);glint(9,-8,2.3,ice)
  }else{
    for(let j=0;j<8;j++){pen.rotate(TAU/8);path('M-2 -10L0 -17L2 -10Z',c)}
    oval(0,0,8,8,c,ice,1.5);glint(0,0,2.2,ice)
  }
}
// Keep the action legible at the smallest map reward size.
function meleeEmblem(i,rim){
  if(i===0){
    // Spinning cut, two opposing blades around the pivot.
    for(let j=0;j<2;j++){
      pen.rotate(Math.PI);
      path('M-15 4C-17 -8 -7 -16 4 -14L1 -17L13 -11L2 -5L5 -9Q-7 -12 -15 4Z',
        grad(-16,3,ice,rim,'#ff783b'),ink,1);
      path('M-13 -4Q-7 -15 6 -12',null,ice,1.6);
    }
    glint(0,0,3.5,ice)
  }else if(i===1){
    // A descending edge between two broken stone slabs.
    path('M-4 -15L4 -15L3 1L0 7L-3 1Z',ice,'#143459',1);
    path('M0 -13L3 -13L2 1L0 5Z','#55b9ff');
    path('M-9 -5H9M0 -9V-3',null,rim,2.1);
    path('M-16 0L-7 4L-4 10L-13 8ZM16 0L7 4L4 10L13 8Z',rim,ice,1);
    path('M-12 11L-1 8L-3 12L4 11L1 16L2 13L-6 14L-4 11Z',ice);
    glint(0,6,2.4,gold)
  }else if(i===2){
    path('M0 -14Q6 -10 13 -10Q13 7 0 16Q-13 7 -13 -10Q-6 -10 0 -14Z',
      grad(-14,16,'#164851','#0a816e','#162c40'),rim,2);
    path('M0 -10L9 -7Q8 4 0 11Z','#5ce2ab');
    path('M-8 -4L0 4L8 -4',null,ice,2.4);
    glint(0,-5,2.2,ice)
  }else if(i===3){
    path('M-16 -5L-9 -6L-11 -3ZM-17 2L-7 1L-9 4ZM-12 8L-4 6L-6 9Z',rim);
    path('M-5 6L-9 3L1 -7L13 -12L8 0L-1 9Z',grad(-12,8,ice,rim,'#975dfd'),ink,1.4);
    path('M12 -11L-5 6L0 -4Z',ice);
    path('M-10 1L0 11M-5 6L-10 11',null,gold,2.6);
    glint(10,-8,2,ice)
  }else{
    path('M-13 10C-3 11 6 3 4 -8L0 -4L5 -17L15 -7L10 -8C12 5 0 17 -13 10Z',
      grad(-15,14,ice,rim,'#ff7722'),ink,1.2);
    path('M-11 11Q6 10 8 -8',null,ice,1.6);
    path('M-13 4L-11 -6L-7 -2L-5 -10L-3 -5Z',rim);
    glint(-6,-7,2,ice)
  }
}
// Emblems are shared across the guide, level rewards and HUD.
function drawPowerIcon(i,x,y,size=44){
  pen.save();pen.translate(x,y);pen.scale(size/44,size/44);
  pen.lineCap=pen.lineJoin='round';
  const rim=skillTone[i];
  oval(0,0,21,21,grad(-20,20,skillPaint[i],'#06142b'),'#031226',2);
  oval(0,0,20,20,null,rim,1.5);
  path('M-16 -7 Q-12 -17 0 -18 M9 15 L13 12',null,'#ffffffb0',1.3);
  if(arts===bladeArts){
    meleeEmblem(i,rim)
  }else if(i===4){
    for(let j=-1;j<2;j++){pen.save();pen.translate(0,j*8);path('M-14 1L3 -3L12 -2L4 2Z',rim);glint(8,-1,1.8,ice);pen.restore()}
  }
  else if(i===0){
    path('M-13 4 Q-5 -9 12 -14 Q2 -7 0 1 L-4 7Z',grad(-14,7,'#ff7a44','#ffdf61'));
    path('M-12 1 Q-5 -6 0 -7 M0 10 Q10 5 13 -6',null,'#ffbc70',1.5);
    glint(10,-4,1.65,'#fff4ac');glint(10,7,1.08,'#fffff4');
    pen.translate(-4,4);Powers.star(11);
  }else if(i===1){
    Powers.flake(16);
  }else{
    if(i===2){
      path('M-14 -5H12L5 -12 M14 5H-12L-5 12',null,rim,3.2);
      glint(-13,-5,2,ice);glint(13,5,2,ice)
    }
    else{
      path('M-13 10 Q-6 -8 10 -8 L5 -14 L17 -8 L7 3 L9 -4 Q-3 -2 -13 10Z','#c9caff','#f8fbff',1);
      pen.translate(4,7);Powers.star(8);
    }
  }
  pen.restore();
}

class Powers {
  constructor(clears=0,role=0){
    this.clears=clears;this.role=role;this.book=role?bladeArts:rangedArts;
    this.returned=false;this.riposteUntil=-1;this.liftUntil=-1;
    this.cd=this.book.map(()=>0);
    this.max=this.book.map(s=>s.cd);
    this.stars=[];
    this.effects=this.book.map(()=>null);
  }
  learned(i){return !!this.book[i]&&this.clears>=this.book[i].stage}
  bladeCast(a,i){
    const p=a.player,x=p.x,y=p.y-36,face=p.face;
    const enemies=this.targets(a,x,y),target=enemies[0];
    if([0,1,3].includes(i)&&!target)return;
    const fx={x,y,face,age:0,duration:[.38,.63,.8,.36,.48][i],count:0};
    this.cd[i]=this.max[i];this.effects[i]=fx;
    let struck=false;
    const hit=(e,damage)=>{
      if(struck&&a.boss?.signature?.type==='tandem')return;
      a.hurtEnemy(e,damage);struck=true
    };
    if(i===0){
      fx.bonus=a.time<=this.riposteUntil;
      this.riposteUntil=-1;
      for(const e of enemies)if(Math.hypot(e.x-x,e.y-y)<241+(e.boss?45:16))hit(e,fx.bonus?15:11)
    }else if(i===1){
      fx.y=620;
      kickCamera(a,4.4,.16,p.face);
      for(const e of enemies)if((e.x-x)*face>=-42&&(e.x-x)*face<410&&e.y>374){
        this.stagger(a,e,1);hit(e,8)
      }
    }else if(i===3){
      p.face=target.x>=x?-1:1;
      p.x=clamp(target.x-p.face*75,p.minX,p.maxX);
      p.y=clamp(target.y+42,110,620);p.vy=0;p.grounded=p.y===620;p.dash=0;
      if((target.x-p.x)*p.face<0)p.face*=-1;
      fx.toX=p.x;fx.toY=p.y-36;fx.bonus=target.frozen>0;hit(target,fx.bonus?14:9);a.shield=Math.max(a.shield,.4)
    }else if(i===4){
      this.liftUntil=a.time+1.5;
      p.vy=-1110;p.heldTime=.2;p.grounded=false;p.canDash=true;p.dash=p.cooldown=0;p.airDashUsed=false;
      for(const e of enemies)if(Math.abs(e.x-x)<135&&e.y<y+37&&e.y>y-375)hit(e,8);
      a.shield=Math.max(a.shield,.3)
    }
    sfx.play(i===2?'frost':i===3?'dash':'cast')
  }
  stagger(a,e,t){
    if(e.boss&&a.boss?.signature?.type==='tandem'){
      for(const g of a.enemies)g.frozen=t;
      return
    }
    if(e.boss){a.field=null;if(!e.signature?.world)cancelSignature(e)}
    a.motifs=a.motifs.filter(h=>h.id!==e.id);
    if(e.dive){e.baseX=e.x;e.baseY=clamp(e.y,245,385);e.dive=null}
    e.frozen=t;e.windup=e.rush=0;e.until=Math.max(.55,e.until)
  }
  afterBounce(a){
    if(a.time<=this.liftUntil){
      this.liftUntil=-1;
      this.cd[4]=Math.max(0,this.cd[4]-3);
      a.burst(a.player.x,a.player.y,9,['#a3ffff','#ffdda3'],137);
    }
  }
  block(a,s){
    if(!this.role)return false;
    if(this.effects[2]){
      this.effects[2]=null;this.riposteUntil=a.time+3;
      const e=a.enemies.find(e=>e.id===(s.caster??s.id))||a.boss||this.targets(a,s.x,s.y)[0];
      a.life=Math.min(a.maxLife,a.life+1);
      if(a.life===a.maxLife)a.drainHits=0;
      this.cd[2]=Math.max(0,this.cd[2]-2);
      if(e)a.hurtEnemy(e,5)
    }else return false;
    a.shield=.65;a.burst(a.player.x,a.player.y-36,25,['#fff2ae','#ffbd55','#ffffff'],345);
    kickCamera(a,4.8,.14,a.player.face,false);
    sfx.play('strike');return true
  }
  bladeDraw(a){
    if(this.effects[2])bladeSpell(a,2,this.effects[2]);
    if(a.time<this.riposteUntil){
      pen.save();pen.translate(a.player.x,a.player.y-39);pen.rotate(a.time*4);
      const k=(a.time-this.riposteUntil+3)/.26;
      if(k<1){
        pen.save();pen.globalAlpha*=1-k;
        oval(0,0,44+63*k,44+63*k,null,'#ffe39a',5-4*k);
        for(let j=0;j<8;j++){pen.rotate(TAU/8);glint(53+68*k,0,5,ice)}
        pen.restore()
      }
      for(let j=0;j<3;j++){pen.rotate(TAU/3);glint(46,0,2.7,'#ffdf89')}
      pen.restore()
    }
  }
  counter(a,hit){
    if(!this.effects[3]||this.returned)return;
    const target=a.enemies.find(e=>e.id===(hit.caster??hit.id))||a.boss||this.targets(a,hit.x,hit.y)[0];
    if(!target)return;
    this.returned=true;this.effects[3]=null;
    this.cd[2]=Math.max(0,this.cd[2]-5);
    this.stars.push({x:hit.x,y:hit.y,ux:0,uy:-1,age:0,target,trail:[],phase:0,echo:true});
  }
  update(a,dt,cast){
    for(let i=0;i<this.book.length;i++){
      this.cd[i]=this.cd[i]<=dt+1e-8 ? 0 : this.cd[i]-dt;
      const fx=this.effects[i];
      if(fx && (fx.age+=dt)>=fx.duration)this.effects[i]=null;
    }
    if(a.life<=0)return;
    if(cast>=0)this.cast(a,cast);
    if(this.role)return;
    for(let i=this.stars.length-1;i>=0;i--){
      if(a.rising)break; // Transformation clears all remaining stars mid-hit.
      const s=this.stars[i];
      // A defeated target may be removed by another star in this same tick.
      if(s.target.hp<=0 || !a.enemies.includes(s.target)){
        s.target=this.targets(a,s.x,s.y)[0];
      }
      s.age+=dt;
      if(!s.target || s.age>2.6){this.stars.splice(i,1);continue}
      const e=s.target,dx=e.x-s.x,dy=e.y-s.y,d=Math.hypot(dx,dy);
      if(d<=(e.boss?44:25)+Math.max(0,dt*1200-10)){
        this.stars.splice(i,1);
        a.hurtEnemy(e,s.echo?8:e.frozen>0?3:2,s.x);
        continue;
      }
      // Fan out first, then bend smoothly towards the moving target.
      const k=Math.min(1,s.age/(s.echo?.09:.23)),turn=k*k*(3-2*k);
      const vel=(1-turn)*685,aim=turn*1280/d;
      s.trail.push({x:s.x,y:s.y});
      if(s.trail.length>13)s.trail.shift();
      s.x+=dt*(s.ux*vel+dx*aim);
      s.y+=dt*(s.uy*vel+dy*aim);
    }
  }
  targets(a,x,y){
    const d=e=>(e.x-x)**2+(e.y-y)**2;
    return a.enemies.filter(e=>e.hp>0).sort((e,f)=>d(e)-d(f));
  }
  cast(a,i){
    if(!this.learned(i))return;
    if(!this.role&&i===2&&this.effects[2]){
      const p=a.player,mark=this.effects[2],colors=['#86ffe6','#ffffff','#b79cff'];
      this.effects[2]=null;
      a.burst(p.x,p.y-37,14,colors,223);
      p.x=clamp(mark.x,p.minX,p.maxX);p.y=mark.y+37;
      p.dash=p.vx=p.vy=p.jumpBuffer=0;
      p.grounded=p.y===620;
      if(p.grounded){p.airDashUsed=false;p.canDouble=true}
      p.canDash=!p.cooldown&&!p.airDashUsed;
      a.burst(p.x,p.y-37,19,colors,264);sfx.play('dash');
      return
    }
    if(this.cd[i]!==0)return;
    if(this.role){this.bladeCast(a,i);return}
    const x=a.player.x,y=a.player.y-37;
    if(i===0){
      const enemies=this.targets(a,x,y);
      if(!enemies.length||a.boss&&Math.hypot(enemies[0].x-x,enemies[0].y-y)>BOSS_RANGE+57)return;
      const count=this.effects[4]?7:5;
      for(let j=0;j<count;j++){
        const ang=(j-(count-1)/2)*.57,ux=Math.sin(ang),uy=(y<130?1:-1)*Math.cos(ang);
        this.stars.push({x:x+35*ux,y:y+43*uy,ux,uy,age:0,
          target:a.boss?enemies[0]:enemies[j%enemies.length],trail:[],phase:j*1.77});
      }
    }else if(i===1){
      const close=o=>Math.hypot(o.x-x,o.y-y)<=350;
      a.shield=Math.max(a.shield,.8);
      a.shots=a.shots.filter(s=>{
        if(a.boss&&!close(s))return true;
        if(s.ttl<=0)a.burst(s.x,s.y,5,['#78eaff','#ffffff','#978bff'],175,160);
        return false
      });
      a.next=Math.max(a.next,a.time+1.6);
      for(const e of a.enemies.slice()){
        if(e.boss&&!close(e))continue;
        this.stagger(a,e,1.6);
        if(close(e))a.hurtEnemy(e,3);
        if(a.boss?.signature?.type==='tandem')break;
      }
    }else if(i===3)this.returned=false;
    else if(i===4)a.cool=0;
    this.cd[i]=this.max[i];
    this.effects[i]={x,y,age:0,duration:[.36,.8,4,1.6,4][i]};
    if(typeof sfx!=='undefined')sfx.play(['starfall','frost','dash','frost','double'][i]);
  }
  // Wide effects sit behind actors and red telegraphs. Local shields and
  // travelling stars render after the enemies, just behind the player.
  drawArea(a){
    if(this.role){
      for(const i of [0,1,3,4])if(this.effects[i])bladeSpell(a,i,this.effects[i]);
      return
    }
    if(this.effects[1])this.drawFrost(this.effects[1])
  }
  draw(a){
    if(this.role){this.bladeDraw(a);return}
    for(const i of [3,4])if(this.effects[i])rangedWard(a,i,this.effects[i]);
    const [launch,frost,anchor]=this.effects;
    if(!launch&&!frost&&!anchor&&!this.stars.length)return;
    pen.save();pen.lineJoin=pen.lineCap='round';
    if(anchor)drawAnchor(anchor);
    if(frost){
      pen.save();pen.translate(a.player.x,a.player.y-37);
      this.drawWard(frost);
      pen.restore();
    }
    if(launch)spellFan(launch,skins[skin].id);
    for(const s of this.stars)this.drawStar(s);
    pen.restore();
  }
  static star(r){
    pen.save();pen.scale(r/12,r/12);
    printPart('sun-dart',sunDart,-17,-18,34,34,3);
    pen.restore()
  }
  static flake(r){
    pen.save();pen.scale(r/16,r/16);
    printPart('frost',frostSigil,-20,-20,40,40,3);
    pen.restore()
  }
  drawStar(s){
    const id=skins[skin].id,ninja=id===5,dew=id===7;
    pen.save();cometTrail(s,id);
    pen.translate(s.x,s.y);
    if(s.echo){
      halo(0,0,48,'#ac70ffdc');oval(0,0,21,21,null,'#dfdaff',2);
      glint(0,0,6,'#f4edff');
    }else halo(0,0,32,dew?'#36ffd1dc':ninja?'#a98affce':'#ffae27dc');
    if(dew)frogPearl(.25*Math.sin(s.phase+s.age*5),14+1.5*Math.sin(17*s.age+s.phase));
    else{
      pen.rotate(s.phase+s.age*5);
      if(ninja)shuriken(s.age*19,.9);else Powers.star(13+1.5*Math.sin(17*s.age+s.phase))
    }
    pen.restore();
  }
  drawFrost(fx){
    if(skins[skin].id===5){ninjaFrost(fx);return}
    const t=fx.age,k=t/fx.duration,dew=skins[skin].id===7;
    const r=350-300*(1-Math.min(1,t/.3))**3;
    pen.save();pen.translate(fx.x,fx.y);pen.rotate(.26*k);
    pen.globalAlpha*=Math.min(1,(1-k)*1.6);
    const rim=pen.createRadialGradient(0,0,0,0,0,r);
    rim.addColorStop(0,'#74eaff00');rim.addColorStop(.74,'#7cfaff10');
    rim.addColorStop(.95,'#30a9ff40');rim.addColorStop(1,'#b5ffff96');
    oval(0,0,r,r,rim,'#1751a3ae',5.2);
    oval(0,0,r,r,null,'#dcffff',2.4);
    oval(0,0,r*.94,r*.94,null,'#b7fbff',1.1);
    // Curling, faceted ice ridges and snow crystals along the boundary.
    for(let j=0;j<12;j++){
      pen.rotate(TAU/12);pen.save();pen.translate(0,-r);
      const z=r/350*(1-.45*k);
      pen.scale(z,z);
      printPart('ice-spire',()=>stormPoint(false),-88,-38,176,72,1.5);
      pen.restore();
      pen.save();pen.rotate(TAU/24);pen.translate(0,-r*.97);
      // Keep the gold seed upright while the ice ring turns.
      if(dew&&j%2===0)frogPearl(-.26*k-(j+1.5)*TAU/12,13*r/350);
      else{pen.rotate(-k*2);Powers.flake(13*r/350)}
      pen.restore();
      const rr=r*(.59+.21*Math.sin(j*9.61)+.17*k);
      glint(0,-rr,2.45,'#f4fffe');
      pen.save();pen.rotate(.19);
      const b=r*(.48+.31*Math.sin(j*1.8)+.18*k);
      pen.translate(0,-b);pen.rotate(.36);
      path('M0 -17 L4 1 L0 10 L-4 -1Z','#8feaff','#ebfeff',1.2);
      pen.restore();
    }
    pen.restore();
  }
  drawWard(fx){
    const k=fx.age/fx.duration;
    pen.save();pen.globalAlpha*=Math.min(1,(1-k)*5);pen.rotate(-k*1.1);
    oval(0,0,56,56,'#63f9ff0e','#82f5ffaf',1.5);
    for(let i=0;i<3;i++){
      pen.rotate(TAU/3);
      path('M-44 -35 Q-8 -71 36 -43 Q-10 -65 -44 -35Z','#dcffff');
      glint(0,-56,2.7,'#ffffff');
    }
    pen.restore();
  }
}
