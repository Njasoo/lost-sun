// The expensive paths are baked once in small local coordinates. Rings
// use repeated sectors so a full-screen cast needs no full-screen texture.
function sunDart(){
  const cut='M0 -15L3 -6L10 -9L7 -2L14 1L6 4L8 11L0 7L-8 11L-6 4L-14 1L-7 -2L-10 -9L-3 -6Z';
  path(cut,grad(-14,12,'#fffcb9','#ffda65','#ff762a','#db3d24'),'#5b1838',1.53);
  path('M0 -13L2 -4L7 -7L4 -2L12 1L4 2L6 8L0 5L-6 8L-4 2L-12 1L-4 -2L-7 -7L-2 -4Z',grad(-14,8,'#fffdf1','#fff4a2','#ffa22e'));
  path('M0 -12L0 0L-10 1L-3 -2Z M1 0L5 -2L12 1L2 2L5 7Z','#ffffff');
  path('M0 -5L4 0L0 6L-4 0Z','#f37c23','#fff8bc',.86);
  glint(0,0,1.98,ice)
}
function frostSigil(){
  for(let j=0;j<6;j++){
    pen.rotate(TAU/6);
    path('M0 -17L2 -12L1 -10L5 -13L3.5 -8L1.7 -5L1 -2L-2 -5L-4 -8L-5 -13L-1 -10L-2 -13Z',grad(-17,-2,'#efffff','#72eeff','#3689db'),'#19447b',1.18);
    incise('M0 -15V-5M-4 -11L0 -7L4 -11',ice,1.16)
  }
  path('M0 -6L5 -3V3L0 6L-5 3V-3Z','#277bf0','#cbfafa',1.1);
  glint(0,0,1.85,ice)
}
// Baked into their parent parts. Beads and leaves never need a per-frame
// texture, even when a whole fan of homing pearls is in flight.
function dewBead(x,y,r){
  oval(x,y,r,r,grad(y-r,y+r,'#a8fff6','#0d9bb3','#78ffdc'),'#defff7',r*.23);
  fleck(x-.28*r,y-.39*r,.29*r,'#fff')
}
function lotusPetal(){
  path('M0 0Q6 -11 22 -4L32 -3Q18 10 0 0Z',grad(-6,5,'#eaffe1','#56f5ad','#0d9b8a','#11627d'),'#e4fff5',.84);
  path('M1 0L12 -3L9 -1L28 -3L13 1Z','#fff7ad');
  incise('M12 -1L17 -4M18 -1L22 .5','#188270',.74);
  dewBead(10,-1.6,2.22)
}
function driftingLeaf(x,y,angle,k){
  pen.save();pen.translate(x,y);pen.rotate(angle);pen.scale(k,k);
  printPart('jadeLeaf',lotusPetal,-3,-9,38,18,3);
  pen.restore()
}
function dewSplash(){
  path('M-4 0Q6 -5 17 -3Q29 -2 38 0Q16 7 -4 0Z',grad(-4,4,'#68ffe2',ice,'#2acab4'));
  dewBead(29,-.4,3.62);dewBead(41,2,1.7);glint(13,0,1.71,'#fffbcf')
}
function dewBow(){
  path('M12 -40Q75 0 12 40Q47 0 12 -40Z',grad(-40,40,'#d3ffb352','#1be8bb',ice,'#1be8bb','#d3ffb352'),'#0a836c',1.2);
  incise('M21 -38Q75 0 21 38M10 -28Q26 -15 26 -3M13 24Q22 20 28 7','#eaffea',1.3);
  path('M23 0Q33 -9 66 0Q33 8 23 0Z','#a1ffea');
  path('M31 0L41 -2L66 0L41 2Z','#fffbd4');
  for(const side of [1,-1]){
    pen.save();pen.scale(1,side);pen.translate(40,3);pen.rotate(2.11);pen.scale(.88,.93);
    lotusPetal();pen.restore()
  }
  dewBead(44,-18,2.85);dewBead(31,29,2.26);glint(44,0,2.74,ice)
}
function dewWake(){
  halo(-5,0,30,'#2effd0c0');
  path('M-69 0Q-44 1 -20 -9Q-14 -12 -2 -5V6Q-22 13 -37 4Z',enamel(-68,0,0,0,'#14c08000','#0eaa9ca0','#84ffe1','#32bece'));
  path('M-56 0Q-29 -1 -8 -7Q-26 3 -56 0Z M-33 4Q-20 10 -5 3Q-18 14 -33 4Z','#eaffdc');
  incise('M-38 -7Q-21 -14 -13 -10M-53 6Q-44 4 -39 6','#73ffe1',1.12);
  dewBead(-26,2,3.58);dewBead(-41,-5,2.16);dewBead(-50,5,1.51);glint(-19,-7,1.58,'#fff4a1')
}
function starDust(cold,dew){
  // Single falloff texture replaces two strokes for every trail segment.
  const a=dew?'#097e88':cold?'#7346e5':'#ff6117',b=dew?'#18e7b3':cold?'#dfadff':'#ffd04c',c=dew?'#b6ffda':cold?'#d6f9ff':'#fffab6';
  box(0,-10,18,20,grad(-10,10,a+'00',a+'55',b+'b0',c,b+'b0',a+'55',a+'00'));
  box(0,-1.25,18,2.5,'#fffdea')
}
function cometTrail(s,id){
  const list=s.trail,n=list.length;
  if(n<2)return;
  const cold=id===5||s.echo,dew=id===7&&!s.echo,key=dew?'dewwake':cold?'moonwake':'sunwake';
  for(let j=0;j<n;j++){
    const p=list[j],q=j===n-1?s:list[j+1],dx=q.x-p.x,dy=q.y-p.y,len=Math.hypot(dx,dy),v=(j+1)/n;
    if(len<.01)continue;
    pen.save();pen.translate(p.x,p.y);pen.rotate(Math.atan2(dy,dx));pen.scale((len+.95)/18,.14+.85*v);
    pen.globalAlpha*=.1+.9*v;
    printPart(key,()=>starDust(cold,dew),0,-10,18,20,2);
    pen.restore()
  }
  const p=list[Math.floor(n*.32)],q=list[Math.floor(n*.7)];
  glint(p.x+Math.sin(s.phase)*7,p.y+Math.cos(s.phase)*8,1.42,cold?'#f6d4ff':'#fff6c7');
  glint(q.x-4,q.y-5,1,'#fffef3')
}
function dartCrest(ninja,dew){
  const h=dew?'#78ffd3':ninja?'#bf84ff':'#ffd35e',i=ninja?'#effaff':'#fffbcf';
  for(let j=0;j<6;j++){
    pen.rotate(TAU/6);
    path('M-27 -43Q-20 -50 -6 -49L0 -56L6 -49Q20 -50 27 -43L8 -46L0 -39L-9 -46Z',grad(-56,-40,i,h,h+'4b'),dew?'#057873':ninja?'#512a88':'#8c4638',.9);
    if(dew)dewBead(0,-48,6);
    path('M0 -54L4 -48L0 -43L-4 -48Z','#fffef0');
    incise('M-20 -41L-5 -44L0 -39L6 -44L17 -42',h,1);
    glint(0,-48,2.14,ice)
  }
  oval(0,0,42,42,null,h+'9a',.86)
}
function spellFan(f,id){
  const k=f.age/f.duration,ninja=id===5,dew=id===7;
  pen.save();pen.translate(f.x,f.y);
  pen.globalAlpha*=1-k;
  pen.save();pen.rotate((ninja?-1:1)*k*1.7);pen.scale(.55+k*1.34,.55+k*1.34);
  printPart('launch'+id,()=>dartCrest(ninja,dew),-60,-60,120,120,2);
  pen.restore();
  for(let i=0;i<5;i++){
    pen.save();pen.rotate((i-2)*.57);pen.translate(0,-44-k*65);pen.scale(.68,1.1-k*.7);
    path('M0 -18L4 1L0 12L-4 1Z',dew?'#73ffcb':ninja?'#beabff':'#ffea84');glint(0,-2,2.4,ice);
    pen.restore()
  }
  pen.restore()
}
function stormPoint(ninja){
  const deep=ninja?'#463187':'#143782',sky=ninja?'#bb93ff':'#69ebfe',m=ninja?'#5c4df1':'#2472d2';
  path('M-86 11Q-47 4 -27 2L-10 -7L0 -35L9 -6L21 -9L18 -2L37 1L32 4L86 11Q35 9 18 17L0 28L-19 16L-32 9Z',grad(-34,29,'#f5ffff',sky,m,deep+'76'),deep,1.39);
  path('M-78 11L-23 5L-9 8L-15 11L-27 8Z M0 -32L0 21L-6 -2Z M8 3L17 -4L15 4L73 10L35 8L10 11Z',ice);
  path('M-23 12L-14 6L-2 15L0 24Z M11 7L21 10L9 14L2 22Z',deep);
  incise('M-75 9L-36 3L-26 4L-14 -3M12 -4L20 -6L17 2L33 4M0 21L10 12L20 10','#efffff',1.02);
  pairArt(()=>{
    path('M22 9L36 8L45 14L34 12L30 19Z M54 12L61 11L65 17Z',grad(6,19,sky,deep+'3a'));
    incise('M-34 0L-47 2L-52 0L-59 5M51 5L62 6','#e6fdff',1.15);
    fleck(45,1,1.4,ice);fleck(24,17,1.08,ice)
  });
  gemInlay(0,1,6.13,ninja?'#cb83ff':'#41ccff','#d4feff');
  glint(-1,1,2.16,ice);glint(-34,6,1.33,ice)
}
function violetFrost(){
  path('M0 -100L36 -65L86 -50L9 -85L0 -49L-9 -84Z',grad(-100,-49,'#edfffa','#8fdaff','#6a35c138'),'#6854b3',.81);
  path('M0 -98L-3 -78L0 -55L4 -78Z M8 -88L38 -67L22 -76Z','#ecffff');
  path('M13 -75L30 -63L64 -57L24 -66Z M33 -77L41 -81L53 -70Z','#dec3ffae');
  incise('M9 -79L27 -65L43 -62L61 -55M4 -93L11 -87M-10 -92L0 -108L13 -91','#fceaff',.68);
  gemInlay(0,-96,2.62,'#ce94ff','#e8fefa');glint(40,-77,1.56,ice);
  glint(19,-76,1.14,ice);glint(46,-61,.92,ice)
}
function anchorSeal(ninja){
  const tint=ninja?'#d7a5ff':'#73fddd',shade=ninja?'#592999':'#0b7569';
  halo(0,0,54,ninja?'#9f66ffce':'#50efcfb8');
  oval(0,0,23,23,grad(-23,23,'#14253d','#06122e','#092e45'),shade,2.2);
  oval(0,0,21,21,null,tint,1.08);oval(0,0,18,18,null,tint+'9a',.73);
  path('M0 -35L7 -28L3 -28L0 -23L-4 -28L-7 -28Z M0 37L-7 27L0 30L7 27Z',grad(-35,37,'#fff9b9',tint,'#ffffff'),ink,1.21);
  pairArt(()=>{
    path('M22 -18L26 -9L31 -6L34 0L31 6L26 9L22 18L26 4Z',grad(-17,18,tint,ice,tint),ink,1.04);
    incise('M12 -17L17 -12L19 -7M12 16L16 13L19 6',ice,1.06);
    path('M14 0L9 -4L12 0L9 4Z',tint);
    glint(30,0,2.07,ice)
  })
}
function anchorDisc(ninja){
  const c=ninja?'#d0abff':'#9affed';
  oval(0,0,42,8,'#152139bf',c,1.35);
  oval(0,0,31,5,'#672ea45e',ice,1);
  oval(0,0,21,3,c+'9c');
  for(let i=0;i<12;i++){const a=i*TAU/12;fleck(Math.cos(a)*37,Math.sin(a)*6,1.14,c)}
  path('M-17 -2L-28 -26L-21 -23L-5 0L0 -34L8 -2L21 -24L28 -26L18 0Z',grad(-26,1,c+'00',c+'65'));
  glint(-27,-4,1.7,ice);glint(21,3,1.57,ice)
}
// Curved leaves meet at a gold setting, shared by both guards.
function guardLeaf(){
  printPart('lotusGuard',lotusGuard,-40,-67,80,38,2)
}
function lotusGuard(){
  pairArt(()=>{
    path('M0 -48Q11 -61 34 -36Q28 -36 23 -34Q12 -44 0 -42Z',grad(-52,-32,'#ffef99','#67efb1','#088c78','#10374d'),ink,1.45);
    path('M3 -47Q18 -52 32 -38Q18 -46 3 -44Z','#acffdd');
    incise('M6 -45Q18 -47 31 -37M16 -45L21 -40M22 -43L25 -39','#ffed93',.97);
    glint(21,-43,1.37,ice)
  });
  path('M-11 -53L-4 -51L0 -61L4 -51L11 -53L8 -41L0 -37L-8 -41Z',grad(-61,-38,'#fffab0','#f3a82f','#8a3921'),ink,1.13);
  dewBead(0,-49,6.5)
}
function reflectSegment(ninja){
  const c=ninja?'#bd95ff':'#ffcd70',d=ninja?'#54479f':'#a35827';
  path('M-36 -39Q-29 -52 -9 -53L0 -61L9 -53Q26 -53 36 -39L18 -45L7 -43L0 -38L-8 -43L-23 -44Z',grad(-61,-38,d,c,d+'9f'),ink,1.24);
  path('M-34 -40L-23 -48L-11 -49L0 -57L0 -42L-8 -46L-20 -46Z M7 -49L22 -48L27 -45L16 -47L9 -45Z',grad(-56,-43,'#ffffff',c,'#fff4bd'));
  incise('M-37 -38Q-24 -48 -8 -44L0 -39L9 -44Q24 -47 37 -38M-12 -51L0 -60L13 -50',ice,.98);
  oval(0,-51,11,11,grad(-62,-40,ink,d,ink),c,1);
  glint(19,-49,1.53,ice);glint(-28,-43,1.1,ice)
}
function hasteWake(ninja){
  const tint=ninja?'#e3b4ff':'#9affee',h=ninja?'#ac4fff':'#0abbc1',soft=tint+'00';
  for(let i=0;i<3;i++){
    pen.save();pen.translate(i===1?-17:0,i*12-12);
    path('M-86 1L-8 -3L8 0L-7 2Z',enamel(-85,0,5,0,soft,h+'8b',tint));
    path('M-40 -6L-30 0L-40 6L-36 0Z M-27 -5L-17 0L-27 5L-24 0Z',grad(-6,6,tint,ice,h),ink,.67);
    glint(-12,0,1.46,ice);pen.restore()
  }
}

function lotusArc(){
  const edge='M-90 -44C-25 -152 123 -87 95 32Q99 -28 31 -49L51 -49Q3 -84 -46 -54L-31 -66Q-59 -69 -90 -44Z';
  path(edge,grad(-100,33,'#129899','#49f4c7','#87ffab85','#0db87f12'),'#0a605e',1.1);
  path('M-90 -44C-23 -151 123 -86 95 32C117 -73 -20 -135 -90 -44Z',ice);
  path('M-65 -66Q22 -128 87 -34L72 -48Q22 -92 -51 -70Z',grad(-87,-42,'#d5ffa2','#28bf8b','#049582'));
  incise('M-69 -63Q1 -115 73 -55M85 -37Q94 -24 94 -8M18 -69Q48 -68 71 -44','#ffed80',1.6);
  incise('M-44 -63Q-23 -74 2 -72M-21 -72L-8 -79M56 -53L67 -53M71 -42L78 -34',ice,1.16);
  for(const [x,y,r] of [[-55,-78,2.14],[-34,-72,3.52],[4,-93,3],[42,-68,4.52],[82,-25,2.9],[94,-2,1.98]])dewBead(x,y,r);
  glint(17,-87,2.84,ice);glint(67,-63,2,'#fffcae')
}
function lotusSpike(){
  const leaf='M-16 -2C-33 -97 23 -120 49 -247Q61 -84 14 -2Z';
  path(leaf,grad(-246,0,'#edffdd','#61e8b8','#128b73','#123557'),ink,1.53);
  path('M-8 -10Q40 -123 48 -242Q39 -90 17 -42L9 -40Z',grad(-246,-10,ice,'#b5ffa2','#35e1a5'));
  path('M0 -9Q36 -113 49 -239Q44 -112 16 -54L11 -21Z','#fff9af');
  incise('M-16 -40Q-6 -104 24 -149M-10 -62L16 -69L37 -105M3 -105L28 -123L43 -147M25 -152L38 -170','#aaffdd',2);
  path('M-32 -4Q-16 -42 -25 -75Q-1 -62 5 -28Q14 -65 58 -95Q34 -64 34 -15L20 3L-9 1Z',grad(-91,4,'#fffcbe','#25ce98','#095067'),ink,1.51);
  incise('M-19 -64L-10 -30L-8 -22M16 -27L25 -53L49 -84M22 -45L32 -50','#e6ffe6',1.65);
  path('M-34 1L-17 -23L-12 -15L-4 -32L8 -12L23 -24L40 -6L34 3L17 0L-3 4Z',grad(-30,3,'#8bce93','#1b585d','#0c1833'),ink,1.56);
  path('M-27 -3L-17 -20L-15 -14L-20 -6ZM-10 -7L-4 -28L1 -10L-5 -15ZM15 -14L24 -22L33 -9L24 -15Z','#89ffb3');
  incise('M-19 -5L-8 -7L0 -4L14 -10L26 -6','#ffda70',1.47);
  for(const [x,y,r] of [[39,-183,5],[9,-100,3.7],[-20,-98,4.2],[-13,-45,5.7],[26,-37,3.9],[48,-112,3.2]])dewBead(x,y,r);
  glint(34,-155,2.87,ice);glint(-9,-56,2.49,ice)
}
function solarArc(fox){
  const core=fox?'#ffc655':'#a4eaff',flare=fox?'#ff5b12':'#3ba8ff',edge=fox?'#a62c1f':'#13478e';
  if(fox){
    path('M-59 -76C15 -136 127 -57 96 31Q101 5 84 -4L84 2Q64 -63 -19 -64L-11 -69L-36 -73Z',grad(-100,29,'#ff791e','#ffae2b','#ff730019'));
    path('M-48 -81Q64 -136 99 -6Q93 -18 82 -24L90 -10Q66 -92 -20 -76L-4 -82Z',grad(-102,-20,'#fffbc4','#ffbc17','#ff6e19'));
    path('M-22 -80Q51 -100 87 -22L74 -32L76 -26Q62 -59 17 -63L33 -67L4 -73L16 -76Z','#ff57219a');
    path('M-43 -87Q57 -128 99 -19Q50 -117 -43 -87Z M-2 -81Q44 -94 82 -33Q42 -81 -2 -81Z','#fff9cb');
    incise('M-60 -78Q3 -124 69 -74M27 -81Q68 -71 91 -29M74 -38L75 -31L81 -25L79 -31',edge,1.23);
    incise('M-44 -87Q7 -108 51 -79M23 -89L39 -84L30 -89L56 -76M38 -64Q56 -59 67 -42','#fffed2',.94);
    path('M46 -55Q57 -49 62 -41L58 -50L69 -39L66 -40L72 -30Z M-37 -74L-27 -77L-11 -76L-20 -73Z','#fffdaa')
  }else{
    path('M-90 -44Q-43 -125 46 -88Q121 -57 95 33Q92 -37 61 -57Q-21 -111 -90 -44Z',grad(-101,34,'#2a6ad6','#b9f8ff','#37aeff5e'),edge,.79);
    path('M-90 -44Q-21 -147 72 -71Q111 -32 94 35Q102 -37 61 -67Q-21 -121 -90 -44Z',ice,core,.8);
    path('M-57 -66Q49 -134 88 13Q42 -107 -57 -66Z',flare+'b9');
    path('M-66 -58Q0 -107 52 -63L33 -70L40 -64Q-6 -87 -32 -68L-29 -72Z',grad(-87,-57,'#6fd8ff6d','#dbfff293'));
    incise('M-73 -72Q-22 -121 51 -91M18 -85Q71 -76 88 -20M42 -70L56 -65L70 -51','#fff49a',1.08);
    incise('M-8 -100Q21 -101 51 -85M-38 -78L-13 -85M64 -54Q82 -28 83 -14L76 -30',ice,.98);
    path('M-21 -92L4 -95L-8 -92Z M36 -77L49 -73L45 -72Z M63 -70L78 -53L61 -68Z','#ffe894')
  }
  // The tapered glints follow the edge of the cut.
  for(let i=0;i<13;i++){
    const theta=(i-5)*.13,r=92+(i%4)*2.25;
    pen.save();pen.rotate(theta);pen.translate(0,-r);
    if(i%4===0)glint(0,0,1.7,i===8?'#fff8ae':ice);
    else path('M-6 0L2 -.96L5 .2L1 .87Z',i%2?core:ice);
    pen.restore()
  }
  glint(71,-67,3.12,ice);halo(73,-64,16,core+'84')
}
function quakeShard(fox,alternate){
  const amber='#ffb729',light=fox?'#fff5b7':'#d3fbff',rim=fox?'#ff7423':'#50ceff',dark=fox?'#752136':'#0b3b70';
  // A broken, open silhouette keeps the feet and the floor visible.
  if(fox){
    const flame=alternate?
      'M-28 -2Q-38 -41 -6 -102L-15 -55Q33 -139 21 -220Q49 -184 28 -103L49 -138Q52 -83 27 -65L44 -78Q46 -36 21 -2Z':
      'M-28 -1Q-39 -65 1 -119L-8 -67Q25 -103 5 -229Q51 -176 33 -89L47 -121Q51 -80 28 -48L52 -67Q54 -38 23 0Z';
    path(flame,grad(-229,0,'#ff781b2b','#fd3b0e9c','#fa521fdb','#ffb61bbe','#ff7316b9'),'#cc3a1e9c',1.14);
    path('M-22 -3Q-25 -57 1 -76L-8 -39Q28 -101 21 -170Q44 -118 15 -55L34 -83Q31 -61 19 -35L41 -56L23 -12L8 -3Z',grad(-167,-3,'#ffdf47a2','#ff8314','#fff194','#fffac5'));
    path('M-6 0L-12 -33L-4 -22L17 -85L15 -32L23 -37L11 -2Z','#fff5a6');
    incise('M-23 -29Q-21 -65 -9 -80L-12 -59L-1 -86M14 -70Q28 -111 25 -134M31 -50L38 -68L37 -60',light,1.6);
    path('M-13 -126L-6 -154L-4 -133L-10 -104Z M39 -144L42 -187L47 -168Z',grad(-185,-105,'#ff38185c',amber,light));
    halo(11,-41,47,'#ffad296d')
  }else{
    path('M-29 -2L-2 -67L5 -43L51 -248L34 -74L58 -94L21 0Z',grad(-248,0,ice,'#46d5ff','#2363ae','#11234e'),ink,1.64);
    path('M-1 -8L48 -240L19 -39L34 -69L12 0Z',grad(-231,-8,ice,'#cdfeff','#6cefff'));
    path('M-25 -4L-3 -56L-2 -28L13 -59L10 -31L-7 -2Z M18 -37L37 -83L31 -58L51 -82L32 -35L20 -11Z',grad(-74,-3,'#99fbff','#1374c7','#251d47'),dark,1.02);
    path('M8 -76L46 -224L22 -132L25 -132L14 -91Z M-1 -7L15 -70L10 -20Z M32 -64L51 -83L29 -44Z',ice);
    incise('M46 -226L34 -138L31 -132L31 -108L26 -85M0 -41L6 -26L11 -37M20 -97L9 -45L22 -68L32 -112',light,1.48);
    incise('M-4 -13L12 -63L7 -35L19 -63L21 -75M34 -80L36 -104L32 -81',amber,1.15);
    path('M-23 -28L-15 -85L-10 -68Z M36 -100L53 -148L46 -111Z',amber,ink,.94);
    halo(21,-53,53,'#57dfff68')
  }
  const foot='M-33 0L-24 -22L-20 -13L-9 -35L3 -13L11 -23L19 -20L28 -39L40 -22L36 -2L23 3L4 0L-9 4Z';
  path(foot,grad(-41,3,fox?'#9c3530':'#3c7fa6','#261630','#110e23'),ink,1.74);
  path('M-30 -3L-21 -14L-17 -12L-10 -30L-4 -13L-15 -9L-11 -3Z M9 -4L17 -17L27 -34L34 -22L19 -17L25 -12Z',grad(-34,0,light,rim,dark));
  incise('M-27 -1L-21 -7L-14 -8L-3 -5L2 -9L-5 -11M5 -1L13 -9L10 -19M16 -5L23 -13L34 -16',rim,2.04);
  incise('M-24 -2L-13 -6L-7 -5M10 -4L16 -9L14 -13M29 -30L35 -22L23 -20',light,.97);
  for(let j=0;j<9;j++){
    const x=Math.sin(j*3.7)*29+9,y=-21-(j*29%130);
    pen.save();pen.translate(x,y);pen.rotate(.25+Math.sin(j*.61)*.44);pen.scale(.38+j%3*.17,.69+j%3*.2);
    path('M0 -12L4 -2L0 8L-6 2Z',j%2?rim:dark,ink,.77);
    path('M0 -10L1 0L-4 1Z',light);
    pen.restore()
  }
  glint(18,-96,2.58,light);glint(-10,-38,1.85,ice)
}
function counterScale(fox){
  if(fox){
    path('M-42 -18Q-24 -68 35 -34Q10 -44 -5 -40L2 -36Q-26 -41 -42 -18Z',grad(-50,-18,'#ffdc53','#fb651a','#c52430'),'#842125',1.17);
    path('M-35 -29Q-10 -57 30 -36Q-4 -50 -35 -29Z M-30 -23L-20 -32L-9 -34Z','#fffcd5');
    incise('M-23 -42Q-12 -49 13 -48M-13 -35L.5 -37L12 -36','#ffd97b',1.06);
    glint(-23,-39,1.55,ice)
  }else{
    path('M-34 -37Q0 -66 34 -37L24 -32Q0 -50 -24 -32Z',grad(-58,-32,ice,'#5b759f','#19375e',gold),ink,1.42);
    path('M-33 -37L-23 -41L-19 -45L-6 -47L0 -54L6 -47L19 -45L25 -40L32 -37L9 -44L.5 -39L-13 -44Z','#ffe199');
    incise('M-34 -36L-25 -35L-18 -40L-11 -40M35 -37L25 -35L19 -40L10 -40','#98f5ff',1.13);
    gemInlay(0,-48,5.89,'#75e7ff');glint(0,-50,1.92,ice)
  }
}
function slipstream(fox,jade){
  const c=jade?'#8affcc':fox?'#ff9938':'#6fe8ff',d=jade?'#0baa7b':fox?'#ba3428':'#275bcd',edge=fox?'#6b2029':'#122e60';
  path('M-12 0L69 -5L160 -19L144 -10L288 -16L369 -3L330 2L393 6L180 4L119 16L96 8Z',enamel(-5,0,373,0,d+'00',d+'a3',c+'de','#fff3c2',c+'22'));
  path('M-10 0L111 -4L187 -15L148 -6L329 -6L385 0L215 4L147 13L156 6L65 5Z',enamel(0,0,361,0,d+'38',c,ice),edge,1.01);
  path('M0 0L64 -2L182 0L143 -2L317 -3L378 0L227 3L166 2L77 3Z','#ffffe8');
  path('M26 7L67 10L150 7L83 13Z M68 -10L177 -18L111 -10Z M183 8L329 6L238 12Z',c);
  incise('M26 -11L135 -14L213 -21M117 18L183 7L305 13M231 -9L354 -7',fox?'#fff4a9':'#c3ffff',1.22);
  if(!fox)path('M14 9L308 -18L168 -1Z M89 -13L372 10L278 11Z',gold);
  for(let j=0;j<11;j++){
    const x=25+j*29,h=(j%2?1:-1)*(7+j*5%15);
    pen.save();pen.translate(x,h);pen.scale(.42+(j%4)*.28,1);
    path('M-20 0L1 -1.4L18 0L1 1.4Z',j%3?ice:c);pen.restore()
  }
}
function skyCut(fox,jade){
  const c=jade?'#8affd0':fox?'#ff8532':'#8ceaff',a=jade?'#24f58e':fox?'#ffc837':'#2fa1ff';
  const b=jade?'#097873':fox?'#e04419':'#2554b5',f=fox?'#fff1ae':'#ffefba';
  path('M-56 25Q147 -99 -37 -369Q192 -122 -8 31Z',grad(-369,31,c+'00',a+'78',b+'bf',c,f),c,1.03);
  path('M-21 19Q131 -127 -34 -367Q170 -143 -1 12Z',grad(-365,19,'#ecffff7c',ice,f));
  path('M11 -12C68 -87 82 -165 22 -253Q98 -143 30 -27L51 -50Z',grad(-255,-14,b+'1f',c,b+'a6'));
  path('M46 -30Q146 -205 -4 -333Q168 -179 46 -30Z',grad(-340,-33,c+'3b',ice,c+'58'));
  path('M40 -102L62 -166L56 -112Z M4 -3L21 -16L16 3L-17 23Z M78 -135L76 -222L83 -189Z',f);
  incise('M-48 19Q94 -81 24 -246M24 -23L48 -64L56 -95L54 -81L68 -121M-8 21L45 -32L61 -71','#ffefa0',1.46);
  incise('M-3 -312Q60 -237 65 -171M70 -163Q68 -66 10 -6M-17 5L-36 19',ice,1.45);
  for(let j=0;j<15;j++){
    pen.save();pen.translate(12+Math.sin(Math.PI*(j/15))*(j%3?42:71),-j*22);
    pen.rotate((6-j)*.1);pen.scale(1,.51+(j%3)*.38);
    path('M0 -19L1.7 -2L0 14L-1.7 2Z',j%2?ice:c);pen.restore()
  }
}

function missileWake(ninja){
  const dye=ninja?'#bd84ff':'#77eeff',deep=ninja?'#6d3eae':'#135e97';
  halo(-7,0,31,ninja?'#a37bffb5':'#64efffa6');
  path('M-69 0L-30 -4L-18 -8L-6 -9L13 0L-10 9L-26 4Z',enamel(-68,0,10,0,dye+'00',deep+'7a',dye+'de',ice));
  path('M-53 0L-14 -4L-6 -7L7 0L-12 5Z',enamel(-54,0,1,0,dye+'00',dye,ice));
  path('M-51 0L-21 -1L-16 -3L0 0L-15 2Z M-39 -7L-14 -8L-23 -6Z M-44 7L-21 6L-13 8Z',ice);
  if(ninja){
    path('M-67 -5Q-23 -10 2 -6L-15 -2Z M-55 7L0 3L-26 9Z','#ae87ffbe');
    incise('M-58 -6L-35 -7L-11 -6M-46 6L-25 7L-3 5','#fcdaff',1.06)
  }else{
    path('M-35 0L-14 -7L-7 -9L11 0L-7 9L-17 4Z',grad(-9,9,'#d3ffff','#5ce6fd','#3366b8'),deep,1.09);
    path('M-30 0L-8 -5L5 0L-8 3Z','#fff7d4')
  }
  glint(-24,-1,1.12,ice);glint(-41,3,.73,dye)
}
function bowCrescent(ninja){
  const dye=ninja?'#c887ff':'#7debff',shade=ninja?'#8250e5':'#368ac5';
  path('M11 -41Q81 0 11 41Q41 17 19 28L30 10L26 6L9 0L26 -6L30 -10L20 -29L29 -22Z',grad(-40,40,dye+'27',dye,ice,dye,dye+'2b'),shade,1.25);
  path('M13 -40Q79 0 13 40Q62 0 13 -40Z M18 0L39 -4L67 0L34 3Z','#f8ffff');
  incise('M34 -24Q65 0 32 25M11 -13L21 -9L17 -13M15 13L22 9L28 9',dye,1.18);
  for(const [x,y,r] of [[46,0,2.6],[38,16,1.2],[31,-16,1.3],[18,29,.8]])glint(x,y,r,ice)
}
function strikePetal(color){
  path('M-4 0L4 -3L14 -4L10 -2L44 0L9 2L13 4L3 3Z',grad(-4,4,color+'80',color,ice,color,color+'80'));
  path('M-1 0L7 -1.5L34 0L7 1.35Z','#fffdd9');
  path('M16 -4L21 -5L29 -4L20 -3Z M21 4L22 3L35 5Z',color);
  glint(12,-1,1.14,ice)
}
function slashSpark(fox,charged,jade){
  const tint=jade?'#6affac':fox?'#ff922c':'#69dfff',h=charged?'#fff379':tint;
  path('M-5 0L-10 -17L-1 -7L0 -28L3 -6L11 -13L6 -1L16 2L6 4L8 15L2 8L-1 22L-4 6L-19 4Z',grad(-22,22,h+'07',h,ice,h+'49'));
  glint(0,0,4.67,'#fff9d3');glint(-12,-4,1.49,ice)
}
function landingFeather(fox,jade){
  const rim=jade?'#12ffc3':fox?'#ff8927':'#73f1ff',shine=jade?'#ceffa2':fox?'#ffed87':'#bdf2ff';
  path('M-97 -4L-62 -7L-42 -4L-8 -9L-4 -16L12 0L-4 16L-9 9L-48 4L-61 7L-94 5L-53 0Z',enamel(-95,0,10,0,rim+'12',rim+'cc',shine,ice));
  path('M-67 0L-31 -1L-22 -4L-9 -2L11 0L-21 3Z',ice);
  incise('M-65 -10L-18 -8L-9 -13L0 -14M-45 6L-22 8L-8 15',rim,1.33);
  incise('M-44 -8L-10 -9L-4 -14M-15 7L-4 14L7 1',ice,1.28);
  glint(-4,0,3.16,ice)
}
