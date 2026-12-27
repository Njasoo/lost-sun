// Local coordinates follow the runner's head, boots and cloak. Reuse static
// armour, but keep fabric, charms, eyes and fox fire on the animation clock.
function pairArt(fn){
 for(const side of [-1,1]){pen.save();pen.scale(side,1);fn(side);pen.restore()}
}
function ninjaTies(t,moving){
 const l=moving?76:55;
 for(const sign of [-1,1]){
   const a=-57+Math.sin(t*6+sign)*5+sign*6;
   const b=-59+Math.cos(t*5+sign)*7+sign*10;
   pen.save();pen.translate(-12,-3);
   path('M0 -53 Q-15 '+(a-7)+' -30 '+a+' T-'+l+' '+b+' l10 7 -1 -3 Q-38 '+(a+9)+' -27 '+(a+5)+' T0 -47Z',
     grad(a-5,a+8,sign<0?'#b83157':'#ff7056',sign<0?'#a72651':'#ff405e',sign<0?'#4b0e32':'#9c1d41'),ink,1.4);
   path('M0 -52 Q-15 '+(a-6)+' -30 '+(a+1)+' T-'+(l-2)+' '+(b+1),null,sign<0?'#fd738c':'#ffb688',1);
   path('M-9 -49Q-17 '+(a+1)+' -28 '+(a+3)+'L-22 '+(a+2)+'Z','#ffa07b');
   pen.restore()
 }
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
   path('M-48 -18Q-48 -1 -34 3L-39 3Q-26 10 -3 -1Q-20 4 -27 1L-23 .7Q-36 1 -43 -7L-44 -5Z','#77132f96');
   path('M-41 -23Q-32 -20 -22 -10L-31 -14Q-25 -9 -16 -8L-22 -6Q-6 -2 0 -4Q-18 -1 -31 -9L-25 -8L-36 -16L-35 -13Z','#ffbb414f');
   incise('M-43 -6Q-37 4 -18 4M-31 -20Q-23 -17 -19 -12M-48 -19Q-46 -10 -43 -6M-11 -4L-15 -6','#ffe579',.72);
   path('M-49 -22Q-48 -13 -40 -10L-43 -12L-40 -11L-43 -17L-38 -15L-44 -20Z','#fffdf4');
   incise('M-54 -31L-48 -29M-45 -29L-39 -26M-36 -7L-28 -4L-30 -6L-22 -4','#ffcd66',.58);
   fleck(-39,-5,1,'#ffe692');glint(-35,-4,.76,'#fffab9');
   },-64,-40,76,58,3);
   pen.restore()
 }
}
function dressBody(id,t,moving){
 const dark='#0a1225',line='#ffda89';
 if(!id){
   printPart('travel-coat',travelCoat,-18,-39,36,34,4);
   pen.save();pen.translate(-16,-23);pen.rotate(Math.sin(5*t)*.17+(moving?.42:0));
   printPart('lantern',travelLamp,-14,-5,28,30,4);
   pen.restore();
 }else{
   printPart('coat'+id,()=>tailor(id),-34,-47,64,52,3);
   pen.save();pen.translate(-13,-30);pen.rotate((moving?.58:.12)+Math.sin(6*t)*.09);
   printPart('arm'+id,()=>{
     if(id===6){
       for(let j=0;j<3;j++){
         pen.save();pen.translate(0,j*5);
         path('M-9 -4L6 -3L8 4L-11 3Z',grad(-4,4,'#ff9050','#b52232','#5d1326'),dark,1.4);
         path('M-9 2L7 3',null,line,.8);incise('M-8 1L6 2M-3 -3L-1 2M0 -2L2 2','#7b1823',.77);
         incise('M-7 -3L4 -2M-2 -1L-1 1','#ffa955',.6);
         rivet(-6,-1);rivet(3,0);pen.restore()
       }
     }else if(id===5){
       path('M-6 -4L5 -1L4 11L-6 13L-9 5Z',grad(-4,13,'#708db9','#2f365f','#130f2b'),dark,1.6);
       path('M-7 3L3 8M-6 7L3 11M-5 10L4 3',null,'#969eba',1.3);
       rivet(-3,0);
       path('M-6 12L-13 23L-4 18L-2 22L1 12Z','#bae6fc',dark,1.2);
       path('M-11 21L-5 12L-2 13Z M-4 18L-2 14L-2 21Z','#4a6288');
       incise('M-8 4L1 9M-5 8L1 12M-4 11L3 5','#c3dbf3',.57)
     }else{
       path('M-4 -4L8 -2L7 14L-9 18L-12 4Z',grad(-4,18,'#ffffe1','#fed5a0','#ff8642'),dark,1.7);
       path('M-11 9L-5 14L5 9L6 13L-8 17Z M-2 2L1 8L-5 9Z','#c71c29')
       incise('M-10 8L-6 12L6 7M-7 16L5 12M-8 1L-6 5L-7 8','#c63f26',.7);
       incise('M-8 11L-6 14L6 9M-7 15L4 12M-2 4L-3 8L0 7Z','#ffde72',.88);
       glint(-2,5,1,'#fff');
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
   incise('M-11 -18L-8 -19L-6 -18L-2 -19M6 -19L8 -18L12 -20L15 -18M-12 -7L-3 -15L14 -11','#969bdf',.68);
   incise('M-21 -11L-18 -13M0 -13L4 -12L1 -11','#647ab4',.78);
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
   incise('M-15 -7L-4 -9L4 -6L15 -9M-1 -16L-3 -11L3 -9L8 -12L6 -16','#f4a23c',.73);
   P('M-17 -22L17 -23L16 -18H-16Z','#1d1b32');
   oval(3,-21,5,5,'#4e1921',gold,1.2);gemInlay(3,-21,2.8,'#f75536')
 }else{
   P('M-15 -39L16 -38L19 -10L7 -5L-5 -11L-19 -6Z',grad(-37,-6,'#fffef1','#ffe0ad','#c6382b'));
   P('M-13 -34L11 -17M12 -34L-2 -18',null,'#a32030',3.3);
   P('M-15 -23L17 -23L15 -15H-16Z','#941934');
   P('M-16 -20H15M-8 -11L6 -7L14 -11',null,gold,1);
   incise('M-3 -14L6 -10L15 -13M-1 -24L4 -22L11 -25M9 -19L13 -17L15 -20','#ffdda2',.86);
   path('M2 -14L6 -12L7 -14L10 -10L6 -8Z','#ad172d');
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
   path('M-24 -27 Q-7 -35 23 -26 L25 -18 L-25 -16Z','#ba1837',night,1.6);
   path('M-25 -23 Q-10 -29 20 -23 M-18 -30 Q-6 -39 10 -34',null,'#ffa28a',1.1);
   path('M-8 -30 L12 -30 L18 -19 L-7 -18Z',grad(-30,-18,'#f5ffff','#778cab','#f5fbef'),night,1.4);
   path('M-4 -21 L2 -28 L7 -24 L12 -27 L6 -21Z',night);
   path('M-16 -6 L5 -10 L23 -5 L18 3 L6 7 L-16 2Z','#273454',night,1.4);
   path('M-13 -4 L5 -7 L19 -3 M-10 0 L5 -3 L13 0',null,'#56659a',1.3);
   path('M-25 -41Q-7 -45 8 -36L-4 -36L-8 -34L-19 -32Z',grad(-42,-32,'#bacaff','#455788'),ink,1.4);
   path('M-17 -37L-6 -39L-14 -35Z','#ccd9ff');
   path('M-22 -16L-15 -16L-18 -6L-12 1L-19 -1Z','#4f5682');
   path('M-11 -11L-2 -13L0 -11M8 -12L18 -15',null,'#8094ce',1.1);
   path('M-23 -24L-17 -21L-20 -19M-16 -26L-10 -23L-15 -20',null,'#ff8872',1);
   rivet(-4,-25,1.25);rivet(13,-23,1.25);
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
       if(id===5){band();midnightSteel()}
       else if(id===6){helmet();risingSun()}
       else{mask();shrineMask()}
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
