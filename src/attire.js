// Local coordinates follow the runner's head, boots and cloak. Reuse static
// armour, but keep fabric, charms, eyes and fox fire on the animation clock.
function pairArt(fn){
 for(const side of [-1,1]){pen.save();pen.scale(side,1);fn(side);pen.restore()}
}
function ninjaTies(t,moving){
 // The red knot on the head overlaps both ribbon roots even at full tilt.
 // Trace both sides of each fold on the existing fabric surface.
 const length=moving?68:47,mid=length*.51;
 pen.save();pen.translate(-20,-59);
 for(const sign of [-1,1]){
   const phase=t*6+sign;
   const root=sign*1.3,bend=sign*5.8+Math.sin(phase)*3.4;
   const tip=sign*9+Math.cos(t*5+sign)*6,curl=Math.cos(phase)*4;
   const edge=(d,cut)=>{
     pen.moveTo(0,root+d);
     pen.bezierCurveTo(-10,root+d,-mid*.58,bend-curl+d,-mid,bend+d);
     pen.bezierCurveTo(-mid*1.42,bend+curl+d,8-length,tip+d,cut-length,tip+d)
   };
   pen.beginPath();edge(-2.8,0);
   pen.lineTo(7-length,tip+.3);pen.lineTo(3-length,tip+2.6);
   pen.bezierCurveTo(10-length,tip+2.6,-mid*1.42,bend+curl+2.8,-mid,bend+2.8);
   pen.bezierCurveTo(-mid*.58,bend-curl+2.8,-10,root+2.8,0,root+2.8);
   pen.closePath();pen.fillStyle=sign<0?'#a72651':'#ff405e';pen.fill();
   pen.strokeStyle=ink;pen.lineWidth=1.4;pen.stroke();
   pen.beginPath();edge(-1.65,4);
   pen.strokeStyle=sign<0?'#fd738c':'#ffb688';pen.lineWidth=.85;pen.stroke()
 }
 pen.restore()
}
function foxTails(t,moving){
 for(const n of [2,-1,1,0]){
   pen.save();pen.translate(-9,-15);
   pen.rotate((moving?.02:.11)+n*(moving?.27:.45)+.10*Math.sin(t*3.6+n));
   pen.scale(.93-.06*Math.abs(n),.86);
   printPart('tail',()=>{
   path('M6 -4 C-19 19 -56 9 -49 -19 Q-48 -26 -60 -33 Q-45 -34 -37 -25 C-16 -25 -12 -8 6 -4Z',
     grad(-31,6,'#ffde75','#ff8532','#d52e24','#791532'),ink,1.9);
   path('M-59 -32 Q-41 -34 -34 -21 L-30 -17 L-38 -19 L-32 -10 L-41 -14 L-43 -4 Q-50 -8 -48 -20 Q-48 -25 -59 -32Z','#fff2cd');
   path('M-45 -9 Q-44 3 -21 4 M-33 -21 Q-24 -21 -17 -13',null,'#ffce55',1.3);
   path('M-46 -7Q-41 4 -11 -3L-30 0L-26 -3Z','#fff6b3');
   path('M-52 -29Q-40 -28 -37 -18L-45 -23Z','#fff');
   },-64,-40,76,58,3);
   pen.restore()
 }
}
function dressBody(id,t,moving){
 const dark='#0a1225',line='#ffda89';
 if(!id){
   path('M-22 -13 L-16 -23 L-12 -12 L-9 -17 L-4 -9 M2 -10 L6 -19 L10 -12 L13 -15 L17 -12',null,'#75efe0',1.2);
   glint(-12,-14,1.48,'#fff5b0');glint(8,-15,1.28,'#fff5b0');
   path('M-15 -28 Q-6 -18 9 -23',null,line,1.3);
   pen.save();pen.translate(-16,-23);pen.rotate(Math.sin(5*t)*.17+(moving?.42:0));
   path('M0 -2 L1 9 M-4 7 L5 7',null,'#493242',2.4);
   path('M-5 7 L0 4 L5 7 L4 14 L0 17 L-4 14Z',grad(5,16,'#ffffcc','#ffb837','#bc4518'),dark,1.3);
   halo(0,10,12,'#ffb73bb8');glint(0,10,1.7,'#ffffdc');pen.restore();
 }else{
   printPart('coat'+id,()=>tailor(id),-34,-47,64,52,3);
   pen.save();pen.translate(-13,-30);pen.rotate((moving?.58:.12)+Math.sin(6*t)*.09);
   printPart('arm'+id,()=>{
     if(id===6){
       for(let j=0;j<3;j++){
         pen.save();pen.translate(0,j*5);
         path('M-9 -4L6 -3L8 4L-11 3Z',grad(-4,4,'#ff9050','#b52232','#5d1326'),dark,1.4);
         path('M-9 2L7 3',null,line,.8);rivet(-6,-1);rivet(3,0);pen.restore()
       }
     }else if(id===5){
       path('M-6 -4L5 -1L4 11L-6 13L-9 5Z',grad(-4,13,'#708db9','#2f365f','#130f2b'),dark,1.6);
       path('M-7 3L3 8M-6 7L3 11M-5 10L4 3',null,'#969eba',1.3);
       rivet(-3,0);
       path('M-6 12L-13 23L-4 18L-2 22L1 12Z','#bae6fc',dark,1.2)
     }else{
       path('M-4 -4L8 -2L7 14L-9 18L-12 4Z',grad(-4,18,'#ffffe1','#fed5a0','#ff8642'),dark,1.7);
       path('M-11 9L-5 14L5 9L6 13L-8 17Z M-2 2L1 8L-5 9Z','#c71c29')
     }
   },-16,-8,28,34,3);
   pen.restore();
   if(id===3)foxWisp(30+2*Math.sin(t*3.7),-24+Math.cos(t*4)*4,.2*Math.cos(6*t),.65)
 }
}
function tailor(id){
 const P=(s,f,line=ink,w=1.65)=>path(s,f,line,w);
 if(id===5){
   P('M-16 -37Q-26 -12 -29 -7L-15 -11L-12 -4L-2 -13L16 -8L15 -34Z',grad(-37,-4,'#4e6090','#182045','#121022'));
   P('M-11 -31L11 -17M10 -32L-6 -16',null,'#8ca9dc',3.1);
   P('M-10 -31L12 -17M10 -32L-6 -16',null,'#354379',1);
   P('M-18 -24L17 -22L16 -16L-15 -17Z','#b6154b');
   P('M-13 -22L16 -20M-18 -12L-15 -16',null,'#ff7187',1);
   gemInlay(1,-20,3.4,'#d0bdff','#bbcbfe');
   P('M-19 -40L18 -38L14 -29L-2 -25L-19 -31Z',grad(-40,-25,'#ff8d74','#df1747','#630e36'));
   P('M-17 -33L-4 -28L11 -32',null,'#ff636d',1)
 }else if(id===6){
   P('M-17 -40H16L20 -12L10 -5H-14L-24 -11Z','#44152a');
   for(let j=0;j<3;j++){
     pen.save();pen.translate(-2,-34+j*8);
     P('M-14 -3L16 -3L21 6L1 9L-20 5Z',grad(-3,8,'#ff8755','#b92b32','#48182c'));
     P('M-19 4L0 7L19 4',null,'#ffd575',1);
     for(let x of [-10,-5,7,13])rivet(x,2,1.3);
     pen.restore()
   }
   P('M-17 -22L17 -23L16 -18H-16Z','#1d1b32');
   oval(3,-21,5,5,'#4e1921',gold,1.2);gemInlay(3,-21,2.8,'#f75536')
 }else{
   P('M-15 -39L16 -38L19 -10L7 -5L-5 -11L-19 -6Z',grad(-37,-6,'#fffef1','#ffe0ad','#c6382b'));
   P('M-13 -34L11 -17M12 -34L-2 -18',null,'#a32030',3.3);
   P('M-15 -23L17 -23L15 -15H-16Z','#941934');
   P('M-16 -20H15M-8 -11L6 -7L14 -11',null,gold,1);
   gemInlay(3,-19,4,'#ff7736');
   P('M-16 -34Q0 -20 15 -34',null,'#cd4026',1.5);
   for(let j=0;j<6;j++)rivet(-10+j*4,-30+2.4*Math.sin(j*.65),1.5)
 }
}
const headpiece=(()=>{
 const cache=new Map(),night='#080d20',cream='#ffdf8a';
 function band(){
   path('M-22 1 Q-32 -16 -25 -30 L-25 -42 L-12 -36 Q10 -42 21 -27 Q29 -15 19 0 L5 6Z',
     grad(-40,5,'#7185b1','#27315b','#12122d'),night,2);
   path('M-22 -5 Q-38 -10 -29 -22 L-21 -26 L-14 -13Z','#282049',night,1.7);
   path('M-18 -16 Q-9 -22 23 -20 L22 -6 L9 -4 L-12 -6Z',night);
   // Eye line, crest and plate share x=5. The knot wraps the back of the hood.
   path('M-22 -26 Q-28 -31 -31 -24 L-30 -19 Q-26 -15 -21 -18Z','#b51844',night,1.6);
   path('M-29 -24 Q-27 -26 -24 -25',null,'#ff897c',1);
   path('M-25 -27 Q-3 -35 22 -27 L24 -17 Q2 -20 -25 -16Z','#ba1837',night,1.6);
   path('M-24 -25 Q-6 -31 21 -25',null,'#ff8a74',1);
   path('M-6 -30 Q5 -31 15 -29 L17 -18 Q5 -19 -7 -18Z',grad(-30,-18,'#f5ffff','#778cab','#f5fbef'),night,1.4);
   path('M-1 -21 L4 -27 L8 -24 L11 -26 L8 -21Z',night);
   path('M-16 -6 L5 -10 L23 -5 L18 3 L6 7 L-16 2Z','#273454',night,1.4);
   path('M-13 -4 L5 -7 L19 -3 M-10 0 L5 -3 L13 0',null,'#56659a',1.3);
   path('M-25 -41Q-7 -45 8 -36L-4 -36L-8 -34L-19 -32Z',grad(-42,-32,'#bacaff','#455788'),ink,1.4);
   path('M-17 -37L-6 -39L-14 -35Z','#ccd9ff');
   path('M-22 -16L-15 -16L-18 -6L-12 1L-19 -1Z','#4f5682');
   path('M-11 -11L-2 -13L0 -11M8 -12L18 -15',null,'#8094ce',1.1);
   path('M-23 -24L-17 -21L-20 -19M-16 -26L-10 -23L-15 -20',null,'#ff8872',1);
   rivet(-3.5,-24,1.25);rivet(13.5,-24,1.25);
   path('M-12 -5L-2 -1L9 -3L17 0L9 3L1 2Z','#566190');
 }
 function helmet(){
   path('M-22 -19 L23 -19 L22 -1 L7 5 L-17 1Z',night,ink,1.7);
   pairArt(()=>{
     for(let j=0;j<3;j++){
       pen.save();pen.translate(1+j*2,j*7);
       path('M17 -20 L27 -21 L35 -12 L20 -10Z',grad(-22,-11,'#f77734','#a42123','#421326'),night,1.5);
       path('M21 -12 L33 -14',null,cream,1.2);pen.restore()
     }
   });
   path('M-30 -18 Q-26 -44 0 -45 Q25 -45 30 -18Z',grad(-45,-19,'#ff963b','#b51f22','#3e1825'),night,2.4);
   pairArt(()=>path('M5 -41 Q17 -39 19 -24 M13 -40 Q23 -35 26 -25',null,'#ffbb59',1.1));
   path('M-35 -21 Q-4 -32 35 -21 L20 -16 L2 -19 L-22 -16Z','#241023',cream,1.4);
   path('M-35 -55 Q-20 -32 0 -33 Q23 -32 35 -55 Q27 -30 4 -23 L1 -16 L-4 -24 Q-30 -31 -35 -55Z',grad(-53,-20,'#fff9c3','#f9c245','#d7731b'),night,1.8);
   path('M-6 -30 L1 -46 L8 -30 L1 -20Z','#ffdf73',night,1.3);
   oval(1,-31,3.4,4.2,'#dd351c');glint(1,-32,1.1,'#fffcc6');
   path('M-14 -6 L-5 -3 L5 -9 L16 -4 L22 -6 L16 4 L4 7 L-9 3Z','#982631',night,1.5);
   path('M-8 -3 L-4 2 L-1 -4 M11 -4 L14 1 L17 -4',cream);
   pairArt(()=>{
     for(let j=0;j<3;j++){rivet(25+j*2,-17+j*7,1.5);rivet(29+j*2,-16+j*7,1)}
     path('M6 -39Q20 -31 30 -45L19 -33Z','#fff4b0');
     path('M12 -17L22 -18L18 -16Z','#ffce72');
     path('M4 0L8 2L4 3',null,'#fc6c3d',.9)
   });
   path('M-24 -30Q-18 -40 -9 -40L-15 -37Z','#ffc87e');
   path('M-29 -21L-7 -25L0 -20L6 -25L24 -21L5 -22L0 -18L-6 -22Z','#fa5731');
   gemInlay(1,-31,4.5,'#fd5025');
 }
 function mask(){
   path('M-26 -49 Q-12 -46 -5 -36 L9 -36 Q19 -47 27 -49 L24 -21 Q34 -7 6 7 Q-20 3 -24 -15Z',
     grad(-49,8,'#fffcef','#fff1ca','#edac68'),'#6e1929',2);
   path('M-24 -45 L-13 -34 L-21 -21Z M25 -45 L22 -24 L15 -35Z','#dc382f');
   path('M-23 -25 L-8 -19 L-16 -26 L-1 -22 L-10 -32 L3 -26 L12 -32 L7 -21 L20 -28 L15 -18 L25 -23 L26 -15 L18 -12 L13 -17 L-3 -16 L-14 -12 L-23 -17Z','#bc2d28');
   path('M-17 -10 L-8 -9 L-13 -5 L-4 -7 M24 -11 L17 -9 L21 -6 L15 -7',null,'#da3a29',1.6);
   path('M1 -28 L5 -36 L10 -28 L5 -20Z','#ffc551','#99251b',1);glint(5,-28,1.5,'white');
   path('M1 -4 L10 -4 L6 0Z M-5 -2 L4 5 L-7 0Z M14 -1 L8 4 L16 0Z','#651828');
   pairArt(()=>{
     path('M-25 -46Q-21 -36 -22 -26L-18 -32L-19 -38Z','#ff8973');
     path('M-20 -23L-10 -19L-14 -20L-10 -17L-17 -19Z','#ffce6b');
     path('M-14 -31Q-5 -34 -3 -28L-6 -29Z','#fb7054');
     path('M-19 -15L-16 -13L-21 -14Z','#fff');
     rivet(-20,-11,1.3)
   });
   path('M-19 -29Q-5 -39 15 -34Q-4 -35 -19 -29Z','#fff');
   gemInlay(5,-28,3.8,'#ffa921','#be522a');
 }
 return (id,t,closed,moving)=>{
   if(!current(cache.get(id))){
     cache.set(id,layer(276,216,()=>{
       pen.scale(3,3);pen.translate(46,60);pen.lineJoin=pen.lineCap='round';
       if(id===5)band();else if(id===6)helmet();else mask()
     }));
   }
   paint(cache.get(id),-46,-60,92,72);
   pen.save();pen.translate(5,id===3?-12:-13);
   printPart('eyes'+id+!!closed,()=>spiritEyes(id,closed),-20,-10,40,20,4);
   pen.restore();
   if(id!==5){
     pen.save();pen.translate(id===3?-21:-29,id===3?-12:-2);
     pen.rotate((moving?.83:.14)+Math.sin(t*4.3)*.18);
     printPart('knot',silkKnot,-6,-3,12,27,4);pen.restore()
   }
 };
})();

// Milk frog. The pear-shaped head and belly share a single continuous
// silhouette and pivot. Only the expression, arms and cloth move on top.
function frogBoot(near){
 path('M-4 0H4L4 15H-4Z',grad(6,16,'#d37c21','#ffdc56','#cb6921'),ink,1.8);
 path('M-4 12Q-1 14 4 12C9 13 10 18 7 19Q2 20 -4 19Q-7 16 -4 12Z',
   grad(12,20,near?'#b1ad72':'#918754','#746d38','#41361e'),ink,1.8);
 incise('M3 15Q6 15 6 16M-2 15H0','#dfd591',.96);
 incise('M3 19L3 17M0 19V17','#443a20',.85)
}
function frogBody(){
 const body='M1 -82C11 -82 12 -74 13 -68C14 -60 17 -58 19 -51C22 -42 27 -32 26 -21C25 -10 17 -6 2 -6C-15 -6 -26 -10 -26 -23C-26 -35 -21 -44 -18 -53C-15 -61 -12 -62 -11 -71Q-10 -82 1 -82Z';
 path(body,enamel(-24,-39,24,-43,'#e29324','#ffc937','#ffe56b','#ffe97e','#ffdc42','#e59a27'),ink,2.1);
 engrave(body,()=>{
   // A soft cast shadow beneath the chin and a milk-coloured belly.
   pen.save();pen.translate(0,-61);pen.scale(1.4,.65);halo(0,0,13,'#cb611652');pen.restore();
   pen.save();pen.translate(1.8,-28);pen.scale(1,1.13);
   const g=pen.createRadialGradient(-3,-9,0,0,1,24);
   g.addColorStop(0,'#fffef3');g.addColorStop(.44,'#fff7d6');
   g.addColorStop(.76,'#ffefb2f0');g.addColorStop(1,'#ffedb000');
   oval(0,0,25,25,g);pen.restore();
   path('M-28 -85H29V-3H-28Z',grad(-23,-5,'#f7a62a00','#e58b2540','#ad530d9c'));
   halo(1,-83,18,'#ffffd5aa');
   path('M-25 -24Q-23 -40 -15 -51Q-23 -31 -22 -20Z','#fff6aa72');
   incise('M-9 -72Q-8 -80 0 -80M-22 -35L-20 -41M22 -17Q21 -13 15 -11','#fff8c3b3',1.12)
 });
 path(body,null,ink,2.1)
}
function frogLook(mood){
 for(const side of [-1,1]){
   pen.save();pen.translate(side<0?-5.1:8,-73.3);
   if(side>0)pen.scale(.93,.96);
   halo(0,.75,5.4,'#d47a27aa');
   if(mood){
     if(mood===2)pen.scale(-side,1);
     incise(mood===2?'M-2.2 -1.5L2 .1L-2 1.6':'M-2.8 .8Q0 -1.6 2.7 .8','#382b1d',1.42)
   }else{
     oval(0,0,3.22,3.78,grad(-4,4,'#7bb241','#c4ee79','#76b051'),'#706835',.73);
     incise('M-2.2 -1.6Q-1 -3 1 -2.6','#faffb6',.74);
     oval(.42,.36,1.69,2.23,grad(-2,2,'#1f302a','#0c1419','#14251c'));
     fleck(-.15,-.78,.65,ice)
   }
   pen.restore()
 }
 if(mood===2){
   oval(1.6,-66,2.23,1.83,'#623425','#694428',.6);oval(1.6,-65.25,1.4,.54,'#ff9d71')
 }else{
   incise('M-3 -66.8Q1.3 -65.1 6.3 -66.9','#7b4026',1.04);
   incise('M-1 -65Q1 -64.4 4 -65','#fff3ad',.8)
 }
}
function frogMantle(){
 // Split lily pad. Its vein forks, rim and the glistening droplet turn as one.
 const leaf='M7 -3Q-8 -10 -22 -4Q-36 -1 -40 12Q-35 15 -22 12L-35 19Q-29 24 -20 21Q-15 25 -6 18Q2 11 7 -3Z';
 path(leaf,grad(-7,23,'#a9f1ac','#2dc59d','#107e78','#13405b'),ink,2.1);
 path('M-37 8Q-30 -1 -17 -4Q-4 -7 2 -3Q-21 -3 -37 8ZM-31 19Q-22 21 -9 14L-19 20Z','#b9f6a5');
 path('M-36 10Q-31 4 -16 2L-21 9L-29 11ZM-15 17L-13 8L-3 6L-6 14L-12 20Z','#5ce99f76');
 incise('M-2 0Q-11 11 -34 11M-16 8L-25 4M-10 6Q-11 14 -21 19M-10 6L-15 0','#b8ffd4',1.18);
 incise('M-37 8L-34 5M-32 4Q-25 -1 -17 -2M-16 20L-13 19','#fbffd0',1.24);
 oval(-28,6,2.65,2.85,grad(3,9,'#145680','#56d5e4','#f2ffff'),'#12425b',.9);
 fleck(-29,5,1.12,'#fff')
}
function frogSashLining(){
 path('M6 -3Q-6 -8 -17 0Q-32 10 -41 3L-35 15L-39 18Q-27 20 -16 11Q-10 4 4 6Z',grad(-3,17,'#ffcb34','#fe7925','#b12b20'),ink,1.8);
 path('M-38 6Q-28 12 -14 1Q-22 10 -35 12ZM-32 15L-26 14L-30 17Z','#ffe36a');
}
function frogSash(){
 path('M6 -5Q-2 -9 -19 -5Q-33 -1 -47 -10Q-45 0 -40 3L-46 6Q-35 13 -19 6Q-10 2 6 4Z',grad(-10,10,'#fff093','#ffbc29','#ea6322'),ink,2);
 path('M-43 -6Q-33 0 -22 -3L-35 2L-31 3L-18 1Q-30 7 -38 4ZM-13 -4Q-5 -7 2 -4L0 -2L-12 -1Z','#ffe983');
 incise('M-42 6Q-32 9 -21 5M-43 -7Q-35 -3 -25 -4','#fffac1',1.05)
}
function frogPin(sword){
 if(sword){
   // Jade shoulder scales lie outside the belly.
   path('M-9 -1L4 -1L4 6L-6 11L-12 8Z',grad(0,11,'#44d49a','#125b56','#0b3038'),ink,1.42);
   incise('M-10 7L-6 9L2 5','#fff4ac',1.05);
   path('M-12 3Q-9 -6 -3 -6Q4 -5 5 1L-3 6L-9 6Z',grad(-6,6,'#c6ffb9','#1eaa7a','#103e49'),ink,1.64);
   incise('M-10 3L-5 4L3 0','#ffde7b',1.12);
   path('M-8 -1Q-4 -6 0 -3L-3 -1Z','#c8ffc2');rivet(1,-1,1.5)
 }else{
   path('M1 1Q-9 7 -14 2Q-12 -3 -5 -3L2 -1Z',grad(-4,5,'#c5f689','#26b882','#146565'),ink,1.5);
   incise('M-12 2L-4 0','#deff84',1);
   path('M-2 2Q-13 -1 -12 -8Q-7 -7 -5 -4Q-6 -9 -2 -12Q2 -8 1 -4Q3 -6 6 -6Q5 1 -2 2Z',grad(-12,2,'#fff8e8','#ffafb6','#f35371'),ink,1.4);
   path('M-10 -6Q-6 -5 -5 -1ZM-3 -9Q-1 -7 -3 -3ZM2 -3L4 -4L1 -1Z','#fffbea');
   oval(-2,1,2.74,2.34,grad(-1,3,'#fff897','#ffba31','#b45b1b'),ink,1.08);
   fleck(-2.5,.32,.95,'#fff')
 }
}
function frogRestArm(){
 // The elbow curves round the outside of the body, palm resting on the hip.
 path('M2 -3C-7 -3 -17 4 -21 10Q-23 13 -19 18L-11 29L-6 26L-13 13Q-3 11 3 5Z',
   grad(-2,28,'#ffed88','#ffcf38','#ef9b21','#ffc83d'),ink,1.7);
 path('M-19 12Q-18 9 -9 5L-14 11L-16 14L-13 22Z','#fff39186');
 path('M-14 13L-7 11Q-10 12 -12 15L-9 22Z','#bd671e9e');
 path('M-11 26Q-10 23 -6 24L-3 28Q-1 30 -4 32Q-6 35 -10 33Q-12 31 -11 26Z',
   enamel(-10,25,-5,34,'#b7b485','#746d38','#453a1d'),ink,1.44);
 incise('M-10 28Q-8 27 -7 28M-10 30Q-8 29 -7 30','#ccc286',.76)
}
function frogOutfit(id,t,pose,stride,blink,theta,k){
 const sword=id===8,air=pose==='up'?-.23:pose==='down'?.31:0;
 const wind=pose==='dash'?.64:pose==='run'?.45:air;
 pen.save();pen.translate(-13,-54);
 pen.rotate((sword?-.51:-.43)+wind+.08*Math.sin(t*(sword?5.6:4)));
 if(sword){
   pen.save();pen.rotate(.14*Math.sin(t*6.7)-.08);
   printPart('frogLining',frogSashLining,-45,-10,56,34,3);pen.restore();
   printPart('frogSash',frogSash,-51,-14,62,28,3)
 }else printPart('frogLeaf',frogMantle,-43,-11,54,38,3);
 pen.restore();
 // Auto-aim can place the target behind the player. Keep the returning
 // stroke on the far side of the torso so it cannot cross the face.
 const armed=sword&&pose!=='dash',behind=armed&&k>1&&Math.cos(theta)<.28;
 if(behind)frogSwordArm(theta,k);
 printPart('frogBody',frogBody,-30,-86,60,84,4);
 const mood=pose==='hurt'?2:blink?1:0;
 printPart('frogLook'+mood,()=>frogLook(mood),-12,-81,27,20,4);
 pen.save();pen.translate(-14,-54);
 pen.rotate(Math.max(0,wind*.35)+stride*.15+.035*Math.sin(5*t));
 printPart('frogRest',frogRestArm,-25,-7,32,45,3);
 pen.restore();
 pen.save();pen.translate(-14,-54);
 printPart('frogPin'+id,()=>frogPin(sword),-17,-15,27,30,4);
 pen.restore();
 if(armed&&!behind)frogSwordArm(theta,k);
 if(sword&&pose==='dash'){
   pen.save();pen.translate(14,-54);pen.scale(-1,1);pen.rotate(-.13);
   printPart('frogRest',frogRestArm,-25,-7,32,45,3);
   pen.restore()
 }
}
function frogSwordArm(theta,k){
 // The forearm follows the centre of the fist, four units behind the guard.
 const x=k>1?29:20,y=-26;
 // A forward thrust straightens the arm. Foreshorten the blade by the
 // same projected reach so the tip still follows the existing slash arc.
 if(k>1)k-=Math.max(0,Math.cos(theta))*(x-11)/68;
 const dx=x-4*k*Math.cos(theta)-32,dy=y-4*k*Math.sin(theta)+42;
 pen.save();pen.translate(14,-54);
 printPart('frogShoulder',()=>{
   path('M-1 -4Q10 -4 21 8Q25 13 19 16Q14 17 -2 5',
     grad(-4,16,'#fff394','#ffde4b','#e5962a'),ink,1.65);
   incise('M3 -1Q10 0 15 6','#fff4a1',1.27)
 },-5,-8,32,28,3);pen.restore();
 pen.save();pen.translate(32,-42);
 pen.rotate(Math.atan2(-dx,dy));pen.scale(1,Math.hypot(dx,dy)/21);
 printPart('frogWrist',()=>{
   path('M-4 -1Q-3 -4 2 -3C7 -2 4 14 3 21H-3Q-5 9 -4 -1Z',enamel(-5,0,5,0,'#d28220','#ffe574','#ffca36','#dd8221'),ink,1.45);
   path('M-5 11L4 12L3 18L-4 17Z',grad(11,18,'#67dca9','#12645e','#0a293a'),ink,1.24);
   incise('M-4 15L3 16','#ffdf7c',1.1)
 },-9,-8,19,34,3);pen.restore();
 katana(x,y,theta,k,8,true)
}
function frogOffering(t,moving){
 pen.save();pen.translate(14,-54);
 pen.rotate(.065*Math.sin(4*t)-(moving?.11:0));
 printPart('frogPalm',()=>{
   path('M-1 -4Q5 -4 14 7Q18 13 17 19L22 20Q16 30 10 23L6 11L-2 5',
     grad(-4,25,'#fff5a1','#ffdc44','#ee9e25','#cb7120'),ink,1.65);
   incise('M3 -1L7 2','#fffdca',1.1);
   path('M10 20L13 16Q16 13 22 17L25 21Q17 28 10 20Z','#746d38',ink,1.5)
 },-6,-8,35,39,3);
 pen.translate(20,14);frogPearl(.095*Math.sin(3*t),9);
 printPart('frogDigits',()=>{
   path('M-7 7Q-11 6 -9 3Q-7 1 -5 4Q-2 2 0 6Q4 4 4 7Q4 10 1 10Q-3 10 -7 7Z',grad(3,10,'#c6c28b','#80783c','#4c4016'),ink,1.42);
   incise('M-5 4L-4 6M0 6L0 8','#463a1d',1.05)
 },-13,-1,22,15,3);
 pen.restore()
}
