// The combat simulation and the original puppet transforms feed either painter.
// A Pixi sprite is a *piece*, never an image of the complete playfield.
// Static ink contours share a texture atlas. Only moving cloth and sword ribbons
// need small live textures. Text and the common battle HUD stay on a 2D overlay.
class SpriteBrush {
  constructor(renderer) {
    this.gpu=true;
    this.renderer=renderer;
    this.root=new PIXI.Container();
    this.pools=[];
    for (const height of [0,620,645,645,645]) {
      const group=new PIXI.Container();
      this.root.addChild(group);
      if(height){
        const mask=new PIXI.Graphics().rect(0,0,1280,height).fill(0xffffff);
        this.root.addChild(mask);group.mask=mask;
      }
      this.pools.push({group,items:[],index:0,strips:new Map(),order:0});
    }
    this.whiteFlash=new PIXI.ColorMatrixFilter();
    this.matrix=new PIXI.Matrix();
    this.final=new PIXI.Matrix();
    this.stack=[];this.depth=0;
    this.streams=new Map();
    this.colors=new Map();
    this.tex=new Map();
    this.clock=0;
    this.stripTextures=new Map();
    this.pages=[];this.art=new Map();
    this.svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    this.pathBounds=document.createElementNS(this.svg.namespaceURI,'path');
    this.svg.append(this.pathBounds);
    this.svg.style.cssText='position:absolute;width:0;height:0;pointer-events:none;visibility:hidden';
    document.body.append(this.svg);
    this.gen=generation;
  }
  resetArt(){
    this.gen=generation;
    for(const p of this.pages)p.src.destroy(true);
    this.pages.length=0;this.art.clear();
    for(const {tex} of this.tex.values())tex.destroy(true);
    this.tex.clear();
    for(const pool of this.streams.values())for(const s of pool.items)s.tex.destroy(true);
    this.streams.clear();
  }
  begin(view){
    if(generation!==this.gen||this.pages.length>18)this.resetArt();
    this.clock++;
    this.root.pivot.set(640,322);
    this.root.position.set(640+view.x,322+view.y);
    this.root.scale.set(view.scale);
    this.matrix.identity();this.globalAlpha=1;this.depth=0;
    this.globalCompositeOperation='source-over';
    for(const pool of this.streams.values())pool.used=0;
    for(const p of this.pools){
      p.index=p.order=0;
      for(const set of p.strips.values())set.used=0;
    }
    this.plane(0);
  }
  plane(i){this.pool=this.pools[i]}
  flash(hit){
    this.plane(3);
    const t=.84*Math.max(0,Math.min(1,hit)),c=1-t;
    const g=this.pool.group;
    if(t>0){
      this.whiteFlash.matrix=[c,0,0,0,t, 0,c,0,0,t, 0,0,c,0,.93*t, 0,0,0,1,0];
      if(!g.filters?.length)g.filters=[this.whiteFlash];
    }else if(g.filters?.length)g.filters=null;
  }
  end(){
    for(const p of this.pools){
      for(let i=p.index;i<p.items.length&&p.items[i].visible;i++)p.items[i].visible=false;
      for(const set of p.strips.values()){
        for(let i=set.used;i<set.items.length;i++)set.items[i].visible=false;
      }
    }
    for(const page of this.pages)if(page.dirty){page.src.source.update();page.dirty=false}
    this.renderer.render({container:this.root,clear:true});
    // Retire previous level textures, including layers rebuilt on revisits.
    if(this.clock%120===0)for(const [image,record] of this.tex){
      if(this.clock-record.seen>180){
        record.crop?.destroy(false);record.tex.destroy(true);this.tex.delete(image);
      }
    }
  }
  save(){
    let m=this.stack[this.depth];
    if(!m)this.stack[this.depth]=m=new PIXI.Matrix();
    this.depth++;m.copyFrom(this.matrix);m.opacity=this.globalAlpha;
    m.font=this.font;m.align=this.textAlign;m.lw=this.lineWidth;m.composite=this.globalCompositeOperation;
  }
  restore(){
    const m=this.stack[--this.depth];
    this.matrix.copyFrom(m);this.globalAlpha=m.opacity;
    this.font=m.font;this.textAlign=m.align;this.lineWidth=m.lw;this.globalCompositeOperation=m.composite;
  }
  translate(x,y){
    const m=this.matrix;m.tx+=m.a*x+m.c*y;m.ty+=m.b*x+m.d*y;
  }
  scale(x,y){
    const m=this.matrix;m.a*=x;m.b*=x;m.c*=y;m.d*=y;
  }
  rotate(rad){
    const c=Math.cos(rad),s=Math.sin(rad);
    this.transform(c,s,-s,c,0,0);
  }
  transform(a,b,c,d,x,y){
    const m=this.matrix;
    this.translate(x,y);
    m.set(m.a*a+m.c*b,m.b*a+m.d*b,m.a*c+m.c*d,m.b*c+m.d*d,m.tx,m.ty);
  }
  sprite(tex,x,y,w,h,tint=0xffffff,alpha=1){
    if(!w||!h||this.globalAlpha<=0||alpha<=0)return;
    const m=this.matrix,sx=w/tex.width,sy=h/tex.height;
    const X=m.a*x+m.c*y+m.tx,Y=m.b*x+m.d*y+m.ty;
    const group=this.pool,idx=group.index++;
    let item=group.items[idx];
    if(!item){
      item=group.items[idx]=new PIXI.Sprite(tex);
      group.group.addChild(item);
    }
    item.visible=true;
    item.zIndex=group.order++;
    item.blendMode=this.globalCompositeOperation==='lighter'?'add':'normal';
    if(item.texture!==tex)item.texture=tex;
    item.tint=tint;item.alpha=this.globalAlpha*alpha;
    if(m.b===0&&m.c===0){
      item.position.set(X,Y);item.rotation=0;item.skew.set(0,0);item.scale.set(m.a*sx,m.d*sy);
    }else{
      this.final.set(m.a*sx,m.b*sx,m.c*sy,m.d*sy,X,Y);
      item.setFromMatrix(this.final);
    }
  }
  drawImage(img,x,y,w=img.width,h=img.height,dx,dy,dw,dh){
    let record=this.tex.get(img);
    if(!record){record={tex:PIXI.Texture.from(img,true)};this.tex.set(img,record)}
    record.seen=this.clock;
    const tex=record.tex;
    // Only sample the current row of a multi-level panorama.
    if(dx!==undefined){
      if(!record.crop)record.crop=new PIXI.Texture({source:tex.source,frame:new PIXI.Rectangle(x,y,w,h),dynamic:true});
      const crop=record.crop;
      crop.frame.x=x;crop.frame.y=y;crop.updateUvs();
      this.sprite(crop,dx,dy,dw,dh);
    }else this.sprite(tex,x,y,w,h);
  }
  // Allocate small art in horizontal strips. One upload at the end of any
  // frame which introduces new shapes. No per-frame copies of this atlas.
  stamp(key,w,h,draw){
    let tex=this.art.get(key);
    if(tex)return tex;
    w=Math.ceil(w);h=Math.ceil(h);
    let page=this.pages.at(-1);
    const N=1024;
    if(w+4>N||h+4>N)throw Error('oversized contour: '+key.slice(0,60));
    if(page&&page.x+w+2>N){page.x=2;page.y+=page.row+4;page.row=0}
    if(!page||page.y+h+2>N){
      const c=document.createElement('canvas');c.width=c.height=N;
      const g=c.getContext('2d',{willReadFrequently:true});
      page={g,src:PIXI.Texture.from(c,true),x:2,y:2,row:0};
      this.pages.push(page);
    }
    const {x,y,g}=page;
    g.save();g.translate(x,y);
    g.lineJoin=g.lineCap='round';g.beginPath();g.rect(0,0,w,h);g.clip();g.beginPath();
    try{draw(g)}finally{g.restore()}
    tex=new PIXI.Texture({source:page.src.source,frame:new PIXI.Rectangle(x,y,w,h)});
    page.x+=w+4;page.row=Math.max(page.row,h);page.dirty=true;
    this.art.set(key,tex);return tex;
  }
  color(c){
    if(c==='white'||c==='#fff'||c==='#ffffff')return [0xffffff,1];
    let t=this.colors.get(c);
    if(t)return t;
    const rgb=c.slice(1,7);
    const v=rgb.length===3?rgb.split('').map(n=>n+n).join(''):rgb;
    t=[parseInt(v,16),c.length===9?parseInt(c.slice(-2),16)/255:1];
    this.colors.set(c,t);return t;
  }
  gradient(y1,y2,colors,x1=0,x2=0){return {x1,x2,y1,y2,colors,id:colors.join('')+'@'+[x1,y1,x2,y2]}}
  paint(g,c){
    if(!c||typeof c==='string')return c;
    const paint=g.createLinearGradient(c.x1,c.y1,c.x2,c.y2);
    c.colors.forEach((s,i)=>paint.addColorStop(i/(c.colors.length-1),s));return paint;
  }
  box(x,y,w,h,c){
    if(typeof c==='string'){
      if(c.startsWith('rgba(')){
        this.sprite(PIXI.Texture.WHITE,x,y,w,h,0x17081a,Number(c.slice(c.lastIndexOf(',')+1,-1)));return
      }
      const [t,a]=this.color(c);
      this.sprite(PIXI.Texture.WHITE,x,y,w,h,t,a);
    }else{
      const key='r'+c.colors.join('');
      const tex=this.stamp(key,4,512,g=>{
        g.fillStyle=this.paint(g,{...c,y1:0,y2:512});g.fillRect(0,0,4,512);
      });
      this.sprite(tex,x,y,w,h);
    }
  }
  glow(x,y,r,c){
    const tex=this.stamp('glow',192,192,g=>{
      const grad=g.createRadialGradient(96,96,0,96,96,96);
      grad.addColorStop(0,'#fff');grad.addColorStop(1,'#ffffff00');
      g.fillStyle=grad;g.fillRect(0,0,192,192);
    });
    const [t,a]=this.color(c);
    this.sprite(tex,x-r,y-r,2*r,2*r,t,a);
  }
  oval(x,y,w,h,fill,stroke,lw){
    if(w<=0||h<=0)return;
    if(fill){
      if(typeof fill==='string'){
        const [t,a]=this.color(fill);
        const tex=this.stamp('dot',68,68,g=>{g.fillStyle='#fff';g.arc(34,34,32,0,TAU);g.fill()});
        this.sprite(tex,x-w*1.0625,y-h*1.0625,w*2.125,h*2.125,t,a);
      }else{
        const n=fill.stops?720:144;
        const tex=this.stamp('disc'+(fill.stops?'frost':fill.colors.join('')),n,n,g=>{
          const r=n/2-2;
          g.translate(n/2,n/2);
          if(fill.stops){
            const radial=g.createRadialGradient(0,0,0,0,0,r);
            for(const [pos,c] of fill.stops)radial.addColorStop(pos,c);
            g.fillStyle=radial;
          }else g.fillStyle=this.paint(g,{...fill,y1:-r,y2:r});
          g.arc(0,0,r,0,TAU);g.fill();
        });
        const k=n/(n-4);
        this.sprite(tex,x-w*k,y-h*k,w*2*k,h*2*k);
      }
    }
    if(stroke){
      const [t,a]=this.color(stroke);
      if(w>=46&&h>=36&&lw>=1)return this.rim(x,y,w,h,t,a,lw);
      const r=Math.max(w,h);
      const n=r>200?496:r>62?240:r>15?128:64;
      const HR=Math.max(.065,Math.round(h/r*16)/16),WR=Math.max(.065,Math.round(w/r*16)/16);
      const width=r>200?(lw>4?4:2):Math.max(1,Math.round(Math.min(.75,lw/r)*n*.45));
      const base=(n-4-width)/2;
      const W=Math.ceil(2*base*WR+width+4),H=Math.ceil(2*base*HR+width+4);
      const key='ring'+[W,H,width].join('-');
      const tex=this.stamp(key,W,H,g=>{
        g.strokeStyle='#fff';g.lineWidth=width;
        g.ellipse(W/2,H/2,base*WR,base*HR,0,0,TAU);g.stroke();
      });
      const rx=w*W/(2*base*WR),ry=h*H/(2*base*HR);
      this.sprite(tex,x-rx,y-ry,2*rx,2*ry,t,a);
    }
  }
  // Paired edges form a textured triangle strip. Reuse geometry each frame
  // so an orbit can expand through 800 pixels without a new texture per radius.
  strip(kind,n,initTexture){
    const p=this.pool;
    let set=p.strips.get(kind);
    if(!set){set={used:0,items:[]};p.strips.set(kind,set)}
    const i=set.used++;
    let mesh=set.items[i];
    if(!mesh){
      let texture=this.stripTextures.get(kind);
      if(!texture){
        const c=document.createElement('canvas');
        initTexture(c);texture=PIXI.Texture.from(c,true);this.stripTextures.set(kind,texture);
      }
      const vertices=new Float32Array((n+1)*4),uvs=new Float32Array(vertices.length),indices=new Uint32Array(n*6);
      for(let j=0;j<=n;j++){
        const k=2*j;
        uvs.set([0,j/n,1,j/n],j*4);
        if(j<n)indices.set([k,k+1,k+2,k+2,k+1,k+3],6*j);
      }
      mesh=new PIXI.MeshSimple({texture,vertices,uvs,indices,autoUpdate:true});
      set.items.push(mesh);p.group.addChild(mesh);
    }
    mesh.visible=true;mesh.alpha=this.globalAlpha;mesh.zIndex=p.order++;
    mesh.setFromMatrix(this.matrix);
    return mesh;
  }
  rim(x,y,w,h,tint,alpha,lw){
    const n=128;
    const mesh=this.strip(lw>=10?'wave':'fine',n,c=>{
      c.width=128;c.height=4;
      const g=c.getContext('2d'),fade=lw>=10?.028:.18,line=g.createLinearGradient(0,0,128,0);
      line.addColorStop(0,'#ffffff00');line.addColorStop(fade,'#ffffff');
      line.addColorStop(1-fade,'#ffffff');line.addColorStop(1,'#ffffff00');
      g.fillStyle=line;g.fillRect(0,0,128,4);
    });
    const v=mesh.vertices,d=Math.min(w,h,lw*.5+.36);
    mesh.tint=tint;mesh.alpha*=alpha;
    for(let j=0;j<=n;j++){
      const k=j*4,cs=Math.cos(j*TAU/n),sn=Math.sin(j*TAU/n);
      v[k]=x+(w-d)*cs;v[k+1]=y+(h-d)*sn;v[k+2]=x+(w+d)*cs;v[k+3]=y+(h+d)*sn;
    }
  }
  tentacle(points){
    const mesh=this.strip('tide',points.length-1,c=>{
      c.width=96;c.height=600;
      const g=c.getContext('2d');
      for(const [l,r,color] of [[1,95,'#030b13'],[8,88,'#142a38'],[7,42,'#1b4957'],[15,29,'#377079'],[17,21,'#9fc9b49e'],[58,81,'#593448']]){
        g.fillStyle=color;g.fillRect(l,0,r-l,c.height);
      }
      for(let j=3;j<23;j+=2){
        const y=j*25,k=1-j/26;
        g.fillStyle='#0b1321';g.strokeStyle='#ae827a';g.lineWidth=2.8;
        g.beginPath();g.ellipse(72,y,12,19*k,0,0,TAU);g.fill();g.stroke();
        g.fillStyle='#e9b784';g.fillRect(73,y-7*k,5,6*k);
        g.fillStyle='#70a4a58a';g.fillRect(30,y-3*k,7,7*k);
      }
    });
    const v=mesh.vertices;
    for(let j=0;j<points.length;j++){
      const k=j*4,{x,y,u,v:dy}=points[j];
      v[k]=x-u*1.09;v[k+1]=y-dy*1.09;v[k+2]=x+u*1.09;v[k+3]=y+dy*1.09;
    }
  }
  path(d,c,s,width){
    const key='p'+d+'|'+(c?.id||c)+'|'+(s?.id||s)+'|'+width;
    let tex=this.art.get(key);
    if(!tex){
      this.pathBounds.setAttribute('d',d);
      const b=this.pathBounds.getBBox(),margin=2+(s?width:0);
      const x=Math.floor(b.x-margin),y=Math.floor(b.y-margin);
      const w=Math.ceil(b.x+b.width+margin)-x,h=Math.ceil(b.y+b.height+margin)-y;
      const k=Math.max(w,h)>256?1:2;
      tex=this.stamp(key,w*k,h*k,g=>{
        g.scale(k,k);g.translate(-x,-y);
        const p=new Path2D(d);
        if(c){g.fillStyle=this.paint(g,c);g.fill(p)}
        if(s){g.strokeStyle=this.paint(g,s);g.lineWidth=width;g.stroke(p)}
      });
      tex.place=[x,y,w,h];
    }
    const p=tex.place;this.sprite(tex,p[0],p[1],p[2],p[3]);
  }
  round(x,y,w,h,r,c,s,lw){
    if(w<=0||h<=0)return;
    if(!s&&h<=5){this.box(x,y,w,h,c);return}
    const W=Math.ceil(w+6),H=Math.ceil(h+6);
    const tex=this.stamp('round'+[W,H,r,c,s,lw],W,H,g=>{
      g.roundRect(3,3,w,h,r);
      if(c){g.fillStyle=c;g.fill()}
      if(s){g.strokeStyle=s;g.lineWidth=lw;g.stroke()}
    });
    this.sprite(tex,x-3,y-3,W,H);
  }
  label(str,x,y,font,c,align,line,outline){
    const h=48,w=300;
    const key='text'+[str,font,c,align,line,outline];
    const tex=this.stamp(key,w,h,g=>{
      g.font=font;g.textAlign=align;g.textBaseline='middle';
      const dx=align==='left'?4:w/2;
      if(line){g.lineWidth=outline;g.strokeStyle=line;g.strokeText(str,dx,h/2)}
      g.fillStyle=c;g.fillText(str,dx,h/2);
    });
    this.sprite(tex,x-(align==='left'?4:w/2),y-h/2,w,h);
  }
  strokeText(str,x,y){this.pendingLine=this.strokeStyle}
  fillText(str,x,y){
    this.label(str,x,y,this.font,this.fillStyle,this.textAlign,this.pendingLine,this.lineWidth);this.pendingLine=null;
  }
  // Small mutable pieces retain continuous curves between frames. The texture
  // slot is reused; nothing here scales with time spent in the fight.
  live(kind,x,y,w,h,draw,k=1){
    if(!this.streams.has(kind))this.streams.set(kind,{used:0,items:[]});
    const pool=this.streams.get(kind),index=pool.used++;
    let s=pool.items[index];
    if(!s){
      const canvas=document.createElement('canvas');canvas.width=w*k;canvas.height=h*k;
      s=pool.items[index]={kind,g:canvas.getContext('2d',{willReadFrequently:true}),tex:PIXI.Texture.from(canvas,true)};
    }
    const g=s.g;
    g.setTransform(k,0,0,k,-x*k,-y*k);g.clearRect(x,y,w,h);g.save();
    g.beginPath();g.lineJoin=g.lineCap='round';
    const prev=pen;pen=g;
    try{draw()}finally{pen=prev;g.restore()}
    s.tex.source.update();this.sprite(s.tex,x,y,w,h);
  }
  createRadialGradient(){return {stops:[],addColorStop(...args){this.stops.push(args)}}}
  createLinearGradient(){return this.createRadialGradient()}
  beginPath(){this.line=[]}
  moveTo(x,y){this.line.push([x,y])}
  lineTo(x,y){this.line.push([x,y])}
  stroke(){
    const a=this.line;
    for(let i=1;i<a.length;i++){
      const [x,y]=a[i-1],dx=a[i][0]-x,dy=a[i][1]-y;
      this.save();this.translate(x,y);this.rotate(Math.atan2(dy,dx));
      if(this.strokeStyle.stops)this.globalAlpha*=i/a.length;
      this.box(0,-this.lineWidth/2,Math.hypot(dx,dy)+1,this.lineWidth,this.strokeStyle.stops?'#ffb349':this.strokeStyle);
      this.restore();
    }
  }
  // The only playfield clips are axis-aligned and handled by the layer masks.
  rect(){}
  clip(){}
}
