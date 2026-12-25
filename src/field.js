// Crimson is reserved for the dangerous footprint before impact. The inward
// lines follow the actual strike clock. No labels or directional instructions.
function warningArea(x,y,w,h,q){
 if(w<=0||h<=0)return;
 pen.save();pen.translate(x,y);
 const red='#ff3649',tip='#ff9a99';
 box(0,0,w,h,grad(0,h,'#ed113136','#bc063124','#ff17384c'));
 box(0,0,w,2,red);box(0,h-3,w,3,red);
 for(const side of [-1,1]){
   pen.save();if(side<0){pen.translate(w,0);pen.scale(-1,1)}
   box(0,0,2,h,red);
   box(0,h-6,w*q*.5,3,tip);
   pen.translate(0,h);
   path('M0 -29L4 -21L4 -5L23 -5L30 0H0Z','#ff6565');
   pen.restore()
 }
 pen.restore()
}
function warningCircle(x,y,r,q){
 oval(x,y,r,r,'#df093338','#ff3949',3);
 oval(x,y,Math.max(1,r*(1-q)),Math.max(1,r*(1-q)),null,'#ff8387',2);
 pen.save();pen.translate(x,y);
 for(let i=0;i<4;i++){
   pen.rotate(TAU/4);pen.save();pen.translate(0,-r);
   path('M-6 0L0 -8L6 0L0 10Z','#ff5964','#98152b',1);pen.restore()
 }
 pen.restore()
}
function bossWarning(a,f,q){
 const cam=a.cam,x=f.spots[0],y=f.y;
 const area=(x,y,w,h)=>warningArea(x,y,w,h,q);
 const floor=(w,h)=>area(x-w,620-h,w*2,h);
 switch(f.kind){
 case 1:for(const [x,y] of f.marks)warningCircle(x,y,104,q);break;
 case 2:area(cam,562,1280,58);break;
 case 3:for(const px of f.spots)area(px-92,454,184,166);break;
 case 4:{
   const dx=x-f.x,dy=620-y;
   pen.save();pen.translate(f.x,y);pen.rotate(Math.atan2(-dx,dy));
   area(-52,0,104,Math.hypot(dx,dy));pen.restore();break
 }
 case 5:area(cam,y-65,1280,130);break;
 case 6:case 10:if(f.high)area(cam,0,1280,y);else area(cam,y,1280,620-y);break;
 case 7:area(cam,0,x-f.gap-cam,620);area(x+f.gap,0,cam+1280-x-f.gap,620);break;
 case 8:warningCircle(x,y,52,q);break;
 case 9:area(x,0,640,620);break;
 case 11:floor(114,119);break;
 case 12:warningCircle(f.spots[1],y,77,q);break;
 case 13:floor(386,128);break;
 case 14:
   pen.save();pen.translate(cam+640,560);pen.scale(f.dir,1);
   printPart('wolfArc',()=>{
   path('M-560 0H-276Q-124 -295 248 0H560',null,'#ff1f3d59',34);
   path('M-560 0H-276Q-124 -295 248 0H560',null,'#ff4a5c',2);
   },-584,-187,1168,216,1);
   warningCircle(-560,0,60,q);pen.restore();break;
 case 15:floor(228,178);break;
 case 16:for(const d of [-560,560])area(cam+640+d-59,y-103,118,206);break;
 case 17:floor(94,184);break;
 case 18:for(const r of [686-156*q,774-156*q])oval(x,y,r,r,null,'#ff4057',4);break;
 case 19:{
   const m=specialMove(f,0,cam);
   pen.save();pen.translate(x,y);pen.rotate(m.angle);area(-39,-792,78,1584);pen.restore();break
 }
 }
}
function impactBurst(x,y,life,r,c){
 const k=clamp(life/.38,0,1);
 if(k>=1)return;
 pen.save();pen.translate(x,y);pen.globalAlpha*=1-k*k;
 const size=r*(.23+.77*Math.sqrt(k));
 oval(0,-4,size,size*.17,null,c,6*(1-k)+1);
 oval(0,-4,size*.8,size*.1,null,'#fff8e5',2);
 for(let i=0;i<16;i++){
   const w=(i%2?-1:1)*(.2+.8*Math.abs(Math.sin(i*147))),h=.29+.58*Math.abs(Math.cos(i*36));
   pen.save();pen.translate(size*w,-r*(.21+h)*4*k*(1-k)*.64+8);
   pen.rotate(k*6+i*58);pen.scale(.76+.12*(i%4),1);
   path('M0 -8L3 1L0 6L-3 0Z',c,ice,.7);pen.restore()
 }
 pen.restore()
}
// Several interleaved flame fronts, drawn once per shape in texture space.
function paintEmber(x,y,w,h,v=0){
 pen.save();pen.translate(x,y);pen.scale(w/100,h/120);
 printPart('firePlume'+v,()=>{
   if(v===1)pen.scale(-1,1);
   halo(0,-51,78,'#ff6425a3');
   const body=v===2?'M-52 0C-49 -17 -77 -45 -40 -74Q-52 -52 -30 -46C-8 -64 -41 -100 13 -127C-18 -76 56 -74 25 -39Q54 -49 50 -72C69 -36 42 -30 58 0Z':
   'M-54 0C-42 -32 -75 -60 -30 -100Q-46 -72 -29 -60C-6 -79 19 -95 3 -128C51 -89 9 -69 31 -47Q47 -54 44 -84C76 -42 40 -30 54 0Z';
   path(body,grad(-125,0,'#ff592304','#e63912a1','#ff5217','#ffe576'));
   path('M-41 0Q-68 -44 -39 -63Q-47 -32 -20 -26C-47 -64 25 -55 13 -105C40 -68 -3 -68 20 -27Q44 -37 43 -60Q67 -20 30 0Z',grad(-102,0,'#ff732514','#ff9c22','#ffec60'));
   path('M-36 0C-22 -15 -48 -24 -39 -45C-37 -22 -19 -35 -13 -13Q-21 -36 11 -67C1 -45 17 -36 12 -21Q27 -35 30 -25L24 -16Q42 -24 48 -36Q50 -16 36 0Z',grad(-66,0,'#ffa91b66','#ffdf59','#fffed6'));
   path('M-15 -7C-6 -23 -13 -28 1 -39Q-6 -30 8 -17Q17 -8 32 -15L27 0H-28Z','#fffddd');
   path('M-45 -62Q-43 -75 -33 -86L-40 -73Z M28 -72Q20 -87 22 -94Q30 -84 28 -72Z M31 -24L49 -39L42 -28Z','#ffef86')
 },-80,-132,160,136,1.5);
 pen.restore()
}
function burnLine(x,y,w,h,t){
 pen.save();pen.translate(x,y);
 box(0,-h*.77,w,h*.77,grad(-h*.77,0,'#ff510900','#ff8a1f','#fffeae'));
 const count=Math.ceil(w/65),step=w/count;
 for(let j=0;j<count;j++){
   const u=(t*1.8+j*.381)%1;
   paintEmber((j+.5)*step,1,step*1.57,h*(.95+.12*Math.sin(t*24+j*31)),j%3);
   glint(step*(j+.5)+Math.sin(j+u*4)*13,-h*(.66+u*.65),3*(1-u)+.3,'#fff58f')
 }
 pen.restore()
}
function waveCrest(x,y,k){
 pen.save();pen.translate(x,y);pen.scale(k,k);
 printPart('surf',()=>{
   path('M-90 35Q-47 30 -29 3C-5 -30 46 -23 34 3Q23 -9 12 -1C5 16 47 32 75 31V55H-90Z',grad(-22,49,'#f0fffe','#64ffde','#12b0db85','#1837ac00'));
   path('M-78 30C-15 25 -9 -42 36 -6L23 -10L29 -7C-17 -11 19 29 66 33Q-7 30 5 1Q-5 4 -20 20L-14 10Z','#d9fffa');
   path('M-44 36Q-5 24 -4 8Q-7 16 10 33L0 30L8 40Q-20 29 -44 36Z','#96ffff');
   for(let j=0;j<7;j++)oval(-27+j*9,-7-14*Math.sin(j*.42),j%3+1,j%3+1.5,ice)
 },-94,-34,174,96,1.5);pen.restore()
}
function starTide(x,y,r,c,t){
 if(r<=0)return;
 pen.save();pen.translate(x,y);
 oval(0,0,r,r,null,c+'44',46);oval(0,0,r,r,null,c+'99',21);
 oval(0,0,r,r,null,c,9);oval(0,0,r,r,null,ice,2.3);
 oval(0,0,r+19,r+19,null,c,1.1);
 pen.rotate(.72*t);
 for(let j=0;j<16;j++){
   pen.rotate(TAU/16);
   if(j%4===0){
     pen.save();pen.translate(r,0);pen.rotate(Math.PI*.5);
     path('M-39 0L0 -12L39 0L0 12Z','#573377',ice,1.4);gemInlay(0,0,6,c);pen.restore()
   }else glint(r,0,3+j%2,c)
 }
 pen.restore()
}
function drawField(a){
 const f=a.field,t=a.time,age=t-f.start,live=age-f.warn,q=clamp(age/f.warn,0,1);
 const fade=clamp(1-(live-f.hold)/.17,0,1);
 const c=['#54ffbb','#ff70ce','#ff9130','#ffc477','#ff9130','#b6eeff','#73ffef','#ffcf74','#e5baff','#ffb366','#ffd270','#6ef0bc','#ff9bcc','#ffb163','#baf1ff','#7cffe6','#ffdc90','#96ffe0','#88d9ff','#ffb344'][f.kind];
 pen.save();pen.lineCap=pen.lineJoin='round';
 if(f.kind===0){
   for(const [i,x] of f.spots.entries()){
     const delay=i*f.stagger,u=live-delay;
     if(u>f.hold+.17)continue;
     if(u<0){warningArea(x-46,502,92,118,age/(f.warn+delay));continue}
     pen.save();pen.globalAlpha=clamp(1-(u-f.hold)/.17,0,1);
     roots(x,u,1,c);pen.restore()
   }
 }else if(live<0)bossWarning(a,f,q);
 else{
   pen.globalAlpha=fade;
   if(f.kind>=11)guardianMark(a,f,live,c);
   else if(f.kind>=5)drawOmen(a,f,live,c);
   else if(f.kind>=3)dragonField(f,live);
   else if(f.kind===1){
     for(const [x,y] of f.marks){
       pen.save();pen.translate(x,y);pen.rotate(-t*1.8);
       oval(0,0,104,104,'#ff548179','#ffe5e3',1.5);
       for(let layer=0;layer<2;layer++){
         pen.save();
         const k=(layer?.66:1)*Math.min(1,.63+live*6);
         pen.scale(k,k);pen.rotate(layer*(.36+t*3));
         printPart('bloomRing',()=>{
           for(let i=0;i<9;i++){
             pen.rotate(TAU/9);
             path('M0 -5Q-42 -50 -20 -99L0 -85L15 -100Q41 -56 0 -5Z',grad(-100,0,'#ffece5','#ff76ab','#bb145b','#531545'),'#7b214b',1.5);
             path('M0 -11Q-15 -53 -8 -77L0 -64L8 -82Q15 -38 0 -11Z',grad(-77,-11,'#ffecce','#ffbb72','#ff3b9100'));
             path('M-16 -87Q-24 -59 -9 -44M-1 -18Q6 -75 21 -90',null,'#fffed8',1.15);
             glint(0,-85,2.5,'#fff9c8')
           }
         },-108,-108,216,216,1.5);
         pen.restore()
       }
       halo(0,0,52,'#ffcb61ed');glint(0,0,11,'#fffecb');
       pen.restore()
     }
   }else burnLine(a.cam,620,1280,62,t)
 }
 pen.restore()
}
function roots(x,live,w,c){
 pen.save();pen.translate(x,620);
 const h=Math.min(1,.37+live*10);
 halo(0,-41,84,'#a1ff919f');impactBurst(0,0,live,59*w,c);
 pen.scale(w,h);
 for(const dir of [-1,1,0]){
   pen.save();pen.translate(dir*19,0);pen.rotate(dir*.30);pen.scale(dir?.73:1,dir?.85:1);
   printPart('root',()=>{
     path('M-19 0 Q-8 -17 -16 -37 L-29 -53 L-13 -49 Q-24 -86 8 -126 Q-1 -94 7 -75 L20 -87 L10 -60 Q27 -23 14 0Z',grad(-126,0,'#eeffae','#7af067','#2fb880','#03546b'),ink,2.4);
     path('M7 -124 Q-12 -84 0 -53 Q13 -17 4 -2 L-4 -3 Q8 -23 -6 -52 Q-18 -82 7 -124','#e8ffa4');
     path('M-19 0Q4 -25 -10 -47M-6 -68L2 -79L-2 -92',null,'#007968',2);
     path('M-21 -20 Q-15 -42 22 -49 Q-8 -36 -21 -20','#17be95',ink,1);
     crestLeaf(-13,-53,-.5,.89,'#bafb74');crestLeaf(11,-24,1.4,1,'#aaf79e');
   },-40,-133,80,140);
   pen.restore()
 }
 pen.restore()
}
function sunCurtain(x,w,t,c){
 if(w<=0)return;
 pen.save();pen.translate(x,0);
 box(0,0,w,620,grad(0,620,c+'3a',c+'83','#ff762284','#ffdc7de6'));
 const n=Math.max(1,Math.ceil(w/90)),step=w/n;
 for(let j=0;j<n;j++){
   const z=(t*1.65+j*.573)%1;
   pen.save();pen.translate((j+.5)*step,0);pen.scale(step/90,1);
   printPart('sunbeam',()=>{
     path('M-40 0H40L23 618H-29Z',grad(0,620,'#fff39204','#ffdf74ca','#fffbd5'));
     path('M-7 0H8L3 612H-3Z M-37 0H-33L-31 248Z','#fffceabe');
     path('M-16 32L0 352L16 32L0 517Z M-35 620L-26 530L-21 601L-8 462L-1 604L26 514L38 620Z','#fffcdd');
     path('M-29 360L0 309L29 360L0 435Z',null,'#fffccb',1.4);
     gemInlay(0,360,10,'#ffaf37')
   },-45,0,90,622,1);
   glint(0,z*620,6,ice);glint(21,(1-z)*620,3,ice);
   pen.restore()
 }
 box(0,0,3,620,'#fffada');box(w-3,0,3,620,'#fffada');pen.restore()
}
function seaSurface(cam,y,t){
 // Two continuous, counter-moving strips. Curves meet with matching tangents
 // at the tile edges, so no vertical seams are visible between breakers.
 box(cam,y+12,1280,608-y,grad(y,620,'#61edd9d3','#04b7c8ae','#123582db'));
 for(let j=0;j<2;j++){
   const drift=(t*(j?127:81))%640;
   for(let k=-1;k<3;k++){
     const x=cam+k*640+(j?drift:-drift);
     pen.save();pen.translate(x,y+(j?6:0)+Math.sin(t*9+j*2)*3.5);
     pen.globalAlpha*=j?.8:.96;
     printPart('surfBand'+j,()=>{
       const ridge=j?'M0 0C53 0 76 -15 131 -12S223 19 290 -1S375 -19 420 -5S508 13 555 1Q595 -2 640 0':'M0 0C69 0 121 -22 168 -9S232 3 302 -7S360 16 411 1S515 -16 551 -7Q608 0 640 0';
       path(ridge+'V97H0Z',grad(-17,97,ice,j?'#09b9ce':'#6af3e6','#12739900'));
       path(ridge,null,j?'#cefff0aa':ice,j?1.8:3.5);
       for(let i=0;i<36;i++){
         const tx=10+i*17.5,ty=13+11*Math.sin(i*.71+j)+18*Math.cos(i*1.9);
         oval(tx,ty,1+i%3,1+i%3,'#e2ffff87');
         if(i%4===1)oval(tx+6,ty+8,1.2,1.2,'#ffffff')
       }
     },0,-32,640,136,1.5);
     for(const [off,size] of (j?[[117,.58],[387,.86]]:[[28,.7],[228,1.32],[555,.95]])){
       const z=size+.23*Math.sin(t*9+off);
       waveCrest(off,5+6*Math.sin(t*7+off),z)
     }
     pen.restore()
   }
 }
 for(let j=0;j<30;j++){
   const v=(j*.413+t*(.72+j%3*.16))%1;
   oval(cam+j*44+14*Math.cos(v*7),620-(620-y)*v,4-j%3,5-j%3,'#9cffff3a','#d7fffeb3',1)
 }
}
function drawOmen(a,f,live,c){
 const cam=a.cam,t=a.time,y=f.y,x=f.spots[0];
 if(f.kind===5){
   pen.save();pen.translate(a.boss.x,a.boss.y);pen.scale(f.dir,1);
   halo(0,0,113,'#8ee8ffab');
   for(let j=0;j<15;j++){
     const z=(t*2.7+.41*j)%1;
     pen.save();pen.translate(67-z*437,60*Math.sin(39*j));pen.scale(.4+z,.6+j%3*.2);
     path('M8 0L-81 -8L-60 -2L-187 0L-40 4L-58 9Z','#bdeaff98');
     path('M2 0L-84 -2L-37 3Z',ice);pen.restore()
   }
   pen.restore()
 }else if(f.kind===6){
   seaSurface(cam,y,t)
 }else if(f.kind===7){
   sunCurtain(cam,x-f.gap-cam,t,c);sunCurtain(x+f.gap,cam+1280-x-f.gap,t,c)
 }else if(f.kind===8){
   starTide(x,y,live*540,c,t);
   if(f.echo)starTide(x,y,(live-.44)*540,c,-t)
 }else if(f.kind===9){
   sunCurtain(x,640,t,c);impactBurst(x+320,620,live,316,c)
 }else{
   pen.save();pen.translate(cam,f.high?0:620);
   if(f.high)pen.scale(1,-1);
   const h=f.high?y:620-y;
   box(0,-h,1280,h,grad(-h,0,'#ffc5434d','#ff5732ae','#ffeb95cf'));
   burnLine(0,0,1280,h,t);pen.restore()
 }
}
function guardianMark(a,f,live,c){
  const m=specialMove(f,live,a.cam),x=m.x,y=m.y,t=a.time;
  pen.save();
  function talon(px,py,side,k=1){
    pen.save();pen.translate(px,py);pen.scale(side*k,k);
    halo(0,0,112,c+'7a');
    path('M-24 -108 Q67 -7 15 98 L12 63 L-22 92 Q6 8 -32 -60 L-7 -42Z',grad(-98,91,ice,c,'#1f3357'),ink,2.5);
    path('M-19 -98 Q52 0 17 82 Q35 -10 -19 -98Z',ice);
    path('M-10 -52 Q19 -27 17 26 L6 17 L-11 43 Q2 7 -10 -52Z',grad(-52,41,'#634325','#102347','#05182a'),gold,1.4);
    path('M5 -21 L12 -3 L6 14 L1 -3Z',c,ice,1.1);
    for(let y=-50;y<65;y+=31)glint(1,y,2.8,'#fff8cb');
    pen.restore();
  }

  if(f.kind===11)roots(x,live,2.12,c);
  else if(f.kind===17){
    impactBurst(x,620,live,124,c);
    if(live<.32){
      halo(x,527,122,'#42eebbab');
      for(let j=0;j<3;j++)oval(x,614-165*((j/3+live*3)%1),92-j*6,17,null,c,3)
    }
    if(live>.12)for(const side of [-1,1]){
      const px=x+side*m.r;
      if(px<a.cam-50||px>a.cam+1330)continue;
      pen.save();pen.translate(px,583);pen.scale(side,1);
      path('M32 5Q-6 -65 -125 4L-53 -4L-96 18Q-33 -4 22 34Z',grad(-44,30,c+'00',c,'#41dec411'));
      halo(0,4,57,c+'bb');oval(0,1,27,34,null,c,5);
      oval(0,0,21,29,null,ice,2);gemInlay(0,0,13,c);pen.restore()
    }
  }else if(f.kind===12){
    for(const side of [-1,1]){
      talon(x+47*side,y,side,.78);
      pen.save();pen.translate(x+50*side,y);pen.rotate(t*6);
      for(let i=0;i<5;i++){pen.rotate(TAU/5);path('M0 35Q-19 46 -4 70L0 65L6 69Q14 45 0 35Z','#ff79a98d','#ffd5e0',1)}
      pen.restore()
    }
  }else if(f.kind===13){
    pen.save();pen.translate(x,y);pen.scale(f.dir,1);
    for(let i=0;i<4;i++)paintEmber(-90+i*44,42,60,73+16*Math.sin(i+t*26),i%3);
    path('M-122 30Q-60 -51 126 -39Q32 -18 8 28L-29 15L-66 44Z',grad(-44,46,ice,c,'#af3120'),ink,3);
    path('M-99 20Q-44 -33 109 -36Q-26 -29 -99 20Z',ice);
    for(let i=0;i<4;i++){gemInlay(-65+i*26,12-i*9,8-i,'#fc6f30')}
    pen.restore()
  }else if(f.kind===14){
    talon(x+38*f.dir,y,f.dir,.63);
    for(let j=0;j<8;j++)glint(x-f.dir*((t*548+j*31)%196),y+47*Math.sin(j*13),3,c)
  }else if(f.kind===15){
      waveCrest(x,590,1.05);
      pen.save();pen.translate(x,620);pen.scale(-f.dir,m.height/300);
      path('M-42 0 C-51 -98 77 -203 -6 -300 C103 -233 12 -83 49 0Z',grad(-300,0,ice,c,'#0d5367'),ink,3);
      path('M-36 -1C-39 -90 60 -200 -5 -295 Q69 -241 15 -99 Q0 -48 9 0Z',grad(-296,0,'#6cf4ed','#175a72','#191b40'),ink,2);
      path('M-15 -273 L-4 -325 L33 -290 L48 -244 L18 -272 L4 -245Z',grad(-325,-245,'#fff9c6','#b27941','#0f2a47'),ink,3);
      path('M2 -311 L15 -288 L6 -273 L-5 -290Z',ice,gold,2);
      for(let i=1;i<=7;i++){
        const off=[0,22,21,26,33,39,39,29][i];
        oval(off,-36*i,9,13,'#124562',ink,2);
        oval(off,-36*i,6,8,'#2ea68f','#e8e9bf',1.5)
      }
      pen.restore()

  }else if(f.kind===16){
    for(const side of [-1,1]){
      const px=x+side*m.w;
      for(let i=2;i>0;i--){
        pen.save();pen.globalAlpha*=.39/i;talon(px+side*29*i,y,-side,1-i*.12);pen.restore()
      }
      talon(px,y,-side)
    }
  }else if(f.kind===18)starTide(x,y,m.r,c,-t);
  else if(f.kind===19){
    pen.translate(x,y);pen.rotate(m.angle);
    for(const side of [-1,1]){
      pen.save();pen.scale(side,side);
      printPart('corona',()=>{
        const beam=pen.createLinearGradient(-49,0,49,0);
        ['#ff5a0300','#ff9518a1','#ffe576','#ffffff','#ffe576','#ff9518a1','#ff5a0300'].forEach((c,j)=>beam.addColorStop(j/6,c));
        box(-49,0,98,790,beam);
        path('M-33 0L-39 790L-36 790L-27 0Z M39 0L32 790L36 790Z','#fff7ac');
        for(let j=0;j<6;j++){pen.translate(0,122);path('M-34 0L0 -52L34 0L0 52Z',null,'#fff8cd',2)}
      },-50,0,100,790,1);
      for(let i=0;i<6;i++)glint(27*Math.sin(t*9+i*5),(i*132+t*527)%790,4,ice);
      pen.restore()
    }
    halo(0,0,111,'#ffbd429e');gemInlay(0,0,31,c);glint(0,0,11,ice)
  }
  pen.restore()
}
