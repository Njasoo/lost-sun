// Slow travelling projectiles are readable without a projected path.
const SPEED=520;
function difficulty(seconds) {
  const intensity=clamp(seconds/80,0,1);
  return {speed:SPEED,delay:.76,period:1.28-.73*(1-(1-intensity)**1.6),
    pair:.06+.30*intensity,wave:1+Math.floor(seconds/15),
    enemyGap:5.4-2.3*intensity,enemyLimit:seconds<23?1:seconds<60?2:3};
}
// Each chapter has two local species. The second room alternates the lessons.
const ROOM_ROSTERS=Array.from({length:9},(_,l)=>[
  Array.from({length:5+Math.floor(l/3)},(_,i)=>i%2?'acolyte':'scout'),
  Array.from({length:6+Math.floor(l/3)},(_,i)=>(i+l)%3===1?'scout':'acolyte')
]);
// The relay carries health across all twelve fights. Its shorter rounds
// have their own tuning, independent of the campaign and practice duels.
const BOSS_HP=[78,104,144,128,144,158,174,192,220];
const RELAY_HP=[62,82,115,96,108,118,124,138,154];
// Time relative to impact. Values are shared with drawing and collision.
function specialMove(f,t,cam){
  const x=f.spots[0],u=clamp(t/f.hold,0,1);
  switch(f.kind){
    case 11:return {x,y:531-Math.min(1,Math.max(-t/.31,0))*339,
      width:114,depth:119};
    case 12:{
      const z=clamp((t+.14)/.62,0,1);
      return {x:f.spots[1]+f.dir*(z-.53)*630,y:f.y-246*(2*z-1)**2,decoy:x}
    }
    case 13:return {x:x+f.dir*(u-.5)*520,y:562+14*Math.sin(u*Math.PI)}
    case 14:{
      const z=t<0?0:clamp(u<.33?u*1.27:u<.55?.42-(u-.33)*.69:.268+(u-.55)*1.63,0,1);
      return {x:cam+640+f.dir*(z-.5)*1120,y:560-154*Math.sin(Math.PI*clamp((u-.2)/.47,0,1))}
    }
    case 15:return {x:x+f.dir*164*(1-2*u),height:171+132*Math.sin(Math.PI*u)}
    case 16:return {x:cam+640,w:Math.pow(1-u,1.24)*560,y:f.y-107*Math.sin(u*Math.PI)}
    case 17:return {x,y:501-Math.min(1,Math.max(-t/.37,0))*322,r:Math.max(0,t-.12)*785}
    case 18:return {x,y:f.y,r:Math.max(0,810*(1-u))}
    case 19:return {x,y:f.y,angle:f.dir*(u-.5)*Math.PI*.84}
  }
}
class Arena {
  constructor(level=-1,clears=0,role=0,checkpoint=null) {
    this.level=Number.isInteger(level)&&level>=0&&level<ROOM_ROSTERS.length?level:-1;
    this.relayRun=!!checkpoint?.relay;
    this.role=role;this.clears=clears;this.forge=0;this.strikes=0;
    this.rank=Math.min(2,Math.max(0,this.level));
    this.zone=0;this.cam=0;this.cleared=false;this.won=false;
    this.player=new Runner(this.level<0?640:264,620);
    this.shots=[];this.motifs=[];this.enemies=[];this.friendly=[];this.rings=[];
    this.boss=null;this.field=null;this.queue=[];this.foeID=0;this.arrival=.78;this.kills=0;
    this.life=this.maxLife=(this.level<0?3:6)+(role?1:0);this.shield=0;this.time=0;this.wave=1;
    this.drainHits=0;this.drainReady=0;
    this.mobBeat=0;this.next=.18;this.index=0;this.past=[];this.lastImpact=-1;
    this.trait=null;this.cool=0;this.jBuffer=0;this.downBuffer=false;this.castAt=-2;
    this.walk=0;this.lastStep=0;this.cue='';this.cueAge=0;
    this.fx=[];this.ghosts=[];this.ghostTimer=0;
    this.powers=new Powers(clears,role);
    if(this.level>=0&&checkpoint){
      // Restore only the road. Each duel starts clean, including life and cooldowns.
      this.zone=2;this.cam=2560;
      this.player.x+=this.cam;this.player.minX+=this.cam;this.player.maxX+=this.cam;
      this.time=checkpoint.time;this.kills=checkpoint.kills;
      this.foeID=this.kills;
    }
    if(this.level>=0)this.beginRoom();
  }
  get rising(){
    const e=this.boss;return e?.phaseAt!=null&&e.age-e.phaseAt<1.48;
  }
  get remaining(){
    return this.queue.length+this.enemies.length;
  }
  beginRoom(){
    this.cleared=false;this.wave=this.zone+1;
    this.cueAge=0;this.castAt=-2;this.index=0;this.past=[];
    this.friendly.length=0;
    this.powers.stars.length=0;
    if(!this.role)this.powers.effects[2]=null;
    this.next=Infinity;
    if(this.zone===2){
      this.arrival=this.next=Infinity;
      this.boss=this.addEnemy('boss');
    }else{
      this.queue=ROOM_ROSTERS[this.level][this.zone].slice();
      this.addEnemy(this.queue.shift());
      this.arrival=this.time+(this.level===0&&this.zone===0?1.4:.58);
    }
    if(this.zone)sfx.play('level');
  }
  advance(dt){
    // Room boundaries and camera move together. Reversing cannot unlock a
    // previous room or push the hero out of sight, even during an air dash.
    const p=this.player,end=(this.zone+1)*1280;
    const gap=clamp(p.x-395-this.cam,0,end-this.cam);
    this.cam+=Math.min(gap,clamp(gap*6,160,1030)*dt);
    p.minX=this.cam+42;p.maxX=this.cam+1238;
    if(this.cam>=end){
      this.zone++;
      this.beginRoom();
    }
  }
  addEnemy(kind){
    const boss=kind==='boss',ground=kind==='beetle';
    const p=this.player,base=this.cam;
    let x=base+914,y=(boss&&floorHeight(this.level))||282;
    if(ground){
      x=base+(p.x-base<640?1180:100);y=593;
    }else if(!boss){
      let best=-Infinity;
      for(let i=0;i<16;i++){
        const xx=base+rand(125,1155), yy=rand(245,380);
        let d=Math.abs(xx-p.x);
        for(const f of this.enemies)d=Math.min(d,Math.hypot(xx-f.x,yy-f.y)-(f.boss?90:0));
        if(d>best){best=d;x=xx;y=yy}
        if(d>=235)break;
      }
    }
    const hp=boss?(this.relayRun?RELAY_HP:BOSS_HP)[this.level]:ground?5:kind==='bat'?3:4;
    const e={kind,boss,variant:this.level,id:++this.foeID,x,y,baseX:x,baseY:y,age:0,
      hp,maxHp:hp,blink:0,windup:0,rush:0,phase:1,face:x>p.x?-1:1,fired:0,
      until:boss?1.04:ground?1.15:this.foeID===1?1.82:rand(1.28,1.64)};
    if(!boss&&this.level>=0){
      e.lesson=kind==='scout'?0:1;
      e.species=schools[this.level][e.lesson][0];
      // Separate patrols by lane as well as height. The old airborne spawn
      // search could put two enemies on top of each other after lowering them.
      const lanes=[147,316,483,649,817,984,1133];
      const gap=x=>Math.min(Math.abs(x-p.x)*.9,...this.enemies.map(other=>
        Math.abs(x-other.baseX)+(other.lesson===e.lesson?0:148)));
      let keep=e.x;
      for(const off of lanes)if(gap(base+off)>gap(keep))keep=base+off;
      e.baseX=e.x=keep;
      e.baseY=e.y=e.lesson?rand(313,399):rand(493,567);
      e.hp=e.maxHp=e.lesson?3:4;
      // Keep the visible wind-up. Give the first attack priority over repeats.
      e.until=.46+.08*(e.id%3);
    }
    this.enemies.push(e);
    sfx.play('summon');
    return e;
  }
  summon(){
    if(this.level<0){
      const d=difficulty(this.time);
      if(this.enemies.length>=d.enemyLimit){this.arrival=this.time+.4;return}
      const ground=this.time>16&&this.foeID%4===3&&!this.enemies.some(e=>e.kind==='beetle');
      this.addEnemy(ground?'beetle':Math.random()<.5?'bat':'jelly');
      this.arrival=this.time+d.enemyGap*rand(.92,1.08);
      return;
    }
    if(!this.queue.length){this.arrival=Infinity;return}
    const cap=this.level===0&&!this.zone?2:this.level===2&&this.zone===1?4:3;
    const i=this.queue.findIndex(k=>k!=='beetle'||!this.enemies.some(e=>e.kind==='beetle'));
    if(this.enemies.length>=cap||i<0){this.arrival=this.time+.16;return}
    this.addEnemy(this.queue.splice(i,1)[0]);
    this.arrival=this.time+rand(1.19,1.67)-.18*this.rank-.12*this.zone;
  }
  launch(x,y,angle,kind,source,warn,caster){
    this.shots.push({x,y,angle,kind,source,ux:Math.cos(angle),uy:Math.sin(angle),
      id:caster?500+caster:this.index,caster,bossShot:!!this.boss&&caster===this.boss.id,speed:SPEED,ttl:warn,warn,elapsed:0,near:false});
  }
  spawn(){
    const d=difficulty(this.time),i=this.index++,p=this.player;
    const x=p.x-this.cam,y=clamp(p.y-32,310,590);
    const sides=['left','right','bottom','top','nw','ne','sw','se'];
    let side=['right','nw','bottom','left','top','se','ne','sw'][i];
    if(this.level>=0&&i<8)side=sides[(i*3+this.level+2*this.zone+1)%8];
    if(!side){
      const choices=sides.filter(s=>!this.past.includes(s));
      side=choices[Math.floor(Math.random()*choices.length)];
      if(i%5===0)side=x>=640?'left':'right';
      if(i%7===0)side='bottom';
    }
    this.past.push(side);if(this.past.length>2)this.past.shift();
    let sx,sy,ty=y;
    switch(side){
      case 'left':case 'right':
        sx=side==='left'?-22:1302;
        if(this.time<6||Math.random()<.68)sy=ty=588;
        else sy=rand(150,510);
        break;
      case 'bottom':sx=x;sy=661;ty=Math.min(ty,575);break;
      case 'top':sx=i===4?x:clamp(x+rand(-190,190),50,1230);sy=-22;break;
      case 'nw':case 'ne':
        sx=side==='nw'?rand(36,294):rand(986,1244);sy=-22;break;
      default:
        sx=clamp(x+(side==='sw'?-1:1)*rand(130,310),20,1260);
        if(Math.abs(sx-x)<100)sx=clamp(2*x-sx+(x>640?-145:145),20,1260);
        sy=661;ty=Math.min(ty,575);
    }
    const roll=Math.random(),kind=i===0?'fire':roll<.42?'fire':roll<.71?'bolt':'bloom';
    const dist=Math.hypot(x-sx,ty-sy),angle=Math.atan2(ty-sy,x-sx);
    const warn=Math.max(d.delay,.94-dist/SPEED);
    this.launch(this.cam+sx,sy,angle,kind,side,warn);
    // In a story room, leave a gap between attacks from the edges and the patrol.
    if(this.level>=0)this.mobBeat=this.time+1.12;
    const pair=this.level<0?d.pair:0;
    if(i>=3&&Math.random()<pair){
      if(sy===588)this.launch(this.cam+sx,rand(390,442),angle,kind,side,warn);
      else if(sy===661||sy===-22)
        this.launch(this.cam+sx+rand(152,240)*(sx>640?-1:1),sy,angle,kind,side,warn);
    }
    let period=d.period;
    if(this.level>=0)period=4.2-.25*this.rank-.20*this.zone;
    this.next=this.time+period*rand(.95,1.05);
  }
  // Each patrol member commits to its target once. Their own movement
  // gives the tell. No floor marker, aim line or extra volley on top.
  patrolAttack(e,aim){
    const p=this.player,side=p.x>=e.x?1:-1,kind=e.kind;
    e.fired++;this.mobBeat=this.time+1.42;
    e.until=kind==='bat'?4.15:5.45;e.windup=.45;
    if(kind==='bat'){
      const tx=clamp(p.x+side*44,this.cam+55,this.cam+1225);
      e.dive={x:e.x,y:e.y,tx,ty:clamp(p.y-34,220,579),side,age:0,spent:false,
        span:.44+Math.abs(tx-e.x)/1470};
      e.windup=.52;return
    }
    this.launch(e.x,e.y,aim,kind==='wisp'?'bolt':'bloom','enemy',.45,e.id);
    const shot=this.shots.at(-1);
    if(kind==='wisp'){
      shot.curve='return';shot.ox=e.x;shot.oy=e.y;
      shot.tx=clamp(p.x+side*78,this.cam+35,this.cam+1245);
      shot.ty=clamp(p.y-34,147,601);
      shot.span=.25+Math.hypot(shot.tx-e.x,shot.ty-e.y)/635;
    }else{
      shot.curve='bounce';
      const span=.72+Math.abs(p.x-e.x)/1600;
      shot.vx=clamp((p.x-e.x)/span,-485,485);
      shot.vy=(594-e.y)/span-520*span;
    }
  }
  diveStep(e,dt){
    const d=e.dive,u=(d.age+=dt)-.52;
    e.windup=Math.max(0,-u);e.face=d.side;
    if(u<0){
      e.x=d.x-d.side*(u+.52)*48;e.y=d.y-38*(u+.52)/.52;
    }else if(u<d.span){
      const f=u/d.span;
      e.x=d.x-d.side*25+(d.tx-d.x+d.side*25)*f;
      e.y=d.y-38+(d.ty-d.y+38)*f*f;
    }else if(u<d.span+.33){
      e.x=clamp(d.tx+d.side*(u-d.span)*137,this.cam+48,this.cam+1232);
      e.y=d.ty-17*(u-d.span);
    }else{
      const f=clamp((u-d.span-.33)/.84,0,1);
      const at=clamp(d.tx+d.side*45,this.cam+48,this.cam+1232);
      e.baseX=clamp(at+d.side*97,this.cam+80,this.cam+1200);
      e.x=at+(e.baseX-at)*f;
      e.y=d.ty-6+(e.baseY-d.ty+6)*f*(2-f);
      if(f===1){e.dive=null;e.baseX=e.x-Math.sin(e.age*1.7)*54;e.baseY=clamp(e.baseY,241,360)}
    }
    d.live=u>d.span*.38&&u<d.span+.28;
  }
  flight(s,dt){
    const t=s.elapsed+=dt;
    if(s.curve==='bounce'){
      s.vy+=1040*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;
      if(s.y>=602){
        if(s.bounced)return false;
        s.y=602;s.vy=-403;s.bounced=true;
        this.burst(s.x,606,6,['#ffbad8','#d987ff'],107);
      }
      s.angle=Math.atan2(s.vy,s.vx)
    }else if(s.curve==='return'){
      const z=t/s.span;if(z>=2)return false;
      const u=z<1?z:2-z,dy=z<1?-56*Math.sin(Math.PI*u):72*Math.sin(Math.PI*u);
      const x=s.ox+(s.tx-s.ox)*u,y=s.oy+(s.ty-s.oy)*u+dy;
      s.angle=Math.atan2(y-s.y,x-s.x);s.x=x;s.y=y;
    }else{s.x+=s.ux*s.speed*dt;s.y+=s.uy*s.speed*dt}
    return true
  }
  telegraph(e){
    if(!e.boss&&e.lesson!=null){
      sendMotif(this,e,e.lesson);e.fired++;
      this.mobBeat=this.time+1.54;e.until=4.02+.16*(e.id%3);return
    }
    const p=this.player,aim=Math.atan2(p.y-34-e.y,p.x-e.x);
    const ray=(angle,kind,delay=.45)=>this.launch(e.x,e.y,angle,kind,'enemy',delay,e.id);
    if(!e.boss){this.patrolAttack(e,aim);return}
    const n=e.fired++,hard=e.phase===2,base=this.cam,px=p.x-base;
    if(startSignature(this,e,n))return;
    // Alternate the two lessons. Echo at the END of a major move, so a
    // floor-wide attack never simultaneously asks for the opposite dodge.
    const nextLesson=(n+this.level)%2;
    const field=(kind,warn,hold,spots=[],y=0,extra={})=>{
      this.field={kind,start:this.time,warn,hold,spots,y,...extra};
      e.windup=warn+hold;
      const follow=hard||n%3===0;
      const tail=(extra.stagger||0)*Math.max(0,spots.length-1);
      if(follow)sendMotif(this,e,nextLesson,e.windup+tail+.02);
      e.until=e.windup+(follow?(hard?.92:1.12):(n%2?.52:.74));
      sfx.play('warn');
    };
    // Drop into reach after committing to a heavy attack.
    e.windup=.43;e.until=hard?1.46:1.76;
    if(n%5===1&&!(this.level===2&&hard)){
      // A feint followed by the complementary strike in a fixed order.
      sendMotif(this,e,nextLesson);
      sendMotif(this,e,1-nextLesson,hard?.57:.84);
      e.until=hard?1.59:1.91;return
    }
    // One signature turn replaces an ordinary attack in each pattern.
    // All dangerous footprints are also used by the renderer.
    if(this.level===0&&n%4===2){
      field(11,1.05,.41,[p.x],568,{origin:e.x});return
    }
    if(this.level===1&&n%4===2){
      const old=e.memory?.[0]??p.x;
      e.memory=[p.x,clamp(p.y-35,180,550)];
      field(12,1.14,.48,[old,p.x],clamp(p.y-32,210,565),{dir:e.x<p.x?1:-1});return
    }
    if(this.level===2&&!hard&&n%3===2){
      const at=clamp(p.x,base+182,base+1098);
      field(13,1.03,.54,[at],552,{dir:e.face});return
    }
    if(this.level===3&&n%3===1){
      const dir=e.x<base+640?1:-1;
      field(14,.98,.89,[],560,{dir});return
    }
    if(this.level===4&&n%2===1){
      field(15,1.11,.58,[p.x],620,{dir:px>640?1:-1});return
    }
    if(this.level===5&&n%2===1){
      field(16,.95,.73,[p.x],548);return
    }
    if(this.level===6&&n%2===1){
      field(17,1.03,1.31,[clamp(p.x,base+130,base+1150)],536);return
    }
    if(this.level===7&&n%2===1){
      field(18,.87,1.52,[base+640],368);return
    }
    if(this.level===8&&n%6===2){
      field(19,1.04,1.25,[base+640],362,{dir:px<640?-1:1});return
    }
    switch(this.level){
      case 0:{
        // A moving root wave, then a trap centred on the landing point.
        const sign=px<640?1:-1;
        const spots=n%2===0?Array.from({length:hard?7:5},(_,i)=>p.x+sign*(i-1)*132):
          [-2,-1,0,1,2].map(i=>p.x+i*(hard?157:203));
        field(0,.83,.36,spots.filter(x=>x>base&&x<base+1280),0,{stagger:n%2===0?.115:0});
        e.until+=this.field.stagger*(this.field.spots.length-1);
        break;
      }
      case 1:{
        // The blossom repeats the player's earlier position, including midair.
        if(n%2===0){
          e.memory=[p.x,clamp(p.y-35,140,555)];
          const count=hard?9:7;
          for(let j=0;j<count;j++)ray(aim+j*TAU/count,'bloom');
        }else{
          const [x,y]=e.memory||[p.x,p.y-35];
          const marks=[[p.x,clamp(p.y-35,140,555)],[x,y]];
          if(hard)marks.push([base+1280-px,530]);
          field(1,.93,.32,marks.map(m=>m[0]),marks[0][1],{marks});
        }
        break;
      }
      case 2:
        if(!hard){
          if(n%3===1)field(2,1.06,.32);
          else for(let j=-1;j<=1;j++)ray(aim+.32*j,'fire',.42+Math.abs(j)*.19);
        }else if(n%4===1){
          field(4,1.04,.53,[base+clamp(px,52,1228)],e.y,{x:e.x});
        }else if(n%4===3)field(2,1.13,.41);
        else{
          const x=clamp(px,91,1189),spots=[base+x];
          if(n%4===2)spots.push(base+(x<640?Math.max(876,1280-x):Math.min(404,1280-x)));
          field(3,.93,.31,spots);
        }
        break;
      case 3:{
        // Wolf takes a running start from the opposite side, then crosses low.
        const dir=e.x<base+640?1:-1;
        field(5,hard?.78:.94,hard?.62:.76,[],hard&&n%3===1?392:552,{dir});
        break;
      }
      case 4:
        if(n%2===0)field(6,1.05,hard?.69:.52,[],hard?463:495);
        else for(let j=-1;j<=1;j++)ray(aim+j*.31,'bloom',.34+.22*(j+1));
        break;
      case 5:{
        const gap=hard?102:128;
        const safe=clamp(px+(px<640?1:-1)*(n%2?262:190),gap+10,1270-gap);
        field(7,hard?.93:1.13,.37,[base+safe],0,{gap});
        break;
      }
      case 6:{
        // Two walls travel inward with a corridor that alternates in height.
        for(const side of [-1,1]){
          const gap=(n+(side===1?1:0))%2?562:357;
          for(const y of [180,283,386,489,592])if(Math.abs(y-gap)>104)
            this.launch(base+(side===1?10:1270),y,side===1?0:Math.PI,'bloom','enemy',side===1?.33:1.32,e.id);
        }
        e.until=hard?2.85:3.36;break;
      }
      case 7:{
        // Rings expand from where the traveller stood. Dash through their edge.
        field(8,.87,1.22,[p.x],clamp(p.y-35,212,546),{echo:hard});
        break;
      }
      case 8:{
        if(n%3===0)field(9,Math.max(.92,Math.abs(px-640)/432+.28),.36,[base+(px<640?0:640)]);
        else if(n%3===1)field(10,1.05,.5,[],n%2?458:500,{high:n%2===0});
        else field(8,.82,1.22,[p.x],clamp(p.y-35,212,546),{echo:hard});
        break;
      }
    }
  }
  fieldStep(dashing){
    const f=this.field;if(!f)return;
    const age=this.time-f.start-f.warn;
    const tail=(f.stagger||0)*(f.spots.length-1);
    if(age>f.hold+tail+(f.kind===3?.39:.17)){this.field=null;return}
    fieldImpact(this,f,age);
    if(age<0||age>f.hold+tail||f.spent)return;
    if(!f.sounded){sfx.play(['roots','petals','breath','hit','breath','dash','frost','strike','frost','breath','frost'][f.kind]);f.sounded=true}
    const p=this.player,x=p.x,y=p.y-34,b=this.boss;
    let danger=false;
    switch(f.kind){
      case 0:danger=p.y>502&&f.spots.some((sx,i)=>Math.abs(x-sx)<46&&age>=i*f.stagger&&age<=i*f.stagger+f.hold);break;
      case 1:danger=f.marks.some(([sx,sy])=>Math.hypot(x-sx,y-sy)<104);break;
      case 2:danger=p.y>562;break;
      case 3:danger=p.y>454&&f.spots.some(sx=>Math.abs(x-sx)<92);break;
      case 4:{
        const dx=f.spots[0]-f.x,dy=620-f.y;
        const u=clamp(((x-f.x)*dx+(y-f.y)*dy)/(dx*dx+dy*dy),0,1);
        danger=Math.hypot(x-f.x-u*dx,y-f.y-u*dy)<52;break;
      }
      case 5:danger=Math.abs(x-b.x)<87&&Math.abs(y-b.y)<65;break;
      case 6:danger=p.y>f.y;break;
      case 7:danger=Math.abs(x-f.spots[0])>f.gap;break;
      case 8:{
        const d=Math.hypot(x-f.spots[0],y-f.y);
        danger=Math.abs(d-age*540)<23||(f.echo&&age>.44&&Math.abs(d-(age-.44)*540)<23);break;
      }
      case 9:danger=x>=f.spots[0]&&x<=f.spots[0]+640;break;
      case 10:danger=f.high?y<f.y:p.y>f.y;break;
      default:{
        const m=specialMove(f,age,this.cam);
        if(f.kind===11)danger=Math.abs(x-m.x)<m.width&&y>620-m.depth;
        if(f.kind===12)danger=Math.hypot(x-m.x,y-m.y)<77;
        if(f.kind===13)danger=Math.abs(x-m.x)<126&&y>492;
        if(f.kind===14)danger=Math.abs(x-m.x)<79&&Math.abs(y-m.y)<61;
        if(f.kind===15)danger=Math.abs(x-m.x)<64&&y>620-m.height;
        if(f.kind===16)danger=Math.abs(Math.abs(x-m.x)-m.w)<59&&Math.abs(y-m.y)<103;
        if(f.kind===17)danger=(age<.32&&Math.abs(x-m.x)<94&&y>436)||(age>.12&&Math.abs(Math.abs(x-m.x)-m.r)<42&&y>551);
        if(f.kind===18)danger=Math.abs(Math.hypot(x-m.x,y-m.y)-m.r)<24;
        if(f.kind===19)danger=Math.abs((x-m.x)*Math.cos(m.angle)+(y-m.y)*Math.sin(m.angle))<39;
      }
    }
    if(danger){f.spent=true;this.impact({x:p.x,y:p.y-22,bossShot:true,heavy:f.kind===3||f.kind>=11||b.phase===2&&!this.pair},dashing)}
  }
  beetle(e,dt){
    if(e.rush>0){
      e.x+=dt*e.face*SPEED;
      e.rush=Math.max(0,e.rush-dt);
      if(e.x<=this.cam+70||e.x>=this.cam+1210||!e.rush){
        e.x=clamp(e.x,this.cam+70,this.cam+1210);e.rush=0;e.until=3.95;
      }
    }else if(e.windup>0){
      e.windup=Math.max(0,e.windup-dt);
      if(!e.windup){
        const end=this.cam+(e.face===1?1210:70);
        e.rush=Math.abs(end-e.x)/SPEED;
        e.passed=false;e.fired++;
      }
    }else{
      e.face=e.x-this.cam<640?1:-1;
      if(e.until<=0&&this.time>=this.mobBeat){
        e.windup=.85;this.mobBeat=this.time+1.42;
      }
    }
  }
  updateEnemies(dt){
    const p=this.player;
    for(let i=this.enemies.length-1;i>=0;i--){
      const e=this.enemies[i];
      if(e.wingman){
        e.age+=dt;e.blink=Math.max(0,e.blink-dt);e.frozen=this.boss.frozen;continue
      }
      if(e.frozen>0){
        if(e.signature?.world)tickSignature(this,e,dt);
        e.frozen=Math.max(0,e.frozen-dt);e.blink=Math.max(0,e.blink-dt);
        continue;
      }
      e.age+=dt;e.until-=dt;e.blink=Math.max(0,e.blink-dt);
      if(this.level<0&&e.fired>=3&&e.until<0&&!e.rush){
        this.enemies.splice(i,1);continue;
      }
      if(this.pair){pairMove(this,e,dt);continue}
      if(e.signature){tickSignature(this,e,dt);continue}
      if(e.kind==='beetle'){this.beetle(e,dt);continue}
      if(e.lesson!=null){
        e.windup=Math.max(0,e.windup-dt);e.face=p.x>e.x?1:-1;
        if(e.lunge){
          const m=e.lunge,k=clamp((this.time-m.at)/m.span,0,1);
          e.face=m.side;
          e.x=m.from+(m.to-m.from)*k;
          e.y=m.y+(581-m.y)*Math.min(1,k*4)-(this.level===3?65:15)*Math.sin(k*Math.PI);
          if(k===1){e.baseX=e.x;e.baseY=559;e.lunge=null}
        }else if(!e.windup){
          const sea=this.level===4,drift=sea?1.3:1.8;
          e.x=clamp(e.baseX+Math.sin(e.age*drift+e.id)*(e.lesson?67:47),this.cam+69,this.cam+1211);
          e.y=e.baseY+Math.sin(e.age*2.4+e.id)*(e.lesson?37:10);
        }
        if(e.until<=0&&this.time>=this.mobBeat){
          const firstWaiting=e.fired&&this.enemies.some(o=>o.lesson!=null&&!o.fired&&o.until<=0&&o.hp>0&&!(o.frozen>0));
          if(!firstWaiting)this.telegraph(e)
        }
        continue
      }
      if(e.dive){this.diveStep(e,dt);continue}
      e.windup=Math.max(0,e.windup-dt);
      if(!e.boss){
        if(!e.windup){
          e.face=p.x>e.x?1:-1;
          e.x=e.baseX+Math.sin(e.age*1.7)*54;
          e.y=e.baseY+Math.sin(e.age*2.85)*19+Math.max(0,Math.sin(e.age*2.12))*78;
        }
      }else{
        const i=this.level,t=e.age,f=this.field,elapsed=f?this.time-f.start:0;
        const low=e.until<.96&&e.fired>0;
        let x=640+Math.cos(t*(.7+i*.056))*309,y=low?455:313+Math.sin(t*1.6)*46,speed=265;
        if(i===1){x=640+Math.sin(t*1.25)*397;speed=480;y=low?439:257+Math.sin(t*2.45)*79}
        if(i===2&&e.phase===2){
          const u=t-e.phaseAt;
          x=640+154*Math.sin(u*1.17);y=low?452:393+Math.sin(u*2.3)*18;
        }
        if(i===4){x=640+Math.sin(t*.49)*410;y=low?475:343+Math.sin(t*2)*58}
        if(i===6){x=640+Math.cos(t*1.15)*245;y=low?433:237+Math.cos(t*1.7)*50}
        if(i===7){x=640+326*Math.sin(t*.9);y=334+119*Math.sin(t*1.8)}
        if(f?.kind===5&&elapsed<=f.warn+f.hold){
          const u=clamp((elapsed-f.warn)/f.hold,0,1);
          x=640+f.dir*(u-.5)*1140;y=552-(552-f.y)*Math.min(1,u*6,(1-u)*6);speed=2100;
          e.face=f.dir;
        }else e.face=p.x>e.x?1:-1;
        // Centre the mechanism before it releases a contracting orbit or a rotating beam.
        if(f?.kind===18||f?.kind===19){x=f.spots[0]-this.cam;y=f.y;speed=880}
        const dive=f&&[11,12,13,14,17].includes(f.kind);
        if(f?.kind===11){
          const u=clamp((elapsed-f.warn+.82)/.82,0,1);
          e.x=f.origin+(f.spots[0]-f.origin)*u;
          e.y=526-4*u*(1-u)*305;
          e.face=f.spots[0]<f.origin?-1:1
        }else if(dive){
          const life=elapsed-f.warn,m=specialMove(f,life,this.cam);
          const retreat=life>f.hold;
          const rx=this.cam+clamp(m.x-this.cam,56,1224);
          const ry=f.kind===14?Math.min(552,m.y):retreat?419:m.y;
          e.x+=clamp(rx-e.x,-dt*1950,dt*1950);
          e.y+=clamp(ry-e.y,-dt*1530,dt*1530);
          if(f.dir)e.face=f.dir;
        }else if(floorHeight(i)&&f?.kind!==5)groundPace(this,e,dt);
        else if(f?.kind!==4&&(!e.windup||f)){
          e.x+=clamp(this.cam+x-e.x,-speed*dt,speed*dt);
          e.y+=clamp(y-e.y,-dt*(i===3?990:245),dt*(i===3?990:245));
        }
      }
      // Stagger the opening of overlapping volleys. Boss clocks stay independent.
      if(e.until<=0&&(e.boss||this.time>=this.mobBeat))this.telegraph(e);
    }
  }
  get dashDelay(){return this.trait==='step'?.368:.46}
  bladeDelay(sec){
    this.swingDelay=this.cool=sec*(this.trait==='quick'?.8:1);
    this.jBuffer=0;
  }
  downCut(){
    const p=this.player;
    this.slash={x:p.x,y:p.y-36,angle:Math.PI/2,at:this.time,combo:0,
      down:true,charged:this.charged,radius:124};
    this.bladeDelay(.46);
    sfx.play('cast');
  }
  traceDownCut(){
    const q=this.slash,p=this.player;
    if(!q?.down||q.spent)return;
    if(this.time-q.at>.16||p.grounded||p.dash||this.rising||this.won){
      q.spent=true;return
    }
    q.x=p.x;q.y=p.y-36;
    // The blade sweeps a sector below the feet. Test the enemy's near
    // edge so a large boss can be struck away from its centre.
    let victim,near=Infinity;
    for(const e of this.enemies){
      const r=e.boss?(e.phaseAt!=null?92:62):35;
      const dx=Math.abs(e.x-q.x),dy=e.y-q.y;
      const d=Math.hypot(dx,dy)-r;
      if(e.hp<=0||dy<36||dx>r+Math.min(69,dy*.68)||d>q.radius||d>=near)continue;
      victim=e;near=d;
    }
    if(!victim)return;
    const hp=victim.hp,xx=victim.x,yy=victim.y;
    this.hurtEnemy(victim,2+(q.charged?2:0),q.x,true);
    if(victim.hp===hp)return;
    this.bladeHit();
    q.spent=true;q.hitAt=this.time;
    // Only the unit we parried loses contact damage. Other hazards stay live.
    if(victim.rush>0)victim.passed=true;
    if(victim.dive?.live)victim.dive.spent=true;
    const k=clamp(near/Math.max(1,Math.hypot(xx-q.x,yy-q.y)),0,1);
    q.hitX=q.x+(xx-q.x)*k;q.hitY=Math.max(p.y+5,q.y+(yy-q.y)*k);
    this.burst(q.hitX,q.hitY,13,['#fffcd7','#afefff','#ffd473'],244,176);
    p.rebound();this.powers.afterBounce(this);
  }
  // A sweep counts once even if it hits several targets. No charge from
  // spells, blocked attacks, or hits while healthy or on cooldown.
  bladeHit(){
    if(this.life>=this.maxLife||this.time<this.drainReady||++this.drainHits<5)return;
    this.drainReady=this.time+8;this.drainHits=0;
    this.life++;
    this.burst(this.player.x,this.player.y-33,18,['#72ffe0','#acffb5','#ffffff'],196,105);
    sfx.play('renew')
  }
  cut(){
    const p=this.player,x=p.x,y=p.y-36;
    const combo=this.slash&&this.time-this.slash.at<.86?this.slash.combo%3+1:1;
    const range=combo===3?185:143;
    const targets=[];
    for(const e of this.enemies){
      const dx=e.x-x,dy=e.y-y,r=e.boss?(e.phaseAt!=null?92:62):35;
      const d=Math.hypot(dx,dy);
      if(d<range+r)targets.push({e,dx,dy,d});
    }
    targets.sort((a,b)=>a.d-b.d);
    const angle=targets.length?Math.atan2(targets[0].dy,targets[0].dx):p.face<0?Math.PI:0;
    this.slash={x,y,angle,at:this.time,combo,charged:this.charged};
    this.bladeDelay(combo===3?.67:.50);
    sfx.play('cast');
    let connected=false;
    for(const {e,dx,dy} of targets){
      if(combo!==3&&dx*Math.cos(angle)+dy*Math.sin(angle)<=-16)continue;
      const before=e.hp;
      this.hurtEnemy(e,[0,2,2,3][combo]+(this.charged?2:0));
      if(e.hp<before){connected=true;if(this.boss?.signature?.type==='tandem')break}
    }
    if(connected)this.bladeHit();
  }
  shoot(down=false){
    const n=bonusMarks[this.forge];
    this.charged=!!n&&++this.strikes%n===0;
    if(this.role)return down?this.downCut():this.cut();
    const p=this.player;
    let target,dist=Infinity;
    for(const e of this.enemies){
      const d=Math.hypot(e.x-p.x,e.y-p.y+37);
      if(d<dist){dist=d;target=e}
    }
    const angle=target?Math.atan2(target.y-p.y+37,target.x-p.x):p.face===1?0:Math.PI;
    this.friendly.push({x:p.x,y:p.y-37,angle,age:0,travel:0,limit:this.boss?BOSS_RANGE:Infinity,charged:this.charged,speed:this.trait==='swift'?1512.5:1210,target:target?.id});
    this.castAt=this.time;this.castX=p.x;this.castY=p.y-37;this.castAngle=angle;
    this.cool=this.powers.effects[4]?.18:.30;this.jBuffer=0;sfx.play('cast');
  }
  hurtEnemy(e,amount,sourceX=this.player.x,plunge=false){
    const victim=e;
    if(e.wingman){
      if(!this.enemies.includes(e))return;
      e=this.boss
    }
    const i=this.enemies.indexOf(e);
    if(i<0||e.hp<=0||amount<=0||this.rising)return;
    if(e.signature){
      amount=shieldDamage(this,e,amount,sourceX,plunge);
      if(!amount)return
    }
    onContact(this,victim,amount);
    e.hp=Math.max(0,e.hp-amount);victim.blink=.15;
    // Preserve the visible pose before cancelling the move or relocating the
    // shared HP anchor to the twin that took the hit. No live combat objects
    // are restored during the cinematic.
    if(!e.hp&&e.boss&&(!this.pair||this.enemies.length===1)){
      const actors=e.signature?.type==='tandem'?this.enemies:[e];
      this.fall={poses:actors.map(actor=>({...actor})),field:this.field};
    }
    if(e.signature?.type==='tandem'){
      for(const g of this.enemies)g.hp=e.hp;
      if(!e.hp){e.x=victim.x;e.y=victim.y}
    }
    this.burst(victim.x,victim.y,8,['#fff5cb','#fff','#fff291'],197,150);
    if(e.hp){
      if(e.boss&&!e.signature)counterClose(this,e);
      if(e.boss&&e.phase===1&&e.hp<=e.maxHp/2){
        e.phase=2;
        if(!this.field&&!e.signature)e.until=Math.min(e.until,.9);
        if(e.variant===5&&!this.pair)callTwin(this,e);
        if(e.variant===2){
          this.motifs.length=0;
          cancelSignature(e);
          e.phaseAt=e.age;e.fired=0;e.until=1.68;e.frozen=e.windup=0;
          e.x=this.cam+640;e.y=392;this.field=null;this.shots.length=0;
          this.powers.stars.length=0;
        }
        this.burst(e.x,e.y,31,['#ff5264','#ffb895','#fff5cc'],345,125);
        sfx.play('level');
      }else sfx.play('strike');
      return;
    }
    if(e.signature)cancelSignature(e);
    this.kills++;this.enemies.splice(i,1);
    this.motifs=this.motifs.filter(h=>h.id!==e.id);
    this.shots=this.shots.filter(s=>s.caster!==e.id||s.ttl<=0);
    this.rings.push({x:e.x,y:e.y,start:this.time,kind:e.kind});
    this.burst(e.x,e.y,e.boss?55:19,[e.kind==='bat'?'#b161ff':'#fe6086','#fffcf9','#ffd286'],e.boss?440:295,120);
    sfx.play('defeat');
    if(e.boss){
      if(this.pair&&this.enemies.length){
        this.boss=this.enemies[0];
        this.boss.until=Math.max(.85,this.boss.until);
        kickCamera(this,5,.2,e.face);return
      }
      this.slain=e;this.won=true;this.field=null;
      this.enemies.length=this.shots.length=0;
      this.boss=null;
    }
  }
  encounters(dt,attack,cast,down){
    if(!this.cleared){
      if(this.time>=this.arrival)this.summon();
      if(this.level<0&&this.time>=this.next){
        this.spawn();
      }
      this.updateEnemies(dt);
      for(const e of this.enemies)if(e.boss)trackFeet(this,e,dt);
    }
    this.powers.update(this,dt,this.rising?-1:cast);
    this.cool=Math.max(0,this.cool-dt);
    this.jBuffer=attack ? .13:Math.max(0,this.jBuffer-dt);
    if(attack)this.downBuffer=down;
    const plunge=this.role&&!this.player.grounded&&this.downBuffer;
    // A ground swing can flow into a down cut after its visible arc finishes.
    const link=plunge&&this.slash&&!this.slash.down&&this.time-this.slash.at>=.25;
    if(this.jBuffer&&(!this.cool||link)&&!this.won&&!this.rising&&!(plunge&&this.player.dash))
      this.shoot(plunge);
    this.traceDownCut();
    if(this.rising)this.friendly.length=0;
    for(let i=this.friendly.length-1;i>=0;i--){
      if(this.rising){this.friendly.length=0;break}
      const b=this.friendly[i];b.age+=dt;
      const nearest=this.enemies.find(e=>e.id===b.target);
      if(nearest&&(b.limit===Infinity||b.travel<330))b.angle=Math.atan2(nearest.y-b.y,nearest.x-b.x);
      // Cap by distance, even for the faster projectile passive.
      const distance=Math.min(dt*b.speed,b.limit-b.travel);
      b.travel+=distance;
      b.x+=Math.cos(b.angle)*distance;b.y+=Math.sin(b.angle)*distance;
      const e=this.enemies.find(e=>Math.hypot(b.x-e.x,b.y-e.y)<(e.boss?57:34));
      if(e){
        this.friendly.splice(i,1);
        this.hurtEnemy(e,b.charged?2:1,b.x);
      }else if(b.travel>=b.limit){
        this.burst(b.x,b.y,5,['#b6e5ff','#fff5aa'],137,140);
        this.friendly.splice(i,1);
      }else if(b.age>1.5||b.x<this.cam-45||b.x>this.cam+1325||b.y<-30||b.y>640)
        this.friendly.splice(i,1);
    }
    while(this.rings.length&&this.time-this.rings[0].start>.5)this.rings.shift();
    if(this.level>=0&&!this.cleared&&!this.remaining&&!this.won){
      this.cleared=true;this.next=this.arrival=Infinity;
      this.shots.length=0;this.cueAge=0;
      sfx.play('level');
    }
  }
  burst(x,y,n,palette,force,gravity=430) {
    for(let i=0;i<n;i++) {
      const a=rand(0,TAU),v=rand(.22,1)*force;
      this.fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.26*force,
        g:gravity,age:0,life:rand(.13,.39),size:rand(3,9),color:palette[i%palette.length]});
    }
  }
  collide(s) {
    const p=this.player;
    // Forgiving capsule inside the torso. The scarf and tail are decorative.
    const dx=s.x-(p.x+3*p.face),dy=s.y-clamp(s.y,p.y-56,p.y-15);
    return dx*dx+dy*dy<26*26;
  }
  step(dt,dir,pressed,held=true,dashPressed=false,attack=false,cast=-1,down=false){
    if(this.life===0||this.won&&!this.exit)return;
    this.time+=dt;
    this.cueAge-=dt;this.shield=Math.max(0,this.shield-dt);
    const p=this.player, groundBefore=p.grounded, prev=p.x;
    const wasDashing=p.dash>0;
    const action=p.update(dt,dir,pressed,held,dashPressed,this.dashDelay);
    if(p.grounded)this.walk+=Math.abs(prev-p.x);
    if(action){
      sfx.play(action);
      if(action==='dash'){
        this.burst(prev,p.y-32,14,['#ffffff','#a4fffe','#17c8ff','#fffb79'],260,10);
        this.powers.returned=false;
        this.ghostTimer=0;
      }else if(action==='double'){
        this.burst(prev,p.y+6,21,['#ffe18a','#f7f5af','white'],185,165);
        this.doubleAt=this.time;this.doubleX=prev;this.doubleY=p.y+6;
      }else this.burst(prev,p.y+6,10,['#f4ffab','#60ddea','white'],140);
    }
    if(!groundBefore&&p.grounded) {
      sfx.play('land');
      this.burst(p.x,616,10,['#abedff','#75d9f8','#fff'],116);
    } else if(p.grounded&&Math.abs(p.vx)>100&&this.walk-this.lastStep>35){
      this.lastStep=this.walk;this.burst(p.x-15*p.face,616,2,['#caefff','#fffeeb'],90);
    }
    if(p.dash>0){
      this.ghostTimer-=dt;
      if(this.ghostTimer<=0){
        this.ghostTimer=.02;this.ghosts.push({x:p.x,y:p.y,face:p.face,age:0});
      }
    }
    for(const g of this.ghosts)g.age+=dt;
    while(this.ghosts.length && this.ghosts[0].age>.175)this.ghosts.shift();
    for(let i=this.fx.length-1;i>=0;i--){
      const f=this.fx[i];f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=f.g*dt;f.age+=dt;
      if(f.age>=f.life)this.fx.splice(i,1);
    }
    if(this.exit)return;
    this.dashFrame=wasDashing||action==='dash';
    if(this.cleared)this.advance(dt);
    this.encounters(dt,attack,cast,down);
    if(this.won)return;
    if(this.level<0){
      const wave=difficulty(this.time).wave;
      if(this.wave!==wave){
        this.wave=wave;sfx.play('level');
        this.cue='第 '+wave+' 波';this.cueAge=1.22;
      }
    }
    // Include the final movement tick of a dash in its protection window.
    const dashing=wasDashing||action==='dash';
    if(this.boss?.signature){
      signatureContact(this,this.boss,dashing);
      if(this.won||!this.life)return
    }
    advanceMotifs(this,dashing);
    if(!this.life)return;
    this.fieldStep(dashing);
    if(!this.life)return;
    for(const e of this.enemies){
      if(e.dive?.live&&!e.dive.spent&&Math.hypot(e.x-p.x,e.y-p.y+33)<50){
        e.dive.spent=true;this.impact(e,dashing);
        if(!this.life)return;
      }
      if(e.rush>0&&!e.passed&&this.collide(e)){
        e.passed=true;
        this.impact(e,dashing);
        if(!this.life)return;
      }
    }
    for(let i=this.shots.length-1;i>=0;i--){
      const s=this.shots[i];
      s.ttl-=dt;if(s.ttl>0)continue;
      if(!this.flight(s,dt)){this.shots.splice(i,1);continue}
      if(s.x<this.cam-98||s.x>this.cam+1378||s.y< -98||s.y>669){
        this.shots.splice(i,1);continue;
      }
      // Give a visible missile time to leave its source, even at contact range.
      if(s.elapsed>=(this.role&&s.bossShot?.275:.17)&&this.collide(s)){
        this.shots.splice(i,1);
        this.impact(s,dashing);
        if(!this.life)return;
      }
    }
  }
  impact(s,dashing){
    if(!dashing&&this.shield<=0&&this.powers.block(this,s))return;
    if(!this.role&&this.powers.effects[3]&&!dashing&&this.shield<=0){
      this.powers.counter(this,s);
      this.shield=Math.max(this.shield,.55)
    }
    if(this.shield>0||dashing){
      this.burst(s.x,s.y,9,['#acfffb','white','#21cdfc'],190);
      return;
    }
    this.drainHits=0;
    this.life=Math.max(0,this.life-(s.heavy?3:s.bossShot?2:1));this.shield=(s.bossShot?1.14:1.55)+(this.trait==='guard'?.35:0);this.hurtDelay=this.shield;this.lastImpact=this.time;
    kickCamera(this,s.bossShot?5.5:2.6,s.bossShot?.18:.12,s.x<this.player.x?-1:1,false);
    this.burst(this.player.x,this.player.y-36,24,['#ff432b','#fff8b9','#ffbd25','#ff7747'],340,310);
    sfx.play('hit');this.cueAge=0;
  }
}
