// Hand-drawn cels are rasterized once, at double resolution for rotated sprites.
const emberMagic=(()=>{
  const n=20, cels=[];
  function path(d,fill,stroke,width=1) {
    const p=new Path2D(d);
    if(fill){pen.fillStyle=fill;pen.fill(p)}
    if(stroke){pen.strokeStyle=stroke;pen.lineWidth=width;pen.stroke(p)}
  }
  function glow(x,y,r,stops) {
    const g=pen.createRadialGradient(x,y,0,x,y,r);
    for(const [at,color] of stops)g.addColorStop(at,color);
    pen.fillStyle=g;pen.fillRect(x-r,y-r,2*r,2*r);
  }
  function drawCel(i) {
    const a=i*TAU/n, w=Math.sin(a), u=Math.sin(a+2.1), v=Math.cos(a);
    const tip=-76-8*v;
    return layer(344,216,()=>{
      pen.scale(2,2);pen.translate(118,54);
      pen.lineCap=pen.lineJoin='round';
      glow(-1,0,53,[[0,'#ffda628c'],[.38,'#ff813b72'],[.58,'#ff3a0a3b'],[1,'#ff301000']]);
      glow(-33,0,35,[[0,'#fa421382'],[1,'#fd441000']]);
      const shell=pen.createLinearGradient(0,-17,0,18);
      shell.addColorStop(0,'#ff6423');shell.addColorStop(.34,'#ffa833');
      shell.addColorStop(.68,'#fc370c');shell.addColorStop(1,'#c41127');
      // The outer flame curls into three separate brush tips.
      path(`M 17 0
        C 16 -13 5 -19 -9 -17 Q -23 -14 -37 ${-21+u*4}
        Q -32 ${-14+v*2} -24 -11
        C -42 -13 -47 ${-2-6*w} ${tip} ${-8+7*w}
        C -60 ${7+4*w} -49 ${4+3*v} -40 5
        Q -45 8 ${-54+5*u} ${11+3*v}
        C -39 ${16+3*v} -28 7 -17 12
        Q -27 12 -30 ${16+4*w} C -10 12 -11 20 4 17 C 12 16 18 8 17 0Z`,
        shell,'#7f1522',1.75);
      path(`M 15 5 Q 17 -12 1 -15 C -16 -16 -9 -9 -26 ${-11+w}
        Q -21 -9 -15 -8 C -34 ${-9+2*v} -43 ${4*u} -60 ${-3+w*5}
        Q -50 ${5+4*u} -25 2 Q -31 7 -39 ${9+2*v}
        C -22 10 -17 5 -12 9 Q -16 10 -18 13 C -4 9 7 23 15 5Z`,'#ffcb32');
      path(`M -42 ${1+2*u} Q -28 ${1+u*4} -18 -4 C -22 -1 -13 -2 -9 -7
        C -2 -15 11 -10 12 -1 C 12 9 4 14 -7 9 Q -18 5 -23 6
        Q -19 4 -17 2 Q -27 5 -42 ${1+2*u}Z`,'#fffc99');
      glow(0,0,20,[[0,'#ffffff'],[.45,'#ffffe2'],[.78,'#fff9a735'],[1,'#fff0ab00']]);
      path('M-19 1 Q-10 -1 -6 -6 C0 -11 9 -8 9 0 C8 9 -1 10 -9 5Z','#fff');
      path('M -8 -14 Q 8 -19 14 -4 Q 6 -15 -8 -14Z','#fff7a2');
      path('M -18 11 Q -3 12 6 14 Q 0 15 -18 11Z','#fff078');
      // Individual sparks drift away from the trailing edge, never the hit area.
      for(let j=0;j<9;j++){
        const q=(i/n+j*.382)%1, dy=(j%2?1:-1)*(9+q*((j%4)*4+3)+2*Math.cos(a+j));
        const x=-15-82*q, r=(1-q*.58)*(1.3+j%3*.45);
        pen.save();pen.translate(x,dy);pen.rotate(-Math.sign(dy)*.16);
        pen.globalAlpha=Math.min(1,7*q,4*(1-q));
        path(`M ${-5*r} 0 Q ${r} ${-2*r} ${r} 0 Q ${r} ${1.8*r} ${-5*r} 0Z`,
          j%3?'#ff892a':'#ffe680','#d53719',.6);
        pen.restore();
      }
    });
  }
  let seal;
  function drawSeal(){
    return layer(144,144,()=>{
      pen.scale(2,2);pen.translate(36,36);pen.lineJoin='round';
      glow(0,0,36,[[0,'#ff7227'],[.61,'#ff38369a'],[1,'#ff481500']]);
      const g=pen.createLinearGradient(0,-22,0,22);
      g.addColorStop(0,'#ff6540');g.addColorStop(.55,'#ea2834');g.addColorStop(1,'#ac1329');
      const gem='M0 -24 Q6 -14 15 -12 Q16 -5 23 0 Q16 5 15 12 Q6 14 0 24 Q-6 14 -15 12 Q-16 5 -23 0 Q-16 -5 -15 -12 Q-6 -14 0 -24Z';
      path(gem,g,'#57162b',6);path(gem,null,'#fff2cb',2.5);
      path('M-12 -10 Q-4 -14 0 -19 Q5 -13 11 -11 Q-1 -13 -12 -7Z','#ffbb7a');
      path('M-3.5 -9 Q-3.5 -12 0 -12 Q3.5 -12 3.5 -9 L2 2 Q0 4 -2 2Z','#fffdeb');
      pen.beginPath();pen.arc(0,8,3.1,0,TAU);pen.fill();
    });
  }
  return {
    cel(i){return current(cels[i])?cels[i]: (cels[i]=drawCel(i))},
    count:n,
    seal(){return current(seal)?seal: (seal=drawSeal())}
  };
})();
function fire(x,y,angle,p,t,seed=0){
  const i=(Math.floor(t*38)+Math.floor(seed*7))%emberMagic.count;
  const sprite=emberMagic.cel(i);
  pen.save();pen.imageSmoothingEnabled=true;
  pen.translate(x,y);pen.rotate(angle);pen.scale(p/3,p/3);
  pen.drawImage(sprite,-118,-54,172,108);
  pen.restore();
}
