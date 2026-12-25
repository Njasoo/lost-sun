// Combat-space markings sit beneath the actors. Small elements that belong
// to the player (breath, heat) occupy the foreground only during that attack.
function drawRite(a,e,m){
  pen.save();pen.lineJoin=pen.lineCap='round';
  switch(m.type){
    case 'grove':drawOrchard(a,e,m);break;
    case 'kiln':drawKiln(a,m);break;
    case 'tide':drawFlood(a,m);break;
    case 'peal':drawPeal(a,m);break;
    case 'mirror':drawMirror(a,m);break;
    case 'eclipse':drawEclipse(a,m);break
  }
  pen.restore()
}
function drawOrchard(a,e,m){
  let n=0;
  for(const b of m.buds){
    const u=m.t-b.at;
    if(b.up){
      // Seeds that land on an existing root patch share the same canopy.
      if(!m.buds.slice(0,n).some(o=>Math.abs(o.x-b.x)<12)){
        roots(b.x,u,1.38,'#96ffb2');
        pen.save();pen.translate(b.x,618);
        printPart('briar',()=>{
          pairArt(()=>{
            path('M-80 0Q-85 -37 -51 -61Q-57 -11 -8 -45Q-23 -5 15 -11L18 0Z',grad(-65,0,'#f2ff9b','#6aca56','#1b7951','#142d3a'),ink,2);
            path('M-76 -8Q-76 -34 -57 -54Q-67 -20 -34 -25Q-69 -14 -76 -8Z','#ccff96');
            path('M-20 -6C-66 -38 -40 -69 -63 -75L-54 -78Q-71 -101 -72 -71L-82 -78Q-81 -49 -53 -51',null,'#163e36',7);
            path('M-20 -6C-66 -38 -40 -69 -63 -75L-54 -78Q-71 -101 -72 -71L-82 -78Q-81 -49 -53 -51',null,'#96cf62',3.1);
            crestLeaf(-58,-46,-1.56,.8,'#8fff91');
            crestLeaf(-42,-36,.8,1,'#6dd679');
            gemInlay(-61,-26,5,'#78ffbd')
          })
        },-89,-112,178,118);
        glint(-64,-81+4*Math.sin(m.t*5+n),2.8,'#faffcf');pen.restore()
      }
    }else{
      const q=clamp(1+u/m.grow,0,1);
      warningArea(b.x-82,506,164,114,q);
      const z=clamp(q*1.55,0,1);
      for(let i=0;i<5;i++){
        const k=clamp(z-i*.06,0,1);
        const x=e.x+(b.x-e.x)*k,y=e.y+(584-e.y)*k-208*Math.sin(k*Math.PI);
        if(!i){
          halo(x,y,35,'#c0ff57ca');gemInlay(x,y,10,'#89fc9f')
        }else glint(x,y,6-i,ice)
      }
    }
    n++
  }
}
function drawKiln(a,m){
  const t=m.t,h=heatHeight(m),y=620-h,dt=t-(m.wave+1)*m.period;
  if(dt<0){
    warningArea(a.cam,y,1280,h,clamp(1+dt/.65,0,1));
    for(let j=0;j<12;j++){
      const u=(t*1.33+j*.618)%1,x=a.cam+56+107*j;
      paintEmber(x,620,63,12+14*u+6*m.heat,j%3);
      glint(x+9*Math.sin(5*u+j),620-u*h,3*(1-u)+1,'#fff0a2')
    }
  }else{
    pen.globalAlpha=clamp((.39-dt)/.08,0,1);
    burnLine(a.cam,620,1280,h,t);
    box(a.cam,y,1280,2,'#fff8dd')
  }
}
function drawFlood(a,m){
  const t=m.t,y=seaLevel(m);
  if(y<607){
    pen.save();pen.globalAlpha=.74;seaSurface(a.cam,y,t);pen.restore();
    for(let i=0;i<16;i++){
      const x=a.cam+(i*307+1950-m.dir*125*Math.cos(t*2.64))%1330;
      pen.save();pen.translate(x,y+(620-y)*((i*.381+.16*t)%1));pen.scale(drift(m)/210,.42);
      path('M-106 0Q-59 -12 19 0L47 -7L28 0L48 4Q-45 -4 -106 0Z','#d2ffff96');
      pen.restore()
    }
  }
  if(t<.55||t>m.span-.28)return;
  pen.save();pen.translate(jellyX(a,m),y);
  pen.globalAlpha=clamp(Math.min((t-.55)/.4,(m.span-.28-t)/.22),0,1);
  halo(0,0,65,'#ff548ecf');
  for(let d=-2;d<=2;d++){
    pen.save();pen.translate(d*10,0);pen.rotate(.34*Math.sin(6*t+d));pen.scale(d%2?-1:1,d%2?.74:1);
    path('M-4 0C-11 16 12 24 0 44Q-5 51 0 55C20 30 -2 16 4 0Z',grad(0,54,'#fff5c0','#ff7a99','#cf2472'),ink,1.3);pen.restore()
  }
  pen.scale(1+.06*Math.cos(t*7),1-.1*Math.cos(t*7));
  printPart('tideJelly',()=>{
    path('M-42 7C-46 -54 45 -54 42 7L30 -2L19 8L8 0L0 8L-12 1L-19 8L-29 -1Z',grad(-44,9,'#fffede','#ffbdd5','#ef3c84','#6e164b'),ink,2.2);
    pairArt(()=>{
      path('M-32 -4Q-32 -26 -10 -32Q-24 -23 -20 2Z','#ffe2d8');
      path('M-26 -18L-19 -14L-15 -19M-10 -25Q-14 -18 -12 -7',null,'#ffe8af',1.5)
    });
    gemInlay(0,-16,10,'#ff246d');glint(-16,-25,3,ice)
  },-48,-47,96,62);
  pen.restore()
}
function ringBell(high){
  printPart('towerBell'+high,()=>{
    const metal=high?'#56deff':'#ffb949',deep=high?'#294e87':'#8a3730';
    const g=grad(-32,23,'#fff9ea',metal,deep,'#202139');
    oval(0,-31,7,9,null,ink,5);oval(0,-31,7,9,null,metal,2);
    path('M-31 20Q-19 13 -19 -10Q-18 -28 0 -28Q18 -28 19 -10Q19 11 31 20Z',g,ink,2);
    path('M-14 -8Q-14 -21 -2 -23L-8 -16L-10 -8Z',ice);
    path('M-22 8L0 15L22 8L29 19L0 26L-29 19Z',grad(5,26,'#fff6bf',metal,deep),ink,1.3);
    oval(0,21,31,5,ink,gold,1.5);oval(0,25,6,6,metal,ink,1.6);
    gemInlay(0,-3,8,metal);glint(0,-6,2,ice)
  },-36,-44,72,80)
}
function drawPeal(a,m){
  const [at,high]=m.score[m.index],dt=at-m.t;
  const y=high?0:492,h=high?498:128,c=high?'#b2ebff':'#ffe680';
  if(dt>0&&dt<=.55)warningArea(a.cam,y,1280,h,1-dt/.55);
  if(dt<=0){
    pen.save();pen.globalAlpha=clamp((dt+.23)/.08,0,1);
    box(a.cam,y,1280,h,grad(y,y+h,c+'49',c+'92',c+'65'));
    for(let i=0;i<6;i++){
      const line=y+h*((i+1)/7);
      box(a.cam,line,1280,1.6,c);
      for(let j=0;j<5;j++)glint(a.cam+(i*93+j*271-dt*817)%1280,line,4,ice)
    }
    for(let i=0;i<4;i++)oval(a.cam+640,high?233:592,(.24-dt+i*.11)*884,(high?318:115)*(.24-dt+i*.1),null,c,3.2-i*.55);
    pen.restore()
  }
  // A visible score: upper and lower bells, spaced by the actual time
  // between strikes. An empty beat leaves a longer stretch of cord.
  const left=a.cam+640-(m.score.at(-1)[0]-m.score[0][0])*62;
  for(const [j,[when,upper]] of m.score.entries()){
    const x=left+(when-m.score[0][0])*124,y=upper?134:215;
    const active=j===m.index;
    pen.save();pen.translate(x,y);
    pen.globalAlpha=j<m.index?.22:active?1:.75;
    box(-1,76-y,2,y-94,'#ffde94');
    if(active)halo(0,0,61,c+'af');
    pen.rotate(active?.35*Math.sin(13*dt):.06*Math.sin(m.t*5+j));
    pen.scale(active?1:.77,active?1:.77);
    ringBell(upper);
    if(active&&dt>0)oval(0,-3,38+dt*17,38+dt*17,null,'#ffeeb5',2);
    pen.restore()
  }
}
function mirrorDisk(x,y,t,q){
  pen.save();pen.translate(x,y);
  halo(0,0,101,'#86f6ff78');
  pen.rotate(t*.91);
  oval(0,0,58,58,'#3e1c765e','#ffe6ff',2);
  oval(0,0,51,51,null,'#99daff',1);
  for(let j=0;j<6;j++){
    pen.rotate(TAU/6);
    path('M-10 -57L0 -77L10 -57L0 -43Z',grad(-76,-43,ice,'#8eabff','#5327a7'),ink,1.6);
    path('M-2 -52L0 -70L2 -53Z',ice);
    glint(30,-46,2.6,ice)
  }
  pen.rotate(-t*2.35);
  const r=clamp(1-q,.08,1)*39;
  oval(0,0,r,r,null,'#c7a6ff',2);
  gemInlay(0,0,14,'#ae90ff','#fff6fb');pen.restore()
}
function drawMirror(a,m){
  const x=a.cam+640,p=a.player,at=m.period*(1+m.round),u=m.t-at;
  box(x-1,87,2,532,'#fff2ffad');
  for(const y of [116,573])gemInlay(x,y,10,'#bcb8ff');
  if(!m.armed)return;
  const left=m.dir>0?x:a.cam;
  if(u<.17)warningArea(left,0,640,620,clamp(1+(u-.17)/1.26,0,1));
  else{
    pen.save();pen.globalAlpha=clamp((.54-u)*9,0,1);
    box(left,0,640,620,grad(0,620,'#684dc782','#b394ffaf','#323e8ebd'));
    for(let j=0;j<7;j++){
      const x=left+48+90*j;
      pen.save();pen.translate(x,620);
      path('M-38 0L-26 -334L0 -570L32 -344L38 0Z',grad(-570,0,'#81eaff00','#99f1ffaa','#f2edff'));
      path('M0 -562L7 -259L0 -137L-9 -255Z',ice);
      glint(0,-(m.t*921+j*143)%580,6,ice);pen.restore()
    }
    pen.restore()
  }
  if(!m.flipped){
    const target=x*2-p.x,y=p.y-35,q=clamp(1+u/1.09,0,1);
    mirrorDisk(target,y,m.t,q);
    const span=p.x-target;
    for(let j=1;j<=10;j++){
      const k=(j/11+m.t*.63)%1;
      glint(p.x-span*k,y-97*Math.sin(Math.PI*k),2+1.15*Math.sin(k*8),'#c5f5ff')
    }
  }
}
function drawEclipse(a,m){
  const b=eclipseStep(m),x=b.x,w=b.w,t=m.t,cam=a.cam;
  const night='#0b142f',haloC='#ffcf70';
  box(cam,0,1280,620,grad(0,620,'#060d2bc2','#1829535c','#332341a0'));
  // The projected moon and the safe band share one moving centreline.
  pen.save();pen.translate(x,183);pen.rotate(t*.24);
  halo(0,0,188,'#ffc254b5');
  printPart('blackMoon',()=>{
    for(let i=0;i<24;i++){
      pen.rotate(TAU/24);
      path('M-10 -72Q-12 -96 8 -119L2 -95L14 -103L7 -73Z',grad(-119,-72,'#ffeaab00','#ffce5c9f','#fff9dc'))
    }
    oval(0,0,80,80,'#ff9c34','#fff0b6',3);
    oval(0,0,75,75,grad(-75,75,'#140f30',night,'#281541'),'#fff9bc',2);
    oval(0,0,65,65,null,'#946588',1);
    path('M-65 28Q-83 -22 -40 -58Q-66 -27 -65 28Z','#f7846791');
    glint(57,-53,7,'#ffffba')
  },-132,-132,264,264,1.5);pen.restore();
  const zones=b.outside?[[cam,x-w-cam],[x+w,cam+1280-x-w]]:[[x-w,w*2]];
  if(b.outside){
    box(x-w,254,w*2,366,grad(254,620,'#0d152d2a','#09152bc1','#041632ee'));
    oval(x,616,w,10,'#121735c7','#b3e2ff',2)
  }
  for(let [left,len] of zones){
    const right=Math.min(left+len,cam+1280);
    left=Math.max(left,cam);len=right-left;
    if(len<=0)continue;
    if(!b.live){warningArea(left,0,len,620,b.q);continue}
    const c=b.outside?haloC:'#bf9dff';
    box(left,0,len,620,grad(0,620,c+'57',c+'82',b.outside?'#fa8748ae':'#3639afdb',c+'bc'));
    const count=Math.floor(len/65);
    for(let j=0;j<count;j++){
      const px=left+len*(j+.5)/count,u=(t*1.75+j*.13)%1;
      pen.save();pen.translate(px,0);
      path('M-22 0L-4 334L-27 620H24L7 335L22 0Z',grad(0,620,c+'22',c+'4f','#fffeedbf'));
      box(-1,0,2,620,c);
      glint(0,u*620,2+3*u,ice);
      pen.restore()
    }
  }
  for(const d of [-1,1]){
    const edge=x+w*d;
    if(edge<cam||edge>cam+1280)continue;
    box(edge-1,256,2,364,b.outside?'#c8f5ff':'#ff7f81');
    gemInlay(edge,604,8,b.outside?'#93efff':'#ff5259')
  }
}
function drawRiteFront(a,m){
  const p=a.player,t=m.t;
  pen.save();
  if(m.type==='tide'&&t<m.span-.44&&t>.24){
    const y=seaLevel(m),q=m.air/m.max;
    if(y<580)box(a.cam,y,1280,620-y,grad(y,620,'#89efef15','#00bbdc24','#091a5621'));
    if(t>.55&&t<m.span-.5){
      const x=jellyX(a,m);
      oval(x,y,44,44,null,'#ff98be',1.55)
    }
    if(q<.36)warningCircle(p.x,p.y-36,50,clamp(1-q/.36,0,1));
    if(q<1||airAt(p)>y)for(let i=0;i<3;i++){
      const z=clamp(q*3-i,0,1),x=p.x-19+i*19,cy=p.y-104+2*Math.sin(t*6+i);
      oval(x,cy,8,8,'#071d36d6',q<.36?'#ff6779':'#a0fffd',1.35);
      if(z>0){
        oval(x,cy,z*6,z*6,q<.36?'#ff6161':'#4ae3ec');
        oval(x-2,cy-2,1.5,1.5,ice)
      }
    }
  }else if(m.type==='kiln'&&!m.fired){
    for(let j=-1;j<=1;j++){
      const lit=j+1<m.heat;
      const x=p.x+j*22,y=p.y-107+Math.abs(j)*4;
      oval(x,y,11,11,'#321524df',lit?'#ff8234':'#a98369',1.4);
      if(lit)foxWisp(x,y+2,0,.62);
      else pathAtAsh(x,y)
    }
  }else if(m.type==='mirror'&&m.armed&&!m.flipped){
    const x=2*(a.cam+640)-p.x;
    if(Math.abs(x-p.x)>73)glint(x,p.y-35,4.8,'#effdff')
  }
  pen.restore()
}
function pathAtAsh(x,y){
  pen.save();pen.translate(x,y);
  path('M0 -7L4 0L0 7L-4 0Z','#775863','#ecc08c',1);
  pen.restore()
}
