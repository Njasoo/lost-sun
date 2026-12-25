// Outfit changes only the artwork. Hit areas and timings remain in Powers.
function bladeSpell(a,i,f){
  const fox=skins[skin].id===3,p=a.player,k=f.age/f.duration;
  const hot=fox?'#ff6930':'#78dcff',shine=fox?'#ffdf77':'#fff1b5';
  pen.save();pen.translate(i===2?p.x:f.x,i===2?p.y-36:f.y);
  pen.globalAlpha*=Math.min(1,(1-k)*4);
  if(i===0){
    const r=241*(1-.60*(1-clamp(k*2.5,0,1))**3);
    pen.rotate(k*4);pen.scale(r/100,r/100);
    for(let j=0;j<(fox?3:2);j++){
      pen.rotate(TAU/(fox?3:2));
      if(fox){
        path('M-59 -76C15 -136 127 -57 96 31Q98 -6 82 -19L86 -1Q66 -86 -30 -79L-17 -83Z',grad(-100,31,'#ff552e','#ffc034','#ffe58730'));
        path('M-48 -86Q63 -132 99 -1Q61 -107 -48 -86Z','#fffee9');
        foxWisp(96,19,0,.62);
      }else{
        path('M-90 -44Q-21 -147 72 -71Q111 -32 94 35Q102 -37 61 -67Q-21 -121 -90 -44Z',ice,hot,.8);
        path('M-57 -66Q49 -134 88 13Q42 -107 -57 -66Z',hot+'ac');
        glint(75,-64,4,shine)
      }
    }
    if(f.bonus){oval(0,0,79,79,null,gold,2);for(let j=0;j<8;j++){pen.rotate(TAU/8);glint(0,81,4,gold)}}
  }else if(i===1){
    pen.scale(f.face,1);
    for(let j=0;j<7;j++){
      const z=clamp((k+.09-j*.038)*5,0,1);
      pen.save();pen.translate(j*60,1);pen.scale(1,(.72+.24*Math.sin(.55*j))*z);
      if(fox){
        paintEmber(0,0,84,236,j%3);
        foxWisp(12,-152-63*k,.22,1.2)
      }else{
        path('M-29 0L-2 -67L5 -43L51 -248L34 -74L58 -94L21 0Z',grad(-248,0,ice,hot,'#25679c','#18305d'),ink,2);
        path('M-1 -8L48 -240L19 -39L34 -69L12 0Z',ice);
        path('M-27 -22L-18 -85L-10 -68Z M34 -91L49 -148L46 -98Z',gold)
      }
      halo(4,-8,49,hot+'ce');pen.restore()
    }
  }else if(i===2){
    pen.rotate(k*2);
    oval(0,0,48,48,hot+'1a',shine,1.8);
    for(let j=0;j<(fox?3:4);j++){
      pen.rotate(TAU/(fox?3:4));
      if(fox){
        path('M-42 -18Q-24 -68 33 -34Q-20 -55 -42 -18Z',hot,shine,1);
        foxWisp(0,-48,1.45,.72)
      }else{
        path('M-34 -37Q0 -66 34 -37L24 -32Q0 -50 -24 -32Z',grad(-58,-32,ice,'#405174',gold),ink,1.8);
        gemInlay(0,-49,6,hot)
      }
    }
  }else if(i===3){
    const dx=f.toX-f.x,dy=f.toY-f.y,w=Math.hypot(dx,dy);
    pen.rotate(Math.atan2(dy,dx));
    pen.save();pen.scale(w/360,1-k*.7);
    path('M-18 0L64 -5Q199 -28 395 -1Q180 2 123 17Z',hot+'ce');
    path('M-12 0L128 -4L379 0L101 4Z',ice);
    if(!fox)path('M14 9L308 -18L168 -1Z M89 -13L372 10L278 11Z',gold);
    pen.restore();
    if(fox)for(let j=0;j<5;j++)foxWisp(w*(j+.3)/5,Math.sin(j*5)*20,-1,.7);
    glint(w,0,f.bonus?16:9,shine)
  }else{
    pen.scale(f.face,1);
    path('M-56 25Q147 -99 -37 -369Q192 -122 -8 31Z',grad(-369,31,hot+'00',hot,shine),shine,1.4);
    path('M22 -29Q153 -178 -32 -366Q128 -164 22 -29Z',ice);
    for(let j=0;j<6;j++){
      const v=(k+j/6)%1,x=82*Math.sin(Math.PI*v);
      if(fox)foxWisp(x,-345*v,-.26,1.1);else glint(x,-345*v,4,ice)
    }
  }
  pen.restore()
}
function rangedWard(a,i,f){
  const ninja=skins[skin].id===5,c=ninja?'#cca1ff':'#ffe6a2',r=i===3?52:37;
  pen.save();pen.translate(a.player.x,a.player.y-35);pen.rotate(f.age*2.2);
  pen.globalAlpha*=clamp((f.duration-f.age)*4,0,1);
  if(i===3)oval(0,0,r,r,c+'20',c,1.8);
  for(let j=0;j<(i===3?4:2);j++){
    pen.rotate(i===3?TAU/4:TAU/2);
    pen.save();pen.translate(r,0);
    if(ninja){
      path('M-9 -32Q17 -5 -6 19L-1 -5Z','#b794ff9c');
      shuriken(f.age*7,.57)
    }else{halo(0,0,18,'#ffac39b0');Powers.star(9)}
    pen.restore()
  }
  pen.restore()
}
function ninjaFrost(f){
  const k=f.age/f.duration,r=350-290*(1-Math.min(1,f.age/.30))**3;
  pen.save();pen.translate(f.x,f.y);pen.rotate(-k*1.8);pen.globalAlpha*=clamp(2*(1-k),0,1);
  oval(0,0,r,r,'#946cff13','#abb9ff',2);
  pen.scale(r/100,r/100);
  for(let j=0;j<6;j++){
    pen.rotate(TAU/6);
    path('M0 -100L36 -65L86 -50L8 -84L0 -49L-8 -83Z',grad(-100,-50,'#e4feff','#80e7ff','#7a5bc834'),'#7561b4',.6);
    path('M0 -96L3 -80L0 -62L-3 -80Z',ice);
    pen.save();pen.translate(0,-77);shuriken(k*4,.46);pen.restore()
  }
  pen.restore()
}
function drawAnchor(f){
  const k=f.age/f.duration,ninja=skins[skin].id===5,c=ninja?'#dcadff':'#89ffeb';
  pen.save();pen.translate(f.x,f.y);pen.globalAlpha*=Math.min(1,8*(1-k));
  oval(0,34,36,7,'#133e5d85',c,1.6);
  oval(0,34,25,4,null,ice,1);
  halo(0,0,44,ninja?'#8f5affe0':'#14e5bbd4');
  pen.translate(0,Math.sin(6*f.age)*4);
  oval(0,0,22,22,'#04213bbd',c,1);
  for(let j=0;j<16*(1-k);j++){
    const angle=TAU*(j/16-.25);
    oval(25*Math.cos(angle),25*Math.sin(angle),1.55,1.55,ice)
  }
  pen.rotate(2.8*f.age);
  if(ninja)shuriken(0,.9);else Powers.star(13);
  for(let i=0;i<4;i++){pen.rotate(TAU/4);glint(25,0,2.2,c)}
  pen.restore()
}
