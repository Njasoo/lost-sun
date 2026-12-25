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
    path('M-93 -5 Q-27 -4 0 -15 L13 0 L0 15 Q-26 4 -93 5Z','#9efaff94');
    path('M-74 0 L-3 -5 L11 0 L-3 5Z','#fffce6');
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
    halo(x,y,22+flash*15,glow+'99');glint(x,y,3.5+flash*2.8,'#fff');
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
 path('M-14 -2 H4 V3 H-14Z','#ac4236',ink,1.7);
 if(id===5){
   path('M4 -5 L31 -7 L68 -1 L30 6 L4 4Z','#192443',ink,1.8);
   path('M4 -4 L31 -6 L68 -1 L28 0Z','#c1e3fc');
   path('M7 4 L26 1 L66 -1 L30 6Z','#6999c3');
   path('M10 -4 L16 0 L10 4 L6 0Z','#ff3354');
 }else if(id===3){
   path('M3 -4 Q23 -8 30 -16 L29 -9 L50 -14 L47 -9 L68 -17 Q51 5 4 5Z',grad(-17,6,'#fff28f','#ff9721','#a51d24'),ink,1.5);
   path('M7 1 L36 -6 L32 -2 L60 -11 Q44 1 8 3Z','#fffbbe');
 }else{
   path('M4 -3 Q37 -3 68 -10 Q59 1 4 3Z',grad(-10,3,id?'#ffb65e':'#aaefff','#fbfff2',id?'#ee8a21':'#5489af'),ink,1.4);
   path('M6 1Q49 -2 65 -8',null,'#ffffff',1.6);
   if(!id)glint(16,-1,1.85,'#99ffff');
 }
 oval(4,0,2.6,8,gold,ink,1.5);oval(-4,0,4,4,'#254363',ink,1.5);
 pen.restore()
}
function shuriken(a,k){
 pen.save();pen.rotate(a);pen.scale(k,k);
 halo(0,0,26,'#6ec6ffa8');
 for(let i=0;i<4;i++){
   pen.rotate(TAU/4);
   path('M-7 -4 L4 -18 Q2 -9 9 -6 L5 0 L0 4Z',grad(-18,2,'#fffdee','#7ab3da','#242849'),ink,1.6);
   path('M-7 -4L4 -18 L0 -6Z','#e9fffb')
 }
 oval(0,0,4,4,ink,gold,1.7);pen.restore()
}
