// All impulse ages are measured on the combat clock. The camera never writes
// into player, hit test, targeting, or scrolling coordinates.
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
let shakeMode=Number(readLocal('shake',motionPreference.matches?'0':'2'));
if(![0,1,2].includes(shakeMode))shakeMode=2;
const shakeNames=['關閉','輕微','標準'];
function toggleShake(){
  shakeMode=(shakeMode+1)%3;
  saveLocal('shake',shakeMode);
  if(arena)arena.kick=null;
  updateButtons();announce('畫面震動　'+shakeNames[shakeMode]);
}
const steady={x:0,y:0,scale:1};
function kickCamera(a,force,duration,side=1,vertical=true){
  if(!shakeMode)return;
  const old=a.kick;
  if(old&&old.force*Math.max(0,1-(a.time-old.at)/old.duration)**2>=force)return;
  a.kick={at:a.time,force,duration,side,vertical};
}
function cameraView(a){
  const k=a?.kick;
  if(!k||!shakeMode||state!=='play')return steady;
  const t=a.time-k.at,u=t/k.duration;
  if(u<0||u>=1)return steady;
  // One sharp displacement, a counterstroke, then two softer rebounds.
  const amp=k.force*(shakeMode===1?.38:1)*(1-u)**2;
  const up=Math.cos(t*81)*.82+Math.cos(t*122)*.18;
  const across=.29*Math.cos(t*101+.86)+.13*Math.sin(t*58);
  const x=k.side*amp*(k.vertical?across:up),y=amp*(k.vertical?up:across);
  return {x,y,scale:1+amp/(k.vertical?302:530)};
}
function fieldImpact(a,f,age){
  if(f.struck||age<0)return;
  let power,spots=f.spots,tint;
  switch(f.kind){
    case 3:power=spots.length>1?12:10.8;tint='#ff9744';break;
    case 11:power=5.8;tint='#81ffcf';break;
    case 17:power=6.4;tint='#83edff';break;
    case 14:
      if(age<f.hold*.67)return;
      power=4.5;spots=[specialMove(f,age,a.cam).x];tint='#9eefff';break;
    default:return;
  }
  f.struck=true;
  const location=spots[0]-a.cam;
  kickCamera(a,power,f.kind===3?.30:.21,location<640?-1:1);
  for(const x of spots){
    const list=a.groundStrikes||(a.groundStrikes=[]);
    if(list.length>=4)list.shift();
    list.push({x,at:a.time,tint,heavy:f.kind===3});
  }
}
function onContact(a,e,amount){
  const dir=e.x>=a.player.x?1:-1;
  const close=!!a.role,hard=amount>=3;
  const hits=a.contacts||(a.contacts=[]);
  if(hits.length>=8)hits.shift();
  const dx=e.x-a.player.x,dy=e.y-a.player.y+36;
  const inset=Math.min(Math.hypot(dx,dy)*.48,e.phaseAt!=null?21:e.boss?35:13);
  const angle=Math.atan2(dy,dx);
  hits.push({at:a.time,x:e.x-inset*Math.cos(angle),y:e.y-inset*Math.sin(angle),angle,hard,close});
  if(close&&hard)kickCamera(a,amount>=8?3.9:2.35,.122,dir,false);
}
function drawGroundStrikes(a){
  const list=a.groundStrikes;if(!list)return;
  for(const fx of list){
    const age=a.time-fx.at,k=age/.48;
    if(k<0||k>=1)continue;
    const decay=1-k,reach=1-decay**3;
    pen.save();pen.translate(fx.x,619);
    if(!fx.heavy)pen.scale(.77,.74);
    pen.globalAlpha=decay**1.6;
    pen.save();pen.scale(1,.45);
    halo(0,-6,175*decay+14,fx.tint+'ca');pen.restore();
    if(k<.42){
      pen.globalAlpha=(1-k/.42)*.93;
      oval(0,-5,103+83*reach,9*decay,'#fff6ce');
    }
    // Low ground fractures, dust and hot stone stay below the attack lane.
    for(const d of [-1,1]){
      pen.save();pen.scale(d,1);
      pen.globalAlpha=.93*decay;
      pen.save();pen.scale(.75+.60*reach,1);
      path('M0 2 L12 8 L38 5 L61 15 L72 10 L104 17 L79 11 L63 19 L38 10 L9 13 Z','#260f24');
      path('M5 3 L15 8 L38 6 L61 16 L71 11 L99 16',null,fx.tint,1.45);
      pen.restore();
      pen.save();pen.translate(56+181*reach,-4-11*reach);pen.scale(1,.37+.89*k);
      path('M-139 8 Q-45 13 -26 -16 L-34 -3 Q14 -17 25 -49 Q26 -12 -4 8Z',fx.tint+'78');
      path('M-120 9 Q-18 13 16 -24 Q-8 12 -64 12Z','#fffbcd');
      pen.restore();
      for(let i=0;i<12;i++){
        const r=(i*47+(d+1)*13)%17/17,fly=k*(1+.38*r);
        if(fly>=1)continue;
        const x=30+(i%4)*20+reach*(60+127*r);
        const y=-(7+4*fly*(1-fly)*(22+((i*11+5*d+31)%19)*4.1));
        const size=(.36+r*.7)*(1-fly*.66);
        pen.save();pen.translate(x,y);pen.rotate(i+fly*(5+i*.52));pen.scale(size,size);
        if(i%3){
          path('M-9 -2 L2 -3 L8 0 L0 2Z',fx.tint);
          path('M-6 -1 L6 0 L0 1Z','#fff5c9');
        }else{
          path('M-7 0 L-2 -8 L8 -4 L5 5 L-4 4Z','#452030','#140e20',1.4);
          path('M-7 0 L-2 -8 L8 -4 L-2 -4Z',fx.tint);
        }
        pen.restore();
      }
      pen.restore();
    }
    pen.restore();
  }
}
function drawContact(a){
  if(!a.contacts)return;
  for(const fx of a.contacts){
    const k=(a.time-fx.at)/(fx.hard?.19:.13);
    if(k<0||k>=1)continue;
    const decay=1-k,look=skins[skin].id;
    const frog=look===7||look===8;
    const color=frog?'#6affe1':look===3?'#ff9935':look===6?'#9eeaff':look===5?'#d0a6ff':fx.hard?'#ffc775':'#a2e9ff';
    const size=fx.hard?1.18:fx.close?.84:.64;
    pen.save();pen.translate(fx.x,fx.y);pen.rotate(fx.angle-.42);pen.scale(size,size);
    pen.globalAlpha=decay*decay;halo(0,0,60,color+'c4');
    pen.globalAlpha=decay;
    if(frog){
      const r=7+32*k;
      oval(0,0,r,r,null,fx.hard?'#ffe88c':'#adfff7',2.3)
    }
    for(let i=0;i<6;i++){
      pen.rotate(TAU/6);
      pen.save();pen.translate(5+29*k,0);pen.scale((i%3===2?1.3:.7)*decay,decay);
      if(look===8&&i%2===0)driftingLeaf(0,0,.32*k,1.16);
      else if(frog)printPart('dewSplash',dewSplash,-8,-9,56,18,2);
      else printPart('contact'+color,()=>strikePetal(color),-8,-9,56,18,2);
      pen.restore();
    }
    if(look===3){
      for(let d of [-1,1]){
        pen.save();pen.translate(9+35*k,d*24*k);pen.rotate(1.7+d*.8);
        foxWisp(0,0,0,.74*decay);pen.restore()
      }
    }else if(look===6){
      pen.rotate(-.68);pen.save();pen.scale(.48+k,decay);
      path('M-92 0L-9 -4L97 0L8 4Z',ice,color,1.6);
      path('M-38 -8L72 -5L16 -1Z',gold);pen.restore()
    }else if(look===5){
      pen.rotate(k*2);
      for(let i=0;i<4;i++){
        pen.rotate(TAU/4);
        path('M3 3L8 -9L56 -5L24 -3L38 3L15 8Z','#ba93ffcb');
        path('M12 0L41 -5L25 0L16 6Z',ice)
      }
    }
    glint(0,0,8*decay,ice);
    pen.restore();
  }
}
function hurtOverlay(a){
  const hit=a.time-a.lastImpact,critical=a.life===1;
  if(hit>=.24&&!critical)return;
  const strength=clamp(1-hit/.24,0,1);
  const pulse=motionPreference.matches?.68:.65+.16*Math.cos(5*a.time);
  const opacity=Math.max(strength,critical?pulse:0);
  pen.save();
  if(strength>0){
    pen.globalAlpha=.19*strength*strength;
    box(0,0,1280,642,'#ff7549');
  }
  pen.globalAlpha=opacity;
  for(const sign of [-1,1]){
    pen.save();pen.translate(sign<0?1280:0,sign<0?642:0);pen.scale(sign,sign);
    const g=pen.createLinearGradient(0,0,103,0);
    g.addColorStop(0,'#f91828c2');g.addColorStop(.33,'#d706284b');g.addColorStop(1,'#e3192200');
    box(0,0,103,642,g);
    box(0,0,1280,68,grad(0,68,'#ff1c339c','#ba021622','#de112300'));
    box(0,0,1280,3,'#ff6e62');box(0,0,3,642,'#ff6e62');
    pen.restore();
  }
  pen.restore();
}
