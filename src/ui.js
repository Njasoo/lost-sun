// All text, icons and button faces are in the same space as the arena.
// DOM buttons provide keyboard focus, screen reader labels and native targeting.
const ui={}, zh='"Microsoft JhengHei","PingFang SC","Noto Sans CJK SC",sans-serif';
let hover='',down='', touch=matchMedia('(pointer:coarse)').matches;
document.body.classList.toggle('touch',touch);
function button(name,label,x,y,w,h,onClick){
  const e=document.createElement('button');
  e.setAttribute('aria-label',label);e.title=label;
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
const serif='"Kaiti TC","KaiTi","DFKai-SB","Songti TC","PMingLiU","SimSun",serif';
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
function card(x,y,w,h,hovered=false){
 rect(x,y,w,h,9,hovered?'#144768':'#041327dc',hovered?gold:'#b6e5ed99',1.6)
}
function deco(x,y,d=1){
 pen.save();pen.translate(x,y);pen.scale(d,1);
 path('M0 0 Q-30 -2 -48 0 Q-24 1 0 0 M-6 0 Q3 0 8 -6 Q6 0 -6 0 M-12 0 Q-4 0 3 7 Q-3 4 -12 0',gold);
 glint(15,0,1.9,gold);pen.restore()
}
function icon(name,x,y){
 const hi=hover===name;
 oval(x,y,26,26,hi?'#164062':'#04142bd4',hi?gold:'#aadcf6ab',1.5);
 pen.save();pen.translate(x,y);pen.lineCap='round';pen.lineJoin='round';
 if(name==='audio'){
   path('M-12 -4 H-7 L-1 -10 V10 L-7 4 H-12 Z',ice);
   path(muted?'M4 -4L12 4 M4 4L12 -4':'M4 -5 Q9 0 4 5 M8 -9 Q17 0 8 9',null,ice,2.5)
 }else if(name==='full'){
   for(let i=0;i<4;i++){path(document.fullscreenElement?'M4 11 V4 H11':'M4 10H10V4',null,ice,2.6);pen.rotate(Math.PI/2)}
 }else path('M-5 -9 V9 M5 -9 V9',null,ice,4.5);
 pen.restore()
}
function timecode(t){
 const n=Math.floor(t*100+1e-5),num=z=>String(z).padStart(2,'0');
 return num(Math.floor(n/6000))+':'+num(Math.floor(n/100)%60)+'.'+num(n%100)
}
function digits(v,x,y,s=28,c=ice){
 txt(timecode(v),x,y,s,c,600,'center',0,'Cambria,Georgia,"Times New Roman",serif')
}
function primary(name,str){
 const {x,w,h}=ui[name], hot=hover===name;
 const cx=640,cy=ui[name].y+h/2+(down===name?2:hot?-2:0);
 pen.save();pen.translate(cx,cy);
 const d='M-118 -31 Q-125 -14 -145 0 Q-125 14 -118 31 H118 Q125 14 145 0 Q125 -14 118 -31Z';
 path(d,grad(-32,32,hot?'#215d75':'#133653','#051529'),'#04162c',5);
 path(d,null,'#fce0a1',2);
 pen.save();pen.scale(.956,.84);path(d,null,'#b89456',1);pen.restore();
 for(let x of [-91,91])glint(x,0,2.9,gold);
 txt(str,0,1,29,hot?gold:'#fff3d5',700,'center',0,serif);
 pen.restore()
}
