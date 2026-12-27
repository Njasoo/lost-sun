// Stage creatures. These details are rasterised with the matching wing,
// tail or body. Movement and collision stay in the encounter simulation.
function wingChase(n){
 const f='#fdf5b6',teal='#165b63',berry='#65194a';
 switch(n){
 case 0:
   path('M-31 -27L-24 -21L-24 -34L-20 -18L-14 -25L-16 -11Z',grad(-33,-11,'#ffffc8','#93db78','#168f72'));
   incise('M-24 -33L-20 -17L-15 -12M-28 -24L-22 -21M-21 -18L-16 -24M-26 -15L-20 -12',teal,1);
   incise('M-25 -29L-22 -16L-19 -13M-34 15L-24 11L-27 12L-31 9',f,.67);
   fleck(-26,-20,1,'#fdfcd8');glint(-23,-27,.85,ice);break;
 case 1:
   path('M-47 -18Q-28 -11 -22 -8L-30 -7L-16 -4Q-39 -3 -47 -18Z','#197b6d');
   incise('M-40 -25L-34 -20Q-27 -15 -17 -10M-30 -25L-29 -17M-30 -17L-45 -18M-22 -13L-18 -17M-20 -11L-31 -9',teal,.94);
   incise('M-36 -24L-22 -13L-18 -11M-40 -15L-34 -14M-36 7Q-23 7 -13 1M-23 6L-31 3M-21 6L-25 9','#b4f7aa',.88);
   path('M-36 6Q-29 2 -15 2L-28 3Z M-34 8L-17 5L-27 10Z','#51d6a7');
   fleck(-30,-21,1,ice);glint(-32,-20,.81,ice);break;
 case 2:
   incise('M-10 2Q-27 3 -40 -13Q-48 -22 -45 -29M-31 -1Q-32 -7 -39 -14M-11 0Q-19 -15 -21 -25M-16 -10L-27 -29M-14 0L-25 -12',berry,1.22);
   path('M-40 -23Q-34 -29 -25 -24Q-16 -8 -25 -6Q-35 -5 -40 -23Z',grad(-27,-6,'#fff4b7','#ff83a5','#b23182'),berry,.88);
   oval(-29.4,-15,6.6,7,grad(-22,-8,'#bc4184','#371953','#6c1f60'),f,1.15);
   oval(-28,-15,4.1,4.4,'#ff83be');glint(-28,-15,1.97,ice);
   incise('M-43 -14Q-36 -3 -18 2M-46 -29Q-39 -36 -32 -30M-29 -30L-26 -34L-21 -30','#ffd98f',.72);
   path('M-31 28Q-23 14 -27 11L-30 12Q-24 4 -17 6Q-13 16 -25 25Z',grad(5,28,'#cc3f82','#612160','#ed529c'),berry,.88);
   incise('M-31 29Q-21 24 -10 15M-30 12Q-22 1 -9 5M-8 5Q-16 8 -17 13',f,.85);
   oval(-22,14,4.4,4.7,'#ff78a5',gold,.82);glint(-22,14,1.65,'#fff9e7');
   for(const [x,y] of [[-45,-26],[-43,-31],[-20,-25],[-37,-8],[-34,-5],[-19,22],[-15,19]])fleck(x,y,1.1,ice);break;
 case 3:
   path('M-32 -22Q-19 -15 -13 3Q-29 -2 -32 -22Z',grad(-22,3,'#fff9e7','#ff8f9a','#ab3061'),'#9a255b',.9);
   incise('M-30 -17L-19 -4M-21 -17L-17 -23M-17 -14L-15 -26M-17 -14L-12 -23','#fb7992',.85);
   incise('M-32 -21Q-27 -19 -21 -11M-22 -17L-15 -32M-29 20Q-23 20 -18 17','#ffedc9',1.02);
   fleck(-28,-11,1.12,'#ffeabb');glint(-27,-14,.91,ice);break;
 case 4:
   path('M-40 -18L-31 -11L-24 -8L-18 1L-24 0L-23 5L-32 -4Z','#e05020','#73202b',.86);
   path('M-38 -16L-32 -5L-26 -1L-31 -6L-29 -5Z','#ffe764');
   incise('M-29 2L-23 6L-13 7M-39 -15L-31 -10L-34 -12M-30 -19L-24 -16L-24 -9','#ffb438',1);
   for(let j=0;j<3;j++){pen.save();pen.translate(-31+5*j,-8+3*j);path('M-3 -3L4 -1L3 4L1 1Z','#8b232c','#ff862d',.8);pen.restore()}break;
 case 5:
   path('M-38 -16L-31 -11L-21 0L-24 6L-33 -2Z M-25 -21L-17 -12L-14 1L-20 -7Z','#78193586');
   incise('M-34 -10L-29 -4L-28 -7L-22 2M-24 -18L-20 -10L-21 -6L-17 2','#ffbb37',1.58);
   incise('M-36 -15L-28 -10M-33 -3L-26 6M-24 -16L-20 -8','#fff386',.87);
   glint(-29,-4,.85,ice);break;
 case 6:
   path('M-47 -12Q-40 -1 -29 -3L-32 -6L-21 -1L-27 1L-14 0L-18 5Q-40 5 -47 -12Z',grad(-14,7,'#f7ffff','#b9eaff','#348bca'));
   path('M-40 4L-27 8L-29 5L-15 10L-18 7L-2 7L-9 13L-29 13L-24 12Z','#1b346a');
   incise('M-44 -9L-37 -2L-43 -6M-36 1L-28 4L-31 1L-19 4M-30 -11L-19 -7L-20 -10L-11 -5','#e5fcff',.98);
   incise('M-42 8L-25 15L-15 14M-44 -4L-35 5L-39 3L-34 7','#67b9f7',.8);
   glint(-30,3,1,'#ebffff');break;
 case 7:
   for(let j=0;j<4;j++){
     pen.save();pen.translate(-12,2);pen.rotate(.231*j-.22);
     path('M4 0Q-21 9 -35 -19L-27 -15L-29 -18Q-14 -5 4 -6Z',grad(-19,4,'#fffef3','#abeaff','#5596dc','#363c85'),'#182d5d',1);
     incise('M-32 -16Q-20 -6 -5 -2M-21 -7L-20 -10M-19 -5L-24 -6','#eeffff',.88);
     pen.restore()
   }
   incise('M-35 -14Q-21 -3 -6 -4M-40 -26L-30 -16',gold,.92);
   glint(-26,-10,.87,ice);break;
 case 8:
   path('M-37 -14L-20 -9L-10 0L-34 16L-21 3L-34 1L-22 -1Z','#2397a2');
   incise('M-38 -16L-15 -1M-38 -.5L-17 0M-30 15L-15 1M-33 8L-21 2','#a8ffff',.86);
   incise('M-27 -9L-21 -3L-32 -5M-27 7L-22 5L-24 10','#83e6c6',.65);
   for(let j=0;j<3;j++)fleck(-33+j*2,-1-j*6,1,'#ffecce');break;
 case 9:
   incise('M-1 3C-6 20 8 22 -.8 38','#dfffff',.76);
   for(const [x,y] of [[.1,14],[3,21],[4.2,26],[3.6,32]]){fleck(x,y,1.16,'#8b87fe');fleck(x-.4,y-.5,.72,'#ffefea')}
   halo(-.8,39,6,'#95fcff9e');glint(-1,39,1.17,ice);break;
 case 10:
   incise('M-6 8L31 -3.7','#ffe69a',.92);
   path('M30 -10L51 -11L34 -6Z',grad(-11,-6,ice,'#4984c3'));
   incise('M33 -9L50 -11M35 -4L52 -11',ice,.74);
   path('M15 -10L21 -8L18 -16L24 -9L25 -6Z','#fa882e');
   for(let j=0;j<4;j++){pen.save();pen.translate(23+j*2,-1-.7*j);incise('M-1 -2L.4 1.4',ink,1.58);incise('M-.6 -1L0 1.2',gold,.8);pen.restore()}break;
 case 11:
   glint(-35,-18,.88,ice);break;
 case 12:
   incise('M-35 -12Q-23 -6 -12 -5M-29 -17Q-24 -12 -22 -8M-23 -25L-18 -10M-22 -17L-21 -13','#e6ff9e',.92);
   for(const [x,y] of [[-32,-8],[-25,-13],[-18,-18]]){fleck(x,y,1.7,'#23745f');fleck(x-.55,y-.47,.93,'#ffe591')}break;
 case 13:
   incise('M-2 -11V14M2 13L-3 15M-2 10L3 12M-3 10L3 8','#ebc475',.82);
   path('M-11 18L-3 24L-8 32L-11 30Z M11 18L4 24L8 32L12 30Z','#166058',gold,.95);
   incise('M-10 32L0 38L10 32','#fff6a6',1);break;
 case 14:
   for(let j=0;j<3;j++){
     pen.rotate(TAU/3);oval(0,0,38,11,null,'#7fb2ee',.72);
     for(let q=0;q<14;q++)fleck(40*Math.cos(q*TAU/14),13*Math.sin(q*TAU/14),q===7?1.93:.75,q%2?gold:ice);
     glint(-40,0,1.77,'#ccfaff')
   }break;
 case 15:
   for(let j=0;j<3;j++){
     pen.rotate(TAU/3);
     path('M-7 -39Q27 -34 30 -9L24 -20L17 -26L6 -32L-3 -31L-1 -35Z',grad(-39,-11,'#eef7ff','#5f7cc9','#252650'),'#1f345d',1);
     incise('M-8 -39Q12 -36 24 -24M10 -29L21 -22L16 -24',gold,.9);
     gemInlay(1,-34,3.15,'#c5cfff');fleck(13,-30,.99,'#fff7bb')
   }break;
 case 16:
   for(let j=0;j<8;j++){
     pen.rotate(TAU/8);
     path('M-10 -21Q-16 -36 2 -42L-5 -35L-2 -36L-5 -31L3 -33L1 -29L8 -23Z',grad(-42,-22,'#fff9ae','#ffad26','#db4d13','#7f1b29'));
     incise('M-9 -24Q-12 -33 -3 -38M-4 -23L-6 -28L1 -31','#ffe278',.9);
     glint(-6,-30,.93,'#fffed6')
   }break;
 case 17:
   for(let j=0;j<4;j++){
     pen.rotate(TAU/4);
     path('M0 -45L.3 -28L5 -24Z',grad(-45,-24,'#ffda69','#9f4436'));
     incise('M-1 -39L-4 -28L-8 -24M1 -34L2 -29','#ffe7a7',.88);
     incise('M-4 -25L0 -30L4 -25','#572833',1.18);
     rivet(0,-31,1.17)
   }
 }
}

// Profiles keep the original nose, feet and tail anchors. At game scale
// the muzzle, brow and single bright eye carry most of the expression.
function cinderNewt(){
 const ember='#ffb139',clay='#6e1729',hot='#fff7a2';
 const p=(d,f,w=1.6)=>path(d,f,ink,w);
 p('M-28 3L-32 20L-22 24L-17 22L-13 7M2 6L7 22L16 23L20 20L16 8','#522038');
 p('M-32 9L-29 -1L-40 -15L-26 -13L-32 -26L-7 -19L-11 -32L12 -20L26 -23L21 -10Q25 -3 34 -1L38 4L34 12L17 16L5 17Q-18 22 -32 9Z',grad(-29,18,'#ffdf53','#ff9832','#d03827','#982035','#341734'),1.92);
 path('M-35 -12L-23 -9L-27 -21L-10 -15L-15 -12L-20 -8L-16 -5L-26 0Z M-7 -28L8 -20L-1 -17L6 -14L-5 -10L-10 -17L-3 -17Z',grad(-25,0,hot,'#ff8521','#9b1227'));
 path('M-25 -18L-12 -13L-17 -11L-8 -10L-16 -5L-21 -7L-18 -10Z M-6 -26L3 -20L-4 -22L-1 -17Z',hot);
 for(let i=0;i<3;i++){
   pen.save();pen.translate(-18+i*8,-2+i*.43);
   path('M-6 -3L2 -7L5 -1L2 4L-3 6L-2 2Z',grad(-7,6,'#ff8d22','#a42424','#57152d'),clay,.95);
   incise('M-4 -3L1 -5L3 -2M-1 2L-2 4L2 2',ember,.83);pen.restore()
 }
 path('M-8 9Q1 16 19 11L29 12Q6 21 -11 14Z','#ff9242');
 incise('M-6 12L-1 14M5 13L9 13M14 11L17 12',hot,1.05);
 p('M-6 -11Q1 -13 12 -10L20 -7L22 1Q18 11 7 9L4 6L9 6Z','#34122b',1.16);
 path('M-2 -9Q8 -5 18 -6Q19 7 10 6Z',grad(-8,6,'#ff7b1b','#fff46d','#ff9e18'),'#57101c',.8);
 path('M10 -6L14 -4L12 4L9 2Z','#301021');
 glint(14,-2,1.71,ice);fleck(8,-4,1.4,'#fffbcd');
 path('M-6 -11L-11 -16L5 -14L12 -11L24 -20L19 -9L10 -7Z',grad(-19,-7,'#fff287','#ff5920','#851122'),clay,1.13);
 incise('M-5 -14L9 -10L17 -14M22 -18L17 -12',ember,.84);
 p('M22 -2Q25 0 34 0L37 4L34 10L23 10L15 12L11 9L20 7Z',grad(-2,11,'#ff7820','#ffbd53','#cf4022'),1.36);
 path('M18 9L34 7L33 11L25 13L12 12Z','#381129');
 path('M20 8L24 8L23 13Z M29 7L32 7L30 10Z','#ffedbc');
 oval(31,3,2.1,1.24,'#541222');incise('M25 3L29 1L32 1',hot,.87);
 for(let j=0;j<2;j++){
   pen.save();pen.translate(-22+33*j,1+j*.3);
   p('M-7 5L1 5L4 11L0 17L5 19L5 22Q1 25 -7 23L-12 22L-7 17L-10 12Z',grad(5,23,'#de4129','#762027','#2a172a'),1.45);
   path('M-10 21L-6 17L-7 20L0 21L3 19L4 23Z','#f37a23');
   incise('M-7 7L-1 9L1 12L-6 14M-8 15L-5 16',ember,1);
   path('M-3 21L0 20L1 24Z M1 21L4 20L6 23Z','#ffdc7f');pen.restore()
 }
}
function rimePup(){
 const deep='#102045',mid='#3268ab',fr='#8feeff',snow='#f1ffff';
 const p=(d,f,w=1.65)=>path(d,f,ink,w);
 p('M-22 -1L-14 -11L-19 -33L-5 -22L4 -20L19 -30L16 -14L24 -7L29 -4L38 -1L34 9L22 14L14 15L-1 26L-4 16L-21 23L-15 12L-31 8L-22 1L-29 -4Z',grad(-30,24,'#fffffa','#96e8ff','#518dcd','#253064'));
 path('M8 -17L17 -27L14 -15Z M-16 -29L-5 -17L-11 -11Z',deep);
 path('M-14 -24L-8 -17L-11 -14Z M12 -18L15 -22L14 -16Z','#5291ce');
 path('M-17 -28L-9 -16L-13 -20L-10 -13L-16 -14L-12 -18Z M-8 -19L-2 -17L-5 -21L5 -18L2 -17L14 -24L11 -16L16 -12L8 -13L13 -9L1 -12L3 -8L-6 -11Z',snow);
 path('M-25 -4L-12 -9L-14 -5L-4 -10L-9 0L-4 -1L-13 8L-10 1L-25 6L-16 -2Z',grad(-10,6,snow,fr,'#3079bc'));
 incise('M-24 -4L-14 -8L-17 -4L-7 -7M-25 6L-13 0L-17 4M-17 13L-9 8L-15 18M-11 19L0 10',snow,1.1);
 path('M-20 10L-12 8L-17 17L-7 10L-10 7L-4 2L4 10L-4 15L-5 12L-11 16L-8 10Z',deep);
 p('M-1 -10L10 -8L23 -5L15 5L7 2L3 2Z',deep,1.02);
 path('M2 -8Q12 -4 19 -4Q12 5 6 -2Z',fr);
 path('M9 -5L13 -4L12 -.2Z','#104668');
 halo(12,-2,8,'#37dafa78');glint(10,-3.4,1.31,'#fff');
 incise('M3 -12L11 -9L18 -8M-1 -9L9 -6M17 -7L19 -7','#dffbff',1);
 path('M12 3L7 2L2 -2L-6 0L2 3L-4 6L7 8L2 12L5 16L12 11Z','#d7f8ff');
 path('M-8 6L-1 6L5 9L2 6L11 9L6 13Z','#65b9ea');
 incise('M-12 9L-4 5L-.5 7M-6 3L-1 4',snow,.88);
 p('M12 9L20 3L34 3L32 10L24 14L15 14L8 10Z','#14213d',1);
 path('M13 11L22 13L31 10L29 13L22 15L13 14Z','#b6e5fa');
 path('M15 7L20 8L17 14Z M23 8L26 7L24 11Z',snow);
 p('M12 7L21 -3Q25 -5 34 -2L36 3L30 7L18 8Z',grad(-4,9,'#f6ffff','#cdf3ff','#609adc'),1.18);
 path('M28 -3Q34 -4 38 -.6L36 4L32 5L28 1Z',grad(-4,5,'#345477','#07172f','#030c1c'),ink,1);
 incise('M30 -1L34 -1',fr,.75);
 for(const [x,y] of [[23,2],[20,4],[25,5]])fleck(x,y,.74,mid);
 path('M-12 13L-6 18L3 10L1 17L-2 22Z','#1277bb',deep,.94);
 gemInlay(-5,14,4.4,'#52d9ff');glint(-6,12,1.15,ice)
}
function shieldPage(){
 const gold='#ffda78',plate='#ffc451',deep='#121431',hot='#fff6a4';
 const p=(d,f,w=1.66)=>path(d,f,ink,w);
 p('M-15 -22L15 -18L22 11L18 17L26 21L25 25L11 24L6 18L-7 16L-13 24L-25 23L-16 6Z',grad(-22,25,'#b84737','#273048','#0c112c'));
 p('M-20 -25Q-12 -40 5 -36L-3 -40Q9 -41 19 -30L5 -28L-17 -18Z',grad(-41,-19,'#ff9f52','#b92131','#591732'),1.6);
 incise('M-12 -31Q-3 -36 8 -34L5 -36L10 -35','#ffbe5e',.96);
 path('M-3 8L7 5L20 3L20 9L9 12L-3 11Z M-3 13L10 14L18 10L17 15L12 17L-3 16Z',grad(4,18,plate,'#77412a','#e7a040'),ink,1);
 path('M8 17L16 14L19 19L14 21Z M11 22L21 19L24 23Z','#a6652c',gold,.7);
 p('M-16 -2L-22 -16L-16 -28L-21 -34L2 -32Q20 -32 23 -14L7 -13L8 0L1 6L-4 -10L-9 -7L-9 4Z',enamel(-17,-10,20,-22,'#874028','#ffb334','#ffed9b','#c57924','#ffbf3c'));
 path('M-18 -18L-16 -26L-14 -25L-11 -16L-7 -12L-9 -7Z M-4 -12L1 -11L2 4Z','#af5825');
 incise('M-16 -28L-9 -30Q8 -32 16 -25M-15 -20Q1 -26 18 -21M-13 -16Q0 -20 19 -18',hot,1.21);
 incise('M-17 -21Q0 -28 15 -24M4 -15L2 1M-10 -18L-6 -16','#9e5521',.86);
 path('M6 -13L22 -14L18 -4L9 -1Z','#16142c',ink,1.19);
 path('M8 -10L19 -12L13 -6L10 -6Z',plate);
 halo(14,-9,8,'#ffc02db4');glint(13,-9,1.03,ice);
 path('M9 -3L17 -5L20 -8L22 -3L10 2Z',grad(-8,2,hot,'#9a481d'),ink,1.14);
 incise('M11 -.3L13 -3M16 -2L18 -5',deep,.98);
 for(const x of [-11,-5,2,9,16])rivet(x,-15-Math.sin((x+11)*.08)*1.36,1.07);
 path('M-16 -28L-8 -23L-12 -14L-19 -17Z','#a95129',gold,1);gemInlay(-13,-21,3.5,'#e64a24');
 const board='M-33 0L-16 -12L1 -1Q4 19 -15 28Q-33 19 -33 0Z';
 p(board,enamel(-32,3,0,9,'#ffeb8f','#b85f27','#ffdb6b','#9c4726'),1.87);
 path('M-30 2L-16 -8L-2 .2Q-4 16 -15 24Q-28 16 -30 2Z',grad(-8,22,'#313753','#101637','#471c2b'),ink,1.09);
 incise('M-28 2L-16 -6L-5 2L-9 14L-15 21L-23 13Z',gold,.83);
 path('M-15 -5L-12 4L-4 2L-11 10L-15 20L-19 10L-28 3L-18 5Z',grad(-5,20,hot,'#e08b37','#ecbf52'));
 gemInlay(-15.4,6.8,6.15,'#ffae27');glint(-16,5,1.63,ice);
 for(const [x,y] of [[-29,.5],[-15,-9],[-2,1],[-5,12],[-15,25],[-26,14]])rivet(x,y,1.14)
}

// Small inlays echo the material of each region's guardian.
function polishLocal(n){
 const moss='#198577',steel='#142849',satin='#ffe89d',ruby='#6f2756',warm='#ca6a2f',sky='#a0fdff';
 switch(n){
 case 0:
   pairArt(()=>{
     path('M2 19L13 9L20 6L20 14L16 11L16 19L10 17L1 26Z',grad(6,27,'#5dd98d','#177c69','#0b3347'),ink,1);
     incise('M3 19L9 15L8 19L16 13M6 17L4 22','#97ffd5',.96);
     path('M1 -6L6 -14L16 -18L21 -14L17 -13L6 -9L5 -5Z',grad(-20,-5,'#fff9a9','#fa9d3a','#903e28'));
     incise('M6 -14L16 -19L20 -15M4 -6L18 -15M9 5L15 1L12 6','#fffbc8',.95);
     incise('M18 -9L16 -4L13 -7L10 -4M3 9L7 3L12 3','#479b72',.82);
     path('M4 -2L16 -7L11 -2L7 -1Z','#c4ffb1');
     rivet(16,-15,1.36);fleck(14,-4,.85,ice);glint(11,-3,1.22,ice);
     incise('M3 1L2 8L0 12','#ef8b38',1.02)
   });
   path('M-4 0L0 -4L4 0L0 10Z',grad(-3,10,'#fff4a1','#c77d26','#75401b'),'#40241e',.96);
   incise('M-1 0L0 6L2 -.5',satin,.82);glint(-1,-13,1.53,ice);break;
 case 1:
   path('M-22 -10Q-15 -17 -8 -15L-2 -23L0 -19L9 -22L6 -17L18 -15L22 -10L12 -12L7 -8L-5 -13L-13 -10Z',grad(-23,-7,'#93f398','#40c28c','#0d604f'));
   incise('M-18 -11L-13 -14L-4 -14L1 -20M7 -11L11 -14L18 -13M5 -19L9 -26L9 -21',moss,.95);
   incise('M-19 -14Q-13 -21 -5 -21M-8 -16L-3 -18M10 -19L17 -16','#ecfdb9',.97);
   fleck(-11,-17,1.51,ice);fleck(15,-14,.98,satin);
   gemInlay(3,-14,3.7,'#feb43e');glint(3,-15,1.13,'#fff5b7');
   incise('M-14 2Q-1 10 14 2M-11 -8Q-7 -11 -3 -8M5 -9L11 -8','#4c6858',.75);
   glint(-8,-5,1.23,ice);glint(8,-5,1.23,ice);break;
 case 2:
   pairArt(()=>{
     path('M1 -14Q3 -24 11 -18L9 -12L6 -14L3 -10Z',grad(-20,-9,satin,'#d4387b','#711953'),ruby,1);
     incise('M4 -22Q6 -29 12 -31M4 -16L9 -17L7 -14M2 10L8 5L4 12',satin,.89);
     incise('M2 0L7 3L10 0M2 5L5 4M1 19L5 15','#ef8ed1',.82);
     path('M2 20L5 18L1 24Z','#ffba81');
     fleck(8,-7,1.1,'#ee7cac');glint(5,-5,1.21,ice);glint(14,-32,.83,ice)
   });
   gemInlay(0,-15,4.54,'#f552b5');gemInlay(0,13,3.65,'#fd97b8');break;
 case 3:
   path('M-9 -12Q-6 -23 2 -34Q-2 -24 1 -18L5 -24L8 -13L2 -9Z',grad(-35,-10,'#fff596','#ffbbb1','#d72d55'));
   incise('M0 -12L-2 -22L-5 -16M3 -13L6 -18M0 -31L-4 -24','#fff0c0',.97);
   pairArt(()=>{
     path('M1 8L12 -1L21 -6L15 2L11 11L4 14Z',grad(-6,13,'#ffeff2','#ff92a4','#d24b74'),ruby,.87);
     path('M5 12L21 -2L16 6L17 4L16 9L11 13Z','#c72e61');
     incise('M1 11L10 5L17 -2M6 13L15 9M7 18L12 17L18 14','#ffdda4',.88);
     path('M4 17Q15 18 21 13L17 18L8 23Z','#146867');
     incise('M5 17L17 16M8 20L15 18','#79e7ad',.89);
     incise('M3 -8Q13 -10 20 -13L16 -8L14 -9M6 1L13 -3',satin,.85);
     glint(8,-1,1.43,ice);fleck(13,7,1.24,'#ffd9bb');fleck(11,9,.72,ice)
   });
   gemInlay(0,15,5.65,'#ff4c91');glint(0,-11,1.74,'#ffdf88');break;
 case 5:
   pairArt(()=>{
     path('M4 -22L15 -12L6 -6L8 -4L16 -10L19 -3L15 5L9 6L5 12L10 12L16 7L13 15L6 19L5 23L15 20Q27 6 13 -14Z',grad(-22,19,'#f76616','#932039','#331536','#7e2037'),ink,.95);
     path('M18 -4L12 1L14 4L10 6L16 5L20 1Z M14 11L8 15L12 14L7 19L16 14Z','#bc3525');
     incise('M8 -18L17 -10L13 -2L16 1L9 7L11 8L5 12L4 19L9 14L12 14L17 9','#ff7c19',1.7);
     incise('M7 -15L15 -10L10 -5M13 5L6 9L3 14M17 9L13 13L12 12',satin,.93);
     fleck(16,7,1.25,'#ffbf41');fleck(13,16,.86,satin);glint(13,-6,1.13,'#fff4ac')
   });
   halo(0,1,13,'#ff872a6e');gemInlay(0,0,6.24,'#ff691c');glint(-1,0,1.69,ice);break;
 case 7:
   path('M-39 13L-9 6L-14 10L-6 8L-9 13L-29 19L-20 14Z M-33 0L-7 -2L-17 3Z',grad(-1,19,sky,'#487abd','#172753'));
   path('M-11 -2L5 -15L15 -6L6 -8L9 -5L3 -5L-1 -2L-7 0Z','#28548c');
   path('M-3 -26L15 -21L12 -29Q27 -23 27 -12L23 -15L21 -13L13 -18L15 -16L7 -17Z',grad(-27,-12,'#ffffff','#b5edff','#509ad9'));
   incise('M-1 -26L12 -21L11 -24L20 -19M14 -28L21 -23L20 -25L24 -20',ice,1.17);
   path('M11 -12L24 -10L20 -4Z',sky);glint(19,-9,1.52,ice);
   path('M25 -7Q35 -7 41 2L28 -.5L25 -3Z',grad(-7,1,satin,'#ffb342','#a13b25'),'#70322b',.75);
   incise('M26 -3L37 -1L41 2','#7c342a',.92);
   incise('M-31 12L-14 10M-25 18L-18 16M-8 -1L0 -6L-1 -3L11 -8L6 -4M-8 10L3 5M10 9L22 2L15 11',ice,.93);
   path('M-10 15L0 10L-3 14L5 11L6 16L1 18Z','#99e7f8');
   path('M12 16L17 12L24 3L30 6L24 10L25 12Z',grad(5,16,'#d6faff','#2c75c1'));
   incise('M16 17L22 10L19 15L26 10M-7 17L2 19',sky,1);
   gemInlay(5,12,4.76,'#81eaff');glint(3,11,1.32,ice);break;
 case 8:
   path('M-28 -22L-19 -21L-23 -18L-20 -15Z M-18 -30L-6 -25L-14 -23Z M2 -28L5 -31L9 -24L5 -25Z','#fe9272');
   incise('M-21 -11Q-17 -20 -7 -22M-22 -19L-21 -15M-13 -25L-9 -24M0 -24L7 -22',satin,.92);
   for(let i=0;i<15;i++){
     pen.save();pen.translate(-1,-2);pen.rotate(TAU*i/15);
     path('M-2 -22L0 -21L1 -18L0 -16Z',i%2?'#fff5ba':'#63347799');
     incise('M-3 -21L-2 -18L1 -16','#fff3e9a3',.86);pen.restore()
   }
   incise('M7 -18Q17 -15 19 -6M-16 -3Q-15 11 0 12M-5 -7Q4 -13 10 -7M8 2L6 6','#7d377fa8',1.6);
   incise('M-20 -2Q-19 14 -7 15M1 -13Q14 -14 16 -1M-9 -5Q-10 6 0 6','#fff8b8',1.22);
   fleck(.9,-1.7,4.82,'#6d4584');fleck(1,-2,3.46,grad(-6,2,ice,'#f79ed7','#8064b9'));glint(.1,-3.5,1.17,ice);
   path('M-12 20L3 21L14 16L22 14L28 14L32 16Q9 24 -12 20Z','#64dfcb');
   incise('M10 19L22 16L29 16M28 4L32 5L29 7',sky,.81);glint(25,3,.98,ice);break;
 case 9:
   pairArt(()=>{
     path('M2 -26Q23 -19 20 -4L16 -2Q15 -18 2 -26Z','#6959bd9a');
     path('M9 -22Q28 -16 30 3L25 -3L22 -3Q23 -10 9 -22Z','#eaffff98');
     incise('M5 -26Q23 -17 19 -3M10 -24Q26 -14 27 1M2 -24L6 -20L8 -11L6 -6',sky,.95);
     path('M5 -5L11 -8L18 -5L24 -4L28 -1L27 1L23 0L20 2Z','#206bba94');
     incise('M27 1L22 -1L17 2L13 -2L8 0','#ffbeef',1.02);
     for(const [x,y,r] of [[15,-14,1.42],[12,-11,.85],[24,-7,1.24],[26,-3,.71],[4,-20,.8],[10,-23,1.15]]){fleck(x,y,r,'#fbf2ff');fleck(x+.25,y+.31,r*.55,'#95e8f7')}
     glint(7,4,1.12,ice)
   });
   incise('M-22 2Q-5 -7 22 2','#d0fff5',1.22);
   gemInlay(0,-10,4.65,'#ec82e7');glint(-.2,-11,1.02,ice);break;
 case 11:
   path('M-7 -1L-4 2L-4 17L-1 30L-6 19Z',grad(0,25,ice,'#638ecf','#1c4572'));
   path('M1 5L5 -1L4 17L1 25Z',grad(0,27,'#0e2a4d','#185f9d','#57d5fd'));
   incise('M-6 4L-6 18L-1 32M0 3L0 29L4 17',sky,.87);
   path('M0 4L3 9L0 16L-3 9Z',steel,gold,.94);
   glint(0,9,1.19,sky);incise('M-3 -31L0 -36L3 -31L0 -29Z',warm,.98);
   for(const y of [-29,-25,-21]){pen.save();pen.translate(0,y);incise('M-3 -1L3 1','#54303a',1.65);incise('M-2.5 .3L2 1.9',gold,.67);pen.restore()}
   pairArt(()=>{
     path('M6 -13L20 -18L17 -12L14 -14L9 -10Z',grad(-19,-10,satin,'#c56622'),'#8e3928',.8);
     incise('M3 -4L7 -8L17 -11M11 -15L17 -17','#fff7b8',1);
     rivet(14,-13,1.44)
   });
   gemInlay(0,-12,7.32,'#ff7a2a');glint(-1,-14,1.6,ice);break;
 case 12:
   pairArt(()=>{
     path('M1 -18Q15 -18 17 -8L19 5L12 5L15 1L9 1L12 -3L8 -6Z',grad(-20,6,'#a2ffb2','#209376','#126164','#0d2b44'),'#083842',.78);
     incise('M3 -16Q15 -9 14 0L18 4M6 -14L15 -12M8 -10L16 -8M10 -6L17 -4','#91f7be',.83);
     path('M4 9Q10 3 23 6L25 11L14 11L17 9L11 9L5 13Z',grad(6,13,'#fffba7','#bf7527','#733323'),'#602f26',.67);
     incise('M5 5L8 7L15 5M5 11L12 7L20 7M5 13L18 10L23 11','#ffe690',.89);
     for(let j=0;j<3;j++)rivet(9+j*5,9.6-j*.18,1.28);
     glint(12,-11,.95,ice)
   });
   oval(0,16,22,2.48,null,'#4ba494',.92);incise('M-19 17Q-6 19 0 18','#74edd2',.87);
   path('M-4 -18L0 -25L4 -18L0 -12Z',satin,'#623826',1);gemInlay(0,-18,3,'#47e2aa');
   gemInlay(0,-1,7.45,'#66faba');glint(-1,-2,1.65,ice);break;
 case 13:
   pairArt(()=>{
     const wood='M-22 -9L-17 -10L-1 -20L-8 -10L-13 -4L-10 3L-4 4L-1 11L-17 16L-25 13Z';
     path(wood,grad(-20,17,'#ffd579','#cc6332','#773237','#522039'),'#562630',.88);
     engrave(wood,()=>{
       for(let i=0;i<7;i++){
         pen.save();pen.translate(-17,-12+4*i);pen.rotate(-.25);
         incise(i%2?'M-11 0Q-6 -2 -2 .4T9 .9L20 1':'M-15 0Q-8 1 2 -1T16 0',i%2?'#ffb45991':'#542030',1);
         pen.restore()
       }
       oval(-15,7,5,3,null,'#ffb055',.67);oval(-15,7,3,1.8,null,'#763628',.6)
     });
     path('M-31 -13L-22 -9L-25 13L-34 9Z',enamel(-34,0,-22,4,'#00847a','#53e4a8','#145b58','#072e42'),ink,1.17);
     incise('M-28 -9L-25 -7L-27 5L-30 9M-32 7L-30 -7','#9affc1',.9);
     path('M-31 0L-28 -4L-26 0L-29 4Z','#ffe485',ink,.85);
     incise('M-22 -9L-25 13L-17 16L-5 12M-31 -15L-20 -11M-19 -9L-5 -17',satin,.97);
     rivet(-18,7,2);rivet(-19,-6,1.36);
     path('M-14 -7L-9 -9L-12 -2Z','#aaffde')
   });
   gemInlay(0,-3,9.34,'#40d49b');glint(0,-5,1.64,ice);break;
 case 14:
   oval(0,0,21,21,null,'#f0d5ff',.91);
   for(let j=0;j<4;j++){
     pen.rotate(TAU/4);
     path('M-14 -12L-7 -15L-8 -8L-15 -6Z',grad(-17,-6,'#372864','#7157cd'),'#241648',.94);
     incise('M-15 -10L-10 -15L-7 -12M-10 -7L-7 -10','#b298f8',.93);
     path('M-2 -15L0 -21L4 -7L14 -3L6 -1L0 -7Z',grad(-18,-2,'#fff7e8','#a998ff','#5849bc'),'#352a84',.72);
     incise('M0 -18L0 -11L6 -4M-8 -4L-4 -7L-2 -14','#fff4c9',.91);
     fleck(9,-10,1.1,sky)
   }
   gemInlay(0,0,7.96,'#c581ff');glint(-2,-2,2,ice);glint(-12,-12,1.23,ice);break;
 case 15:
   incise('M6 -20Q-16 10 18 17M-3 -23Q-26 -21 -24 5M-21 12Q-10 27 12 20','#ffdd90',1.12);
   path('M-17 10Q-16 -1 -8 -12Q-13 1 -9 6L-8 1Q-5 11 4 15Q-10 14 -17 10Z',grad(-16,16,ice,'#61d9ff','#2062b4'));
   incise('M-20 3L-13 12L-4 17L-9 13M-14 -7L-5 -19L-2 -15','#bfebff',.99);
   for(const [x,y,r] of [[-18,-5,1.7],[-13,9,1.1],[-9,-14,1.7],[-7,17,.91]]){
     fleck(x,y,r,'#5c85bd');fleck(x-.45,y+.71,r*.66,'#95defd')
   }
   incise('M5 -14L15 -16L18 -12M8 8L17 11L18 7M-1 -5L3 0L2 4','#736caf',.76);
   glint(5,-14,1.12,ice);glint(19,7,.97,'#fff2c0');glint(-16,-12,1.44,ice);
   gemInlay(11,-4,6.19,'#b488ff');glint(10,-5,1.42,ice);break;
 case 16:
   oval(0,0,21,21,grad(-20,20,'#cc521d','#56112c','#982920'),satin,1.14);
   for(let i=0;i<12;i++){
     pen.rotate(TAU/12);
     path('M-2 -19L0 -22L3 -17L1 -12Z',grad(-21,-12,'#ffbd4a','#fa7520','#82172c'),ink,.66);
     incise('M0 -21L1 -16L1 -14','#fff6ac',.66);fleck(4,-18,.98,satin)
   }
   oval(0,0,13.8,13.8,grad(-14,14,'#ffda68','#fe791c','#7d1830'),'#591124',1.1);
   path('M0 -16L5 -6L12 -10L8 -3L16 0L7 4L9 10L4 8L0 16L-5 7L-11 11L-8 3L-16 0L-7 -4L-10 -11L-4 -7Z','#ffeb82','#e35521',1);
   gemInlay(0,0,7.5,'#fc6328','#fff7a3');halo(0,0,17,'#ffcd13a9');glint(-1,-2,2.5,ice);break;
 case 17:
   for(let j=0;j<4;j++){
     pen.rotate(TAU/4);
     path('M6 -20L16 -15L12 -10L5 -12Z',grad(-22,-10,'#784e35','#162849'),gold,.72);
     incise('M7 -17L12 -14L9 -14Z M1 -14L4 -10L6 -11 M11 -9L13 -6L19 -7','#ebac64',.91);
     rivet(17,-8,1.33)
   }
   oval(0,0,12,12,null,'#e2aa65',.88);oval(0,0,9.44,9.44,'#222348','#a66328',1);
   path('M-15 16L-4 -3L15 -17L4 4Z',grad(-17,16,'#fff7c0','#fda942','#98481e'),ink,1.2);
   path('M-14 15L0 0L14 -16L4 3Z','#af4e25');
   incise('M-12 12L-1 0L12 -13','#ffed9b',.85);
   gemInlay(0,0,3.9,'#fe8f2d');glint(-.3,-.8,1.07,ice)
 }
}

function mistBat(){
  pairArt(()=>{
    path('M9 -12L18 -22L14 -9L14 -14Z',grad(-22,-8,'#fff1af','#ff8dca','#7b2a7a'));
    path('M7 -14L11 -19L11 -15L16 -19L14 -11Z','#a159b1');
    incise('M10 -12L12 -16L13 -14L17 -20M8 -12L13 -10L15 -6','#ffcbdd',.73);
    fleck(13,-10,1,'#ffefaa')
  });
  path('M-15 -6L-7 -12L1 -8L1 -6L-5 -10Z M5 -8L11 -10L16 -5L11 -7Z','#8e78dd');
  incise('M-16 5L-12 8L-9 9M-10 -4L-5 -6L0 -4M6 -4L12 -6M14 8L11 10','#b28ae7',.75);
  incise('M-8 10L-6 12M-7 9L-4 11M10 11L12 9','#f28be1',.71);
  path('M-1 7L6 7L8 6L6 10L3 11Z','#b73161');
  path('M-.2 7L2.9 8L2 11Z M4.8 8L8 7L6.3 11Z','#fff6c7');
  gemInlay(3,-9,3.27,'#c185ef');glint(3,-10,.94,ice);
  glint(-4,-1,1,ice);glint(11,.45,.82,ice)
}
function sorbetJelly(){
  pairArt(()=>{
    path('M2 -19Q12 -18 16 -5L10 -8Q10 -12 2 -19Z','#fff2cd84');
    incise('M1 -20Q8 -16 9 -6M11 -16Q16 -12 18 -6M4 -13L4 -9','#ffe5cd',.74);
    incise('M4 -3L8 -.75L11 -2L14 -2L19 .9','#ff9395',.87);
    for(const [x,y,d] of [[9,-12,1],[14,-10,1.42],[18,-4,.97],[11,-6,.72]]){
      fleck(x,y,d,'#fcffdf');fleck(x+.2,y+.2,d*.53,'#ff91ab')
    }
    glint(12,-11,.92,ice);
    incise('M10 10L14 8M9 12L12 11','#ffad95',.89)
  });
  gemInlay(2,-7,4.12,'#ff797b');glint(2,-8,1.07,ice);glint(-4,5,1.17,ice);
  incise('M-6 13Q1 15 6 13','#ffdab8',.91)
}
function wispRose(){
  for(let j=0;j<4;j++){
    pen.rotate(TAU/4);
    path('M0 -39Q17 -21 7 -5L0 0L-7 -11Z',grad(-39,0,'#fffbab','#56efbd','#1ba79f','#0b2c5a'),ink,1.7);
    path('M0 -35Q2 -18 7 -9L2 -14L1 -9L-3 -12Z',grad(-35,-9,ice,'#2eb9a8','#154065'));
    incise('M0 -35L-1 -17L-3 -21M2 -30L6 -20L4 -22M-2 -12L2 -16L6 -12','#e9ffcc',.85);
    path('M2 -28L5 -22L3 -20L1 -23Z','#136f79');fleck(3.3,-22,1,ice);
    glint(.4,-29,1.05,ice)
  }
}
function scarabCarving(){
  const metal='M-34 5 Q-33 -22 -12 -24 Q7 -29 23 -7 L17 16 Q-19 25 -34 5Z';
  engrave(metal,()=>{
    path('M-32 0Q-32 -19 -11 -22Q-24 -16 -21 -2L-26 5Z M-10 -22L1 -24L-5 -19L-10 -2L-12 -14Z','#8ae9ed70');
    incise('M-34 3Q-20 18 -3 16L4 12M-29 2Q-26 -17 -12 -20L-17 -11L-20 -4L-18 3L-14 8','#81f3ea',.8);
    path('M-29 4L-20 -6L-14 6L-19 12Z',grad(-8,13,'#356885','#193867','#141831'),'#11243b',1.14);
    incise('M-27 4L-20 -4L-16 6L-19 9Z M-21 11L-10 14L-7 13','#ffcb75',.92);
    facets(78,-33,-23,27,41,48,'#ceffffa9',.45);
    gemInlay(-20,3,3.8,'#40e6e4')
  });
  path('M-5 -16L1 -12L5 1L1 7L-3 6L-3 12L-7 0Z',enamel(-8,-15,1,2,'#c5fbff','#4598ad','#152844'),ink,.84);
  incise('M-4 -12L-2 2L1 6M-7 -3L-3 8L-2 11M7 -11L15 -11L21 -5L29 -9','#7eefd7',.88);
  path('M24 -7Q38 -12 42 -23L40 -12L34 -7L28 -4Z',grad(-23,-6,ice,'#ffd462','#b85521'));
  incise('M32 -11L35 -6M36 -14L39 -10M40 -18L42 -16','#733c27',.83);
  incise('M32 -10L34 -7M37 -14L39 -11M24 -8Q37 -12 41 -21','#fff8c7',.72);
  incise('M4 -6L12 -.3L17 -2L22 1L29 -4M11 13L18 17L23 16',gold,.9);
  path('M9 3Q20 5 25 2L27 4L21 6L11 6Z','#2e2854');
  gemInlay(13,-7,3.82,'#f89838');glint(15,6,1.23,ice);glint(28,5,.89,ice)
}
