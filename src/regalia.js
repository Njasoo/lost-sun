// Guardian ornaments live on the same pivot as their parent surface.
// Rounded gold inlays are shared between the map and full-size encounters.
function groveBranch(shape){
  engrave(shape,()=>{
    facets(16,-8,-57,91,66,430,'#a9fff1aa',.65);
    incise('M-2 5Q8 -10 20 -13L24 -22M17 -36L24 -29L26 -35M28 -55L30 -42L26 -38M42 -23L48 -34L47 -28M54 -26L60 -33L62 -47M35 -7L52 -9L62 -14','#043d59',1.18);
    incise('M6 -2L16 -8L24 -9L33 -5M25 -17L30 -17L40 -18L47 -22M23 -28L19 -38L16 -44M27 -42L27 -52M52 -27L60 -37L61 -48M66 -29L71 -35','#b6ffdf',.87);
    for(const [x,y,a] of [[10,-5,-.36],[21,-27,.1],[57,-29,.48],[43,-7,-.1]]){
      pen.save();pen.translate(x,y);pen.rotate(a);
      path('M-2 -8L3 -8L2 7L-1 8Z',grad(-8,8,'#ffea90','#904321','#fff8b4','#ca8538'),ink,.97);
      incise('M-.7 -7L0 7','#fff7cb',.89);pen.restore()
    }
  });
  gemInlay(23,-13,3.32,'#71ffbe');glint(22,-14,1.32,ice)
}
function groveFeather(){
  path('M-8 12L0 6L5 18L0 14L-4 20L-3 15Z M3 30L10 21L5 39L2 43Z M-6 40L-1 46L-2 58Z','#128c8b');
  incise('M-7 18L-1 12L4 17L8 15M-8 23L-2 29L5 24M-6 36L-2 42L5 34M-5 49L-1 53L4 46M0 62L1 70','#beffde',.82);
  incise('M0 4L-1 14L-2 28L-1 53M3 18L0 31L5 27M5 51L2 60','#0e5865',.88);
  path('M-4 24L-1 19L2 24L-1 32Z',grad(17,31,'#4cecc9','#0d5a6b'),'#e8ef97',.68);
  for(const [x,y] of [[-6,12],[5,20],[5,41],[1,57]])fleck(x,y,.83,'#eaffca')
}
function hartMask(shape){
  engrave(shape,()=>{
    pairArt(()=>{
      path('M1 -14L14 -22L36 -26L28 -17L24 -18L13 -10L6 0Z',grad(-26,-3,'#127879','#4eb6a4','#e7ffe1'));
      path('M3 -9L12 -20L29 -22L14 -17L9 -8Z M29 4L33 -9L36 -17L32 7L19 16Z','#237780');
      path('M4 13L11 10L7 20L12 17L9 27L2 34L4 25Z',grad(10,32,'#7bd9c0','#eaf4c3','#7bb49e'));
      path('M0 36L8 32L6 39L0 43Z','#cbe9c1');
      incise('M4 -16L13 -21L27 -22L33 -25M6 0Q18 -15 29 -12L34 -17M2 17L7 11L4 21M18 13L25 7L31 4','#a96c30',1.29);
      incise('M6 -16L13 -19L24 -21M16 -11L23 -13L28 -13M6 12L5 16M25 9L29 6M4 41L11 30','#fff8ae',.83);
      // Dark outline and bright sclera keep eye direction readable.
      path('M6 9Q13 -8 31 -10Q28 7 6 9Z','#082636','#1a836f',1.02);
      path('M9 7Q17 -5 28 -7Q24 4 9 7Z',grad(-7,7,'#ffe7ab','#96ffea','#43eade'));
      path('M18 -3L20 -4L19 3Z','#087087');
      halo(17,2,13,'#4afceb80');glint(17,0,1.98,ice);
      incise('M11 9Q27 7 30 -4M11 23L15 14L19 12L15 19L12 28','#1d8381',1.12);
      path('M8 25L16 19L11 29L4 35Z',grad(20,35,'#c3dfac','#7bb7aa'));
      for(const [x,y,r] of [[29,-17,1.62],[25,-16,1],[25,10,1.12],[21,12,.88],[10,27,.9],[5,33,.81]])rivet(x,y,r);
      incise('M1 42Q16 31 16 16M3 7Q8 -13 27 -16','#fff9d4',1.1)
    });
    facets(221,-35,-24,70,61,110,'#195c6a42',.46);
    path('M0 -7L4 2L0 17L-4 2Z',grad(-6,16,'#0c746f','#28a896','#fbe39d'),'#8a6d33',.87);
    incise('M0 -4L0 13','#fffeb5',1.07)
  });
  path('M-8 31Q0 27 8 31L0 38Z',grad(29,37,'#227f83','#061e31'),ink,1.1);
  incise('M-5 31L-.6 32L3 30','#95fdf1',1.07);
  pairArt(()=>{
    path('M1 -31L14 -36L15 -30L19 -29L11 -23L7 -24Z',grad(-36,-22,'#fffd9e','#cc7e36','#874023'),ink,1);
    incise('M4 -29L13 -32L13 -28L11 -26','#fff2b8',.86);rivet(16,-29,1.29)
  });
  gemInlay(0,-24,8.01,'#15cdb5');glint(-1.3,-27,1.73,'#fffedc')
}
function silkWing(outline){
  engrave(outline,()=>{
    // Glassy cells and the aperture in the upper wing.
    path('M18 -16Q29 -39 42 -43L34 -27Z M37 -33L48 -46L64 -50L53 -43L52 -38Z M77 -48L95 -65L91 -53L81 -46Z M25 -2L60 -16L51 -6Z',grad(-67,-1,'#fff9c9','#ffadbe','#df3d9a','#fb95c7'));
    incise('M8 2Q30 -24 44 -37L48 -48L39 -44L31 -30L30 -22M35 -14L53 -34L59 -48L65 -44L86 -57L95 -64M30 -3L51 -8L70 -17L82 -29M49 -7L59 -1L73 -8M29 11L41 12L47 8M73 -38L93 -52L100 -70M85 -26L93 -34L98 -41','#732458',1.13);
    incise('M15 -13Q31 -40 45 -44M46 -47L54 -50L69 -53L78 -56M68 -21L77 -25L80 -28M21 1L37 -1L50 1M15 7L36 13L52 10M50 15L62 8M79 -43Q93 -50 99 -66','#ffedb9',.91);
    facets(765,0,-85,111,102,630,'#ffd0e878',.8);
    for(let j=0;j<8;j++){
      const a=.67+j*.14;
      fleck(93*Math.sin(a),-77+Math.cos(a)*82,1.18,'#fbc097')
    }
    pen.save();pen.translate(65,-34);pen.rotate(.9);
    oval(0,0,12.5,19,grad(-19,18,'#f9bc85','#b33f81','#5b1552'),'#48153a',1.33);
    oval(0,0,10.5,17,grad(-15,15,'#361350','#9d297a','#e89bbf'),gold,1.26);
    oval(0,0,7,12,grad(-12,12,'#170f2e','#6b175c','#460b48'),'#ec78cc',.99);
    gemInlay(0,0,5.43,'#f453a2','#ffc895');glint(-1,-4,1.7,ice);
    fleck(-4,-6,1.02,ice);fleck(2,10,1.36,'#ffbed8');pen.restore();
    for(const [x,y,r] of [[36,-35,1.44],[82,-48,1.62],[96,-66,1.2],[73,-16,1.52],[54,9,1.43],[31,0,1.35]])glint(x,y,r,'#fff5d6')
  })
}
function silkTrain(){
  path('M14 7Q29 2 47 6L39 11L51 13L41 20L30 15L35 16Z',grad(3,20,'#ffebbe','#fc8cb4','#ad336f'));
  path('M21 27L33 36L32 33L45 37L43 49L48 57L39 52L41 56Z',grad(25,60,'#ffa3d7','#b83b9a','#f477a7'));
  incise('M24 7L38 10L26 12M36 13L46 17L40 19M22 23L33 38L45 48M45 65L54 72M68 43L76 29L81 24M49 0L65 5L74 12','#791959',.97);
  incise('M17 5Q33 0 52 4M26 15L39 19L43 21M24 28L37 37L43 47M51 38L51 54L55 63L63 75M74 20L80 23L74 33','#ffd3b5',1);
  oval(58,25,13.4,14.4,grad(10,39,'#f479ae','#481348','#74225a'),gold,1.35);
  oval(58,25,10,11,grad(13,36,'#181338','#9c3277'),'#ef8ab6',.78);
  gemInlay(58,25,6.43,'#f17fcf','#ffdd95');glint(57,23,1.84,ice);
  for(const [x,y] of [[70,10],[73,13],[76,18],[69,38],[64,43],[60,47],[50,9],[39,27]])fleck(x,y,1.16,'#ffedba');
  glint(37,11,1.6,ice);glint(47,56,1.43,'#ffe8ae')
}
function empressMask(){
  pairArt(()=>{
    path('M3 -29Q29 -38 32 -10L27 -17L29 -9L24 -15L20 -10L24 -7L12 -15Z',grad(-33,-7,'#fff6cc','#fe9fb4','#d03a70'));
    path('M29 -13Q41 5 33 20L37 26L28 21L29 17L22 26L23 18Q32 7 29 -13Z',grad(-13,30,'#fc658e','#ac2266','#72184d'));
    incise('M18 -27Q35 -15 32 -3M20 -26L24 -22L26 -17M27 16Q36 4 31 -2M13 -15L21 -12L26 -7','#ffd0a8',.94);
    incise('M7 -25L16 -24L22 -18L18 -20M27 -15Q36 -5 34 13L31 18L34 22M22 16L19 19','#961850',1.05);
    for(const [x,y] of [[24,-26],[27,-22],[33,-8],[36,0],[34,12],[23,19],[20,21]])fleck(x,y,1,'#ffe58e');
    path('M0 -15L9 -19L17 -13L21 -9L15 -11L7 -10L4 -6Z',grad(-19,-6,'#ea658a','#82224e','#321333'),'#401232',.65);
    incise('M2 -12L6 -10L9 -14L16 -12M13 9L19 8L15 11M7 13L3 15','#ffa18f',.94);
    path('M5 -38L12 -35L24 -45L20 -33L14 -32L8 -28Z',grad(-45,-28,'#ffe6a0','#ad492f','#f0874e'),'#4e152d',1);
    incise('M7 -37L13 -34L21 -41L18 -35L13 -34','#fff3ae',1.08);rivet(16,-35,1.34);
    gemInlay(21,-31,2.76,'#ff6d8b')
  });
  path('M0 -56L10 -39L0 -18L-10 -39Z',grad(-54,-22,'#fff49c','#f17d40','#6d1f2d'),'#74284e',1.17);
  gemInlay(0,-36,8.6,'#f04d9c');glint(.1,-40,1.84,ice);glint(-7,-1,1.33,ice);glint(13,-1,1.33,ice);
  incise('M-1 12Q3 14 7 12','#ff999c',.87);
  path('M-6 18L3 23L12 18L5 26Z','#f99c7c');glint(3,20,1.24,ice)
}

function kilnSail(skin){
  engrave(skin,()=>{
    for(const [x,y,s] of [[20,-2,.79],[33,1,1],[57,-6,.64],[74,-1,.86],[92,-15,.48]]){
      pen.save();pen.translate(x,y);pen.scale(s,s);
      path('M-7 -4L3 -26L6 -10L12 19L6 11L7 22L-2 32L-3 11L-9 22Z',grad(-25,26,'#df4c1d36','#ff802560','#67102f86'));
      incise('M-5 17L2 -18L2 3L4 1L6 8M3 -8L9 14L8 6','#ffb4439e',.91);pen.restore()
    }
    facets(601,6,-64,108,111,650,'#ffd37669',.78);
    incise('M9 -14Q22 -43 46 -52L32 -39L38 -40M55 -52L66 -43L76 -28L68 -34M52 -44L57 -34L59 -19L55 -27M76 -46L89 -38L99 -25M86 -13L90 -8L88 0','#ffa136',1.23);
    incise('M47 -54Q25 -43 17 -26M63 -54L74 -51L85 -45M49 -40L53 -24L54 -6L55 -10M65 -44Q83 -24 84 -9','#9f2f25',1.44);
    incise('M42 -77L48 -69L50 -59M76 -49L83 -45M18 -28L28 -40M45 -44L51 -27','#ffe196',1.18);
    for(let j=0;j<6;j++){
      pen.save();pen.translate(20+j*12,-39-13*Math.sin(j*.64));
      path('M-4 2L0 -3L5 -2L.6 2Z','#821b22','#ffae47',.76);pen.restore()
    }
    gemInlay(51,-47,5.02,'#fa8f16');glint(49,-49,1.47,ice)
  })
}
function firedPlate(){
  path('M-27 0L-2 9L24 -2L20 4L5 14L-2 17L-13 12Z',grad(-3,16,'#721220','#f46b20','#972020'),'#4a1322',1.04);
  path('M-17 6L-3 10L6 7L11 8L-1 14Z','#e55720');
  incise('M-26 1L0 11L20 1M-20 10L-2 18L15 9L19 4','#ff9f48',1.08);
  incise('M-10 7L-2 11L8 7M-1 17L7 13','#ffdd73',.95);
  for(let i=0;i<3;i++){
    pen.save();pen.translate(-17+i*5,2+i*1.7);
    incise('M-2 -1L1 2L4 2','#652532',.9);pen.restore()
  }
}
function firedCrown(){
  path('M-75 -60Q-58 -44 -26 -49L-8 -41L-28 -42L-25 -39Q-59 -41 -75 -60Z',grad(-61,-39,'#fff5c5','#ffbe53','#974021'));
  path('M-34 -69L-14 -60L-11 -55L-18 -58L-13 -49L-23 -54Z M-16 -70L-15 -54L5 -49L9 -51L-3 -52Z','#ffcc7f');
  incise('M-71 -60Q-49 -47 -25 -51L-19 -47M-32 -67L-21 -61L-16 -55M-17 -68L-15 -61L-11 -56M12 -52L27 -55L32 -59','#fff3ba',1.22);
  incise('M-62 -53L-59 -46L-52 -43M-49 -50L-46 -45L-40 -42M-38 -49L-33 -44M-32 -66L-24 -55M-10 -62L-7 -55L-3 -53M22 -54L19 -48L28 -52','#873122',1.19);
  path('M-10 -49L8 -52L25 -58L34 -66L30 -55L22 -45L15 -40Z',grad(-63,-39,'#faaf4f','#ad4322','#461529'));
  incise('M2 -47L19 -51L26 -54L30 -61M-6 -51L11 -53','#ff9f40',1);
  facets(740,-36,-56,22,11,26,'#ffe999a6',.55)
}
function kilnHead(){
  const edge='#260f1e';
  for(let j=0;j<3;j++){
    pen.save();pen.translate(-42+j*3,-20+14*j);pen.rotate(-.2-j*.12);
    path('M-8 -8L4 -4L17 -8L22 -1L9 6L14 6L0 12L3 6L-10 6L2 1Z',grad(-7,12,'#782630','#3a1630','#1d1528'),edge,1.06);
    incise('M-6 -6L5 -2L15 -5M0 4L6 2L11 3M9 7L5 8','#e96027',1.2);
    incise('M-3 -4L2 -2M5 1L12 -1','#ffb64b',.84);pen.restore()
  }
  path('M-18 -10L-8 -4L-1 -3L-8 2L-3 4L-21 11L-16 3L-24 4Z',grad(-9,10,'#ba3026','#5a1831','#241120'),edge,1.02);
  incise('M-17 -9L-9 -4L-14 0L-10 0L-18 6M-23 17L-12 13L-7 8L7 5','#ff6727',1.16);
  path('M-17 -31L-8 -29L7 -25L15 -32L25 -21L15 -24L9 -20L1 -23L-5 -23Z',grad(-31,-20,'#bd3221','#ff8a31','#fff2a2'));
  incise('M-16 -29L-8 -25L5 -21L15 -28L22 -22','#ffb24b',1.31);
  path('M-4 -15Q8 -10 21 -17Q15 -4 5 -8Z','#ffe697');
  path('M7 -15L12 -15L10 -6Z',edge);glint(13,-13,1.26,ice);
  incise('M-1 -6Q15 1 21 -13M22 -17L26 -14L28 -9M10 -32L16 -31L21 -25','#bf4523',1.15);
  incise('M-2 -17L5 -15L15 -16M8 -4L14 -6M24 1Q33 -4 44 0L52 -6L58 -8M56 5L62 -2','#ff9c40',.98);
  path('M32 -6L47 -2L55 -8L61 -10L59 -3L54 1L49 0L44 5L34 3L30 -1Z',grad(-11,5,'#cd4724','#612831','#261520'));
  path('M44 0L54 -5L52 1L46 3Z',edge);
  incise('M36 -2L42 0L55 -6M54 6L59 4L62 -4M32 6L39 7M16 8L20 8L22 12','#f9a536',1.04);
  for(const [x,y] of [[-29,10],[-23,-20],[-17,-16],[27,-7],[34,.3],[39,2.8],[57,7],[26,5]])fleck(x,y,1.14,'#ff9443');
  path('M19 8L26 10L22 21Z M39 11L43 11L41 16Z',grad(8,22,'#ce7948','#ffdf89','#fffde1'));
  gemInlay(0,-32,6.13,'#ff7c1e');glint(-1,-34,1.8,ice)
}
function kilnTail(){
  for(let i=0;i<6;i++){
    pen.save();pen.translate(-58+i*10,26+10*Math.sin(i*.49));pen.rotate(.56-i*.14);
    path('M-7 -5L2 -8L8 -4L4 4L-1 10L-5 5Z',grad(-7,10,'#ae3220','#531c33','#271530'),'#1b1227',1.21);
    incise('M-6 -4L0 1L6 -5M-5 2L-2 5L3 2','#b43b2b',.91);pen.restore()
  }
}
function furnaceSnout(shape){
  engrave(shape,()=>{
    pairArt(()=>{
      incise('M11 -143L35 -120L50 -117L63 -115M17 -112L31 -108L47 -110M19 -88L31 -68L54 -62L68 -66M18 -48L57 -54L99 -68','#d95d31',2.29);
      incise('M36 -99Q71 -109 93 -98M102 -108L122 -110L108 -84M6 -90L11 -82L0 -55','#ffbf53',1.36);
      path('M30 -91Q65 -102 96 -94L75 -80L81 -89L56 -85L69 -91L40 -87L35 -79Z',grad(-97,-78,'#6a231e','#ba351c','#ff9821'));
      halo(49,-87,24,'#ff692768');glint(36,-88,2.38,'#ffdb7d');
      for(let j=0;j<4;j++){
        pen.save();pen.translate(9+9*j,-126+j*3);pen.rotate(.07);
        path('M-4 -4L2 -6L6 0L-1 4L-5 2Z',grad(-6,5,'#c96a44','#763330','#3f1d28'),'#401828',1);
        incise('M-4 -3L2 -5L5 -1','#ffab59',.87);pen.restore()
      }
    });
  });
  pairArt(()=>{
    path('M28 -333L46 -314L37 -287L29 -280L38 -315Z',grad(-334,-279,'#f8832f','#9b3425','#571322'),'#571a21',1.6);
    incise('M34 -326L42 -313L35 -289M50 -312L60 -309L54 -285','#f9af4d',1.57);
    incise('M23 -353L33 -337L39 -341L49 -326L66 -337M33 -267L47 -277L57 -303','#621b24',2.28);
    for(const [x,y] of [[46,-310],[43,-298],[40,-287]])rivet(x,y,2.28)
  });
  glint(-2,-314,5.6,'#fffbd8')
}

// Silver guard hairs are grouped into locks. The silhouette stays legible
// against ice while the undercoat remains dark on the shadow side.
function silverLocks(x,y,a,count,hue='#c2e8ff'){
  pen.save();pen.translate(x,y);pen.rotate(a);
  for(let j=0;j<count;j++){
    const w=Math.sin(j*27.4),u=1+.37*Math.cos(j*1.4);
    pen.save();pen.translate(4*w,j*2.6);pen.scale(u,.7+.15*w);pen.rotate(.016*j+.08*w);
    path('M-2 0Q13 -4 35 -1L23 -.2L27 2L12 .2L-1 5Z',enamel(0,0,35,0,'#2141682e',j%3?'#79aeda9b':hue+'de','#e1f4ff4d'));
    incise('M-4 2Q8 .3 21 .7L30 1',j%2?'#132c44b5':'#d1eaffac',.81);
    incise('M7 -.5L17 -2L27 -1.5',j%3?'#acdffa91':'#e8ffffd4',.73);
    pen.restore()
  }
  pen.restore()
}
function glacierFace(){
  pairArt(()=>{
    path('M44 -60L78 -101L71 -75L76 -78L65 -50L65 -61L53 -50L61 -68Z',grad(-98,-49,'#a0c6df','#315881','#0b1e38','#406487'));
    path('M49 -62L74 -94L66 -71L69 -73L65 -61L60 -57L65 -74Z','#191729');
    incise('M48 -61L78 -101L71 -88L70 -80L64 -72L66 -79L58 -70M74 -62L79 -80L79 -70L73 -51','#b9e6fe9e',1.17);
    silverLocks(26,-63,-.52,6);
    silverLocks(28,-37,-.42,5);
    silverLocks(51,-11,-.2,7);
    silverLocks(49,12,.21,5);
    silverLocks(30,5,-.32,4);
    path('M21 -28L37 -38L34 -33L63 -44L55 -38L66 -40L41 -30L47 -33L25 -22Z',grad(-43,-26,'#f3fcff','#8db6d5','#3d6598'));
    incise('M9 -14L33 -31L32 -29L58 -38L49 -33L61 -35L44 -29M12 -21L34 -36L19 -31M41 1L54 -5L47 1L68 -4L62 -1L79 -4','#b6dfff',1.35);
    incise('M47 8Q61 6 81 11L63 8L80 15M42 14L63 20L52 13L80 24M62 31L72 34L68 26L81 35','#75a1d2',1.12);
    incise('M30 21Q52 13 80 10M22 26Q42 16 71 18M28 20Q59 8 73 7M26 23Q55 19 71 25','#ceecffb3',.76);
    path('M13 -26L20 -33L25 -47L21 -47L37 -63L15 -56L20 -64L10 -57L6 -40Z',grad(-62,-28,'#d8eeff92','#a9d4e6c4','#1a385457'));
    incise('M7 -29L10 -39L15 -35L18 -47L28 -53M8 -49L4 -56L13 -66M51 -49L48 -46L64 -51','#c9efffbc',1.17);
    for(const [x,y] of [[24,18],[33,15],[19,22],[41,13],[29,23]])fleck(x,y,1.07,'#071524')
  });
  path('M0 -71L6 -55L2 -34L0 -29L-6 -55Z',grad(-71,-29,'#508fbf','#cdf8ff','#5588b0','#112638'));
  incise('M0 -60L0 -32M-4 -49L0 -40L4 -49','#bff5ff',1.31);
  incise('M-14 1Q0 -3 15 1L12 3M-1 3L1 7M-7 25L0 26L7 25','#95bbd6',.82);
  halo(0,-49,17,'#5abaff75');glint(0,-49,2.68,ice)
}
function oceanCrown(){
  pairArt(()=>{
    path('M14 -55L25 -51L45 -69L37 -50L52 -50L70 -61L60 -47L38 -45L22 -40L5 -30Z',grad(-67,-30,'#dcb971','#4f5738','#153d4c','#17414d'),'#141724',1.74);
    incise('M12 -47L23 -44L35 -51L51 -48L64 -57M15 -71L21 -61L44 -79L39 -68M50 -61L73 -69L62 -58','#ffdc8c',1.33);
    incise('M48 -55L55 -54L61 -59M7 -36L19 -45L12 -45M53 -72L49 -66','#49b9a5',1.37);
    gemInlay(38,-57,5.45,'#35dbc4','#dbaf6a');glint(36,-59,1.64,ice);
    for(const [x,y,r] of [[27,-48,1.5],[46,-50,1.8],[53,-50,1.42],[59,-52,1],[60,-38,2.13],[54,-31,1.44],[70,6,1.77]])rivet(x,y,r);
    path('M4 -25L14 -30L30 -39L56 -39L49 -34L59 -32L44 -29L50 -25L40 -23L28 -20L12 -19Z',grad(-39,-19,'#477c71','#123d4a','#091b2c'),'#0c1d2d',.94);
    incise('M12 -24L31 -33L44 -37L40 -32L54 -34M20 -21L38 -24L31 -25L46 -28','#7cd0ad',1.04);
    incise('M9 -17L31 -23L52 -26M46 -23L55 -25L53 -18L62 -23M44 3L63 -9L60 -2L68 -5','#c49a54',1.27);
    path('M51 -13L59 -18L55 -5L46 1Z','#164b4b','#79b8a6',.88);
    path('M8 53L27 68L12 91L3 95Z',grad(51,94,'#0d2b41','#11585b','#0b1d2a'));
    incise('M9 53L24 64L16 81L9 84M8 70L13 77L16 70','#66cbae',1.1);
    for(let i=0;i<4;i++){pen.save();pen.translate(51+i*4,3+3*i);
      fleck(0,0,2.63,'#092334');fleck(-.5,-.5,1.77,'#90c9ae');fleck(-1,-1,.94,ice);pen.restore()}
  });
  path('M0 -111L7 -86L0 -77L-7 -86Z',grad(-111,-76,'#ffda7b','#357269','#073645'),ink,1.15);
  incise('M0 -105L1 -93L0 -85','#b4eabb',1.02);
  incise('M-15 -63L0 -89L16 -64M-11 -43L0 -35L11 -43','#bf8c46',1.07)
}
function guardSigil(blue){
  // Variant colour comes from the same metal treatment as the suit.
  const r=blue?1:.78;
  pairArt(()=>{
    path(blue?'M31 -68L51 -89L46 -55L44 -61L27 -41L30 -55L18 -47Z':'M18 -65L29 -87L28 -61L18 -50L21 -57L11 -46Z',grad(-88,-39,'#ffdf9b','#8a582b','#261b24'),'#110f17',1.37);
    incise(blue?'M19 -48L37 -66L32 -55L43 -63L45 -76L37 -68M43 -50L32 -39L25 -37':'M14 -52L25 -64L24 -74L19 -63M28 -51L46 -65L38 -45L44 -55','#ffd184',1.23);
    const x=blue?34:21;
    rivet(x,-58,1.63);rivet(x+4,-53,1.33);
    path('M8 -14L18 -20L16 -13L8 -9L0 2Z',grad(-19,4,'#7e4825','#37252a','#171721'));
    incise('M2 -12L20 -22L17 -15L10 -12M4 -6L14 -14M1 5L15 -3L27 -14','#aa7237',1.24);
    path('M5 -31L23 -35L16 -31L3 -27Z','#ffe6a5');
    glint(14,-32,1.54,'#fff7bb')
  });
  gemInlay(blue?3:0,blue?-61:-67,6.48*r,'#ffb539');
  incise('M0 -24L0 -10','#b07740',1);glint(0,-67,1.65,'#fff5cb')
}
function imperialMail(){
  pairArt(()=>{
    incise('M44 -17L50 -25L55 -19L64 -21M44 -8L55 -15L59 -11L73 -15M49 1L56 3L69 0','#ffd592',1.14);
    path('M26 14L49 11L37 23L41 22L31 37L13 43Z',grad(9,44,'#6b4d2f','#31201c','#0b0b15'),ink,1.4);
    incise('M23 21L44 14L33 23L37 22L29 32L18 37M19 44L30 40L23 49L14 53M8 65L23 55L18 63L10 69','#eac277',1.39);
    for(const [x,y] of [[42,0],[31,19],[27,27],[23,34],[39,49],[26,58]])rivet(x,y,1.68);
    gemInlay(60,-6,5.37,'#e58627')
  });
  oval(0,19,12,12,grad(7,31,'#382321','#171622','#271720'),'#d6a454',1.41);
  for(let i=0;i<8;i++){pen.save();pen.translate(0,19);pen.rotate(i*TAU/8);path('M0 -11L2 -5L0 -3L-2 -5Z','#ffcf66');pen.restore()}
  gemInlay(0,19,5.9,'#efa02e');glint(0,18,1.97,ice)
}

function jadeReed(){
  path('M11 1L32 -12L30 -8L52 -14L40 -6Z',grad(-14,2,'#bdffcc','#16ae84','#166b5a'),ink,1.08);
  incise('M15 1L35 -9L47 -11M33 -6L54 -17L43 -8M62 -6L77 -9L68 -4L84 -6M114 -18L133 -29L126 -22L140 -32','#9afae2',.82);
  path('M91 -12L108 -23L125 -28L110 -19L104 -19Z','#9fffcd');
  incise('M94 -11L104 -19L123 -27M121 -30L144 -40L139 -35L150 -42','#eafeb9',.94);
  gemInlay(106,-20,3.68,'#59eac6','#fff2aa');glint(106,-21,1.31,ice);
  for(let j=0;j<5;j++)rivet(31+j*6,1-j*1.48,1.24)
}
function resonator(){
  pairArt(()=>{
    incise('M9 -59L16 -50L30 -45L36 -38M13 -49L24 -39L34 -34M43 -14L40 -7L32 -5M8 21L22 6L28 3L19 20L25 17M13 29L25 25L29 22','#d4a958',1.16);
    path('M3 -41L9 -35L21 -29L22 -25L10 -29Z M6 18L20 -4L18 6Z','#67dab5');
    incise('M4 -33L15 -25L15 -17M4 9L16 -6M22 -30L25 -21L20 -11M45 17L51 22L58 22','#fff6a8',.95);
    for(const [x,y] of [[14,-34],[23,-29],[24,-23],[14,9],[33,21],[46,26]])rivet(x,y,1.67);
    path('M27 21Q38 12 48 22L39 19L34 24Z','#64d59f');
    incise('M12 -77L18 -69L27 -67M10 -64L24 -61L37 -60','#67dbb6',.95)
  });
  path('M0 -30L6 -17L0 6L-3 -14Z','#b3ffee');glint(0,-15,4.36,'#fffedf')
}
function almanac(disk){
  if(disk){
    for(let j=0;j<6;j++){
      pen.save();pen.rotate(j*TAU/6);
      path('M6 -64L22 -59L32 -54L26 -50L17 -56Z',grad(-64,-50,'#16569a','#111934'),'#416c9c',.82);
      incise('M5 -49L10 -52L13 -45L18 -40L17 -33L22 -28M8 -58L20 -54L22 -57','#a7cef7',.84);
      for(const [x,y] of [[5,-49],[13,-45],[17,-33],[22,-28],[8,-58],[20,-54]])fleck(x,y,1.31,'#ffebae');
      glint(12,-45,1.48,'#e6faff');glint(4,-65,1.19,'#cafffa');pen.restore()
    }
    oval(0,0,42,42,null,'#93e7ffe0',1.14);
    oval(0,0,38,38,null,'#f9d99f9c',.97);
  }else{
    pairArt(()=>{
      path('M1 -125L8 -92L4 -97L2 -111Z','#d7faff');
      incise('M1 -125L9 -96L8 -86M2 -70L11 -81L16 -89M0 -62L11 -70L15 -57L8 -58L3 -50','#ffebba',1.08);
      incise('M14 -62L18 -58L15 -51L12 -46M18 -85L26 -93','#2f5884',1.35);
      rivet(9,-56,1.9);fleck(3,-103,1.05,'#e6fbff')
    });
    gemInlay(0,-86,6.11,'#34a2fe');glint(-2,-87,1.57,ice)
  }
}
function obsidianFace(){
  path('M30 -35Q60 -60 68 -90L62 -59L51 -49L55 -56L43 -41Z',grad(-92,-36,'#fff1a2','#ce7923','#672522'));
  incise('M28 -37L44 -50L45 -47L55 -60L62 -73M52 -52L61 -68M38 -36L43 -37L53 -47','#ffe3a1',1.16);
  path('M5 -14L21 -24L45 -28L50 -31L43 -22L22 -16L27 -21Z',grad(-29,-14,'#ffe693','#934320','#ffd681'));
  path('M14 -1L38 -11L26 3L25 0L18 6Z','#fff4c2');
  path('M28 -5L31 -7L27 1Z','#bd3d1c');
  incise('M8 9L13 15L30 5L24 17L15 34M4 48L15 33L11 52L4 62L4 73M31 27L29 38L20 52M39 12L50 8L59 3M51 -5L62 -15L64 -9','#eb8227',1.34);
  incise('M4 20L17 14L14 19L19 17L10 33M5 65L15 52L11 64L4 82M28 33L36 38L42 27L40 36L44 26M56 -3L66 -17','#ffe18a',.93);
  for(const [x,y,r] of [[4,30,.96],[5,36,1],[7,42,1],[48,11,1.4],[53,7,1.1],[46,-33,1.36]])rivet(x,y,r);
  gemInlay(37,23,4.85,'#fc4e22');glint(23,0,2.71,ice)
}
function sunrise(){
  pairArt(()=>{
    path('M2 -112L14 -73L28 -78L26 -61L17 -49L20 -66L9 -61Z',grad(-108,-49,'#ffe696','#c56220','#511f25'),'#321223',1.25);
    incise('M2 -105L11 -73L13 -69L25 -75L21 -55M16 -54L24 -63M6 -36L12 -46L10 -42L19 -51','#ffe7ae',1.23);
    incise('M3 -99L6 -85L11 -75M14 -69L23 -71L23 -67','#822928',1.29);
    rivet(18,-66,1.87);fleck(25,-71,1,'#fff1c8')
  });
  gemInlay(0,-56,10.87,'#ff951d');halo(0,-56,19,'#ff942986');glint(0,-58,3.87,ice)
}
function emberCorona(){
  path('M-4 -102L3 -109L5 -98L19 -110L10 -97L6 -93L5 -98L-7 -91Z',grad(-111,-90,'#fc9d28','#861514'));
  incise('M-18 -78L-4 -87L-7 -101L1 -110L-2 -102L5 -106L13 -110M12 -117L11 -125L15 -136','#ffb041',1.17);
  incise('M-19 -98L-13 -119L-14 -111L-5 -125M10 -83L16 -85L14 -77','#fff7b9',.95);
  gemInlay(0,-79,6.55,'#ff773a');glint(-1,-81,1.42,ice)
}
