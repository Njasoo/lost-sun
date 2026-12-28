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
        pen.scale(1,.74+.26*clamp(u/.13,0,1));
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
          riteSeed(x,y,k,m.t)
        }else glint(x,y,6-i,ice)
      }
    }
    n++
  }
}
function drawKiln(a,m){
  const t=m.t,h=heatHeight(m),y=620-h,dt=-kilnLead(m);
  if(dt<0){
    const q=kilnProgress(m);
    // The potential height still changes with attacks before the lock.
    pen.save();
    if(dt<-kilnLock)pen.globalAlpha*=.68;
    warningArea(a.cam,y,1280,h,q);
    pen.restore()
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
      riteCurrent(x,y+(620-y)*((i*.381+.16*t)%1),t+i,drift(m))
    }
  }
}
function drawRiteJelly(a,m){
  if(m.t<.55||m.t>m.span-.28)return;
  const fade=clamp(Math.min((m.t-.55)/.4,(m.span-.28-m.t)/.22),0,1);
  riteJelly(jellyX(a,m),seaLevel(m),m.t,fade)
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
    gemInlay(0,-3,8,metal);glint(0,-6,2,ice);
    pairArt(()=>{
      path('M9 -9Q22 -4 28 -17Q22 0 11 1Z',g,ink,1.4);
      incise('M11 -6Q18 -3 22 -8','#fff3bf',1.1)
    })
  },-36,-44,72,80)
}
function drawPeal(a,m){
  const high=m.score[m.index][1],dt=pealLeft(m);
  const y=high?0:492,h=high?498:128,c=high?'#b2ebff':'#ffe680';
  const lead=pealWind(high);
  if(dt>0&&dt<=lead)warningArea(a.cam,y,1280,h,1-dt/lead);
  if(dt<=0){
    pen.save();pen.globalAlpha=clamp((dt+.23)/.08,0,1);
    ritePeal(a,y,h,high,-dt);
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
    box(-1.75,72-y,3.5,y-99,'#483836');
    box(-.9,72-y,1.8,y-99,'#ffdf9c');
    path('M-3 -49L0 -57L3 -49L0 -41Z',upper?'#90f8ff':'#ffcf6a','#243448',1.4);
    if(active)halo(0,0,61,c+'af');
    // Rotate about the hanging loop so the bell stays on its string.
    pen.translate(0,-27);
    pen.rotate(active?.35*Math.sin(13*dt):.06*Math.sin(m.t*5+j));
    pen.scale(active?1:.77,active?1:.77);pen.translate(0,31);
    pen.save();pen.translate(0,26);pen.rotate(.27*Math.sin(j+5*m.t)-(active?.32*Math.sin(14*dt):0));
    path('M-2 3L-6 20L0 17L4 25L3 3Z',upper?'#74ecff':'#f78840','#2f2531',1.4);
    pen.restore();ringBell(upper);
    if(active&&dt>0)oval(0,-3,38+dt*17,38+dt*17,null,'#ffeeb5',2);
    pen.restore()
  }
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
    riteBreak(left,u-.17);
    pen.restore()
  }
  if(!m.flipped){
    const target=x*2-p.x,y=p.y-35,q=clamp(1+u/1.09,0,1);
    riteThread(p.x,target,y,m.t);
    riteMirrorTarget(target,y,m.t,q)
  }
}
function drawEclipse(a,m){
  const b=eclipseStep(m),x=b.x,w=b.w,t=m.t,cam=a.cam;
  box(cam,0,1280,620,grad(0,620,'#060d2bc2','#1829535c','#332341a0'));
  // The projected moon and the safe band share one moving centreline.
  riteCorona(x,183,t,!b.outside);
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
    riteLightfall(left,len,t,b.outside,cam)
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
      riteBreath(x,cy,z,q<.36)
    }
  }else if(m.type==='kiln'&&!m.fired){
    for(let j=-1;j<=1;j++){
      const lit=j+1<m.heat;
      const x=p.x+j*22,y=p.y-107+Math.abs(j)*4;
      riteHeatScale(x,y,lit,m.t-m.hitAt)
    }
  }else if(m.type==='mirror'&&m.armed&&!m.flipped){
    const x=2*(a.cam+640)-p.x;
    if(Math.abs(x-p.x)>73)glint(x,p.y-35,4.8,'#effdff')
  }
  pen.restore()
}
