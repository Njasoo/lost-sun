// The avatar is gone during this encounter. Wings, forearms, skull, eyes,
// jaw and the exposed sun are articulated separately around the throat.
const dragonBody=(()=>{
 const P=path,G=grad,H=halo,O=oval,edge='#100e1d',shadow='#191321',red='#ef562d',lit='#ffc45e';
 function stroke(d,c,w=2){P(d,null,c,w)}
 let head,wing,hand,arm,chest,jaw;
 function place(c){paint(c,...c.bounds)}
 function layers(){
   wing=layer(790,688,()=>{
     pen.translate(0,194);pen.lineJoin='round';
     P('M0 175 Q52 -54 445 -174 L418 -87 Q626 -153 830 -129 L826 352 Q709 276 635 414 Q568 250 452 352 Q372 236 274 341 L0 407Z',G(-130,435,'#210f24','#8b2d30','#c3462c','#24152b'),edge,10);
     for(let j=0;j<4;j++){
       const x=260+j*160;
       P('M131 127 Q'+(x-30)+' 47 '+x+' 6 Q'+(x+42)+' 132 '+(x+95)+' 326 Q'+(x+50)+' 185 '+x+' 144Z','#431e2a');
       P('M139 100 Q'+(x+8)+' 38 '+(x+59)+' -45 Q'+(x+76)+' 152 '+(x+181)+' 382 Q'+(x+100)+' 193 '+x+' 85Z','#170f21');
       stroke('M'+(x+14)+' 94 Q'+(x+80)+' 176 '+(x+94)+' 266','#fa672b8c',3);
     }
     P('M21 143 Q150 -77 575 -139 L495 -80 L762 -143 L786 -110 L573 -17 L621 -22 Q427 29 302 161 L139 228Z',G(-118,170,'#512b38','#21192c','#0e101d'),edge,9);
     P('M161 16 Q342 -82 569 -134 L444 -66 L471 -61 Q282 -14 161 16 M493 -79 L747 -139 L614 -78 L541 -72Z','#804134');
     stroke('M203 -4 Q366 -90 560 -130 M510 -78 L748 -140','#ff8452',4);
     P('M77 265 Q315 42 523 104 L689 39 L638 128 L742 97 L681 193 L770 222 L754 448 L194 459Z',G(97,424,'#552632','#211a2b','#0f0e1b'),edge,8);
     for(let j=0;j<3;j++){
       pen.save();pen.translate(346+j*71,137+j*76);
       P('M-115 96 Q-29 19 138 -42 L87 31 L145 16 Q101 91 12 110 L59 64Z','#201627',edge,5);
       P('M-89 78 L135 -39 L58 17 L81 12Z','#864032');
       stroke('M-88 76 L131 -41','#ff8755',2.2);
       pen.restore();
     }
     dragonInk.membrane();
   });
   const D=dragonInk;
   head=D.plate(1090,594,545,456,D.head);
   hand=D.plate(320,283,160,260,D.hand,1.5);
   arm=D.plate(544,296,472,438,D.arm);
   chest=D.plate(760,579,380,155,D.throat,1);
   jaw=D.plate(270,196,135,58,D.lowerJaw,1.5);
 }
 function forelimb(side,x,y,a,amount){
   pen.save();pen.translate(x,y);pen.scale(-side,1);
   place(arm);
   pen.rotate(.11*side*(1-amount));place(hand);
   if(amount>0){
     pen.save();pen.globalAlpha*=amount*.63;pen.scale(1,.52);
     H(0,-35,155,'#ff932fda');pen.restore();
   }
   pen.restore();
 }
 function render(a){
   if(!current(head))layers();
   const e=a.boss,t=e.age-e.phaseAt,form=clamp(t/1.2,0,1);
   const show=clamp((t-.06)/.58,0,1);
   const appear=1-(1-form)**3;
   const cx=e.x-a.cam,cy=e.y;
   const f=a.field;
   const claw=f?.kind===3,elapsed=f?a.time-f.start:0;
   const live=f?elapsed-f.warn:-1;
   const charging=f?.kind===4?clamp(elapsed/f.warn,0,1):0;
   pen.save();pen.beginPath();pen.rect(0,0,1280,620);pen.clip();
   pen.globalAlpha=show;box(0,0,1280,620,G(0,620,'#140e1bf7','#4a1d2cd1','#64252ba6','#130c1b75'));
   H(640,182,720,'#ff501dba');
   for(const d of [-1,1]){
     pen.save();pen.translate(640+(cx-640)*.2,142+132*(1-appear));
     pen.scale(d,1);pen.rotate(-.042+.224*(1-appear)+.027*Math.sin(t*2.2));
     paint(wing,0,-194);pen.restore();
   }
   pen.save();pen.translate(640+(cx-640)*.35,244+76*(1-appear)+4*Math.sin(1.6*t));
   place(chest);pen.restore();
   for(let j=0;j<32;j++){
     const k=(j*.618+t*(.12+.012*(j%5)))%1;
     const x=(j*179)%1280+14*Math.sin(t*1.6+j);
     pen.save();pen.globalAlpha*=.53*Math.sin(k*Math.PI);
     glint(x,626-495*k,1.1+j%3*.34,'#ffad66');pen.restore();
   }
   const front=[];
   for(const side of [-1,1]){
     let x=640+side*(462+Math.cos(t*1.84)*12),y=501+28*Math.sin(t*2.1+side);
     let amount=0,reaching=false;
     if(claw)for(const sx of f.spots){
       const px=sx-a.cam;
       if(f.spots.length===1?(px<640)!==(side<0):(px===Math.min(...f.spots)-a.cam)!==(side<0))continue;
       reaching=true;
       const move=clamp(elapsed/.49,0,1)*clamp(1-(live-f.hold)/.39,0,1);
       x+=(px-x)*move;
       amount=clamp(1+live/.19,0,1);amount*=amount;
       y+=((347+amount*273)-y)*move;
     }
     if(reaching)front.push([side,x,y,a,amount]);
     else forelimb(side,x+side*(1-appear)*245,y+110*(1-appear),a,amount);
   }
   pen.save();pen.translate(cx,cy-250*(1-appear));
   pen.rotate(.017*Math.sin(t*1.43));
   const gape=charging*16+Math.sin(t*2.5)*5;
   pen.save();pen.translate(0,6+gape);
   place(jaw);
   pen.restore();
   pen.save();pen.translate(0,-gape);
   place(head);
   H(0,-293,52+12*Math.sin(t*3.4),'#ff962a6e');
   for(const side of [-1,1]){
     pen.save();pen.translate(side*124,-180);pen.scale(side,1);
     H(0,0,65+7*Math.sin(t*2.8),'#ffb94583');
     pen.save();pen.rotate(-.34);pen.scale(1,.10);
     H(0,0,96+charging*33,'#fff4afb5');pen.restore();
     pen.restore();
   }
   pen.restore();
   if(form>=.38){
     // The sun in the mouth is the only luminous core and tracks e.x / e.y.
     const r=31+Math.sin(t*4)*2+charging*9,hit=e.blink/.15;
     H(0,0,107,'#ff4818eb');H(0,0,67,'#ffbe56df');
     pen.save();pen.rotate(t*.65);
     for(let i=0;i<12;i++){
       pen.rotate(TAU/12);pen.save();pen.translate(0,-r-3);
       pen.scale(.84,.75+.34*Math.sin(3*t+i*2));
       P('M-4 0 Q1 -7 6 -12 L3 -6 L9 -11 L3 1Z','#ffb454db');
       pen.restore();
     }
     pen.restore();
     O(0,0,r+5,r+5,'#ff7b18','#4f111a',3);
     O(0,0,r,r,hit>.25?'#fffeef':G(-r,r,'#fffece','#ffd961','#f26312'),'#fff8d1',2.7);
     glint(0,0,8+hit*4,'#ffffff');
     if(t<1.5)H(0,0,187,'#ffb6377a');
   }
   pen.restore();
   box(0,470,1280,150,G(470,620,'#160e2000','#120f1c8a','#120f1ce9','#170e1fff'));
   for(const args of front)forelimb(...args);
   if(t<1.48){
     const z=Math.min(1,t/1.48);
     box(0,0,1280,620,'rgba(23,8,26,'+(.82*(1-z))+')');
     for(let j=0;j<38;j++){
       const u=(z+j*.618)%1,xx=(j*247)%1280;
       glint(xx,620-620*u,Math.sin(Math.PI*u)*3,'#fff1b1');
     }
     if(z>.18&&z<.72){
       for(const side of [-1,1]){
         const x=cx+side*124,y=cy-250*(1-appear)-180;
         H(x,y,78,'#ffb34093');O(x,y,24,4,'#fffce2');
       }
     }
   }
   pen.restore();
 }
 render.prepare=()=>{if(!current(head))layers()};
 return render
})();
function dragonField(f,live,q,fade){
  pen.save();pen.globalAlpha=fade;
  if(f.kind===3){
    for(const x of f.spots){
      pen.save();pen.translate(x,620);
      if(live<0){
        box(-92,-166,184,166,grad(-166,0,'#ff532300','#fc342851','#ff2214c2'));
        box(-92,-7,184,7,'#a1201a');box(-92,-7,184*q,6,'#fff3a7');
        path('M-90 -103 V-6 H90 V-103',null,'#ffd676',2);
        for(const dx of [-50,0,50]){
          pen.save();pen.translate(dx,-53+19*q);
          path('M-16 -10 L0 2 L16 -10 L0 12Z','#fffecc','#8d2519',2);pen.restore()
        }
      }else{
        const k=clamp(live/.29,0,1);
        halo(0,0,127*(1-k*.4),'#ff5e1eee');
        oval(0,-4,102,9,null,'#ffda69',4);
        for(const d of [-1,1]){
          pen.save();pen.scale(d,1);
          path('M40 0 L100 -104 L93 -46 L143 -69 L101 0Z',grad(-115,0,'#ff6c1400','#ffc655','#fffead'));
          pen.restore();
        }
      }
      pen.restore()
    }
  }else{
    const dx=f.spots[0]-f.x,dy=620-f.y,h=Math.hypot(dx,dy);
    pen.translate(f.x,f.y);pen.rotate(Math.atan2(-dx,dy));
    if(live<0){
      box(-51,0,102,h,'#ff300e55');
      box(-51,0,2,h,'#ffaf53');box(49,0,2,h,'#ffaf53');
      box(-2,0,4,h*q,'#fff9ae');
      oval(0,h-4,51,10,'#fc5636','#fffcc2',2)
    }else{
      box(-52,0,104,h,'#ff3b1391');box(-42,0,84,h,'#ff8719d7');
      for(const side of [-1,1]){
        pen.save();pen.scale(side,1);
        for(let i=0;i<11;i++){
          const u=(i/11+live*2.9)%1;
          const y=u*h,r=13+9*Math.sin(i*17+live*31);
          pen.save();pen.translate(32,y);pen.scale(r/19,.65+.42*u);
          path('M-10 -35 Q34 6 12 35 L-15 11Z',grad(-35,35,'#ff3d1966','#ff932e','#ffe179'));
          pen.restore();
        }
        pen.restore()
      }
      box(-31,0,62,h,'#ffcf52');box(-20,0,40,h,'#fffade');
      halo(0,h,129,'#ff7c22ea');oval(0,h,63,20,'#fff8c8');
    }
  }
  pen.restore();
}

