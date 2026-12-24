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
     sign<0?'#a72651':'#ff405e',ink,1.4);
   path('M0 -52 Q-15 '+(a-6)+' -30 '+(a+1)+' T-'+(l-2)+' '+(b+1),null,sign<0?'#fd738c':'#ffb688',1);
   pen.restore()
 }
}
function foxTails(t,moving){
 for(const n of [2,-1,1,0]){
   pen.save();pen.translate(-9,-15);
   pen.rotate((moving?.02:.11)+n*(moving?.27:.45)+.10*Math.sin(t*3.6+n));
   pen.scale(.93-.06*Math.abs(n),.86);
   path('M6 -4 C-19 19 -56 9 -49 -19 Q-48 -26 -60 -33 Q-45 -34 -37 -25 C-16 -25 -12 -8 6 -4Z',
     grad(-31,6,'#ffde75','#ff8532','#d52e24','#791532'),ink,1.9);
   path('M-59 -32 Q-41 -34 -34 -21 L-30 -17 L-38 -19 L-32 -10 L-41 -14 L-43 -4 Q-50 -8 -48 -20 Q-48 -25 -59 -32Z','#fff2cd');
   path('M-45 -9 Q-44 3 -21 4 M-33 -21 Q-24 -21 -17 -13',null,'#ffce55',1.3);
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
 }else if(id===5){
   path('M-17 -32 L-26 -20 L-20 -9 L-10 -13 L-13 -27Z','#283353',dark,1.7);
   path('M-20 -27 L-15 -16 M-23 -22 L-17 -13 M-11 -31 L12 -15 M10 -31 L-10 -16',null,'#899fc3',1.5);
   path('M-16 -20 L15 -22 V-16 L-16 -15Z','#b51643',dark,1.2);
   path('M-8 -21 L3 -21 L4 -15 L-6 -14Z','#9182a2',dark,1.3);
   path('M-26 -7 L-17 -17 L-14 -13Z M-21 -3 L-14 -14 L-11 -11Z','#bdeafa',dark,.9);
 }else if(id===6){
   for(let j=0;j<3;j++){
     pen.save();pen.translate(-3,-34+j*9);
     path('M-15 -3 L15 -3 L21 6 L0 9 L-21 6Z',grad(-3,8,'#fb7540','#9d222b','#48182c'),dark,1.6);
     path('M-19 4 L0 7 L19 4',null,line,1.2);
     for(let x of [-12,-6,6,12])box(x,-1,1.5,4,'#ffbf64');
     pen.restore();
   }
   path('M-19 -35 L-29 -21 L-16 -17 L-6 -30Z','#a51b27',dark,1.5);
   path('M-25 -26 L-15 -22 M-21 -31 L-11 -27',null,gold,1.6);
   oval(1,-22,4.4,4.4,'#402032',line,1.5);glint(1,-22,1.2,gold);
 }else{
   path('M-14 -33 L-26 -18 L-12 -12 L-6 -25 L17 -12 L17 -32Z','#ffefd0','#761b24',1.4);
   path('M-14 -31 L10 -14 M11 -32 L-3 -16 M-20 -24 L-10 -20',null,'#cb3426',2);
   path('M-15 -22 L16 -21 L15 -14 L-16 -16Z','#912435',ink,1);
   oval(2,-18,3.5,3.5,'#ffcf51','#5d1e26',1);
   pen.save();pen.translate(28+2*Math.sin(t*3.7),-23+Math.cos(t*4)*4);
   pen.rotate(.2*Math.cos(6*t));halo(0,0,15,'#ffa51ac9');
   path('M-1 7 Q-9 4 -4 -5 L-4 -1 Q2 -6 -1 -14 Q9 -7 5 0 L8 -4 Q9 6 -1 7Z',grad(-12,7,'#fffab6','#ff9427','#d32e1e'),'#87302d',1);
   path('M0 6 Q-4 3 1 -4 Q6 4 0 6Z','#fffdba');pen.restore()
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
 }
 function mask(){
   path('M-26 -49 Q-12 -46 -5 -36 L9 -36 Q19 -47 27 -49 L24 -21 Q34 -7 6 7 Q-20 3 -24 -15Z',
     grad(-49,8,'#fffcef','#fff1ca','#edac68'),'#6e1929',2);
   path('M-24 -45 L-13 -34 L-21 -21Z M25 -45 L22 -24 L15 -35Z','#dc382f');
   path('M-23 -25 L-8 -19 L-16 -26 L-1 -22 L-10 -32 L3 -26 L12 -32 L7 -21 L20 -28 L15 -18 L25 -23 L26 -15 L18 -12 L13 -17 L-3 -16 L-14 -12 L-23 -17Z','#bc2d28');
   path('M-17 -10 L-8 -9 L-13 -5 L-4 -7 M24 -11 L17 -9 L21 -6 L15 -7',null,'#da3a29',1.6);
   path('M1 -28 L5 -36 L10 -28 L5 -20Z','#ffc551','#99251b',1);glint(5,-28,1.5,'white');
   path('M1 -4 L10 -4 L6 0Z M-5 -2 L4 5 L-7 0Z M14 -1 L8 4 L16 0Z','#651828');
 }
 return (id,t,closed,moving)=>{
   if(!current(cache.get(id))){
     cache.set(id,layer(276,216,()=>{
       pen.scale(3,3);pen.translate(46,60);pen.lineJoin=pen.lineCap='round';
       if(id===5)band();else if(id===6)helmet();else mask()
     }));
   }
   paint(cache.get(id),-46,-60,92,72);
   const fox=id===3,c=id===6?'#ffca4e':fox?'#5e1025':'#b2fbff';
   pen.save();pen.translate(5,fox?-12:-13);
   pairArt(()=>{
     if(!closed&&!fox)halo(9,1,8,id===6?'#ff6a1aa3':'#77faffaa');
     path(closed?'M4 2 L13 0':'M4 2 Q10 0 15 -3 Q13 5 4 2Z',closed?null:c,c,1.1);
     if(!closed&&fox)oval(11,1,1.2,1.5,gold);
   });pen.restore();
   if(id!==5){
     pen.save();pen.translate(id===3?-21:-29,id===3?-12:-2);
     pen.rotate((moving?.83:.14)+Math.sin(t*4.3)*.18);
     path('M0 0 L0 10',null,cream,1.4);oval(0,10,3,3,'#c93126',gold,.9);
     path('M0 12 L4 20 L-3 21Z','#ea3e2a',night,1);pen.restore()
   }
 };
})();
