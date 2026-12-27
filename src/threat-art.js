// Independent animation cycles for the creatures, their natural motion and the spells.
const mistFauna=(()=>{
  const cache=new Map(), dark='#150e2c', violet='#d9a1ff', wine='#5c1036';
  function sprite(id,frame,w,h,ox,oy,render){
    const key=id+frame;
    let c=cache.get(key);
    if(!current(c)) {
      c=layer(w*2,h*2,()=>{
        pen.scale(2,2);pen.translate(ox,oy);
        pen.lineCap=pen.lineJoin='round';
        render();
      });
      cache.set(key,c);
    }
    pen.drawImage(c,-ox,-oy,w,h);
  }
  function wing(side,w,u){
    pen.save();
    pen.scale(side,1);pen.translate(11,1);
    pen.rotate(w*.61+.13);
    pen.scale(1-.085*w*w,1+.12*u);
    const elbow=-17+u*3, tip=-8+u*5;
    const shape=`M-1 -4 Q7 ${elbow+4} 16 ${elbow}
      L15 ${elbow-4} Q29 ${elbow-1} 36 ${tip}
      Q30 ${tip-1} 27 ${tip+7} L30 5 Q19 1 17 10
      Q10 7 3 14Z`;
    path(shape,grad(-18,12,'#b881fc','#6c37a3','#47206b','#281846'),dark,2.3);
    path(`M1 -3 Q8 ${elbow+5} 17 ${elbow+1} Q22 -5 28 4
      Q22 -2 16 ${elbow+6} Q14 1 17 9 Q12 5 13 ${elbow+7}
      Q7 -5 2 12Z`,'#221438');
    path(`M4 -6 Q8 ${elbow+5} 16 ${elbow+1} Q27 ${elbow-1} 34 ${tip}`,null,'#f4b7ff',1.2);
    path(`M17 ${elbow+4} Q22 ${tip-4} 29 ${tip-2} Q23 ${tip-2} 24 0Z`,'#c476ef');
    engrave(shape,()=>{
      incise('M3 6Q9 -9 15 -10M17 -14Q18 -6 27 2M10 8Q15 7 16 3M19 0Q21 -3 25 -1','#ba61c6',.85);
      path('M5 5L11 -5L11 2L13 4L6 9Z',grad(-6,9,'#efacfe','#69269d'));
      for(const [x,y] of [[8,1],[10,-3],[20,-6],[23,-3],[12,6]])fleck(x,y,.79,'#fed7ff')
    });
    rivet(16,elbow,1.58);
    pen.restore();
  }
  function bat(a){
    const w=Math.sin(a),u=Math.cos(a);
    halo(0,0,42,'#d269ff9f');
    wing(-1,w,u);wing(1,w,u);
    pen.translate(0,u*1.6);
    for(const d of [-1,1]){
      pen.save();pen.scale(d,1);
      path('M4 11 Q5 17 11 19 Q12 14 9 10Z','#573680',dark,1.7);
      path('M4 -10 Q8 -20 20 -25 Q21 -11 14 -4Z',grad(-24,-7,'#ad71cf','#483075','#291a47'),dark,2.2);
      path('M9 -12 Q13 -19 18 -21 Q17 -15 14 -9Z','#fc8be3',dark,1.2);
      pen.restore();
    }
    const head='M-18 2 Q-18 -9 -8 -13 L-9 -17 L-3 -14 L0 -18 L4 -14 Q16 -13 18 0 Q21 16 2 17 Q-16 17 -18 2Z';
    path(head,grad(-16,18,'#966dce','#4c367b','#281946','#130f26'),dark,2.4);
    path('M-15 -5 Q-12 -11 -5 -12 L-6 -14 Q2 -10 11 -11 Q7 -10 3 -4 Q-5 -12 -15 -5Z','#c49af3');
    path('M-13 1 Q-11 -8 -2 -5 L3 -2 Q16 -10 17 2 Q19 12 5 14 Q-13 14 -13 1Z','#120e24','#71488f',1);
    for(const [x,r] of [[-4,3.35],[11,2.65]]){
      halo(x,2,10,'#be45ffcc');oval(x,2,r,4.65,'#ed92ff');
      oval(x+.5,1,r*.64,3.2,'#fff3ff');
    }
    path('M0 7 Q3 9 7 7 L6 10 L5 8 L2 8 L1 10Z','#fff0fd');
    printPart('batMask',mistBat,-23,-25,46,40,2);
  }
  function jelly(a){
    const w=Math.sin(a),u=Math.cos(a);
    halo(0,0,44,'#ff65a0b5');
    // Five floating threads with a delayed wave toward each droplet.
    for(let i=-2;i<=2;i++){
      const x=7*i,d=8*Math.sin(a+i*1.5),endY=34-4*Math.abs(i)-3*Math.cos(a+i);
      const ex=x+3*i+d,ey=endY+1.5*u;
      const cord=`M${x} 2 C${x+4*i-d} 15 ${ex-12} 18 ${ex} ${ey}`;
      path(cord,null,wine,3.8);
      path(cord,null,i%2?'#ff729f':'#ffbdd1',1.8);
      oval(ex,ey,2,2.7,'#ffafc9',wine,1);glint(ex,ey-.48,.68,'#fffabc');
    }
    for(const d of [-1,1]){
      pen.save();pen.scale(d,1);
      path(`M13 -2 C24 10 ${30+4*u} ${12+4*w} ${38+3*u} ${1+4*w}
        Q${31+4*u} ${18+4*w} 22 12 L${29+2*u} ${23+4*w} Q13 14 13 5Z`,
        grad(-2,20,'#fa659d','#d52e6b','#f89db7'),wine,1.7);
      pen.restore();
    }
    pen.scale(1+.075*w,1-.08*w);
    oval(0,3,17,14,grad(-8,17,'#540e40','#791451','#ca3978'),wine,2.3);
    path('M-10 10 Q0 15 11 11 Q7 19 -10 10Z','#f590b4');
    for(const [x,r] of [[-4,2.85],[10,2.2]]){
      halo(x,7,7,'#ff6479cf');oval(x,6,r,3.8,'#ffe0be');oval(x+.3,5,r*.67,2.6,'#fffff4');
    }
    const hood='M-23 0 Q-22 -5 -19 -9 C-14 -23 9 -26 17 -13 Q23 -6 24 1 Q21 8 14 2 Q9 5 4 0 Q-3 6 -9 2 Q-16 8 -23 0Z';
    path(hood,grad(-22,5,'#ffb8c4','#ff6ba3','#ed3076','#ac1950'),wine,2.4);
    path('M-19 -4 Q-15 -18 -2 -19 Q-11 -14 -9 -3 Q-14 -7 -19 -4Z','#ff9bbb');
    path('M-6 -5 Q-6 -16 0 -19 Q7 -17 9 -5 Q3 -10 -6 -5Z','#ffb5c6');
    path('M9 -17 Q19 -11 20 -4 Q17 -8 14 -6Z','#e92e73');
    path('M-21 0 Q-15 5 -9 0 Q-4 4 4 -2 Q10 3 14 0 Q19 5 22 1',null,'#ffdeb4',1.65);
    path('M-14 -12 Q-9 -19 0 -19 Q-6 -17 -8 -13Z','#fff2f3');
    oval(12,-10,1.7,1.4,'#ffdee0');oval(-15,-8,1.3,1.1,'#fff5ed');
    printPart('jellyCap',sorbetJelly,-25,-25,50,45,2);
  }
  function drawEnemy(kind,x,y,face,t,charge=0,alpha=1){
    const purple=kind==='bat',q=clamp(charge,0,1);
    const frames=purple?22:34;
    const i=Math.floor((t*(purple?3.35:1.05)%1+1)%1*frames);
    pen.save();pen.globalAlpha*=clamp(alpha,0,1);
    pen.translate(x,y);pen.scale(face,1);pen.imageSmoothingEnabled=true;
    if(q>0)pen.translate(-2*q,Math.sin(q*Math.PI)*2);
    sprite(purple?'bat':'jelly',i,112,100,56,50,()=>{
      if(purple)bat(i*TAU/frames);else jelly(i*TAU/frames);
    });
    pen.restore();
  }
  function bolt(a){
    const w=6*Math.sin(a),u=5*Math.cos(a*2);
    halo(-20,0,40,'#8237efd4');halo(0,0,42,'#b039ffeb');
    const zap=`M0 -9 L-33 ${-10+u} L-26 ${-4+u}
      L-61 ${-10-w} L-51 ${-3-w} L-91 ${u}
      L-43 ${5-w} L-50 ${-4-w} L-17 ${8+u} L-22 ${1+u} L0 11Z`;
    path(zap,'#a948fa','#3e155e',1.65);
    path(`M-6 0 L-27 ${-6+u} L-22 ${3+u} L-55 ${-7-w} L-46 ${1-w} L-76 ${u}`,null,'#f9e2ff',1.9);
    for(const d of [-1,1]){
      const q=5*Math.cos(a+d*1.95);
      path(`M-8 ${d*9} l-17 ${d*8+q} 3 ${-d*6} -22 ${d*7+q} 13 ${-d*7} -24 ${q}`,null,'#bb46ff',2.1);
      glint(-44+u*d,d*16+q,1.2,'#f3ddff');
    }
    oval(0,0,17,17,grad(-18,18,'#e2a3ff','#a04bff','#53209a'),dark,2.3);
    oval(0,0,13,13,'#7722c7','#fdccff',1.4);
    pen.save();pen.rotate(a);
    path('M-16 -4 Q-7 -21 11 -11 L8 -16 Q22 -3 11 10 L18 5 Q9 20 -7 15 L-4 18 Q-21 12 -14 -8Z',null,'#ffaaff',1.85);
    pen.restore();
    halo(1,0,16,'#faafffff');
    path('M4 -13 L-9 2 L-2 2 L-4 12 L9 -3 L2 -3Z','#ffffff','#ffeeff',1.2);
    glint(9,-8,1.25,'white');
  }
  function petalTrail(a){
    const h=Math.sin(a)*5;
    halo(-18,0,37,'#fa2367ab');
    for(const d of [-1,1]){
      path(`M-3 ${10*d} C-29 ${21*d+h} -39 ${-10*d} -76 ${4*d+h}
        Q-53 ${-7*d} -33 1 Q-14 ${7*d} -7 ${-2*d}Z`,d===1?'#f9427bd9':'#ff8d8be6');
    }
    for(let j=0;j<7;j++){
      const k=(a/TAU+j/7)%1,s=1-k*.55;
      pen.save();pen.translate(-14-69*k,Math.sin(a*2+j*2.75)*(13+9*k));
      pen.rotate(.75*Math.sin(a+j));pen.scale(s,s);
      pen.globalAlpha=Math.min(1,k*6,(1-k)*5);
      path('M6 0 Q0 -5 -7 -2 L-4 0 L-7 2 Q0 5 6 0Z',j%2?'#ff5e87':'#ffb3b3',wine,1.15);
      pen.restore();
    }
  }
  function blossom(){
    halo(0,0,41,'#ff4773ba');
    oval(0,0,14,14,'#ca224c',wine,2);
    for(let i=0;i<6;i++){
      pen.rotate(TAU/6);
      path('M-2 -4 Q-11 -13 3 -19 Q0 -16 5 -12 Q10 -6 0 -2Z',grad(-19,-4,'#ffcad1','#ff6296','#dc174e'),wine,1.7);
      path('M-4 -8 Q-5 -14 1 -17 Q-3 -12 1 -7Z','#ffefcd');
    }
    oval(0,0,7.7,7.7,'#ffc478',wine,1.4);
    halo(0,0,11,'#fffac8ff');
    glint(0,0,2.7,'white');
  }
  function spell(kind,x,y,angle,t,seed=0){
    const purple=kind==='bolt',phase=t*(purple?3.25:1.72)+seed*.173;
    const n=purple?18:26,i=Math.floor((phase%1+1)%1*n);
    pen.save();pen.translate(x,y);pen.rotate(angle);pen.imageSmoothingEnabled=true;
    if(purple)sprite('bolt',i,144,90,99,45,()=>bolt(i*TAU/n));
    else {
      sprite('trail',i,132,78,94,39,()=>petalTrail(i*TAU/n));
      pen.rotate(t*6.7+seed);
      sprite('blossom',0,84,84,42,42,blossom);
    }
    pen.restore();
  }
  return {drawEnemy,spell};
})();
const {drawEnemy,spell}=mistFauna;
