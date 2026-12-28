// The silhouettes below are fixed, small textures. Animate their joints,
// orientation and highlights at the position supplied by motifFrame.
const wildInk=(()=>{
  const line=(d,c,w=1.3)=>path(d,null,c,w);
  const part=(id,draw,w,h,x=-w/2,y=-h/2,density=2)=>printPart('wild-'+id,draw,x,y,w,h,density);
  const deep='#151633',sun='#fff3a3',foam='#e2ffff';
  const light=['#9dfca6','#ffa5cf','#ff9342','#8ceaff','#77fff1','#ffcb66','#b2ffbb','#ceb3ff','#ffbf54'];
  const shade=['#18494a','#782555','#8b2442','#183768','#154277','#5c3044','#144a46','#352d7b','#7c2937'];
  function gem(x,y,r,color){
    pen.save();pen.translate(x,y);pen.scale(r/8,r/8);
    path('M-7 0L0 -9L7 0L0 9Z',grad(-9,9,ice,color,deep),deep,2.5);
    path('M-5 0L0 -7V1L0 7Z',color);
    path('M-5 0L0 -7L-2 0Z M0 6L5 0L2 1Z',ice);
    pen.restore()
  }
  // Particles use phase offsets only. Nothing in this layer advances the
  // simulation or allocates a trail per shot.
  function flecks(t,x,w,h,c,n=4){
    pen.save();
    for(let i=0;i<n;i++){
      const q=(t*2.8+i*.382)%1;
      const r=(.7+i%3*.32)*Math.sin(q*Math.PI);
      const dy=(i%2?1:-1)*(h*(.36+.63*q));
      glint(x-w*q,dy,r,i%2?ice:c)
    }
    pen.restore()
  }
  // Each school sheds a different material while preparing a shot.
  // The small fragments are intentionally distinct from live projectiles.
  function shard(l){
    const c=light[l],edge=shade[l],p=d=>path(d,c,edge,1.5);
    switch(l){
      case 0:
        p('M-6 0Q-1 -8 11 -6L9 -3L14 -3Q5 8 -6 0Z');
        line('M-4 0L9 -4M3 -2L6 1',sun);break;
      case 1:
        p('M-6 0Q0 -10 10 -4L8 0L12 3Q2 8 -6 0Z');
        line('M-4 0L7 -2M-2 0L5 3','#fff3d7');break;
      case 2:case 8:
        p('M-7 1Q-5 -7 5 -4L2 -1L14 -4Q10 2 4 3L6 5Q-3 7 -7 1Z');
        path('M-4 1Q-2 -2 6 0L0 3Z',sun);break;
      case 3:
        p('M-6 0L0 -5L14 -1L1 5Z');
        path('M-4 0L1 -4L10 0Z',ice);break;
      case 4:
        p('M-7 0Q-3 -9 13 -1Q-1 9 -7 0Z');
        line('M-4 1Q-2 -3 4 -2',foam,1.8);break;
      case 5:
        p('M-7 0L1 -4L7 -5L4 -2L14 0L5 2L7 5L0 3Z');
        line('M-4 0L7 0',ice,1.6);break;
      case 6:
        p('M-6 -3Q11 -11 13 4Q5 -1 0 3L3 -1Q-1 1 -6 -3Z');
        line('M0 -3Q3 -5 9 -1',sun);break;
      case 7:
        p('M-6 0L-1 -2L1 -7L3 -2L11 0L3 2L0 7L-1 2Z');
        glint(1,0,1.4,ice)
    }
  }
  function fragment(l){part('chip'+l,()=>shard(l),32,26,-12,-13)}
  function charge(a,h){
    if(h.age< -h.wind)return;
    const e=a.enemies.find(e=>e.id===h.id);if(!e)return;
    const k=clamp(1+h.age/h.wind,0,1),l=h.l,c=light[l];
    const angle=Math.atan2(a.player.y-34-e.y,a.player.x-e.x);
    const orbit=h.form==='expand'||h.form==='contract';
    const radius=e.boss?76:45;
    pen.save();pen.translate(e.x,e.y);
    if(orbit&&!e.boss)pen.scale(1,.72);
    pen.rotate(angle);
    pen.globalAlpha*=k*(2-k);
    // Draw the paths of the gathered motes, never a predicted shot or a
    // second warning area. The aim isn't locked until release.
    if(!orbit)pen.translate(radius+1,0);
    const r=orbit?radius+24*(1-k):32-24*k;
    if(!orbit)halo(0,0,11+12*k,c+'bc');
    for(let j=0;j<(orbit?6:3);j++){
      pen.save();pen.rotate((orbit?TAU/6:TAU/3)*j+(h.form===schools[l][1][1]?-1:1)*k*1.72);
      pen.translate(r,0);pen.scale(.58+.5*k,.58+.5*k);
      fragment(l);
      pen.restore()
    }
    if(!orbit)glint(0,0,1+2.45*k,ice);
    pen.restore()
  }
  function seed(h){
    const form=h.form,t=h.age;
    const angle=Math.atan2(590-h.y-122*Math.PI*Math.cos(Math.PI*t/flight[form]),Math.abs(h.tx-h.x));
    const color=light[h.l];
    pen.save();pen.rotate(angle);
    halo(0,0,25,color+'ae');
    path('M-7 -5Q-19 -6 -41 -1Q-24 -3 -6 4Z',color+'86');
    line('M-32 0L-6 -1',ice,1.2);
    flecks(t,-12,25,9,color,3);
    if(form==='drop'){
      pen.rotate(t*7);
      part('pod',()=>{
        path('M-12 -3Q-9 -16 1 -13Q16 -11 10 4Q8 11 0 15Q-11 11 -12 -3Z',grad(-12,14,'#ffa94a','#b87341','#643642'),ink,2);
        for(let i=0;i<2;i++){
          pen.save();pen.translate(0,i*6);
          path('M-10 -3L-4 1L0 -3L4 1L10 -3L7 3L0 6L-7 3Z','#c38047',deep,1);
          line('M-7 -1L-4 2L0 0L4 2L8 -1',sun,1.2);
          pen.restore()
        }
        path('M0 -8Q-4 -17 -15 -13Q-12 -3 -4 -4L0 -1L4 -4Q13 -2 15 -15Q6 -18 0 -8Z',grad(-15,-1,sun,'#57ce91','#117574'),ink,2);
        line('M-11 -12L0 -5L11 -13',sun,1.3)
      },40,40)
    }else if(form==='ember'){
      part('coal',()=>{
        path('M14 0Q12 14 0 13L-14 8L-10 3L-19 -3L-9 -4L-14 -13L-3 -10Q10 -17 14 0Z',grad(-13,14,sun,'#ff7230','#942039'),deep,2);
        path('M-10 -6L0 -10L8 -5L11 4L4 9L-7 7L-2 3L-12 0L-6 -1Z','#662642');
        line('M-5 -7L0 -1L-1 4L4 9M0 -1L7 -5','#ffb448',2);
        glint(0,0,2,sun)
      },48,38,-26,-19)
    }else if(form==='sword'){
      part('knife',()=>{
        path('M-8 -4H6L18 0L6 4H-8V9L-14 0L-8 -9Z',grad(-8,8,sun,'#fcbb56','#823a23'),ink,2);
        path('M-5 -2L14 0H-6Z',ice);gem(-8,0,3,'#ff751e')
      },46,30)
    }else{
      pen.rotate(t*8);
      part('mallet',()=>{
        path('M-2 2H2L3 17H-3Z','#afb878',ink,2);
        path('M-15 -9L-7 -7H8L15 -9V7L8 5H-8L-15 7Z',grad(-9,7,sun,'#ae663c','#4d2942'),ink,2);
        line('M-12 -8V6M12 -8V6',sun,2);gem(0,-1,5,light[6])
      },40,42)
    }
    pen.restore()
  }
  const flight={drop:.77,ember:.66,sword:.75,bell:.84};
  function thorn(){
    path('M-25 40C-9 18 -26 4 -23 -17L-15 -7L-14 -20Q-8 -11 -4 -3C-6 -25 6 -43 14 -50Q6 -16 13 -10L25 -25L21 -8L29 -10C16 9 24 22 27 41L2 47Z',grad(-50,48,sun,'#7fffac','#146762','#492d34'),ink,2.7);
    path('M-17 37C-7 22 -17 13 -19 -7L-8 6L-10 -7L-1 5Q-1 -24 10 -39Q2 -13 10 -1L21 -17L14 0L21 -3Q11 11 20 33L7 41Z','#134d55');
    path('M-11 39Q1 19 -12 -1L-1 10Q-2 -15 8 -32Q3 -11 6 8L16 -1Q6 8 11 32Z',grad(-38,36,'#ffe888','#a8e263','#a07137','#4d383a'));
    line('M-14 5L-6 16L0 34L5 10L13 1M-1 7Q-1 -17 9 -35','#e1ffae',1.7);
    line('M-20 -8L-12 0M15 -9L21 -17M-23 38L-17 26M24 34L18 21','#67f9c4',1.2);
    path('M-25 30Q-33 17 -31 12Q-14 14 -5 28Q5 17 24 14L29 10Q31 26 20 33L25 39L-10 40Z',grad(10,39,'#befc7a','#1bac76','#135852'),ink,2);
    line('M-28 17L-7 31M25 16L3 31M19 22L21 17M15 25L22 24','#e9ffb4',1.4);
    gem(1,24,6,'#66ffab')
  }
  function bramble(h){
    const t=h.age,group=h.form==='drop';
    if(group){
      const k=clamp((t-.77)/.23,0,1);
      // Tilt the side shoots away from the cracked cone.
      for(const d of [-1,1]){
        pen.save();pen.translate(d*36,0);pen.scale(d*.88,.77);
        pen.rotate(.55-.19*k);part('thorn',thorn,76,112);pen.restore()
      }
      pen.translate(0,-11);pen.scale(1.12,1.08)
    }else{
      flecks(t,-17,32,23,light[0],4);
      pen.translate(0,40);pen.rotate(.08*Math.sin(t*18));pen.translate(0,-40)
    }
    part('thorn',thorn,76,112);glint(5,-24,1.55+.36*Math.sin(t*14),sun)
  }
  function petal(){
    path('M0 3C-24 -5 -33 -24 -24 -48L-17 -65L-5 -74L0 -62L8 -74C29 -61 32 -25 18 -9L10 -13L11 -5Z',grad(-74,3,'#ffe9d0','#ff86bc','#c53374','#702550'),'#3e1d48',2.8);
    path('M-20 -18Q-31 -41 -13 -61L-11 -43L-5 -60Q4 -25 0 -5Q-3 -30 -17 -43Z','#ffd1dc');
    path('M1 -5Q7 -42 14 -60L22 -41Q13 -39 11 -24L8 -29Z','#cd3c7a');
    line('M-12 -49Q-4 -33 0 -9M18 -46Q15 -32 7 -25M-18 -56L-14 -60','#fff7d8',2);
    path('M-9 -27L-5 -25L-3 -15Z M7 -50L9 -38L5 -32Z','#ffe9ab')
  }
  function cherry(h,f){
    const t=h.age,k=clamp((t-.62)/.16,0,1);
    if(h.form==='petal'){
      // The blossom returns along an arc. Its broken ribbons reverse with it.
      const u=t/1.55,d=Math.cos(Math.PI*u);
      const angle=Math.atan2((h.ty-h.y)*d+104*Math.cos(u*TAU),(Math.abs(h.tx-h.x)+69)*d);
      pen.rotate(angle);
      part('petalFan',()=>{
        path('M11 1Q-8 -22 -42 -8Q-23 -10 -19 -2Q-37 -6 -52 3Q-29 -2 -10 10Q-22 11 -33 18Q-19 14 4 16Z',grad(-13,18,'#ffdcd888','#f3438ebe','#cc277000'));
        line('M-36 -8Q-15 -13 -1 -6M-32 2L-17 5','#fff0c8',1.1);
        path('M-26 -15L-20 -19L-16 -16L-19 -13Z M-35 8L-32 7L-27 12Z','#ff9dd6',shade[1],1)
      },78,50,-56,-25);
      pen.scale(1,.88);pen.rotate(t*9);
      part('roseblade',()=>{
        for(let j=0;j<4;j++){
          pen.rotate(Math.PI/2);
          path('M0 3Q-16 -6 -4 -18L-1 -13L4 -23Q16 -7 0 3Z',grad(-22,1,'#ffeed7','#ff73bb','#8a135f'),deep,1.8);
          line('M-6 -9L-3 -4L4 -16',sun,1.25)
        }
        gem(0,0,6,'#ffba57')
      },56,56)
    }else{
      pen.scale(f.w/76,f.h/76);
      pen.rotate(t*2.2);
      for(let i=0;i<6;i++){
        pen.rotate(TAU/6);pen.save();pen.rotate(.26*(1-k));
        part('petal',petal,66,90,-33,-81,1.5);pen.restore()
      }
      part('pollen',()=>{
        for(let i=0;i<6;i++){
          pen.rotate(TAU/6);
          path('M0 -4Q-14 -15 0 -43Q14 -18 0 -4Z',grad(-43,-5,'#ffddae','#f74492','#611e4d'),'#82224b',2);
          line('M0 -36L0 -17',sun,1.4);
          oval(0,-31,2.7,2.7,sun)
        }
        oval(0,0,14,14,grad(-14,14,'#ff832f','#fee2a3'),deep,2.4);
        glint(0,0,4,ice)
      },98,98)
    }
  }
  function jet(){
    path('M57 -6C53 -23 23 -30 2 -18Q-21 -23 -35 -16L-21 -11Q-55 -19 -73 -8L-45 -6L-54 -1Q-20 -4 -34 7L-61 8Q-47 21 -19 14Q-25 19 -37 21C-18 27 4 14 16 21C35 28 60 17 57 -6Z',grad(-25,24,'#ffcc46','#ff681e','#ea2920','#a11e33'),'#742039',2.3);
    path('M49 -9Q24 -26 0 -11Q-21 -19 -39 -10Q2 -10 -14 -2L-33 1Q-21 11 10 5L-7 11Q5 11 13 14C44 28 58 3 49 -9Z',grad(-13,17,'#fff0a3','#ffc315','#ff6b16'));
    path('M44 -6Q29 -17 13 -4Q5 -8 -16 -5L9 1L-1 6Q19 4 23 9C41 16 51 -1 44 -6Z','#fff9b8');
    line('M39 -18Q53 -12 54 -1M40 11Q32 18 20 12',sun,2)
  }
  function lava(h){
    const t=h.age;
    if(h.form==='fire'){
      pen.scale(1,1+.069*Math.sin(t*36));
      part('jet',jet,148,64,-82,-32);
      flecks(t,-35,44,16,sun);glint(32,0,3.8,ice)
    }else{
      const k=clamp((t-.66)/.38,0,1);
      part('lava',()=>{
        halo(0,0,53,'#ffb523ae');
        path('M-55 23L-39 3L-47 -19Q-31 -16 -24 -2Q-27 -19 -12 -31L-9 -16Q1 -24 5 -44Q23 -37 24 -13L28 -23Q42 -16 41 5L54 -6L50 25Z',grad(-42,24,sun,'#ff8124','#ff3514','#a01e2b'),deep,2.2);
        path('M-43 22Q-28 12 -35 -7L-16 9Q-28 -4 -10 -19L-9 -4Q0 -15 6 -35Q20 -17 16 1L30 -10Q31 9 44 19Z','#ffc127');
        path('M-29 20Q-11 16 -12 1L-5 6Q1 2 7 -19Q14 4 24 14L33 21Z','#fff6a3');
        path('M-46 22L-34 13L-28 19L-19 16L-7 23L7 20L22 12L41 21L49 27H-52Z','#722640',ink,2);
        line('M-36 19L-22 23L-19 20L-8 25M14 20L21 15L35 22','#ff7c27',2);
        line('M-39 -11Q-33 -7 -32 -3M14 -31Q25 -24 22 -7M31 -16Q38 -11 36 -6','#ffdda2',1.8);
        path('M-21 -13L-24 -6L-20 -2L-18 -8Z M-7 -27L-5 -38L-1 -35Z M26 -2L24 6L31 0Z',sun)
      },124,112);
      for(let j=0;j<5;j++){
        const q=(j*.427+k*1.65)%1;
        glint(-41+20*j,2-50*q,2.1*Math.sin(q*Math.PI),sun)
      }
    }
  }
  function iceFang(){
    // The opening between the two jaws keeps the wolf's face visible.
    path('M-39 -24L-8 -11L-20 -29L12 -17L5 -26L34 -13L54 -5L32 -3L17 -5L12 2L5 -5L-4 -5L-9 0L-12 -8L-19 -10Z',grad(-29,0,ice,'#81e8fe','#4377cb','#163361'),ink,2.5);
    path('M-32 18L-3 15L-14 24L20 14L17 21L47 6L25 6L21 0L14 5L7 3L2 9L-12 8Z',grad(4,23,'#a8fbff','#5ba3ee','#30418d'),ink,2.2);
    path('M-29 -18L-3 -8L-10 -20L16 -13L13 -20L42 -7L13 -10L8 -11L-1 -13L2 -8L-17 -13Z M-3 16L18 9L25 10L32 9L11 15L13 11Z',ice);
    line('M-26 -25L-42 -30M3 -17L-5 -23M18 -11L25 -8M-8 20L-19 23','#c8faff',1.5)
  }
  function snow(h,f){
    const t=h.age;
    if(h.form==='fang'){
      pen.scale(f.w/53,f.h/26);
      // At close range keep the bright teeth on the leading edge.
      if(h.lunge)pen.translate(2,2);
      part('fang',iceFang,128,74);
      flecks(t,3,45,27,light[3],5);
      glint(32,-6,2.25,ice)
    }else{
      // The bird drops a quill which pitches down with the arc.
      const q=clamp(t/.86,0,1);
      pen.rotate(Math.atan2(582-h.y-119*Math.PI*Math.cos(Math.PI*q),Math.abs(h.tx-h.x)+93)*.63);
      part('quill',()=>{
        path('M43 0L10 -21L-4 -19L-17 -29L-12 -17L-38 -23L-27 -11L-43 -8L-30 0L-43 7L-18 12L-24 23L-2 18L-13 28L10 19Z',grad(-29,28,ice,'#89d9fb','#3972c6','#182667'),ink,2.4);
        path('M-31 -19L-8 -10L-11 -18L7 -10L3 -16L27 -6L13 -6L18 -1L-18 -6L-14 -11Z M-22 16L17 3L4 12L7 12L-9 19L-5 14Z',ice);
        path('M-42 0L-8 -3L4 -7L35 0L-7 5Z','#4061a7',deep,1.6);
        path('M-21 0L-1 -3L34 0L0 2Z',sun);
        gem(1,0,6,light[3])
      },104,70);
      glint(25,0,2.6,ice);flecks(t,-10,42,18,'#b4faff',4)
    }
  }
  function breaker(){
    path('M-63 38Q-36 27 -34 -4L-45 0C-21 -53 39 -63 65 -6Q34 -23 24 -2C15 16 42 34 66 41Q25 47 -16 43L-11 39Q-30 45 -63 38Z',grad(-45,45,'#b5fff1','#0ecfc0','#1d91ba','#273669'),ink,2.7);
    path('M-52 33Q-18 11 -21 -13Q-11 -10 -16 4Q-4 -28 31 -26C8 -24 10 -1 5 1C-4 12 9 34 29 40Q8 36 -9 25L-6 31Z','#0e678a');
    path('M-40 12Q-25 0 -31 -7L-38 -6L-23 -22L-28 -23C-2 -50 32 -54 58 -17Q49 -22 39 -19L44 -14Q32 -21 20 -11L20 -18Q-1 -12 1 5Q-7 1 -3 -8L-16 5Q-18 -1 -16 -8Q-31 9 -40 12Z',grad(-47,14,foam,'#85fff2','#37dacb'),'#144467',1.3);
    path('M-32 -9Q-17 -24 -8 -26L-13 -19L0 -28L-6 -18Q18 -34 39 -24Q20 -39 -3 -32L6 -38Q-14 -35 -32 -9Z',ice);
    line('M-44 33Q-16 29 -10 10M-39 37Q-16 34 -10 26M5 -9Q8 -20 26 -22M17 7Q19 28 44 37',foam,2.15);
    line('M-24 37Q-15 36 -8 31L-9 37L12 39M11 10Q11 31 36 37','#5cebbf',2.5);
    for(const [x,y,r] of [[-36,24,3],[-21,12,2.5],[7,24,3],[52,-10,3],[41,-5,2],[-39,-15,2],[7,-36,3]]){
      oval(x,y,r,r,foam);oval(x+.5,y+.7,r*.55,r*.55,'#50bcca')
    }
  }
  function column(){
    path('M-25 94C-9 44 -45 2 -22 -44L-31 -72L3 -96L32 -71Q8 -24 21 1Q35 41 18 62L29 97L-5 100Z',enamel(-28,0,25,3,'#5dd8ed','#7870e7','#2ca7d9','#53dae9','#184990'),ink,2.2);
    path('M-23 -63Q-10 -32 13 -14Q-1 -26 10 -68L-6 -77Z M-10 74Q-19 32 -11 -9L3 23L-3 15Q-4 47 18 74L-3 64L7 83Z','#13418894');
    line('M-13 -58C-29 -15 19 -4 14 37Q15 52 6 63M-24 -10Q-28 10 -14 35M-14 83Q-14 40 15 31M-4 -35Q13 -7 20 -39','#ccf7ff',2);
    line('M-23 -42Q-27 13 7 8M-11 -55Q32 -37 4 -6M-20 61Q-14 18 24 5','#9bf4df',2.5)
  }
  function spray(){
    path('M-33 24Q-20 0 -39 -6Q-25 -8 -22 -2Q-40 -22 -13 -31Q-15 -23 -12 -20Q-6 -30 5 -35Q0 -25 11 -18Q21 -33 32 -26Q23 -20 23 -12Q40 -13 40 -3Q26 -7 23 10L32 25Q4 18 -5 30L-6 23Q-23 14 -33 24Z',grad(-35,29,ice,'#60ffeb','#349bd0','#514598'),deep,2.2);
    path('M-27 -8Q-26 -24 -16 -25Q-20 -15 -11 -10Q-10 -18 -4 -21Q-3 -7 7 -9Q21 -13 23 -20Q22 -5 13 3Q25 -2 26 0Q16 6 14 14Q9 8 -3 13Q-3 -3 -17 -6L-11 1L-23 -3Z',foam);
    line('M-21 12Q-12 5 -8 17M3 -16L8 -14M16 21L23 16 M-1 2L1 6','#a2f9ff',2.2)
  }
  function surf(h,f){
    const t=h.age,wave=h.form==='tide';
    if(wave){
      pen.scale(1,.96+.07*Math.sin(t*12));
      part('breaker',breaker,152,106);
      for(let j=0;j<4;j++){
        const q=(t*2+j*.27)%1;
        const r=Math.sin(Math.PI*q)*(j%2?2.9:1.85);
        oval(15+j*8+q*16,-29+q*57-12*Math.sin(Math.PI*q),r,r*1.09,foam)
      }
    }else{
      const size=f.h;
      pen.save();pen.scale(1,(size-6)/100);part('column',column,92,216);pen.restore();
      // A separate crown and collar keep the crest's detail at every height.
      pen.save();pen.translate(0,-size+33);pen.rotate(.08*Math.sin(t*14));part('spray',spray,100,88);pen.restore();
      for(let j=0;j<4;j++){
        const k=(j*.25+2*t)%1,r=(1+Math.sin(Math.PI*k))*(j%2?1.9:1.5);
        const x=(j%2?1:-1)*(27+10*Math.sin(k*3.14)),y=(.77-1.42*k)*size;
        oval(x,y,r,r,foam,deep,.85)
      }
      pen.save();pen.translate(0,size-13);
      path('M-39 9Q-28 2 -34 -11L-18 -2L-10 -10L-11 0Q4 -9 1 -15Q12 -12 14 -3L31 -14L28 2L41 5Q12 17 -39 9Z','#35cbea',shade[4],1.8);
      line('M-31 5Q-16 3 -10 6L-6 0Q3 -2 6 4L21 -2L20 6L29 3',ice,2);
      pen.restore()
    }
  }
  function steel(h,f){
    if(h.form==='spear'){
      pen.scale(f.w/76,f.h/19);
      part('spear',()=>{
        path('M-76 -1L-50 -5L-12 -5L-12 -15L5 -11L-1 -18L20 -10L40 -10L35 -7L75 0L35 7L40 10L20 10L-1 18L5 11L-12 15L-12 5L-50 5Z',grad(-18,18,'#fffce1','#f4b342','#7c423b','#ffca69','#492439'),ink,2.7);
        path('M-28 -5L-39 -13L-11 -9L8 0L-14 9L-42 13L-24 4L-9 0Z','#9e392b',deep,1.6);
        path('M4 -8L33 -7L30 -4L69 0L32 4L35 7L4 8L13 0Z',grad(-8,9,ice,'#8da7bf','#374769'),ink,1.4);
        path('M12 -4L59 0H14L19 -1Z M-65 -2H-30L-21 0L-50 1Z',ice);
        line('M-22 -7L-21 5M-17 -8V8M-12 -10V10M-5 -8L7 -4M-2 8L8 4',sun,2);
        gem(0,0,6,'#ff8c35')
      },164,48);
      glint(32,0,2.8,ice)
    }else{
      // The sword is embedded tip-first in the floor. Its wings fold out
      // of the descending blade, avoiding a rotated, stretched spear.
      const k=clamp((h.age-.75)/.29,0,1);
      part('sword',()=>{
        path('M0 -116L9 -107L5 -99V-79L12 -72L15 -49L11 14L0 35L-12 14L-15 -49L-12 -72L-5 -79V-99L-9 -107Z',grad(-116,32,sun,'#d4953e','#39416a','#10152a'),ink,2.8);
        path('M0 -72L12 -54L10 11L0 32L-10 11L-12 -54Z',enamel(-10,-62,10,-62,'#fff9d5','#88c3ea','#334b89','#bfdfff','#fff2c2'),deep,1.8);
        path('M-9 -57L0 -48L-3 12L-8 6Z',ice);
        path('M0 -61L5 -48L0 18L-1 -23L-5 -48Z','#354e81');
        line('M-6 -94L6 -91M-6 -88L6 -85M0 -48L0 -27',sun,1.8);
        gem(0,-106,6,'#89d9ff')
      },44,166,-22,-124);
      pen.save();pen.translate(0,-66);pen.scale(.74+.26*Math.sin(2.5*k),1);
      part('crossguard',()=>{
        path('M-35 -24L-28 -20L-8 -8L0 -16L8 -8L28 -20L35 -24L31 -8L23 -6L26 -3L12 0L9 10L0 16L-9 10L-12 0L-26 -3L-23 -6L-31 -8Z',grad(-26,16,sun,'#e4a034','#6e3141'),ink,2.5);
        line('M-29 -18L-11 -6L-6 4L0 8L6 4L11 -6L29 -18',sun,1.6);
        gem(0,0,8,'#ffac3d')
      },82,60);pen.restore();
      glint(0,-55+56*k,2.65,ice)
    }
  }
  function gale(h){
    const t=h.age;
    if(h.form==='gust'){
      pen.rotate(t*7.2);
      part('vane',()=>{
        for(let j=0;j<3;j++){
          pen.rotate(TAU/3);
          path('M-6 2Q-30 -2 -18 -22Q-17 -14 -11 -16Q-8 -29 7 -32Q-5 -22 13 -11L9 -9Q9 -1 -6 2Z',grad(-34,2,'#fff7a3','#5eecbd','#0c9892','#113253'),ink,2.3);
          line('M-14 -8Q-9 -3 -4 -6L-6 -13L0 -20Q-2 -14 7 -11',sun,1.5);
          line('M-25 -1Q-28 -17 -16 -24',foam,1.4)
        }
        gem(0,0,7,'#ffe076')
      },78,78);
      glint(0,0,2.1,ice)
    }else{
      const k=clamp((t-.84)/.27,0,1);
      // Hollow wooden mallet and two spreading pressure crests.
      for(const d of [1,-1]){
        pen.save();pen.scale(d,1);pen.translate(k*13-8,0);
        part('peal',()=>{
          path('M27 -1Q68 13 91 -15L83 -12Q98 -17 95 -33Q111 -22 103 -8Q111 -9 115 -19Q115 5 88 9Q95 12 102 12Q77 24 55 16L36 19Z',grad(-33,20,sun,'#79f7b8','#22af98','#174351'),ink,2.4);
          line('M47 8Q73 14 92 -4M93 4Q100 1 105 -6M70 1L81 -3',sun,2.1);
          path('M40 4Q66 13 93 -8L83 4Q57 13 40 4Z',foam)
        },104,66,20,-39);pen.restore()
      }
      pen.save();pen.translate(0,6-13*Math.sin(Math.PI*k));
      part('hammer',()=>{
        path('M-8 -7V-43L0 -48L8 -43V-8Z',grad(-46,-5,'#a5ffda','#5e3a31','#835534'),ink,2.5);
        path('M-45 -21L-23 -15H23L45 -21V17L22 13H-22L-45 17Z',grad(-20,19,sun,'#ba703e','#662635','#2f1d2e'),ink,3);
        line('M-36 -19V14M36 -19V14M-30 -15V11M30 -15V11','#ffd876',3);
        line('M-26 1Q-17 -13 -10 -3L-16 4Q-20 1 -17 -2M26 1Q17 -13 10 -3L16 4Q20 1 17 -2','#ffd7a2',1.35);
        gem(0,-2,12,'#47fee4')
      },106,82,-53,-55);
      pen.restore()
    }
  }
  function nova(){
    path('M-15 0L-5 -5L-2 -16L4 -6L18 0L4 6L-2 16L-5 5Z',grad(-15,15,'#ffe8d3','#feca7e','#7f4ea1'),deep,2.5);
    path('M-12 0L-3 -3L-1 -11L2 -3L14 0L2 3L-1 11L-3 3Z','#9350c9');
    path('M-7 0L0 -5L12 0L0 5Z',foam);glint(0,0,2.5,ice)
  }
  function moon(){
    path('M-10 -17C19 -15 19 15 -10 17C2 8 2 -8 -10 -17Z',grad(-17,17,ice,'#8aeaff','#4c74df'),deep,2.5);
    line('M-3 -14Q13 -8 8 5',ice,1.5);
    gem(-7,0,5,'#e3b8ff')
  }
  function sky(h,f){
    const out=h.form==='expand',d=out?1:-1,r=Math.max(46,f.r),k=Math.min(1,f.r/46);
    const c=out?'#bc78fe':'#64d7ff',white=out?'#ffecad':ice;
    if(f.safe)pen.globalAlpha*=.29;
    pen.scale(k,k);
    // Both rim lights sit within the collision band. Its centre stays empty.
    oval(0,0,r,r,null,'#261445b7',14);
    oval(0,0,r,r,null,c,9);
    oval(0,0,r+d*3,r+d*3,null,white,2.1);
    oval(0,0,r-d*6,r-d*6,null,'#202050c5',1.6);
    pen.rotate(d*h.age*.83);
    const size=.58+.42*clamp(f.r/190,0,1);
    for(let j=0;j<8;j++){
      pen.rotate(TAU/8);pen.save();pen.translate(r,0);pen.scale(d*size,size);
      if(out)part('nova',nova,46,48);
      else part('moon',moon,42,46);
      pen.restore();
      pen.save();pen.rotate(TAU/16);
      glint(r,0,size*(1.5+.5*Math.cos(j*2+h.age*12)),white);
      pen.restore()
    }
  }
  function solarTongue(){
    path('M-28 50C-28 37 -41 18 -25 -6Q-26 14 -18 12Q-28 -12 3 -60Q-3 -37 15 -23L14 -35Q27 -31 24 0Q32 -7 31 -11Q43 3 27 31L35 29L24 53L5 60L-10 55L-18 58Z',grad(-59,60,'#ffe484','#ff8c29','#ef511b','#803144'),deep,2.5);
    path('M-10 52Q-24 45 -29 24L-21 33Q-14 18 -22 9Q-15 11 -12 16Q-17 -5 -2 -29Q-2 -13 11 -15Q18 -10 17 9Q24 -1 24 -10Q35 12 18 37L25 34Q19 52 7 52Z',grad(-25,48,'#fff9d1','#ffe646','#fe9328'));
    path('M-7 45C-18 34 -13 21 -5 12L-6 -3Q14 7 9 25L18 19Q17 35 1 48Z','#ffffcd');
    line('M-17 -12Q-13 -26 -6 -31M9 -22Q19 -16 19 -7M23 26Q29 21 29 8',sun,1.6)
  }
  function lance(){
    path('M-167 0L-136 -6L-120 -12L-124 -7L-78 -12L-86 -7L-36 -16L-45 -10L31 -14L17 -9L88 -13L81 -9L130 -13L127 -8L166 0L128 9L134 13L75 8L90 12L37 10L42 15L-40 10L-38 16L-101 9L-90 14L-140 6Z',grad(-15,15,'#d85c29','#ffd752','#fffbe3','#ffbb21','#e24c23'),deep,2.5);
    path('M-150 0L-109 -5L-35 -3L-65 -7L14 -4L9 -8L71 -4L109 -5L152 0L126 4L131 7L68 4L72 8L-28 4L-9 8L-103 4L-97 7Z','#fff9c6');
    line('M-126 0L147 0','#fff',4);
    path('M116 -8L133 -12L153 0L133 12L115 8L132 6L142 0L132 -6Z','#ff9a27','#7e3238',1.7);
    gem(131,0,6,'#ff751a')
  }
  function day(h){
    const t=h.age;
    if(h.form==='ray'){
      part('lance',lance,356,48);
      for(let j=0;j<3;j++){
        const k=(t*2.8+j/3)%1;
        glint(-129+245*k,0,1.4+1.4*Math.sin(Math.PI*k),ice)
      }
      glint(155,0,2.9,sun)
    }else{
      flecks(t,-13,33,42,sun,4);
      pen.save();pen.translate(0,55);pen.scale(.96+.047*Math.cos(t*22),.98+.044*Math.sin(t*27));pen.translate(0,-55);
      part('sunfire',solarTongue,94,132);pen.restore();
      pen.translate(0,19);pen.rotate(t*5);
      part('corona',()=>{
        for(let i=0;i<7;i++){
          pen.rotate(TAU/7);
          path('M-7 -5Q-14 -20 2 -24Q0 -18 6 -8Z',grad(-23,-10,'#ffef86','#e86b1a'),'#68223a',1.65)
        }
        oval(0,0,14,14,grad(-16,12,'#693047','#1b1234'),deep,3.6);
        oval(0,0,13,13,null,sun,2);gem(0,0,6,'#ff9e42')
      },60,60)
    }
  }
  function reply(h){
    // Keep the telegraph and the lock timing shared with the boss fields.
    if(h.age<0){warningCircle(0,0,188,clamp(1+h.age/h.wind,0,1));return}
    const k=clamp(h.age/.135,0,1),l=h.l,c=light[l],dark=shade[l];
    const crest=()=>{
      path('M-6 -57Q9 -23 4 -10L13 0L4 11Q7 33 -6 58L-3 25L-13 16L-9 1L-15 -10L-6 -18Z',grad(-56,56,dark,c,ice,c,dark),deep,2);
      path('M-9 -1L-2 -26L0 -8L9 0L0 9L-3 29Z',dark);
      line('M-3 -37L0 -17M-2 42L1 17',sun,1.5);
      gem(-1,0,5,c)
    };
    oval(0,0,188,188,c+'30',deep,7);
    oval(0,0,188,188,null,c,4.1);
    oval(0,0,184,184,null,ice,1.8);
    const r=63+116*Math.sqrt(k);
    oval(0,0,r,r,null,dark+'6a',8);oval(0,0,r,r,null,c+'e3',3.5);
    pen.rotate(.31*k);
    for(let j=0;j<8;j++){
      pen.rotate(TAU/8);pen.save();pen.translate(181,0);
      part('reply'+l,crest,42,128);pen.restore();
      pen.save();pen.rotate(TAU/16);
      glint(186,0,1.8+2.3*Math.sin(Math.PI*k),ice);
      pen.restore()
    }
  }
  function landing(h,f){
    // A low, flat footprint ties each moving hazard to the ground.
    // Only the fully expanded shapes make a contact splash.
    const t=h.age,c=light[h.l];
    if(f.y+f.h<601||!(h.form in flight||h.form==='fire'||h.form==='root'||h.form==='tide'||h.form==='spout'||h.form==='flare'))return;
    const age=t-(flight[h.form]??0),w=f.w;
    pen.save();pen.translate(0,620-f.y);
    oval(0,1,w*.98,4,'#08132694');
    oval(0,0,w*.81,2.4,c+'88');
    if(h.form in flight&&age>=0&&age<.24){
      const k=age/.24;
      pen.globalAlpha*=1-k*k;
      pen.save();pen.scale(w*(.47+.64*Math.sqrt(k))/40,.62+k);
      path('M-42 0Q-34 -6 -12 -5Q-42 -1 -30 1Q4 7 34 1Q43 -1 15 -5Q39 -5 42 0Q42 6 0 6Q-42 5 -42 0Z',sun);
      pen.restore();
      for(let i=0;i<6;i++){
        const d=i%2?1:-1;
        pen.save();
        pen.translate(d*(i%3*.22+.58)*w*Math.sqrt(k),-4-(35+18*(i%3))*Math.sin(k*Math.PI));
        pen.rotate(i*2+d*k*3);pen.scale(.76,.76);fragment(h.l);
        pen.restore()
      }
    }
    pen.restore()
  }
  function draw(h,f){
    pen.save();pen.translate(f.x,f.y);
    if(h.spent)pen.globalAlpha*=.32;
    if(h.form==='reply')reply(h);
    else if(f.r)sky(h,f);
    else{
      if(f.angle!=null)pen.rotate(f.angle);else pen.scale(h.dir,1);
      if(f.shape!=='seed')landing(h,f);
      if(f.shape==='seed')seed(h);
      else switch(h.form){
        case 'drop':case 'root':bramble(h);break;
        case 'petal':case 'bloom':cherry(h,f);break;
        case 'fire':case 'ember':lava(h);break;
        case 'fang':case 'leap':snow(h,f);break;
        case 'tide':case 'spout':surf(h,f);break;
        case 'sword':case 'spear':steel(h,f);break;
        case 'bell':case 'gust':gale(h);break;
        case 'flare':case 'ray':day(h);break;
      }
    }
    pen.restore()
  }
  return {charge,draw}
})();
