// Six solo encounters. A turn owns its arena effects, never a global timer.
// All predicates below are shared with the artwork and use world coordinates.
// Let each low sweep announce itself for a full second after the previous
// note has faded (.23 s). Upper notes retain their faster response.
const pealWind=high=>high?.55:1;
// Avoid a one-tick drift at beat boundaries after accumulating fixed steps.
const pealLeft=m=>Math.round((m.score[m.index][0]-m.t)*1e6)/1e6;
const pealHit=.16,kilnHit=.32,kilnLock=.65;
function kilnLead(m){return (m.wave+1)*m.period-m.t}
function kilnProgress(m){return clamp(1-kilnLead(m)/(m.period-(m.wave?.39:0)),0,1)}
function openRite(a,e,n,init){
  const l=e.variant,h=e.phase===2,p=a.player,d=p.x<a.cam+640?1:-1;
  const begin=(type,props)=>init(type,{world:true,cool:0,...props});
  if(l===0&&n%4===0){
    begin('grove',{buds:[],foot:p.x,count:h?5:4,beat:h?.74:.88,grow:h?.58:.68});
  }else if(l===2&&(h?n%5===1:n%4===0)){
    begin('kiln',{heat:0,hotAt:-1,hitAt:-1,wave:0,period:h?2.02:2.32});
  }else if(l===4&&n%4===0){
    const max=h?1.54:1.83;
    begin('tide',{air:max,max,dir:d,span:h?6.7:5.85});
  }else if(l===6&&n%4===0){
    // Each tuple gives an impact time and whether the upper lane rings.
    const score=h?[[1.03,0],[2.30,0],[3.43,1],[4.70,0],[5.58,1]]:
      n%8?[[1.07,1],[2.34,0],[3.61,0],[4.42,1]]:[[1.12,0],[2.04,1],[3.31,0],[4.19,1]];
    begin('peal',{score,index:0});
  }else if(l===7&&n%4===0){
    begin('mirror',{round:0,period:h?1.74:2.16,dir:d,flipped:false});
  }else if(l===8&&n%4===0){
    const x=a.cam+clamp(p.x-a.cam+d*136,172,1108);
    begin('eclipse',{x,from:x,to:a.cam+(d===1?1088:192),dir:d,
      width:h?100:126,travel:Math.abs(x-a.cam-(d===1?1088:192))/(h?390:339)});
  }else return false;
  return true
}
function heatStrike(m){
  if(m.sealed||m.t-m.hitAt<.15)return;
  m.heat=Math.min(3,m.heat+1);
  m.hotAt=m.hitAt=m.t
}
function heatHeight(m){return 79+54*m.heat}
function seaLevel(m){
  return 638-clamp(m.t/.89,0,1)*clamp((m.span-m.t)/.55,0,1)*
    ((m.hard?317:297)+11*Math.sin(m.t*3.2))
}
function drift(m){return m.dir*(m.hard?165:116)*Math.sin(m.t*2.64)}
function airAt(p){return p.y-62}
function jellyX(a,m){
  return a.cam+640+404*Math.sin(m.dir*(m.t*1.19-.44))
}
function eclipseStep(m){
  const t=m.t,travel=m.travel;
  // Hold the moving penumbra, get out for totality, then catch the retreat.
  const mark=1.04+travel,exit=mark+.78,returnAt=exit+.34;
  if(t<mark)return {x:m.from+(m.to-m.from)*clamp((t-1.04)/travel,0,1),w:m.width,
    outside:true,live:t>=1.04,q:clamp(t/1.04,0,1)};
  if(t<returnAt)return {x:m.to,w:205,outside:false,live:t>=exit,q:clamp((t-mark)/.78,0,1)};
  const z=t-returnAt,x=m.to-314*m.dir;
  return {x:x-m.dir*clamp((z-.85)/1.2,0,1)*400,w:m.width,outside:true,
    live:z>=.85,q:clamp(z/.85,0,1),done:z>2.05}
}
function tickRite(a,e,m,dt){
  const t=m.t,p=a.player;
  m.cool=Math.max(0,m.cool-dt);
  const follow=(x,y)=>{
    if(e.frozen>0)return;
    e.x+=clamp(a.cam+x-e.x,-dt*482,dt*482);
    e.y+=clamp(y-e.y,-dt*312,dt*312);
    e.face=p.x<e.x?-1:1
  };
  if(m.type==='grove'){
    if(!e.frozen){
      const dx=clamp(a.cam+640+398*Math.cos(1.34*t)-e.x,-dt*488,dt*488);
      e.x+=dx;e.y=floorHeight(0);if(Math.abs(dx)>.3)e.face=Math.sign(dx)
    }
    if(p.grounded)m.foot=p.x;
    if(m.buds.length<m.count&&t>=.19+m.buds.length*m.beat){
      // Airborne movement cannot plant a fresh patch. An early jump can
      // concentrate several seeds in the same strip of soil.
      const x=a.cam+clamp(m.foot-a.cam,82,1198);
      m.buds.push({x,at:t+m.grow});sfx.play('warn')
    }
    for(const b of m.buds)if(!b.up&&b.at<=t){
      b.up=true;a.burst(b.x,601,11,['#ceff7a','#3ad486'],179);sfx.play('roots')
    }
    if(t>m.count*m.beat+m.grow+.42)endSignature(e,.36)
  }else if(m.type==='kiln'){
    follow(640+(m.hard?126:273)*Math.sin(t*1.57),m.hard?391:413+61*Math.sin(2*t));
    const age=-kilnLead(m);
    if(!m.sealed&&age<-kilnLock&&m.heat>0&&t-m.hotAt>.54){
      m.heat--;m.hotAt=t-.34
    }
    if(age>=-kilnLock&&!m.sealed){m.sealed=true;sfx.play('warn')}
    if(age>=0&&!m.fired){
      m.fired=true;sfx.play('breath');kickCamera(a,6,.23)
    }
    if(age>=.39){
      if(!m.hard||m.wave)endSignature(e,.42);
      else{m.wave++;m.sealed=m.fired=false;m.heat=0;m.hitAt=m.hotAt=-1}
    }
  }else if(m.type==='tide'){
    follow(640+367*Math.sin(t*1.14),381+91*Math.cos(2.19*t));
    const y=seaLevel(m);
    if(airAt(p)<=y){
      if(m.air<m.max*.77)a.burst(p.x,airAt(p),9,['#d3fff6','#60ffe9'],136,90);
      m.air=m.max
    }else{
      m.air=Math.max(0,m.air-dt);
      if(!p.dash)p.x=clamp(p.x+drift(m)*dt,p.minX,p.maxX)
    }
    if(t>m.span)endSignature(e,.27)
  }else if(m.type==='peal'){
    follow(640+302*Math.cos(t*1.44),378+98*Math.sin(t*2.24));
    const high=m.score[m.index][1],left=pealLeft(m);
    if(left<=pealWind(high)&&!m.cued){m.cued=true;sfx.play(high?'frost':'warn')}
    if(left<=0&&!m.rung){
      m.rung=true;sfx.play(high?'starfall':'strike');
      kickCamera(a,high?2.4:4.1,.12)
    }
    if(left<-.23){
      m.rung=m.cued=false;
      if(++m.index>=m.score.length)endSignature(e,.34)
    }
  }else if(m.type==='mirror'){
    follow(640+253*Math.sin(t*1.53),366+77*Math.cos(t*2.16));
    const age=t-m.period*(m.round+1);
    if(age>=-1.09&&!m.armed){
      // Mark where inertia will put the player if they keep still.
      m.armed=true;m.dir=p.x<a.cam+640?1:-1;sfx.play('warn')
    }
    if(age>=0&&!m.flipped){
      m.flipped=true;
      const prev=p.x;
      if(!p.dash&&!a.dashFrame)p.x=a.cam*2+1280-p.x;
      a.burst(prev,p.y-36,14,['#c38cff','#ebedff'],185,120);
      a.burst(p.x,p.y-36,14,['#87eaff','#ecfdff'],206,110);
      sfx.play('dash')
    }
    if(age>.54){
      if(++m.round===(m.hard?3:2))endSignature(e,.32);
      else m.flipped=m.armed=false
    }
  }else{
    const band=eclipseStep(m);
    follow(clamp(band.x-a.cam,194,1086),354+93*Math.sin(t*2.45));
    if(band.live&&!m.lit){kickCamera(a,3.6,.16);sfx.play('breath')}
    if(!band.live&&m.lit)sfx.play('warn');
    m.lit=band.live;
    if(band.done)endSignature(e,.32)
  }
}
function riteContact(a,e,m,dashing){
  const p=a.player,t=m.t,x=p.x,y=p.y;
  if(m.cool>0)return;
  let hit=false,heavy=false;
  switch(m.type){
    case 'grove':
      hit=y>506&&m.buds.some(b=>b.up&&Math.abs(x-b.x)<82);break;
    case 'kiln':
      hit=m.fired&&-kilnLead(m)<kilnHit&&y>620-heatHeight(m);heavy=true;break;
    case 'tide':
      if(m.air<=0){m.air=m.max;hit=true;dashing=false}
      else hit=t>.95&&t<m.span-.5&&Math.hypot(x-jellyX(a,m),y-34-seaLevel(m))<51;
      break;
    case 'peal':{
      const high=m.score[m.index][1],left=pealLeft(m);
      hit=left<=0&&left>-pealHit&&(high?y-34<498:y>492);
      heavy=m.index===m.score.length-1;break
    }
    case 'mirror':{
      const age=t-(m.round+1)*m.period;
      hit=age>.17&&age<.51&&(x-a.cam-640)*m.dir>=0;heavy=true;break
    }
    case 'eclipse':{
      const b=eclipseStep(m);
      hit=b.live&&(Math.abs(x-b.x)>b.w)===b.outside;heavy=true;break
    }
  }
  // A sustained patch cannot be negated by starting a dash on its first
  // frame. The player must clear it, take cover, parry or get airborne.
  if(hit&&!dashing&&a.shield<=0){
    m.cool=.40;
    a.impact({x,y:y-36,bossShot:true,heavy,caster:e.id},false)
  }
}
