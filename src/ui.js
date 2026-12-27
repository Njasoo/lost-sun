// All text, icons and button faces are in the same space as the arena.
// DOM buttons provide keyboard focus, screen reader labels and native targeting.
const ui={}, zh='"Microsoft JhengHei","PingFang TC","Noto Sans TC","Noto Sans CJK TC",sans-serif';
let hover='',down='', touch=matchMedia('(pointer:coarse)').matches;
document.body.classList.toggle('touch',touch);
function button(name,label,x,y,w,h,onClick){
  const e=document.createElement('button');
  e.setAttribute('aria-label',label);e.title=label;
  e.addEventListener('focus',()=>{if(e.matches(':focus-visible'))hover=name});
  e.addEventListener('blur',()=>{if(hover===name)hover=''});
  Object.assign(e.style,{left:x/12.8+'%',top:y/7.2+'%',width:w/12.8+'%',height:h/7.2+'%'});
  e.addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse')hover=name});
  e.addEventListener('pointerleave',()=>{hover='';down=''});
  e.addEventListener('pointerdown',()=>down=name);
  e.addEventListener('click',ev=>{e.blur();hover=ev.detail?hover:'';sfx.unlock();onClick()});
  e.hidden=true;stage.append(e);
  ui[name]={e,x,y,w,h,label};
}
function show(name,visible,label){
  const b=ui[name];b.e.hidden=!visible;
  if(label&&label!==b.label){
    b.label=label;b.e.title=label;b.e.setAttribute('aria-label',label);
  }
}
const serif='"Noto Serif TC","Songti TC","Noto Serif CJK TC","PMingLiU","SimSun",serif';
const figures='Georgia,Cambria,serif';
function txt(str,x,y,size,c=ice,weight=600,align='center',outline=0,font=zh){
 pen.save();pen.font=weight+' '+size+'px '+font;
 pen.textAlign=align;pen.textBaseline='middle';pen.lineJoin='round';
 if(outline){pen.lineWidth=outline;pen.strokeStyle=ink;pen.strokeText(str,x,y)}
 pen.fillStyle=c;pen.fillText(str,x,y);pen.restore()
}
function rect(x,y,w,h,r,fill,line,l=1){
 if(pen.gpu)return pen.round(x,y,w,h,r,fill,line,l);
 pen.beginPath();pen.roundRect(x,y,w,h,r);
 if(fill){pen.fillStyle=fill;pen.fill()}
 if(line){pen.lineWidth=l;pen.strokeStyle=line;pen.stroke()}
}
function positionButton(id,x,y,w,h){
 const b=ui[id];if(x===b.x&&y===b.y&&w===b.w&&h===b.h)return;
 Object.assign(b,{x,y,w,h});
 Object.assign(b.e.style,{left:x/12.8+'%',top:y/7.2+'%',width:w/12.8+'%',height:h/7.2+'%'});
}
function timecode(t){
 const n=Math.floor(t*100+1e-5),num=z=>String(z).padStart(2,'0');
 return num(Math.floor(n/6000))+':'+num(Math.floor(n/100)%60)+'.'+num(n%100)
}
function digits(v,x,y,s=28,c=ice){
 txt(timecode(v),x,y,s,c,600,'center',0,figures)
}

// Menu art and HUD share a few small, bounded layers. Each slot retains only
// its latest variant. Canvas restoration invalidates them with the world art.
const uiSheets=new Map();
function uiSheet(id,w,h,version,draw){
 let sheet=uiSheets.get(id);
 if(!current(sheet)||sheet.version!==version){
   sheet=layer(w,h,()=>{pen.lineCap=pen.lineJoin='round';draw()});
   sheet.version=version;uiSheets.set(id,sheet)
 }
 return sheet
}
const parchment='#ffe4a1',pearl='#f8f5e8',brass='#c49a57',mistText='#aecad6';
function hgrad(x1,x2,...colors){
 const g=pen.createLinearGradient(x1,0,x2,0);
 colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g
}
function diamond(x,y,r,c,edge,l=1){
 pen.save();pen.translate(x,y);pen.rotate(Math.PI*.25);
 const a=r*.7071;box(-a,-a,2*a,2*a,c);
 if(edge){pen.lineWidth=l;pen.strokeStyle=edge;pen.strokeRect(-a,-a,a*2,a*2)}
 pen.restore()
}
function rule(x,y,w,color='#b7ae88',alpha=.62){
 pen.save();pen.globalAlpha*=alpha;
 box(x,y,w,1,hgrad(x,x+w,color+'00',color,color+'00'));pen.restore()
}
function flourish(x,y,length,side=1,c=parchment){
 pen.save();pen.translate(x,y);pen.scale(side,1);
 const n=length;
 path('M0 0L9 -3L14 0L9 3Z',c);
 path('M16 0Q28 -4 39 -2L'+n+' 0L33 1Z',c);
 path('M17 3Q26 5 35 3L49 2L35 5Q25 7 17 3Z',c+'8a');
 pen.restore()
}
function titleFlanks(x,y,half,length,c=parchment){
 for(const d of [-1,1])flourish(x+half*d,y,length,d,c)
}
function bevel(x,y,w,h,r=11){
 const X=x+w,Y=y+h;
 pen.beginPath();pen.moveTo(x+r,y);pen.lineTo(X-r,y);pen.lineTo(X,y+r);
 pen.lineTo(X,Y-r);pen.lineTo(X-r,Y);pen.lineTo(x+r,Y);pen.lineTo(x,Y-r);
 pen.lineTo(x,y+r);pen.closePath()
}
function pane(x,y,w,h,r,fill,stroke,l=1){
 bevel(x,y,w,h,r);
 if(fill){pen.fillStyle=fill;pen.fill()}
 if(stroke){pen.strokeStyle=stroke;pen.lineWidth=l;pen.stroke()}
}
// Separate the decorative rays from the glyph so the same mark works at 18px.
function sunSeal(x,y,r,c=parchment,orb=true){
 pen.save();pen.translate(x,y);pen.scale(r/20,r/20);
 for(let j=0;j<12;j++){
   path(j%3?'M-1 -11L0 -16L1 -11Z':'M-2 -11L0 -21L2 -11Z',c);
   pen.rotate(TAU/12)
 }
 oval(0,0,9,9,null,c,1.3);
 if(orb)path('M0 -8Q1 -1 7 0Q1 1 0 8Q-1 1 -7 0Q-1 -1 0 -8Z',c);
 pen.restore()
}
function shard(x,y,r){
 pen.save();pen.translate(x,y);pen.rotate(.32);pen.scale(r/15,r/15);
 path('M0 -15L7 -5L5 7L0 15L-6 5L-6 -6Z',grad(-15,15,'#fffce2','#ffbb49','#b55518'),'#ffeaad',1.3);
 path('M0 -14L-2 -2L-6 4L-6 -5Z M-2 -2L6 -5L0 14Z','#ffdc7d');
 path('M0 -14L-2 -2L-5 -6Z M-2 -2L6 -5L-1 0Z',pearl);
 path('M-2 -2L0 13 M1 -12L5 -5',null,'#fff8c3',1);pen.restore()
}
function fragmentCount(x,y){
 halo(x+15,y,30,'#ffb22c47');shard(x+15,y,17);
 txt('太陽碎片',x+44,y,18,pearl,600,'left');
 txt(progress(),x+142,y,25,parchment,700,'right',0,figures);
 txt('/ 9',x+150,y,19,mistText,500,'left',0,figures)
}
function keycap(label,x,y,w=30,h=28,c=pearl,bg='#091725',size=17){
 rect(x-w/2,y-h/2,w,h,5,bg,c+'91',1.1);
 box(x-w/2+4,y+h/2-3,w-8,.9,c+'52');
 txt(label,x,y-.5,size,c,700,'center',0,'Cambria,Georgia,serif')
}
function sealButton(id,label,main=false,size=24){
 const {x,y,w,h}=ui[id],hot=hover===id,cy=y+h/2+(down===id?2:0);
 const c=main?'#192431':hot?parchment:pearl;
 pen.save();pen.translate(x+w/2,cy);
 const w2=w/2-3,h2=h/2-3;
 const bg=main?grad(-h2,h2,hot?'#fffbd3':'#fff1b4',hot?'#ffde84':'#f7ca78','#e5a959'):
   grad(-h2,h2,hot?'#254858':'#153244','#091a2a');
 pane(-w2,-h2+3,w2*2,h2*2,12,'#020a13ab');
 pane(-w2,-h2,w2*2,h2*2,12,bg,main||hot?'#ffe7a4':'#809ba6',1.4);
 if(main)pane(4-w2,4-h2,w2*2-8,h2*2-8,10,null,'#966127ad');
 if(w>230){
   for(const d of [-1,1]){
     diamond(d*(w2-25),0,4.3,main?'#834b22':brass);
     diamond(d*(w2-35),0,1.6,main?'#834b22':brass)
   }
 }
 txt(label,0,0,size,c,700,'center',0,serif);pen.restore()
}
function closeIcon(id){
 const {x,y,w,h}=ui[id],hot=hover===id;
 pen.save();pen.translate(x+w/2,y+h/2);pen.lineCap='round';
 if(hot)oval(0,0,22,22,'#ebbb5c1e',brass);
 path('M-8 -8L8 8M8 -8L-8 8',null,hot?gold:pearl,2.6);
 pen.restore()
}
function glyph(kind,x,y,c=pearl,scale=1){
 pen.save();pen.translate(x,y);pen.scale(scale,scale);pen.lineCap=pen.lineJoin='round';
 const line=(d,l=2)=>path(d,null,c,l);
 switch(kind){
 case 'audio':
   path('M-12 -4H-7L-1 -10V10L-7 4H-12Z',c);
   line(muted?'M5 -4L13 4M5 4L13 -4':'M4 -5Q9 0 4 5M8 -9Q17 0 8 9',2.2);break;
 case 'full':
   for(let i=0;i<4;i++){line(document.fullscreenElement?'M4 11V4H11':'M4 10H10V4',2.3);pen.rotate(TAU/4)}
   break;
 case 'pause':rect(-8,-10,5,20,1,c);rect(3,-10,5,20,1,c);break;
 case 'bag':
   line('M-5 -10V-12Q0 -18 5 -12V-10M-12 8L-11 -6Q-10 -10 -6 -10H6Q10 -10 11 -6L12 8Q12 12 8 12H-8Q-12 12 -12 8ZM-11 -4Q0 4 11 -4');
   diamond(0,1,3,c);line('M-6 7H6',1.4);break;
 case 'guide':
   line('M0 -8Q-5 -12 -14 -10V10Q-6 7 0 11Q6 7 14 10V-10Q5 -12 0 -8ZM0 -7V10');
   line('M-10 -5L-4 -4M4 -4L10 -5M-10 0L-4 1M4 1L10 0',1.4);break;
 case 'wardrobe':
   line('M-8 -11L-3 -13Q0 -5 3 -13L8 -11L15 -4L10 2L7 0L9 12H-9L-7 0L-10 2L-15 -4Z');
   line('M-8 -11L0 0L8 -11M-7 4H7',1.6);diamond(0,4,2.4,c);break;
 case 'home':line('M1 -8L-8 0L1 8M-7 0H11',2.4);break;
 case 'cycleRole':line('M-10 -4H10L5 -9M10 4H-10L-5 9',2);break;
 case 'lock':line('M-6 -2V-6A6 6 0 0 1 6 -6V-2');rect(-9,-2,18,13,3,null,c,2);line('M0 3V6',2);break;
 case 'check':line('M-8 0L-2 6L9 -6',2.7);break;
 case 'clock':oval(0,0,10,10,null,c,1.8);line('M0 -6V0L4 2M-3 -14H3',1.8);break;
 case 'crown':path('M-12 -6L-6 -2L0 -10L6 -2L12 -6L8 5H-8Z',c);line('M-7 8H7',2);diamond(0,0,2.4,ink);break;
 case 'arrow':line('M-8 0H9L2 -7M9 0L2 7',2);break;
 }
 pen.restore()
}
function roundTool(id){
 const {x,y,w,h}=ui[id],hot=hover===id,active=down===id;
 const cx=x+w/2,cy=y+h/2+(active?1:0);
 oval(cx,cy,23.5,23.5,hot?'#1a3a47':'#051421df',hot?parchment:'#dece9e97',1.25);
 glyph(id,cx,cy,id==='audio'&&muted?'#e1b392':hot?gold:pearl,.94);
 if(id==='bag'&&forgeAt[forge+1]<=progress())diamond(cx+17,cy-17,5.8,parchment,ink,1.3)
}
function labelTool(id,label,shortcut){
 const {x,y,w,h}=ui[id],hot=hover===id,c=hot?parchment:pearl;
 const menu=state==='home';
 pen.save();pen.translate(x+w/2,y+h/2+(down===id?2:0));
 if(hot){
   box(-w/2,-h/2,w,h,hgrad(-w/2,w/2,'#f3c16d00','#ffda8e30','#f3c16d00'));
   rule(-w/2,h/2,w,parchment)
 }
 const pad=menu&&!touch?16:0;
 glyph(id,-29-pad,0,hot||menu?parchment:'#c3e0df',.91);
 txt(label,14-pad,0,20,c,600);
 if(pad)keycap(shortcut,44,0,23,23,'#cbdbdf','#091824a1',15);
 if(id==='bag'&&progress()>=forgeAt[forge+1])diamond(-17-pad,-13,5.5,parchment,ink);
 pen.restore()
}
function toolbar3(){
 if(state!=='play'&&state!=='home'&&state!=='map'){
   box(0,0,1280,100,grad(0,100,'#021120b0','#04112200'))
 }
 if(state==='play'){
   roundTool('bag');roundTool('pause')
 }else{
   if(!ui.home.e.hidden)labelTool('home','首頁');
   if(!ui.cycleRole.e.hidden)labelTool('cycleRole',role?'近戰':'遠程');
   if(!ui.bag.e.hidden)labelTool('bag','背包','C');
   if(!ui.wardrobe.e.hidden)labelTool('wardrobe','造型','S');
   if(!ui.guide.e.hidden)labelTool('guide','玩法','H')
 }
 roundTool('audio');
 if(document.fullscreenEnabled)roundTool('full')
}
// One glass-and-brass edge, with enough empty space to read dense equipment text.
function menuFrame(x,y,w,h){
 box(0,0,1280,720,'#020a14af');
 pane(x-3,y-3,w+6,h+6,22,'#010914ad','#142631',2);
 pane(x,y,w,h,20,grad(y,y+h,'#10293bfa','#081a2afa','#05121ffb'),'#c6a068',1.35);
 pane(x+7,y+7,w-14,h-14,16,null,'#869fac42');
 for(const dx of [1,-1])for(const dy of [1,-1]){
   pen.save();pen.translate(x+(dx===1?0:w),y+(dy===1?0:h));pen.scale(dx,dy);
   path('M0 70V20L20 0H70',null,parchment,1.65);
   path('M9 45L9 24L24 9L45 9L27 11L11 27Z',brass);
   diamond(19,19,3.5,parchment);pen.restore()
 }
}
