// Each illustration is cached at one scale. The back, brisket and upper legs
// overlap in the same shadow colour, including at the ends of a stride.
const groundInk=(()=>{
  const edge='#08172c',rim='#fff5d2';
  const part=(id,x,y,w,h,draw,density=2)=>printPart('ground:'+id,draw,x,y,w,h,density);
  // These brushes run while baking a part. They never touch the live
  // renderer. The colours follow the volume, even when a limb pivots.
  function stroke(d,c,w=1){path(d,null,c,w)}
  function band(x,y,u,v,...stops){
    const g=pen.createLinearGradient(x,y,u,v);
    stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));return g
  }
  function glaze(x,y,w,h,pigment){
    pen.save();pen.globalCompositeOperation='source-atop';
    box(x,y,w,h,pigment);pen.restore()
  }
  // Curved, pointed bundles. Long guard hairs run beyond the shorter,
  // darker undercoat but stop at the silhouette of their parent.
  function locks(x,y,dx,dy,bend,width,shine,shadow){
    const l=Math.hypot(dx,dy);
    pen.save();pen.globalCompositeOperation='source-atop';
    pen.translate(x,y);pen.rotate(Math.atan2(dy,dx));
    pen.globalAlpha*=.63;
    for(let j=0;j<6;j++){
      const start=l*.11*Math.sin(j*13),a=width*(.48-j*.19);
      const tip=l*(.83+.18*Math.sin(j*4.8)),b=a*.46+bend;
      const size=(j%4===0?.42:.20)*width;
      pen.beginPath();pen.moveTo(start,a);
      pen.quadraticCurveTo(l*.49,bend+a,tip,b);
      pen.quadraticCurveTo(l*.42,bend+a-size,start,a-size*.2);
      pen.fillStyle=j%3===0?shadow:shine;pen.fill()
    }
    pen.restore()
  }
  function jadePlumage(){
    glaze(-106,-78,195,121,band(-76,-32,-56,25,'#efffde26','#00f9ab0c','#012f4e16','#0a184950'));
    path('M-95 -9Q-86 -34 -62 -34Q-40 -34 -19 -31L-36 -30L-27 -27L-53 -29L-45 -26Q-74 -32 -95 -9Z',
      grad(-34,-13,'#e2fff1','#80e5c8','#32b398'));
    path('M-90 -17Q-74 -26 -49 -21Q-36 -16 -24 -19L-35 -16L-26 -16Q-43 -9 -64 -20L-58 -17Q-77 -21 -90 -17Z','#0e646f');
    path('M-79 -27L-68 -30L-62 -28L-68 -28Z M-59 -25L-47 -24L-40 -21L-49 -23Z M-42 -30L-23 -29L-32 -27Z','#d2f5d4');
    stroke('M-91 -17Q-78 -31 -61 -30M-36 -31L-20 -29M-41 2Q-23 8 -10 1','#c5ffe6',1.12);
    stroke('M-75 -18Q-44 -3 -33 -9Q-27 -6 -16 -12M-56 -21Q-41 -16 -30 -14','#e9bc6f',1.25);
    for(const [x,y,r] of [[-73,-18,2.6],[-60,-13,2],[-52,-11,1.35],[-46,-9,1.6],[-36,-11,2.1],[-27,-14,1.9]]){
      pathAt(x,y,r,r,'M-1 0L0 -1L1 0L0 1Z','#fff5c7')
    }
    // Feather tips share a keel; the far leaves sit in reflected blue.
    for(const [x,y,dx,dy,s] of [[15,-43,-45,16,8],[24,-40,-50,27,10],[27,-30,-44,29,11],[30,-24,-30,34,11],[35,-21,-14,38,10]]){
      pen.save();pen.translate(x,y);pen.rotate(Math.atan2(dy,dx));
      pen.scale(Math.hypot(dx,dy)/48,s/10);
      path('M-4 -1Q12 -14 28 -8L23 -6L36 -5L33 -3L48 0Q32 9 24 8L27 10Q7 10 -4 -1Z',
        band(12,-9,12,10,'#063b53','#0d737a','#46c0a3','#4df7c4','#065369'),'#06334b',1.05);
      path('M2 1L25 0L42 1L25 3L20 6L22 3L9 5Z','#d7ffdb');
      stroke('M6 -1L14 -4L19 -4M20 -1L25 -4M28 -1L31 -2','#093f51',.86);
      pen.restore()
    }
    path('M20 -30L36 -14L54 -28L49 -7L46 -10L37 20L33 6L27 9Z',
      band(18,-11,54,-1,'#308485','#fce4a7','#ecffdb','#3fbb9c','#00334e'),'#08304b',1.33);
    path('M26 -21L38 -9L49 -19L39 0L37 10L33 -4Z','#145868');
    path('M29 -18L36 -10L44 -15L39 -4L35 -5Z','#e9bd73');
    stroke('M30 -16L35 -9L40 -10M-15 4Q-6 5 5 -6','#ffefc4',1.35)
  }
  function pathAt(x,y,sx,sy,d,c){
    pen.save();pen.translate(x,y);pen.scale(sx,sy);path(d,c);pen.restore()
  }
  function jadeCrown(){
    const oldGold=band(-22,-52,12,-20,'#ffe3a5','#965329','#fef9bc','#b76830','#ffe5a1');
    const horn=grad(-90,-25,'#f5ffda','#3efddd','#158783','#025570');
    // The antler root is dark horn with a narrow edge of warm metal.
    path('M-45 -45Q-39 -37 -27 -37L-16 -34Q-31 -45 -34 -59L-28 -51Q-12 -39 -1 -40Q7 -47 7 -58L8 -51L7 -41L17 -29L8 -24L-16 -33Q-37 -28 -45 -45Z',
      band(-8,-48,-16,-29,'#40e9c6','#287d73','#0f4d62','#072e42'));
    path('M-39 -38Q-21 -34 -9 -32L6 -26Q-7 -30 -19 -31L-34 -32ZM-30 -51L-22 -46L-9 -41L-15 -41ZM1 -40L7 -48L6 -42L13 -33Z',oldGold);
    stroke('M-48 -47Q-41 -35 -30 -34M-20 -36L-8 -34L7 -26M6 -40L13 -32M27 -52Q34 -60 34 -69M19 -40L24 -46','#fff1b6',1.05);
    stroke('M-22 -57L-20 -67L-20 -72M-33 -57Q-25 -45 -17 -43M-13 -40L-3 -36M21 -47L26 -51L30 -49','#107384',1.2);
    path('M-28 -56L-23 -59L-18 -52L-20 -46L-27 -51ZM-6 -43L-1 -48L6 -41L4 -34Z M21 -48L26 -54L32 -49L28 -43Z',oldGold,'#12414e',.92);
    path('M-25 -55L-23 -56L-21 -52L-22 -49Z M-2 -43L0 -46L4 -41L2 -38Z M25 -49L27 -52L30 -49L27 -46Z',horn);
    for(const [x,y] of [[-21,-85],[-39,-74],[3,-71],[34,-78],[-49,-49]]){
      halo(x,y,6,'#66fff7c9');oval(x,y,1.1,1.5,'#ecffd8')
    }
    // Pearl enamel is brightest above the eye and cool beneath the jaw.
    path('M-49 -27Q-30 -33 -12 -14L-30 -23L-27 -18L-37 -24Z','#ccf7cd');
    path('M-11 -10L-22 -9L-36 -17L-26 -12L-31 -13L-21 -7Z','#126272');
    stroke('M-43 -25L-21 -16L-17 -11M-15 -10Q-26 2 -39 8M-15 -1L-22 5M-19 10L-4 5','#f3d282',1.15);
    path('M-28 14L-8 6L-11 12L0 9L-5 17L-1 16L6 9L12 19L7 22L-6 14L-14 17L-10 13Z','#0a5161');
    path('M-5 -15Q9 -29 24 -24L32 -21L25 -18L18 -20L12 -19L17 -18L11 -16Z',band(6,-28,14,-12,'#fff3be','#adeacc','#52b8a4'));
    path('M23 -21L31 -24L38 -12L43 -15L52 -7L40 -10L43 -5L54 3L42 0L36 -6L36 1L32 -6Z',
      grad(-19,3,'#103952','#298781','#c5e6be'));
    path('M-1 -16L15 -14L28 -8L32 -2L30 2L17 2L10 -3L14 -2L6 -9Z','#062437');
    path('M9 -12L23 -9L29 -2L22 -1L16 -4Z',grad(-11,1,'#6ed4bb','#20f5de','#dbfff9'));
    halo(22,-6,12,'#3ceadc63');
    path('M19 -10L24 -7L23 -2L20 -5Z','#042942');
    oval(22,-7,1.35,1.4,'#f7fff9');
    path('M5 -9L13 0L27 5L20 6L21 10L7 4L12 9L1 1L8 3Z','#045261');
    stroke('M0 -14L9 -15L21 -11M8 0L15 5L21 7M33 -8L35 2L40 5M9 9L19 14L23 12',oldGold,1.18);
    path('M23 12L32 4L49 11L56 11L46 12L37 10L31 12L33 15L47 19L40 19L29 14Z','#62aca7');
    path('M40 8L34 0L46 5L61 9L53 10Z','#f2dba6');
    stroke('M2 -21L15 -29L28 -28L36 -38L42 -26M37 -13L35 -23','#fff0b8',1.2);
    path('M32 -27L36 -35L40 -26L38 -20Z',horn,'#805735',1.18);
    path('M33 -27L36 -33L37 -25Z','#fbfff4');
    halo(36,-27,9,'#77ffe47d');
    path('M57 4L63 4L65 7L60 7ZM68 7L69 5L69 9L67 10Z',edge);
    stroke('M32 13L39 14L51 13L59 14L64 12','#083644',1.25)
  }
  function frostPelt(){
    glaze(-108,-71,192,120,band(-32,-39,-16,23,'#fcffff00','#658dae40','#14285f61','#12234688'));
    const pale='#f0ffffbb',blue='#25436b99';
    locks(-2,-44,-56,14,1,14,pale,blue);
    locks(-32,-31,-48,10,0,16,'#d6ecf9cc',blue);
    locks(-55,-26,-39,22,-6,14,pale,blue);
    locks(-10,-19,-42,15,-4,15,'#abcbe3b9',blue);
    locks(-17,-10,-38,10,-3,11,'#86accbbb','#092443aa');
    locks(12,13,-55,-5,4,14,'#6996c1a9','#152f58dd');
    locks(15,-5,-29,12,-7,14,'#6f97bf9d','#213458c7');
    locks(39,-14,-11,36,-2,18,'#eaffffd9','#305c7fce');
    locks(22,-23,-23,33,5,15,pale,blue);
    locks(43,-17,6,33,3,14,pale,blue);
    path('M-18 -17L-6 -15L-27 -6L-19 -13L-40 -7L-27 -14L-53 -9L-16 -24Z','#b4d7e685');
    stroke('M-80 -26L-66 -32L-42 -36M-34 -34L-21 -39L-8 -41L8 -51','#efffff',1.35);
    stroke('M-43 -15Q-20 -23 -9 -29M-29 -20L-6 -28L-14 -23M-46 7L-28 4L-34 8L-23 8','#243e6ca8',1.06)
  }
  function frostFangs(){
    const white='#fcffffdd',dark='#274374c4';
    glaze(-58,-60,143,112,band(1,-22,2,31,'#c6e6ff00','#7381b413','#21306052'));
    path('M-21 -50L-11 -37L-8 -28L-6 -34L3 -23L-5 -26L-2 -17L-14 -27L-7 -13L-14 -19Z',
      grad(-50,-12,'#b9e6f5','#516395','#16365c'));
    locks(-14,-35,12,22,1,8,'#adbfddc6','#101d4499');
    locks(31,-29,6,-15,1.3,6,white,dark);
    // Broad shapes curve around the cheek and turn down into the ruff;
    // short strokes stay in the deeper, recessed locks under the jaw.
    path('M-36 4Q-16 -10 3 -8L25 1L12 10L-8 12L-2 7L-33 16L-28 9L-41 19L-32 6Z',
      band(-22,-8,0,17,'#f7ffff','#c5dfea','#5c82a1','#334575'));
    path('M-44 21Q-22 5 0 0L-9 4L12 0L3 9L11 8L-16 18L-8 12Z',
      band(-7,1,-1,17,'#87accd','#eefefb','#7599b9'));
    path('M15 0Q10 10 -11 17L-6 14Q-16 18 -25 29L-17 26L-21 30Q1 24 7 18L1 21Q11 12 22 12Z',
      band(-1,9,9,24,'#faffff','#adcde2','#5b77a4','#3d557d'));
    path('M21 7Q19 18 3 22L7 17L-4 22L-1 19L-13 27Q-6 27 2 24L-7 34Q9 31 15 18L12 26L20 19L22 27L28 17Z',
      band(4,13,17,33,'#eaffff','#9abdd6','#47678e','#244466'));
    path('M-31 6L-8 -4L1 -3L-15 0ZM-30 14Q-17 7 0 5L-10 8L-8 7ZM-19 25Q-9 15 5 13L-5 17L-2 16Z',
      '#e4fcff');
    path('M-1 31Q11 24 16 14L14 21L21 16Q13 24 8 37L7 30Z','#d5eef8');
    stroke('M-32 11Q-9 -2 2 -1M-30 22Q-17 15 -12 15M-16 26L-2 20M-6 29L2 24','#5580a6',1.1);
    stroke('M-34 4Q-19 -6 -5 -6M-36 15Q-18 5 -5 5M-20 21L-2 14M17 11Q15 19 10 22','#f6fffe',1.19);
    path('M-20 -12Q2 -24 18 -11L6 -12L13 -7L3 -10L-9 -9L-2 -13L-11 -10Z','#dfeef5');
    path('M13 -24L23 -25L35 -20L31 -21L47 -10L35 -12L39 -8L13 -15L23 -15Z','#9bb5d0');
    path('M-5 -7L17 -9L31 -11L46 -3L55 2L39 1L29 6L13 3L18 1L4 0L12 -4Z','#16294f');
    path('M6 -20L20 -15L29 -15L41 -8L48 -8L52 -6L42 -5L28 -9L17 -9Z',
      band(10,-11,47,-9,'#708fb9','#fffefb','#dcf5fe'));
    stroke('M-5 -18L7 -15L16 -13M14 -20L24 -18L33 -15M32 -23L46 -10','#f9fefa',1.35);
    path('M15 -10Q25 -11 41 -2L32 2L23 0Z',grad(-10,1,'#2046a4','#00cbfc','#eaffff'));
    halo(31,-4,15,'#19dbff92');
    path('M28 -7L33 -5L31 -1L29 -4Z','#06284e');
    oval(30,-6,1.8,1.4,'#f4ffff');
    path('M12 4Q27 8 42 4L34 9L18 10L24 8Z','#c2e4ee');
    path('M43 -5L55 -2L53 -5L66 0L59 2L69 6L64 9L47 4L53 3Z','#86a5c0');
    stroke('M47 0L54 2L58 1L64 6M52 9L61 11L66 10M62 0L67 2',white,1.08);
    path('M36 12L47 12L60 15L72 13L67 25L51 29L35 24L29 18L24 12Z',
      grad(11,29,'#08192c','#280f27','#722742'),edge,1.24);
    path('M35 23Q46 18 56 26L47 27L42 26Z','#ae475f');
    for(const [x,y,w,h] of [[32,13,5,5],[37,13,5,6],[42,13,9,13],[53,15,5,6],[58,15,4,4],[63,15,7,7],[48,27,5,-5],[55,26,6,-8],[62,25,5,-5]]){
      pen.save();pen.translate(x,y);pen.scale(w/9,h/13);
      path('M0 0Q1 7 8 13L7 7L9 1Z',band(0,1,7,6,'#ddd6b3','#fffff8','#a5c4d6'),edge,.94);
      pen.restore()
    }
    path('M70 5L79 2L81 4L77 5L75 8L72 8ZM26 24L38 27L41 31L63 31L57 34L44 34L35 30Z','#a7c3d9');
    stroke('M66 24Q57 31 45 29','#deeffa',1.45);
    path('M46 9L48 10L47 11ZM53 7L55 8L52 9ZM59 10L62 9L61 11Z',dark)
  }

  function segment(x,y,tx,ty,length){
    const dx=tx-x,dy=ty-y;
    pen.translate(x,y);pen.rotate(-Math.atan2(dx,dy));
    pen.scale(1,Math.hypot(dx,dy)/length)
  }

  function stagTail(){
    part('sprig',-81,-40,98,56,()=>{
      path('M11 -7C-22 -5 -34 -37 -74 -32Q-66 -24 -63 -17L-76 -20Q-56 10 -41 9L-45 13Q-18 12 5 4Z',
        grad(-34,13,'#c6fff0','#4bdebb','#0e828b','#113950'),edge,2.5);
      path('M-71 -31Q-44 -31 -28 -14Q-52 -21 -64 -18ZM-69 -16Q-47 -9 -33 0Q-57 -5 -69 -16Z','#b2f7d8');
      path('M-67 -27Q-39 -21 -19 -3L-58 -12Q-22 9 -3 3Q-36 -17 -67 -27Z','#155468');
      path('M-68 -29L-51 -26L-54 -24ZM-57 -16L-44 -13L-45 -12Z','#faf0b3');
      locks(0,-1,-61,-21,-4,16,'#93fbe2b5','#08556dc8');
      stroke('M-65 -16Q-33 -8 -16 3M-58 -28L-46 -24L-39 -19','#fae0a3',1.07)
    })
  }
  function stagBody(){
    part('jade',-108,-81,204,128,()=>{
      path('M-98 1Q-99 -43 -58 -40C-12 -35 -3 -30 19 -60L48 -72L66 -48Q64 -27 70 -10L61 -13Q62 11 48 26L46 15Q38 32 27 40L19 22Q9 27 -5 26C-30 13 -46 12 -66 21Q-95 28 -98 1Z',
        grad(-65,38,'#56dbc3','#139b9a','#075166','#073046','#102337'));
      path('M-92 16Q-98 8 -98 1Q-99 -43 -58 -40C-12 -35 -3 -30 19 -60L48 -72L66 -48Q64 -27 70 -10L61 -13Q62 11 48 26L46 15Q38 32 27 40L19 22M5 25C-21 23 -32 7 -51 15',null,edge,2.6);
      path('M-96 -5Q-88 -51 -36 -34Q9 -25 19 -54Q2 -23 -17 -19C-43 -16 -70 -34 -96 -5Z',
        grad(-42,-4,'#d0ffe4','#56d3bc','#1f9f9b'));
      path('M-97 5Q-80 -31 -45 -14C-27 -5 -8 -11 3 -17Q-14 10 -44 1Q-64 -8 -76 17L-94 11Z','#0b606a');
      path('M-84 -2C-66 -15 -57 17 -22 10L-31 15Q-8 14 7 0L12 21Q-13 27 -41 13Q-70 12 -81 20Z','#4ca38d');
      path('M-25 -33Q15 -26 31 -60Q13 -29 8 -5Q5 17 25 34Q10 23 0 11L-1 17L-13 -4L-33 1L-13 -16L-24 -12L-8 -27Z','#073448');
      path('M-18 -34Q6 -34 28 -65Q21 -39 -5 -22L2 -33L-24 -26Z','#70e5c4');
      path('M22 -53Q5 -37 -23 -11Q-11 -9 0 -17L-9 2C3 -1 9 -7 18 -16Q12 -2 22 24Q33 18 42 1L47 9L57 -19L32 -45Z',
        grad(-46,24,'#abffe1','#1ea9a3','#075169'));
      path('M17 -38Q10 -24 -16 -13L6 -19L-2 -4Q15 -15 20 -22L18 1L32 -31Z','#50d3b5');
      path('M15 -25Q26 8 26 31L43 3L47 13Q54 2 59 -18L50 -24Z',
        grad(-17,27,'#fff8bf','#b4e9c8','#5dc9b5'));
      path('M32 21L36 7L28 -9L38 -2L43 -10L42 2Z','#248282');
      path('M-92 -18Q-79 -45 -33 -35Q2 -30 17 -55',null,'#ecfccc',1.7);
      path('M-80 -19Q-51 -29 -40 -15Q-55 -24 -80 -19Z M-54 -10Q-26 0 -12 -12Q-24 4 -54 -10Z','#ebd194');
      for(const [x,y,s] of [[-68,-14,2.9],[-59,-11,2.1],[-52,-16,1.6],[-42,-10,2.2],[-32,-10,1.5]]){
        oval(x,y,s,s*.74,'#fff2b1')
      };
      jadePlumage()
    })
  }
  function stagHead(){
    // A branching crown follows the brow. Negative space separates the tines.
    part('hart',-64,-98,148,132,()=>{
      path('M19 -22Q33 -43 38 -59Q40 -71 33 -83Q37 -65 27 -54Q21 -64 23 -74Q16 -59 22 -47L11 -28Z',
        grad(-81,-24,'#e0ffdf','#6bcdba','#014f60'),edge,2.1);
      path('M-3 -23C-22 -28 -45 -22 -52 -53Q-43 -42 -30 -43Q-42 -55 -38 -79Q-34 -62 -25 -58Q-18 -70 -21 -89Q-11 -75 -18 -54Q-8 -48 -2 -46Q7 -59 2 -75Q16 -62 6 -40L19 -26L9 -18Z',
        grad(-84,-19,'#fff3bb','#8efbe1','#1fa99d','#105068'),edge,2.4);
      path('M-36 -68C-23 -46 -5 -53 9 -29Q-8 -42 -26 -42L-22 -45L-35 -55ZM-45 -44Q-35 -33 -22 -34Q-9 -37 7 -27Q-27 -27 -37 -34Z','#dbffda');
      path('M-24 -56L-19 -53Q-16 -62 -18 -76ZM2 -44Q8 -54 6 -63L5 -48Z','#f5e99b');
      path('M14 -26Q-6 -7 -31 -9L-20 -3Q-28 6 -49 12L-23 15L-33 21Q-14 20 -6 15L8 26L21 18L36 22L58 4L44 -19Q54 -32 45 -49Q35 -32 27 -32Z',
        grad(-44,25,'#5ad5b9','#259e9b','#0c5f75','#064054'),edge,2.25);
      path('M-2 -14Q-16 -42 -52 -28Q-45 -4 -5 -2Z','#5fd9bd',edge,2.2);
      path('M-45 -26Q-24 -24 -8 -10Q-27 -6 -45 -26Z','#07495e');
      path('M-46 -25Q-28 -16 -19 -16Q-25 -13 -32 -15Z','#e4c78c');
      path('M-24 5L-8 2L-26 12Q-7 11 -1 6L-9 18Q-2 18 7 7L2 -11Z','#4fcdb3');
      path('M-9 -14Q5 -36 29 -31Q45 -29 52 -9L70 2L65 14Q55 27 36 20L26 14L22 21Q-1 13 -9 -14Z',
        grad(-32,24,'#eef8cd','#b8efd9','#7bd6bf','#33858a'),edge,2.15);
      path('M2 -18Q15 -32 31 -28Q38 -26 42 -17Q25 -20 18 -11Q11 -17 2 -18Z M-3 -10L17 2L11 9L4 5Z','#147684');
      path('M27 -24Q39 -20 48 -6L66 5L61 15Q56 21 42 16L25 7L22 15L11 5Q25 12 31 2Z','#fff6d2');
      path('M3 -15Q26 -14 32 2Q12 4 3 -15Z',edge);
      path('M10 -11Q22 -9 26 -1Q17 -1 10 -11Z','#8cfff0');
      halo(19,-6,10,'#58ffde4a');
      path('M15 -9Q22 -9 23 -2L19 -4Z','#083547');oval(19,-7,1.6,1.45,'#ffffed');
      path('M-1 -19Q17 -36 28 -31L36 -41L43 -28L50 -28L43 -19L39 -8L32 -23Q12 -27 -1 -19Z',
        grad(-40,-16,'#fff4c2','#eaba63','#af6737'),edge,1.7);
      path('M31 -28L36 -36L40 -26L38 -19Z','#54f7d2','#174157',1.25);
      path('M57 1Q66 -2 72 4L69 11L63 13L56 5Z','#0a3045',edge,1.2);
      path('M58 4L65 2L68 5Z','#83d4c9');
      path('M41 14Q51 12 64 12',null,'#235763',1.45);
      path('M42 16Q50 19 59 16L51 19Z','#fffecb');
      path('M-14 -43Q-3 -40 6 -31M-29 -32L-14 -30M22 -39L28 -46',null,'#fff6b0',1.25);
      path('M-25 -53L-21 -57L-18 -50L-16 -45Z M25 -48L26 -53L29 -49L27 -44Z','#e1b673');
      path('M-51 -51Q-39 -33 -25 -36M-37 -72Q-33 -60 -26 -56M-19 -84Q-14 -66 -21 -54',null,'#d8ffcf',1.15);
      jadeCrown()
    },2.5)
  }
  function wolfTail(){
    part('tail',-96,-46,116,88,()=>{
      path('M16 -9Q-18 -14 -42 -6Q-71 -1 -89 -34L-88 -17L-93 -22Q-91 -2 -72 12L-82 10Q-69 24 -49 28L-58 31Q-32 41 -12 27L-18 35L11 20Z',
        grad(-23,36,'#ecffff','#aacddd','#547ca5','#243d63'),edge,2.55);
      path('M-87 -25C-66 5 -64 2 -37 -2L-55 10Q-28 -9 0 -6Q-20 -6 -41 16L-36 5L-54 17L-52 11L-70 11Q-83 2 -87 -25Z','#effff8');
      path('M-67 10Q-51 21 -38 18L-49 25Q-27 25 -9 7L7 14L-13 27L-13 20Q-34 36 -49 29L-41 27Z','#2f527d');
      path('M7 -3Q-11 -5 -36 5L-29 0L-51 8L-60 7Q-41 17 -14 4L-25 10Q-11 6 5 7Z',
        band(-23,-3,-18,11,'#d8f3fe','#bde1f2','#6988aa','#3a557f'));
      path('M5 13Q-25 9 -45 17L-36 16Q-61 24 -80 -2Q-66 23 -39 23L-27 18L-35 22L-12 16L-18 21L-5 15Z',
        band(-46,9,-41,24,'#d5f9ff','#97b6ce','#4d6d99'));
      path('M-87 -24Q-73 4 -46 5L-61 6L-59 9L-69 4Q-83 -7 -87 -24Z','#f7ffff');
      stroke('M-78 -10Q-63 4 -49 3L-38 1M-29 4Q-16 0 -7 0M-12 15L-36 19M-84 -5Q-78 9 -64 12',
        '#d7f4ff',1.22);
      stroke('M-56 11Q-33 17 -19 11M-45 23L-27 23L-19 20','#2e5379',1.1)
    })
  }
  function wolfBody(){
    part('winter',-110,-78,204,130,()=>{
      path('M-101 10Q-101 -28 -69 -35Q-19 -41 2 -52L-9 -55Q13 -59 21 -67L21 -61L41 -73L58 -26L74 -2L61 -4L68 13L55 10L49 29L43 24L32 43L25 28L14 38L8 26C-32 35 -40 4 -69 26Q-93 31 -101 10Z',
        grad(-67,37,'#ecfff9','#c8e6f1','#769dbe','#3b628e','#1e334e'));
      path('M-91 24Q-100 19 -101 10Q-101 -28 -69 -35Q-19 -41 2 -52L-9 -55Q13 -59 21 -67L21 -61L41 -73L58 -26L74 -2L61 -4L68 13L55 10L49 29L43 24L32 43L25 28L14 38L8 26M6 27C-20 29 -37 9 -54 18',null,edge,2.7);
      path('M-98 -3Q-89 -29 -66 -33Q-24 -39 13 -55Q-5 -43 -20 -39L-10 -40L-53 -25L-43 -29L-71 -21L-62 -28Q-85 -22 -98 -3Z','#f3fffb');
      path('M-95 -1Q-72 -25 -51 -14L-46 -10L-33 -11Q-57 -5 -58 -1Q-67 6 -79 18L-73 7L-87 14L-85 10L-97 18Z','#9ec9da');
      path('M-68 11Q-46 -10 -15 -14L-25 -3L0 -15L-3 8L9 22L-2 22L-25 11Q-46 4 -65 20Z','#34577a');
      path('M-53 13Q-38 10 -31 12L-17 10L-23 14L-4 12Q-1 20 11 26Q-21 29 -53 13Z','#6e9cbd');
      path('M-33 -28Q4 -38 26 -64Q16 -48 5 -39L19 -44Q1 -29 -20 -24L-9 -29Z','#e2f6f6');
      path('M53 -44Q11 -38 -20 -13L-8 -15L-25 1L-1 -3L-7 9L11 2L23 26L30 14L40 26L53 6L62 9L55 -14Z',
        grad(-46,28,'#96c9de','#4b749b','#2a3f63'));
      path('M56 -38Q22 -37 -8 -12L9 -16L-9 0L12 -8L8 4L23 0L36 29L43 13L50 21L54 -3L66 2L60 -29Z',
        grad(-39,24,'#d0f4f5','#fafdf6','#7eb2cc'));
      path('M25 -17L8 -3L26 -8L19 1L33 0L35 16L44 3L42 -10L50 -6L47 -18Z','#85aeca');
      path('M-68 -20L-49 -29L-54 -24L-29 -28L-38 -24L-55 -21L-57 -24Z','#cbe6f1');
      path('M-90 -12Q-81 -25 -50 -18L-64 -20L-77 -15L-74 -19L-86 -11L-83 -15Z M-44 -26Q-25 -24 4 -44L-10 -29L-8 -35L-24 -27L-19 -31Z','#f1fafa');
      path('M-63 -5L-41 -13L-50 -6L-36 -12L-31 -11L-62 5L-56 -4Z','#85adc7');
      frostPelt()
    })
  }
  function wolfHead(){
    part('winter-face',-60,-64,150,124,()=>{
      path('M18 -23L42 -53Q47 -39 39 -20L33 -12Z',grad(-54,-17,'#e9faff','#466c96'),edge,2.3);
      path('M30 -28L40 -46L37 -24Z','#273958');
      path('M1 -19Q18 -34 41 -26L50 -16L57 -12L53 -9L64 1L82 2L75 15Q71 22 53 23L62 32Q43 39 27 32L33 42L14 36L8 49L-2 37L-12 40L-8 28L-35 35L-23 22L-54 26L-34 11L-46 11Q-35 -6 -20 -13L-32 -14L-9 -24Z',
        grad(-36,45,'#ffffff','#dff7f7','#accfe1','#557aa4','#27466c'),edge,2.3);
      path('M1 -2Q-24 -15 -22 -55Q-8 -40 6 -34L12 -25Q21 -30 36 -26L6 -7Z',
        grad(-52,-2,'#fff','#deeff3','#88b6d0'),edge,2.3);
      path('M-17 -43Q0 -34 6 -19L-3 -22L0 -13Q-10 -18 -17 -43Z','#354871');
      path('M-16 -37L-2 -26L-8 -27L-9 -21Z','#6c7ca0');
      path('M5 -17L-9 -15Q-27 -10 -39 8L-18 0L-37 17L-15 12L-24 25L-4 17L5 28L23 27L10 5Z','#fcfff9');
      path('M0 -4Q-19 0 -30 11L-10 6L-21 13L5 10L-2 17L13 20L22 34L12 14L32 9L29 -3Z','#6b96b8');
      path('M31 6L73 10Q60 29 31 26L17 18Z','#0f243f');
      path('M17 13L33 20L45 23Q56 27 67 19L78 15L75 25L65 33L48 35L34 30L29 25L19 25Z',
        grad(15,35,'#243555','#56668c','#285074'),edge,1.8);
      path('M70 18L67 26L57 30L45 31L39 27Z','#c7e9f2');
      path('M30 -10Q40 -18 51 -5L59 -1L79 2L76 13L65 18L52 15L46 17L37 12L25 12L16 5Z','#f9fff6');
      path('M33 5L48 4L66 10L54 9L40 10L33 8L15 8Z','#adcfdf');
      path('M9 -19L21 -13L21 -19L37 -12L46 -4L54 -2L39 1L23 5L30 0L10 2L18 -4L5 -9L22 -8Z','#314c74');
      path('M9 -20Q23 -22 42 -10L21 -28L23 -23L11 -27L15 -22Z','#fbfffb');
      path('M70 0Q85 -3 84 3Q83 12 74 14L67 8Z','#111f36',edge,1.65);
      path('M72 2L81 2L79 6L68 5Z','#7589a0');
      path('M0 13Q12 18 20 31L9 25L8 34L4 25L-7 27Z','#e1f1f5');
      frostFangs()
    },2.5)
  }
  // One unbroken leg follows each hip-to-ankle vector. The forearm sweeps
  // back, the stifle bends forward. Hooves and paws remain flat on landing.
  function leg(wolf,front,near){
    const id=(wolf?'snow':'jade')+(front?'F':'H')+(near?1:0);
    part(id,-38,-28,78,136,()=>{
      const dark=wolf?'#243957':'#103147',light=wolf?'#86aec8':'#10747d';
      const upper=wolf?'#779fbd':'#176f77';
      const line=front?'M16 19Q12 34 8 48L5 62L9 97L-8 99L-13 62Q-17 49 -20 29L-20 15':
        'M22 16Q25 34 12 45L-2 62L-3 66L9 97L-9 99L-17 71Q-25 67 -24 59L-11 35Q-22 27 -24 10';
      const d=line+(front?'Q-26 -23 -4 -21Q22 -23 16 19Z':'C-31 -30 28 -35 22 16Z');
      path(d,near?grad(-13,76,upper+'00',upper+'df',upper,light,dark):grad(-8,95,light,dark,'#101f38'));
      path(near?line:d,null,near?grad(10,30,edge+'00',edge):edge,2.35);
      if(near){
        path(front?'M-19 -4Q-7 -17 12 -9Q21 7 8 32L3 45L2 36L-6 45Q-12 25 -14 21L-15 29Z':
          'M-22 -4Q1 -22 15 -6Q26 10 17 31L11 28L-5 43L-1 32L-16 45L-7 32Q-19 22 -19 17L-14 15Z',
          grad(-4,40,upper+'00',upper+'86',light));
        path(front?'M-15 0Q-8 -5 12 2L-5 13L-4 24L-11 16L-6 31Q-14 22 -15 0Z':'M-17 5Q0 -4 16 2Q17 18 9 26L13 14L6 15L11 6L0 12L5 4Q-6 1 -17 5Z',
            grad(0,30,wolf?'#bcdbea19':'#83edcf14',wolf?'#bcdbeaa7':'#83edcfb2',upper));
        path(front?'M-15 27L-8 35L3 28L-7 46L-11 38Z':'M-15 22Q-4 25 6 14L-5 29L-1 28L-15 43L-11 33Z',wolf?'#4b6c90':'#0a5466');
        path(front?'M11 20L6 45L0 59L5 86L0 82L-4 59L2 46Z':'M15 36L-2 62L-4 70L3 91L-2 90L-11 64Z',
          grad(35,89,light,wolf?'#aacbdd':'#3c9c9c'));
      }
      if(!wolf)path(front?'M-10 62L-2 68L4 62M-6 84L1 88L5 83':'M-17 65L-10 70L-3 64M-9 86L0 90L4 84',
        null,near?'#f7d68e':'#a69877',2);
      if(near){
        const a=wolf?'#def1ffcd':'#8ce4c7bf',b=wolf?'#2a45799a':'#00354d8a';
        locks(front?0:8,13,front?-3:-14,26,-3,front?15:10,a,b);
        locks(front?-4:-8,43,front?1:-9,23,-1,9,a,b);
        locks(front?0:-9,69,front?0:8,23,.5,8,a,b)
      }else{
        // Only reflected sky reaches the far pair. The knee is dark
        // against the planted foreleg and visible in a full stride.
        const sky=wolf?'#8db7d4':'#47afa8',fold=wolf?'#42628c':'#176474';
        path(front?'M-13 15L4 27L12 17L4 40L-3 59L1 85L-6 73L-11 51L-7 44Z':
          'M-18 12L-1 23L16 11L10 32L-8 53L-15 62L-3 89L-15 70L-20 60L-9 36Z',
          grad(12,86,fold+'41',sky+'7d',fold+'bd'));
        path(front?'M-10 36L-6 46L3 37L-3 54L-5 62Z':'M-10 39L11 27L-6 45L-16 57Z',edge+'b0');
        stroke(front?'M-8 40L-4 45L4 34M-9 53L-7 65L-4 76':'M-4 31L8 25L3 33M-12 51L-18 59L-13 69',
          sky+'9e',1.3)
      }
      if(!wolf)stroke(front?'M-9 65L-3 71L3 66M-9 75L-5 80L3 75':'M-15 69L-10 74L-5 69M-14 74L-7 79L-2 75',
        near?'#9ddcbe':'#677f80',1.2)
    });
  }
  function foot(wolf,near){
    part((wolf?'paw':'hoof')+near,-18,-20,50,28,()=>{
      if(wolf){
        path('M-9 -14L6 -15L16 -10Q24 -9 25 -1L18 1L-9 1L-14 -3Z',
          grad(-14,1,near?'#9ebfd3':'#6286a3','#304d70','#172742'),edge,2.2);
        path('M0 -10Q8 -8 7 -1L4 -6L-4 -6Z M11 -8Q18 -7 17 0L14 -5Z','#132c4c');
        path('M21 -5L27 0L22 -1Z M8 -4L13 0L9 -1Z','#d9eeee')
      }else{
        path('M-7 -12L6 -14L13 -1L6 0L1 -4L3 0H-8Z','#0a2335',edge,2);
        path('M-7 -13L1 -10L7 -14L8 -10L1 -7L-7 -10Z',near?'#f1c176':'#aa8f71')
      }
    })
  }
  function animal(e,charge,blink){
    const wolf=e.variant===3,t=e.age,gait=e.gait||0,air=e.wasAir;
    const stride=(e.stride||0)*TAU,dy=620-floorHeight(e.variant);
    const bob=air?-4:Math.sin(t*3.1)*1.5-Math.abs(Math.sin(stride))*gait*4+charge*4;
    const hip=(wolf?-7:0)+bob;
    pen.save();pen.scale(e.face,1);pen.translate(0,hip);
    if(pen.gpu)pen.flash(.67*blink);
    const place=(front,near)=>{
      const phase=stride+(front===near?0:Math.PI)+(front?.36:0);
      const root=front?(near?17:38):(near?-69:-55),plant=air?(front?42:-31):Math.cos(phase)*30*gait;
      const toe=root+plant*(wolf?.79:.91)+(front?(near?1:17):(near?-19:0));
      const heel=dy-hip-(air?(front?18:25):Math.max(0,Math.sin(phase))*gait*21)-(near?0:3);
      pen.save();segment(root,0,toe,heel-8,94);pen.scale(wolf?.93:front?.69:.78,1);leg(wolf,front,near);pen.restore();
      pen.save();pen.translate(toe,heel);if(air)pen.rotate(front?-.31:.44);foot(wolf,near);pen.restore()
    };
    place(false,false);place(true,false);
    pen.save();pen.translate(-85,-9);
    pen.rotate((wolf?-.18:.1)+.105*Math.sin(t*4)-.18*gait);
    if(wolf)wolfTail();else stagTail();
    pen.restore();
    if(wolf)wolfBody();else stagBody();
    place(false,true);place(true,true);
    pen.save();pen.translate(38,wolf?-26:-38);
    pen.rotate((air?-.1:0)+Math.sin(t*2.9)*.037+.042*gait*Math.sin(stride)+charge*(wolf?.21:.24));
    if(wolf)wolfHead();else stagHead();
    pen.restore();
    if(charge>.05||blink>0){
      pen.globalAlpha*=Math.max(charge,blink);
      halo(wolf?67:57,wolf?-31:-48,32+8*charge,blink>0?'#fff7c496':wolf?'#7aedff71':'#8effe079')
    }
    pen.restore()
  }
  const brass={key:'sun',white:'#fff8c9',light:'#ffd572',mid:'#d78b39',dark:'#804029',
    base:'#362435',silk:'#e56b2f',fold:'#98283a',shade:'#4a1834'};
  const silver={key:'moon',white:'#effffe',light:'#a2e4ff',mid:'#5094d0',dark:'#314b87',
    base:'#1c2648',silk:'#4ab6e8',fold:'#315aaf',shade:'#202450'};
  // Cast metal catches a white reflection, then a dark band from the
  // ground, then a small bounce of sky at the edge of the forging.
  function forged(c,x,y,u,v){
    return band(x,y,u,v,c.dark,c.light,c.white,c.mid,c.dark,c.base,c.mid,c.light)
  }
  function silk(c){
    const braid=band(-112,64,-11,14,c.light,c.mid,c.fold,c.light,c.mid);
    glaze(-144,-28,173,132,band(-75,34,-44,86,c.mid+'1f',c.silk+'39',c.shade+'62',edge+'88'));
    path('M-125 61Q-112 54 -94 50Q-60 41 -36 10L-10 -6Q-19 10 -49 29Q-71 49 -97 55Z',
      band(-102,25,-73,60,c.fold,c.silk,c.mid,c.fold,c.shade));
    path('M-126 61Q-109 49 -84 47L-106 55L-75 44L-99 56Z M-102 81L-45 44L-63 61L-40 53L-53 68Z',c.fold);
    path('M-99 80L-50 55Q-31 47 -22 31L-30 47L-25 57L-49 73L-66 76L-44 68Q-75 70 -99 80Z',
      band(-69,47,-57,77,c.shade,c.fold,c.silk,c.fold,c.shade));
    path('M-52 93L-34 72L-5 45L7 60Q-10 77 -52 93Z',
      band(-53,84,-23,56,c.silk,c.fold,c.shade,c.base));
    path('M-74 54Q-42 34 -20 7L-33 30L-49 40L-33 34L-71 56Z M-45 75L-15 49L-31 68L-21 65L-38 78Z',c.shade);
    stroke('M-128 62Q-80 63 -51 34Q-36 22 -17 12M-102 83Q-73 75 -53 78L-42 74L-52 94Q-31 88 -10 72',braid,1.6);
    stroke('M-122 59Q-70 46 -36 11M-68 49L-44 34M-89 77L-63 68L-51 67M-47 87L-26 72',c.light+'ad',.91);
    stroke('M-92 76L-67 68L-43 62L-27 48M-43 80L-25 67L-28 77M-30 -3L-57 25',c.silk,1.25)
  }
  function breastplate(c){
    const stripe=forged(c,-24,-17,19,3);
    path('M-30 -10L-13 -18L8 -9L29 -19L26 0L11 21L-21 8Z',stripe);
    path('M-25 -10L-4 -7L11 -3L27 -13L24 -4L12 5L15 9L10 18L3 7L-14 3Z',
      band(-18,1,12,-5,c.base,c.dark,c.base,edge));
    path('M-24 -8L4 1L-3 2L8 9L-18 2ZM11 1L26 -9L11 11Z',c.mid);
    stroke('M-21 -8L10 2L27 -12M-25 11L9 23L24 13M-27 20L7 31L21 23',stripe,2);
    stroke('M-22 8L2 17M-33 50L-19 45L-16 37M-8 49L2 63L9 54M17 46L24 44',c.light,1.26);
    path('M-16 29L5 39L12 36L10 52L4 62L2 44L-8 55L-2 43L-15 38Z',c.shade+'b9');
    path('M-25 33L-13 38L-20 53L-39 62L-32 55L-23 49L-18 41ZM14 37L22 36L31 46L25 45L20 41L16 47Z',stripe);
    stroke('M-39 62L-16 55M-12 29L6 37L12 34M-7 44L-2 47',c.white,1)
  }
  function crest(c,blue){
    const edgeLight=forged(c,-29,-29,28,-6);
    path(blue?'M-31 -39L-3 -23L16 -46L19 -25L38 -40L29 -21L16 -10L-8 -18L-18 -21Z':
      'M-32 -33L-12 -20L-19 -39L8 -24L14 -50L24 -25L36 -30L30 -19L16 -10L-6 -18L-21 -17Z',
      band(-24,-39,0,-10,c.mid,c.white,c.light,c.mid,c.dark,c.base));
    path(blue?'M-30 -38L-12 -29L-1 -21L12 -38L6 -23L-5 -20L-20 -25ZM17 -39L20 -25L35 -37L23 -20L18 -21Z':
      'M-18 -38L5 -24L-5 -25L-1 -20L-13 -23ZM15 -46L22 -24L34 -28L23 -20L18 -19Z',c.light);
    path('M-17 -24L-2 -20L7 -24L16 -12L28 -21L32 -21L16 -7L2 -14L-15 -17Z',edgeLight);
    path('M15 -38L23 -23L16 -11L7 -23Z',c.base,c.light,1.2);
    path('M15 -34L20 -23L16 -15L10 -22Z',
      band(10,-30,18,-17,c.white,c.light,c.silk,c.fold,c.silk));
    path('M15 -32L14 -23L19 -23L16 -16L12 -22Z',c.light);
    stroke('M14 -31L11 -23L14 -20M-17 -19L-3 -17L8 -14M25 -20L31 -23M-24 -23L-17 -20',c.white,1.2);
    path('M-8 -11L16 -5L34 -11L22 -6L16 -1L5 -3Z',c.silk);
    halo(17,-3,13,c.silk+'bc');
    stroke('M2 -7L16 -2L29 -7',c.white,1.6);
    path('M-33 -16L-22 -9L-9 9L3 16L13 20L-7 19L-21 8Z',edgeLight);
    path('M-28 -12L-19 -5L-10 10L-2 14L-14 11Z',c.base);
    path('M-18 0L-6 12L-17 8Z',c.light);
    path('M3 7L15 12L31 4L28 14L17 24L13 18Z',
      forged(c,7,9,27,18));
    path('M17 13L30 5L25 13L18 21Z',c.dark);
    stroke('M5 7L15 11L30 3M-29 -14L-20 -9L-13 1',c.white,1.06);
    stroke('M21 13L24 10M20 17L27 10M11 13L13 16M-22 1L-20 5',edge,1.42)
  }
  function pauldron(c){
    const shell=forged(c,-17,-23,-2,12);
    path('M-33 -3Q-28 -21 -10 -22Q10 -23 24 -2L13 6L-9 10L-29 5Z',shell);
    path('M-29 -5Q-20 -17 -6 -16Q8 -15 17 -5L-3 -2L-21 1Z',
      band(-17,-20,-15,3,c.white,c.light,c.mid,c.dark,c.base));
    path('M-28 -5Q-18 -18 0 -14L9 -9L-5 -12Q-17 -10 -28 -5Z',c.white);
    path('M-26 1L-12 -5L6 -6L-10 -2L-13 3Z',c.light);
    path('M-30 7L-5 12L19 5L14 11L-7 21L-28 15Z',
      band(-25,3,8,22,c.base,edge,c.dark,edge));
    stroke('M-27 6L-7 12L21 2M-30 14L-9 21L16 11M-30 19L-12 26L10 20',shell,1.7);
    stroke('M-31 -4Q-24 -21 -6 -20M-22 -18L-11 -21M-8 9L8 5',c.white,1.15);
    for(const [x,y] of [[-25,11],[-14,14],[6,11]]){
      oval(x,y,1.7,1.75,c.base);oval(x-.5,y-.5,1.2,1.2,c.light);oval(x-.7,y-.9,.7,.7,c.white)
    }
  }
  function point(c,blue){
    const bevel=forged(c,81,-12,111,12);
    path('M-59 0L-48 -4L-37 0L-46 3Z',bevel);
    for(let x=-29;x<40;x+=4){
      stroke('M'+x+' -2l-2 4',x%3===0?c.mid:c.base,1.65)
    }
    stroke('M-41 -3L-40 3M-35 -3L-34 3M40 -3L39 3M44 -3L43 3M64 -3L63 3',c.white,1.34);
    path(blue?'M72 -11Q101 -6 133 -26Q121 -8 89 0L78 0L72 12L76 0Z':
      'M70 -15L107 -6L134 0L102 -3L87 -2L78 0Z',bevel);
    path(blue?'M79 -9Q106 -10 130 -23Q107 -4 84 -3L78 -7Z':'M77 -11L100 -6L124 -2L96 -4L89 -3Z',c.white);
    path(blue?'M79 6Q117 -5 130 -16L115 -4L108 -4L99 3L83 5L74 13Z':'M82 2L118 1L98 3L87 8L75 12Z',bevel);
    stroke(blue?'M83 11Q123 2 136 -18M79 -1L89 -7L98 -8':'M73 13L100 6L132 1M78 -2L87 -6L94 -6',
      c.light,1.42);
    path('M64 -5L71 -8L80 -2L73 7L65 5L68 1Z',bevel,edge,1.25);
    path('M69 -2L72 -5L77 -2L73 3L69 3Z',c.silk,c.base,1);
    stroke('M70 -1L72 -4L75 -2M-58 -1L-48 -4L-42 -1',c.white,1)
  }
  function sunwall(){
    const c=brass, rimGold=forged(c,-23,-55,34,17);
    // A bronze boss, with sun rays chased along the curved lower point.
    path('M-30 -49Q-14 -56 -2 -69Q14 -55 29 -49L30 -4Q27 37 -2 66Q-27 43 -29 0Z',
      band(-32,-27,36,8,'#9c5330','#412238','#32182a','#17172d','#472239','#763a2a'),edge,1.9);
    path('M-23 -43L-1 -61L24 -44L17 -19L23 -24L20 0L27 -8L15 18L25 8Q18 32 0 53L-7 34L-10 39L-20 12L-13 17L-25 -15L-19 -11Z',
      band(-13,-60,9,54,'#fdd373','#bd6124','#632e2d','#cc6026','#6d2225','#ffbc51'));
    stroke('M-29 -44L-28 -3Q-28 33 -1 63Q23 36 29 1M-27 -48L-1 -66L25 -47',rimGold,1.55);
    stroke('M-23 -26L-19 -4L-10 7L-4 28L-5 39M-18 8L-7 25L0 44L6 25L21 4M2 42L13 24L21 19',c.light,1.1);
    path('M-22 -41L-1 -59L23 -41L11 -42L19 -33L-1 -42L-21 -31L-11 -43Z',rimGold);
    path('M-25 -42L-12 -18L-2 -52L10 -17L24 -43L18 -3L0 20L-20 -4Z',
      forged(c,-21,-24,21,-5),edge,2.24);
    path('M-21 -34L-15 -10L-6 0L-12 -4L-11 -14ZM-3 -44L-2 -17L-9 -10ZM13 -12L20 -32L17 -9L9 -2Z',
      c.white);
    path('M-17 -18L-11 -10L-1 -29L9 -9L17 -19L12 0L1 22L-13 2Z',
      band(-4,-21,4,17,c.dark,edge,c.base,edge),edge,1.3);
    path('M-2 -30L10 -3L0 16L-11 -4Z',rimGold,edge,1.4);
    path('M-2 -26L7 -4L0 10L-8 -4Z',
      band(-8,0,6,-3,'#ffb242','#fb581a','#911e16','#e84412','#ffce4e'));
    path('M-2 -26L-3 -6L3 -3L-1 8L-8 -4ZM-1 -26L4 -7L7 -4Z',c.light);
    path('M-2 -21L-4 -7L1 -3L-1 4L-6 -5Z',c.white);
    halo(-3,-7,12,'#ff932468');
    stroke('M-31 -46L-33 0Q-32 26 -16 52M-29 -52L-13 -63M7 -67L33 -52L35 -17M15 53L24 40',
      rimGold,2.25);
    stroke('M-34 -48L-34 -4M-31 -52Q-14 -60 -3 -73M1 -73L12 -64M-28 30L-21 46M30 26L24 39',rim,1.55);
    for(const [x,y] of [[-31,-48],[32,-48],[-31,3],[33,1],[-19,48],[18,48]]){
      oval(x,y,2.35,2.53,c.base);oval(x-.3,y-.45,1.86,1.93,c.mid);oval(x-1,y-1.2,1,1,c.white)
    }
  }
  function train(c){
    part(c.key+'Cloak',-146,-30,179,139,()=>{
      path('M19 -21Q-24 -25 -48 8C-82 50 -108 36 -138 64L-121 64Q-97 67 -76 60L-112 87Q-61 76 -52 83L-60 98Q-14 95 16 54L27 2Z',
        grad(-10,94,c.silk,c.fold,c.shade,edge),edge,2.8);
      path('M-122 60Q-71 47 -52 23Q-27 -4 -17 1L-41 20L-28 15Q-71 56 -122 60Z',
        grad(8,63,c.silk,c.fold,c.silk));
      path('M-102 83Q-54 50 -24 24Q-34 40 -53 53L-49 48L-76 68Q-58 66 -30 50Q-38 63 -58 70Q-34 72 -10 54L-14 77L-52 94L-31 74Q-69 73 -102 83Z',c.fold);
      path('M-120 63Q-79 59 -51 37M-95 80Q-63 72 -52 73',null,c.mid,1.35);
      silk(c)
    })
  }
  function plateLeg(c,near){
    part(c.key+'Leg'+near,-26,-19,59,114,()=>{
      path('M-18 -10L15 -14L19 12L23 35L16 46L10 66L9 90L-12 91L-16 62L-15 35L-21 6Z',
        grad(-10,80,c.dark,edge,c.base,edge),edge,2.4);
      path('M-11 37L13 37L18 51L11 82L-6 86L-11 63Z',
        grad(43,80,near?c.light:c.mid,c.dark,c.base),edge,1.8);
      path('M7 54L18 48L10 78L5 82Z',near?c.light:c.mid);
      path('M-15 31L2 19L21 26L22 42L10 55L-7 48Z',
        grad(22,53,near?c.light:c.mid,c.mid,c.dark),edge,2.4);
      path('M-11 32L1 24L18 28L-2 30L-7 40Z',near?c.white:c.light);
      path('M1 33L17 29L9 48Z',c.dark);
      path('M-10 48L5 55L15 52L10 78L-6 82Z',
        forged(c,-15,51,10,72),edge,1.52);
      path('M-9 52L-4 57L7 59L3 71L6 75L-5 77Z',c.base+'ce');
      path('M-7 56L2 61L1 66L-3 72Z',c.mid);
      stroke('M-8 50L5 57L15 54M-6 73L2 77L9 73M-14 34L-6 43L10 49L21 35',c.light,1.33);
      if(!near)glaze(-25,-18,54,110,'#09163439')
    })
  }
  function boot(c){
    part(c.key+'Boot',-19,-24,57,30,()=>{
      path('M-14 -4L-10 -19L12 -21L16 -13Q32 -9 31 -1H-11Z',grad(-21,1,c.mid,c.base,edge),edge,2.2);
      path('M-9 -15L9 -19L18 -11L7 -9L2 -5L-6 -8Z',c.dark);
      path('M12 -9Q24 -11 28 -4L5 -5Z',grad(-12,-4,c.white,c.mid));
      path('M-11 -5L-2 -4L6 -6',null,c.light,1.3);
      stroke('M-10 -16L8 -18L13 -13M4 -10L9 -11L18 -9M-9 -11L0 -9',c.light,1.15);
      path('M-7 -7L-3 -9L4 -6L0 -5ZM13 -8L21 -7L26 -4L16 -4Z',c.mid)
    })
  }
  function cuirass(c){
    part(c.key+'Mail',-62,-46,118,125,()=>{
      path('M-51 -14L-27 -30L12 -38L39 -26L46 -6L33 14L24 25L36 55L19 61L12 70L0 62L-34 72L-46 62L-35 26L-43 7Z',
        grad(-38,67,c.base,edge,c.dark,edge),edge,2.4);
      path('M-34 25Q-1 41 22 29L34 47L15 50L4 65L-12 49L-41 57Z',grad(22,65,c.mid,c.dark,c.base),edge,1.8);
      path('M-33 30L-15 40L-27 47L-39 49ZM13 41L23 34L31 45L15 47Z',c.mid);
      path('M-27 28L-8 31L-14 60L-44 66L-34 45Z',grad(34,64,c.light,c.mid,c.dark),edge,2);
      path('M-25 38L-14 38L-20 53L-36 60Z',c.base);
      path('M-14 24L13 28L13 55L3 69L-15 52Z',grad(30,67,c.fold,c.silk,c.shade),edge,1.85);
      path('M-25 8L5 17L28 3L21 27L7 35L-26 22Z',grad(9,31,c.dark,c.base,c.mid),edge,2);
      path('M-38 -15L-18 -26L14 -29L34 -19L31 7L11 23L-19 13L-34 4Z',
        grad(-26,27,c.white,c.light,c.mid,c.dark,c.base),edge,2.3);
      path('M-25 -14Q-2 -22 21 -14L12 -1L-14 -9L5 3L11 17L-18 8L-22 -2Z',grad(-13,10,c.dark,c.base));
      path('M21 -11L31 -17L27 4L13 17L18 0Z',c.mid);
      path('M-21 -11L9 -2L28 -15L11 4Z',c.white);
      path('M-33 -26L-18 -39L14 -34L30 -24L20 -19L-4 -14L-25 -14Z',grad(-35,-12,c.silk,c.fold,c.shade),edge,2);
      breastplate(c)
    })
  }
  function helm(c,blue){
    part(c.key+'Helm',-46,-62,97,97,()=>{
      path('M-29 3L-29 -19Q-29 -44 -6 -48Q26 -51 32 -26L36 4L22 25L-11 23Z',
        grad(-47,26,c.light,c.mid,c.dark,c.base),edge,2.7);
      path('M-18 -27Q-11 -45 7 -44L19 -36L-2 -36L-14 -18Z',c.white);
      path('M-16 -12L7 -22L38 -15L38 -2L26 22L8 27L-15 13Z',grad(-20,23,edge,'#110f25',c.base),edge,2.2);
      path(blue?'M-36 -42Q-15 -36 -3 -26L17 -50L20 -29L41 -42L33 -19L16 -6L0 -16L-14 -18Z':
        'M-38 -38L-14 -23L-22 -43L7 -27L14 -55L25 -27L40 -33L32 -17L17 -7L-5 -16L-23 -15Z',
        grad(-46,-5,c.white,c.light,c.mid,c.dark),edge,2.3);
      path('M-24 -26L4 -19L14 -38L19 -21L32 -25L16 -12Z',c.light);
      path('M15 -36L20 -21L16 -15Z',c.white);
      path('M-9 -11L12 -6L19 -2L35 -11L31 -5L17 2L7 -1Z',c.light);
      halo(17,-2,11,c.silk+'bd');path('M3 -6L17 -2L31 -8L20 -2L17 0Z','#fffddd');
      path('M-38 -21L-16 -10L-1 13L12 18L19 27L-9 22L-27 12Z',
        grad(-20,22,c.white,c.mid,c.dark),edge,2);
      path('M-33 -16L-20 -10L-9 10L2 16L-21 8Z',c.base);
      path('M-19 0L-8 9L-20 5Z',c.light);
      path('M-1 4L15 8L34 -1L31 15L16 27L10 20Z',grad(-2,27,c.mid,c.dark,c.base),edge,1.9);
      path('M3 6L15 10L31 3L17 13L16 23L12 12Z',c.light);
      crest(c,blue)
    },2.5)
  }
  function plume(c){
    part(c.key+'Plume',-113,-30,129,72,()=>{
      path('M7 5C-9 -44 -56 -21 -73 -14Q-90 -6 -108 -10Q-96 6 -71 7L-82 13C-46 19 -29 -9 -10 22Z',
        grad(-22,21,c.light,c.silk,c.fold,c.shade),edge,2.5);
      path('M-101 -7Q-79 2 -50 -14Q-30 -22 -12 -12Q-32 -16 -51 -6Q-78 6 -101 -7Z',c.light);
      path('M-63 10Q-18 -16 -10 14Q-25 -5 -63 10Z',c.silk);
      locks(-8,-8,-51,-2,10,18,c.white+'df',c.fold);
      locks(-31,-7,-54,6,-7,17,c.mid+'cf',c.fold);
      stroke('M-95 -6Q-78 0 -53 -12Q-25 -24 -12 -12M-73 11Q-42 4 -31 3',c.light,1.45);
      stroke('M-78 -9L-55 -17L-37 -20M-78 -4L-60 -8',c.white,1.18)
    })
  }
  function vambrace(c){
    part(c.key+'Arm',-23,-11,48,82,()=>{
      path('M-13 -6L10 -4L15 23L11 56L8 66L-8 66L-14 54L-18 26Z',
        grad(-6,68,c.base,c.dark,edge),edge,2.3);
      // The inner arm becomes visible under the visor when blocking.
      path('M-11 -3L7 -2L13 13L11 18L-3 23L-15 16Z',
        band(-12,2,12,14,c.dark,c.base,edge,c.dark),edge,1.35);
      path('M-11 -2L-3 2L8 0L12 7L-2 13L-14 7Z',forged(c,-7,0,4,11));
      path('M-12 6L0 10L10 5L3 11L-3 15L-13 11Z',c.base);
      stroke('M-13 12L-3 17L11 11M-14 16L-4 21L10 16',c.mid,1.2);
      path('M-17 19L-5 25L16 17L14 35L8 57L-11 58L-15 40Z',
        grad(18,55,c.light,c.mid,c.dark,c.base),edge,1.85);
      path('M-13 27L-4 32L8 26L3 46L-7 50Z',c.dark);
      path('M-16 21L-3 26L12 20L-1 31Z',c.white);
      path('M-11 50L-2 55L11 48L9 57L-4 59Z',c.mid);
      path('M-12 31L-4 35L10 28L9 36L-1 49L-9 46Z',forged(c,-10,28,12,40));
      stroke('M-12 28L-4 32L11 25M-8 46L0 50L10 44M-9 52L-3 56L9 51',c.light,1.27)
    })
  }
  function shoulder(c){
    part(c.key+'Shoulder',-41,-29,76,72,()=>{
      path('M-33 -5Q-29 -23 -11 -24Q14 -25 27 -1L21 20L-12 30L-36 19L-30 8Z',
        grad(-24,27,c.light,c.mid,c.dark,c.base),edge,2.3);
      path('M-29 -8Q-18 -25 4 -18L15 -12L0 -15Q-14 -15 -29 -8Z',c.white);
      path('M-27 -4L-9 -11L13 -7L-8 0Z',c.light);
      path('M-28 5L-6 11L20 1L16 12L-7 22L-29 13Z',c.base);
      path('M-29 3L-7 9L17 2L-6 13Z',c.light);
      pauldron(c)
    })
  }
  function pike(c,blue){
    part(c.key+'Pike',-70,-40,219,73,()=>{
      path('M-66 0L-48 -6L-39 -3H77L88 -9L109 0L88 9L77 3H-40L-48 6Z',
        grad(-5,5,c.light,c.dark,c.base,c.mid),edge,1.85);
      path('M-40 -1H75',null,c.light,1.65);
      path(blue?'M67 -14Q113 -6 144 -34Q132 6 82 14L65 24L76 3Z':
        'M65 -18Q80 -15 96 -10L143 0L91 10L64 18L78 0Z',
        grad(-19,19,ice,c.light,c.mid,c.dark),edge,2.3);
      path(blue?'M80 1Q121 -7 139 -27Q116 -10 77 -8Z':'M73 -13L101 -6L135 0H87Z',c.white);
      path(blue?'M85 4Q116 -1 132 -13L104 6L77 11Z':'M85 1L127 1L91 6L77 10Z',c.base);
      path('M67 -6L74 -8L79 -1L74 7L67 6L70 0Z',c.light,edge,1.5);
      point(c,blue)
    })
  }
  function grip(c){
    part(c.key+'Grip',-19,-19,38,38,()=>{
      path('M-15 -6L-11 -13L6 -12L14 -5L11 9L-1 13L-13 7Z',grad(-13,11,c.light,c.mid,c.dark),edge,2.15);
      path('M-10 -7L-7 2L-2 5L-1 -7L5 -9L3 5L9 3L8 10L-6 8Z',c.base);
      path('M-11 -7L-7 -11L6 -10L-5 -6Z',c.white);
      path('M-10 -6L-5 -9L-3 -2L-6 6L-10 2ZM-2 -7L3 -9L6 -4L3 4L-2 7ZM6 -7L12 -4L9 5L6 7Z',
        forged(c,-3,-10,1,10),c.base,1);
      stroke('M-10 -6L-6 -8M-2 -7L2 -9M6 -6L10 -4',c.white,1.1)
    })
  }
  function shield(){
    part('shield',-44,-84,93,171,()=>{
      path('M-36 -53Q-15 -61 -1 -78Q14 -62 37 -56L39 -7Q38 42 -2 79Q-33 53 -37 -9Z',
        grad(-75,75,'#fff7c4','#ffca68','#ba6829','#6c392c','#f4ac47'),edge,3.15);
      path('M-32 -51Q-11 -61 -2 -73M32 -47Q35 8 22 30',null,'#fff5bd',2.5);
      sunwall()
    })
  }
  function sentinel(e,charge,blink){
    const blue=!!e.wingman,c=blue?silver:brass,air=e.wasAir,t=e.age;
    const gait=e.gait||0,cycle=(e.stride||0)*TAU;
    const guard=e.signature?.type==='guard'?e.signature:null;
    const lift=guard?clamp(guard.t/guard.lock,0,1):0;
    const live=guard?guard.t-guard.slam:0,turn=guard?.turn;
    const push=guard?.struck&&!turn?Math.sin(Math.PI*clamp(live/guardTurn,0,1)):0;
    const drawBack=guard?.warned&&!guard.struck?clamp(1+live/guard.wind,0,1):0;
    const strike=e.attack&&e.attack!=='land'&&e.attackAge>=0;
    const land=e.attack==='land'&&e.attackAge>=0;
    const swing=guard?.swept?Math.sin(Math.PI*clamp((live-guardSweep)/.23,0,1)):0;
    const forward=air?0:push*16+swing*10+(strike?9:0);
    const crouch=(strike?13:land?16:turn?5:0)+charge*5+push*4;
    const bob=crouch+Math.cos(3.7*t)*1.7-Math.abs(Math.sin(cycle))*gait*4;
    const lean=.085*gait+.13*push-.09*drawBack+(strike?.21:land?.27:air?.16:0);
    pen.save();pen.scale(e.face,1);
    if(pen.gpu)pen.flash(.52*blink);
    pen.save();pen.translate(forward-15,bob-9);
    pen.rotate(.27*gait+(air?.47:0)+.075*Math.sin(t*5));train(c);pen.restore();
    for(const side of [1,-1]){
      const phase=cycle+(side<0?Math.PI:0),stance=side*(strike||land?43:guard?35:27);
      const toe=air?side*36:stance+Math.cos(phase)*gait*25;
      const sole=119-(air?(side>0?9:48):Math.max(0,Math.sin(phase))*24*gait);
      pen.save();segment(side*16+forward*.47,26+bob,toe,sole-10,86);
      plateLeg(c,side<0);pen.restore();
      pen.save();pen.translate(toe,sole);
      if(air)pen.rotate(side>0?.62:1.03);boot(c);pen.restore()
    }
    pen.translate(forward,bob);
    const high=turn&&!guard.swept;
    // The return stroke uses the game clock; its point crosses y=36 as
    // the warning releases. A tandem thrust follows the lower y=70 lane.
    let px=blue?22:-24,py=blue?24:40,angle=blue?-.64:.21;
    if(air){px=25;py=20;angle=.66}
    else if(land){px=28;py=34;angle=.46}
    else if(strike){px=4;py=49;angle=.04}
    else if(high){px=10;py=22;angle=-.42-.13*clamp((live-guardTurn)/(guardSweep-guardTurn),0,1)}
    else if(guard?.swept){px=3;py=27;angle=(.5-swing)*.12}
    else if(guard){px=-24+push*9;py=41;angle=.18+drawBack*.08}
    else {angle+=.04*Math.sin(t*4.2)-.14*charge;py+=charge*5}
    // Head, cuirass and shoulder all lean about the same belt point.
    pen.save();pen.translate(0,29);pen.rotate(lean);pen.translate(0,-29);
    cuirass(c);
    pen.save();pen.translate(1,-31);pen.rotate(.025*Math.sin(3*t)-.08*charge);
    pen.save();pen.translate(-12,-36);pen.rotate(.13*Math.sin(t*5.3)+.21*gait);plume(c);pen.restore();
    helm(c,blue);pen.restore();pen.restore();
    function arm(sx,sy,hx,hy){
      pen.save();segment(sx,sy,hx,hy,60);vambrace(c);pen.restore()
    }
    const sx=-24+lean*23;
    if(!blue)arm(sx,0,px,py);
    pen.save();pen.translate(px,py);pen.rotate(angle);
    pike(c,blue);if(!blue)grip(c);
    if(strike||swing>0)halo(104,0,43,c.light+'a7');
    pen.restore();
    if(!blue){
      const hx=turn?32:strike?60:44+21*lift+(push*23)-drawBack*5;
      const hy=turn?43:strike?4:27-17*lift-4*drawBack;
      arm(8,-1,hx,hy);
      pen.save();pen.translate(hx,hy);
      pen.rotate(turn?.38:drawBack*-.16+push*.18-.13+.038*Math.sin(t*3.5));
      pen.scale(turn?.59:strike?.48:.81+.19*lift,turn?.78:strike?.62:.76+.24*lift);
      shield();
      if(guard&&guard.flash>=0&&guard.t-guard.flash<.21){
        pen.save();pen.globalAlpha*=1-clamp((guard.t-guard.flash)/.21,0,1);
        halo(20,-6,72,'#fff1bfec');glint(33,-13,11,rim);pen.restore()
      }
      pen.restore()
    }else{
      arm(sx,-6,px,py);
      pen.save();pen.translate(px,py);pen.rotate(angle);grip(c);pen.restore()
    }
    pen.save();pen.translate(sx,-6);pen.rotate(-.16+lean+.07*Math.sin(t*3));pen.scale(.80,.80);shoulder(c);pen.restore();
    if(blink>0){pen.globalAlpha*=blink;halo(7,-3,73,'#fffae0ac')}
    pen.restore()
  }
  return {animal,sentinel}
})();
// Canvas has no sprite tint. Reuse a transparent surface only on hit frames
// so the white flash follows the current pose, leaving the shadow untouched.
let groundFlash;
function drawGroundBoss(e,charge,blink){
  const rise=Math.max(0,floorHeight(e.variant)-e.y);
  oval(0,620-e.y,Math.max(23,83-rise*.16),8,'#041428a3');
  const draw=e.variant===5?groundInk.sentinel:groundInk.animal;
  if(pen.gpu||!(blink>0)){draw(e,charge,blink);return}
  if(!current(groundFlash))groundFlash=layer(480,360,()=>{});
  const screen=pen,buffer=groundFlash.getContext('2d');
  buffer.clearRect(0,0,480,360);
  buffer.save();
  try{
    pen=buffer;
    pen.translate(240,190);pen.lineJoin=pen.lineCap='round';
    draw(e,charge,blink);
    pen.globalCompositeOperation='source-atop';
    pen.globalAlpha=blink*(e.variant===5?.52:.67);
    pen.fillStyle='#fffef2';pen.fillRect(-240,-190,480,360)
  }finally{
    buffer.restore();pen=screen
  }
  screen.drawImage(groundFlash,-240,-190)
}
// Warm both pelts and both armour palettes before combat.
function prepareGroundArt(){
  layer(2,2,()=>{
    for(const variant of [0,3,5]){
      const e={variant,face:1,age:0,y:floorHeight(variant)};
      drawGroundBoss(e,0,0);
      if(variant===5)drawGroundBoss({...e,wingman:true},0,0)
    }
  })
}
function drawTwinSignals(a,m){
  const lead=m.round%2===0?1.34:1.15,impact=lead+1.41;
  if(m.mark!=null&&m.t<impact)warningArea(m.mark-94,472,188,148,clamp(1+(m.t-impact)/1.14,0,1));
  if(m.mark!=null&&m.t>=impact&&m.t<impact+.35)impactBurst(m.mark,612,m.t-impact,99,'#ffe0ba');
  let signalled=false;
  for(const g of a.enemies){
    if(!g.attack||g.attack==='land')continue;
    const q=g.attackAge;
    if(q<0&&!signalled){
      warningArea(a.cam,520,1280,100,clamp(1+q/.58,0,1));signalled=true
    }
    pen.save();pen.translate(g.x,g.y+70);pen.scale(g.face,1);
    const c=g.wingman?'#8dddff':'#ffd283';
    if(q<0){
      pen.translate(90,0);
      path('M0 -21L38 0L0 21L9 0Z','#ff4651','#721533',2);glint(19,0,3,ice)
    }else{
      path('M-150 -31Q32 -39 153 -3L43 19L-169 24L-26 3Z',c+'99');
      path('M-68 -22L154 -3L51 8L87 -2Z',ice);
      glint(124,-2,4.4,ice)
    }
    pen.restore()
  }
}
