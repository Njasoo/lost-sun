// The avatar is gone during this encounter. Wings, forearms, skull, eyes,
// jaw and the exposed sun are articulated separately around the throat.
const dragonBody=(()=>{
 const P=path,G=grad,H=halo,O=oval;
 let head,wing,hand,arm,chest,jaw,iris;
 function place(c){paint(c,...c.bounds)}
 function layers(){
   const D=dragonInk;
   wing=layer(868,648,()=>{
     pen.translate(12,210);pen.lineJoin='round';D.membrane()
   });
   head=D.plate(954,508,477,398,D.head);
   iris=D.plate(46,58,24,19,D.iris,2);
   hand=D.plate(320,283,160,260,D.hand,1.5);
   arm=D.plate(594,346,560,249,D.arm);
   chest=D.plate(760,579,380,155,D.throat,1);
   jaw=D.plate(270,196,135,58,D.lowerJaw,1.5);
 }
 function forelimb(side,x,y,a,amount){
   pen.save();pen.translate(x,y);pen.scale(-side,1);
   // Stretch from the off-screen shoulder to the current wrist, not to the floor.
   pen.save();pen.translate(0,-190);
   pen.scale(Math.max(.52,(752+side*(640-x))/515),clamp((y-248)/226,.72,1.5));
   place(arm);pen.restore();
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
   pen.globalAlpha*=show;box(0,0,1280,620,G(0,620,'#140e1bf7','#4a1d2cd1','#64252ba6','#130c1b75'));
   H(640,182,720,'#ff501dba');
   for(const d of [-1,1]){
     pen.save();pen.translate(640+(cx-640)*.2,142+132*(1-appear));
     pen.scale(d,1);pen.rotate(-.042+.224*(1-appear)+.027*Math.sin(t*2.2));
     paint(wing,-12,-210);pen.restore();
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
   H(0,-270,49+10*Math.sin(t*3.4),'#ff962a55');
   const look=clamp((a.player.x-e.x)/66,-7,7);
   for(const side of [-1,1]){
     pen.save();pen.translate(side*124,-180);pen.scale(side,1);
     H(0,0,54+4*Math.sin(t*2.8),'#ff802e6e');
     pen.translate(look*side,-look*.23*side);place(iris);
     if(charging>0){
       pen.save();pen.globalAlpha*=charging;
       pen.rotate(-.26);pen.scale(1,.10);
       H(0,0,94,'#fff4afc2');pen.restore()
     }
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
      fieldInk.dragonFoot(x,live)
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
    fieldInk.throat(h,live);
    halo(0,18,82,'#ffdb8098');
    pen.restore();pen.save();
    const x=f.spots[0];
    impactBurst(x,620,live,143,'#ffec91');
    halo(x,610,116,'#ff8e23e0');burnLine(x-80,620,160,69,live)
  }
  pen.restore()
}
