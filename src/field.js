// Each guardian has a different area attack. Coloured outlines show its full footprint.
function drawField(a){
 const f=a.field, age=a.time-f.start, live=age-f.warn;
 const q=clamp(age/f.warn,0,1),fade=clamp(1-(live-f.hold)/.17,0,1);
 const t=a.time,glow=.8+.2*Math.sin(t*14);
 const col=['#54ffbb','#ff70ce','#ff9130','#ffc477','#ff9130','#b6eeff','#73ffef','#ffcf74','#e5baff','#ffb366','#ffd270','#6ef0bc','#ff9bcc','#ffb163','#baf1ff','#7cffe6','#ffdc90','#96ffe0','#88d9ff','#ffb344'][f.kind];
 const desc=['跳過樹根','避開花印','跳過龍息','躲開龍爪','避開火柱','躲開白狼的衝撞','跳過潮水','進入光束間的空隙','衝過光圈','換到另一側',f.high?'留在地面':'跳過熱浪','躲開鹿王的落點','避開實心花印','跳過龍尾','等白狼落地再跳','躲開觸手','跳過兩側的刀刃','避開落點再跳','衝過收縮的光圈','穿過旋轉光束'][f.kind];
 pen.save();pen.globalAlpha=fade;pen.lineCap=pen.lineJoin='round';
 if(live<0){
   fieldNotice={desc,col,q};
 }
 if(f.kind>=11)guardianMark(a,f,live,q,fade,col);
 else if(f.kind>=5){drawOmen(a,f,live,q,fade,col)}
 else if(f.kind>=3)dragonField(f,live,q,fade);
 else if(f.kind===0){
   for(const [i,x] of f.spots.entries()){
     const delay=i*f.stagger,live=age-f.warn-delay;
     if(live>f.hold+.17)continue;
     const fade=clamp(1-(live-f.hold)/.17,0,1),q=clamp(age/(f.warn+delay),0,1);
     pen.save();pen.globalAlpha=fade;pen.translate(x,620);
     if(live<0){
       box(-46,-123,92,123,grad(-123,0,'#ff876000','#e733353f','#b8074670'));
       oval(0,-3,46,12,'#be203783','#40182b',4);
       oval(0,-3,45,11,null,'#ffe6b7',2);
       oval(0,-4,43*q,9,'#ff682b');
       for(let j=0;j<3;j++){
         pen.save();pen.translate(0,-28-j*18+Math.sin(t*14+j)*4);
         path('M-16 8L0 -6L16 8L0 1Z','#ffbd68','#591630',1.6);pen.restore()
       }
       for(let j=-1;j<=1;j++){
         pen.save();pen.translate(j*24,0);pen.rotate(j*.42);pen.scale(.6,.14+.08*q);
         path('M-15 0 Q-22 -56 6 -112 Q-5 -43 17 0Z','#0b9c75',ink,3);pen.restore()
       }
     }else{
       const k=Math.min(1,.27+live*10)*fade;
       pen.scale(1,k);halo(0,-45,83,'#a1ff91bf');
       for(const dir of [-1,1,0]){
         pen.save();pen.translate(dir*19,0);pen.rotate(dir*.30);pen.scale(dir?.73:1,dir?.85:1);
         path('M-19 0 Q-8 -17 -16 -37 L-29 -53 L-13 -49 Q-24 -86 8 -126 Q-1 -94 7 -75 L20 -87 L10 -60 Q27 -23 14 0Z',grad(-126,0,'#e7ff60','#2fb880','#03546b'),ink,2.6);
         path('M7 -124 Q-12 -84 0 -53 Q13 -17 4 -2 L-4 -3 Q8 -23 -6 -52 Q-18 -82 7 -124','#e8ffa4');
         path('M-21 -20 Q-15 -42 22 -49 Q-8 -36 -21 -20','#17be95',ink,1);
         pen.restore()
       }
     }
     pen.restore()
   }
 }else if(f.kind===1){
   for(const [x,y] of f.marks){
     pen.save();pen.translate(x,y);
     oval(0,0,103,103,live<0?'#cc156744':'#f02b8380','#56163d',4);
     oval(0,0,103,103,null,'#ffe1ec',1.8);
     if(live<0){
       oval(0,0,102*(1-q)+3,102*(1-q)+3,null,'#ffedaa',3);
       pen.rotate(t*.97);
       for(let i=0;i<8;i++){
         pen.rotate(TAU/8);
         path('M-10 -100 Q0 -78 10 -100 L0 -110Z','#ff649f','#450f38',1.6);
       }
     }
     pen.rotate(-t*1.6);
     const k=live<0?.34+q*.13:Math.min(1,.5+live*7)*fade;
     pen.scale(k,k);
     for(let i=0;i<10;i++){
       pen.rotate(TAU/10);
       path('M0 -5 Q-39 -51 -21 -95 L0 -83 L21 -95 Q37 -53 0 -5Z',grad(-95,0,'#ffdfef','#ff569d','#7f1e75'),'#6c114f',2);
       path('M0 -9 Q-14 -43 0 -78 Q12 -42 0 -9','#fff0b9');
     }
     halo(0,0,59,'#ffcb61e8');glint(0,0,10,'#fffdca');
     pen.restore()
   }
 }else{
   pen.save();pen.translate(a.cam,620);
   if(live<0){
     pen.globalAlpha=glow;box(0,-60,1280,60,grad(-60,0,'#b50b3570','#fb3817a0','#f55c139c'));
     box(0,-60,1280,2,'#fff1a4');box(0,-5,1280,4,'#fffdd1');
     for(let j=0;j<=14;j++){
       pen.save();pen.translate(j*96+13,-28+5*Math.sin(12*t));
       path('M-20 7L0 -12L20 7L0 -2Z','#fff7ae','#6e1526',2);pen.restore()
     }
     box(0,-9,640*q,5,'#ffed62');box(1280-640*q,-9,640*q,5,'#ffed62');
   }else{
     pen.scale(1,fade);
     for(let j=-1;j<25;j++){
       pen.save();pen.translate(j*59,0);pen.scale(1,.85+.15*Math.sin(t*32+j*.77));
       path('M-44 0 L-33 -38 L-15 -32 Q-16 -59 14 -74 Q6 -53 27 -43 L39 -54 Q37 -34 51 -23 L48 0Z',grad(-74,0,'#fff483','#ff6020','#dc1e10'),'#8d1323',2);
       path('M-28 0 Q-24 -22 4 -45 Q0 -25 21 -22 L34 -29 L39 0Z','#ffef7b');pen.restore()
     }
     box(0,-15,1280,15,'#fff6ad');
   }
   pen.restore()
 }
 pen.restore()
}

function drawOmen(a,f,live,q,fade,c){
 const cam=a.cam,hot=live>=0,t=a.time;
 const zone=(x,y,w,h)=>{
   if(w<=0)return;
   pen.save();pen.globalAlpha=fade;
   box(x,y,w,h,grad(y,y+h,c+'22',hot?c+'d4':c+'56'));
   box(x,y,w,3,c);box(x,y+h-4,w,4,c);
   box(x,y,3,h,c);box(x+w-3,y,3,h,c);
   if(!hot)box(x,y+h-8,w*q,5,'#fffaab');
   for(let i=0;i<w;i+=47){
     const k=(i*.1+t*1.3)%1,tx=x+i+14,ty=y+h*(1-k);
     if(hot){
       if(f.kind===6)oval(tx,y+6*Math.sin(t*7+i),34,10,c+'ae');
       else{
         pen.save();pen.translate(tx,y+h);
         path('M0 0l-14 -12 14 -'+Math.floor(h*.8)+' 12 '+Math.floor(h*.68)+'Z',c+'7d');
         pen.restore()
       }
       glint(tx,ty,3,'#ffffec');
     }else glint(tx,y+h*.5,1.6,c);
   }
   pen.restore();
 };
 if(f.kind===5)zone(cam,f.y-64,1280,128);
 if(f.kind===6||f.kind===10){
   if(f.high)zone(cam,0,1280,f.y);
   else zone(cam,f.y,1280,620-f.y);
 }
 if(f.kind===7){
   const safe=f.spots[0]-f.gap;
   zone(cam,0,safe-cam,620);zone(safe+2*f.gap,0,cam+1280-safe-2*f.gap,620);
   oval(f.spots[0],614,f.gap,8,'#98ffd58a','#b3fff6',2);
 }
 if(f.kind===8){
   const x=f.spots[0];
   if(!hot){oval(x,f.y,52,52,c+'36',c,3);oval(x,f.y,52*(1-q),52*(1-q),'#fffce5')}
   else for(const delay of f.echo?[0,.44]:[0]){
     const r=(live-delay)*540;
     if(r<=0)continue;
     oval(x,f.y,r,r,null,c+'55',42);oval(x,f.y,r,r,null,c,12);oval(x,f.y,r,r,null,'#fffad7',3);
   }
 }
 if(f.kind===9)zone(f.spots[0],0,640,620);
}

// Attack shapes use the live collision coordinates, including the feint and
// the reversing ring. Shape colours are reserved for high-damage boss moves.
function guardianMark(a,f,live,q,fade,c){
  const m=specialMove(f,live,a.cam),hot=live>=0,x=m.x,y=m.y;
  const shimmer=hot?ice:c,t=a.time;
  pen.save();pen.globalAlpha=fade;
  function sigil(px,w){
    oval(px,611,w,10,c+'53',c,2.5);
    oval(px,611,w*(1-q),6,c+'bb');
    for(const side of [-1,1]){
      const x=px+w*side;
      pen.save();pen.translate(x,611);path('M0 0l-5 -14 5 -9 5 9Z',shimmer,ink,1.4);pen.restore();
    }
  }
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
  function ray(angle,px,py,w,len=790){
    pen.save();pen.translate(px,py);pen.rotate(angle);
    pen.globalAlpha*=hot?1:.61;
    box(-w,-len,w*2,len*2,c+(hot?'92':'3c'));
    box(-w,-len,2,len*2,shimmer);box(w-2,-len,2,len*2,shimmer);
    if(hot)box(-8,-len,16,len*2,ice);
    pen.restore();
  }
  if(f.kind===11||f.kind===17){
    sigil(x,f.kind===11?114:94);
    if(hot){
      if(f.kind===11){
        for(let j=-2;j<=2;j++){
          pen.save();pen.translate(x+43*j,619);
          path('M-19 0Q-31 -63 13 -119 Q-1 -59 21 -22L13 0Z',grad(-110,0,ice,c,'#114d52'),ink,2.5);
          pen.restore()
        }
      }else if(live>.12)for(const sign of [-1,1]){
        const px=x+sign*m.r;
        if(px<a.cam-50||px>a.cam+1330)continue;
        halo(px,590,68,c+'b7');oval(px,606,38,11,c,ice,2);
        oval(px,579,30,37,null,c,5);glint(px,587,9,ice);
      }
    }
  }else if(f.kind===12){
    if(!hot){
      const k=1-q;
      if(q<.63){oval(m.decoy,566,58,54,'#ffdbee2c','#ffcfea',2);glint(m.decoy,566,6*k,'#ffeeec')}
      oval(f.spots[1],f.y,8+9*q,8+9*q,ice);
      oval(f.spots[1],f.y,73,73,c+'29',c,3);oval(f.spots[1],f.y,72*k,72*k,null,ice,3);
    }else{
      for(const side of [-1,1])talon(x+47*side,y,side,.78)
    }
  }else if(f.kind===13){
    if(!hot)sigil(f.spots[0],385);
    else{
      pen.save();pen.translate(x,y);pen.scale(f.dir,1);
      path('M-122 30 Q-60 -51 126 -39 Q32 -18 8 28 L-29 15 L-66 44Z',grad(-44,46,ice,c,'#af3120'),ink,3);
      path('M-99 20 Q-44 -33 109 -36 Q-26 -29 -99 20Z',ice);pen.restore()
    }
  }else if(f.kind===14){
    if(!hot){
      const px=a.cam+640-f.dir*156;
      sigil(px,70);
      pen.save();pen.translate(px,567);pen.scale(f.dir,1);
      path('M-165 0 Q14 -317 266 -2',null,c,3);pen.restore()
    }else talon(x+38*f.dir,y,f.dir,.63);
  }else if(f.kind===15){
    if(!hot)sigil(f.spots[0],228);
    else{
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
    }
  }else if(f.kind===16){
    for(const side of [-1,1]){
      const px=x+side*m.w;
      talon(px,y,-side);
      if(!hot){
        const u=px-side*(108+25*Math.sin(t*9));
        pen.save();pen.translate(u,y);pen.scale(-side,1);path('M-30 -19L5 0L-30 19L-17 0Z',c,ink,2);pen.restore()
      }
    }
  }else if(f.kind===18){
    const r=hot?m.r:328-84*q;
    oval(x,y,r,r,null,c+'58',hot?46:7);
    oval(x,y,r,r,null,c,hot?11:2);
    oval(x,y,r,r,null,ice,2);
    for(let j=0;j<16;j++){
      pen.save();pen.translate(x,y);pen.rotate(j*TAU/16+t*.2);pen.translate(r,0);
      path('M-19 0L8 -9L4 0L8 9Z',shimmer,ink,1.3);pen.restore()
    }
  }else if(f.kind===19){
    ray(m.angle,x,y,39);
    halo(x,y,111,'#ffbd429e');glint(x,y,15,ice);
    if(!hot){
      for(let j=1;j<=5;j++){
        const z=m.angle+f.dir*j*.16;
        glint(x+208*Math.sin(z),y-208*Math.cos(z),5-j*.59,ice)
      }
    }
  }
  pen.restore()
}
