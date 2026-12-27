function drawBlade(a){
  const q=a.slash;
  if(!q)return;
  const finisher=q.combo===3,up=q.combo===2;
  const k=(a.time-q.at)/(q.down?.25:finisher?.31:.2);
  if(k<0||k>=1)return;
  if(pen.gpu)return pen.live('blade',q.x-240,q.y-240,480,480,()=>drawBlade(a));
  const ease=1-(1-k)**3,flash=Math.sin(Math.PI*Math.min(1,k*1.15));
  const radius=q.radius||(finisher?185:143);
  const fading=1-Math.max(0,(k-.36)/.64)**1.35;
  const fox=skins[skin].id===3,goldLight='#ffffc9',teal=fox?'#ffc360':'#8fdaff',mint=fox?'#fff5b4':'#eaffff';
  const glow=fox?'#ff5418':finisher?'#ffa126':q.down?'#339cfe':'#16dcf6',core=finisher?'#fff280':teal;
  const edge=fox?'#99252c':finisher?'#8b3b24':'#074788';
  pen.save();
  pen.translate(q.x,q.y);pen.rotate(q.angle);
  pen.scale(1,up?-1:1);
  pen.lineCap=pen.lineJoin='round';
  const opacity=pen.globalAlpha*fading;
  pen.globalAlpha=opacity;
  // A tapered ribbon follows the circumference, with a rounded leading edge.
  function ribbon(r,begin,end,width,fill,line,lw){
    if(end<=begin)return;
    const span=end-begin;
    pen.beginPath();pen.arc(0,0,r,begin,end);
    for(let i=25;i>=0;i--){
      const f=i/26,theta=begin+span*f;
      const inner=r-width*Math.sin(Math.PI*f)**.78*(.45+.85*f);
      pen.lineTo(Math.cos(theta)*inner,Math.sin(theta)*inner);
    }
    pen.closePath();pen.fillStyle=fill;pen.fill();
    if(line){pen.lineWidth=lw;pen.strokeStyle=line;pen.stroke()}
  }
  function line(r,begin,end,col,w){
    pen.beginPath();pen.arc(0,0,r,begin,end);
    pen.lineWidth=w;pen.strokeStyle=col;pen.stroke();
  }
  const r=radius*(.89+.11*Math.min(1,k*4)+.025*ease);
  const start=q.down?-.91:-1.65,end=start-2*start*(.53+.47*Math.min(1,ease*1.32));
  if(q.down){
    const tip=r-1;
    pen.save();pen.translate(tip,0);
    printPart('plunge'+fox,()=>landingFeather(fox),-101,-20,120,40,2);
    pen.restore();
    if(q.hitAt!=null){
      const v=(a.time-q.hitAt)/.15;
      if(v<1){
        pen.save();pen.translate(q.hitY-q.y,q.x-q.hitX);pen.globalAlpha*=1-v;
        oval(0,0,6+v*11,21+v*45,null,'#ffeb9e',3);
        halo(0,0,48,'#fff6afbf');glint(0,0,8,'#fff');pen.restore();
      }
    }
  }
  const dir=finisher?TAU*ease*.35:0;
  if(finisher){
    // Two overlapping half-moons resolve into a complete solar ring.
    line(r-3,0,TAU,'#ff8d333f',15);
    line(r-3,0,TAU,'#ffdb72dd',2.6);
    line(r-1,0,TAU,'#fffec9',1.4);
    pen.rotate(dir);
  }
  for(let arc=0;arc<(finisher?2:1);arc++){
    if(arc)pen.rotate(Math.PI);
    const front=finisher?1.65:end;
    const from=start+Math.max(0,k-.5)**2*(q.down?2:5);
    const wide=(finisher?25:22)*(1-.48*k);
    const g=pen.createRadialGradient(0,0,r*.45,0,0,r);
    g.addColorStop(0,glow+'00');g.addColorStop(.65,glow+'24');g.addColorStop(1,glow+'88');
    ribbon(r,from,front,r*.55,g);
    ribbon(r+6,from+.12,front,wide+13,glow+'44');
    ribbon(r,from,front,wide,grad(-r,r,core,glow,core),edge+'ba',1.35);
    ribbon(r,from+.07,front,wide*.52,finisher?goldLight:mint);
    line(r-.4,from+.16,front-.07,'#ffffff',1.6);
    ribbon(r-16,from+.45,front-.06,wide*.43,core+'b9');
    ribbon(r-37,from+.04,front-.49,wide*.26,core+'a4');
    ribbon(r+10,from+.25,front-.46,3.7,'#ffeb88','#833d3099',.9);
    line(r+11,from+.31,front-.47,'#fff6c7',1.13);
    line(r-31,from+.69,front-.1,goldLight,1);
    for(let i=0;i<12;i++){
      const phase=i*.618%1;
      const ang=from+(front-from)*((i+.5)/12);
      const yr=i%3===0?r-32+21*phase:r+5+phase*(7+16*k);
      pen.save();pen.rotate(ang);pen.translate(yr,0);
      if(i%3===0){
        glint(0,0,(1.5+flash*1.9)*(i===6?1.35:.8),goldLight);
      }else{
        const len=(4+phase*17)*(1-.45*k);
        path('M0 3 Q-2.5 0 0 -'+len+' Q3 -2 0 3Z',i%2?mint:'#ffdf73');
      }
      pen.restore();
    }
    if(fox){
      for(let j=0;j<5;j++){
        const ang=from+(front-from)*(j+.6)/5;
        pen.save();pen.rotate(ang);foxWisp(r-16+5*Math.sin(j*7),0,0,.62+.19*Math.sin(j*2+k*5));pen.restore()
      }
    }else{
      ribbon(r+16,from+.15,front-.09,2.4,ice);
      ribbon(r-25,from+.55,front-.15,3,glow);
      line(r+3,from+.18,front-.08,gold,1.2)
    }
    const wave=from+(front-from)*(.25+.75*ease);
    const x=Math.cos(wave)*(r-5),y=Math.sin(wave)*(r-5);
    halo(x,y,22+flash*15,glow+'99');
    pen.save();pen.translate(x,y);pen.rotate(wave);pen.scale(.7+flash*.5,.7+flash*.5);
    printPart('spark'+fox+finisher,()=>slashSpark(fox,finisher),-24,-31,48,60,2);
    pen.restore();
  }
  if(finisher){
    for(let i=0;i<8;i++){
      pen.rotate(TAU/8);
      pen.save();pen.translate(r-5,0);
      const z=.62+flash*.44;
      pen.scale(z,z);
      halo(0,0,26,'#fff06eb3');
      path('M-21 0 L-4 -4 L0 -12 L4 -4 L22 0 L4 4 L0 12 L-4 4Z','#ffbf49','#a64728',1.2);
      path('M-16 0 L-3 -2 L0 -9 L2 -2 L16 0 L2 2 L0 9 L-3 2Z','#fffde2');
      pen.restore();
    }
  }
  pen.restore();
}

function katana(x,y,angle,k,id=6){
 pen.save();pen.translate(x,y);pen.rotate(angle);pen.scale(k,k);
 printPart('weapon'+id,()=>forgeBlade(id),-18,-21,90,34,4);
 pen.restore()
}
function forgeBlade(id){
 const fox=id===3;
 path('M-14 -2.5H4V3H-14Z',grad(-3,3,'#aa4537','#861834','#481329'),ink,1.56);
 for(let n=0;n<4;n++){
   pen.save();pen.translate(-13+n*3.7,-.25);
   path('M0 -2L1.9 -.1L0 2L3.6 .1Z','#ffcb69');
   incise('M.2 -2L2 0L.4 2','#34192a',.77);pen.restore()
 }
 path('M-15 -2.6H-13V2.7H-15Z',gold,ink,.86);
 if(id===5){
   path('M4 -5L31 -7L68 -1L30 6L4 4Z','#192443',ink,1.8);
   path('M4 -4L31 -6L68 -1L28 0Z','#c1e3fc');
   path('M7 4L26 1L66 -1L30 6Z','#6999c3');
   path('M10 -4L16 0L10 4L6 0Z','#ff3354')
 }else if(fox){
   const flame='M3 -4Q23 -8 30 -16L29 -9L50 -14L47 -9L68 -17Q51 5 4 5Z';
   path(flame,grad(-16,6,'#fffaba','#ffae21','#e44319','#80202b'),ink,1.7);
   path('M6 -3L15 -6L12 -3L25 -9L28 -14L26 -6L43 -12L40 -8L60 -13L44 -5L45 -8L30 -1L34 -6L7 3Z',grad(-14,4,'#fffdba','#f88217','#bc2117'));
   path('M7 1Q21 -3 34 -9L31 -4L46 -8L43 -5L65 -15Q43 1 8 3Z',grad(-13,1,'#fffdd1','#ffef70','#ff8d17'));
   incise('M8 3Q45 2 63 -13M18 .8L24 -1L23 -.3L34 -3M39 -10L47 -12L44 -9M16 -7L7 -4.7','#fffcd2',1.02);
   engrave(flame,()=>{facets(336,7,-15,60,18,70,'#fff5b8',.43);halo(32,-4,12,'#ffca33a3')});
   path('M6 -3L12 -4L10 -2L16 -2L12 2L6 4Z','#83152c','#f59632',.67);
   glint(27,-5,1,'#fffec0')
 }else{
   const blade='M4 -3.7Q37 -3 68 -10Q59 1 4 3.4Z';
   path(blade,enamel(4,2,65,-12,'#5d89a6','#eef6ee','#94b4cd','#526f91','#f9ffff','#64a7cc'),ink,1.7);
   path('M5 -2.9Q42 -3 66 -9L58 -5Q30 -.6 5 .5Z',enamel(5,0,60,-14,'#3a526a','#accdd9','#5685a3','#f4fffc','#86a1bc'));
   incise('M8 2.5Q51 .2 66 -8.7','#fffef2',1.27);
   incise('M8 -2Q41 -2.7 56 -6.3','#263450',.61);
   incise('M13 1Q16 -1 20 .6T27 -.2T34 -.8T40 -1.9T48 -3.4T55 -4.7','#ecffff',.51);
   path('M6 -3.1L9 -2.9L13 0L10 2.8L6 3.6Z','#e1a438','#833833',.6);
   glint(42,-3,1.4,ice)
 }
 // Hand guard, cord wrapping and lacquered knuckle plates.
 path('M.6 -6L3 -8.7L5.8 -7L7 -3L6 6L3 8.3L1 6Z',enamel(.3,0,6.7,0,'#a24f22','#ffcc57','#fff9ac','#ad5221'),ink,1.33);
 path('M1 -5L3 -7L4.4 -4L4 5L3 6L1 4Z','#601527');
 gemInlay(3,-.4,1.95,fox?'#ff7c22':'#e9331e');
 path('M-9 -2L-7 -5L-2 -5L1 -2L0 3L-5 5L-9 3Z',grad(-5,5,'#7b8dab','#283653','#0c1932'),ink,1.24);
 path('M-8 -1L-7 -3L-2 -4L-.2 -1L-3 1L-7 1Z',grad(-4,1,fox?'#ffdeb3':'#f77b42',fox?'#e0652e':'#8c1b2a'),ink,.54);
 incise('M-6 2L-5 3.6M-3.8 1.8L-3 3M-6 -2.8L-3 -3.2',gold,.57)
}
function shuriken(a,k){
 pen.save();pen.rotate(a);pen.scale(k,k);
 printPart('moonsteel',()=>{
   halo(0,0,26,'#6ec6ffa8');
   for(let i=0;i<4;i++){
     pen.rotate(TAU/4);
     path('M-7 -4L4 -18Q2 -9 9 -6L5 0L0 4Z',enamel(-5,-10,8,-6,'#c8faff','#f4fcff','#77b7d7','#273354','#182846'),ink,1.6);
     path('M-7 -4L4 -18L-1 -6Z','#e9fffb');
     path('M-1 -5L2 -13L2 -8L6 -6L4 -4Z','#365186');
     incise('M-4 -5L2 -14M3 -9L5 -7','#93ffff',.77);
     path('M0 -6L2 -9L2 -6Z','#fffab5');rivet(-4.8,-4.9,.82)
   }
   oval(0,0,5.2,5.2,grad(-5,5,'#fff2b6','#b95932','#ffe79c'),ink,1.28);
   oval(0,0,3.6,3.6,'#091129',gold,.53);
   incise('M-2 1Q-2 -2 1 -2','#3f6990',.85);glint(-3,-3,.81,'#fff')
 },-26,-26,52,52,4);
 pen.restore()
}
