let glAvailable=false,usingGL=false,glView=null,hud=null,brush=null,glVersion='WebGL';
let message='',messageUntil=0,fieldNotice=null;
function announce(s){message=s;messageUntil=performance.now()+2200}
function engineName(){return usingGL?'PixiJS · '+glVersion:'Canvas 2D'}
function switchEngine(){
  if(!glAvailable){announce('WebGL 暫時無法使用，已啟用 Canvas 2D');return}
  usingGL=!usingGL;
  saveLocal('renderer',usingGL?'webgl':'canvas');
  resetMeter();announce(engineName());
}
function fallback(reason){
  const active=usingGL;
  glAvailable=false;usingGL=false;resetMeter();
  if(active&&state==='play')pauseGame();
  if(active)announce(reason);
}
async function setupDisplay(){
  try{
    const view=document.createElement('canvas');view.width=1280;view.height=720;
    const renderer=new PIXI.WebGLRenderer();
    await renderer.init({width:1280,height:720,canvas:view,resolution:1,backgroundColor:0x052238,
      backgroundAlpha:1,antialias:false,autoDensity:false,clearBeforeRender:true,
      preserveDrawingBuffer:false,hello:false});
    if(!renderer.gl)throw Error('WebGL unavailable');
    glVersion=renderer.gl.getParameter(renderer.gl.VERSION).includes('WebGL 2')?'WebGL 2':'WebGL';
    brush=new SpriteBrush(renderer);
    const overlay=document.createElement('canvas');overlay.width=1280;overlay.height=720;
    hud=overlay.getContext('2d');
    if(!hud)throw Error('HUD unavailable');
    view.hidden=overlay.hidden=true;
    view.setAttribute('aria-label',canvas.getAttribute('aria-label'));
    view.id='webgl';overlay.id='hud';overlay.style.pointerEvents='none';
    glView=view;canvas.after(view,overlay);
    view.addEventListener('webglcontextlost',e=>{
      e.preventDefault();fallback('WebGL 已中斷，已改用 Canvas 2D');
    });
    view.addEventListener('webglcontextrestored',()=>{
      generation++;glAvailable=!hud.isContextLost?.();
      if(glAvailable)announce('WebGL 已恢復，可按 G 切換');
    });
    overlay.addEventListener('contextlost',()=>fallback('介面暫時中斷，已切換 Canvas 2D'));
    overlay.addEventListener('contextrestored',()=>{glAvailable=!renderer.gl.isContextLost()});
    glAvailable=true;usingGL=readLocal('renderer','webgl')!=='canvas';
  }catch(e){
    console.warn('WebGL setup',e);
    glAvailable=false;usingGL=false;announce('無法啟動 WebGL，已改用 Canvas 2D');
  }
}
function resetMeter(){
 fpsFrom=fpsCount=fpsLast=longFrame=0;fpsText='— FPS';
}
function fpsMeter(now){
 if(!showFPS||state!=='play')return;
 if(!fpsFrom)fpsFrom=now;
 else if(now>fpsLast){fpsCount++;longFrame=Math.max(longFrame,now-fpsLast)}
 fpsLast=now;
 const span=now-fpsFrom;
 if(span>=995){
   fpsText=Math.round(fpsCount*1000/span)+' FPS   ·   最長 '+Math.round(longFrame)+' ms';
   fpsFrom=now;fpsCount=longFrame=0;
 }
 const y=touch?109:681;
 pen=usingGL?hud:ctx;pen.save();
 try{
   rect(18,y-18,337,36,9,'#021326e6','#79a7ba45');
   txt(engineName(),92,y,15,usingGL?'#95e6da':gold,600);
   box(168,y-8,1,16,'#92adc960');txt(fpsText,260,y,15,ice,600);
 }finally{pen.restore();pen=ctx}
}
function fieldCaption(){
 if(!fieldNotice||state!=='play')return;
 const {desc,col,q}=fieldNotice;
 rect(500,94,280,38,19,'#140d22e8',col,1.3);
 txt(desc,640,113,19,'#fff9de');rect(531,130,218*q,3,1.5,col)
}
function sceneArt(){
 if(state==='map')paint(chart,0,18,1280,568);
 else if(!arena||state==='guide'||state==='bag'||state==='wardrobe'||state==='home')scenery(age);
 else{
   battleLand(arena);
   if(pen.gpu)pen.plane(2);
   paintWorld(arena)
 }
}
function interfaceArt(){
 if(state==='bag')bagPage();
 else if(state==='guide')guide();
 else if(state==='wardrobe')wardrobe();
 else{
   if(state==='map')mapPage(age);
   else if(state==='home')landing(age);
   else if(state==='play'){
     hurtOverlay(arena);fieldCaption();battleHud(arena);
     if(arena.practice&&!touch)txt('龍爪練習   ·   R 重試',1240,681,17,'#f0d5ab',600,'right');
   }else endPanel();
   toolbar3();
 }
 if(performance.now()<messageUntil){
   rect(385,142,510,38,14,'#041727f5','#8ecee6',1);
   txt(message,640,161,18,ice,600);
 }
}
function render(){
 fieldNotice=null;
 const view=cameraView(arena);
 if(canvas.hidden!==usingGL)canvas.hidden=usingGL;
 if(glView&&glView.hidden===usingGL)glView.hidden=hud.canvas.hidden=!usingGL;
 try{
   if(usingGL){
     brush.begin(view);pen=brush;sceneArt();brush.end();
     pen=hud;hud.clearRect(0,0,1280,720);
   }else{
     pen=ctx;clearSurface(ctx);
     ctx.save();
     try{
       ctx.translate(640+view.x,322+view.y);ctx.scale(view.scale,view.scale);ctx.translate(-640,-322);
       sceneArt();
     }finally{ctx.restore()}
   }
   const screen=pen;
   screen.save();try{interfaceArt()}finally{screen.restore()}
 }finally{pen=ctx}
}
