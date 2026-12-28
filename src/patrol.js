// Each region teaches two moves. A single geometry function drives both
// the visible hazard and contact, including return trips and delayed blooms.
const schools=[
 [['樹芽','root'],['松果','drop']],
 [['花蝶','petal'],['花苞','bloom']],
 [['火蜥','fire'],['火卵','ember']],
 [['雪狼','fang'],['冰鳥','leap']],
 [['海螺','tide'],['水母','spout']],
 [['盾兵','spear'],['劍靈','sword']],
 [['風鈴草','gust'],['木槌','bell']],
 [['星核','expand'],['月輪','contract']],
 [['日珥','flare'],['日晷','ray']]
];
function sendMotif(a,e,which,wait=0){
  const l=e.variant,form=schools[l][which][1],p=a.player;
  const wind=e.boss?(e.phase===2?.32:.41):.49;
  a.motifs.push({id:e.id,l,form,boss:e.boss,start:a.time+wait,wind,age:-wind-wait,spent:false});
  if(!wait)e.windup=Math.max(e.windup,wind);
}
// Three consecutive close hits provoke a counter. Its centre follows the
// wind-up, then locks in place to let the player step or dash out.
function counterClose(a,e){
  if(a.pair||a.field||e.frozen>0||a.rising||a.time<(e.replyAt||0))return;
  if(Math.hypot(e.x-a.player.x,e.y-a.player.y+34)>205)return;
  e.closeHits=(a.time-e.closeTime<1.12?e.closeHits:0)+1;
  e.closeTime=a.time;
  if(e.closeHits<3)return;
  e.closeHits=0;e.replyAt=a.time+2.65;
  const wind=.68;
  a.motifs.push({id:e.id,l:e.variant,form:'reply',boss:true,start:a.time,wind,age:-wind,
    spent:false,x:e.x,y:e.y,dir:1,frame:{x:e.x,y:e.y,r:188,safe:true}})
}
function motifFrame(h,t){
  const x=h.x,y=h.y,d=h.dir,v=h.boss?1.16:1;
  const clamp1=n=>clamp(n,0,1);
  // Projectiles always leave the visible caster. Ground waves descend
  // to the floor before travelling along it.
  const line=(speed,target,hh,ww,form)=>{
    const u=clamp1(t/.24),dx=d*speed*v*t;
    return {x:x+dx,y:y+(target-y)*u,w:ww,h:hh,shape:form}
  };
  const spot=(life,span,w,height,shape)=>{
    const u=clamp1(t/life);
    return {x:x+(h.tx-x)*u,y:y+(590-y)*u-122*Math.sin(u*Math.PI),
      w:u<1?14:w,h:u<1?15:height,shape:u<1?'seed':shape,end:t>life+span}
  };
  switch(h.form){
    case 'reply':return {x,y,w:176,h:176,shape:'reply',end:t>.135};
    case 'root':return line(394,570,51,30,'root');
    case 'drop':return spot(.77,.23,72,63,'root');
    case 'petal':{
      const u=t/1.55;
      return {x:x+(h.tx-x+69*d)*Math.sin(Math.PI*u),y:y+(h.ty-y)*Math.sin(Math.PI*u)+52*Math.sin(2*Math.PI*u),w:26,h:20,shape:'petal',end:u>1}
    }
    case 'bloom':{
      const u=clamp1(t/.62),r=15+61*clamp1((t-.62)/.16);
      return {x:x+(h.tx-x)*u,y:y+(h.ty-y)*u,w:r,h:r,shape:'bloom',end:t>.98}
    }
    case 'fire':return line(503,590,26,59,'fire');
    case 'ember':return spot(.66,.38,55,45,'fire');
    case 'fang':return line(609,581,31,57,'fang');
    case 'leap':{
      const u=clamp1(t/.86);
      return {x:x+(h.tx-x+d*93)*u,y:y+(582-y)*u-119*Math.sin(u*Math.PI),w:41,h:30,shape:'fang',end:t>.96}
    }
    case 'tide':return line(356,572,49,69,'tide');
    case 'spout':{
      const f=line(302,580,40,39,'spout');
      f.h+=Math.sin(Math.min(1,t*.86)*Math.PI)*72;
      f.y-=f.h-40;return f
    }
    case 'spear':return line(595,h.ty,19,76,'spear');
    case 'sword':return spot(.75,.29,32,116,'sword');
    case 'gust':{
      const f=line(456,h.ty,34,26,'gust');f.y+=55*Math.sin(t*6);return f
    }
    case 'bell':return spot(.84,.27,113,45,'bell');
    case 'contract':case 'expand':{
      const expand=h.form==='expand',u=t/(expand?1.3:1.53);
      // A contracting orbit grows harmlessly before the bright return.
      const growth=expand?u:u<.38?u/.38:(1-u)/.62;
      return {x,y,r:Math.max(1,447*growth),shape:'orbit',safe:!expand&&u<.38,end:u>=1}
    }
    case 'flare':return line(407,559,61,35,'flare');
    case 'ray':{
      const angle=h.aim+d*(t-.57)*1.42;
      return {x:x+168*Math.cos(angle),y:y+168*Math.sin(angle),angle,w:168,h:17,shape:'ray',end:t>1.2}
    }
  }
}
function motifHits(f,p){
  const dx=p.x-f.x,dy=p.y-34-f.y;
  if(f.safe||f.end)return false;
  if(f.r)return Math.abs(Math.hypot(dx,dy)-f.r)<22;
  const c=Math.cos(f.angle||0),s=Math.sin(f.angle||0);
  return ((dx*c+dy*s)/(f.w+13))**2+((dy*c-dx*s)/(f.h+24))**2<1
}
function advanceMotifs(a,dashing){
  for(let j=a.motifs.length-1;j>=0;j--){
    const h=a.motifs[j];
    if(!h)continue;
    const owner=a.enemies.find(e=>e.id===h.id);
    const age=h.age=a.time-h.start-h.wind;
    if(!owner||owner.frozen>0||a.rising){a.motifs.splice(j,1);continue}
    if(age<0){
      if(h.form==='reply'&&age<-.27){
        h.x=h.frame.x=owner.x;h.y=h.frame.y=owner.y;
      }
      if(h.form!=='reply'&&age>=-h.wind)owner.windup=Math.max(owner.windup,-age);
      continue;
    }
    if(!h.frame){
      h.x=owner.x;h.y=owner.y;h.tx=a.player.x;h.ty=a.player.y-34;
      h.dir=h.tx<h.x?-1:1;h.aim=Math.atan2(h.ty-h.y,h.tx-h.x);
      if(!owner.boss&&(h.form==='fang'||h.form==='spear')){
        const to=clamp(h.tx+h.dir*116,a.cam+80,a.cam+1200);
        owner.lunge={at:a.time,from:h.x,to,y:h.y,side:h.dir,span:.14+Math.abs(to-h.x)/675};
        h.lunge=true;
      }
    }
    const f=h.frame=h.lunge?{x:owner.x+h.dir*31,y:owner.y,w:43,h:24,shape:h.form,end:!owner.lunge}:motifFrame(h,age);
    if(f.end||age>3.7||f.x<a.cam-115||f.x>a.cam+1395){a.motifs.splice(j,1);continue}
    if(!h.spent&&(age>=(a.role&&h.boss?.275:.19)||h.form==='reply')&&motifHits(f,a.player)){
      h.spent=true;
      a.impact({x:f.x,y:f.y,bossShot:h.boss,heavy:h.form==='reply',caster:h.id},dashing);
      if(!a.life)return
    }
  }
}
function drawMotifs(a){
  for(const h of a.motifs){
    if(h.frame)wildInk.draw(h,h.frame);
    else wildInk.charge(a,h)
  }
}
