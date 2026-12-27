// Fixed pieces are baked once. Joint transforms follow actual travel, so
// the resting poses don't run in place while a telegraph or freeze plays.
function limb(x,y,tx,ty,len,draw){
  const dx=tx-x,dy=ty-y;
  pen.save();pen.translate(x,y);pen.rotate(-Math.atan2(dx,dy));
  pen.scale(1,Math.hypot(dx,dy)/len);
  draw();pen.restore()
}
// The same hair brush as the wolf's face runs over each limb once, in
// local coordinates. The stag uses the mask's jade enamel and gold inlay.
function coat(key,d,rect,angle,sweep,density,length,stops){
  const [x,y,w,h]=rect;
  printPart('pelt-'+key,()=>{
    path(d,grad(y,y+h,...stops),'#050e1c',1.6);
    drawElder.fur(d,x,y,w,h,density,angle,sweep,length);
    if(key==='flank')engrave(d,()=>{
      silverLocks(35,-53,-.07,10);silverLocks(-31,-29,-.12,9);silverLocks(-31,-10,-.2,6);
      silverLocks(19,-18,-.23,5);
      incise('M-91 -15L-60 -31L-66 -23L-46 -29L-49 -26L-29 -29M-42 -21L-17 -24L-25 -20L-9 -21','#e1faffb8',1.17)
    });
  },x-3,y-3,w+6,h+6,2.5)
}
const frostPelt=['#e1f5ff','#92b0cb','#456982','#20344c','#061126'];
const shadowPelt=['#263c57','#0f2039','#060d19','#010612'];
function wolfCoat(){
  const flank='M-99 4Q-102 -30 -71 -37C-31 -44 -30 -32 6 -46L39 -76L39 -65L62 -81L91 -9L69 20L51 40L48 27L27 38L29 27L0 21Q-42 1 -71 36L-90 39L-87 29L-112 37L-104 20L-115 22Z';
  coat('flank',flank,[-117,-82,211,126],3.04,-.42,3450,19,frostPelt);
  printPart('wolf-ruff',()=>{
    const d='M-86 -27Q-63 -37 -21 -35L12 -50L2 -36L46 -53L26 -11L-13 14L-6 0L-33 4L-23 -5L-67 3L-57 -10L-89 -5L-77 -20Z';
    path(d,grad(-48,13,'#bccfe6','#547a97','#1c364d','#061427'));
    drawElder.fur(d,-91,-54,140,70,1360,3.03,-.52,15);
    engrave(d,()=>{silverLocks(-78,-29,-.21,5);silverLocks(-43,-30,-.18,5);silverLocks(-10,-33,-.3,7)});
    path('M-95 -24Q-77 -41 -29 -34L-53 -33M-37 -32L-15 -36L-26 -31M-77 -16L-59 -24L-66 -17',null,'#a9c6de95',.95)
  },-100,-62,151,84)
}
function wolfTail(){
  const tail='M16 -16C-29 -32 -45 1 -86 -20L-77 -11L-108 -22Q-100 0 -76 12L-84 13L-60 24L-68 26Q-24 44 1 15L-6 29L24 9Z';
  coat('brush',tail,[-109,-28,136,68],3.57,-.79,1300,18,['#b2d7ec','#526d87','#20334a','#0a1424','#020916']);
  printPart('wolf-silver',()=>{
    const d='M-105 -20L-77 -7L-82 -14L-47 -5L-62 -3L-38 7L-56 4L-38 15L-56 11L-45 22Q-77 16 -105 -20Z';
    path(d,grad(-18,27,'#e4f8ff','#9ab8cf','#4d6981','#1d3044'));
    drawElder.fur(d,-108,-21,73,47,456,3.6,-.21,15)
  },-112,-26,81,53)
}
function wolfPaw(){
  printPart('wolf-paw',()=>{
    const d='M-11 -21Q-14 -9 -13 -3L-6 0H24Q24 -11 12 -13L5 -21Z';
    path(d,grad(-21,0,'#1b2a3d','#486180','#0a1323'),'#030915',1.6);
    drawElder.fur(d,-14,-22,41,23,166,1.55,-.75,7);
    for(let j=0;j<3;j++){
      pen.save();pen.translate(-7+j*10,0);
      path('M-4 -2Q-5 -12 2 -11Q10 -10 10 -1Z',grad(-11,0,'#47627e','#0b182a','#020919'),'#09121e',.85);
      path('M5 -6Q11 -6 13 0L6 -2Z','#c1dbe8','#041125',.68);
      path('M-2 -6L1 -9L5 -9',null,'#9dc2d1',.84);pen.restore()
    }
  },-17,-26,50,32,3)
}
function stagCoat(){
  printPart('jade-flank',()=>{
    const edge='#052337';
    path('M-95 8C-101 -19 -90 -36 -63 -37Q-18 -28 10 -41L35 -48L51 -33L52 4L42 32L24 25L4 37L8 24Q-20 12 -46 19L-80 36Z',
      grad(-42,34,'#358a94','#084762','#092b4a','#04172d'),edge,2.1);
    path('M-93 -8Q-80 -40 -42 -30Q-15 -26 13 -42L-11 -21L-55 -20L-90 2Z',grad(-33,2,'#68d9c9','#0b8188','#103d59'));
    path('M-92 -13Q-80 -39 -38 -32Q-5 -27 7 -39M-53 12Q-34 2 -2 13',null,'#f3dfa3',1.7);
    for(let i=0;i<6;i++){
      const size=1-.083*i;
      pen.save();pen.translate(9-i*16,-28+i*1.5);pen.rotate(.54+i*.145);pen.scale(size,size);
      path('M0 -8Q-17 8 -7 24L-9 19L-2 39L8 23L4 24Q15 3 0 -8Z',
        grad(-7,36,'#0c354d','#0c6876','#20bdae','#97f6de'),edge,1.8);
      path('M0 -1Q-3 14 -2 36M-2 24L5 13M-2 16L-6 11',null,'#9fffee',1.2);
      path('M-2 24L2 27L-2 32Z','#fff0b4');
      pen.restore()
    }
    for(const [x,y] of [[-58,-24],[-50,-21],[-41,-21],[-34,-23],[-21,-22],[-8,-25]])rivet(x,y,1.65);
    path('M-79 -1Q-45 -2 -9 21L20 -28',null,'#e7b96b',1.45);
    incise('M-69 -29Q-46 -30 -27 -26L-14 -29M-70 -3Q-53 -8 -38 1L-33 6L-23 8M-34 7L-25 1L-12 5','#50f3d2',.94);
    for(let j=0;j<5;j++){pen.save();pen.translate(-64+10*j,-9+j*1.9);path('M-4 -3L0 -6L5 -3L0 2Z','#0a3650',gold,.79);glint(-.3,-2,1.02,'#c3ffe8');pen.restore()}
    gemInlay(-10,18,7,'#38e7cb');gemInlay(-58,3,4,'#49dbd3')
  },-107,-86,181,135,2.5)
}
function stagTail(){
  printPart('leaf-train',()=>{
    for(let i=0;i<4;i++){
      pen.save();pen.rotate(-.35+i*.36);pen.scale(1-.093*i,1);
      path('M9 6Q-16 -27 -56 -12L-50 -10L-81 2Q-44 24 -19 15L-27 21Z',
        grad(-18,20,'#a7fff0','#18b7b0','#0b707c','#0c2d4d'),'#052337',2.1);
      path('M2 2Q-41 -1 -74 2L-38 4M-27 0L-38 -8M-37 1L-49 10',null,'#a7ffdf',1.35);
      path('M-49 1L-62 5L-54 -1Z','#fff2b9');
      incise('M-26 -1L-42 -8L-39 -10L-55 -4M-33 2L-45 11L-41 6L-55 8M-59 0L-70 1','#a4faeb',.94);
      path('M-31 0L-22 -5L-13 -1L-20 5Z','#197777','#ffd872',.9);glint(-22,-1,1.13,ice);pen.restore()
    }
  },-90,-76,110,126)
}
function jadeLeg(upper){
  const edge='#051f37';
  if(upper)printPart('jade-thigh',()=>{
    path('M-19 -11Q-15 -28 10 -14Q22 -7 11 20L5 40L-7 39Q-20 15 -19 -11Z',grad(-18,40,'#359f9d','#0d5f76','#082c47','#0c273d'),edge,2);
    path('M-21 -7Q-3 -21 14 -12L16 -4L9 19L4 16L-3 30L-12 17L-12 23Z',grad(-13,26,'#7ee5c7','#147c87','#093b56'),edge,1.6);
    path('M-17 -5L-6 10L-3 22L0 10L13 -7M-1 14V-7',null,'#ffe09a',1.2);
    incise('M-18 -7Q-8 -16 10 -12L14 -7M-16 -2L-10 3L-12 -3L-6 5M3 2L10 -5L10 3L5 7M-7 11L-4 17L1 10','#9cfccd',1.03);
    incise('M-13 14L-7 18L-4 30L5 19L7 11M-16 1L-10 9','#268e96',.94);
    rivet(-11,-8,1.63);rivet(7,-8,1.63);
    gemInlay(-2,-3,5.2,'#92ffdd')
  },-25,-25,50,70,3);
  else printPart('jade-cannon',()=>{
    path('M-8 -3Q0 -12 8 -3L5 16L4 35L-4 38L-7 14Z',grad(-6,36,'#0e5368','#082d4b','#051729'),'#031a32',1.7);
    path('M-7 2L-1 -8L7 0L2 14L0 29L-2 16Z',grad(-6,28,'#fffadc','#8ee4d3','#17747f','#0c2f48'),edge,1.2);
    path('M-7 4L0 11L7 3 M-5 27L0 30L5 26',null,'#e5b765',1.5);
    gemInlay(0,0,4.25,'#23e6cf')
  },-12,-14,25,56,3)
}
function drawBeast(e,charge,blink){
  const wolf=e.variant===3,air=e.wasAir,gait=e.gait||0,t=e.age;
  const pulse=(e.stride||0)*TAU,dy=620-floorHeight(e.variant);
  const bob=air?-5:Math.sin(t*3.2)*1.7-Math.abs(Math.sin(pulse))*gait*4+charge*3;
  const hip=dy-(wolf?83:99)+bob;
  const foot=(fore,near)=>{
    const phase=pulse+(fore===near?0:Math.PI)+(fore?.38:0);
    const root=(fore?28:-69)+(near?6:-8);
    const plant=air?(fore?36:-33):Math.cos(phase)*30*gait;
    const toe=root+plant+(fore?3:-10)+(near?10:-12);
    const heel=dy-(air?19:Math.max(0,Math.sin(phase))*gait*22);
    const knee=root+(fore?-7:16)+plant*.38,ky=hip+(heel-hip)*.42;
    pen.save();
    if(!near)pen.globalAlpha*=.86;
    limb(root,hip,knee,ky,38,()=>{
      if(!wolf)jadeLeg(true);
      else if(fore)coat('shoulder','M-19 -8C-12 -24 19 -20 20 -4L9 41L-10 43L-22 25L-17 27L-26 5Z',[-26,-20,48,66],1.95,.15,475,13,frostPelt);
      else coat('haunch','M-25 9C-34 -21 -6 -41 17 -17Q31 -7 15 31L6 46L-11 43L-30 21L-23 23L-32 8Z',[-33,-30,60,80],2.8,-1.54,764,15,frostPelt)
    });
    if(wolf){
      const hock=fore?knee+(toe-knee)*.63:knee-26+plant*.31,hy=ky+(heel-ky)*.45;
      limb(knee,ky,hock,hy,26,()=>coat('shank','M-11 -8Q-2 -17 12 -8L8 18L5 33L-9 32L-17 16L-14 19Z',[-19,-12,34,49],1.9,-.31,224,11,shadowPelt));
      limb(hock,hy,toe,heel-9,28,()=>coat('pastern','M-8 -6L6 -9L10 31L-9 30L-11 7Z',[-11,-10,24,43],1.61,-.22,184,9,frostPelt))
    }else limb(knee,ky,toe,heel-6,36,()=>jadeLeg(false));
    pen.translate(toe,heel);
    if(wolf)wolfPaw();
    else{
      path('M-7 -1L-5 -13L6 -12L12 0H2L0 -3L-2 0Z','#061c2b','#041725',1.55);
      path('M-6 -10L1 -8L8 -11M-3 -6L5 -7',null,'#ffe3a6',1.5)
    }
    pen.restore()
  };
  pen.save();pen.scale(e.face,1);
  foot(false,false);foot(true,false);
  pen.save();pen.translate(-82,hip-5);
  pen.rotate((wolf?-.24:.03)+.13*Math.sin(6*t)+.18*gait);
  if(wolf)wolfTail();else stagTail();
  pen.restore();
  pen.save();pen.translate(0,hip);if(wolf)wolfCoat();else stagCoat();pen.restore();
  foot(false,true);foot(true,true);
  pen.translate(wolf?51:44,hip-(wolf?17:24)+charge*5);
  pen.rotate((air?-.095:0)+.025*gait*Math.sin(pulse));
  if(wolf)drawElder.runningWolf(t,charge,blink);
  else{
    pen.scale(.76,.76);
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
    const folds='M5 -9C-61 -3 -56 46 -122 38L-94 55L-135 84L-83 73L-97 96Q-62 93 -10 70L5 34Z';
    path(folds,grad(-10,94,edge,dark,edge,dark,'#10112b'),edge,2.2);
    pen.save();pen.clip(new Path2D(folds));
    for(let i=0;i<7;i++){
      pen.save();pen.translate(0,i*11);pen.rotate(i*.038);
      path('M0 -20Q-69 39 -128 46Q-88 46 -12 8Z',grad(-20,42,edge,dark,'#070920bb','#3244774a'));
      path('M-5 3Q-89 45 -110 45L-88 39',null,col+'69',1);pen.restore()
    }
    path('M-114 42L-89 54L-120 77L-75 68L-87 89Q-40 80 5 59',null,col,1.18);
    path('M-62 75L-24 39L-28 54L-12 44L-27 66L-26 58Z',col);
    incise('M-103 48L-80 55L-91 60L-64 55L-75 60L-48 49L-66 65M-67 69L-75 78L-56 74L-63 79L-41 73','#fff1c184',.95);
    for(let j=0;j<4;j++)gemInlay(-44-j*14,36+j*7,4,trail,col);
    pen.restore()
  },-140,-16,152,120);pen.restore();
  for(const dir of [-1,1]){
    const phase=cycle+(dir<0?Math.PI:0),stance=(thrust?47:29)*dir;
    const toe=air?dir*42:stance+Math.cos(phase)*gait*26;
    const heel=119-(air?(dir>0?6:44):Math.max(0,Math.sin(phase))*26*gait);
    const knee=toe*.65+18,h=heel*.66+bob;
    limb(dir*16,26+bob,knee,h,44,()=>drawElder.jointPlate('thigh',blue));
    limb(knee,h,toe,heel-6,38,()=>drawElder.jointPlate('shin',blue));
    pen.save();pen.translate(toe,heel);drawElder.jointPlate('boot',blue);pen.restore()
  }
  pen.translate(0,bob);pen.rotate(lean);
  pen.save();pen.translate(-13,-26);
  pen.rotate(.24*Math.sin(t*5)-.21*gait);
  printPart(key+'HelmTassel',()=>{
    path('M18 -14C-16 -64 -64 -47 -84 -32L-109 -19L-88 -17L-96 -10L-65 -15Q-23 -38 8 4Z',grad(-48,5,dark,trail,dark,edge),edge,2.1);
    for(let i=0;i<6;i++){
      pen.save();pen.translate(-i*2,i*2);
      path('M3 -19Q-35 -58 -86 -23L-59 -32',null,i%2?edge:col,i%2?.9:1.1);pen.restore()
    }
  },-114,-58,141,70);pen.restore();
  drawElder.plate(t,blue);
  limb(36,0,41,thrust?43:30,38,()=>drawElder.jointPlate('gauntlet',blue));
  limb(-39,1,-40,36,38,()=>drawElder.jointPlate('gauntlet',blue));
  if(blink>0)halo(0,14,82,'#fffbd1cc');
  pen.save();pen.translate(41,thrust?43:30);
  pen.rotate(air?1.02:thrust?-lean+.06:e.attack==='land'?1.32:-.72+.12*Math.sin(t*4)-.47*charge);
  if(e.attackAge>=0&&e.attack)halo(75,0,79,trail+'bf');
  printPart(key+'Pike',()=>{
    path('M-113 0L-96 -7L-90 -3H41L53 -9L74 0L52 9L39 3H-91L-96 7Z',grad(-8,8,col,dark,col),edge,1.7);
    path(blue?'M44 0L22 -19Q78 -7 116 -37Q105 7 47 15L21 25Z':'M30 -22L72 -7L115 0L72 7L30 22L47 0Z',grad(-27,22,ice,col,dark,col),edge,2.5);
    path(blue?'M33 -15Q84 -8 111 -32L51 0L46 12Z':'M36 -17L64 -4L107 0L58 1L40 13L55 1Z',ice);
    path(blue?'M38 14L68 0L103 -23Q89 0 64 7L62 4Z':'M55 -3L75 -4L100 0L78 1L53 11Z',edge);
    path(blue?'M34 -11Q80 -6 103 -26L87 -15L64 -4Z':'M59 -7L88 -1L65 -3L72 2L48 11Z',dark);
    path('M-84 -2H32M-82 1H33',null,col,.8);
    for(let j=0;j<6;j++)box(15+j*4,-4,2,8,col);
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
  if(e.variant===0&&pen.gpu)pen.flash(blink);
  if(e.variant===5)drawSentinel(e,charge,blink);
  else drawBeast(e,charge,blink)
}
// Prime the four sets of painted joints while the load screen is up.
function prepareGroundArt(){
  layer(2,2,()=>{
    for(const variant of [0,3,5]){
      const e={variant,face:1,age:0,y:floorHeight(variant)};
      drawGroundBoss(e,0,0);
      if(variant===5)drawGroundBoss({...e,wingman:true},0,0)
    }
  })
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
