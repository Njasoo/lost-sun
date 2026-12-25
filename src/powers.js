// Stable skill IDs are separate from the three assignable keyboard slots.
const rangedArts=[
 {name:'追蹤彈',stage:1,cd:6,detail:'發射 5 枚追擊彈，每枚造成 2 點傷害',combo:1,link:'冰凍中的敵人每枚多受 1 點傷害'},
 {name:'冰凍',stage:3,cd:12,detail:'清除敵彈並凍結 1.6 秒，近處敵人受到 3 點傷害',combo:0,link:'先冰凍再射出追蹤彈，每枚傷害提高至 3 點'},
 {name:'回血',stage:0,cd:16,detail:'回復 2 格生命，獲得 1.5 秒無敵',combo:3,link:'成功反彈攻擊，回血剩餘冷卻縮短 5 秒'},
 {name:'反彈',stage:5,cd:8,detail:'1.6 秒內擋下首次攻擊，反擊 8 點傷害',combo:2,link:'擋下攻擊時，回血剩餘冷卻縮短 5 秒'},
 {name:'速射',stage:7,cd:15,detail:'接下來 4 秒，普攻間隔縮短四成',combo:0,link:'速射期間使用追蹤彈，額外發射 2 枚'}
];
const bladeArts=[
 {name:'迴旋斬',stage:1,cd:6,detail:'環斬周圍的敵人，造成 11 點傷害',combo:2,link:'招架成功後 3 秒內，下一次迴旋斬多造成 4 點傷害'},
 {name:'震地',stage:3,cd:10,detail:'震裂前方地面，擊暈 1 秒並造成 8 點傷害',combo:3,link:'趁敵人暈眩時背刺，傷害提高至 14 點'},
 {name:'招架',stage:0,cd:5,detail:'0.8 秒內格擋一擊，回復 1 格並反擊 5 點',combo:0,link:'招架成功後 3 秒內，下一次迴旋斬多造成 4 點傷害'},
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
// Emblems are shared across the guide, level rewards and HUD.
function drawPowerIcon(i,x,y,size=44){
  pen.save();pen.translate(x,y);pen.scale(size/44,size/44);
  pen.lineCap=pen.lineJoin='round';
  const rim=skillTone[i];
  oval(0,0,21,21,grad(-20,20,skillPaint[i],'#06142b'),'#031226',2);
  oval(0,0,20,20,null,rim,1.5);
  path('M-16 -7 Q-12 -17 0 -18 M9 15 L13 12',null,'#ffffffb0',1.3);
  if(arts===bladeArts){
    pen.save();pen.rotate((i%3-1)*.48);
    const blade=()=>{path('M-2 7L-3 -8L0 -17L3 -8L2 7Z',grad(-17,7,ice,rim,'#31637a'),ink,1);path('M0 -14L-1 5',null,ice,1.3);path('M-6 6H6M0 7V14',null,gold,2.4)};
    if(i===2){path('M-13 -3L0 12L13 -3 M-10 -10L0 2L10 -10',null,rim,3);glint(0,-10,2.3,ice)}
    else{
      if(i===0||i===3)path('M-14 6 Q-18 -11 9 -14 Q-8 -9 -14 6Z',rim,ice,1.3);
      if(i===1||i===4){pen.save();pen.rotate(i===4?Math.PI:.63);blade();pen.restore()}
      blade();glint(7,i%2?0:-7,1.6,ice)
    }
    pen.restore()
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
    if(i===2)Powers.heart(1);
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
    const hit=(e,damage)=>a.hurtEnemy(e,damage);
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
    if(e.boss){a.field=null;cancelSignature(e)}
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
      if(e)a.hurtEnemy(e,5)
    }else return false;
    a.shield=.48;a.burst(a.player.x,a.player.y-36,25,['#fff2ae','#ffbd55','#ffffff'],345);
    kickCamera(a,3.4,.12,a.player.face,false);
    sfx.play('strike');return true
  }
  bladeDraw(a){
    this.effects.forEach((fx,i)=>{if(fx)bladeSpell(a,i,fx)});
    if(a.time<this.riposteUntil){
      pen.save();pen.translate(a.player.x,a.player.y-39);pen.rotate(a.time*4);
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
    if(this.cd[cast]===0)this.cast(a,cast);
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
    if(this.cd[i]!==0||!this.learned(i))return;
    if(this.role){this.bladeCast(a,i);return}
    const x=a.player.x,y=a.player.y-37;
    let gain=0;
    if(i===0){
      const enemies=this.targets(a,x,y);
      if(!enemies.length)return;
      const count=this.effects[4]?7:5;
      for(let j=0;j<count;j++){
        const ang=(j-(count-1)/2)*.57,ux=Math.sin(ang),uy=(y<130?1:-1)*Math.cos(ang);
        this.stars.push({x:x+35*ux,y:y+43*uy,ux,uy,age:0,
          target:a.boss||enemies[j%enemies.length],trail:[],phase:j*1.77});
      }
    }else if(i===1){
      // Remove active and pending attacks, including a floor attack mid-cast.
      a.shield=Math.max(a.shield,.8);
      a.field=null;
      for(const s of a.shots)if(s.ttl<=0)a.burst(s.x,s.y,5,['#78eaff','#ffffff','#978bff'],175,160);
      a.shots.length=0;a.motifs.length=0;
      a.next=Math.max(a.next,a.time+1.6);
      for(const e of a.enemies.slice()){
        if(e.dive){e.baseX=e.x;e.baseY=clamp(e.y,245,385);e.dive=null}
        if(e.boss)cancelSignature(e);
        e.frozen=1.6;e.windup=e.rush=0;e.until=Math.max(.55,e.until);
        if(Math.hypot(e.x-x,e.y-y)<=350)a.hurtEnemy(e,3);
      }
    }else if(i===2){
      gain=Math.min(2,a.maxLife-a.life);
      if(!(gain>0))return;
      a.life+=gain;a.shield=Math.max(a.shield,1.5);
    }else if(i===3)this.returned=false;
    else if(i===4)a.cool=0;
    this.cd[i]=this.max[i];
    this.effects[i]={x,y,gain,age:0,duration:[.36,.8,1.5,1.6,4][i]};
    if(typeof sfx!=='undefined')sfx.play(['starfall','frost','renew','frost','double'][i]);
  }
  draw(a){
    if(this.role){this.bladeDraw(a);return}
    for(const i of [3,4])if(this.effects[i])rangedWard(a,i,this.effects[i]);
    const [launch,frost,heal]=this.effects;
    if(!launch&&!frost&&!heal&&!this.stars.length)return;
    pen.save();pen.lineJoin=pen.lineCap='round';
    if(frost)this.drawFrost(frost);
    if(frost||heal){
      pen.save();pen.translate(a.player.x,a.player.y-37);
      if(frost)this.drawWard(frost);
      if(heal)this.drawHeal(heal);
      pen.restore();
    }
    if(launch){
      const k=launch.age/launch.duration;
      pen.save();pen.translate(launch.x,launch.y);pen.globalAlpha*=1-k;
      if(skins[skin].id===5){pen.rotate(k*3);shuriken(0,2+1.5*k)}
      else oval(0,0,36+k*54,19+k*24,null,'#ffe7a6',2.4);
      for(let i=0;i<10;i++){
        pen.rotate(TAU/10);
        glint(0,50+55*k,1.3+(i%2),'#fff8be');
      }
      pen.restore();
    }
    for(const s of this.stars)this.drawStar(s);
    pen.restore();
  }
  static star(r){
    pen.save();pen.scale(r/12,r/12);
    path('M0 -13 L3 -5 L9 -7 L6 -1 L13 1 L5 4 L6 10 L0 6 L-6 10 L-5 4 L-13 1 L-6 -1 L-9 -7 L-3 -5Z',
      grad(-13,10,'#fffce3','#ffdc62','#ff9347'),'#803450',1.5);
    path('M0 -11 L2 -3 L11 1 L2 2 L0 6 L-2 2 L-11 1 L-2 -3Z','#fffddf');
    path('M0 -4 L3 0 L0 4 L-3 0Z','#ffffff');pen.restore();
  }
  static flake(r){
    pen.save();pen.scale(r/16,r/16);
    for(let j=0;j<6;j++){
      pen.rotate(TAU/6);
      path('M0 -17 L2.1 -12 L0 -3 L-2.1 -12Z','#8ddfff','#104e9b',1.15);
      path('M-4 -12 L0 -8 L4 -12 M0 -15 V-3',null,'#e3ffff',1.95);
    }
    path('M0 -6 L5 -3 V3 L0 6 L-5 3 V-3Z','#55bfff','#e4ffff',1.6);
    glint(0,0,1.35,'#ffffff');pen.restore();
  }
  static heart(scale){
    pen.save();pen.scale(scale,scale);
    for(let j=0;j<2;j++){
      pen.scale(-1,1);
      path('M-1 12 Q-13 13 -16 -1 Q-7 2 -1 12Z','#66ef93','#143e42',1.1);
      path('M-3 12 Q-9 9 -12 5',null,'#d5ffc1',1.35);
    }
    path('M0 9 C-3 5 -12 1 -12 -6 C-12 -12 -4 -15 0 -9 C4 -15 12 -12 12 -6 C12 1 3 5 0 9Z',
      grad(-12,9,'#e7ffaf','#48efaf','#00ad92'),'#ecffdf',1.5);
    path('M-4 -3 H4 M0 -7 V1',null,'#faffed',2.65);
    pen.restore();
  }
  drawStar(s){
    const list=s.trail,ninja=skins[skin].id===5;
    pen.save();
    if(list.length>1){
      const start=list[0],g=pen.createLinearGradient(start.x,start.y,s.x,s.y);
      g.addColorStop(0,ninja?'#765be700':'#ffac4500');g.addColorStop(.62,ninja?'#be66f0c7':'#ff914ec7');g.addColorStop(1,ninja?'#fbdaff':'#fff58a');
      pen.beginPath();pen.moveTo(start.x,start.y);
      for(let i=1;i<list.length;i++)pen.lineTo(list[i].x,list[i].y);
      pen.lineTo(s.x,s.y);pen.strokeStyle=g;pen.lineWidth=8;pen.stroke();
      pen.lineWidth=2.6;pen.strokeStyle='#fffac794';pen.stroke();
      const p=list[Math.floor(list.length*.33)];
      glint(p.x+Math.sin(s.phase)*7,p.y+Math.cos(s.phase)*8,1.35,'#fffad3');
    }
    pen.translate(s.x,s.y);
    if(s.echo){
      halo(0,0,48,'#ac70ffdc');oval(0,0,21,21,null,'#dfdaff',2);
      glint(0,0,6,'#f4edff');
    }else halo(0,0,32,'#ffae27dc');
    pen.rotate(s.phase+s.age*5);
    if(ninja)shuriken(s.age*19,.9);else Powers.star(13+1.5*Math.sin(17*s.age+s.phase));
    pen.restore();
  }
  drawFrost(fx){
    if(skins[skin].id===5){ninjaFrost(fx);return}
    const t=fx.age,k=t/fx.duration;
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
      path('M-68 6 Q-23 3 -13 -7 L-8 -4 L0 -31 L8 -4 L13 -7 Q23 2 68 6 Q30 3 14 10 L0 20 L-14 10 Q-30 3 -68 6Z',
        grad(-31,20,'#f3ffff','#5af0ff','#326aeb'),'#0e528e',1.4);
      path('M0 -29 V16 L-6 0Z M10 1 L36 4 L10 5Z M-10 1 L-36 4 L-10 5Z','#eaffff');
      pen.restore();
      pen.save();pen.rotate(TAU/24);pen.translate(0,-r*.97);pen.rotate(-k*2);
      Powers.flake(13*r/350);pen.restore();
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
  drawHeal(fx){
    const k=fx.age/fx.duration;
    pen.save();
    pen.globalAlpha*=Math.min(1,(1-k)*4);
    if(skins[skin].id===5){ninjaHeal(k);pen.restore();return}
    oval(0,34,45+6*Math.sin(k*9),8,null,'#adffd5',2.2);
    oval(0,34,35,5,'#59f9a945','#abff88',.9);
    for(let i=0;i<2;i++){
      pen.save();pen.scale(i?-1:1,1);
      const u=Math.sin(k*12+i);
      pen.translate(3*u,-3*u);
      path('M-15 36 C-75 35 -68 -33 -24 -50 C-64 -27 -68 24 -15 36Z',
        grad(-50,36,'#aafb9400','#42ffa3','#fffbd4'));
      path('M-47 17 Q-57 11 -55 -6 Q-43 0 -47 17 M-52 7 Q-69 7 -71 -10 Q-58 -6 -52 7',
        grad(-10,17,'#fffdac','#77ffc6'),'#187969',1);
      path('M-48 15 L-52 2 M-54 5 L-64 -3',null,'#efffd9',1.3);
      pen.restore();
    }
    for(let j=0;j<12;j++){
      const u=(k*1.52+j*.618)%1;
      const x=(j%2?1:-1)*(24+34*Math.abs(Math.sin(j*19+u*1.7)));
      glint(x,32-117*u,Math.sin(u*Math.PI)*(1.55+j%3*.68),j%2?'#eaffb1':'#92ffd5');
    }
    const y=-64-39*k;
    pen.translate(-19,y);halo(0,0,24,'#27fb93a6');Powers.heart(.92);
    pen.font='bold 27px Georgia,serif';pen.textAlign='left';pen.textBaseline='middle';
    pen.strokeStyle='#043d3c';pen.lineWidth=5;pen.strokeText('+'+fx.gain,18,0);
    pen.fillStyle='#d3ffae';pen.fillText('+'+fx.gain,18,0);
    pen.restore();
  }
}

