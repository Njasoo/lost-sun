// Once per pattern one special turn replaces a volley. State lives on the
// caster, so a new duel, a checkpoint retry and a paired fight start clean.
function startSignature(a,e,n){
  if(a.pair)return false;
  const l=e.variant,hard=e.phase===2,p=a.player;
  const init=(type,props)=>{
    e.signature={type,t:0,x0:e.x,y0:e.y,hard,...props};
    e.closeHits=0;e.windup=0;
    e.until=0;
    sfx.play(type==='echo'?'petals':type==='rush'?'frost':type==='kiln'?'breath':type==='grove'?'roots':'strike')
  };
  if(l===1&&n%4===0){
    // Sample both jump and dash at 30 Hz. This trail is bounded by one chase.
    init('echo',{route:[[p.x,p.y-34]],lag:hard?.82:1.08,span:hard?3.5:2.9,
      perch:a.cam+clamp(e.x-a.cam,365,915),x:p.x,y:p.y-34});
  }else if(l===3&&n%3===0){
    const d=e.x<a.cam+640?1:-1;
    init('rush',{dir:d,iceX:a.cam+640+352*d,iceY:n%6===0?390:552,
      lane:p.y<506?390:552,aim:hard?.88:1.08,warn:hard?.62:.76,span:hard?.57:.70});
  }else if(l===5&&n%3===0){
    init('guard',{dir:p.x<e.x?-1:1,lock:.52,slam:hard?2.62:3.1,wind:.71,blocks:0,flash:-1});
  }else return openRite(a,e,n,init);
  return true
}
function cancelSignature(e){
  if(!e.signature)return;
  delete e.signature;
  e.windup=0;e.until=.72
}
function endSignature(e,delay){
  delete e.signature;e.until=delay;e.windup=0
}
function staggerSignature(a,e,duration,c){
  const t=a.time;
  e.signature={type:'stagger',t:0,span:duration,y0:e.y,colour:c};
  e.closeHits=0;e.replyAt=t+duration+.5;e.windup=0;
  a.burst(e.x,e.y,28,[ice,c,'#fff0b5'],292,375);
  kickCamera(a,6,.19,e.face,false);sfx.play('hit')
}
function trailPoint(m,t){
  const n=clamp(t*30,0,m.route.length-1),i=Math.floor(n);
  const x=m.route[i],y=m.route[Math.min(m.route.length-1,i+1)],f=n-i;
  return [x[0]+(y[0]-x[0])*f,x[1]+(y[1]-x[1])*f]
}
function wolfPass(m){
  const dt=m.t-m.aim-m.warn;
  if(dt<m.span)return {d:m.dir,y:m.lane,u:dt/m.span,pass:0};
  const warning=.75;
  return {d:-m.dir,y:m.lane===390?552:390,u:(dt-m.span-warning)/m.span,pass:1}
}
function tickSignature(a,e,dt){
  const m=e.signature,p=a.player,t=m.t+=dt;
  if(m.type==='tandem')return twinStep(a,e,m);
  if(m.world)return tickRite(a,e,m,dt);
  const ease=(u)=>1-(1-clamp(u,0,1))**3;
  const arrive=(x,y,z)=>{
    e.x=m.x0+(x-m.x0)*z;e.y=m.y0+(y-m.y0)*z
  };
  if(m.type==='stagger'){
    e.y=m.y0+(floorHeight(e.variant)-m.y0)*ease(t/.34);
    if(t>=m.span)endSignature(e,.38);
    return
  }
  if(m.type==='echo'){
    arrive(m.perch,428+12*Math.sin(4*t),ease(t/.62));e.face=p.x>e.x?1:-1;
    if(t<=m.span&&m.route.length<=t*30)m.route.push([p.x,p.y-34]);
    [m.x,m.y]=trailPoint(m,t-m.lag);
    if(!m.awake&&t>=m.lag){m.awake=true;sfx.play('dash')}
    if(t>=m.span+m.lag)endSignature(e,.51);
    return
  }
  if(m.type==='rush'){
    if(t<m.aim)m.lane=p.y<506?390:552;
    else if(!m.locked){m.locked=true;sfx.play('warn')}
    const {d,y,u,pass}=wolfPass(m);
    e.face=d;
    if(u<0){
      e.windup=-u*m.span;
      if(!pass){
        // The horizontal run-up ends before the lane is committed.
        const k=ease(t/.62);
        e.x=m.x0+(a.cam+640-d*540-m.x0)*k;
        e.y=552
      }else{
        if(!m.turn){m.turn=true;sfx.play('warn')}
        e.x=a.cam+640-d*540;
        e.y=552
      }
    }else{
      if(m.pass!==pass){m.pass=pass;m.spent=false;sfx.play('dash')}
      e.x=a.cam+640+d*1080*(u-.5);e.y=552-(552-y)*clamp(Math.min(u,1-u)*7,0,1);e.windup=0;
      if(!pass&&y===m.iceY&&(e.x-m.iceX)*d>=-86){
        e.x=m.iceX-d*86;
        a.burst(m.iceX,y,29,['#81eaff','#e2fcff','#519cff'],389,476);
        staggerSignature(a,e,1.84,'#83ebff')
      }else if(pass&&u>=1)endSignature(e,.74)
    }
    return
  }
  // The sentinel takes a stance, chooses a side once and commits. Repeated
  // hits bring the shield bash forward but never skip its red wind-up.
  arrive(a.cam+640,floorHeight(5),ease(t/m.lock));
  if(t<m.lock)m.dir=p.x<e.x?-1:1;
  e.face=m.dir;
  if(t>=m.lock&&!m.braced){m.braced=true;sfx.play('frost')}
  if(t>=m.slam-m.wind&&!m.warned){m.warned=true;sfx.play('warn')}
  if(t>=m.slam&&!m.struck){
    m.struck=true;kickCamera(a,5,.16,m.dir);sfx.play('strike')
  }
  if(t>=m.slam+.39)endSignature(e,.78)
}
// Resolve incoming attacks after movement and outgoing blows. An interrupt on
// the last frame of a wind-up prevents the corresponding attack from landing.
function signatureContact(a,e,dashing){
  const m=e.signature,p=a.player;
  if(m.type==='tandem'){if(!(e.frozen>0))twinContact(a,dashing);return}
  if(m.world)return riteContact(a,e,m,dashing);
  if(m.spent||m.type==='stagger')return;
  let x=e.x,y=e.y,hit=false,heavy=false;
  if(m.type==='echo'){
    if(!m.awake)return;
    x=m.x;y=m.y;
    if(Math.hypot(x-e.x,y-e.y)<72){
      a.burst(x,y,25,['#ff76b0','#fff9c0','#ffdeeb'],276);
      endSignature(e,1.04);
      e.replyAt=a.time+1.08;
      a.hurtEnemy(e,7);sfx.play('petals');return
    }
    hit=Math.hypot(p.x-x,p.y-34-y)<44
  }else if(m.type==='rush'){
    if(wolfPass(m).u<0)return;
    hit=Math.abs(p.x-x)<87&&Math.abs(p.y-34-y)<65;
    heavy=m.hard
  }else if(m.type==='guard'){
    if(!m.struck||m.t>m.slam+.23)return;
    x=p.x;y=553;
    hit=(x-e.x)*m.dir>=0&&p.y>443;heavy=true
  }
  if(hit){
    // A dash crosses the butterfly without consuming it. On a real contact
    // the butterfly bursts and the rest of the route vanishes with it.
    if(m.type==='echo'){
      if(dashing)return;
      a.burst(x,y,12,['#ffb4d2','#ff5480'],169);
      endSignature(e,.68)
    }
    m.spent=true;
    a.impact({x,y,bossShot:true,heavy,caster:e.id},dashing)
  }
}
// Use the projectile's side on contact. Moving behind a shield cannot turn a
// shot already in flight on the shield side into a hit on the back.
function shieldDamage(a,e,amount,sourceX,plunge){
  const m=e.signature;
  if(m.type==='kiln')heatStrike(m);
  if(m.type!=='guard'||!m.braced||m.struck)return amount;
  if(plunge||(sourceX-e.x)*m.dir< -12){
    staggerSignature(a,e,1.31,'#ffd67d');
    return amount+5
  }
  m.flash=m.t;
  if(++m.blocks===3)m.slam=Math.min(m.slam,m.t+m.wind);
  a.burst(e.x+m.dir*86,e.y,9,['#f7db83','#fff8dd'],202);
  sfx.play('strike');
  return 0
}

// Every stamp has fixed local bounds. Flight, folding wings, lens flares and
// the posture of the shield use transforms only. The trail is never painted
// onto a persistent frame buffer.
function drawSignature(a,e){
  const m=e.signature,t=m.t;
  if(m.type==='tandem')return drawTwinSignals(a,m);
  if(m.world)return;
  pen.save();pen.lineCap=pen.lineJoin='round';
  if(m.type==='echo')drawEcho(e,m);
  else if(m.type==='rush')drawIcePass(a,e,m);
  else if(m.type==='guard')drawAegis(a,e,m);
  else{
    const col=m.colour,q=clamp(t/m.span,0,1);
    pen.translate(e.x,e.y);
    if(t<.46){
      const k=t/.46;
      pen.save();pen.globalAlpha=(1-k)**2;
      oval(0,0,94+162*k,81+110*k,null,col,9);
      for(let i=0;i<14;i++){
        pen.rotate(TAU/14);pen.save();
        pen.translate(90+k*(70+38*Math.sin(i*5)),0);pen.rotate(i+t*8);
        path('M0 -23L8 0L0 13L-6 -2Z',col,ice,1.5);
        path('M0 -22V8L-5 -2Z',ice);pen.restore()
      }
      pen.restore()
    }
    pen.globalAlpha=clamp((1-q)*5,0,1);
    oval(0,-112,67,13,null,col,1.5);
    for(let j=0;j<4;j++){
      const ang=t*5+j*TAU/4;
      glint(66*Math.cos(ang),-112+13*Math.sin(ang),5+2*Math.sin(ang),col)
    }
    glint(0,0,9+2*Math.sin(12*t),'#fffabc')
  }
  pen.restore()
}
function roseWing(){
  printPart('echoWing',()=>{
    const P=(s,c,w=1.7)=>path(s,c,'#641535',w);
    P('M0 1C-13 -23 -28 -49 -57 -41L-54 -31L-63 -28Q-51 4 -5 6Z',grad(-41,5,'#ffd19b','#ff4472','#980d42','#4a1039'));
    path('M-46 -37Q-25 -36 -11 -8M-56 -26Q-46 -29 -23 -17L-13 -6L-38 -16Z',null,'#ffefb6',1.6);
    path('M-58 -26Q-45 -1 -15 -2Q-41 -11 -43 -20Z','#ffacb5');
    P('M-3 1C-31 -3 -55 13 -42 24L-31 22Q-34 36 -44 39C-24 41 -5 24 -3 1Z',grad(3,39,'#8a1657','#fb4180','#ffe1ac'));
    path('M-9 7Q-19 12 -36 14L-24 17L-28 26Z','#ffd0b3');
    oval(-33,-20,7,6,'#8e1145','#fff3bb',1.2);glint(-33,-20,3,'#fffdf4');
    for(const [x,y] of [[-48,-34],[-44,-29],[-53,-21],[-33,11],[-17,21]])oval(x,y,1.5,1.5,'#fff7ce')
  },-68,-49,74,96)
}
function drawEcho(e,m){
  const t=m.t,q=clamp(t/m.lag,0,1),x=m.x,y=m.y;
  // Each bud lies on a real sample of the path still to come.
  let x0=x,y0=y;
  const first=Math.max(0,Math.ceil((t-m.lag)*30));
  for(let j=first;j<m.route.length;j++){
    const [px,py]=m.route[j];
    if(Math.hypot(px-x0,py-y0)<31)continue;
    pen.save();pen.translate(px,py);pen.rotate(t*2+j*1.79);
    pen.globalAlpha=.77;
    path('M0 7Q-12 -5 -3 -11L0 -7L4 -10Q10 0 0 7Z','#ff5787','#ffe2b3',1.1);
    glint(0,5,1.55,ice);pen.restore();x0=px;y0=py
  }
  if(m.awake){
    for(let j=1;j<=4;j++){
      const [tx,ty]=trailPoint(m,t-m.lag-j*.032);
      halo(tx,ty,40-j*4,'#ff367e6e')
    }
  }else{
    warningCircle(x,y,44,q);
    for(let i=0;i<6;i++){
      const a=t*2+i*TAU/6;
      glint(x+Math.cos(a)*(85-38*q),y+Math.sin(a)*(85-38*q),3.3,'#ff93b2')
    }
  }
  pen.save();pen.translate(x,y);pen.rotate(.14*Math.sin(t*7));
  const k=m.awake?.84:.25+q*.44;
  pen.scale(k,k);
  halo(0,0,75,'#fc2566cf');
  pairArt(()=>{
    pen.scale(.72+.27*Math.sin(t*19),1);pen.rotate(.13*Math.sin(t*11));
    roseWing()
  });
  path('M-12 -24L0 -6L12 -24',null,'#ffe5b0',1.4);
  gemInlay(0,0,9,'#ff5882');glint(0,-2,3,'#fff6d2');
  pen.restore();
  pen.save();pen.translate(e.x,e.y);
  oval(0,0,35,35,null,'#ffb4c779',1.5);
  for(let i=0;i<3;i++){
    pen.rotate(TAU/3);
    path('M-19 -29L0 -45L19 -29L0 -36Z','#ff82a5','#ffe2c2',1);
  }
  pen.restore()
}
function iceNeedle(){
  printPart('iceNeedle',()=>{
    const col=grad(-121,7,'#fffffe','#befbff','#6db6ff','#2e68bd','#272459');
    const edge='#152959';
    pairArt(()=>{
      path('M-9 0L-46 -48L-48 -81L-19 -62L-4 -35Z',col,edge,2);
      path('M-45 -76L-16 -30L-42 -54Z','#effcfc');
      path('M-38 -38L-56 -24L-58 -2H-8Z','#378bce',edge,2);
      path('M-54 -8L-41 -31L-23 -16Z','#8bddff')
    });
    path('M-28 -23L-26 -89L0 -132L26 -87L24 -22L10 -4L-9 -4Z',col,edge,2.5);
    path('M-25 -86L0 -126L-10 -78L-12 -9Z','#ffffffc2');
    path('M0 -126L24 -87L9 -62L2 -80Z','#7fc5ff');
    path('M3 -21L20 -81L7 -58L5 -71L-4 -39Z','#114985');
    path('M-9 -44L-17 -65L-2 -61L5 -76L12 -63L21 -73',null,ice,2.3);
    path('M-12 -36L-21 -18L-42 -10L-30 -2H38L49 -18L22 -15L12 -29Z',col,edge,1.7);
    gemInlay(0,-69,14,'#43e2ff','#e7ffff')
  },-63,-140,126,149)
}
function drawIcePass(a,e,m){
  const {d,y,u,pass}=wolfPass(m),t=m.t,aim=t<m.aim;
  const aligned=!pass&&m.iceY===y;
  if(u<0){
    const q=pass?1+u*m.span/.75:(t-m.aim)/m.warn;
    if(aim){
      // The thin sight line follows the runner. The band locks before launch.
      box(a.cam,y-1,1280,2,'#fb344fd9');
      warningCircle(a.player.x,y,24,clamp(t/m.aim,0,1))
    }else{
      const x=aligned&&d<0?m.iceX:a.cam;
      warningArea(x,y-65,aligned?992:1280,130,clamp(q,0,1))
    }
    pen.save();pen.translate(e.x+100*d,y);pen.scale(d,1);
    path('M0 -16L33 0L0 16L12 0Z','#ff3952','#8f1032',1.5);pen.restore()
  }else{
    pen.save();pen.translate(e.x,e.y);pen.scale(d,1);
    for(let j=0;j<13;j++){
      const z=(t*3+j*.49)%1;
      pen.save();pen.translate(-63-z*298,55*Math.sin(j*2.71));pen.scale(.5+z,1);
      path('M21 0L-103 -6L-65 -2L-210 2L-69 4L-97 7Z','#a4f9ffb5');
      path('M-77 0L11 -2L-45 3Z',ice);pen.restore()
    }
    pen.restore()
  }
  if(pass)return;
  pen.save();pen.translate(m.iceX,m.iceY+68);
  const k=clamp(t/.3,0,1);
  if(m.iceY===390){
    for(const dx of [-19,19]){
      box(dx-1,-417,2,323,'#b9efffb5');
      box(dx,-417,1,323,'#344772');
      for(let j=0;j<7;j++)oval(dx,-142-j*36,2.5,4,'#faffff','#528fce',.9)
    }
  }
  halo(0,-67,102,aligned?'#a7ffffe2':'#3076d6ab');
  pen.scale(k,k);iceNeedle();
  glint(-8,-76,4+1.7*Math.sin(6*t),ice);
  if(aligned){
    pen.translate(0,-69);pen.rotate(t*1.6);
    for(let j=0;j<6;j++){pen.rotate(TAU/6);glint(64,0,3.6,'#e4ffff')}
  }
  pen.restore()
}
function shieldFace(){
  printPart('guardPlate',()=>{
    const g=grad(-128,128,'#fffbd4','#ffc65b','#995531','#ffe396','#ba621c');
    const dark='#101327',edge='#291728';
    path('M-13 -137Q11 -102 42 -105L51 -73L45 25Q38 79 -14 139Q-55 77 -51 -4L-47 -106Z',g,edge,3);
    path('M-12 -123Q7 -93 37 -96L42 -65L34 22Q26 75 -13 122Q-46 59 -44 -18L-41 -98Z',grad(-115,119,'#654021','#1f1a30','#111c2d','#5b3034'),edge,2);
    path('M-13 -122L-5 -15L-13 112L12 39L16 -21L28 -87Z','#ffae394a');
    for(const d of [-1,1]){
      pen.save();pen.scale(1,d);
      path('M-31 -91L-14 -66L-14 -102L4 -62L28 -79L13 -25L1 -39L-13 -22L-20 -42L-32 -28Z',g,edge,1.6);
      path('M-19 -56L-10 -42L13 -62L-6 -53L-11 -77L-13 -52Z',dark);
      path('M-37 -82L-38 -17L-16 -3L-33 8M27 -57L20 -32L35 -11',null,'#ffd78b',1.3);
      for(const [x,y] of [[-39,-16],[34,-17],[28,-63],[-31,-66]])rivet(x,y,2.6);
      pen.restore()
    }
    oval(-5,-1,32,35,dark,'#fce399',2.6);
    oval(-5,-1,25,28,null,'#a55b35',1.9);
    path('M-5 -42L5 -11L30 0L4 12L-6 42L-15 11L-41 0L-17 -11Z',g,edge,2);
    gemInlay(-5,0,13,'#ff992d');glint(-11,-8,4,ice);
    path('M43 -94L46 -71L40 22Q32 70 -13 130Q32 60 33 20Z','#fffade')
  },-63,-149,126,298,1.5)
}
function drawAegis(a,e,m){
  const t=m.t,d=m.dir,live=t-m.slam,side=d<0?a.cam:e.x;
  if(m.warned&&!m.struck)warningArea(side,443,640,177,clamp(1+live/m.wind,0,1));
  pen.save();pen.translate(e.x,473);pen.scale(d,1);
  if(m.struck){
    pen.save();pen.globalAlpha=clamp((.39-live)/.16,0,1);
    box(0,-30,640,177,grad(-30,147,'#ffb02342','#ffc75b91','#fff6b6d9'));
    for(let j=0;j<7;j++){
      pen.save();pen.translate(j*95+12,146);pen.scale(.85,.95+.11*Math.sin(t*27+j));
      path('M-15 0L34 -130L22 -62L79 -165L55 -56L88 -66L48 0Z',grad(-164,0,'#ffdd6b00','#ffbd3a','#fff7af'));
      path('M4 0L64 -101L28 -11L65 -42L40 0Z',ice);
      glint(43,live*-310-17*(j%3),4,ice);pen.restore()
    }
    impactBurst(87,145,live,105,'#ffcf6b');pen.restore()
  }else if(m.braced){
    pen.save();pen.translate(-77,-1);
    halo(0,0,58,'#71ecffdf');
    gemInlay(0,0,18,'#29e4ff','#f9feff');
    pen.rotate(t*1.07);
    for(let j=0;j<4;j++){
      pen.rotate(TAU/4);
      path('M-12 -32L0 -41L12 -32L0 -36Z','#c4ffff','#086183',1);
    }
    pen.restore()
  }
  const push=m.struck?Math.sin(live*8)*63:0;
  pen.translate(93+push-(m.warned&&!m.struck?12:0),6);
  pen.rotate(m.struck?.21:-.07+.027*Math.sin(t*6));
  pen.scale(clamp(.28+.72*t/m.lock,.28,1),1);
  shieldFace();
  if(m.warned&&!m.struck)halo(-4,0,63,'#ff2b39dd');
  else for(let i=0;i<Math.min(3,m.blocks);i++)glint(15,-54+54*i,5,'#ffdd94');
  const flash=1-(t-m.flash)/.21;
  if(flash>0){
    pen.globalAlpha=flash;
    halo(12,0,90,'#fff3d4e3');glint(23,0,10,ice);
    oval(8,0,56-30*flash,124-67*flash,null,ice,3.2)
  }
  pen.restore()
}
