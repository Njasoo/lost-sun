const stage=document.querySelector('main');
let canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false});
const TAU=Math.PI*2,clamp=(v,l,h)=>Math.min(h,Math.max(l,v)),rand=(l,h)=>l+Math.random()*(h-l);
const ink='#061426',ice='#ecfcff',gold='#ffda8e';
let pen=ctx,bg;
function box(x,y,w,h,c){if(pen.gpu)return pen.box(x,y,w,h,c);pen.fillStyle=c;pen.fillRect(x,y,w,h)}
// A lost cache only invalidates its own generation, even if the browser
// dispatches several delayed events after a display reset.
let generation=0;
function layer(w,h,draw){
 const prev=pen,c=document.createElement('canvas');
 c.width=w;c.height=h;c.generation=generation;
 c.addEventListener('contextlost',()=>{if(c.generation===generation)generation++});
 try{
   pen=c.getContext('2d');
   if(!pen||pen.isContextLost?.())throw Error('Layer unavailable');
   draw();return c;
 }finally{pen=prev}
}
function current(c){return c&&c.generation===generation}
function clearSurface(g){
 if(g.reset)g.reset();
 else{
   g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
   g.filter='none';g.shadowColor='transparent';g.beginPath();
   g.clearRect(0,0,1280,720);
 }
 g.fillStyle='#052238';g.fillRect(0,0,1280,720);
}
function paint(c,x,y,w=c.width,h=c.height){pen.drawImage(c,x,y,w,h)}
// Reuse common glyphs and limb outlines. Bound retention for generated paths.
const strokes=new Map();
function path(d,c,s,width=1){
 if(pen.gpu)return pen.path(d,c,s,width);
 let p=strokes.get(d);
 if(!p){
   p=new Path2D(d);
   if(d.length<340&&!/\.\d{5}/.test(d)){
     if(strokes.size>=512)strokes.delete(strokes.keys().next().value);
     strokes.set(d,p);
   }
 }
 if(c){pen.fillStyle=c;pen.fill(p)}
 if(s){pen.strokeStyle=s;pen.lineWidth=width;pen.stroke(p)}
}
function oval(x,y,w,h,c,s,lw=1) {
 if(pen.gpu)return pen.oval(x,y,w,h,c,s,lw);
 pen.beginPath();pen.ellipse(x,y,w,h,0,0,TAU);
 if(c){pen.fillStyle=c;pen.fill()}
 if(s){pen.strokeStyle=s;pen.lineWidth=lw;pen.stroke()}
}
function halo(x,y,r,col) {
 if(pen.gpu)return pen.glow(x,y,r,col);
 const g=pen.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
 box(x-r,y-r,r*2,r*2,g)
}
function grad(y1,y2,...colors){
 if(pen.gpu)return pen.gradient(y1,y2,colors);
 const g=pen.createLinearGradient(0,y1,0,y2);
 colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g
}
function glint(x,y,r,c){
 pen.save();pen.translate(x,y);pen.scale(r/3,r/3);
 path('M0 -10 Q1 -1 7 0 Q1 1 0 10 Q-1 1 -7 0 Q-1 -1 0 -10',c);pen.restore()
}
function shadow(x,y,size=1){oval(x,621,size*(32-(620-y)*.055),4,'#06101db8')}
const dust=Array.from({length:62},()=>[rand(0,1280),rand(0,625),rand(.4,1.65),rand(0,TAU)]);
let spark;
function prepareArt(){
 spark=layer(32,32,()=>{halo(16,16,16,'#9ff9ffbb');oval(16,16,2,2,'#fffef5')});
 bg=layer(1280,720,()=>{
   box(0,0,1280,620,grad(0,620,'#001b324c','#07263c06','#03253c0c','#06456513','#0827404d'));
   // A landing ledge of narrow, cracked blue slate.
   box(0,620,1280,100,grad(620,720,'#317383','#0a2d42','#041829','#020e1c','#030e1b'));
   for(let x=-40;x<1280;) {
     const w=rand(45,135),z=rand(629,635);
     path('M'+x+' 620h'+w+' l-4 7 -8 '+(z-627)+' H'+(x+3)+'Z',grad(620,z,'#a6e9ef','#376276','#143047'),'#041627',1.3);
     path('M'+(x+w-3)+' 626 l7 8 -3 9 10 8',null,'#030f1a',2);
     path('M'+(x+5)+' 622 h'+(w*.56),null,'#a5f1ff9c',1);
     x+=w;
   }
   for(let i=0;i<860;i++){
     const x=rand(0,1280),y=rand(621,644);
     oval(x,y,rand(.1,7),rand(.1,1.5),y<627?'#17334262':'#020d1c53');
   }
   for(const x of [0,70,168,324,960,1088,1200,1278]){
     for(let j=0;j<32;j++){
       const a=x+rand(-51,51),h=rand(4,33)*(Math.abs(x-640)/610)**2,r=rand(-1.3,1.3)*h;
       path('M'+a+' 621 q'+r*.45+' -'+h*.7+' '+r+' -'+h+' q'+(-r*.62)+' '+h*.39+' '+(-r+4)+' '+(h+1),'#082435','#1d6071',.55);
     }
   }
   box(0,647,1280,73,grad(647,720,'#041525ba','#041220','#020d19'));
   box(0,648,1280,1,'#84bfcc45');
 });
}
function scenery(t,image=sky){
 if(!current(bg))prepareArt();
 paint(image,0,0,1280,720);paint(bg,0,0);
 for(const [xx,yy,s,p] of dust){
   const x=xx+17*Math.sin(p+t*s*.33),y=(yy+630-(t*9*s)%630)%630;
   pen.globalAlpha=.64+.34*Math.sin(t*1.5+p);
   paint(spark,x-9*s,y-9*s,18*s,18*s);
 }
 pen.globalAlpha=1;
}
// Original masked dusk cat. Separate joints for the boots, cloak, head and sash.
function drawHero(x,y,face,size,pose,step,blink,wave,alpha=1,outfit=skin){
 const {id,c:dye}=skins[outfit],frog=id===7||id===8;
 const t=state==='home'||state==='wardrobe'?age:arena.time;
 const run=pose==='run',dash=pose==='dash',up=pose==='up',fall=pose==='down';
 const stride=run?Math.sin(arena.walk/16):0;
 const bob=run?-Math.abs(stride)*3:pose==='idle'?1.3*Math.sin(t*3.8):0;
 const s=Math.sin(t*6),u=Math.cos(t*8);
 pen.save();pen.translate(x,y);pen.scale(face*size/3,size/3);
 pen.globalAlpha=alpha;pen.lineJoin='round';pen.lineCap='round';
 const line='#040d20';
 // Shadow and glints on the cloak are kept inside the silhouette.
 const boot=(a,b,hue)=>{
   pen.save();pen.translate(frog?a*1.45:a,-20);pen.rotate(b);
   if(frog)printPart('frogBoot'+(a<0),()=>frogBoot(a<0),-8,-3,21,27,3);
   else if(id)printPart('boot'+id+(a<0),()=>anklePiece(id,a<0),-7,-3,16,26,3);
   else{
     path('M-4 0 Q-5 11 -3 18 Q-1 21 6 18 L4 15 L2 1Z',hue,line,2.7);
     path('M-3 14L3 12',null,'#4d97a8',1.3)
   }
   pen.restore();
 };
 boot(5,dash?.93:up?-.95:fall?.3:-stride*.87,'#10283d');
 boot(-6,dash?1.24:up?.95:fall?-.42:stride*.87,'#22455e');
 pen.translate(0,bob);
 pen.rotate(dash?.40:run?.19:up?-.10:0);

 const moving=dash||run;
 const fabric=()=>{
 if(id===5)return ninjaTies(t,moving);
 {
  // Flowing forked scarf in honey and vermilion.
 const fallBias=fall?-18:up?15:0;
 const trail=run||dash?-70:-53;
 const end=fallBias-36+5*s;
 path('M-7 -38 C-26 -32 -34 '+(end-13)+' '+trail+' '+end+' Q'+(trail+9)+' '+end+' '+(trail+18)+' '+(end+4)+' L'+(trail+9)+' '+(end+9)+' C-34 '+(end+9)+' -23 -22 -3 -31Z',dye[12],line,1.7);
 path('M-9 -36 Q-23 -26 -32 '+(end+4)+' T'+trail+' '+(end-5)+' Q'+(trail+10)+' '+(end-6)+' '+(trail+15)+' '+(end-3)+' Q-32 '+(end-5)+' -23 -36 L-8 -40Z',dye[11],line,1.3);

 }
  const hem=(dash?-17:fall?-8:up?5:0)+2*u;
 path('M-9 -39 C-12 -30 -23 -24 -30 '+(-11+hem)+' Q-18 '+(-14+hem)+' -17 -9 L-6 -12 Q-3 -5 6 -9 L8 -13 L18 -12 Q14 -26 9 -36Z',grad(-39,-9,dye[4],dye[5],dye[6]),line,2.4);
 path('M-10 -34 Q-15 -20 -24 '+(-14+hem)+' Q-16 -20 -10 -19 L-13 -11 L-5 -16 L2 -33Z',dye[7]);
 path('M2 -32 Q0 -17 5 -12 L8 -17 L15 -15 Q10 -22 9 -34Z',dye[8]);
 path('M-20 -15 L-15 -14 M-8 -14 L-5 -16 Q0 -12 4 -14 L7 -18 L14 -17',null,dye[9],1.1);
 path('M-18 -39 Q-11 -31 12 -35 L12 -30 Q-4 -25 -15 -32Z',dye[13],line,2);
 path('M-13 -34 Q0 -27 10 -34',null,dye[14],1.7);
 oval(7,-30,3.8,4,'#ffed93',line,1.2);oval(7,-30,1.6,2,'#fff');

 };
 if(!frog){
   if(id===3)foxTails(t,moving);
   else if(id!==6){if(pen.gpu)pen.live("fabric",-104,-95,142,119,fabric,2);else fabric()}
   dressBody(id,t,moving)
 }
 if(role){
   const swing=arena?.slash,dt=swing?t-swing.at:1;
   const active=role&&dt>=0&&dt<.26&&size===3&&pose!=='dash';
   const theta=active&&swing.down?Math.PI/2-.44+Math.min(1,dt/.105)*1.05:
    active?(face<0?Math.PI-swing.angle:swing.angle)+(swing.combo===2?-1:1)*(Math.min(1,dt/.2)*2.6-1.3):-.44;
   const length=active?(swing.down?1.57:1.9):.87;
   if(id===8)frogOutfit(id,t,pose,stride,blink,theta,length);
   else if(active||pose!=='dash')katana(11,-21,theta,length,id)
 }else if(id===7){
   frogOutfit(id,t,pose,stride,blink);
   frogOffering(t,moving)
 }else if(id===5){
   pen.save();pen.translate(18,-19+Math.sin(4*t));shuriken(.7+t*.85,.56);pen.restore();
 }
 if(frog){pen.restore();return}
 pen.save();pen.translate(0,-37);pen.rotate(dash?.07:fall?.09:up?-.08:0);
 if(id===0){
  const hood='M-19 -19 Q-23 -27 -24 -44 Q-13 -41 -7 -33 Q0 -35 8 -33 Q15 -40 20 -44 Q22 -34 20 -23 Q25 -17 23 -8 Q20 2 5 4 Q-16 5 -21 -7 Q-23 -12 -19 -19Z';
 path(hood,grad(-44,4,dye[0],dye[1],dye[2],dye[3]),line,2.5);
 path('M-22 -41 Q-13 -37 -10 -30 L-18 -24 Z M18 -39 L12 -30 L18 -27Z','#072038');
 path('M-18 -36 L-14 -31 L-17 -29Z M17 -36 L14 -31 L17 -30Z','#ffa85f');
 path('M-19 -20 Q-17 -30 -7 -32 Q7 -36 17 -28 Q-3 -35 -19 -20Z','#b6ffff');
 path('M-12 -11 Q-5 -25 6 -26 Q22 -29 22 -13 Q21 1 5 1 Q-14 0 -12 -11Z','#030d1e','#649fb5',1.3);
 path('M-5 -29 Q2 -22 7 -18 Q10 -26 16 -29 Q10 -30 7 -29Z',dye[10]);
 glint(7,-26,1.7,gold);
 if(blink||pose==='hurt'){
   path('M-5 -11 l5 1 M14 -11 l4 -1',null,dye[15],1.8);
 }else{
   for(const [a,b] of [[-1,3.25],[15.5,2.15]]){
     halo(a,-11,10,dye[16]);oval(a,-11,b,5.6,dye[18]);oval(a+.55,-12,b*.58,3.6,'white');
   }
 }
 path('M-21 -15 Q-21 -3 -10 0',null,dye[17],1);

 }else headpiece(id,t,blink||pose==='hurt',moving);
 pen.restore();pen.restore();
}
