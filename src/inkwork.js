// Canvas and WebGL both sample the same hand-drawn parts. Keys identify
// immutable artwork, never positions, angles, time, or individual enemies.
const inkParts=new Map();
function printPart(key,draw,x=-60,y=-56,w=120,h=112,density=2){
  let c=inkParts.get(key);
  if(!current(c)){
    c=layer(w*density,h*density,()=>{
      pen.scale(density,density);pen.translate(-x,-y);pen.lineJoin=pen.lineCap='round';
      draw()
    });
    inkParts.set(key,c)
  }
  paint(c,x,y,w,h)
}
function gemInlay(x,y,r,c,edge='#ffdf95'){
  pen.save();pen.translate(x,y);pen.scale(r/9,r/9);
  path('M0 -12L9 0L0 12L-9 0Z','#15243a',ink,3);
  path('M0 -12L9 0L0 12L-9 0Z',grad(-11,12,ice,c,'#122951'),edge,1.4);
  path('M-7 0L0 -9L1 1L0 9Z',c);
  path('M-6 -1L0 -9L-2 -1Z M2 1L7 0L0 8Z',ice);
  halo(-2,-2,8,c+'98');glint(-2,-2,1.6,ice);pen.restore()
}
function coldEyes(x,y,w,c,slit=false){
  pen.save();pen.translate(x,y);
  pairArt(()=>{
    pen.translate(w,0);
    halo(0,0,10,c+'a3');
    if(slit){
      path('M-5 2Q-1 -1 7 -4Q4 5 -5 2Z',c,c,.8);
      path('M-3 1L4 -2L0 2Z',ice)
    }else{
      oval(0,0,2.85,5,c);oval(-.25,-.6,1.52,3.45,ice)
    }
  });pen.restore()
}
function rivet(x,y,r=1.5){
  oval(x,y,r,r,'#df9950','#3c2430',.6);oval(x-.3,y-.4,r*.61,r*.55,'#fff3b4')
}
function foxWisp(x,y,angle,k=1){
  pen.save();pen.translate(x,y);pen.rotate(angle);pen.scale(k,k);
  printPart('foxLight',()=>{
    halo(0,-1,22,'#ff943096');
    path('M0 10Q-15 7 -8 -9L-6 -3Q2 -9 -3 -21Q7 -17 7 -6L11 -10Q14 6 0 10Z',grad(-21,10,'#fc4b42','#ff8728','#fff76e'),'#be3929',1);
    path('M-1 9Q-8 5 -4 -2L-3 2L3 -10Q6 4 -1 9Z','#fffdd7');
    glint(.2,4,2,'#fff')
  },-24,-24,48,48,3);
  pen.restore()
}
function crestLeaf(x,y,angle,k,colour){
  pen.save();pen.translate(x,y);pen.rotate(angle);pen.scale(k,k);
  path('M0 1Q-17 -5 -14 -19Q-8 -15 -1 -17Q10 -13 0 1Z',grad(-19,1,ice,colour,'#136064'),ink,1.4);
  path('M0 -1L-11 -15L-2 -9L1 -4Z','#e5ffbc');
  path('M-3 -4L-11 -8M-5 -9L-4 -14',null,'#12605e',.8);pen.restore()
}
