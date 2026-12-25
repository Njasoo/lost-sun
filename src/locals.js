// Separate bodies and jointed appendages. Each region gets its own silhouette,
// surface materials and idle motion. The collision origin stays at (0,0).
function drawLocal(e,charge){
 const l=e.variant,b=e.lesson,t=e.age+e.id*.24,n=l*2+b,c=chapters[l].color;
 const beat=Math.sin(t*7),float=Math.cos(t*3.2),sway=Math.sin(t*4);
 pen.save();pen.scale(e.face||1,1);pen.rotate((b?.063:.035)*float-charge*.11);
 if(charge)halo(0,0,48,c+'96');
 const body=()=>printPart('body'+n,()=>drawCreature(n));
 const limb=()=>printPart('limb'+n,()=>drawAppendage(n),-65,-50,130,100);
 if(n===0||n===1||n===2||n===3||n===5||n===11||n===12){
   pairArt(()=>{
     pen.rotate(beat*(n===2?.17:n===1?.28:.10));
     if(n===2)pen.scale(.85+.19*Math.sin(t*9),1);
     limb()
   })
 }else if(n===4||n===6||n===7||n===8){
   pen.save();pen.translate(-10,4);pen.rotate(n===7?.46*beat:.17*sway);
   limb();pen.restore()
 }else if(n===9){
   for(let i=-2;i<=2;i++){
     pen.save();pen.translate(i*9,0);pen.rotate(.27*Math.sin(t*4.9+i*.9));
     pen.scale(i%2?-1:1,i%2?.72:1);limb();pen.restore()
   }
 }else if(n===13){
   pen.save();pen.rotate(.68*sway);limb();pen.restore()
 }else if(n>=14){
   pen.save();pen.rotate(t*(n%2?-.93:.57));limb();pen.restore()
 }
 if(n===9)pen.scale(1-.08*sway,1+.08*sway);
 if(n===10)pen.rotate(e.lunge?.17:-.04);
 if(n===13)pen.rotate(.12*sway);
 body();
 if(n===4)foxWisp(-43,3-6*sway,-.45,.65);
 if(n===5)foxWisp(0,-18+2*float,.1*sway,.89);
 if(n===10){pen.save();pen.translate(e.lunge?10:0,2*float);limb();pen.restore()}
 if(n===12){pen.save();pen.translate(0,10);pen.rotate(.35*float);path('M0 0V20',null,gold,2);gemInlay(0,21,5,c);pen.restore()}
 if(n>=14){
   const r=33+2*float;pen.rotate(t*.89);
   for(let k=0;k<3;k++){pen.rotate(TAU/3);glint(r,0,1.8,c)}
 }
 if(charge)glint(9,-8,charge*6,ice);
 pen.restore()
}
function drawAppendage(n){
 const P=(s,f,line=ink,w=1.65)=>path(s,f,line,w),g=grad;
 const frost=g(-34,19,'#fff','#99e4ff','#4f6eb9','#222c62'),mint=g(-32,14,'#fffdb6','#7deab6','#137b76','#123953');
 switch(n){
 case 0:
   P('M-6 -3Q-28 -6 -33 -31L-25 -26L-24 -39L-18 -26L-12 -31L-12 -16Z',mint);
   P('M-10 -7L-22 -27L-17 -11L-31 -15L-17 -5Z','#fff7b4',null);
   crestLeaf(-19,11,-1.21,.92,'#4bd3aa');break;
 case 1:
   P('M-11 -3Q-39 2 -51 -21L-37 -17L-42 -28Q-16 -28 -11 -3Z',mint);
   P('M-12 -3Q-31 -16 -37 -23M-24 -12L-37 -13M-21 -10L-24 -20',null,'#e6ffbe',1);
   P('M-10 1Q-19 18 -38 8Q-36 -3 -10 1Z',mint);break;
 case 2:
   P('M-2 5C-21 13 -54 -3 -49 -31Q-45 -44 -29 -32L-26 -38Q-12 -32 -2 -9Z',g(-38,6,'#352658','#94447c','#1b1840'));
   P('M-7 0Q-38 -5 -45 -27Q-39 -36 -28 -26L-26 -30Q-10 -23 -7 0Z',g(-33,0,'#fff2cb','#ff87ba','#b33079'),null);
   P('M-5 0L-34 -24L-15 -10L-17 -21L-10 -9L-11 -17Z','#8e286c',null);
   P('M-2 3Q-26 -4 -36 13L-27 15Q-31 28 -36 32Q-10 32 -3 13Z',g(0,31,'#55216c','#ff82a8','#47245e'));
   P('M-7 6Q-14 23 -25 25Q-18 17 -26 10Q-19 4 -7 6Z','#ffb6cd',null);
   oval(-29,-15,6,5,'#592253',gold,1.1);glint(-29,-15,2.4,ice);
   for(const [x,y] of [[-42,-25],[-37,-30],[-23,-24],[-16,13]])oval(x,y,1.6,1.6,'#fff8d6');break;
 case 3:
   P('M-8 10Q-39 5 -33 -25L-23 -18L-15 -34Q4 -18 -8 10Z',g(-31,6,'#fff2e3','#fe8cac','#8c2766'));
   P('M-28 -18L-11 5L-16 -27L-18 -5Z','#ffd1c5',null);
   crestLeaf(-7,19,-1.03,1.2,'#61d299');break;
 case 4:
   P('M4 3Q-23 23 -37 -3L-44 -22L-29 -13L-34 -22L-20 -18Q-25 2 2 -10Z',g(-23,9,'#ffc640','#ce3e26','#722236'));
   P('M-39 -13Q-26 8 -6 5L-24 7L-31 2Z','#ffcb54',null);break;
 case 5:
   P('M-8 16Q-36 15 -40 -19L-27 -12L-25 -24L-16 -14L-8 -17Z',g(-22,20,'#fff3a5','#ec703a','#991d31','#361931'));
   P('M-33 -8L-24 4L-26 -4L-14 10',null,gold,1.7);break;
 case 6:
   P('M12 12Q-26 28 -46 7L-38 7Q-49 5 -50 -16Q-32 -1 -29 -9L-33 -15Q-15 -14 3 -2Z',frost);
   P('M-47 -10Q-39 2 -22 -4L-24 0L-9 2Q-30 10 -47 -10Z',ice,null);break;
 case 7:
   P('M14 -2Q-18 -3 -45 -44L-43 -29L-56 -37L-44 -16L-56 -19L-40 -4L-45 -3Q-23 12 10 6Z',frost);
   P('M-43 -35L-18 -6L-48 -29L-27 -4L-48 -15L-18 1L-2 -1Z','#edfaff',null);
   P('M-33 -14Q-12 -6 2 -3Q-14 11 -33 -14Z','#2b65ae',gold,1);break;
 case 8:
   P('M-8 -8Q-27 -21 -41 -18L-34 -11L-43 0L-33 4L-34 20L-15 14L0 4Z',mint);
   P('M-36 -13L-14 0L-36 -1M-31 14L-17 3',null,'#ddfff5',1.3);break;
 case 9:
   P('M-4 0C-12 19 7 18 -3 38Q-9 45 1 49Q-3 44 1 41C14 20 -2 19 4 0Z',g(1,47,'#aeeefe','#2cb0c6','#6048aa'),ink,1);
   P('M-2 5Q-5 15 1 21',null,ice,1.5);oval(-1,40,1.8,2.8,'#97fff5');break;
 case 10:
   P('M-7 9L47 -7',null,ink,5);P('M-7 8L46 -8',null,'#f9b354',2);
   P('M28 -11L54 -12L33 0L35 -5Z',frost);P('M31 -4L50 -11',null,ice,1);
   P('M26 -4Q14 -6 10 -14L18 -11L16 -19Q26 -13 26 -4Z','#b63e34');break;
 case 11:
   for(let i=0;i<4;i++){
     pen.save();pen.translate(-4,i*5);pen.rotate(.16*i);pen.scale(1-i*.11,1-i*.1);
     P('M0 -7Q-28 -10 -40 -30Q-45 -7 -10 -2L0 0Z',g(-30,0,'#fff7b0','#f6ab41','#8a4330'));
     P('M-35 -21L-21 -11L-34 -16Z',ice,null);pen.restore()
   }break;
 case 12:
   for(let j=0;j<3;j++){pen.save();pen.translate(-11,j*5-4);pen.rotate(-.75+j*.51);crestLeaf(0,0,0,1.31,'#47d98e');pen.restore()}
   break;
 case 13:
   P('M0 -20L0 26',null,'#784335',6);P('M1 -15L1 24',null,gold,1.2);
   P('M-11 16L11 16L14 32L0 40L-14 32Z',mint);gemInlay(0,28,6,'#bcfbb2');break;
 case 14:
   for(let j=0;j<3;j++){pen.rotate(TAU/3);oval(0,0,44,15,null,ink,4);oval(0,0,44,15,null,j===0?gold:'#c9ebff',1.7);gemInlay(43,0,4,'#81bcff')}break;
 case 15:
   for(let i=0;i<3;i++){pen.rotate(TAU/3);
     P('M-5 -28Q25 -31 31 0Q41 -34 -10 -41L-3 -36L-14 -28Z',frost);
     P('M17 -30L32 -15L14 -26Z',ice,null);rivet(1,-34,2)
   }break;
 case 16:
   for(let i=0;i<8;i++){pen.rotate(TAU/8);
     P('M-11 -17Q-19 -39 6 -44L0 -35L9 -38Q0 -29 15 -19Z',g(-45,-19,'#fff9ac','#ff9738','#9c283b'));
     P('M-6 -21Q-14 -29 0 -38Q-7 -30 0 -22Z','#fff1a3',null)
   }break;
 case 17:
   for(let j=0;j<4;j++){pen.rotate(TAU/4);
     P('M-13 -16L-6 -29L0 -48L6 -29L13 -16Z',g(-48,-15,ice,'#ffc75b','#7d3939'));
     P('M0 -45L-1 -28L-8 -19L1 -24L6 -21Z','#fff6ad',null);gemInlay(0,-24,4,'#fc965a')
   }
 }
}
function drawCreature(n){
 const P=(s,f,line=ink,w=1.75)=>path(s,f,line,w),g=grad;
 const brass=g(-34,23,'#fffaac','#ffbf53','#a84f27','#62303b'),jade=g(-30,28,'#f2ffbf','#4be2a5','#19756e','#092c48');
 const snow=g(-30,22,'#ffffff','#b9f6ff','#6095df','#292e6b');
 const night='#11162e',opal='#b2ffff',flame='#ffdb69';
 switch(n){
 case 0:
   P('M-17 -5Q-23 0 -23 17L-17 13L-20 24L-10 22L0 30L9 21L19 24L16 14L23 17L17 -8Z',jade);
   P('M-23 -15L-16 -21L-5 -16L0 -23L5 -16L16 -21L23 -15Q21 7 0 20Q-21 7 -23 -15Z',brass);
   pairArt(()=>{
     P('M0 -6L19 -16Q14 8 0 14L2 5L6 0Z',night,'#ffd881',1);
     P('M8 11L16 4L16 10L12 16',null,flame,1);
     oval(12,10,1,1.3,ice)
   });coldEyes(0,-3,9,'#86ff92',true);gemInlay(0,-11,5,'#8efa64');break;
 case 1:
   P('M-16 -14Q-24 9 0 31Q24 9 16 -14Z',night);
   for(let row=2;row>=0;row--){
     for(const d of [-1,0,1]){
       pen.save();pen.translate(d*(11-2*row),row*8-1);pen.rotate(-d*.26);
       P('M-8 -5Q-11 5 0 12Q10 7 8 -5Z',g(-5,12,'#744037','#dc8141','#fff29d'));
       P('M-6 1L0 9L5 2L0 6Z','#ffd05b',null);pen.restore()
     }
   }
   P('M-21 -10L-15 -18H14L21 -11L14 5Q0 10 -15 5Z',night);
   coldEyes(1,-3,8,'#f8f49d');
   P('M-24 -8Q-16 -28 4 -25L13 -34L11 -23Q21 -19 25 -8L12 -11L7 -6L-6 -11L-12 -8Z',jade);
   P('M-17 -13Q-9 -20 1 -22L-6 -16Z',ice,null);rivet(3,-14,3);break;
 case 2:
   pairArt(()=>{
     P('M-2 -11Q-4 -30 -14 -32',null,ink,2);
     oval(-14,-32,2.4,2.4,gold,ink,1);
     P('M-4 -1Q-4 8 -14 16',null,flame,1.3)
   });
   P('M-8 -6Q-12 13 0 28Q12 13 8 -6Z',g(-9,28,'#c34d8f','#4b1a56','#ffc08d'));
   oval(0,-5,12,15,night,'#ffbe9c',1.6);coldEyes(1,-4,5,'#ffb7d7');
   gemInlay(0,-17,4,'#fe4f8a');gemInlay(0,14,3,'#ff83d4');break;
 case 3:
   P('M-8 9Q-16 -13 2 -36Q19 -16 8 10Z',g(-36,12,ice,'#ff8291','#b62c71'));
   P('M-23 -16Q0 -3 24 -16Q21 16 0 18Q-22 16 -23 -16Z',night);
   coldEyes(0,-1,8,'#ffb0bd',true);
   pairArt(()=>{
     P('M0 20Q-23 19 -25 -8Q-4 4 5 14Z',g(-8,21,'#fff3ce','#ff91a6','#b82b6c'));
     P('M0 15Q-8 18 -24 11Q-21 21 -6 23L0 30Z',jade);
     P('M-10 13L-21 -3L-17 7Z',ice,null)
   });gemInlay(0,15,5,'#ff5370');break;
 case 4:
   P('M-33 12L-30 -7L-39 -15L-24 -16L-31 -26L-6 -20L-10 -32L11 -19L26 -23L23 -11L37 2L33 13L21 17L11 25L6 17L-12 18L-20 25L-28 24L-24 19Z',g(-31,23,'#fff280','#ff7938','#a8272a','#441537'));
   P('M-21 -24L-14 -13L-5 -9L-13 -2L-23 -6L-19 -11L-26 -15L-12 -13Z',flame,null);
   P('M-3 -10L20 -4Q20 12 5 9L9 3Z',night);
   P('M3 -6L17 -2L14 5L10 4Z',flame,null);glint(12,0,2.5,ice);
   P('M22 2L35 4L31 12L14 13L6 10L23 9Z','#ffb853');rivet(29,5);
   P('M-29 0L-22 12L-9 10L-15 17L-20 16',null,'#f87836',2);break;
 case 5:
   P('M0 -29C25 -15 31 24 0 26C-30 24 -25 -14 0 -29Z',g(-29,24,'#ff6137','#40162f','#181731','#5e1f3c'));
   P('M-17 -10L-6 -4L-10 4L0 11L12 3L9 -4L18 -7L12 5L3 11L2 22L-1 16L-14 6L-11 0Z M-5 -25L5 -13L-5 -8L0 -14Z',flame,'#ff5223',1);
   gemInlay(0,0,6,'#ff721c');halo(0,1,16,'#ff6b2998');break;
 case 6:
   P('M-32 7L-20 -2L-29 -5L-15 -12L-19 -33L-4 -22L4 -20L19 -30L16 -14L26 -5L38 -1L32 12L15 15L-1 26L-5 16L-20 23L-14 12Z',snow);
   P('M-15 -28L-5 -17L-10 -10Z M8 -17L15 -24L13 -15Z',night,null);
   P('M-22 4L-9 -8L-12 -1L0 -9L-7 5L1 2L-6 12L-8 7Z','#ecffff',null);
   P('M0 -9Q15 -3 22 -5L14 5L11 1L5 0Z',night);
   P('M6 -5L17 -3L13 0Z',opal,null);
   P('M16 3L30 -2L38 0L31 10L10 11Z',ice);P('M29 -2L38 -1L34 4Z',ink);
   gemInlay(-6,14,4,'#469ef8');break;
 case 7:
   P('M-44 13L-18 4L-40 0L-11 -5L5 -17L-7 -29L11 -25L9 -31Q30 -27 29 -6L35 4L22 16L-1 23L-11 18L-35 24L-23 15Z',snow);
   P('M-16 9Q7 -8 27 -9Q18 23 -12 14L-3 10Z','#2b478b');
   P('M4 -15L28 -11L21 0L15 -5Z',night);
   P('M13 -11L24 -9L20 -6Z',ice,null);
   P('M25 -8Q39 -8 43 4L24 1Z',brass);
   P('M-12 15L13 3L8 9L17 6L4 16Z',ice,null);gemInlay(5,12,4,'#77dfff');break;
 case 8:
   P('M-12 6Q21 -10 35 5L27 11L36 18Q10 27 -19 19Z',jade);
   P('M-23 -9L-33 -24L-16 -22L-21 -32L-3 -26L5 -33L11 -23Q29 -18 22 6Q13 27 -8 18Q-31 12 -23 -9Z',g(-31,21,'#fff5bf','#ffa799','#a268bb','#353081'));
   P('M7 -21Q-16 -26 -20 -5C-23 21 17 24 16 -2Q15 -15 1 -13C-14 -11 -10 8 1 6Q10 5 6 -4L0 -2',null,'#ffe6af',3);
   P('M-16 -4L-12 -11M-13 3L-9 8M16 9L11 14',null,ice,1.8);
   oval(24,6,5,8,night);oval(25,5,2,4,opal);break;
 case 9:
   P('M-33 8C-33 -41 32 -41 33 8L23 4L14 11L5 7L-6 11L-16 4L-24 9Z',g(-31,11,'#cafffc','#55ceec','#705fd7','#182e61'));
   pairArt(()=>{
     P('M-27 2Q-25 -18 -8 -24Q-19 -16 -17 5Z','#abfff3ab',null);
     P('M-4 -23Q-13 -12 -9 0',null,'#c3fffd',1);
   });P('M-23 2Q-6 -7 22 2Q0 22 -23 2Z',night,opal,1.3);
   coldEyes(0,4,7,'#6ffff0',true);glint(-9,-18,4,ice);gemInlay(0,-10,4,'#ff9edb');break;
 case 10:
   P('M-16 -19H14L19 14L25 24H10L5 18H-7L-11 25H-25L-16 7Z',night);
   P('M-18 -3L-22 -20L-14 -29L-21 -35L2 -33Q20 -34 23 -14H6L8 0L1 5L-3 -11L-9 -9L-9 2Z',brass);
   P('M-18 -19Q-7 -25 15 -23M-12 -10L-15 -16L16 -19',null,'#fff49e',1.4);
   P('M9 -8L20 -12L16 -5Z',flame,null);
   P('M-33 0L-16 -12L1 -1Q4 19 -15 28Q-33 19 -33 0Z',brass);
   P('M-28 3L-16 -6L-3 2L-16 22Z','#2e334a');gemInlay(-16,7,7,'#ffe470');break;
 case 11:
   P('M-9 -16H9L8 19L0 38L-8 20Z',snow);
   P('M0 -14L7 -11L5 17L0 32Z','#335594',null);
   P('M-4 -31L0 -38L4 -31L3 -14L22 -20L18 -9L6 -6L0 3L-6 -6L-18 -9L-22 -20L-3 -14Z',brass);
   P('M0 3V28',null,ice,1.5);gemInlay(0,-12,7,'#ff782f');break;
 case 12:
   oval(0,-22,8,9,null,ink,6);oval(0,-22,8,9,null,gold,3);
   P('M-28 15Q-20 8 -19 -6Q-18 -21 0 -20Q18 -20 19 -6Q20 8 28 15Z',jade);
   P('M-23 7Q-12 4 0 13Q12 4 23 7L28 16H-28Z',brass);
   oval(0,16,28,5,night,gold,1.4);P('M-14 -4Q-7 -18 1 -17L-9 -11Z',ice,null);
   gemInlay(0,-1,7,'#aaffac');break;
 case 13:
   P('M-32 -17L-17 -12L0 -22L17 -12L32 -17L36 12L17 18L0 13L-17 18L-36 12Z',brass);
   pairArt(()=>{
     P('M-31 -12L-23 -8L-26 12L-33 8Z',jade);
     P('M-16 -6L-2 -14L-9 -3L-13 0L-12 7Z',night,null);
     rivet(-18,8,2)
   });gemInlay(0,-3,9,'#46e8aa');break;
 case 14:
   oval(0,0,22,22,g(-21,22,'#a8aeff','#4941ae','#161236'),ink,2);
   P('M-20 0L-6 -6L0 -23L5 -6L20 0L6 6L0 23L-6 6Z','#cabdff','#4848ab',1);
   gemInlay(0,0,7,'#b796ff');glint(-10,-12,3,ice);break;
 case 15:
   oval(0,0,25,25,night,'#afa5ff',1.6);
   P('M11 -23A25 25 0 1 0 19 17Q-21 13 11 -23Z',snow);
   P('M-11 -19Q-27 -7 -16 10L-17 1Z',ice,null);gemInlay(11,-4,6,'#ce86ff');break;
 case 16:case 17:
   oval(0,0,26,26,n===16?'#7d2327':night,ink,2);
   oval(0,0,23,23,null,flame,1.7);
   for(let j=0;j<12;j++){
     pen.rotate(TAU/12);
     if(n===16)P('M0 -22L3 -14L0 -10L-2 -17Z',flame,null);
     else if(j%3===0)gemInlay(0,-17,4,'#fa8043');
     else box(-.8,-21,1.6,5,gold)
   }
   if(n===16){oval(0,0,13,13,flame);halo(0,0,26,'#ffcc42bd');glint(0,0,9,ice)}
   else{oval(0,0,11,11,null,'#bf6b38',1);P('M-15 16L-3 -4L15 -17L4 4Z',brass);rivet(0,0,3)}
 }
}
