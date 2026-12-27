// The geometry of each stage is fixed in world space, independent of frame rate.
// Distant silhouettes, near ornaments, plants and the walkable tiles have
// different travel distances. The ground itself follows the camera exactly.
const {prepareLand,battleLand}=(()=>{
  const themes=[
    {night:'#072339',rock:'#195267',edge:'#65bccc',line:'#8af0ee',lit:'#affffc',tint:'#04223a',sky:'#26768f',angry:'#003350',flash:'#29ffd0'},
    {night:'#271730',rock:'#633759',edge:'#be7098',line:'#ffd59f',lit:'#ffe1d7',tint:'#2e1337',sky:'#8b568d',angry:'#3b1248',flash:'#ff66a5'},
    {night:'#220f1c',rock:'#672432',edge:'#bd4937',line:'#ffae56',lit:'#ffdd95',tint:'#321525',sky:'#8d3b3f',angry:'#360c22',flash:'#ff571a'}
  ];
  const P=path,O=oval,H=halo,S=glint,G=grad;
  const tracks=new WeakMap();
  let sources=[];
  const terrain=new Map();
  function joint(x,y,a,sx,sy,fn){
    pen.save();pen.translate(x,y);pen.rotate(a);pen.scale(sx,sy);fn();pen.restore();
  }
  function mirror(fn){for(const d of [-1,1])joint(0,0,0,d,1,()=>fn(d))}
  function build(i){
    const c=themes[i];
    let seed=78267+i*7957;
    const R=(a,b)=>a+(b-a)*((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    const ledge=layer(3850,26,()=>{
      box(0,0,3850,26,G(0,26,c.rock,c.night,'#02111c'));
      for(let x=-15;x<3850;){
        const w=R(54,127),sy=R(6,10);
        joint(x,0,0,1,1,()=>{
          P('M0 0H'+w+'l-3 5 -4 '+(sy-5)+' H9 L1 11Z',G(0,10,c.line,c.edge,c.rock),c.night,1.5);
          P('M2 1h'+(w*.68)+'M7 7h'+(w*.31),null,c.lit,1);
          P('M4 5 l5 6 -6 5 12 8',null,c.night,2);
          if(i===2)P('M3 1 L10 8 L5 15 L9 12 L15 8 L9 5Z','#fb7d285c');
          if(i===1)P('M14 12 H'+(w-5),null,'#b9765e',1);
          if(w>86){
            joint(w/2,14,0,1,1,()=>{
              P('M-29 1 L-9 -1 L0 -6 L9 -1 L29 1 L8 2 L0 7 L-8 2Z',c.rock,c.night,1);
              P('M-19 0 L-7 0 L0 -4 L7 0 L19 0',null,c.line,1);
              O(0,0,2.5,2.5,c.lit);
            });
          }
        });
        x+=w;
      }
      for(let n=0;n<1550;n++){
        const x=R(0,3850),y=R(1,21);
        O(x,y,R(.2,5.7),R(.14,1.3),y<8?c.night+'4d':c.edge+'32');
      }
    });
    // Broken cloisters, pagodas and the spires of the citadel sit in the haze.
    const ruins=layer(2980,310,()=>{
      const back=c.sky,edge=c.edge;
      for(let x=28;x<2980;x+=R(150,320)){
        const h=R(.35,1.03);
        joint(x,310,0,R(.62,1.23),h,()=>{
          const shade=G(-230,0,back,back+'d9',back+'17');
          if(i===0){
            for(let j=0;j<3;j++)joint(j*55,0,0,1,1,()=>{
              P('M-7 0 V-139 L-11 -143 L-11 -150 H-7 L0 -204 L7 -150 H11 V-143 L7 -139 V0Z',shade);
              if(j<2)P('M6 -107 Q10 -144 28 -153 Q47 -144 49 -107 V-162 H6Z',back);
            });
          }else if(i===1){
            P('M-26 0 L-21 -100 L-13 -149 H14 L23 -103 L29 0Z',shade);
            for(let j=0;j<3;j++)joint(0,-115-j*31,0,1-.21*j,1,()=>{
              P('M-49 -16 Q-10 -10 0 -39 Q11 -11 48 -16 Q39 -5 21 -4 L21 3 L-21 3 V-4 Q-40 -6 -49 -16Z',back);
            });
            P('M-2 -200 L0 -232 L2 -200Z',back);
          }else{
            P('M-45 0 L-40 -114 L-30 -101 L-23 -146 L-13 -124 L-1 -224 L14 -132 L26 -177 L33 -133 L38 -142 L46 0Z',shade);
            for(let k=-1;k<=1;k++)P('M'+(20*k-3)+' -102 l3 -12 3 12 v21 h-6Z',edge);
          }
        });
      }
    });
    // Distinct landmarks between the three arenas. Caching individual pieces
    // avoids a large transparent canvas and lets the viewpoint move smoothly.
    const markers=[0,1,2].map(z=>layer(350,304,()=>{
      pen.translate(175,301);
      pen.lineJoin=pen.lineCap='round';
      const body=G(-257,0,c.edge,c.rock,c.night),warm=G(-73,6,c.lit,c.line,c.rock);
      if(z===0){
        mirror(d=>joint(53,0,0,1,d===1?1:.72,()=>{
          P('M-27 0 L-19 -19 H-14 L-12 -140 L-20 -152 L-14 -165 H14 L21 -152 L13 -140 L17 -19 L28 0Z',body,c.night,3);
          P('M-8 -139 L-6 -22 L0 -19 L0 -133Z',c.edge);
          P('M0 -160 L-23 -186 L0 -174 L18 -188Z',c.night);
          P('M-18 -156 H18 M-13 -144 H13 M-12 -23 H13',null,c.line,1.6);
          H(0,-182,50,c.lit+'80');
          P('M0 -211 Q5 -190 11 -190 L0 -177 L-11 -190Z',c.lit);
        }));
      }else if(z===1){
        mirror(()=>{
          P('M113 0 L96 -155 Q93 -206 0 -256 L0 -226 Q68 -199 75 -151 L71 0Z',body,c.night,3);
          P('M90 -6 L85 -147 Q83 -203 0 -236',null,c.edge,3);
          P('M63 -133 H107 L99 -146 H70Z M63 -42 H112 L105 -57 H68Z',c.rock,c.night,2);
          P('M81 -157 L91 -232 L100 -157Z',c.rock,c.night,1.8);
          P('M73 -140 H99 M77 -50 H107 M84 -185 L91 -218',null,c.line,1.4);
        });
        P('M0 -279 L18 -243 L0 -202 L-18 -243Z',c.rock,c.night,3);
        H(0,-242,40,c.lit+'6a');S(0,-239,5,c.lit);
      }else{
        O(0,-124,106,106,null,c.night,12);
        O(0,-124,106,106,null,c.edge,7);
        O(0,-124,95,95,null,c.line,1.6);
        joint(0,-124,0,1,1,()=>{
          for(let j=0;j<12;j++){
            pen.rotate(TAU/12);
            P('M0 -120 L6 -106 L0 -98 L-6 -106Z',c.line,c.night,1.5);
          }
        });
        mirror(()=>{
          P('M18 0 L38 -50 L82 -74 L121 -148 L141 -33 L164 0Z',body,c.night,2.8);
          P('M65 -15 L108 -65 L120 -131 L114 -50Z',c.edge);
        });
      }
      // Each realm has its own silhouette on the ruins.
      if(i===0){
        for(let j=0;j<4;j++)joint(-122+j*73,0,R(-.44,.44),1,R(.33,.84),()=>{
          P('M-21 0 Q-10 -104 -57 -171 Q-21 -148 -8 -119 Q-6 -157 -29 -208 Q-7 -190 1 -145 L28 -183 L7 -115 Q52 -127 61 -179 Q66 -123 8 -93 Q12 -39 29 0Z',c.rock,c.night,1.8);
        });
      }else if(i===1){
        joint(0,z===1?-202:z===2?-181:-90,0,1,1,()=>{
          P('M-142 -29 Q-60 -4 0 -56 Q69 -3 142 -29 Q120 -10 102 -8 L92 0 H-92 L-100 -8 Q-124 -9 -142 -29Z',body,c.night,3);
          P('M-133 -24 Q-60 -9 0 -52 Q70 -7 133 -24 M-103 -9 Q0 -17 103 -9',null,c.line,2);
          mirror(()=>{P('M100 -6 V23',null,c.night,2);O(100,27,6,10,c.lit,c.line,2)});
        });
      }else{
        for(let j=0;j<8;j++)joint(R(-141,141),0,R(-.45,.46),R(.58,1.2),R(.24,.92),()=>{
          P('M-27 0 L-18 -62 L3 -121 L19 -75 L37 0Z',c.night);
          P('M-15 -64 L2 -114 L-3 -46 L17 -7Z',c.rock);
          P('M1 -110 L-3 -59 L8 -38',null,c.line,1.8);
        });
      }
    }));
    const clumps=Array.from({length:6},(_,j)=>layer(138,88,()=>{
      pen.translate(69,87);pen.lineJoin='round';
      for(let k=0;k<16;k++){
        joint(R(-38,38),0,R(-.76,.76),R(.38,1.2),R(.18,.78),()=>{
          if(i===2){
            P('M-12 0 L-7 -26 L0 -47 L10 -15 L9 0Z',G(-44,-1,c.rock,c.night),c.night,1.4);
            P('M-7 -23 L0 -46 L-1 -17Z',c.edge);
          }else{
            P('M-6 0 Q-13 -10 -5 -24 L0 -42 Q11 -6 4 0Z',G(-42,0,c.edge,c.rock,c.night),c.night,1.4);
            P('M-1 -26 Q-4 -5 0 0',null,c.edge,1);
          }
        });
      }
      for(let k=0;k<j%3+2;k++){
        joint(R(-33,33),0,R(-.55,.55),1,R(.45,1),()=>{
          P('M-1 0 Q-6 -19 0 -33 L4 -34 Q0 -17 2 -1Z',c.edge,c.night,1);
          H(0,-33,26,c.line+'78');
          if(i===0){
            P('M-12 -31 Q1 -56 15 -30 Q6 -25 -12 -31Z',G(-45,-27,c.lit,c.edge,c.rock),c.night,1.4);
            O(-3,-36,2,1.7,c.lit);O(3,-34,1.5,1.7,c.lit);
          }else if(i===1){
            joint(1,-34,0,1,1,()=>{
              for(let j=0;j<5;j++){pen.rotate(TAU/5);P('M0 0 Q-10 -9 0 -12 Q10 -8 0 0Z','#db89b9',c.rock,1)}
              O(0,0,3,3,c.lit);
            });
          }else{
            P('M0 0 L-11 -28 L1 -60 L12 -29Z',G(-61,0,c.line,c.rock,c.night),c.night,1.9);
            P('M1 -55 L-1 -30 L6 -22Z',c.lit);
          }
        });
      }
    }));
    const hanging=Array.from({length:3},(_,j)=>layer(112,236,()=>{
      pen.translate(56,6);pen.lineCap='round';
      const h=112+j*32;
      if(i!==2){
        P('M-1 -7 Q19 33 -4 71 Q-26 97 0 '+h,null,c.night,3);
        for(let k=0;k<10;k++){
          const y=8+k*10;
          joint(10*Math.sin(y*.043)-4,y,R(-.3,.4),k%2?1:-1,1,()=>{
            P('M0 0 Q20 1 24 19 Q4 15 0 0Z',G(0,19,c.night,c.rock),c.night,1.4);
            P('M1 1 Q10 5 17 13',null,c.edge,1);
          });
        }
      }else{
        for(let j=0;j<=h/10;j++){
          O(0,j*10,j%2?2:5,8,null,c.night,4);
          O(0,j*10,j%2?2:5,8,null,c.edge,1);
        }
      }
      joint(0,h,0,1,1,()=>{
        H(0,10,45,c.line+'a0');
        if(i===0){
          P('M0 -10 C-17 1 -4 10 -18 16 Q-8 12 0 20 Q8 12 18 16 Q12 2 0 -10Z',G(-8,21,c.rock,c.edge,c.lit),c.night,1.5);
          for(let k=-1;k<=1;k++){O(6*k,17,1.6,4,c.lit)}
        }else if(i===1){
          O(0,10,15,19,G(-10,30,c.rock,'#ffd29a','#ff9d86',c.rock),c.night,2);
          O(0,10,8,18,null,c.rock+'91',1.5);
          P('M-10 -7 H10 M-10 28 H10 M0 29 V45',null,c.night,3);
          S(0,9,2.3,c.lit);
        }else{
          P('M0 -10 L18 7 L0 39 L-18 7Z',c.rock,c.night,3);
          P('M0 -5 L12 8 L0 31 L-12 8Z',G(-5,31,c.lit,c.line,c.edge),c.line,1);
          S(0,10,3,'#fffdda');
        }
      });
    }));
    const plants=[],air=[];
    for(let x=-59,j=0;x<3810;x+=R(83,213),j++)plants.push([x,j%6,R(.55,1.22)]);
    for(let j=0;j<95;j++)air.push([R(0,1390),R(0,685),R(.34,1),R(0,TAU)]);
    const mote=layer(42,42,()=>{H(21,21,21,c.line+'d4');O(21,21,2.7,2.7,c.lit)});
    // The individual drifting particles still rotate independently, but
    // their contours and the screen-edge glow only have to be painted once.
    const petal=layer(48,48,()=>{
      pen.translate(24,24);pen.scale(2,2);
      if(i===1)P('M-6 0 Q-3 -5 4 -3 L3 -1 L6 1 Q1 5 -6 0Z','#ffe3eb','#bc688d',.7);
      else P('M-1 -5 L2 0 L0 6 L-2 1Z','#ffcb71');
    });
    const light=layer(192,192,()=>H(96,96,96,c.flash+'90'));
    return {c,index:i,ledge,ruins,markers,clumps,hanging,plants,air,mote,petal,light};
  }
  function prepareLand(images=sources){
    sources=images;terrain.clear();
    // Nine regions share just three sets of geometry. Only the visible
    // theme is kept on small devices. No level or visit-specific cache.
    if(!lightweightArt())for(let i=0;i<3;i++)terrain.set(i,build(i))
  }
  function battleLand(a){

    const level=a.level,i=[0,1,2,0,0,2,0,1,1][level]??-1,t=a.time,p=a.player,cam=a.cam||0;
    if(i<0)return scenery(t,sources[0]);
    let L=terrain.get(i);
    if(!current(L?.ledge)){
      if(lightweightArt())terrain.clear();
      terrain.set(i,L=build(i))
    }
    const c=L.c;
    const px=p.x-cam,look=px-640,lift=clamp((620-p.y)/330,0,1);
    const far=cam*.063+look*.035+38,mid=cam*.51+look*.08+106;
    const near=cam*.87+look*.132,front=cam*.94+look*.16;
    let tr=tracks.get(a);
    if(!tr||tr.t>t){
      tr={t,ground:p.grounded,land:-2,phase:-10,up:-2};tracks.set(a,tr);
    }
    if(tr.ground!==p.grounded){
      tr.ground=p.grounded;tr[p.grounded?'land':'up']=t;tr.contact=p.x;
    }
    if(a.boss?.phase===2&&tr.phase<0)tr.phase=t;
    tr.t=t;
    const anger=tr.phase<0?0:clamp((t-tr.phase)/1.1,0,1);
    pen.save();pen.imageSmoothingEnabled=true;
    box(0,620,1280,100,c.night);
    // Crop from the decoded source. Never rely on a canvas copy for clearing.
    const image=sources[level],slices=level<3?1:level<6?3:2;
    const row=level<3?0:level<6?level-3:level===8?1:0;
    const sx=(image.naturalWidth||image.width)/1512,sy=(image.naturalHeight||image.height)/(720*slices);
    pen.drawImage(image,far*sx,(720*row+10-lift*6)*sy,1280*sx,620*sy,0,0,1280,620);
    if(level>=3){
      const wash=['#2964b0','#016b91','#c03f24','#dbbe72','#708dd6','#df9556'][level-3];
      box(0,0,1280,620,G(0,620,wash+'22','#08173214','#07172d80'));
    }
    pen.save();pen.beginPath();pen.rect(0,0,1280,620);pen.clip();
    pen.globalAlpha=level>=3?.075:i===0?.19:.15;
    paint(L.ruins,-mid,310+lift*9);
    pen.globalAlpha=level>=3?.27:i===0?.56:.48;
    for(let z=0;z<3;z++){
      const x=[52,1150,2215][z]-near;
      if(x>-190&&x<1470)paint(L.markers[z],x-175,320+lift*12);
    }
    pen.globalAlpha=1;
    box(0,465,1280,155,G(465,620,c.tint+'00',c.tint+'42',c.tint+'98'));
    if(anger){
      pen.globalAlpha=anger;
      box(0,0,1280,620,G(0,620,c.angry+'9e',c.angry+'47',c.angry+'32',c.angry+'82'));
      pen.globalAlpha=anger*(.56+.15*Math.cos(t*2.3));
      paint(L.light,-380,88,760,760);paint(L.light,900,88,760,760);
      pen.globalAlpha=1;
    }
    for(let j=0;j<9;j++){
      const x=[86,210,1075,1260,1390,2210,2305,3100,3390][j]-near;
      if(x< -90||x>1370)continue;
      const s=.73+.22*Math.sin(j*2.22);
      joint(x,-9+lift*12,.05*Math.sin(t*1.13+j*3),s,s,()=>paint(L.hanging[j%3],-56,0));
    }
    // The local wind bends the nearest plants when the player runs past.
    const speed=clamp(p.vx/1100,-1,1),grounded=1-clamp(lift*3,0,1);
    for(const [u,k,s] of L.plants){
      const x=u-front;
      if(x< -104||x>1384)continue;
      const wake=clamp(1-Math.abs(x-px)/160,0,1)*grounded;
      const bend=.052*Math.sin(u+t*2)+speed*wake*.54;
      const h=s*(.60+.23*Math.cos(.004*u))*(1-.18*wake);
      pen.save();pen.translate(x,621);pen.transform(s,0,-bend,h,0,0);
      paint(L.clumps[k],-69,-87);pen.restore();
    }
    // Falling blossoms, suspended spores, or drifting cinders at different depths.
    for(const [x,y,s,j] of L.air){
      const u=x+Math.sin(j+t*s)*21-cam*(s*.69+.22)-look*s*.13+t*(i===1?21:7)*s;
      let tx=((u%1390)+1390)%1390-55;
      const drift=t+(tr.phase<0?0:(t-tr.phase)*anger*.17);
      let ty=((y+drift*s*[-14,32,-50][i])%685+685)%685-34;
      const dx=tx-px,dy=ty-p.y+36,wake=clamp(1-(dx*dx+dy*dy)/20250,0,1);
      tx+=wake*(.30*dx-24*speed);ty+=wake*(.36*dy+clamp(p.vy/60,-13,13));
      pen.globalAlpha=.48+.28*Math.sin(j+t*1.6)+wake*.14;
      if(s>.78&&i>0){
        joint(tx,ty,t*1.9+j,s,s,()=>paint(L.petal,-12,-12,24,24));
      }else{
        const size=(11+16*s)*(.92+.1*Math.cos(j+t));
        paint(L.mote,tx-size/2,ty-size/2,size,size);
      }
    }
    pen.restore();
    if(pen.gpu)box(0,620,1280,100,c.night);
    paint(L.ledge,-cam,620);
    // Short-lived light ripples at the actual takeoff and touchdown positions.
    const life=t-Math.max(tr.land,tr.up);
    if(life<.42){
      pen.save();
      const k=life/.42,x=tr.contact-cam;
      pen.globalAlpha=(1-k)*.76;
      O(x,620,14+63*k,3+7*k,null,c.lit,1.4);
      for(let j=0;j<8;j++)S(x+(j%2?-1:1)*(13+j*8)*k,618-19*Math.sin(k*Math.PI)*(.6+j*.085),1.55,c.lit);
      pen.restore();
    }
    pen.restore();
  }
  return {prepareLand,battleLand};
})();
