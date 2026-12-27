let glAvailable=false,usingGL=false,glView=null,hud=null,brush=null,glVersion='WebGL';
let message='',messageUntil=0;
function announce(s){message=s;messageUntil=performance.now()+2200}
function engineName(){return usingGL?'PixiJS · '+glVersion:'Canvas 2D'}
function switchEngine(){
  if(!glAvailable){announce('WebGL 暫時無法使用，已啟用 Canvas 2D');return}
  usingGL=!usingGL;
  saveLocal('renderer',usingGL?'webgl':'canvas');
  announce(engineName());
}
function fallback(reason){
  const active=usingGL;
  glAvailable=false;usingGL=false;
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
function lightweightArt(){
  const n=globalThis.navigator;
  return n?.deviceMemory<=4||(!n?.deviceMemory&&n?.maxTouchPoints>0)
}
// Compile the playfield masks and first two puppets while the loading screen
// is still visible. No live Arena, inputs, timers or combat RNG are involved.
function primeStage(){
  const level=Number(new URLSearchParams(location.search).get('boss'))-1;
  const start=Number.isInteger(level)&&level>=0&&level<chapters.length?level:0;
  const p={x:264,y:620,vx:0,vy:0,grounded:true};
  const a={level:start,player:p,time:0,cam:0,role,kills:0,life:role?7:6,maxLife:role?7:6,powers:new Powers(progress(),role)};
  layer(2,2,()=>battleHud(a));
  const draw=()=>{
    battleLand(a);
    if(pen.gpu)pen.plane(2);
    drawHero(264,620,1,3,'idle',0,false,0);
    for(let j=0;j<2;j++)drawLocal({variant:start,lesson:j,face:1,age:0,id:j},0)
  };
  if(!usingGL){layer(2,2,draw);return}
  try{
    brush.begin({x:0,y:0,scale:1});pen=brush;
    draw();brush.end()
  }catch(error){
    console.warn('WebGL warmup',error);fallback('已切換 Canvas 2D')
  }finally{pen=ctx}
}
function sceneArt(){
 if(state==='map')paint(chart,0,18,1280,568);
 else if(!arena||state==='guide'||state==='bag'||state==='wardrobe'||state==='home')paint(dusk,0,0,1280,720);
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
     hurtOverlay(arena);battleHud(arena);
     if(arena.practice&&!touch)txt((arena.claws?'龍爪練習':'練習')+'   ·   R 重試',1240,681,17,'#f0d5ab',600,'right');
   }else endPanel();
   toolbar3();
 }
 if(performance.now()<messageUntil){
   rect(385,142,510,38,14,'#041727f5','#8ecee6',1);
   txt(message,640,161,18,ice,600);
 }
}
function render(){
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
