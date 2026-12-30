// Outfit changes only the artwork. Hit areas and timings remain in Powers.
function bladeSpell(a,i,f){
  const id=skins[skin].id,fox=id===3,jade=id===8,p=a.player,k=f.age/f.duration;
  const hot=jade?'#52ffc5':fox?'#ff8a30':'#78dcff',shine=fox?'#ffdf77':'#fff1b5';
  pen.save();pen.translate(i===2?p.x:f.x,i===2?p.y-36:f.y);
  pen.globalAlpha*=Math.min(1,(1-k)*4);
  if(i===0){
    const r=241*(1-.60*(1-clamp(k*2.5,0,1))**3);
    pen.rotate(k*4);pen.scale(r/100,r/100);
    for(let j=0;j<(fox?3:2);j++){
      pen.rotate(TAU/(fox?3:2));
      if(jade)printPart('lotusArc',lotusArc,-98,-111,206,150,2.5);
      else printPart('spin'+fox,()=>solarArc(fox),-98,-111,206,150,2.5);
      if(fox)foxWisp(96,19,0,.62);
      else if(jade)driftingLeaf(73,-52,.94+k,.72);
      else glint(75,-64,4,shine);
      pen.save();pen.rotate(k*1.22);
      glint(67,-46,2.23,shine);glint(45,-66,1.35,ice);pen.restore()
    }
    if(f.bonus){
      oval(0,0,79,79,null,gold,1.37);
      for(let j=0;j<8;j++){pen.rotate(TAU/8);glint(0,81,3.34,gold)}
    }
  }else if(i===1){
    pen.scale(f.face,1);
    for(let j=0;j<7;j++){
      const z=clamp((k+.09-j*.038)*5,0,1);
      if(!z)continue;
      pen.save();pen.translate(j*60,1);pen.scale(1,(.72+.24*Math.sin(.55*j))*z);
      const alt=fox&&(j%2!==0);
      if(jade)printPart('lotusSpike',lotusSpike,-40,-252,106,264,1.5);
      else printPart('quake'+fox+alt,()=>quakeShard(fox,alt),-40,-252,106,264,1.5);
      if(fox)foxWisp(12,-152-63*k,.22,1.2);
      else glint(39,-170-45*k,2.7,ice);
      const v=(k*1.4+j*.38)%1;
      glint(-7,-v*178,2.5*Math.sin(v*Math.PI),shine);
      halo(4,-8,49,hot+'89');pen.restore()
    }
  }else if(i===2){
    pen.rotate(k*2);
    oval(0,0,48,48,hot+'14',shine,1.4);
    for(let j=0;j<(fox?3:4);j++){
      pen.rotate(TAU/(fox?3:4));
      if(jade)guardLeaf();
      else printPart('parry'+fox,()=>counterScale(fox),-46,-63,92,51,2.5);
      if(fox)foxWisp(0,-48,1.45,.72)
    }
  }else if(i===3){
    const dx=f.toX-f.x,dy=f.toY-f.y,w=Math.hypot(dx,dy);
    pen.rotate(Math.atan2(dy,dx));
    pen.save();pen.scale(w/360,1-k*.7);
    printPart('strike'+id,()=>slipstream(fox,jade),-24,-26,424,54,1.5);
    pen.restore();
    if(fox)for(let j=0;j<5;j++)foxWisp(w*(j+.3)/5,Math.sin(j*5)*20,-1,.7);
    if(jade)for(let j=0;j<4;j++)driftingLeaf(w*(j+.23)/4,Math.sin(j*5)*19,k+j*.55-.7,.88);
    pen.save();pen.translate(w,0);pen.rotate(-.68);
    pen.scale(1.4-k,.84-k*.5);
    path('M-59 0L-8 -3L-5 -41L2 -4L60 0L4 3L11 37L-3 5Z',shine);
    glint(0,0,f.bonus?16:9,ice);pen.restore()
  }else{
    pen.scale(f.face,1);
    printPart('skyward'+id,()=>skyCut(fox,jade),-64,-376,188,422,1.5);
    for(let j=0;j<6;j++){
      const v=(k+j/6)%1,x=82*Math.sin(Math.PI*v);
      if(jade)driftingLeaf(x,-345*v,-.84-v*1.48,.94);
      else if(fox)foxWisp(x,-345*v,-.26,1.1);else glint(x,-345*v,4,ice)
    }
  }
  pen.restore()
}
function rangedWard(a,i,f){
  const id=skins[skin].id,ninja=id===5,dew=id===7,c=dew?'#8affce':ninja?'#dcb3ff':i===3?'#ffe6a2':'#8cfff8';
  const reflect=i===3,r=reflect?51:40,phase=f.age*(reflect?2.2:3.6);
  pen.save();pen.translate(a.player.x,a.player.y-35);
  pen.globalAlpha*=clamp((f.duration-f.age)*4,0,1);
  if(reflect){
    oval(0,0,r+2,r+2,c+'12',c+'ad',1.6);
    oval(0,0,r+6,r+6,null,c+'82',.86);
  }else{
    pen.save();pen.scale(a.player.face,1);pen.translate(-8-12*((f.age*3)%1),10);
    pen.globalAlpha*=.72+.26*Math.cos(f.age*18);
    printPart('haste'+ninja,()=>hasteWake(ninja),-108,-21,120,42,2);
    pen.restore()
  }
  const count=reflect?4:2;
  pen.rotate(phase);
  for(let j=0;j<count;j++){
    pen.rotate(TAU/count);
    if(reflect&&dew)guardLeaf();
    else if(reflect)printPart('reflect'+ninja,()=>reflectSegment(ninja),-40,-67,80,34,2);
    else path('M-32 -20Q-19 -45 16 -37Q-12 -40 -32 -20Z',c);
    pen.save();pen.translate(0,-r);
    if(dew)frogPearl(-phase-(j+1)*TAU/count,reflect?9.1:8.2);
    else if(ninja){shuriken(f.age*7,reflect?.53:.49)}
    else{halo(0,0,18,'#ffad3cab');Powers.star(reflect?8.46:8.2)}
    pen.restore()
  }
  pen.restore()
}
function ninjaFrost(f){
  const k=f.age/f.duration,r=350-290*(1-Math.min(1,f.age/.30))**3;
  pen.save();pen.translate(f.x,f.y);pen.rotate(-k*1.8);pen.globalAlpha*=clamp(2*(1-k),0,1);
  oval(0,0,r,r,'#946cff0d','#6e58d5',3.5);oval(0,0,r-1,r-1,null,'#ccedff',1.6);
  oval(0,0,r*.93,r*.93,null,'#b9a6ff',1.14);
  pen.scale(r/100,r/100);
  for(let j=0;j<6;j++){
    pen.rotate(TAU/6);
    printPart('violet-flake',violetFrost,-14,-111,104,66,3);
    pen.save();pen.translate(0,-77);shuriken(k*4,.46);pen.restore();
    pen.save();pen.rotate(.52);pen.translate(0,-98);pen.scale(.3,.3);
    printPart('ice-spire-violet',()=>stormPoint(true),-88,-38,176,72,1.5);
    pen.restore()
  }
  pen.restore()
}
function drawAnchor(f){
  const k=f.age/f.duration,id=skins[skin].id,ninja=id===5,c=ninja?'#ebaaff':'#8bffea';
  pen.save();pen.translate(f.x,f.y);pen.globalAlpha*=Math.min(1,8*(1-k));
  pen.save();pen.translate(0,34);
  printPart('anchorGround'+ninja,()=>anchorDisc(ninja),-46,-36,92,49,2);
  pen.restore();pen.translate(0,Math.sin(6*f.age)*3-5);
  printPart('anchorClock'+ninja,()=>anchorSeal(ninja),-55,-55,110,110,2);
  for(let j=0;j<16;j++){
    const angle=TAU*(j/16-.25);
    pen.save();pen.rotate(angle);
    path('M23 0L26 -1.8L29 0L26 1.8Z',j<16*(1-k)?ice:'#364052');
    pen.restore()
  }
  if(id===7)frogPearl(0,13);
  pen.rotate(2.8*f.age);
  if(ninja)shuriken(0,.85);else if(id!==7)Powers.star(13);
  for(let i=0;i<4;i++){pen.rotate(TAU/4);glint(19,0,1.52,c)}
  pen.restore()
}
