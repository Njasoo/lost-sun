// Reusable pieces for the nine signature attacks. The shapes and local
// bounds are constant. Only pose and opacity follow the combat clock.
function riteSeed(x,y,k,phase){
  pen.save();pen.translate(x,y);pen.rotate((1-k)*4.8+.09*Math.sin(phase*12));
  halo(0,0,36,'#b8ff64c8');
  printPart('riteSeed',()=>{
    pairArt(()=>{
      path('M2 -4C12 -24 18 -8 26 -21Q24 -5 6 0Z',grad(-21,-1,'#ffffbe','#96ff7c','#20816b'),ink,1.5);
      incise('M5 -3Q9 -10 20 -12','#d8ff9c',1.1)
    });
    path('M0 -15Q23 -4 0 15Q-23 -4 0 -15Z',grad(-15,15,'#fbffcf','#b7ff64','#42bea5','#094458'),ink,2);
    path('M-8 0L0 9L8 0L0 15Z','#135945');
    incise('M-7 -4L0 -12L6 -6M-6 -1L0 8L7 -1','#f8ffc4',1.2);
    glint(0,-3,2.3,'#ffffd7')
  },-30,-24,60,44);
  pen.restore()
}
function ritePetal(){
  printPart('ritePetal',()=>{
    path('M0 9C-14 1 -8 -13 -3 -12L0 -8L4 -12C12 -8 9 5 0 9Z',grad(-11,8,'#fff7bd','#ff8eaf','#be104a'),'#621944',1.5);
    incise('M-5 -7Q-9 -1 -2 4M3 -7L0 2','#fff0db',1.3);
    glint(0,6,1.65,'#ffffed')
  },-13,-15,26,30)
}
function riteHeatScale(x,y,lit,age){
  pen.save();pen.translate(x,y);
  if(lit){
    const k=1+clamp(1-age/.22,0,1)*.28;
    pen.scale(k,k);halo(0,0,24,'#ff7219b5')
  }
  printPart('riteHeat'+lit,()=>{
    path('M0 -13L8 -9L11 -12L10 1Q8 9 0 13Q-10 8 -10 1L-11 -12L-7 -9Z',
      grad(-14,12,'#7c3532','#271224','#100e27'),lit?'#fff292':'#c79575',1.45);
    if(!lit){
      path('M0 -6L4 0L0 6L-4 0Z','#754749','#edb981',1.1);
      incise('M-7 0L0 9L7 0','#c58455',.9)
    }else{
      path('M0 9Q-13 3 -5 -6L-4 -1Q1 -6 -2 -11Q5 -8 5 -2L8 -5Q10 4 0 9Z',grad(-8,8,'#fff476','#ff792d','#ef3119'));
      path('M0 7Q-5 5 -3 -2L-1 1L2 -5Q7 2 0 7Z','#fff6ab')
    }
  },-15,-16,30,32,2.5);
  pen.restore()
}
function riteCurrent(x,y,t,flow){
  pen.save();pen.translate(x,y);
  const force=Math.min(1,Math.abs(flow)/160);
  pen.globalAlpha*=.19+.68*force;
  pen.scale((flow<0?-1:1)*(.36+.68*force),.8+.14*Math.cos(t*2));
  printPart('riteDrift',()=>{
    path('M-100 2Q-62 -8 -21 -3Q6 1 21 0L11 -9Q24 -5 34 3Q21 3 9 9L17 3Q-21 3 -45 0Q-64 -2 -100 2Z',enamel(-104,0,30,0,'#7bd8ed00','#91f6ff79','#c5ffff'));
    incise('M-48 -6Q-27 -6 -5 -4M-22 5L-4 6','#c6ffff91',.9);
    oval(5,-6,2,2,null,'#dafff9',1)
  },-106,-13,146,26,1.5);
  pen.restore()
}
// The stinging bell must remain visible where the current carries it in
// front of the keeper. The front highlight leaves the player unobscured.
function riteJelly(x,y,t,fade){
  pen.save();pen.translate(x,y);pen.globalAlpha*=fade;
  halo(0,0,63,'#ff548ec7');
  for(let d=-2;d<=2;d++){
    pen.save();pen.translate(d*10,0);pen.rotate(.34*Math.sin(6*t+d));pen.scale(d%2?-1:1,d%2?.70:.91);
    printPart('riteTendril',()=>{
      path('M-4 0C-11 16 12 24 0 44Q-5 51 0 55C20 30 -2 16 4 0Z',grad(0,54,'#fff5c0','#ff7a99','#cf2472'),ink,1.35);
      incise('M-1 10Q10 30 3 41','#ffe9f9',1.5);
      oval(0,51,2.4,3,'#ffccea','#881853',1)
    },-12,-4,26,64);
    pen.restore()
  }
  pen.scale(1+.055*Math.cos(t*7),1-.08*Math.cos(t*7));
  printPart('riteTideJelly',()=>{
    const s='M-42 7C-46 -54 45 -54 42 7L30 -2L19 8L8 0L0 8L-12 1L-19 8L-29 -1Z';
    path(s,grad(-42,8,'#fffede','#ffbdd5','#f04386','#5e184f'),ink,2.4);
    pairArt(()=>{
      path('M-36 -7Q-31 -28 -10 -32Q-24 -23 -23 0L-31 -6Z','#ffdee868');
      path('M-33 -11Q-27 -27 -9 -33Q-23 -25 -25 -16Z','#fff4ce');
      incise('M-39 1L-29 -6L-20 3L-10 -4L0 4M-21 -15Q-21 -22 -9 -30','#ffe4a7',1.8);
      oval(-28,-11,2.6,2.6,'#fff7c9','#b73b7e',1);
      oval(-23,-17,1.6,1.6,'#fff2de');
      path('M0 -29L-12 -21L-19 -20L-10 -6L0 0Z','#9d1f59','#ffb580',1.6)
    });
    gemInlay(0,-16,10,'#ff246d','#fff2bc');glint(-8,-24,3,'#fff9ed')
  },-48,-47,96,62);
  pen.restore()
}
function riteBreath(x,y,z,low){
  pen.save();pen.translate(x,y);
  printPart('riteAir'+low,()=>{
    oval(0,0,9,9,'#061930e9',ink,2.5);
    oval(0,0,8.5,8.5,null,low?'#ff666e':'#b7ffff',1.5);
    incise('M-6 -2Q-4 -6 0 -6M5 4L3 6','#e1ffff9c',1.1)
  },-12,-12,24,24,2.5);
  if(z>0){
    oval(0,0,z*6,z*6,low?'#fc344d':'#43e3ec');
    oval(-2,-2,1.6,1.6,ice)
  }
  pen.restore()
}
function riteWolfWake(x,y,dir,t,u){
  pen.save();pen.translate(x,y);pen.scale(dir,1);
  const opening=clamp(u*6,0,1),stream=.97+.05*Math.sin(t*21);
  pen.globalAlpha*=.43+.57*opening;
  // A taper in the lee of each shoulder. Keep the head and paws clear.
  for(const side of [1,-1]){
    pen.save();
    pen.translate(-42-9*side,side*(36+3*Math.sin(t*29+side)));
    pen.scale((.19+.81*opening)*stream*(side<0?.82:1),side);
    printPart('riteRush',()=>{
      path('M22 2Q-10 18 -111 -4L-86 5Q-213 -23 -345 3Q-213 -7 -164 6L-233 10Q-119 7 -82 15L-107 17Q-15 28 22 2Z',
        enamel(-337,0,18,0,'#3376d500','#4cb5db95','#6af4ffd4','#faffff'));
      path('M17 7Q-29 29 -98 18L-70 17Q-113 9 -159 10Q-63 4 -43 12Q-2 16 17 7Z','#edffffc8');
      path('M-38 24L-103 29L-61 26L-166 22L-230 30L-169 20Z','#89e4ffa9');
      incise('M14 -2Q-24 6 -89 -7M-118 -5L-159 -9L-276 -2','#c2ffffcf',1.5)
    },-350,-24,378,60,1.5);
    pen.restore()
  }
  for(let j=0;j<10;j++){
    const q=(t*3.7+j*.381)%1;
    pen.save();pen.translate(-66-q*314*opening,Math.sin(j*4.51)*(32+q*26));pen.scale(.48+q,.48+q);
    pen.globalAlpha*=1-q*.88;
    if(j%3===1){
      pen.rotate(j-q*.57);
      path('M8 -4L-4 6L-16 7L-8 -2Z','#82d6fd','#dbfbfc',1.1);
      path('M7 -3L-5 5L-4 0Z','#effffb')
    }else path('M19 0L-58 -3L-32 0L-116 3Z',ice);
    pen.restore()
  }
  pen.restore()
}
function riteRampart(t){
  // All seven teeth break the surface on the contact beat. Their recoil
  // travels away from the shield and fades where the red floor ended.
  const k=clamp(t/.23,0,1);
  box(0,-30,640,177,grad(-30,147,'#ff971533','#ffbf5b86','#fff6b6d2'));
  for(let j=0;j<7;j++){
    const sway=Math.sin(j*2.31-t*18);
    pen.save();pen.translate(34+j*90,146);
    pen.scale(.91,(j%2?.73:.92)+.12*sway+.06*(1-k));
    if(j%2)printPart('riteBashSplit',()=>{
      const edge='#723525';
      path('M-34 -2L-29 -56L-37 -121L-16 -103L-19 -132L6 -84L39 -114L24 -66L64 -96L29 -32L42 -40L27 -2Z',
        grad(-132,0,'#fff1a1','#eba13a','#733120','#3c1831','#ffbc40'),edge,2);
      path('M-32 -108L-21 -42L-7 -12L-18 -69L-11 -94Z M56 -85L30 -64L17 -29L33 -43Z','#ffda72');
      path('M-29 0L-9 -68L28 -103L16 -48L0 -14L4 -40Z','#4b202d');
      incise('M-12 -71L34 -111L-3 -49L-19 -37M26 -36L57 -85M-32 -60L-28 -31L-10 -17','#ffed98',2);
      path('M-34 0L-35 -40L-16 -13L-19 -45L-3 -25L5 -63L23 -79L-4 -11L51 -49L30 -20L42 -17L21 0Z',
        grad(-65,0,'#ffe56d55','#ffcb39','#fffda7'));
      path('M-26 0L-17 -11L-8 -5L-5 -26L0 -14L14 -28L8 -11L28 -16L23 0Z','#fffde4')
    },-40,-140,110,148,1.5);
    else printPart('riteBash',()=>{
      const slab='M-31 0L-27 -38L-8 -55L-10 -78L50 -165L45 -103L19 -55L32 -67L19 -2Z';
      path('M-6 -49L59 -113L44 -45L49 -53L25 0H-11Z',grad(-113,0,'#ffe08a88','#bd692e','#421c26'), '#ffe19f',1.5);
      path(slab,grad(-165,0,'#fff5be','#e6a441','#854125','#552236','#ffb432'),'#602932',2.4);
      path('M47 -155L-3 -69L1 -52L25 -87Z M-23 -37L-5 -51L1 -41L-15 -9L-26 -7Z','#ffdf81');
      path('M1 -58L24 -82L11 -46L21 -51L12 -10L0 1L-14 -1L-1 -36L-8 -46Z','#381c32');
      incise('M50 -160L10 -72L-8 -55L2 -42L-11 -11L-25 0M-29 -32L-10 -53L-7 -74L45 -158','#fff6b2',2.5);
      path('M-3 -38L16 -56L2 -26L20 -37L6 -12L17 -25L9 -1H-15Z',grad(-50,0,'#ffbf3980','#ffcd51','#fffdd2'));
      path('M-28 0L-6 -24L-11 -9L1 -18L-2 -8L12 -14L6 0Z','#ffffcf')
    },-38,-172,104,180,1.5);
    pen.restore();
    const side=(j%2===1)?1:-1,dx=42+j*90+side*16*k;
    pen.save();pen.translate(dx,145-(46+j%3*29)*4*k*(1-k)-22);pen.rotate(j*17+k*4*side);
    path('M0 -11L5 -1L2 5L-6 2Z','#ffca6a','#7b3627',1.4);
    path('M0 -11L1 0L-5 2Z',ice);
    pen.restore();
    glint(44+j*90,124-(j%3*25)-98*k,2.5+1.7*sway,ice)
  }
  box(0,141,640,6,'#ffeb82b8');box(0,145,640,2,'#fffdec');
  impactBurst(87,145,t,105,'#ffcf6b')
}
function riteAirChord(high){
  const light=high?'#c2ffff':'#fff0ad',mid=high?'#46e6ff':'#ffbf40',shade=high?'#0b5bad':'#bc5212';
  printPart('riteWind'+high,()=>{
    // Sweeping air follows the contours of the wind chime's wings.
    const wind='M0 -3C78 0 126 52 214 25Q260 9 291 -27Q289 -14 278 0Q327 -18 365 -43Q345 -15 321 -5C444 -12 493 44 562 24L531 35Q571 39 631 3Q606 33 539 53Q469 59 428 32L449 51Q422 28 355 19C276 11 226 75 155 58Q72 44 0 -3Z';
    path(wind,grad(-43,58,light+'e6',mid+'87',shade+'90',mid+'52'),light+'be',1.6);
    path('M6 -2C88 19 151 83 245 24Q294 -4 344 -24Q306 5 286 10Q365 -11 446 23Q474 45 542 46C480 60 420 12 343 10Q279 8 209 46Q164 61 130 42Q68 17 6 -2Z',light+'e3');
    incise('M65 -13C154 58 221 7 238 -14C224 -23 187 14 202 19C235 29 258 -13 254 -34M267 -32L255 -7M380 -38Q493 29 573 -20Q546 -34 529 -20C548 5 587 -11 621 -34',light+'e4',2);
    incise('M71 42Q143 82 194 68M468 55Q511 76 551 63M476 -12Q586 15 630 -54',mid+'b3',1.8);
    path('M308 -29Q338 -52 378 -65Q361 -44 308 -29M546 14Q594 0 626 -21Q591 11 546 14Z',light);
    path('M139 0Q158 -14 174 -11Q158 -2 139 0Z M381 -24Q419 -24 453 -4Q428 -7 381 -24Z',mid);
  },-8,-82,648,172,1.25)
}
function ritePeal(a,y,h,high,age){
  const k=clamp(age/.23,0,1),c=high?'#acfbff':'#ffe899';
  box(a.cam,y,1280,h,high?grad(y,y+h,'#06396ca0','#39cced57','#68f2f6ad'):grad(y,y+h,'#ffba56a3','#ffbd393d','#ed652f82'));
  const rim=high?y+h:y;
  box(a.cam,rim-(high?3:0),1280,3,c);
  pen.save();pen.translate(a.cam+640,y+h*.5);
  const tiers=high?3:2;
  for(let i=0;i<tiers;i++){
    const sy=(high?1:-1)*(i%2?-1:1);
    const v=(i/(tiers-1)-.5)*h*(high?.55:.40)+Math.sin(k*4+i)*h*.037;
    pen.save();pen.translate(0,v);
    pen.scale(.95+.05*k,sy*(high?1.24:.38));
    pen.globalAlpha*=i===0?.95:.77;
    pairArt(()=>riteAirChord(high));pen.restore()
  }
  // Small, detached seed leaves accelerate outward with the wave fronts.
  for(let j=0;j<16;j++){
    const q=(k*.67+(j>>1)*.38197)%1,dir=j%2?1:-1;
    const x=q*613*dir,v=Math.sin(j*2.26-k*3)*h*.29;
    pen.save();pen.translate(x,v);pen.scale(dir,1);
    pen.rotate(.63*Math.sin(j+k*7));
    pen.globalAlpha*=Math.min(1,q*5,(1-q)*8);
    printPart('riteWindLeaf'+high,()=>{
      path('M-19 4Q-11 -8 9 -4L17 -6Q8 8 -19 4Z',grad(-6,6,ice,c,high?'#008baf':'#ec793a'),high?'#115684':'#92522b',1.15);
      incise('M-20 5Q-8 2 12 -3M-5 1L-2 -3M4 0L9 1',ice,1.1)
    },-23,-10,44,20);
    if(j%3===0)glint(6,-3,3,ice);
    pen.restore()
  }
  const rx=100+530*k,ry=h*(.11+.25*k);
  for(let i=0;i<2;i++){
    const size=1-i*.22;
    oval(0,0,rx*size,ry*size,null,i?c:'#faffea',i?1.6:2.6)
  }
  pen.restore()
}
function riteMirrorTarget(x,y,t,q){
  pen.save();pen.translate(x,y);
  const flat=clamp((635-y)/74,.65,1);
  pen.scale(1,flat);
  halo(0,0,107,'#83c6f8a6');
  pen.rotate(t*.84);
  printPart('riteLens',()=>{
    oval(0,0,55,55,enamel(-46,-33,39,42,'#2d134cb8','#3767be96','#92e9f09e','#1f245cd9'),'#ffe0ac',2.2);
    oval(0,0,51,51,null,'#162656',1.9);
    oval(0,0,45,45,null,'#a4f4ffbd',1.75);
    path('M-46 4Q-45 -39 -9 -46L-23 -28L-14 -31L-34 11L-33 2L-39 17Z','#edfefe7e');
    for(let j=0;j<8;j++){
      pen.rotate(TAU/8);
      const major=j%2===1;
      path(major?'M-17 -49L-8 -57L0 -75L8 -57L17 -49L6 -47L0 -38L-6 -47Z':'M-12 -51L0 -64L12 -51L0 -45Z',
        grad(-68,-42,ice,'#f7da92','#9266a2','#272653'),'#24193f',2);
      path(major?'M-6 -54L0 -70L6 -54L0 -44Z':'M-5 -54L0 -60L6 -54L0 -50Z',
        grad(-65,-46,'#dffbff','#71ffff','#6e61da'),'#423367',1.2);
      incise('M-12 -43L-24 -38M-21 -48L-22 -53','#fff1da',1.4)
    }
  },-81,-81,162,162);
  pen.rotate(-t*2.35);
  const r=clamp(1-q,.08,1)*36;
  oval(0,0,r,r,null,'#c7deff',2.2);
  printPart('riteLensStar',()=>{
    path('M-27 0L-6 -7L0 -31L6 -7L27 0L7 6L0 31L-7 6Z',grad(-31,31,'#eeffff','#88bbff','#8f8fe7'),'#211b4e',2);
    gemInlay(0,0,12,'#8cf6ff','#ffe4b0')
  },-31,-35,62,70);
  pen.restore()
}
function riteThread(px,tx,y,t){
  const span=tx-px,dir=span>0?1:-1,length=Math.abs(span);
  if(length<49)return;
  pen.save();pen.translate(px,y);
  const h=Math.min(120,length*.34);
  pen.scale(dir*length/480,h/120);
  printPart('riteThread',()=>{
    incise('M0 0Q240 -240 480 0','#3c2b7e79',4.2);
    incise('M0 0Q240 -240 480 0','#fff5dccc',2);
    incise('M32 -16Q241 -212 449 -16','#a5e9ff91',1.6)
  },-6,-128,492,136,1.5);
  pen.restore();
  for(let j=0;j<7;j++){
    const k=(j/7+t*.71)%1;
    if(k<.04||k>.93)continue;
    pen.save();pen.translate(px+span*k,y-h*4*k*(1-k));
    pen.scale(dir,1);pen.rotate(Math.atan(h*4*(2*k-1)/length));
    path('M-12 0L-3 -4L11 0L-3 4Z','#7b93ed','#201e55',1.4);
    path('M-8 0L-3 -3L10 0Z','#fbfff8');
    glint(4,0,2.1,ice);
    pen.restore()
  }
}
function riteBreak(x,t){
  const k=clamp(t/.34,0,1);
  box(x,0,640,620,grad(0,620,'#3223819b','#b28df692','#4736c3be','#302f8ae8'));
  // A break runs from the mirror to the corners as the cast goes live.
  // Cuts and facets stay inside this half of the arena.
  pen.save();pen.translate(x+320,329);
  const spread=.72+.28*Math.min(1,k*4);
  pen.scale(spread,spread);
  printPart('riteShatter',()=>{
    const cuts='M0 0L-39 -82L-32 -111L-86 -200L-66 -224L-77 -319M-32 -111L-125 -121L-196 -202L-317 -178M-196 -202L-176 -321M-125 -121L-317 -72M-317 3L-216 38L-117 5L-64 28L0 0L46 -83L132 -90L154 -156L227 -170L317 -293M154 -156L174 -318M132 -90L283 -37L317 -64M0 0L109 37L153 12L231 29L317 -13M231 29L270 143L317 178M109 37L128 144L225 286M0 0L-73 121L-53 159L-154 251L-156 287M-73 121L-200 108L-249 190L-317 213M-200 108L-216 38M-53 159L68 211L81 284M68 211L128 144';
    path('M0 0L-39 -82L-32 -111L-125 -121L-317 -72L-216 38L-117 5L-64 28Z M0 0L46 -83L132 -90L154 -156L174 -318L-77 -319L-66 -224L-86 -200L-32 -111L-39 -82Z',grad(-246,40,'#4f5af514','#221679ba'));
    path('M-125 -121L-196 -202L-317 -178L-317 -72Z M0 0L109 37L153 12L231 29L317 -13L317 -64L283 -37L132 -90L46 -83Z M0 0L-73 121L-53 159L68 211L128 144L109 37Z M-200 108L-249 190L-317 213L-317 3L-216 38Z',grad(-196,211,'#4e5baf54','#c1fcff82','#a680ff45'));
    incise(cuts,'#3522778c',4);
    incise(cuts,'#d8ffffdb',1.45);
    path('M-64 28L0 0L-76 41L-117 7Z M-115 -118L-32 -111L-42 -96Z M0 0L46 -83L126 -89L50 -76Z M0 0L115 36L67 33Z M109 39L126 144L114 129Z M-73 121L0 0L-70 131Z','#ebfffee6');
    glint(0,0,15,ice)
  },-324,-325,648,620,1);
  pen.restore();
  for(let j=0;j<11;j++){
    const u=(k*.61+j*.618)%1,v=(1-u)*u*4;
    pen.save();pen.translate(x+32+j*57,620);
    pen.scale((j%2?-1:1)*(.62+.36*v),(.15+.81*v)*(.66+.34*Math.sin(5*j)**2));
    printPart('riteShard',()=>{
      path('M-28 0L-13 -79L-18 -142L13 -357L24 -193L19 -151L29 -75L12 0Z',grad(-357,0,'#e0ffff66','#8bdfff99','#eee8ffc4','#bad2fffb'),'#e6fcffb9',1);
      path('M13 -357L3 -131L19 -151L12 0L-7 -102Z','#836cda8a');
      path('M12 -340L-12 -143L-7 -126L0 -235Z M-10 -4L5 -102L2 -45Z','#f5ffff');
      incise('M-13 -78L-5 -103L18 -149M-5 -103L-12 -119','#d8edff',1.6)
    },-34,-362,68,368,1.25);
    glint(5,-264,4.4,ice);
    pen.restore()
  }
  box(x,617,640,3,'#daffff')
}
function riteCorona(x,y,t,total){
  pen.save();pen.translate(x,y);pen.rotate(t*.12);
  const c=total?'#b387ff':'#ffbd44',hot=total?'#bdf9ff':'#fff4c2';
  halo(0,0,193,c+'c9');
  printPart('riteSun'+total,()=>{
    for(let i=0;i<18;i++){
      pen.save();pen.rotate(i*TAU/18);
      const k=.69+.30*Math.sin(i*3.74)**2;
      pen.translate(0,-73);pen.scale(1,k);
      path('M-14 1Q-16 -24 11 -57Q2 -31 10 -25L19 -41L10 -12L14 -19L16 2Z',grad(-56,2,c+'00',c+'bd',hot));
      path('M-9 1Q-8 -24 0 -27L-1 -15L8 -21L0 2Z',grad(-22,0,c+'4d',hot));
      pen.restore()
    }
    oval(0,0,80,80,c,hot,3);
    oval(0,0,75,75,grad(-75,75,total?'#261347':'#160d26','#070e24',total?'#3d1255':'#271335'),hot,2);
    oval(0,0,68,68,null,c+'77',1);
    path('M-67 28Q-85 -22 -40 -58Q-69 -28 -67 28Z M-7 71Q51 76 70 19Q65 64 -7 71Z',c+'a2');
    incise('M-70 -10Q-67 -41 -33 -62M43 55Q61 43 68 17',hot+'9c',1.3)
  },-139,-139,278,278,1.5);
  pen.rotate(-t*.46);
  halo(0,-77,49,c+'c3');
  glint(0,-77,total?9:6.8+1.8*Math.sin(9*t),hot);
  pen.restore()
}
function riteSunRay(total){
  // Sunlight pours down in rippling sheets. During totality, violet
  // tendrils are drawn upward instead, reversing the motion as well.
  printPart('riteBeam'+total,()=>{
    if(total){
      path('M-44 0C-48 -77 -7 -118 -28 -246Q20 -213 5 -146C42 -233 -21 -304 18 -405Q4 -284 36 -263Q51 -201 27 -132Q58 -158 40 -244Q53 -98 24 -74L47 -95L35 0Z',
        grad(-403,0,'#d0a4ff14','#6c33d8c9','#36186ecf','#1c073d','#231147'));
      path('M-28 -2Q-40 -88 -6 -179Q-14 -131 1 -83L15 -143Q8 -94 29 -54L38 -76L32 0Z',
        grad(-182,0,'#9c63ff29','#7548d3','#e99aff'));
      incise('M-42 -3Q-43 -64 -30 -108M22 -1Q15 -102 -2 -126M16 -149Q32 -202 13 -280','#e5aeff',1.7);
      path('M-3 -26L-9 -82L6 -124L0 -77L3 -92Z M7 -187L10 -230L19 -252L11 -198Z','#e2d4ff')
    }else{
      path('M-44 0Q-41 -55 -24 -85L-9 -168L13 -496L19 -290L26 -333L17 -95L42 -24L46 0Z',
        grad(-496,0,'#ffcc4900','#ffab4264','#fff9bcb4','#fff4b0f8'));
      path('M-36 0Q-23 -54 -15 -57L-11 -99L-4 -61L11 -307L19 -86L31 -35L19 -47L43 0Z',
        grad(-306,0,'#fff8ba12','#fff59bc7','#fff6c0'));
      path('M-27 0L-3 -74L5 -185L10 -79L33 0Z','#ffffdbeb');
      path('M-43 -7L-22 -113L-20 -90L-13 -109L-19 -55L-6 -65L-11 -14L-13 -29Z M12 -18L31 -120L30 -67L42 -74L34 -26L32 -39Z',grad(-111,0,'#ffd25955','#ef7429d7','#ffc93566'));
      path('M-42 0L-49 -41L-34 -22L-34 -71L-16 -38L-29 -45L-22 -4Z M18 -22L43 -51L30 -10L46 -19L42 0Z','#fff2a2');
      incise('M-17 -71L-9 -202M-9 -74L4 -221M38 -20L26 -74','#fff8bbdb',1.6)
    }
  },-56,-504,112,516,1.25)
}
function riteLightfall(left,len,t,outside,cam){
  const total=!outside,light=outside?'#fff09c':'#db92ff';
  box(left,0,len,620,outside?grad(0,620,'#ffdf7761','#ffcf706e','#f87948b8','#ffd764ef'):grad(0,620,'#37176874','#8052ccb7','#241251d6','#9b4debdf'));
  // Keep each shaft anchored as the shadow moves. Only the rays along
  // its two edges narrow, without re-spacing the rest of the pattern.
  const step=1280/13;
  for(let j=0;j<13;j++){
    const start=Math.max(left,cam+j*step),end=Math.min(left+len,cam+(j+1)*step);
    const w=end-start;
    if(w<1)continue;
    const x=start+.5*w,v=(t*1.06+j*.37)%1,phase=t*4+j*7.91;
    const scale=.57+.46*(.5+.5*Math.cos(phase))+.14*Math.sin(j*13);
    pen.save();pen.translate(x,620);pen.scale(w/109*(j%2?1:-1),scale);
    riteSunRay(total);
    pen.restore();
    // The inner ray never crosses the moving safe edge.
    if(outside&&w>2.2)box(x-1.1,0,2.2,620,grad(0,620,'#ffefb175','#fff3a661','#ffcf6100'));
    const y=outside?620*v:619-513*v;
    pen.save();pen.globalAlpha*=Math.min(1,v*6,(1-v)*6,w/24);
    pen.translate(x+.2*w*Math.sin(phase*.66),y);
    pen.scale((.66+.32*Math.sin(phase))*Math.min(1,w/24),1.8);
    glint(0,0,3.2,total?'#efcfff':'#fffcd9');pen.restore()
  }
  box(left,615,len,5,light)
}
