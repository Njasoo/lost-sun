// Boss attacks are keyed by anatomy and material. The moving pieces are
// transformed in world space; no time, direction or target enters a cache key.
const fieldInk=(()=>{
 const tile=(id,draw,x,y,w,h,d=1.5)=>printPart('field:'+id,draw,x,y,w,h,d);
 const line=(d,c,w=1.5)=>path(d,null,c,w);
 function both(fn){for(const s of [-1,1]){pen.save();pen.scale(s,1);fn(s);pen.restore()}}
 function at(x,y,s,ang,fn){pen.save();pen.translate(x,y);pen.rotate(ang);pen.scale(s,s);fn();pen.restore()}
 function facet(x,y,s){
   at(x,y,s,0,()=>{
     path('M-7 0L-4 -6L3 -8L7 -2L6 5L-1 8L-6 5Z','#3bd3b7',ink,1.6);
     path('M-6 -1L-4 -5L2 -7L0 -2L-4 2Z',ice);
     path('M-5 4L3 -6L6 3L0 7Z','#147788')
   })
 }
 // Contours hug the original red telegraph. The two bright notches move
 // toward each other as time runs out, even over bright areas of the sky.
 function corner(){
   path('M0 0H29L18 4H9L4 9V18L0 29Z','#f2394b','#5f132b',1.7);
   path('M1 1H22L4 3L1 17Z M6 13L13 6L11 11Z','#ffb2ad');
 }
 function rect(x,y,w,h,q){
   if(!(w>0&&h>0))return;
   q=clamp(q,0,1);
   pen.save();pen.translate(x,y);
   box(0,0,w,h,grad(0,h,'#ff253742','#d1072926','#da09342a','#ff173a61'));
   const size=Math.min(1,w/65,h/63),trim=Math.min(22,w*.15,h*.23);
   const pulse=clamp((q-.65)*2.86,0,1);
   pen.globalAlpha*=.83+.17*q;
   for(let d=0;d<2;d++){
     pen.save();
     if(d){pen.translate(w,h);pen.scale(-1,-1)}
     box(0,0,w,4,'#541222a4');box(0,0,4,h,'#541222a4');
     box(0,0,w,2.5,'#ff3248');box(0,0,2.5,h,'#ff3248');
     box(0,2.5,w,trim,grad(2,trim+2,'#ff173860','#ea092700'));
     box(0,1,w*q*.5,2.5,'#ffb0aa');box(w*(1-q*.5),1,w*q*.5,2.5,'#ffb0aa');
     for(const side of [-1,1]){
       pen.save();pen.translate(side>0?0:w,0);pen.scale(side*size,size);
       tile('alert',corner,-2,-2,34,34,2);
       pen.translate(w*q*.5/size,0);pen.globalAlpha*=.76+.24*pulse;
       if(w>70&&q<.985)path('M0 1L9 3L0 7L3 4Z','#ffaaa3','#b71b32',1);
       pen.restore()
     }
     pen.restore()
   }
   pen.restore()
 }
 function circle(x,y,r,q){
   if(r<=0)return;
   pen.save();pen.translate(x,y);
   q=clamp(q,0,1);
   oval(0,0,r,r,'#d908343e','#661931b8',5);
   oval(0,0,r-1,r-1,null,'#ff4050',3);
   const pulse=Math.max(1,r*(1-q));
   oval(0,0,pulse,pulse,null,'#ff8288',2);
   for(let i=0;i<4;i++){
     pen.rotate(TAU*.25);pen.save();pen.translate(0,-r);
     path('M-19 3L-6 1L0 -6L6 1L19 3L7 4L0 11L-7 4Z','#e2213d','#78152e',1.5);
     path('M-8 2L-2 1L0 -3L2 1L8 2L2 3L0 7L-2 3Z','#ffb3ad');pen.restore()
   }
   pen.restore()
 }
 function fieldRing(x,y,r,c,t,inward){
   // The radius and the two outer edges reproduce the live collision band.
   if(r<=0)return;
   pen.save();pen.translate(x,y);
   const k=clamp(r/116,0,1);
   oval(0,0,r,r,null,'#17133669',45);
   oval(0,0,r,r,null,c+'6d',33);
   oval(0,0,r,r,null,c,9);oval(0,0,r,r,null,ice,2.6);
   for(const sign of [-1,1]){
     const radius=r+sign*20;
     if(radius>2)oval(0,0,radius,radius,null,sign>0?c:'#f6eeffd0',1.5)
   }
   pen.rotate(t*(inward?-.62:.60));
   if(k>.12){
     const n=24;
     for(let j=0;j<n;j++){
       pen.rotate(TAU/n);
       if(j%3){glint(r,0,k*(j%3===1?1.9:2.8),ice);continue}
       pen.save();pen.translate(r,0);pen.rotate(inward?-Math.PI/2:Math.PI/2);pen.scale(k,k);
       tile(inward?'lunar':'stellar',()=>{
         if(inward){
           path('M-38 8Q0 -42 38 8L26 4L18 8Q0 -7 -18 8L-27 4Z',grad(-20,9,'#f6ffff','#62dffc','#3358ad'),ink,2);
           path('M-31 1Q-12 -19 0 -16Q-15 -12 -23 -2L-28 -3Z',ice);
           line('M-20 14L-7 8L0 18L7 8L20 14','#a4faff',2);
           gemInlay(0,-4,8,'#27d3ff')
         }else{
           path('M-45 0L-16 -5L-21 -11L-8 -9L0 -22L8 -9L21 -11L16 -5L45 0L16 5L8 3L0 10L-8 3L-16 5Z',grad(-18,9,'#faf0ff','#faadae','#a16bdc','#322155'),ink,2.1);
           line('M-39 0L-10 -3L0 -17L9 -3L35 0','#fff4c9',1.7);
           gemInlay(0,-3,8,'#dc8bff')
         }
       },-50,-26,100,50,2);
       pen.restore()
     }
   }
   pen.restore()
 }
 function stagSprig(){
   path('M-14 6Q-21 -23 -7 -46L-18 -78L-8 -71L-8 -84L3 -64L5 -69Q7 -100 28 -114Q17 -91 21 -80Q29 -89 41 -89L22 -59L21 -40Q36 -44 44 -60L42 -47L55 -53L27 -25L13 -21L13 0Z',grad(-110,2,'#fff4bc','#64ffc7','#269787','#073b4d'),ink,3);
   path('M-6 1Q-14 -25 1 -46L-10 -68L2 -56L15 -83Q3 -37 15 -35L36 -45L18 -29L7 -28L3 -5Z','#0f545d');
   line('M-12 -1Q-18 -21 -3 -44L-12 -64 M7 -58L14 -63L14 -80L24 -107 M17 -31L27 -31L46 -48','#fbfbc4',2);
   line('M3 -4Q0 -33 10 -43L20 -57L23 -71L37 -84','#96ffe3',1.4);
   crestLeaf(-8,-18,-.34,.96,'#9fffd0');crestLeaf(10,-8,1.4,1.24,'#a4ffbf');
   path('M-14 -32Q-2 -30 13 -46L16 -40Q2 -21 -14 -25Z','#ffe79c',ink,1.2);
   facet(9,-35,.86);
 }
 function orchard(x,live,c){
   const rise=1-clamp(1-live*12,0,1)**3;
   pen.save();pen.translate(x,620);
   impactBurst(0,0,live,111,c);
   both(()=>{
     const z=.64+.36*rise;
     pen.save();pen.translate(62,0);pen.scale(.96,z);
     pen.rotate((1-rise)*.43+.024*Math.sin(live*19));
     tile('crown',stagSprig,-40,-120,104,132,2);pen.restore();
     pen.save();pen.translate(28,0);pen.scale(.59,z*.60);
     tile('crown',stagSprig,-40,-120,104,132,2);pen.restore();
     for(let j=0;j<4;j++){
       const t=(j*.29+live*2)%1;
       pen.save();pen.globalAlpha*=Math.sin(t*Math.PI);
       pen.translate(65+j*10+8*Math.sin(4*t+j),-122*t);pen.rotate(4*t+j*.56);
       path('M0 -8Q8 1 0 6Q-6 1 0 -8Z','#c1ffb1','#157b60',1.1);pen.restore()
     }
   });
   pen.restore()
 }
 function petal(){
   path('M-8 2Q-34 -12 -25 -39Q-14 -40 -5 -31L0 -42C24 -41 30 -10 -8 2Z',grad(-42,3,'#fff2d8','#ff88b6','#cf276d','#66215c'),'#762046',1.9);
   path('M-8 2Q-18 -8 -19 -31L-5 -24L3 -36Q17 -24 -8 2Z','#ffb3bda6');
   line('M-8 -1Q-16 -10 -19 -22 M-7 -2Q-1 -16 8 -24 M-4 -3L-6 -25','#fff0be',1.3);
   path('M-7 1Q-1 -17 13 -14Q0 -11 -7 1Z','#fff4b9')
 }
 function petalDash(x,y,t,dir){
   // A folded flower slices open as the moth passes; eyes stay visible.
   pen.save();pen.translate(x,y);pen.scale(dir,1);
   both(()=>{
     pen.save();pen.translate(59+4*Math.sin(t*15),1);pen.scale(-1,1);pen.rotate(.09*Math.sin(t*15));
     tile('rose',()=>{
       path('M28 -68C-19 -46 -31 39 30 74Q13 45 20 24L10 34Q-4 12 7 -11L11 4Q36 -23 28 -68Z',grad(-67,66,'#fffbd4','#fa8cbc','#c22362','#430e43'),'#5d1745',2.5);
       path('M24 -64Q-14 -19 -10 22Q-21 -32 24 -64 M-8 31Q3 46 24 66L13 42L21 47Z',ice);
       line('M26 -59Q16 -22 3 -17Q-10 7 4 25','#ffdaa6',2);
       gemInlay(-4,-9,7,'#ff5b9b');
     },-29,-73,66,153,2);pen.restore()
   });
   for(let j=0;j<6;j++){
     const u=(j/6+t*1.8)%1,s=j%2?1:-1;
     pen.save();pen.globalAlpha*=Math.sin(Math.PI*u)*.82;
     at(-41-u*102,s*(31+21*Math.sin(u*3+j*2)),.34+.23*u,4*u+j,()=>tile('petal',petal,-32,-47,59,54,2));
     pen.restore()
   }
   pen.restore()
 }
 function rime(){
   path('M68 -19Q31 -6 -132 -12L-93 -6L-163 2L-81 4L-103 11Q21 12 74 4L42 -1Z',grad(-18,12,'#2c84eb00','#5bceff8a','#ceffffe0','#2c84eb00'));
   path('M42 -10L-12 1L-129 3L-38 5L62 2Z M-87 -7L-28 -4L-5 -6Z','#e1ffffb3')
 }
 function gust(x,y,dir,t,jump){
   pen.save();pen.translate(x,y);pen.scale(dir,1);
   if(!jump){
     for(let j=0;j<6;j++){
       const q=(t*3+j*.319)%1;
       pen.save();pen.translate(-19-q*224,-44+17*j);pen.scale(.62+.43*q,.39+.22*(j%3));
       pen.globalAlpha*=Math.sin(q*Math.PI)*.82;tile('rime',rime,-168,-26,248,44);
       pen.restore()
     }
   }
   for(let i=0;i<7;i++){
     const q=(t*2.16+i*.334)%1;
     const px=-57-q*(jump?100:164),py=Math.sin(9*i)*24+24+q*Math.cos(133*i)*31;
     pen.save();pen.globalAlpha*=Math.sin(q*Math.PI)*.94;
     at(px,py,.54+(i%3)*.22,q*2.7+i,()=>{
       path('M0 -10L6 -2L3 7L-3 5L-5 -3Z','#6ecaff','#194a7e',1.2);
       path('M0 -10L2 -1L-3 5L-5 -3Z','#edffff')
     });
     pen.restore()
   }
   if(!jump){
     // On the level charge the animal is the damaging shape. Fan the
     // snow out behind its feet so the muzzle and front paws stay legible.
     pen.translate(-126,55);pen.scale(1,.76+.14*Math.sin(t*21));
     tile('drift',()=>{
       path('M-152 7L-111 -2L-145 -7L-94 -8L-119 -23L-67 -7L-93 -39L-43 -16L-51 -34L-21 -10L20 -5L64 1Z',grad(-41,8,'#82deff00','#77c6f79a','#ffffffca','#2664ac40'));
       path('M-129 4L-87 -2L-98 -9L-54 -3L-58 -12L-38 -6L30 0Z','#f5fffeed');
       path('M-99 -22L-64 -16L-51 -8L-72 -16 M-88 -33L-79 -32L-71 -26L-81 -27Z',ice)
     },-156,-44,224,56);
     pen.restore();return
   }
   pen.save();pen.translate(46,8);pen.rotate(.14*Math.sin(t*10));
   pen.scale(.85,.86);
   tile('frostClaw',()=>{
     path('M-28 -66Q34 -37 40 14Q43 37 14 59L19 39L-6 52Q15 19 -11 -21L3 -14Z',grad(-67,64,'#ffffff','#beeeff','#368de8','#15255e'),'#123353',2.3);
     path('M-27 -65L10 -26L20 -12L7 -33Q46 5 19 50Q30 14 13 2L14 17L-5 -17L10 -8Z',ice);
     path('M-23 -44L-3 -33L6 -20Z M12 45L22 23L19 40Z','#7edfff');
     line('M-33 -67Q45 -31 41 23M-20 -35L-4 -24L-3 -20','#9dcfff');
     path('M2 16Q-6 37 -50 45Q-31 50 -12 41L-23 50Q-4 47 2 34Z',grad(20,51,'#e6ffff','#6dbff9','#3274d0'),ink,1.3);
     path('M-15 24Q-32 37 -50 37L-24 27Z','#9ae8ff');
   },-56,-72,105,140,2);
   pen.restore();pen.restore()
 }
 function tentacle(){
   // Match the keeper's blue-black hide, plum undersides and hammered brass.
   const body='M-48 3C-62 -87 30 -168 5 -235L-9 -263Q38 -243 45 -190C56 -122 5 -55 50 3Z';
   path(body,grad(-265,3,'#179399','#123d50','#0b3240','#061625'),ink,4);
   path('M-46 0C-51 -75 17 -168 9 -209Q25 -185 -3 -107Q-22 -62 -26 -5Z',grad(-203,0,'#f0fff0','#4dc6b3','#256970','#135361'));
   path('M-40 -25Q-44 -66 -5 -119L-20 -73L-18 -75L-23 -52Z','#b7fff7a6');
   path('M32 -208C52 -130 -16 -54 18 2H50C16 -52 56 -110 45 -191L36 -224Z',grad(-223,1,'#bb7474','#844455','#371d37'),'#111326',2);
   line('M30 -210C46 -163 0 -108 -1 -47Q-3 -17 16 0','#ffd1aa',1.5);
   for(const [i,x] of [23,18,18,24,30,36,39,37,32].entries()){
     const y=-16-i*24;
     pen.save();pen.translate(x,y);pen.rotate(.34-.098*i);pen.scale(1.07-i*.052,1.19-i*.024);
     oval(0,0,9,9,'#d99882',ink,2.5);oval(0,0,6,6,'#57293f','#ffc994',1.2);
     oval(1,2,3.4,4,'#201126');oval(-3,-6,2,1,ice);pen.restore()
   }
   for(const [i,x] of [-31,-29,-20,-9,4,11].entries()){
     const y=-19-i*30;
     pen.save();pen.translate(x,y);pen.rotate(.31);
     path('M-3 -2L-15 -17L-3 -12L-3 -19L9 -8L10 2Z',grad(-18,3,'#6cc7be','#137377','#152738'),ink,1.6);
     line('M-11 -14L-4 -10L-2 -14','#b6ffe8',1.1);pen.restore()
   }
   path('M4 -214Q12 -245 -23 -300Q20 -284 40 -247L54 -238L47 -215L29 -231L20 -213L15 -224Z',grad(-300,-213,'#ffe899','#af7152','#634439','#231929'),ink,3);
   path('M-19 -296Q3 -278 12 -248L20 -242L29 -251L30 -242L49 -225L39 -246L29 -261L23 -257L3 -281Z','#fff6c7');
   path('M-3 -283L20 -260L21 -273L42 -247L55 -265L50 -235L31 -245L21 -238L4 -257Z','#b47443',ink,2.1);
   line('M6 -268L19 -259L24 -263L37 -250L48 -250','#ffda87',1.4);
   facet(20,-250,1.31);
   line('M-44 -21Q-46 -66 -14 -119M-9 -127Q7 -161 8 -181','#81f4ec',1.7)
 }
 function surge(x,dir,h,t){
   pen.save();pen.translate(x,620);pen.scale(-dir,1);
   pen.save();pen.scale(1,h/300);
   tile('tentacle',tentacle,-64,-308,128,316,1.75);
   pen.restore();
   both(()=>{
     pen.save();pen.translate(34,0);pen.scale(1,.86+.16*Math.sin(t*13));
     tile('foam',()=>{
       path('M-44 3L-26 -14Q-8 -14 8 -65L12 -34L33 -59Q15 -39 21 -16L43 -26L28 2Z',grad(-65,4,ice,'#76f4de','#08738d','#162b4e'));
       path('M-13 -9L-5 -27L-3 -22L9 -57L11 -30L28 -49Q16 -23 7 -19L13 -34L4 -25L6 -22Z M-16 -6L-1 -13L-4 -8L22 -14L-6 -2Z','#efffff')
     },-49,-72,98,80);
     pen.restore();
     for(let i=0;i<5;i++){
       const v=(i*.38+t*2.8)%1,k=1-v;
       pen.save();pen.globalAlpha*=.88*k;
       oval(37+v*31,(-14-i*7)-68*v,2+i%3,3+i%3,'#8bfaf997','#fbfffe',1.6);
       pen.restore()
     }
   });
   pen.restore()
 }
 function sickle(){
   // The honed edge sits forward. The dark cutouts echo the guard's shield.
   path('M-25 -99L-3 -64L-8 -84Q77 -4 -24 99L-11 65L-43 81L-19 48L-31 53L-10 15L-28 18L-16 -3L-23 -29L-9 -23Z',grad(-100,101,'#fff2c0','#fac567','#935329','#432332'),'#1f1220',3.5);
   path('M-7 -78Q60 -4 -21 95L0 55L-11 60L6 29L-2 31L10 2L4 -37L-3 -34Z',grad(-81,96,'#fff8cb','#ffffff','#fdc459','#fcf1b0'));
   path('M-17 -78Q25 -11 -11 48L-24 63L-14 41L-21 44L-2 10L-21 11L-11 -3Z','#341f2a',gold,1.6);
   path('M-26 -4L-7 -53L2 -20L-4 -15L8 3L-3 25L-11 26L-19 41L-19 19L-30 17Z',grad(-52,40,'#895027','#382426','#130f24'),ink,2);
   line('M-21 -12L-7 -42L-1 -20 M-19 28L-9 17L1 16L4 10','#ffcd77',1.7);
   path('M-33 -17L-14 -9L-9 -22L4 -2L-9 14L-21 5L-38 10L-26 -2Z','#f8bd56',ink,1.8);
   gemInlay(-10,-2,8,'#ff822e');
   line('M-7 -82Q67 -5 -20 97','#fff9e2',2);
   line('M4 -73Q48 -33 39 14 M34 29L25 49','#fff3b8',1.7)
 }
 function pincer(px,y,dir,live){
   pen.save();pen.translate(px,y);pen.scale(dir,1);
   pen.save();pen.scale(1,.75);halo(0,0,114,'#ffd34c83');pen.restore();
   const v=clamp(live/.73,0,1);
   for(let j=0;j<2;j++){
     pen.save();pen.translate(-28-j*28,0);pen.scale(1,.95-.07*j);
     pen.globalAlpha*=j?.16:.37;
     path('M-38 -84Q54 -23 -26 83L-50 94Q22 -4 -38 -84Z',grad(-83,88,'#ff973200','#ffd45d','#fffbd0','#f3992800'));pen.restore()
   }
   pen.rotate(.12*Math.sin(live*7));
   tile('sickle',sickle,-50,-106,102,212,2);
   for(let j=0;j<4;j++){
     const u=(v*2+j*.25)%1;
     const delta=(u-.5)*2;
     glint(29-48*delta*delta,delta*82,Math.sin(Math.PI*u)*3.2,ice)
   }
   pen.restore()
 }
 function chimeBud(){
   path('M21 0Q8 -13 -8 -33L-11 -24L-25 -25L-14 -8L-25 -5L-13 2L-27 14L-12 12L-16 26L-7 23L-2 31Q1 16 21 0Z',grad(-30,32,'#b8ffe6','#289887','#164548','#102638'),'#0a2938',2.4);
   path('M-21 -22L1 -9L-6 -9L-14 -14 M-16 7L0 6L-12 15 M-8 19L5 8L-3 24','#98ffcb');
   path('M29 -1L6 -30L5 -21L-13 -15L-7 1L-14 16L6 20L7 29Z',grad(-30,30,'#fff5ad','#d68b4d','#7a492f'),ink,2);
   path('M22 0L6 -19L-8 -12L-2 -1L-9 11L5 17Z','#15555a','#ffe28c',1.9);
   path('M21 0L5 -14L-2 1L2 12Z','#92ffdc',ink,2);
   path('M18 0L6 -11L6 0L2 9Z',ice);
   halo(7,-1,12,'#64ffb486');glint(6,0,2,ice)
 }
 function chime(x,m,t){
   if(t<.32){
     impactBurst(x,620,t,109,'#72eccd');
     pen.save();pen.translate(x,618);
     const k=t/.32;
     for(let j=0;j<3;j++){
       const z=clamp(k*1.5-j*.21,0,1);
       if(z<=0||z>=1)continue;
       pen.save();pen.translate(0,-166*z);
       pen.globalAlpha*=Math.sin(Math.PI*z)*.83;
       oval(0,0,89-18*z,13,'#52ffd726','#4addb1',4);
       oval(0,-2,89-18*z,11,null,'#e1ffe2',1.8);
       pen.restore()
     }
     both(()=>{
       pen.save();pen.translate(67,0);pen.scale(.81,1-.41*k);
       tile('chord',()=>{
         path('M-61 0Q-3 -27 -27 -108L-9 -86Q4 -132 19 -173L21 -118L31 -124Q17 -90 16 -49L29 -62L22 0Z',grad(-177,0,'#fffee900','#d4fff3','#2adaaa','#154c63'));
         path('M-5 -10L4 -69L9 -52L18 -147L13 -43L23 -54L16 0Z','#f5fff2');
       },-65,-180,104,184);
       pen.restore()
     });
     pen.restore()
   }
   if(t<=.12)return;
   for(const side of [-1,1]){
     pen.save();pen.translate(x+side*m.r,584);pen.scale(side,1);
     pen.save();pen.scale(clamp(m.r/109,.01,1),1);
     tile('draft',()=>{
       path('M26 4Q-17 -42 -66 -21L-49 -19Q-83 -20 -115 15L-86 7L-101 19Q-64 -1 -8 30Z',grad(-36,35,'#caffff00','#92f9caab','#30a88d00'));
       path('M12 -22Q-30 -37 -105 7Q-73 -21 -50 -23L-56 -25Q-6 -38 12 -22 M14 24Q-34 27 -78 7Q-38 18 14 24','#f0ffe1bb')
     },-120,-44,154,82);
     pen.restore();
     pen.save();pen.scale(1,.83);halo(0,-3,57,'#62ffc185');pen.restore();
     oval(0,0,34,32,null,'#154e58',5);
     oval(1,0,34,32,null,'#78fada',3);
     tile('chime',chimeBud,-36,-40,72,80,2);
     for(const a of [-1,1]){
       pen.save();pen.rotate(t*6*a);glint(33*a,0,2,ice);pen.restore()
     }
     pen.restore()
   }
 }
 function wingFang(){
   path('M-125 -23Q-77 4 -12 -10L-42 -15L-61 -29Q-17 -8 17 -21Q77 -42 123 -84L108 -35L112 -39Q72 22 -15 15L-3 23Q-74 26 -125 -23Z',grad(-83,24,'#ffe3a5','#ff9d34','#bc4529','#581231'),'#55152a',3);
   path('M-119 -18Q-49 6 39 -12L22 -17L80 -43L85 -52L118 -78Q94 -23 30 1L35 5Q-34 21 -119 -18Z',grad(-76,10,'#fff8c9','#ffcb4d','#eb6b1d'));
   path('M-115 -14Q-20 20 49 -13L37 -12L72 -31L62 -21Q105 -47 118 -75Q99 -25 69 -11L78 -12Q-7 37 -115 -14Z','#fff7d7');
   line('M-91 -14Q-51 -2 -28 -3L-7 2L36 -5 M55 -14Q81 -26 89 -37','#fffee2',2);
   path('M-95 -27Q-34 12 1 -16Q-14 -15 -28 -23L-25 -17L-65 -26L-58 -19Z','#ffab38');
   path('M-64 -7L-30 -9L-47 -4Z M41 -29L59 -39L53 -34Z','#fff177')
 }
 function rake(x,y,dir,t){
   pen.save();pen.translate(x,y);pen.scale(dir,1);
   for(let j=0;j<4;j++){
     const u=(j*.29+t*2)%1;
     pen.save();pen.globalAlpha*=1-u;
     paintEmber(-52-u*73,37,40,37+u*49,j%3);pen.restore()
   }
   pen.save();pen.translate(0,23);pen.scale(1,.9+.1*Math.cos(t*18));
   tile('wingFang',wingFang,-131,-89,262,122);
   pen.restore();
   for(let j=0;j<5;j++){
     const u=(t*2.5+j*.2)%1;
     glint(-88-101*u,25-(j*91%52)*u,2.3*(1-u),gold)
   }
   pen.restore()
 }
 function royalBlade(){
   path('M-46 26H46L8 530L0 587L-8 530Z',grad(26,585,'#fff8c000','#fff7b18a','#fffde5'));
   path('M0 35L-8 161L-27 202L-12 190L-15 372L0 537L15 372L12 190L27 202L8 161Z',grad(36,536,'#fff9db00','#fff7be','#ffbe4bbf','#fffeeb'),'#fff2b1',1.5);
   path('M0 196L11 365L0 482L-4 294Z','#fffaea');
   path('M0 185L-36 137L-24 174L-32 170L-14 199L0 237L14 199L32 170L24 174L36 137Z',grad(147,237,'#662e3788','#ffd957','#fff5bb','#904432'),'#8e4929',2);
   line('M-32 145L-12 181L0 188L12 181L32 145M-19 187L-8 200L0 225L8 200L19 187','#fff6cc',2);
   path('M0 148L13 188L0 213L-13 188Z','#72402c','#ffeb9e',1.5);
   gemInlay(0,187,10,'#ffc954');
   line('M-27 229L-20 384 M28 246L20 412','#ffe9ba',1.3)
 }
 function goldFall(x,w,t,live){
   if(w<=0)return;
   pen.save();pen.translate(x,0);
   box(0,0,w,620,grad(0,620,'#ffea8a38','#ffbd5388','#eb792294','#ffea76e1'));
   const n=Math.ceil(w/126),step=w/n;
   for(let j=0;j<n;j++){
     const k=(t*1.7+.618*j)%1;
     pen.save();pen.translate((j+.5)*step,-45+13*Math.sin(j*27)-78*(1-clamp(live*10,0,1))**2);
     pen.scale(step/112,1.14);
     tile('blade',royalBlade,-50,0,100,596,1);
     glint(17,k*563,4.8,ice);pen.restore();
     pen.save();pen.translate((j+.5)*step,620);pen.scale(step/112,.79+.21*Math.sin(j*7+live*20));
     tile('forge',()=>{
       path('M-55 0L-55 -26L-32 -11L-37 -69L-19 -33L-5 -129L4 -81L14 -97L19 -41L38 -74L29 -14L55 -26L55 0Z',grad(-132,0,'#fffcce00','#ffeb8e','#fffcf4'));
       path('M-45 0L-16 -18L-15 -51L-6 -41L0 -102L6 -38L13 -51L21 -12L43 -2Z','#fffde7')
     },-58,-134,116,140);
     pen.restore()
   }
   box(0,0,3,620,'#fffada');box(w-3,0,3,620,'#fffada');pen.restore()
 }
 function eclipseFire(){
   const black=grad(-157,3,'#451b3b','#2c163d','#140e2d');
   const edge='M-58 0C-53 -31 -79 -52 -46 -94Q-52 -63 -34 -53C-51 -117 12 -111 -7 -164Q39 -129 17 -98L29 -111C31 -96 14 -74 40 -55L41 -85Q66 -64 51 -46L62 -48Q51 -34 59 0Z';
   path(edge,grad(-167,0,'#ffeb7d','#fc9e42','#ce4d36','#82363b'), '#ffdf74',2);
   path('M-54 1Q-58 -37 -46 -69L-36 -33L-28 -43Q-35 -87 6 -134L0 -91L16 -104Q7 -68 24 -62L41 -37L46 -50L53 0Z',black);
   path('M-29 2Q-6 -9 -12 -55L-6 -49L2 -71L8 -28L24 -43L20 -21L42 1Z',grad(-70,3,'#5d1d47','#23153d','#120d2b'));
   line('M-32 -6Q-44 -17 -45 -53 M6 -121Q-7 -80 -22 -65L-19 -44 M29 -59L43 -25 M24 -19L34 -31L28 -14','#ffa561',1.5);
   path('M4 -103L-8 -53L-14 -62Z M7 -78L24 -46L16 -47Z M41 -94L49 -109L45 -86Z','#fff0b6')
 }
 function solarBand(x,w,h,t,live){
   // Keep the sharp rim on the actual safe boundary. Use a staggered second
   // set of tongues in deep bands instead of stretching one tile to 500 px.
   const n=Math.ceil(w/98),step=w/n,depth=Math.min(167,h);
   box(x,-h,w,h,grad(-h,0,'#ff913859','#ffbd678c','#662849c4','#241837c9'));
   for(let j=0;j<n;j++){
     const z=.59+.37*(.5+.5*Math.sin(t*10+j*4.23));
     pen.save();pen.translate(x+step*(j+.5),0);pen.scale(step/102*(j%3===1?1:-1),z*depth/164);
     tile('dusk',eclipseFire,-70,-171,140,177);pen.restore();
     const k=(t*1.87+j*.618)%1;
     pen.save();pen.globalAlpha*=Math.sin(k*Math.PI);
     pen.translate(x+step*(j+.37),-h*k);pen.scale(.87,1.3);
     path('M0 -9L3 0L0 7L-3 0Z','#ffd079');pen.restore()
   }
   if(h>205){
     const count=Math.ceil(w/120),unit=w/count;
     for(let i=0;i<count;i++){
       const k=(t*.9+i*.39)%1;
       pen.save();pen.translate(x+(i+.5)*unit,-h);
       pen.scale(unit/115,h/505*(.91+.14*Math.sin(t*8+i*17)));
       tile('flare',()=>{
         path('M-24 422L-35 302L-27 321L-13 102L-7 142L0 1L9 121L15 93L18 221L27 153L28 313L44 278L29 404Z',grad(0,397,'#fffde5','#ffda6c','#ef6b2f88','#89355200'));
         path('M0 8L8 176L2 165L0 253L-4 114L-7 124Z',grad(12,257,'#ffefc9','#fff9ae','#ffce9100'));
         line('M-17 107L0 26L17 107L1 146Z','#fff4b1',1.6);
         path('M-21 194L-19 159L-16 171Z M33 217L27 166L33 180Z','#ffe894')
       },-50,-3,100,430,1);
       glint(-18,38+k*323,3,ice);pen.restore()
     }
   }
   const rise=clamp(live/.14,0,1);
   box(x,-h,w,4,'#fff5bc');box(x,-h+3,w,3,'#f67438');
   box(x,-h+6,w,18+9*rise,grad(-h+6,-h+24+9*rise,'#ffec8d73','#ffa44400'))
 }
 function darkColumn(x,t,live){
   pen.save();pen.translate(x,620);
   solarBand(0,640,620,t,live);
   box(0,-620,4,620,'#ffebad');box(636,-620,4,620,'#ffebad');
   pen.restore();impactBurst(x+320,620,live,316,'#ffb366')
 }
 function flareRay(){
   const beam=pen.createLinearGradient(-48,0,48,0);
   ['#ff831e00','#f77e22','#ffe468','#ffffff','#ffe468','#f77e22','#ff831e00'].forEach((c,j)=>beam.addColorStop(j/6,c));
   box(-48,0,96,789,beam);
   both(()=>{
     path('M11 0L28 112L18 97L27 211L18 181L29 283L13 205L22 357L3 191Z',grad(0,365,'#b0492c','#fff8c9','#ffffff00'));
     line('M29 0L38 787 M35 0L32 286 M28 326L32 771','#fffbd6',2)
   });
 }
 function sunAxis(x,y,angle,t){
   pen.save();pen.translate(x,y);pen.rotate(angle);
   for(const side of [-1,1]){
     pen.save();pen.scale(side,side);
     tile('sunAxis',flareRay,-50,-4,100,798,1);
     for(let i=0;i<5;i++){
       const u=(t*1.09+i/5)%1;
       pen.save();pen.translate(0,110+u*665);pen.globalAlpha*=Math.sin(u*Math.PI);
       path('M-34 -37L0 19L34 -37L0 40Z','#fff2b67a','#fff8ce',1.6);
       glint(27*Math.cos(i*71),4,3.2,ice);
       pen.restore()
     }
     pen.restore()
   }
   pen.restore()
 }
 function dragonFoot(x,t){
   pen.save();pen.translate(x,618);pen.scale(1,.94+.06*Math.cos(t*25));
   both(()=>{
     const u=1-clamp(t/.42,0,1);
     pen.save();pen.translate(61,0);pen.scale(.67+u*.22,.41+.64*u);
     tile('claw',()=>{
       path('M-63 0Q-8 -12 -17 -62L-7 -56Q13 -84 3 -128Q44 -95 15 -52L29 -67L30 -50Q55 -51 52 -87Q80 -57 46 -23L50 -37Q25 -27 23 0Z',grad(-124,0,'#ff611000','#ff6b21','#ffc74e','#ffd666'));
       path('M-27 -4Q5 -25 -5 -57Q18 -53 26 -109Q40 -82 8 -38L22 -44L12 -24Q24 -17 44 -45Q44 -23 18 -7Z',grad(-109,0,'#ffd63600','#fff467','#fffad3'));
       path('M-18 0Q9 -14 5 -35L8 -22L24 -36Q20 -23 12 -15L25 -18L10 -2Z','#fffdd7')
     },-70,-138,144,146);pen.restore();
     for(let i=0;i<3;i++){
       const k=(i*.31+t*2)%1;
       glint(70+42*k,-29-k*(69+13*i),2.8*(1-k),gold)
     }
   });pen.restore()
 }
 function throat(h,t){
   // Traveling pressure fronts wrap the fire jet and fade before the floor.
   for(let j=0;j<3;j++){
     const u=(t*1.94+j*.333)%1;
     pen.save();pen.translate(0,u*h);pen.scale(.65+.33*u,.78+u*.29);
     pen.globalAlpha*=Math.sin(Math.PI*u)*.93;
     tile('coil',()=>{
       path('M-57 -24Q-44 21 26 13L21 15L41 6Q9 15 -22 -3L-14 4Q-40 2 -57 -24Z','#ffd967');
       path('M-52 -13Q-21 17 30 10Q-22 23 -52 -13Z','#ffffdd');
       path('M55 10Q47 -17 18 -20L36 -19L25 -23Q55 -21 55 10Z','#fff6ac')
     },-61,-28,122,50);
     pen.restore()
   }
 }
 return {rect,circle,fieldRing,orchard,petalDash,gust,surge,pincer,chime,rake,
         goldFall,solarBand,darkColumn,sunAxis,dragonFoot,throat}
})();
