// Stable skill IDs are separate from the three assignable keyboard slots.
const rangedArts=[
 {name:'追蹤彈',stage:1,cd:6,detail:'五顆星彈追擊敵人，每顆造成 2 點傷害'},
 {name:'冰凍',stage:2,cd:12,detail:'清除敵彈並斷招，凍結敵人 1.6 秒'},
 {name:'回血',stage:0,cd:16,detail:'回復 2 格生命，獲得 1.5 秒無敵'},
 {name:'反彈',stage:3,cd:8,detail:'1.6 秒內擋下首次攻擊，反擊 8 點傷害'},
 {name:'高跳',stage:4,cd:6,detail:'立即騰空，重置二段跳與空中衝刺'},
 {name:'水盾',stage:5,cd:15,detail:'召喚水幕，3 秒內免疫傷害'},
 {name:'速射',stage:6,cd:15,detail:'接下來 4 秒，普攻間隔縮短四成'},
 {name:'突進',stage:7,cd:8,detail:'穿身突進，對沿途敵人造成 9 點傷害'},
 {name:'清彈',stage:8,cd:18,detail:'清除敵彈，其他技能冷卻縮短 5 秒'},
 {name:'復活',stage:9,cd:24,detail:'8 秒內受到致命一擊時，以 3 格生命復起'}
];
const bladeArts=[
 {name:'迴旋斬',stage:1,cd:6,detail:'環斬周圍的敵人，造成 11 點傷害'},
 {name:'震地',stage:2,cd:10,detail:'震裂前方地面，擊暈 1 秒並造成 8 點傷害'},
 {name:'招架',stage:0,cd:5,detail:'0.8 秒內格擋一擊，回復 1 格並反擊 5 點'},
 {name:'背刺',stage:3,cd:7,detail:'瞬移至最近的敵人身後，刺擊 9 點傷害'},
 {name:'上挑',stage:4,cd:6,detail:'向上斬擊 8 點傷害，重置空中衝刺'},
 {name:'格擋',stage:5,cd:15,detail:'5 秒內抵消兩次命中，攻擊仍可繼續'},
 {name:'吸血',stage:6,cd:16,detail:'6 秒內連斬第三刀命中回復 1 格，最多兩次'},
 {name:'拔刀斬',stage:7,cd:9,detail:'收刀半秒後橫斬前方，造成 15 點傷害'},
 {name:'破招',stage:8,cd:12,detail:'近身破招，斬落敵彈，對周圍敵人造成 7 點'},
 {name:'三連斬',stage:9,cd:20,detail:'鎖定最近的敵人，三次殘影斬各造成 7 點'}
];
let arts=rangedArts;
const rewardIds=[0,1,3,4,5,6,7,8,9];
let rewards=rewardIds.map(i=>arts[i]);
function chooseArts(r){arts=r?bladeArts:rangedArts;rewards=rewardIds.map(i=>arts[i])}

const slotKeys=['U','I','O'];
const skillTone=['#ffce77','#99e9ff','#79fac5','#d2baff','#d5fcff','#54dfda','#ffb655','#b1f48f','#aaaaff','#ffeaa5'];
const skillPaint=['#653555','#205ba8','#166954','#6046ab','#24608e','#056073','#994020','#2b6858','#462995','#aa5125'];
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
    if(i===5)rune(5,rim);
    else if(i===6){Powers.heart(.73);pen.rotate(.72);blade()}
    else if(i===9){oval(0,0,12,12,null,rim,2);pen.rotate(.6);blade();pen.rotate(-1.2);blade()}
    else if(i===2){path('M-13 -3L0 12L13 -3 M-10 -10L0 2L10 -10',null,rim,3);glint(0,-10,2.3,ice)}
    else{
      if(i===0||i===3||i===7)path('M-14 6 Q-18 -11 9 -14 Q-8 -9 -14 6Z',rim,ice,1.3);
      if(i===1||i===4||i===8){pen.save();pen.rotate(i===4?Math.PI:.63);blade();pen.restore()}
      blade();glint(7,i%2?0:-7,1.6,ice)
    }
    pen.restore()
  }else if(i>=4)rune(i,rim);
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
    this.returned=false;
    this.cd=arts.map(()=>0);
    this.max=this.book.map(s=>s.cd);
    this.stars=[];
    this.effects=arts.map(()=>null);
  }
  learned(i){return this.clears>=this.book[i].stage}
  bladeCast(a,i){
    const p=a.player,x=p.x,y=p.y-36,face=p.face;
    const enemies=this.targets(a,x,y),target=enemies[0];
    if([0,1,3,7,8,9].includes(i)&&!target)return;
    const fx={x,y,face,age:0,duration:[.38,.63,.8,.36,.48,5,6,.84,.58,1.05][i],count:0};
    this.cd[i]=this.max[i];this.effects[i]=fx;
    const hit=(e,damage)=>a.hurtEnemy(e,damage);
    if(i===0){
      for(const e of enemies)if(Math.hypot(e.x-x,e.y-y)<241+(e.boss?45:16))hit(e,11)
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
      fx.toX=p.x;fx.toY=p.y-36;hit(target,9);a.shield=Math.max(a.shield,.4)
    }else if(i===4){
      p.vy=-1110;p.heldTime=.2;p.grounded=false;p.canDash=true;p.dash=p.cooldown=0;p.airDashUsed=false;
      for(const e of enemies)if(Math.abs(e.x-x)<135&&e.y<y+37&&e.y>y-375)hit(e,8);
      a.shield=Math.max(a.shield,.3)
    }else if(i===8){
      a.shots.length=0;a.motifs.length=0;
      for(const e of enemies)if(Math.hypot(e.x-x,e.y-y)<330){
        this.stagger(a,e,.66);hit(e,7)
      }
    }else if(i===9)fx.target=target;
    sfx.play(i===2||i===5?'frost':i===3?'dash':'cast')
  }
  stagger(a,e,t){
    if(e.boss)a.field=null;
    a.motifs=a.motifs.filter(h=>h.id!==e.id);
    if(e.dive){e.baseX=e.x;e.baseY=clamp(e.y,245,385);e.dive=null}
    e.frozen=t;e.windup=e.rush=0;e.until=Math.max(.55,e.until)
  }
  bladeTime(a){
    const f=this.effects[7],p=a.player;
    if(f&&!f.count&&f.age>=.5){
      f.count=1;f.x=p.x;f.y=p.y-36;
      if(!a.rising){
        for(const e of a.enemies.slice())if((e.x-f.x)*f.face>-36&&(e.x-f.x)*f.face<471&&Math.abs(e.y-f.y)<140)a.hurtEnemy(e,15);
        sfx.play('strike')
      }
    }
    const m=this.effects[9];
    if(m&&!a.rising&&m.count<3&&m.age>=.12+.31*m.count){
      if(!a.enemies.includes(m.target))m.target=this.targets(a,p.x,p.y)[0];
      m.count++;
      if(m.target){
        m.x=m.target.x;m.y=m.target.y;
        a.hurtEnemy(m.target,7);sfx.play('strike')
      }
    }
  }
  block(a,s){
    if(!this.role)return false;
    if(this.effects[2]){
      this.effects[2]=null;
      const e=a.enemies.find(e=>e.id===(s.caster??s.id))||a.boss||this.targets(a,s.x,s.y)[0];
      a.life=Math.min(a.maxLife,a.life+1);
      if(e)a.hurtEnemy(e,5)
    }else if(this.effects[5]){
      if(++this.effects[5].count>=2)this.effects[5]=null
    }else return false;
    a.shield=.48;a.burst(a.player.x,a.player.y-36,25,['#fff2ae','#ffbd55','#ffffff'],345);
    kickCamera(a,3.4,.12,a.player.face,false);
    sfx.play('strike');return true
  }
  bladeDraw(a){
    for(let i=0;i<this.effects.length;i++){
      const fx=this.effects[i];if(!fx)continue;
      const u=fx.age,k=u/fx.duration,p=a.player;
      const c=skillTone[i],hold=[2,5,6].includes(i);
      pen.save();pen.lineJoin='round';
      pen.translate(hold||i===7&&u<.5?p.x:fx.x,hold||i===7&&u<.5?p.y-36:fx.y);
      pen.globalAlpha=Math.min(1,4*(1-k));
      if(hold){
        const r=i===5?59:i===2?48:42;
        halo(0,0,76,c+'6f');oval(0,0,r,r,null,c,2.5);
        for(let j=0;j<4;j++){
          pen.save();pen.rotate(u*3+j*TAU/4);pen.translate(r,0);
          path('M-6 0 L0 -17 L7 0 L0 17Z',c,ice,1);
          pen.restore()
        }
      }else if(i===0||i===8){
        const r=(i===0?241:330)*(.5+.5*Math.min(1,k*2));
        pen.rotate(4*k);pen.scale(r/100,r/100);
        for(let s=0;s<3;s++){
          pen.rotate(TAU/3);
          path('M0 -100 Q100 -100 100 0 L91 -11 L88 28 Q93 -75 0 -100Z',c+'d9',ice,1.6);
          glint(75,-58,3,ice)
        }
      }else if(i===1){
        pen.scale(fx.face,1);
        for(let j=0;j<7;j++){
          pen.save();pen.translate(j*60,0);pen.scale(1,.42+.58*Math.sin(.43*j));
          path('M-32 0 L-5 -122 L8 -103 L51 -245 L19 0Z',grad(-245,0,ice,c,'#234168'),ink,2.6);
          pen.restore()
        }
      }else if(i===4){
        pen.scale(fx.face,1);path('M-59 25 Q146 -97 -33 -369 Q211 -96 -9 32Z',c+'c5',ice,4);
      }else if(i===7&&u<.5){
        glint(17*fx.face,11,2+10*k,gold);oval(0,0,60-90*u,60-90*u,null,ice,2)
      }else{
        const w=i===3?Math.hypot(fx.toY-fx.y,fx.toX-fx.x):i===9?299:468;
        if(i===3)pen.rotate(Math.atan2(fx.toY-fx.y,fx.toX-fx.x));
        else if(i===9){pen.rotate(.6+fx.count*2.08);pen.translate(-150,0)}
        else pen.scale(fx.face,1);
        pen.scale(w/360,1);
        path('M-17 6 L100 -14 L375 -9 L141 9 L190 1Z',c,ice,2.7);
        path('M0 0 L304 11 L133 5Z',ice);glint(274,-9,8,ice)
      }
      pen.restore()
    }
  }

  counter(a,hit){
    if(!this.effects[3]||this.returned)return;
    const target=a.enemies.find(e=>e.id===(hit.caster??hit.id))||a.boss||this.targets(a,hit.x,hit.y)[0];
    if(!target)return;
    this.returned=true;this.effects[3]=null;
    this.stars.push({x:hit.x,y:hit.y,ux:0,uy:-1,age:0,target,trail:[],phase:0,echo:true});
  }
  update(a,dt,cast){
    for(let i=0;i<arts.length;i++){
      this.cd[i]=this.cd[i]<=dt+1e-8 ? 0 : this.cd[i]-dt;
      const fx=this.effects[i];
      if(fx && (fx.age+=dt)>=fx.duration)this.effects[i]=null;
    }
    if(a.life<=0)return;
    if(this.cd[cast]===0)this.cast(a,cast);
    if(this.role){this.bladeTime(a);return}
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
        a.hurtEnemy(e,s.echo?8:2);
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
      const count=5;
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
        e.frozen=1.6;e.windup=e.rush=0;e.until=Math.max(.55,e.until);
        if(Math.hypot(e.x-x,e.y-y)<=350)a.hurtEnemy(e,3);
      }
    }else if(i===2){
      gain=Math.min(2,a.maxLife-a.life);
      if(!(gain>0))return;
      a.life+=gain;a.shield=Math.max(a.shield,1.5);
    }else if(i===3)this.returned=false;
    else if(i===4){
      const p=a.player;p.vy=-965;p.grounded=false;p.canDouble=true;p.airDashUsed=false;
      p.dash=p.cooldown=0;p.canDash=true;p.heldTime=0;a.shield=Math.max(.24,a.shield);
      a.doubleAt=a.time;a.doubleX=x;a.doubleY=y+39;
    }else if(i===5)a.shield=Math.max(a.shield,3);
    else if(i===6)a.cool=0;
    else if(i===7){
      const p=a.player,end=clamp(x+p.face*356,p.minX,p.maxX);
      p.x=end;p.dash=0;a.shield=Math.max(a.shield,.36);
      for(const e of a.enemies.slice()){
        if(e.x>Math.min(x,end)-60&&e.x<Math.max(x,end)+60&&Math.abs(e.y-y)<(e.boss?147:104))a.hurtEnemy(e,9)
      }
    }else if(i===8){
      a.shots.length=0;a.motifs.length=0;
      for(let j=0;j<this.cd.length;j++)if(j!==8)this.cd[j]=Math.max(0,this.cd[j]-5)
    }
    this.cd[i]=this.max[i];
    this.effects[i]={x,y,gain,age:0,end:a.player.x,duration:[.36,.8,1.5,1.6,.54,3,4,.32,.55,8][i]};
    if(typeof sfx!=='undefined')sfx.play(['starfall','frost','renew','frost','double','renew','starfall','dash','frost','renew'][i]);
  }
  draw(a){
    if(this.role){this.bladeDraw(a);return}
    for(let i=3;i<arts.length;i++){
      const e=this.effects[i];if(!e)continue;
      const k=e.age/e.duration,c=skillTone[i],p=a.player;
      pen.save();pen.globalAlpha*=Math.min(1,5*(1-k));
      if(i===7){
        pen.translate(e.x,e.y);pen.scale(e.end>=e.x?1:-1,1);
        const w=Math.abs(e.end-e.x);
        pen.scale(w/340,1-k*.92);
        path('M0 21 Q181 -41 365 -5 Q232 3 141 23 L170 10Z','#a6ffdfc4',ice,1.5);
        path('M25 16 Q243 -25 357 -6 L134 5Z',ice);
      }else if(i===8||i===4){
        pen.translate(e.x,e.y);pen.globalAlpha*=1-k;
        if(i===8){oval(0,0,70+855*k,70+855*k,null,c,9);oval(0,0,59+844*k,59+844*k,null,ice,3)}
        else for(let j=-2;j<=2;j++){pen.save();pen.translate(j*20,-165*k+Math.abs(j)*25);rune(4,c);pen.restore()}
      }else{
        pen.translate(p.x,p.y-35);pen.rotate(e.age*2);
        const r=i===5?59:i===3?52:46;
        oval(0,0,r,r,i===5?'#5beee82b':null,c+'ba',i===3?3:1.4);
        for(let j=0;j<(i===6?2:4);j++){
          pen.rotate(TAU/(i===6?2:4));glint(r,0,i===6?4:2.5,c);
          if(i===9)path('M-9 -46 L0 -59 L9 -46Z',c)
        }
      }
      pen.restore();
    }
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
      oval(0,0,36+k*54,19+k*24,null,'#ffe7a6',2.4);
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
    const list=s.trail;
    pen.save();
    if(list.length>1){
      const start=list[0],g=pen.createLinearGradient(start.x,start.y,s.x,s.y);
      g.addColorStop(0,'#ffac4500');g.addColorStop(.62,'#ff914ec7');g.addColorStop(1,'#fff58a');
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
    Powers.star(13+1.5*Math.sin(17*s.age+s.phase));
    pen.restore();
  }
  drawFrost(fx){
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

