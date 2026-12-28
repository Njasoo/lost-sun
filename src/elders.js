// The late guardians use the same pivots in the map, arena and finishing shot.
// Paint only static surfaces into the atlas. Articulation and gaze stay live.
const drawElder=(()=>{
  const {sin,cos,PI}=Math;
  const edge='#090f23',brass='#ffd586',lit='#fff6cd';
  const cache=new Map();
  function part(name,x,y,w,h,draw){
    if(current(cache.get(name)))return;
    const art=layer(w*2,h*2,()=>{
      pen.scale(2,2);pen.translate(-x,-y);
      pen.lineJoin=pen.lineCap='round';draw()
    });
    art.at=[x,y,w,h];cache.set(name,art)
  }
  function stamp(name){const c=cache.get(name);pen.drawImage(c,...c.at)}
  function at(x,y,a,sx,sy,fn){
    pen.save();pen.translate(x,y);pen.rotate(a);pen.scale(sx,sy);fn();pen.restore()
  }
  function mirror(draw){for(const s of [-1,1])at(0,0,0,s,1,()=>draw(s))}
  function line(d,c,w=1.6){path(d,null,c,w)}
  function wash(x,y,X,Y,...colors){
    const g=pen.createLinearGradient(x,y,X,Y);
    colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g
  }
  function lens(x,y,r,...colors){
    const g=pen.createRadialGradient(x,y,1,x,y,r);
    colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g
  }
  // Single broad sweep of reflected light, shared by the rims and bezels.
  function metal(r){
    return wash(-r,-r*.25,r,r*.22,'#6e3324','#dfa35f','#ffefab','#fffadb','#e3a351','#84402b','#562530','#d78135','#ffdf82')
  }

  // The sea keeper's outer arms curl up behind the mantle. The inner arms
  // hang under its chin. Their pivots all lie inside the shadow of the head.
  // The cups turn from a wide, illuminated lip to a narrow profile
  // as the tentacle twists. Their hollows face back into the water.
  function cup(x,y,r,a){
    at(x,y,a,r/6,r/6,()=>{
      oval(.6,1,7,5.2,'#200e237a');
      oval(0,0,6,4.5,grad(-5,5,'#79425b','#dc8272','#ffddaa','#c3705c'),'#16162c',1.1);
      oval(0,-.35,3.9,2.8,grad(-3,2,'#1b162b','#401a3e','#b1585d'));
      line('M-5 1Q-2 4 2 3','#ffe3af',1.15)
    })
  }
  function curlingArm(){
    path('M-18 -20C24 -7 46 21 80 1C111 -18 86 -81 130 -78C143 -77 150 -66 148 -56C142 -73 123 -67 122 -47C120 -15 130 14 102 37C72 62 24 54 -14 21Z',
      wash(78,-77,43,55,'#8ceecc','#218b97','#0a5572','#0c314f','#25142e'),edge,3.7);
    path('M-7 1C25 24 76 48 103 3C119 -22 101 -54 122 -68C104 -41 135 10 91 36C64 52 16 39 -7 20Z',
      grad(-54,47,'#15546e','#41294d','#703547'));
    path('M9 -7C60 21 96 14 100 -31C94 32 51 35 9 -7Z M105 -55Q114 -87 139 -72Q119 -77 105 -55Z','#6ad5c7');
    line('M2 -8C41 12 79 25 99 -18M108 -52Q114 -76 132 -75','#b5f0d3',1.8);
    path('M14 3C43 18 89 30 100 -17C113 5 72 48 14 3Z',wash(51,0,66,27,'#28697d','#34cdbb','#99f0ba','#1b7685'));
    path('M45 20Q87 39 103 5Q81 44 41 30Z M106 -20Q102 -69 126 -71Q103 -52 106 -20Z','#05273da6');
    line('M95 17Q108 -1 105 -39M44 20Q69 29 82 18','#80cbbe',1.1);
    line('M37 11Q55 21 71 17M107 -52Q118 -85 141 -71','#e6ffd1',1.45);
    for(const [x,y,r,a] of [[42,35,7,.2],[59,39,6.6,0],[76,36,6.2,-.34],[91,28,5.7,-.59],[103,16,5.3,-.87],[110,2,4.6,-1.19],[113,-11,3.9,-1.4],[114,-22,3.1,-1.58]])cup(x,y,r,a)

  }
  function longArm(){
    path('M-20 -17C19 -30 57 -14 67 24C77 65 101 80 122 56C115 95 66 83 47 47C34 24 5 27 -16 10Z',
      wash(41,-15,10,51,'#3fc1b0','#147988','#113c5a','#0e152d'),edge,3.5);
    path('M-9 7C44 -5 52 37 73 57Q92 77 115 67Q102 91 66 66C49 54 40 32 28 27Z','#492346');
    path('M9 -13C67 -14 58 58 91 63C53 55 65 2 9 -13Z','#7aead3');
    line('M34 -10Q52 -3 60 20M92 69Q111 73 120 61','#b9ffe3');
    path('M8 -9C62 -12 47 49 93 66C66 63 54 26 41 18Q31 4 8 -9Z',
      wash(28,35,63,15,'#113353','#1c9395','#5ee8cd','#1d7c89'));
    path('M20 2C55 4 58 63 94 70Q60 70 49 34Q29 23 20 2Z','#09233799');
    line('M29 -9Q47 -3 54 17M67 42Q76 62 94 66','#acffe4',1.45);
    line('M51 35Q62 54 75 61M83 77Q107 85 119 64','#d87c68',1.25);
    for(const [x,y,r,a] of [[35,22,6.4,.64],[46,34,6.1,.89],[55,47,5.6,.99],[64,58,5.1,.81],[75,67,4.7,.57],[86,72,3.9,.3],[96,74,3.2,0]])cup(x,y,r,a)
  }
  function beard(){
    path('M-17 -18C20 -23 10 7 34 38C59 69 47 93 19 100C30 88 35 72 18 58C-1 44 -21 21 -17 -18Z',
      wash(21,9,-8,37,'#1eac9f','#155b73','#102c50','#0f162e'),edge,3.4);
    path('M-11 16Q-2 34 25 51Q55 74 25 96Q41 75 14 52Q-8 35 -11 16Z','#703447');
    path('M2 -8C3 36 64 54 34 88C56 52 0 44 2 -8Z','#73d8bb');
    line('M31 42Q48 61 42 77','#9ee5ca');
    path('M-8 2Q-2 24 27 42Q53 73 30 92Q45 70 21 48Q-6 29 -8 2Z',
      wash(15,45,29,26,'#382c51','#126782','#42c7b1','#7fffe4'));
    line('M10 29Q41 49 42 69','#6affd2',1.35);
    for(const [x,y,r,a] of [[5,39,5.7,.65],[16,49,5.3,.77],[26,59,4.7,.9],[32,69,3.8,1.13],[33,79,3.2,1.74]])cup(x,y,r,a)
  }
  function mantle(){
    // A crown grown directly from the carapace. One central opal sits
    // between the ridges that fold over the two eye sockets.
    const d='M0 -109C9 -88 19 -73 33 -65Q56 -72 74 -93L66 -56Q83 -58 95 -65Q91 -42 68 -26C65 -4 69 1 86 11Q67 19 55 17C43 23 48 39 55 54Q36 49 22 38Q12 50 0 59Q-12 50 -22 38Q-36 49 -55 54C-48 39 -43 23 -55 17Q-67 19 -86 11C-69 1 -65 -4 -68 -26Q-91 -42 -95 -65Q-83 -58 -66 -56L-74 -93Q-56 -72 -33 -65C-19 -73 -9 -88 0 -109Z';
    path(d,wash(-58,-62,10,45,'#90eecc','#298491','#123b59','#101d3b','#080e27'),edge,4);
    // The dark webbing under the cheek folds into the roots of the arms.
    mirror(s=>{
      path('M2 18Q29 31 54 -9Q37 14 52 50L34 32L26 26L16 39L0 56Z',
        grad(10,54,'#07273c','#2a767d','#123953','#070f2d'));
      path('M1 25Q29 32 44 7Q33 30 40 39Q25 22 17 33L3 48Z','#0e1c3c');
      line('M1 56L17 37Q25 22 39 35M46 31L51 46',s<0?'#439395':'#23667b',1.55)
    });
    path('M-91 -61Q-75 -54 -63 -54L-69 -86L-29 -56Q-10 -73 0 -104L27 -55L70 -85L62 -52L89 -59Q75 -31 46 -32L0 -17L-46 -32Q-74 -31 -91 -61Z',
      grad(-98,-18,'#f6c172','#5d4250','#091b34','#0c1124'));
    path('M-72 -89Q-52 -67 -29 -61Q-13 -73 0 -106Q12 -78 30 -61Q50 -66 73 -89L56 -45Q34 -41 0 -18Q-34 -41 -56 -45Z',metal(74),edge,2.7);
    path('M-64 -76L-22 -53L0 -89L22 -53L64 -76L51 -51Q19 -35 0 -23L-51 -51Z',grad(-89,-23,'#289194','#0c354c','#12142e'));
    path('M0 -81Q6 -64 15 -54Q9 -42 0 -36Q-10 -42 -15 -54Q-6 -64 0 -81Z',grad(-81,-36,'#38acb0','#abffe6','#34ccbd'));
    mirror(s=>{
      // Long bands of worn gold are raised above a dark oxidised recess.
      path('M0 -103L30 -59L69 -84L54 -48L27 -36L0 -20L0 -33L28 -45L51 -54L60 -69L26 -52Z',s<0?
        wash(12,-78,33,-34,'#fffaad','#ffc877','#80442d','#f1bd65'):
        wash(62,-82,34,-37,'#ffe8a3','#a8592f','#4b2729','#d98639'));
      path('M16 -60L27 -53L59 -70L52 -56L28 -46L18 -49Z',
        grad(-68,-44,'#102439','#177b7f','#71cfac','#18323d'));
      line('M19 -55L28 -49L52 -61L50 -56M33 -38L54 -48L68 -82',s<0?'#f9e3a1':'#dd9650',1.45);
      line('M6 -90Q19 -63 29 -57L63 -78',s<0?'#fffbd0':'#ffda84',2);
      path('M56 -40L88 -59Q75 -37 44 -34Z',grad(-58,-33,'#458e99','#103e60','#08233b'));
      line('M55 -38Q73 -44 85 -55','#6ed4c5',1.7);
      path('M0 -97L22 -54L0 -29Z',s<0?'#ffdb83':'#a76338')
    });
    path('M0 -91L18 -54L0 -31L-18 -54Z','#0a2232');
    path('M0 -81L13 -54L0 -38L-13 -54Z',grad(-84,-38,'#0b788b','#63f5d2','#e1ffd6','#35bdbb'),'#80cbb0',1.1);
    path('M0 -81L-2 -56L-12 -54ZM-2 -56L0 -39L12 -54Z','#ebffdf');
    path('M0 -81L13 -54L-2 -56Z','#05acaf');
    line('M-12 -63L-6 -75M-17 -55L-2 -34',lit,1.5);glint(-7,-60,4.6,'#e6fff1');
    mirror(s=>{
      path('M4 -8Q24 -27 56 -26L46 -11Q41 10 13 10Z','#060f21');
      path('M1 -12C21 -32 61 -34 76 -40Q69 -22 38 -21L12 -9Z',s<0?'#5cc3b1':'#25878d');
      path('M6 -17C24 -31 54 -28 70 -35Q44 -29 36 -26L43 -26Q23 -23 6 -17Z','#63ddd0');
      path('M8 -13Q33 -16 47 -24C43 -7 38 2 17 2Z',lens(29,-1,24,'#fff9ce','#ffdf79','#ed752d','#9b3635'));
      path('M10 -13Q29 -14 46 -23L42 -17Q26 -10 13 -10Z','#73252e9f');
      path('M17 0Q34 4 39 -8Q30 0 17 0Z','#fffbd4');
      line('M10 -12L44 -21',lit,1.6);
      path('M55 -20Q58 0 80 10Q58 8 43 0Q44 14 24 25L32 8Q46 0 55 -20Z',s<0?'#3f9e9e':'#1a6479');
      line('M57 -15Q60 2 76 8M17 5Q30 8 39 1','#6cc0b6',1.7);
    });
    mirror(s=>{
      path('M50 -10Q63 15 80 12Q57 22 41 4L51 7Z',s<0?'#103d55':'#111d35');
      line('M55 -14Q61 5 80 10M46 5Q49 10 66 14','#59b6ac',1.1);
      line('M9 -16Q25 -29 51 -31M19 -12L39 -18M18 6Q33 9 46 -6',s<0?'#a0f8d7':'#68cdbe',1.35);
      path('M12 9Q35 12 47 -1Q36 18 18 15Z','#063043');
      for(const [x,y,z] of [[41,9,2.75],[35,13,1.9],[29,15,1.25]])oval(x,y,z,z*.71,s<0?'#62ded0':'#3caeaa')
    });
    path('M0 -17Q8 13 30 17Q11 20 0 38Q-11 20 -30 17Q-8 13 0 -17Z',
      wash(-8,0,7,29,'#66d9c6','#177b81','#092541'));
    path('M0 -8Q3 8 17 16Q4 17 0 31Z','#07213b');
    path('M0 -7Q-3 8 -17 16Q-4 17 0 31Z',grad(-9,31,'#188899','#42cdb8','#0c586c'));
    line('M0 -12Q0 4 -12 11M-66 -82L-31 -61M-47 -32L-21 -23','#d0fada',1.65);
    line('M-6 15L0 24L8 14','#75d7c5',1.45)
  }
  function keeper(t,face,q,hard){
    const breath=sin(t*2.13),z=hard?1.17:.97;
    at(0,-3*q+2*breath,.018*breath,z,z,()=>{
      mirror(s=>{
        const turn=sin(t*2.03+.67*s);
        at(35,8,-.077*turn-.22*q-(hard?.08:0),hard?1.1:.94,1,()=>stamp('curl'));
        at(36,8,.11*turn+.08-.15*q,.94,1,()=>stamp('reach'));
        at(17,15,.13*sin(t*2.13+s*1.3)+.16*q,.83,.98,()=>stamp('chin'))
      });
      at(2.7*face,breath*2,0,1,1-.04*q,()=>{
        stamp('mantle');
        mirror(s=>{
          const x=28+s*face*4;
          at(x,-8-.33*(x-28),.16,1-.33*q,1,()=>{
            path('M-4 -7Q-5 0 0 9Q5 1 4 -8Z','#241424');
            oval(-2,-4,2,1.7,lit)
          })
        });
        if(q>.04||hard)halo(0,-54,19+20*q,'#54ffdc8f')
      })
    })
  }

  // A single curved leaf grows out of each shoulder of the bell. Its upper
  // edge continues the line of the eaves. The silk lags behind the clapper.
  function leaf(){
    const wing='M-10 -17C47 -11 102 -40 154 -78Q147 -25 100 0L135 -8Q112 37 55 41Q68 46 88 45Q48 80 -14 58Z';
    path(wing,wash(72,-74,107,47,'#d1ffd0','#5ad7b4','#188c84','#174057','#0d1c36'),edge,3.8);
    path('M-8 -11Q58 8 146 -66Q100 -3 22 10Z M21 18Q81 19 119 3Q83 32 52 32Z',
      wash(85,-46,69,34,'#ebffcb','#83f7d5','#42c3ad','#277778'));
    path('M-5 18Q84 8 141 -52Q105 -4 71 9L116 0Q88 20 32 28L68 47Q26 45 9 52Z','#12455d');
    path('M-7 19Q77 6 153 -77Q108 -5 8 26Z',metal(125));
    path('M-7 26Q65 37 120 9Q87 36 43 39L72 49Q38 62 -7 46Z','#269281');
    line('M32 -17Q92 -31 148 -73M46 36Q86 32 116 12','#cbffdf',2);
    // The vanes cup towards the stem. The gaps narrow towards the tip.
    path('M5 -14Q80 -18 146 -67Q123 -41 94 -25Q50 -2 5 -4Z',
      wash(55,-59,86,-17,'#c7ffdc','#4ccdb1','#29ae97','#145666'));
    path('M32 9Q86 -6 123 -44Q107 -21 79 -8L102 -13Q66 7 27 16Z','#093044');
    path('M26 35C58 47 100 27 126 1Q108 28 76 38Q49 44 26 35Z','#087475');
    path('M80 12L112 4Q87 23 57 22Q83 15 94 8Z M24 48Q48 54 77 48Q56 62 24 58Z','#71cbae');
    path('M1 -3L42 -17L25 11L40 26L4 46L-11 37Z','#09233b80');
    line('M19 15Q81 8 152 -74M44 50Q71 54 84 47','#efc17f',2.1);
    line('M34 -6Q65 -7 111 -35M78 38Q112 28 129 -3','#aef9da',1.7);
    line('M38 6L47 -6L42 -11 M60 -1L70 -14L66 -19 M86 -17L96 -29L95 -32 M110 -35L122 -51 M56 29L74 20 M81 24L94 16','#14495a',2.1);
    line('M40 5L49 -6L44 -11 M63 -3L72 -14L68 -19 M89 -17L98 -29 M58 30L74 22 M83 25L96 16','#bbffdf',1.15);
    line('M63 -7Q94 -20 121 -42M114 -38L145 -66',lit,2.3)
  }
  function bell(){
    // The thick rim wraps the same profile as the interior of the bowl.
    path('M-9 -72C-31 -85 -11 -98 0 -113C12 -98 32 -84 9 -72Z',metal(25),edge,3.3);
    path('M0 -101Q14 -88 0 -79Q-13 -88 0 -101Z','#133843');
    const bowl='M0 -78C-78 -73 -37 3 -84 34L-84 46C-64 69 65 69 84 46L84 34C37 3 78 -73 0 -78Z';
    path(bowl,wash(-76,-41,69,-5,'#155a61','#318f83','#79d7af','#226a6c','#123c50','#091e37','#196361'),edge,4);
    // Long, slightly flared highlights describe a revolved bronze surface.
    path('M-43 -40C-43 1 -49 9 -68 31Q-51 30 -34 23L-22 -45Z',
      wash(-54,4,-28,8,'#308975','#9af2c3','#e3ffd3','#4bb7a0','#207679'));
    path('M-30 -39Q-28 0 -39 20L-11 17L-13 -38Z M11 -37L20 21L46 24Q39 -5 43 -35Z',
      wash(-42,-36,46,-31,'#0831406b','#99e8b17f','#15716c','#092439','#133a44'));
    path('M35 -39Q36 -2 54 24L63 25Q46 0 47 -35Z',wash(37,5,57,-2,'#263529','#9d5829','#ffe7a1','#3c302d'));
    path('M-55 -35Q-65 15 -80 28L-68 27Q-48 9 -48 -41Z','#102c3670');
    path('M-46 -30Q-40 -7 -64 25L-53 22Q-39 6 -46 -30Z','#fcffc497');
    path('M-7 -61Q15 -34 56 -33L67 21Q35 16 19 5Q26 22 52 26L-37 24Q-26 10 -30 -3Z','#04213677');
    path('M-82 35Q-64 18 -57 -3Q-59 12 -66 23Q0 9 66 23Q58 13 57 -3Q64 17 82 35L82 47H-82Z',metal(88));
    path('M-71 32Q0 16 71 32Q0 25 -71 32Z','#6f351e');
    path('M-71 24Q0 4 71 24Q53 13 53 -4Q57 15 65 19Q0 1 -65 19Q-52 5 -53 -2Q-56 10 -71 24Z','#9b733b');
    line('M-70 25Q-33 12 32 17M-56 20Q-43 13 -41 7M-65 32Q-27 21 12 25',lit,1.4);
    line('M-65 27Q0 9 65 27','#743524',1.45);
    // Small pressed scallops bend down towards the foreshortened ends.
    for(let i=-6;i<=6;i++){
      const x=10.25*i,y=16.7+.00196*x*x;
      at(x,y,.004*x,1-.045*Math.abs(i),1,()=>{
        path('M-5 0Q0 7 5 0Q0 4 -5 0Z','#733622')
      })
    }
    oval(0,46,84,16.9,grad(31,60,'#b47042','#ffd078','#794635'),edge,3.2);
    oval(0,46,75,11.6,grad(33,58,'#092b37','#07152b','#061024'),'#ffd783',1.8);
    line('M-61 47Q0 35 61 47','#176568',2.4);
    line('M-76 45Q-71 30 15 34M-70 53Q-61 59 0 61M-67 47Q-53 42 -26 41','#ffecae',1.7);
    line('M31 57Q64 55 72 48','#229289',1.7);
    const eaves='M0 -84C-29 -66 -51 -49 -99 -58Q-84 -25 -28 -33L0 -20L28 -33Q84 -25 99 -58C51 -49 29 -66 0 -84Z';
    path('M-52 -47Q0 -28 52 -47L53 -18Q18 -25 0 -8Q-14 -23 -53 -20Z',grad(-44,-16,'#020f22','#05172bdf','#06142522'));
    path(eaves,grad(-81,-30,'#7cdfbe','#267c70','#0b4858','#092338'),edge,3.8);
    path('M-94 -55Q-48 -49 0 -79Q15 -65 86 -55Q26 -55 0 -49Q-52 -69 -94 -55Z',metal(95));
    path('M-95 -55Q-64 -36 -35 -46Q-11 -55 0 -72Q21 -37 58 -44L95 -55Q75 -34 45 -34Q21 -34 0 -23Q-24 -35 -51 -35Q-75 -35 -95 -55Z',metal(92));
    path('M-80 -47Q-35 -34 0 -61Q34 -34 80 -47Q21 -29 0 -28Q-33 -36 -80 -47Z','#174354');
    path('M0 -82Q22 -61 57 -58L20 -57L0 -66L-26 -56L-49 -58Z',metal(48));
    path('M-3 -106Q-20 -87 -6 -75Q-26 -79 -3 -106Z','#ffe8a6');
    line('M-96 -55Q-77 -41 -36 -46M-39 -61L0 -81M-32 -49L0 -63L39 -49','#fff0ad',1.7);
    line('M-63 -48Q-29 -50 0 -70Q38 -47 71 -51M-41 -36Q-28 -36 -9 -28','#ac5e30',1.7);
    mirror(s=>{
      path('M8 -66L31 -54L22 -55L14 -58Z M30 -47L74 -47Q42 -37 30 -47Z',s<0?'#ffe992':'#c08045');
      line('M38 -42Q72 -45 81 -49M23 -32Q34 -36 52 -36',s<0?'#fde9ad':'#af783d',1.25);
      // Cast scrolls turn into one another at the foot of the bell.
      line('M14 13C23 -2 40 7 38 -4Q36 -10 32 -6Q29 -4 34 -2 M24 13Q42 1 51 13L54 17',
        '#0d3542',4);
      line('M14 12C23 -3 40 6 38 -5Q36 -11 32 -7Q29 -5 34 -3 M24 12Q42 0 51 12L54 16',
        s<0?'#ffefa2':'#d7a257',1.7);
      line('M41 -24L43 -15L48 -19M43 -9L47 0',s<0?'#fff49f':'#70b5a1',1.45)
    });
    // A luminous jade bud inside the continuous cast-bronze eyelid.
    const eye='M-48 -14Q-25 -18 0 -49Q23 -18 48 -14Q19 -11 0 18Q-20 -10 -48 -14Z';
    pen.save();pen.translate(2.6,4.4);path(eye,'#031627aa');pen.restore();
    path(eye,metal(45),edge,2.6);
    path('M-38 -14Q-16 -16 0 -39Q15 -17 38 -14Q13 -8 0 11Q-13 -8 -38 -14Z','#061d2b');
    path('M-29 -13Q0 -36 29 -13Q0 9 -29 -13Z',grad(-24,-1,'#2a8b84','#8ffde4','#00a596'));
    path('M-28 -13Q-6 -27 27 -13Q8 -16 -6 -13Z','#b1ffdc');
    line('M-43 -14Q-25 -19 0 -45L6 -38 M-25 -8Q-15 -5 0 13 M-79 37Q-32 25 35 31 M-88 -51Q-62 -40 -29 -46',lit,1.9);
    path('M-21 -20L-7 -32L-15 -19L-24 -15Z','#fffee3db');glint(-18,-18,3.4,'#ffffd7')
  }
  function clapper(){
    path('M-3 -3H3L4 22L12 36Q0 48 -12 36L-4 22Z',metal(13),edge,2.6);
    path('M-8 35L0 26L8 35L0 40Z','#d84727');
    line('M-2 2L-2 21L-10 34M-2 26L-7 34',lit,1.5);line('M-4 18H4M-5 22H5','#9b5729',2)
  }
  function silk(){
    path('M0 -5C14 3 6 23 23 42L9 38L5 53C-5 39 -20 18 0 -5Z',grad(0,46,'#ffae56','#fa5734','#ad2635','#512336'),edge,3);
    path('M-1 2Q-9 19 11 37Q2 24 -1 2Z','#ffac60');
    path('M2 4Q13 31 21 40L9 36Q0 29 2 4Z','#6d1d38');
    line('M-4 8Q-10 24 4 45M4 13Q9 31 17 36','#ffd073',1.55)
  }
  function chime(t,face,q,hard){
    const note=t*2.43,z=hard?1.06:.97;
    at(0,2*cos(note),.067*sin(note)+face*.022,z,z,()=>{
      mirror(s=>{
        at(34,-24,.123*sin(note+s*.24)-.18*q-(hard?.08:0),1,1,()=>stamp('leaf'))
      });
      stamp('bell');
      at(0,45,-.31*sin(note-.69)-q*.21*face,1,1,()=>{
        at(0,38,-.23*sin(note-1.4),1,1,()=>stamp('silk'));stamp('clapper')
      });
      halo(0,-13,29+19*q,'#72ffdf77');
      at(face*4,-13,0,1,1,()=>{
        path('M0 -14Q13 0 0 14Q-13 0 0 -14Z','#095157');
        path('M0 -10Q6 0 0 10Q-6 0 0 -10Z','#ffffd8');oval(-3,-4,1.8,1.8,'#ffffff')
      })
    })
  }

  // One brass rail goes behind the sapphire and returns in front. Its
  // companion follows exactly that ellipse; no floating extra fittings.
  function ring(near){
    const d='M-157 0A157 66 0 0 0 157 0';
    pen.save();if(!near)pen.scale(1,-1);
    line(d,edge,13.5);line(d,metal(145),9.4);
    line(d,near?'#633520':'#743825',4.7);
    line(d,near?'#ffe797':'#d29157',2.3);
    // Graduations belong to the brass rail, not the stars behind it.
    for(let i=1;i<24;i++){
      const a=i*PI/24,ux=157*cos(a),uy=66*sin(a);
      at(ux,uy,Math.atan2(-66*cos(a),157*sin(a)),1,1,()=>{
        line(i%6?'M0 -1L0 4':'M0 -4L0 4','#543526',1.55);
        line('M1 -1L1 3',lit,1.05)
      })
    }
    // Seal the two ends where the near rail meets the far one.
    if(near){
      const turn='M-155.6 -9Q-158.4 0 -155.6 9 M155.6 -9Q158.4 0 155.6 9';
      line(turn,metal(145),9.4);line(turn,'#633520',4.7);line(turn,'#ffe797',2.3)
    }
    line('M-156 0C-156 23 -118 47 -76 55',near?lit:'#db9855',1.6);pen.restore()
  }
  function dial(){
    // The lower-right lip shows the thickness of the gilded celestial globe.
    const glass=lens(-34,-43,130,'#629bd9','#325492','#172960','#0c1438','#060b27');
    oval(2,4,98.5,98.5,grad(-98,99,'#1c1229','#3b1f25','#794226','#3f2430'),edge,3.7);
    oval(0,0,99,99,metal(96),edge,4);
    oval(0,0,95.8,95.8,null,'#68362e',2.2);
    oval(0,0,93.6,93.6,null,'#ffe8a0',1.8);
    oval(0,0,91,91,glass,edge,2.8);
    oval(0,0,78.5,78.5,null,'#070f2590',11);
    oval(0,0,82.7,82.7,null,'#dfa956',1.3);
    oval(0,0,76,76,null,'#f8d087',1.1);
    // Latitude, longitude and a narrow engraved calendar scale.
    at(0,0,-.31,1,1,()=>{
      for(const h of [28,55]){
        oval(0,0,75,h,null,'#7fdcff74',1.15);
        oval(0,0,h,75,null,'#8eccef75',1.15)
      }
    });
    for(let i=0;i<48;i++)at(0,0,i*PI/24,1,1,()=>{
      if(i%6===0)return;
      line(i%3?'M0 -82L0 -79':'M0 -82L0 -76','#ffe2a3',i%3?1.35:2.2)
    });
    path('M-63 -35L-55 -20L-65 9L-50 16M25 -56L48 -43L66 -18M-7 58L8 50L28 57L32 47',null,'#8ac8ecc9',1.2);
    for(const [x,y] of [[-63,-35],[-55,-20],[-65,9],[-50,16],[25,-56],[48,-43],[66,-18],[-7,58],[8,50],[28,57],[32,47]])oval(x,y,2,2,'#caebff');
    line('M-96 -10A97 97 0 0 1 -16 -96M69 71Q47 93 13 98','#fff6ac',2.1);
    path('M-86 -12A87 87 0 0 1 36 -79Q-36 -84 -86 -12Z','#abdafb79');
    path('M80 -34Q89 40 12 85A86 86 0 0 0 80 -34Z','#529dca');
    for(let j=0;j<8;j++)at(0,0,j*PI/4,1,1,()=>{
      path('M-4 -92L0 -80L4 -92Z',brass);
      if(j%2===0)glint(29,-67,3.8,'#e4faff')
    })
  }
  function compass(){
    // Each copper point joins its neighbours as one continuous vane.
    const shape='M0 -129Q5 -67 35 -35Q67 -5 129 0Q67 5 35 35Q5 67 0 129Q-5 67 -35 35Q-67 5 -129 0Q-67 -5 -35 -35Q-5 -67 0 -129Z';
    // Cast a short shadow onto the enamel, never into the open sky.
    pen.save();pen.beginPath();pen.arc(0,0,90,0,2*PI);pen.clip();
    pen.translate(2,5.5);path(shape,'#070e24b3',edge,1.5);pen.restore();
    path(shape,metal(111),edge,3.6);
    for(let i=0;i<4;i++)at(0,0,i*PI/2,1,1,()=>{
      path('M0 -122Q3 -43 82 -5L35 13L-4 -3Z',
        grad(-111,0,'#f8eaac','#dfa35e','#83402f','#432237'));
      path('M0 -97Q-8 -58 -21 -38L0 -28L21 -38Q7 -60 0 -97Z',edge);
      path('M0 -77L10 -41L0 -34L-10 -41Z',grad(-77,-32,'#dbfff6','#70d4ff','#2b79d1'));
      path('M0 -77L0 -34L-10 -41Z','#effffe');
      path('M18 -24Q61 -8 121 0L67 -1Q42 -8 27 -13Z','#5a2c2b');
      path('M0 -119L5 -89Q9 -64 33 -40L24 -38L12 -62L6 -72L2 -92Z',
        grad(-112,-38,'#ffe9a5','#81422a','#da9345','#ffdb86'));
      path('M0 -85L16 -42L10 -39L0 -77L-10 -39L-16 -42Z',metal(17));
      line('M-15 -48L0 -88L13 -51 M-32 -40Q-7 -67 0 -121','#fff3be',1.8);
      line('M-4 -82L-18 -47L-32 -40 M10 -64L20 -42L28 -39','#5e3426',1.9);
      line('M-13 -49L-6 -75M23 -42Q35 -28 47 -20','#ffdd7c',1.6);
      path('M0 -75L3 -51L-2 -53L-9 -43Z','#8dcdff');
      path('M0 -65L5 -47L0 -38L-5 -47Z','#e6ffff')
    })
  }
  function iris(){
    oval(0,0,46,46,metal(45),edge,3.3);
    oval(0,0,43,43,null,'#70402c',1.75);
    oval(0,0,39,39,lens(-13,-18,52,'#9cffff','#3aaff6','#3268db','#273d95','#13234c'),edge,2.5);
    path('M-36 -4Q-19 -38 18 -29Q-6 -32 -12 -23L-2 -22Q-26 -18 -36 -4Z','#a0eeffa3');
    path('M-36 3Q-33 20 -10 33L18 31Q31 20 34 7Q33 21 19 31L1 37L-19 32Z','#57cee6');
    line('M-39 -17A43 43 0 0 1 25 -35M31 28Q19 43 6 43','#fff7c7',2);
    line('M-19 -28L-7 -32M8 32L21 24L28 14','#89ccff');
    path('M-34 1Q-7 -37 34 0Q-1 42 -34 1Z',grad(-24,23,'#13346c','#061127','#153f82'));
    path('M-30 0Q-3 -28 30 0Q-1 27 -30 0Z','#0ba4e3');
    line('M-31 -16Q-17 -36 7 -33M17 31L24 26','#ccf5ff',2.25);
    oval(-24,-20,4.6,2.7,'#eaffff')
  }
  function moon(){
    oval(0,0,14,14,lens(-5,-6,19,'#fff9cb','#ffd573','#f2934f','#852f36'),edge,2.9);
    path('M-11 2Q-10 -12 3 -11Q-6 -8 -11 2Z',lit);line('M-4 11Q5 14 11 4','#ffdd83',1.55);glint(-6,-7,3,lit)
  }
  function stars(t,face,q,hard){
    const slope=-.48+.105*sin(t*1.6)-.11*q,angle=t*(hard?1.93:1.47);
    const x=157*cos(angle),y=66*sin(angle),z=1+y*.002;
    // Outside the compass the satellite clears both rims, including the
    // instant it rounds the ends and transitions onto the rear arc.
    const near=y>=0||Math.abs(x)>141;
    function orbit(front){
      at(0,0,slope,1,1+.115*sin(1.82*t),()=>{
        stamp(front?'near':'far');
        if(near===front)at(x,y,-slope,z,z,()=>stamp('moon'))
      })
    }
    orbit(false);
    stamp('dial');
    at(0,0,t*(hard?.47:.23)+q*.32,.97+.09*q,.97+.09*q,()=>stamp('compass'));
    orbit(true);
    stamp('iris');
    const u=1+.15*q;
    at(6*face,0,.08*sin(2*t),u,u,()=>{
      path('M0 -28Q5 -4 27 0Q5 5 0 28Q-5 5 -27 0Q-5 -4 0 -28Z','#9effff');
      path('M0 -20Q3 -2 17 0Q3 1 0 20Q-3 1 -17 0Q-3 -2 0 -20Z','#ffffff');
      halo(0,0,29+q*24,'#9cdcff68')
    })
  }

  // The corona flows behind a dark, uninterrupted eclipse. The falcon
  // tilts inside it, raising the brow and opening the beak before a strike.
  function plume(){
    const flame='M-51 -53C-59 -102 -26 -132 24 -151Q7 -131 9 -110Q22 -122 49 -124C24 -107 37 -70 11 -54Z';
    path(flame,wash(-20,-150,17,-85,'#ffe6a2','#ffb542','#e85626','#8d2330','#571428'),edge,3.6);
    pen.save();pen.clip(new Path2D(flame));
    path('M-43 -76Q-43 -120 17 -147Q-19 -122 -14 -101Q-7 -107 1 -111Q-15 -76 -43 -76Z','#ffd377');
    path('M-41 -95Q-30 -129 18 -146Q-13 -130 -23 -111Z','#fff3c6');
    path('M-26 -72Q4 -110 35 -118Q21 -110 14 -89L20 -90L8 -69Z','#ff9d3a');
    path('M-47 -87Q-36 -132 22 -150Q0 -138 -20 -113L-8 -119Q-31 -97 -31 -83Z',
      wash(-25,-145,-7,-90,'#ffcf67','#fffad1','#ffe480','#ff9a36'));
    path('M-41 -97Q-25 -128 9 -142Q-22 -120 -21 -111L-13 -113Q-34 -97 -41 -82Z','#f36829');
    path('M-18 -93Q10 -119 35 -120Q21 -108 23 -96L19 -102Q3 -94 0 -85Z',
      grad(-119,-84,'#fff0a9','#ff9627','#c32c21'));
    line('M-44 -93Q-35 -127 14 -146M-38 -75Q-21 -112 -11 -111M8 -110Q23 -116 33 -116','#fff9c9',1.6);
    line('M-17 -101Q-1 -107 0 -128M5 -97Q17 -106 18 -110','#ffe088',1.65);pen.restore()
  }
  function eclipse(){
    oval(0,0,99,99,lens(-9,-16,116,'#180e1e','#150f1c','#641b23','#e54826','#ffd062'),edge,4);
    oval(0,0,92,92,lens(0,2,94,'#20152c','#090a17','#0b0d20','#2b101d','#ff6d2f'),'#ffe796',4);
    path('M-93 9A94 94 0 0 1 33 -88Q-75 -100 -93 9Z',lit);
    path('M-67 67Q9 124 82 46Q21 138 -67 67Z','#ffed9f');
    oval(0,0,87.4,87.4,null,'#fd6e27',3.5);
    // Thin arcs of hot reflected light turn around the volcanic glass.
    path('M-84 -8Q-58 74 48 70Q-66 105 -84 -8Z',
      wash(-75,-14,-5,75,'#604361','#1a1940','#0b0b22','#942222'));
    path('M81 -24Q59 49 14 61Q82 41 81 -24Z','#ff97463f');
    line('M-90 11Q-86 59 -36 84M47 -77Q81 -58 89 -14','#fffacf',3.5);
    line('M-81 -23Q-93 11 -62 52M84 -8Q85 30 57 58','#ff6926',1.8);
    line('M75 14L78 24L66 39L63 52M-78 17L-67 29L-65 44','#ff8339a3',1.45)
  }
  function falcon(){
    const base='M0 -90L18 -46Q59 -60 84 -96Q79 -47 58 -29L80 -35Q78 3 50 26Q42 67 0 99Q-42 67 -50 26Q-78 3 -80 -35L-58 -29Q-79 -47 -84 -96Q-59 -60 -18 -46Z';
    path(base,wash(-49,-35,35,56,'#763b34','#291e32','#131329','#080917','#271531'),edge,4);
    path('M-76 -78Q-41 -31 -3 -42L54 -43Q17 -26 10 7L-43 -16L-49 -26Z',
      wash(-40,-73,-13,-24,'#ff9a57','#714f5a','#242043','#120e23'));
    path('M-49 19Q-27 62 0 73L0 98Q-38 66 -49 19Z',grad(21,94,'#0d1027','#3d3858','#db502c'));
    path('M0 64L50 19Q37 69 0 98Z','#100a1a');
    line('M-69 -72L-43 -47L-16 -33M-51 23Q-46 59 -1 97M42 45L25 70L0 96','#ff7d2d',2.2);
    mirror(s=>{
      path('M11 -30Q55 -59 81 -90Q74 -27 12 -8L46 -35Q27 -27 11 -30Z',
        wash(26,-69,51,-16,'#ffd673','#f8c066','#b75d30','#642533'));
      path('M17 -31Q55 -55 77 -84L59 -48L36 -35L60 -54Q37 -30 23 -29Z',
        wash(48,-68,61,-29,'#f99541','#d87d37','#5a1e2b','#29172a'));
      path('M28 -40L45 -55L58 -56L48 -46Z','#ffe8a0');
      path('M7 -7Q45 -19 74 -50Q55 -7 36 -2Q32 16 16 28Z','#080a16');
      path('M10 -16L27 -29L67 -44L49 -27L60 -28Q25 -17 10 -6Z',s<0?
        grad(-43,-8,'#b5806c','#463451','#17192e','#c64b27'):
        grad(-43,-8,'#7f372a','#241932','#491523','#ed5b2e'));
      line('M13 -6L43 -22L50 -28L62 -32M44 -35L53 -38',s<0?'#ffc579':'#ff8235',1.65);
      path('M10 -3Q39 -12 57 -27Q47 0 24 10Z',grad(-22,10,'#f5501e','#ff9524','#fff2a5'));
      halo(32,-3,24,'#ff681cb2');
      path('M11 -1L47 -15Q40 3 23 8Z',grad(-15,9,'#ff9525','#fff6b2','#fffeee'));
      line('M11 1L20 10L36 6L47 -6','#ff7735',1.6);
      path('M64 -7Q41 12 29 13Q19 53 9 75Q51 42 64 -7Z',s<0?'#7e3329':'#53212e');
      path('M77 -30Q64 5 35 18L24 45Q45 28 47 21Q47 28 42 39Q71 13 77 -30Z',grad(-30,45,'#ffe295','#d97b31','#813128'));
      path('M62 5Q47 16 37 18L30 32Q54 19 62 5Z','#ffdf86');
      path('M31 25L43 21Q42 31 28 52L17 75L11 74Z',
        wash(22,28,40,36,'#a75442','#292131','#101222','#68262d'));
      path('M35 26L28 48L25 51L16 74L18 53L14 62L24 34Z',s<0?'#54334b':'#281930');
      path('M71 -21L53 -5L58 -6L45 10L67 -5L59 7Z','#aa442a');
      line('M23 -37Q59 -60 77 -83M21 48Q27 33 30 17',s<0?lit:'#ea9053',1.8);
      line('M73 -24Q66 -4 47 8L36 17M33 31L20 59L17 70','#ffab52',1.6);
      line('M42 33L33 50L27 56L21 68L7 84',s<0?'#ffa451':'#b4472e',1.6);
      line('M46 16L58 8M26 37L23 47L21 56M40 -39L59 -55','#fff2ad',1.2);
    });
    path('M0 -34L22 -2Q10 41 0 80Q-10 41 -22 -2Z','#0c0c19');
    path('M-57 -23L0 -51L57 -23Q23 -25 0 6Q-23 -25 -57 -23Z','#231322');
    line('M-21 77Q-38 62 -45 41','#b65d39',2)
  }
  function diadem(){
    const d='M0 -113C10 -79 37 -64 22 -37Q49 -43 66 -64Q52 -30 0 -5Q-52 -30 -66 -64Q-49 -43 -22 -37C-37 -64 -10 -79 0 -113Z';
    path(d,metal(63),edge,3.3);
    path('M0 -102Q-4 -61 14 -46L0 -19L-19 -45Z','#ad502d');
    path('M0 -99L0 -22L-17 -43Z','#ffcf70');
    path('M0 -74Q4 -56 13 -45L0 -28L-13 -45Z','#451a29');
    path('M0 -64Q4 -51 8 -45L0 -34L-8 -45Z',grad(-64,-34,'#ff6930','#ffffd3'));
    mirror(s=>{
      path('M0 -106L23 -54L18 -37L44 -44L55 -53L47 -40L0 -10L0 -22L19 -40L0 -82Z',
        s<0?wash(7,-97,38,-22,'#fffdd0','#ffdb74','#8a4327','#ffd780'):
          wash(1,-97,31,-25,'#ffc064','#a85727','#532130','#c86831'));
      path('M6 -78L17 -57L15 -47Z','#fff4b4');
      line('M2 -75L16 -46L0 -26M26 -35L48 -44L59 -56',s<0?'#602626':'#381021',1.75);
      line('M28 -32L46 -43M20 -55L16 -72',s<0?'#fff9bc':'#ffad56',1.3)
    });
    path('M0 -71L11 -45L0 -30L-11 -45Z',grad(-71,-31,'#ad2728','#ffab37','#fffcbd','#ff802d'),'#46122a',1.8);
    path('M0 -63L-1 -41L7 -46L0 -35L-7 -46Z','#fffbe0');
    line('M-52 -50Q-22 -32 -17 -33M-16 -57L-1 -101',lit,1.8);
    glint(-6,-50,4.8,'#fffada')
  }
  function beak(){
    path('M0 -6Q17 0 18 17Q10 49 0 72Q-7 42 -18 17Q-13 1 0 -6Z',
      grad(-3,69,'#fee18e','#de8b37','#873326','#5b1b29'),edge,3.1);
    path('M0 -3L-13 14Q-1 38 0 63Z','#ffe7a0');
    path('M2 15Q10 13 14 8Q8 18 2 22Z','#833524');
    path('M0 7L13 4L7 12L0 16Z','#6c2d2a');
    path('M0 21L12 13L8 35L3 56Z',grad(13,56,'#e6a44f','#6c2d25','#b15a2b'));
    line('M-12 8L-14 17L-1 61M-5 6L-3 23','#fffad4',1.75);
    line('M3 23L10 18L7 32M15 16L11 33','#ffcc69',1.4)
  }
  function blackSun(t,face,q,hard){
    const slow=t*1.74,turn=(hard?.36:.21)*t;
    halo(0,0,171+q*20,'#ff692e92');
    for(let i=0;i<8;i++){
      const wave=sin(slow+i*PI*.75),r=(hard?1.04:.92)+.043*wave+.08*q;
      at(0,0,turn+i*PI/4+.027*wave,1,r,()=>stamp('plume'))
    }
    stamp('eclipse');
    at(face*(4+q*2),2.5*sin(slow),face*(.028+.024*q),1,1,()=>{
      stamp('falcon');
      mirror(s=>{
        const x=32+3*face*s;
        at(x,-3-.42*(x-32),.16,1.1-.23*q,1,()=>{
          path('M-4 -6L5 -9Q5 2 0 8Q-3 4 -4 -6Z','#381427');
          oval(-2,-4,1.8,1.8,'#ffffff')
        })
      });
      if(hard||q>.12)halo(0,32,27+16*q,'#ff7627d1');
      at(0,6+6*q+1.8*sin(slow-.8),0,1,1,()=>stamp('beak'));
      at(0,-1-6*q-1.2*sin(slow),0,1,1,()=>stamp('diadem'))
    })
  }
  function prepare(level){
    if(level===4){
      part('curl',-25,-86,180,150,curlingArm);
      part('reach',-26,-26,155,116,longArm);
      part('chin',-28,-28,89,135,beard);
      part('mantle',-103,-116,206,182,mantle)
    }else if(level===6){
      part('leaf',-21,-85,183,160,leaf);
      part('bell',-105,-121,210,191,bell);
      part('clapper',-17,-8,34,60,clapper);
      part('silk',-22,-11,51,70,silk)
    }else if(level===7){
      part('far',-171,-79,342,92,()=>ring(false));
      part('near',-171,-20,342,99,()=>ring(true));
      part('dial',-107,-107,214,214,dial);
      part('compass',-140,-140,280,280,compass);
      part('iris',-52,-52,104,104,iris);
      part('moon',-20,-20,40,40,moon)
    }else if(level===8){
      part('plume',-62,-158,119,114,plume);
      part('eclipse',-108,-108,216,216,eclipse);
      part('falcon',-90,-103,180,209,falcon);
      part('beak',-24,-11,48,90,beak);
      part('diadem',-74,-120,148,126,diadem)
    }
  }
  function drawElder(level,x,y,face,t,charge=0,blink=0,phase=1){
    prepare(level);
    const q=clamp(charge,0,1),b=clamp(blink,0,1),hard=phase>=2;
    const pose=level===4?keeper:level===6?chime:level===7?stars:blackSun;
    pen.save();pen.translate(x-face*b*3,y-b*3);pen.lineJoin=pen.lineCap='round';
    pose(t,face,q,hard);
    if(q>.01){
      pen.save();pen.globalAlpha*=q*.48;
      halo(0,0,68+q*42,level===8?'#ffb34791':level===7?'#74d6ff91':'#54ffd691');
      pen.restore()
    }
    if(b>.001){
      pen.save();pen.globalCompositeOperation='lighter';pen.globalAlpha*=b*.79;
      halo(0,0,hard?163:129,'#fff8dce8');pen.restore()
    }
    pen.restore()
  }
  drawElder.prepare=prepare;
  return drawElder
})();
