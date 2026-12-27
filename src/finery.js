// Permanent detail belongs to the part, never to the frame. The leading
// edges face the same pale, overhead light as the stage illustrations.
function enamel(x,y,w,h,...colors){
  const g=pen.createLinearGradient(x,y,w,h);
  colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));
  return g
}
function incise(d,c='#fff2b4',w=.48){path(d,null,c,w)}
function fleck(x,y,r,c){oval(x,y,r,r,c)}
function engrave(shape,fn){
  pen.save();pen.clip(new Path2D(shape));fn();pen.restore()
}
// Local seeded flecks keep the combat RNG and animated poses independent.
function facets(seed,x,y,w,h,n,c,a=.46){
  for(let i=0;i<n;i++){
    seed=Math.imul(seed,1664525)+1013904223|0;
    const u=(seed>>>16)/65536,v=(seed&65535)/65536;
    fleck(x+w*u,y+h*v,a*(.18+(seed>>>28)/18),c)
  }
}
function anklePiece(id,front){
  const red=id===3||id===6,side=id===6?'#ffc55a':id===3?'#ffad47':id===5?'#97aeef':'#75edea';
  const boot='M-3.9 0Q-5 10 -3.7 18.2Q-.5 20.7 6.1 18L5.4 16L3 14L2 0Z';
  path(boot,grad(5,20,front?'#406180':'#233450','#0f192f','#040d21'),ink,2.2);
  path('M-4 6L3 6L3.5 13L-3.8 15Z',enamel(-4,10,4,10,red?'#691828':'#0b2034',id===6?'#ec4632':id===3?'#a93741':id===5?'#635988':'#2c7393','#162337'),ink,.7);
  if(id===5)incise('M-4 8L3 12L-3 14M-4 12L3 8','#c0cceb',.9);
  else{
    incise('M-4 9L-.5 11L3 9M-4 12L-.5 14L3 12',side,.7);
    if(red)rivet(.3,11,1)
  }
  path('M-4.1 14Q-.8 13.8 2.9 12L4.4 15Q2 17 -4 17Z',grad(12,17,'#577891','#0a1626'),ink,.62);
  incise('M-3.4 17.6Q.8 18.5 5 16.7',side,.52);
  incise('M-2.6 14.8L.4 14.1',ice,.68);
  if(!front)path(boot,'#01081d54')
}
function lampHead(){
  const hood='M-19 -19 Q-23 -27 -24 -44 Q-13 -41 -7 -33 Q0 -35 8 -33 Q15 -40 20 -44 Q22 -34 20 -23 Q25 -17 23 -8 Q20 2 5 4 Q-16 5 -21 -7 Q-23 -12 -19 -19Z';
  path(hood,grad(-42,5,'#96faff','#4fadd0','#20527a','#132448','#090f25'),'#030c1e',2.15);
  engrave(hood,()=>{
    path('M-25 -27Q-7 -37 17 -29Q-9 -27 -15 -10L-9 -1L-18 -5L-23 -13Z',enamel(-22,-24,-7,-2,'#a4fbff','#3580a0','#0e2a50','#071a34'));
    path('M-24 -14Q-19 -22 -9 -24Q-15 -18 -14 -11Q-19 -11 -15 -1L-24 -5Z','#1223478c');
    incise('M-22 -11Q-18 0 -6 2L5 2M19 -30Q19 -23 21 -20','#6be0e9',1);
    path('M-9 -33Q0 -36 11 -32Q-1 -32 -11 -25L-9 -28L-22 -18L-17 -30Z','#94faff');
    facets(921,-24,-44,46,46,140,'#c6faff96',.28);
    incise('M-21 -16Q-15 -25 -2 -30M-19 -11Q-14 -22 -4 -26M-18 -9L-16 -6L-16 -10','#a1f7f9a6',.43)
  });
  path('M-22.5 -42.4Q-13 -38 -9 -31L-14 -28L-18.4 -22Q-20.7 -30 -22.5 -42.4Z M18.8 -41L11 -32L18.6 -27Z',grad(-41,-21,'#0d2942','#06162e','#173058'),'#83eaf6',.83);
  path('M-20.2 -38.3L-12.5 -31L-16 -30L-17.8 -27Z M17.7 -37.7L13.3 -32.5L17.5 -30Z',grad(-38,-28,'#b85135','#ffae5e','#ffed91'));
  path('M-19.7 -32.8L-16 -30.1L-17 -30.8L-17 -28.6L-15 -29.4L-17.8 -26.1Z M18.1 -33L15.2 -30.9L18.4 -29Z','#ffeeba');
  incise('M-23.4 -42.4L-21 -30M12.2 -35L19 -42','#f8ffff',.7);
  const window='M-12.6 -11Q-10 -22 4 -26.5Q20 -30 22 -15Q24 -2 10 .8Q-13 2 -12.6 -11Z';
  path(window,'#061127','#040920',3.35);
  path(window,grad(-27,2,'#285979','#071728','#020615','#0d2339'),enamel(-12,-25,10,1,'#f9edb8','#69e8e7','#173a59','#4f9eae','#e9cf84'),1.48);
  engrave(window,()=>{
    path('M-12 -14Q-5 -26 6 -26L4 -21L-3 -20L-.8 -22Z M17 -23L22 -21L23 -10L20 -13Z','#78fcff24');
    incise('M-8 -4Q-3 -1 5 -1M15 -2L19.5 -6','#95ffff45',.64);
    facets(71,-10,-14,30,12,25,'#81ffff8b',.21)
  });
  path('M-7 -28Q2 -24 7 -18Q10 -25 16 -29L11 -30Q7 -29 2 -31Z',grad(-31,-19,'#246a91','#101e3a','#0b0e25'),'#16223d',.6);
  incise('M-10 -26Q-1 -26 7 -18Q9 -25 17 -27',gold,.65);
  incise('M-11 -29Q-3 -33 6 -31L15 -30M-12 -27Q-1 -30 2 -27','#fff1af',.48);
  path('M3 -29Q7 -25 11.6 -29Q9.6 -24 6.9 -21Z','#eb9b4c');
  gemInlay(7,-26.4,2.65,'#ffc450');glint(6.8,-27,1.64,'#fffdce');
  path('M-21 -14L-17 -17L-15 -11L-17 -7Z','#061d31','#74d6e5',.62);
  gemInlay(-17.9,-12,1.95,'#41ddb9');
  for(const [x,y] of [[-12,-28],[-6,-30],[.9,-31],[13,-29.5],[-19,-19],[-15,-24]])fleck(x,y,.63,'#fff2a9');
  glint(-13,-26,.86,'#fffbcf')
}
function catEyes(closed){
  for(const [a,b] of [[-1,3.3],[15.5,2.35]]){
    halo(a,-11,10.6,closed?'#25ddea4a':'#1af9ffc9');
    if(closed){
      pen.save();pen.translate(a,-11);
      incise('M-3 -1Q0 1 2.5 0','#bfffff',1.55);pen.restore()
    }else{
      oval(a,-11,b,5.7,grad(-17,-5,'#ecffff','#90ffff','#1cddfc'),'#8df7ff',.48);
      oval(a+.42,-12,b*.68,3.95,'#f5ffff');
      fleck(a-.42,-15.2,.91,'#fff');fleck(a+.7,-7.8,.59,'#fff');
      glint(a+1,-15,.51,'#fff')
    }
  }
}
function travelCoat(){
  path('M-12 -32Q-2 -25 12 -31L14 -18L8 -20L6 -11L-4 -13L-9 -21L-14 -19Z',grad(-33,-12,'#0e2442','#12426a','#17284b'),'#0b1c37',.85);
  path('M-10 -30Q-7 -21 -12 -15L-7 -17L-3 -11L0 -23Z M5 -26L3 -13L7 -18L10 -16L11 -27Z',grad(-29,-12,'#54e6ed','#246087','#134973'));
  incise('M-12 -29Q.5 -17 12 -25M-11 -21L-6 -24M7 -21L11 -23M-7 -18L-4 -13L1 -16L3 -15L6 -19M10 -20L12 -19','#ffd97b',.7);
  path('M-3 -23L-1 -16L1 -14L3 -18L2 -24Z','#0f1b34','#71e9f1',.53);
  glint(0,-20,1.1,'#ddffed');glint(-7,-20,.52,'#7cffff');
  path('M-14 -34Q-7 -28 13 -34L12 -28Q-5 -23 -14 -31Z',grad(-34,-26,'#ab4119','#ffd16b','#f09a29','#a7441b'),ink,.97);
  incise('M-11 -31Q.3 -26 12 -32','#fff5ba',1.08);
  oval(7,-29,4,4,'#152841',ink,.89);
  oval(7,-29,3.6,3.6,grad(-33,-25,'#fff6c6','#bf5929','#ffec94'));
  gemInlay(7,-29,2.55,'#ffae1e','#ffe995');
  incise('M-14 -26Q-5 -16 4 -26M-13 -26Q-3 -14 6 -26',gold,.56);
  for(let j=0;j<6;j++)fleck(-12+3.2*j,-24+3*Math.sin(j*.65),.53,ice)
}
function travelLamp(){
  incise('M0 -2 V6','#39262c',2);incise('M0 -1L.5 6','#ffe18e',.75);
  oval(.15,2.9,1.9,1.8,'#753c27','#ffca62',.66);
  path('M-5.6 6.6L0 3L5.6 6.6L4 14L0 17.4L-4 14Z',grad(3,17,'#ffe288','#835022','#263850','#49252f','#d8742c'),ink,1.23);
  path('M-4 7L0 5L4 7L3 13L0 15L-3 13Z',grad(5,15,'#ff8b22','#fffacd','#ff9725'),'#ffe577',.54);
  halo(0,10,13,'#ffbf34ce');
  incise('M-6 7L0 4L6 7M-4 14L0 16L4 14M-3 7L-2 13M3 7L2 13','#fff69b',.6);
  glint(0,10,1.72,'#fffde2');rivet(0,17.7,.94)
}

// Engravings share the parent's local coordinates, including while the
// head tips in midair. The eye and tassel have their own moving joints.
function midnightSteel(){
  // Folded indigo hood, tied behind the brow.
  path('M-25 -39Q-18 -31 -23 -25L-20 -27L-15 -31Z M-26 -23Q-33 -18 -29 -11L-27 -16L-23 -18Z','#51638e');
  path('M-24.5 -41Q-11 -44 6 -36L-6 -38L-16 -34Z',enamel(-22,-39,3,-38,'#93afda','#ecfdff','#6772b2'));
  incise('M-25 -40L-20 -34L-16 -34M-30 -17Q-25 -23 -21 -20M-30 -12L-29 -10','#8eace2',.62);
  path('M-19 -31Q10 -40 22 -25Q12 -30 -5 -29Z',grad(-36,-25,'#4d6290','#222950','#121830'));
  incise('M-16 -32Q-2 -36 12 -31M-21 -30L-15 -31M-25 -12L-21 -15','#8ba8d6',.56);
  path('M-25 -25Q-19 -28 -8 -29L-7 -18L-24 -17Z M10 -29L22 -26L24 -19L16 -19Z',grad(-29,-17,'#ff7a73','#dc3153','#940f40','#4c1b42'));
  incise('M-23 -22Q-14 -27 -9 -26M17 -25L22 -23M-19 -19L-10 -23','#ff9b8c',.76);
  incise('M-23 -19L-17 -22L-20 -22.6M19 -21L23 -21','#ffdd99',.49);
  const plate='M-9 -29.4Q0 -32 13 -29.7L18 -19L-7 -18Z';
  path(plate,enamel(-9,-21,13,-31,'#80b8d7','#fffdda','#6987be','#add5ea','#5a709b','#e2faff'),ink,1.55);
  incise('M-8 -28.7Q2 -30.5 12 -29.2L15 -23M-6 -19.2L16 -20','#edffff',.63);
  path('M5 -29L10 -24L5 -19L1 -24Z','#0e1b3a','#b9def3',.47);
  path('M6 -27Q3 -24 8 -23Q4 -20 3.2 -24Z','#95ffff');glint(6,-25,.65,'#dffffd');
  rivet(-4.7,-24,1.4);rivet(12.6,-23.5,1.27);
  // The lower half mask catches a cool rim light.
  path('M-15 -6L5 -9L22 -5L17 2L6 6L-13 1Z',enamel(-14,-7,19,-2,'#516392','#1a2448','#35476e','#111938','#485c8b'),'#091328',1.22);
  path('M5 -8L19 -4L6 -3L-13 -5Z M-10 -.5L5 -3L13 0L6 4Z','#7185ae65');
  incise('M-14 -5L5 -8L19 -4M-8 1L5 -2L15 0','#839cc9',.7);
  incise('M-14 -3L5 -5L18 -3M-6 1L6 4L15 1','#071431',.85);
  for(let i=0;i<3;i++){
    pen.save();pen.translate(-10+3*i,-2.5-i*.26);incise('M0 0L1.5 2','#0a0f29',1.32);
    incise('M-1 .2L.2 1.8','#7a96b6',.4);pen.restore()
  }
  path('M-21 -15L-16 -15L-18 -6L-14 0L-19 -2Z',enamel(-21,-12,-15,-12,'#182946','#627cb4','#25315b'),ink,.63);
  rivet(-18.6,-13,1.02);incise('M-21 -10L-20 -6L-17 -3','#8fc1e3',.63);
  glint(-5,-29,.83,ice)
}
function risingSun(){
  pairArt(()=>{
    for(let j=0;j<3;j++){
      pen.save();pen.translate(j*2,j*7);
      path('M22 -20L28 -19L33 -13L22 -11Z',grad(-20,-11,'#811832','#d84c31','#84152a','#3b1523'));
      incise('M22 -18.3L28 -17.6L32 -13M20 -11L34 -13','#ffbd66',.76);
      rivet(25,-16.6,1.28);rivet(29,-15.7,1.07);
      incise('M25 -15L26 -13M29 -14L30 -12','#321a2a',1.06);
      pen.restore()
    }
    path('M3 -43Q19 -42 24 -26L18 -30Q17 -38 5 -39Z',grad(-43,-25,'#ffcc68','#d24b28','#72172b'));
    incise('M4 -42Q15 -41 19 -31M14 -40Q21 -36 24 -30','#ffe08b',.65);
    incise('M6 -39Q15 -37 18 -29','#521c24',1);
    // Inner bevel of the brass crest.
    path('M5 -33Q22 -33 34 -52Q24 -32 6 -26L8 -29Z',enamel(4,-28,34,-50,'#b44820','#ffe268','#fff8bc','#ea852a','#fff5ad'));
    path('M8 -26Q25 -34 31 -44Q23 -31 9 -24Z','#ac401d');
    incise('M7 -32Q19 -31 31 -48M7 -27Q16 -30 23 -36','#fff7d4',.82);
    for(let j=0;j<4;j++){
      pen.save();pen.translate(12+j*3,-30-j*1.69);incise('M0 0L1 1.3','#834216',.6);pen.restore()
    }
    path('M3 -19L22 -17L33 -21L23 -20L15 -22Z','#813022');
    incise('M4 -19L21 -17L32 -21','#ffeba2',.63);
    rivet(21,-19.4,1.08);
    path('M2 -15L8 -18L20 -15L18 -12L11 -14L4 -10Z','#421c2e');
    incise('M3 -12L9 -16L18 -14','#e37a3a',.74);
  });
  path('M-14 -6L-6 -4L4 -9L15 -4L21 -6L16 3L4 7L-9 3Z',enamel(-16,-7,16,-1,'#92202c','#e0482c','#65132a','#a82528','#55162b'),ink,1.16);
  path('M-10 -4L-5 1L-3 -3L2 1L8 0L11 -3L14 1L17 -4L15 2L4 5L-8 2Z','#2f0e21');
  path('M-11 -4L-6 2L-5 -3L-1 -2L-6 -3Z M12 -3L14 2L18 -4Z',grad(-4,2,'#fffaab','#dd8626'));
  incise('M-11 1L4 5L16 1M0 -4L4 -7L8 -4L4 -2Z','#ffa74c',.73);rivet(4,-4,1);
  glint(1,-35,1.2,ice);glint(-21,-34,1.15,'#fff6c1')
}
function shrineMask(){
  // Fired ivory glaze and hand-painted vermilion arches.
  path('M-25 -47Q-15 -44 -7 -35Q-12 -39 -21 -42L-20 -27Z M26 -48Q18 -44 11 -35L21 -42L24 -27Z','#fffef3');
  path('M-23 -43L-14 -34L-21 -24L-18 -34Z M24 -43L16 -35L22 -25L20 -34Z',grad(-44,-22,'#912033','#e94528','#ffaf4f'));
  incise('M-23 -43L-14 -34L-21 -24M24 -43L16 -35L22 -25','#ffa058',.82);
  path('M-23 -26Q-18 -21 -8 -19Q-12 -22 -14 -26Q-4 -19 4 -21Q16 -21 21 -28L17 -21L24 -23L25 -17L19 -13L12 -17Q6 -18 -4 -16L-14 -12L-22 -17Z',grad(-28,-12,'#ff723d','#d12e26','#911731','#60132d'));
  path('M-22 -20L-11 -16L-13 -17L-9 -16L-16 -15Z M16 -16L23 -20L21 -16L18 -15Z','#fda13e');
  incise('M-9 -25L0 -20L7 -19L16 -23M-20 -20L-14 -18M17 -18L23 -21','#ffd474',.68);
  incise('M-18 -27Q-11 -33 -6 -29Q-4 -27 -6 -26Q-9 -25 -9 -28M11 -27Q14 -33 18 -31','#e35137',.92);
  incise('M-22 -11Q-17 1 3 5M23 -11Q21 -4 12 1','#ffdc8d',1.12);
  incise('M-19 -10Q-15 -7 -10 -9L-13 -6Q-8 -6 -6 -8M23 -10L17 -9L20 -6L15 -7','#b52326',1.1);
  path('M-9 -6Q-6 -13 3 -10L5 -5Q2 -1 -3 -5Z M8 -10L12 -9L14 -4L8 -3Z','#fffaddaa');
  path('M1 -4Q5 -5 10 -4L6 0Z',grad(-5,0,'#7c1227','#51112a'));
  incise('M3 -4L6 -3.7','#ffc476',.64);
  incise('M-2 .3Q3 3 6 1Q7 2 11 1','#9b2032',.65);
  path('M-4 1L3 5L-7 2Z M11 4L16 0L14 3Z','#d45824');
  path('M-4 -32L.8 -30L.1 -26L-2 -28Z M10 -29L14 -33L12 -28L10 -26Z','#ff9a48');
  incise('M-16 -32Q-6 -36 4 -35L1 -32M10 -34L14 -34','#ffffff',1);
  glint(4,-30,1.26,'#fff');glint(-14,-32,.91,'#fff');
  for(let i=0;i<3;i++){fleck(-17+i*2.14,-22+i,.54,'#fff0a5');fleck(18+i*1.6,-21-i,.44,'#fff0a5')}
}
function spiritEyes(id,closed){
  const fox=id===3,knight=id===6;
  pairArt(()=>{
    if(closed){incise('M4 2Q10 3 14 -.3',fox?'#781435':knight?'#ffbc58':'#aeedff',1.36);return}
    if(!fox)halo(10,.6,8.6,knight?'#ff6a1aca':'#56e6ffd9');
    path('M3 2Q10 0 15.8 -3.5Q14 5.4 3 2Z',fox?'#5e1025':grad(-3,4,ice,knight?'#ffe48c':'#bfffff',knight?'#ff701c':'#28baff'),fox?'#561129':knight?'#ffc34f':'#c7fcff',.78);
    if(fox){
      oval(10.5,.63,1.55,1.96,grad(-1,3,'#ff9c29','#fff991','#dd4c19'));
      oval(10.45,.62,.36,1.46,'#742028');
      incise('M4.5 1.5L12 -1L16 -3.3','#49112a',.72)
    }else{
      path('M7 1.8L13 -1Q11 2 7 1.8Z','#fffef4');
      if(knight)path('M10 -.4L11 2.5L11.6 -.9Z','#bd3216')
    }
    fleck(11.3,-.24,.67,'#ffffff')
  })
}
function silkKnot(){
  const gold='#ffe18a';
  incise('M0 0L-.5 10','#471b2a',1.9);incise('M.2 .4V9',gold,.76);
  for(const y of [1.5,4,6])rivet(0,y,.84);
  oval(0,9.3,3,3,grad(6,12,'#ffb04a','#c63926','#58112b'),gold,.75);
  path('M0 11Q2.5 12 4 20L1 19L0 21L-3.5 20L-2.4 14Z',enamel(-4,17,4,16,'#82152c','#ec4223','#ff9a36','#99152d'),ink,.95);
  incise('M-1 14L-2 18M.3 14L1.9 18M-2 14L2 13','#ffda63',.54);
  glint(-.75,8.7,.64,ice)
}
