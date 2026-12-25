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
function dragonField(f,live){
  pen.save();
  if(f.kind===3){
    for(const x of f.spots){
      impactBurst(x,620,live,159,'#ffb346');
      halo(x,601,114,'#ff722990');
      for(const side of [-1,1]){
        pen.save();pen.translate(x,616);pen.scale(side,1);
        pen.rotate(.46);paintEmber(68,-32,72,126-142*live,side+1);
        pen.restore()
      }
    }
  }else{
    const dx=f.spots[0]-f.x,dy=620-f.y,h=Math.hypot(dx,dy);
    pen.translate(f.x,f.y);pen.rotate(Math.atan2(-dx,dy));
    pen.save();pen.scale(1,h/500);
    printPart('dragonBreath',()=>{
      const glow=pen.createLinearGradient(-73,0,73,0);
      ['#ff5c0000','#ff66109f','#ffac24','#fffb73','#ffac24','#ff66109f','#ff5c0000'].forEach((c,i)=>glow.addColorStop(i/6,c));
      box(-73,0,146,500,glow)
    },-73,0,146,500,1);
    pen.restore();
    const n=Math.ceil(h/49);
    for(let i=0;i<n;i++){
      const u=(i/n+live*1.79)%1;
      const d=i%2?-1:1;
      pen.save();pen.translate(d*(17+4*Math.cos(u*8+i)),u*h);
      pen.rotate(.21*d*Math.sin(u*12+i));pen.scale(d,.82+.19*Math.cos(i+u*9));
      pen.globalAlpha*=Math.min(1,u*7,(1-u)*10);
      printPart('breathCurl',()=>{
        path('M-15 -95C58 -46 12 -25 38 18Q56 43 24 90Q36 53 11 54L13 72Q-13 56 -10 14Z',grad(-94,87,'#ff431700','#ff5815cc','#ff8a22','#ffcb5400'));
        path('M-5 -72Q31 -43 25 6L24 -12C14 20 57 16 24 74Q38 38 0 24Z',grad(-70,72,'#ff772d00','#ffb222','#fff673','#ff673800'));
        path('M-2 -49C22 -32 -1 14 30 28Q5 17 15 40L0 18Z','#fff589');
        path('M30 -22Q52 0 47 20L45 4Z M45 35L40 53L49 41Z','#ffce5e')
      },-20,-100,80,198,1.5);
      pen.restore()
    }
    pen.save();pen.scale(1,h/500);
    path('M-13 0Q-36 100 -14 174L-27 161Q-33 232 -11 296L-31 277Q-33 390 -17 500H24Q39 422 17 310L31 330Q20 200 11 158L25 182Q27 54 13 0Z',grad(0,500,'#fffccb','#fffd95','#fffde8'));
    pen.restore();
    for(let i=0;i<16;i++){
      const u=(live*2+i/16)%1;
      glint((i%2?-1:1)*(42+18*Math.sin(i*7+u*8)),u*h,1.6+3*u,'#fffcc6')
    }
    halo(0,18,82,'#ffdb8098');
    pen.restore();pen.save();
    const x=f.spots[0];
    impactBurst(x,620,live,143,'#ffec91');
    halo(x,610,116,'#ff8e23e0');burnLine(x-80,620,160,69,live)
  }
  pen.restore()
}

