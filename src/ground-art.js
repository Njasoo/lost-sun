// Fixed pieces are baked once. Joint transforms follow actual travel, so
// the resting poses don't run in place while a telegraph or freeze plays.
function limb(x,y,tx,ty,len,draw){
  const dx=tx-x,dy=ty-y;
  pen.save();pen.translate(x,y);pen.rotate(-Math.atan2(dx,dy));
  pen.scale(1,Math.hypot(dx,dy)/len);
  draw();pen.restore()
}
function drawBeast(e,charge,blink){
  const wolf=e.variant===3,air=e.wasAir,gait=e.gait||0,t=e.age;
  const pulse=(e.stride||0)*TAU,dy=620-floorHeight(e.variant);
  const bob=air?-5:Math.sin(t*3.2)*1.7-Math.abs(Math.sin(pulse))*gait*5+charge*4;
  const dark=wolf?'#122745':'#073238',light=wolf?'#daffff':'#92ffcb';
  const fur=wolf?'#83b7dc':'#228577',line='#071829',key=wolf?'snow':'moss';
  const foot=(fore,near)=>{
    const phase=pulse+(fore===near?0:Math.PI)+(fore?.27:0);
    const x=fore?28:-69,y=dy-(wolf?62:82)+bob;
    const plant=air?(fore?34:-22):Math.cos(phase)*32*gait;
    const toe=x+plant+(fore?8:-4)+(near?8:-9);
    const heel=dy-(air?17:Math.max(0,Math.sin(phase))*gait*24);
    const knee=x+(fore?-9:15)+plant*.48,ky=y+(heel-y)*.47;
    pen.save();if(!near)pen.globalAlpha*=.84;
    limb(x,y,knee,ky,38,()=>{
      path('M-15 -9Q-22 7 -8 39L4 44L16 2L11 -11Z',grad(-8,41,fur,dark),line,2.3);
      path('M-11 -1L-6 25L6 9L2 24L13 1',null,light,1.35)
    });
    limb(knee,ky,toe,heel-4,36,()=>{
      path('M-9 -3L0 -10L9 -2L5 29L8 37L-6 39L-9 17Z',grad(-6,39,light,fur,dark),line,2);
      path('M-8 4L1 12L9 1L6 10L0 16L-7 10Z','#fedc95',line,1.1)
    });
    pen.translate(toe,heel);
    path(wolf?'M-10 0Q-12 -16 0 -14Q16 -15 19 0ZM5 -8L8 0M12 -7L16 -1':'M-9 0L-4 -12L6 -11L12 0ZM-2 -7L-1 -1',dark,line,2.4);
    path('M-7 -2L9 -2',null,light,1.6);pen.restore()
  };
  pen.save();pen.scale(e.face,1);
  foot(false,false);foot(true,false);
  pen.save();pen.translate(-84,dy-(wolf?59:89)+bob);pen.rotate(.16*Math.sin(6*t)-.13*gait);
  if(!wolf)pen.scale(.53,.68);
  printPart(key+'Plume',()=>{
    path('M15 4C-35 20 -60 -1 -94 -58Q-68 -44 -48 -42L-66 -57Q-9 -56 6 -22L-1 -39L27 -10Z',grad(-57,9,light,fur,dark),line,2.6);
    path('M-90 -54Q-46 -21 -24 -28L-46 -37Q-24 -38 0 -15Q-57 -25 -18 0Q-65 -20 -90 -54Z',light);
    path('M-70 -43L-34 -27L-53 -31M-16 -17L-29 -14L-5 -11',null,ice,1.3)
  },-99,-65,134,89);pen.restore();
  pen.save();pen.translate(0,dy-(wolf?66:92)+bob);
  printPart(key+'Flank',()=>{
    path('M-95 -4Q-87 -43 -43 -31Q-4 -36 27 -28L51 -61L59 9L38 32L18 17Q-4 15 -22 8Q-53 7 -67 30L-89 13Z',grad(-36,29,fur,dark,'#0c1b2d'),line,2.6);
    path('M-86 6Q-74 -25 -47 -10L-58 -2L-46 -5L-62 14L-59 2L-74 11L-69 -1Z',fur);
    path('M-84 -12Q-76 -34 -39 -26L1 -27L-22 -21L-10 -18L-54 -22L-43 -16Z',light);
    for(let j=0;j<3;j++){
      pen.save();pen.translate(-40+j*19,-19);
      path('M-8 0L-3 19L2 26L9 -4L1 2Z',grad(-2,26,light,fur,dark),line,1.8);
      path('M-5 5L2 16L8 2',null,'#ffdf95',1.6);pen.restore()
    }
  },-100,-67,166,107);pen.restore();
  foot(false,true);foot(true,true);
  pen.translate(wolf?52:48,(wolf?-7:-17)+bob);
  pen.rotate((air?-.095:0)+.032*gait*Math.sin(pulse));
  if(wolf){
    pen.scale(.63,.63);
    drawElder(3,0,0,1,t,charge,blink,1)
  }else{
    pen.scale(.81,.81);
    drawGuardian(0,0,0,1,t,charge,blink)
  }
  pen.restore()
}
function drawSentinel(e,charge,blink){
  const blue=e.wingman,col=blue?'#9fefff':'#ffe695',dark=blue?'#24427e':'#824324';
  const trail=blue?'#3ccdff':'#ff813e',edge='#0c1125',t=e.age,air=e.wasAir;
  const gait=e.gait||0,cycle=(e.stride||0)*TAU;
  const thrust=e.attack&&e.attackAge>=0&&e.attack!=='land';
  const lean=thrust?-.26:-gait*.1+charge*.09;
  const bob=charge*6+Math.cos(3.7*t)*1.6-Math.abs(Math.sin(cycle))*gait*5;
  const key=blue?'silver':'brass';
  pen.save();pen.scale(e.face,1);
  pen.save();pen.translate(-19,bob-4);pen.rotate(.23*gait+(air?.47:0)+.08*Math.sin(t*6));
  printPart(key+'Train',()=>{
    path('M5 -9Q-37 -4 -70 38L-111 49L-89 54L-134 91L-76 79L-90 95L-41 84L1 49Z',grad(-10,93,trail,dark,edge),edge,3);
    path('M-5 1Q-39 10 -60 44L-92 51L-64 50L-111 82L-48 58L-69 79L-22 46Z',dark);
    path('M-3 4L-59 50L-81 52M-111 82L-46 57L-62 75L-27 55',null,col,1.6)
  },-140,-16,152,120);pen.restore();
  for(const dir of [-1,1]){
    const phase=cycle+(dir<0?Math.PI:0),stance=(thrust?47:29)*dir;
    const toe=air?dir*42:stance+Math.cos(phase)*gait*26;
    const heel=119-(air?(dir>0?6:44):Math.max(0,Math.sin(phase))*26*gait);
    const knee=toe*.65+18,h=heel*.66+bob;
    limb(dir*16,26+bob,knee,h,44,()=>{
      path('M-16 -3L-14 41L5 51L13 37L19 4Z',grad(-4,48,dark,edge),edge,2.5)
    });
    limb(knee,h,toe,heel-5,38,()=>{
      path('M-13 -6L-1 -15L15 -6L11 8L5 35L-10 37L-16 7Z',grad(-15,37,col,dark,edge),edge,2.2);
      path('M-12 -4L0 11L13 -6L3 20L0 31L-3 16Z',col,edge,1.4)
    });
    pen.save();pen.translate(toe,heel);
    path('M-12 0L-13 -13L3 -17L24 -5L25 0Z',edge,dark,2);
    path('M-12 -2H22L5 -12L12 -4Z',col);pen.restore()
  }
  pen.translate(0,bob);pen.rotate(lean);
  pen.save();pen.translate(-13,-26);
  pen.rotate(.24*Math.sin(t*5)-.21*gait);
  path('M18 -14Q-18 -75 -94 -28L-115 -30L-83 -10Q-42 -40 8 4Z',grad(-51,5,col,trail,dark),edge,2.3);
  path('M2 -18Q-36 -57 -93 -23',null,col,2.6);pen.restore();
  drawElder.plate(t,blue);
  if(blink>0)halo(0,14,82,'#fffbd1cc');
  pen.save();pen.translate(41,thrust?43:30);
  pen.rotate(air?1.02:thrust?-lean+.06:e.attack==='land'?1.32:-.72+.12*Math.sin(t*4)-.47*charge);
  if(e.attackAge>=0&&e.attack)halo(75,0,79,trail+'bf');
  printPart(key+'Pike',()=>{
    path('M-113 0L-96 -7L-90 -3H41L53 -9L74 0L52 9L39 3H-91L-96 7Z',grad(-8,8,col,dark,col),edge,1.7);
    path(blue?'M44 0L22 -19Q78 -7 116 -37Q105 7 47 15L21 25Z':'M30 -22L72 -7L115 0L72 7L30 22L47 0Z',grad(-27,22,ice,col,dark,col),edge,2.5);
    path(blue?'M33 -15Q84 -8 111 -32L51 0L46 12Z':'M36 -17L64 -4L107 0L58 1L40 13L55 1Z',ice);
    gemInlay(52,0,8,trail,col);
    for(let j=0;j<5;j++)box(-28+j*6,-4,3,8,col)
  },-118,-41,241,72);
  oval(0,0,12,11,edge,col,2);gemInlay(1,-1,7,trail,col);pen.restore();
  if(!blue&&!e.attack&&e.signature?.type!=='guard'){
    pen.save();pen.translate(-38,26);pen.scale(.47,.47);shieldFace();pen.restore()
  }
  pen.restore()
}
function drawGroundBoss(e,charge,blink){
  const rise=Math.max(0,floorHeight(e.variant)-e.y);
  oval(0,620-e.y,Math.max(23,83-rise*.16),8,'#041428a3');
  if(e.variant===5)drawSentinel(e,charge,blink);
  else drawBeast(e,charge,blink)
}
function drawTwinSignals(a,m){
  const lead=m.round%2===0?1.34:1.15,impact=lead+1.41;
  if(m.mark!=null&&m.t<impact)warningArea(m.mark-94,472,188,148,clamp(1+(m.t-impact)/1.14,0,1));
  if(m.mark!=null&&m.t>=impact&&m.t<impact+.35)impactBurst(m.mark,612,m.t-impact,99,'#ffe0ba');
  let signalled=false;
  for(const g of a.enemies){
    if(!g.attack||g.attack==='land')continue;
    const q=g.attackAge;
    if(q<0&&!signalled){
      warningArea(a.cam,520,1280,100,clamp(1+q/.58,0,1));signalled=true
    }
    pen.save();pen.translate(g.x,g.y+70);pen.scale(g.face,1);
    const c=g.wingman?'#8dddff':'#ffd283';
    if(q<0){
      pen.translate(90,0);
      path('M0 -21L38 0L0 21L9 0Z','#ff4651','#721533',2);glint(19,0,3,ice)
    }else{
      path('M-150 -31Q32 -39 153 -3L43 19L-169 24L-26 3Z',c+'99');
      path('M-68 -22L154 -3L51 8L87 -2Z',ice);
      glint(124,-2,4.4,ice)
    }
    pen.restore()
  }
}
