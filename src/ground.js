// Feet, hoofbeats and landings use the displacement of the actual fighter.
const floorHeight=l=>l===0?526:l===3?552:l===5?501:0;
function groundPace(a,e,dt){
  const y=floorHeight(e.variant),dx=a.player.x-e.x;
  e.y=Math.min(y,e.y+dt*930);
  if(e.windup>0||e.y<y)return;
  if(!(e.walkUntil>e.age)){
    const d=dx<0?-1:1;
    const reach=e.variant===3?65:e.variant===0?102:138;
    e.runTo=clamp(a.player.x+(Math.abs(dx)<185?-d*330:d*reach),a.cam+102,a.cam+1178);
    e.walkUntil=e.age+(e.variant===3?1.18:1.69)
  }
  const v=e.variant===3?501:e.variant===0?340:299;
  const step=clamp(e.runTo-e.x,-dt*v,dt*v);
  if(Math.abs(step)>1)e.face=Math.sign(step);
  e.x+=step
}
function trackFeet(a,e,dt){
  const floor=floorHeight(e.variant);
  if(!floor)return;
  const airborne=e.y<floor-4,dx=e.x-(e.lastFootX??e.x);
  e.lastFootX=e.x;
  const stride=e.variant===5?106:151;
  const old=e.stride||0;
  e.stride=old+(airborne?0:Math.abs(dx)/stride);
  e.gait=clamp((e.gait||0)+dt*(Math.abs(dx)>dt*38?13:-9),0,1);
  const impact=e.wasAir&&!airborne;
  if(!airborne&&(impact||Math.floor(old*2)!==Math.floor(e.stride*2))){
    a.burst(e.x-24*e.face,616,impact?10:3,e.variant===3?['#d7ffff','#8fecff']:['#dfba85','#fff8c3'],impact?148:58,200);
    if(impact)kickCamera(a,2.55,.14,e.face)
  }
  e.wasAir=airborne
}

// The two sentinels share the remaining health bar and a single attack
// schedule. Both have real hurtboxes, but a sweep never deals damage twice.
function callTwin(a,e){
  const side=e.x>a.cam+640?-1:1;
  a.shots.length=a.motifs.length=0;a.field=null;
  e.windup=e.frozen=0;e.until=0;
  const other=a.addEnemy('boss');
  other.wingman=true;other.phase=2;other.hp=e.hp;other.maxHp=e.maxHp;
  other.x=a.cam+640+side*543;other.face=-side;
  e.signature={type:'tandem',t:0,side,round:0,origin:e.x};
  kickCamera(a,5,.22,side);
  a.burst(other.x,582,24,['#e1ffff','#7dcaff','#ffffff'],337,160)
}
function twinStep(a,e,m){
  const other=a.enemies.find(b=>b.wingman);
  if(!other)return;
  const first=m.round%2===0,lead=first?e:other,leap=first?other:e;
  const d=first?m.side:-m.side,mid=a.cam+640;
  const start=mid-d*543,end=mid+d*543,t=m.t;
  const k=(at,len)=>clamp((t-at)/len,0,1);
  const slide=(from,to,q)=>from+(to-from)*q;
  const floor=floorHeight(5);
  // A low thrust hands the turn to a vault. The landing position locks
  // while the player is still evading the first guard.
  const launch=first?1.34:1.15,up=launch+.65,down=up+.76;
  const cross=down+(first?1.23:1.05);
  const l=k(launch,.66),jump=k(up,.76),u=k(cross,.67),v=k(cross+(first?.13:.35),.67);
  for(const g of [lead,leap]){
    g.windup=0;g.attack=null;g.y=floor;
  }
  const runup=!m.round?slide(m.origin,start,k(0,.75)):start;
  lead.x=slide(runup,end-d*128,l)+128*d*k(up+.2,.41);
  lead.face=t<launch+.82?d:-d;
  leap.face=-d;leap.x=end;
  if(t>=up-.46&&m.mark==null){
    m.mark=clamp(a.player.x,a.cam+92,a.cam+1188);sfx.play('warn')
  }
  if(m.mark!=null){
    leap.x=slide(end,m.mark,jump);
    leap.y-=4*jump*(1-jump)*302;
    if(t>down){
      if(!m.landed){m.landed=true;kickCamera(a,5,.18,-d);sfx.play('strike')}
      leap.x=slide(m.mark,start,k(down+.16,.59));
    }
    if(t>down+.66)leap.face=d;
  }
  if(t>=cross){
    lead.x=slide(end,start,u);
    leap.x=slide(start,end,v)
  }
  const commit=(g,at,span,kind,sign)=>{
    const age=t-at;
    if(age<-.58||age>=span)return;
    g.attack=kind;g.attackAge=age;g.face=sign;
    if(age<0){g.windup=-age;return}
    if(g.stroke!==at){
      g.stroke=at;g.spent=false;sfx.play(kind==='land'?'strike':'dash')
    }
  };
  commit(lead,launch,.66,'thrust',d);
  commit(leap,down,.16,'land',-d);
  commit(lead,cross,.67,'cross',-d);
  commit(leap,cross+(first?.13:.35),.67,'cross',d);
  if(t>cross+1.52){
    m.round++;m.t=0;m.mark=null;m.landed=false;
    lead.stroke=leap.stroke=null
  }
}
function twinContact(a,dashing){
  const p=a.player;
  for(const g of a.enemies){
    if(!g.attack||g.attackAge<0||g.spent)continue;
    const slam=g.attack==='land',dx=(p.x-g.x)*g.face;
    if(slam?Math.abs(dx)>94||p.y<472:dx< -47||dx>145||p.y<520)continue;
    g.spent=true;
    a.impact({x:g.x,y:g.y,caster:g.id,bossShot:true,heavy:slam},dashing);
    if(!a.life||a.won)return
  }
}
