// Boss puppets for the glacier, drowned chapel and eclipsed citadel.
// Geometry that changes is articulated at runtime. Fine surface work is
// baked once per part in a private, deterministic paint pass.
const drawElder=(()=>{
  const frost='#92ebff',tide='#4bead6',fire='#ffc463',ivory='#fae9c1';
  const abyss='#040812',black='#080810',tau=2*Math.PI;
  const {cos,sin,abs,pow}=Math;
  const ink=(d,col)=>path(d,col);
  const penline=(d,col,w=1)=>path(d,null,col,w);
  const ramp=(x,y,x2,y2,...colors)=>{
    if(pen.gpu)return pen.gradient(y,y2,colors,x,x2);
    const g=pen.createLinearGradient(x,y,x2,y2);
    colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g;
  };
  function joint(x,y,angle,sx,sy,fn){
    pen.save();pen.translate(x,y);pen.rotate(angle);pen.scale(sx,sy);fn();pen.restore();
  }
  function pair(fn){for(const side of [-1,1])joint(0,0,0,side,1,()=>fn(side))}
  function trim(d,fn){pen.save();pen.clip(new Path2D(d));fn();pen.restore()}
  function ambience(x,y,w,h,c){
    joint(x,y,0,w,h,()=>halo(0,0,1,c));
  }
  function gem(x,y,rx,ry,c){
    joint(x,y,0,rx/6,ry/9,()=>{
      const shape='M0 -10L7 0L0 10L-7 0Z';
      path(shape,ramp(-7,0,6,2,'#3b1b0c','#dbac5c','#4a2a19','#ebc276'),black,1.5);
      ink('M0 -8L5 0L0 7L-5 0Z',black);
      ink('M0 -6L3 0L0 5L-3 0Z',c);ink('M0 -5L-2 0L0 -1Z',ivory);
    });
  }
  let seed=0;
  function rand(lo=0,hi=1){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return lo+(hi-lo)*seed/4294967296;
  }
  const cache=new Map();
  const finishPart={
    wolf:glacierFace,mitre:oceanCrown,helm:()=>guardSigil(false),crestBlue:()=>guardSigil(true),
    armor:imperialMail,bellFan:jadeReed,bellShell:resonator,dialFace:()=>almanac(true),
    starArm:()=>almanac(false),sunMask:obsidianFace,crest:sunrise,sickle:emberCorona
  };
  function bake(name,x,y,w,h,draw,grit=.81){
    if(current(cache.get(name)))return;
    seed=0x3e12ccd7;
    const c=layer(w*2,h*2,()=>{
      pen.scale(2,2);pen.translate(-x,-y);pen.lineJoin=pen.lineCap='round';draw();finishPart[name]?.();
    });
    c.at=[x,y,w,h];cache.set(name,c);
  }
  function stamp(name){const c=cache.get(name);pen.drawImage(c,...c.at)}
  function ageMetal(x,y,w,h,n){
    for(let i=0;i<n;i++){
      const u=rand(x,x+w),v=rand(y,y+h),z=rand(1,7);
      penline('M'+u+' '+v+'l'+z+' '+rand(-6,4),rand()<.62?'#03030aa0':'#efd8a749',rand(.32,1.1));
    }
  }
  function glowEye(x,y,r,c){
    halo(x,y,r,c+'af');
    glint(x,y,r*.081,'#fffced');
  }

  // ─── Rime wolf ───
  function hairs(shape,x,y,w,h,n,angle,sweep,length,brightness){
    trim(shape,()=>{
      for(let i=0;i<n;i++){
        const u=rand(x,x+w),v=rand(y,y+h);
        const a=angle+(v-y)*sweep/h+rand(-.22,.22),l=rand(.2,1.32)*length;
        const width=rand(.18,1.37),lift=rand(-.15,.15)*l;
        const c=rand()<brightness?'#acdbff54':rand()<.5?'#010514b2':'#050b19ad';
        joint(u,v,a,1,1,()=>ink('M0 0Q'+(l*.44)+' '+(lift-width)+' '+l+' 0Q'+(l*.62)+' '+(lift+width)+' 0 0',c));
      }
    });
  }
  function wolfRuff(){
    const outline='M-8 -64C31 -94 82 -80 120 -52L100 -51L141 -15L121 -19L148 11L119 4L137 42L104 27L124 62L93 51L101 86L72 67L78 101L48 83L39 112L23 99L0 117L-9 86Z';
    path(outline,grad(-72,109,'#53728f','#20314c','#0e192b','#050b12','#03050a'),abyss,2.6);
    trim(outline,()=>{
      for(let i=0;i<60;i++){
        const theta=rand(-.5,1.36),l=rand(60,147),w=rand(5,28);
        joint(rand(0,22),rand(-28,20),theta,1,1,()=>{
          const wedge='M0 0Q'+(l*.55)+' '+(-w)+' '+l+' '+rand(-22,14)+'L'+(l*.61)+' 7L0 11Z';
          ink(wedge,ramp(0,0,l,4,'#040610','#102035',rand()<.34?'#365876':'#0d1929',rand()<.25?'#80a6bb':'#182336'));
        });
      }
    });
    hairs(outline,0,-85,146,204,1190,-.45,1.7,22,.28);
    penline('M72 -68L106 -57L91 -59M103 -36L134 -17L118 -22M104 -19L143 7L112 0 M103 27L119 58L103 44','#8da7bfab',1.3);
  }
  function wolfFace(){
    pair(()=>{
      // Swept ears and the dark mask surrounding each eye.
      const ear='M30 -48Q52 -90 85 -111L80 -97L85 -100L81 -59L69 -20L43 -13Z';
      path(ear,grad(-113,-18,'#8093a9','#334259','#0c111f','#051019'),abyss,2.8);
      ink('M40 -47L77 -99Q77 -73 70 -61L74 -64L60 -26Z',grad(-98,-26,'#04080f','#171321','#372632','#080b13'));
      hairs(ear,35,-105,52,63,198,-1.36,-.2,18,.25);
      penline('M45 -58L80 -103L67 -81L80 -96L77 -74','#bedbf283',1.5);
      const cheek='M-1 -66Q26 -82 55 -61L63 -70L82 -36L103 -27L84 -26L118 0L93 -2L113 28L86 17L93 44L76 35L70 54L45 74L12 53L-3 0Z';
      ink(cheek,ramp(11,-38,89,36,'#0b131c','#182a41','#091727','#223956','#080f1f'));
      for(let j=0;j<15;j++){
        const v=rand(-31,10);
        const d='M29 '+v+'Q61 '+(v-12)+' 105 '+(v+rand(1,37))+'L67 '+(v+rand(5,27))+'Z';
        ink(d,j%3?'#10223c9e':'#5e789566');
      }
      hairs(cheek,7,-67,115,136,1056,-.52,1.95,20,.37);
    });
    const mid='M-61 -25L-38 -64L-49 -79L-16 -70L-10 -90L0 -81L24 -90L17 -78L42 -79L36 -61L61 -31L48 17L30 38L0 39L-46 30Z';
    ink(mid,ramp(-44,-34,29,-19,'#070f21','#213451','#5d7384','#1d304a','#111e30'));
    hairs(mid,-50,-82,107,129,580,-1.52,0,18,.25);
    pair(()=>{
      const eye='M8 -14Q38 -34 70 -35L51 -24L73 -25L59 -16L65 -5L48 -8L29 0L12 0Z';
      ink(eye,'#02050b');
      const brow='M3 -15Q17 -44 48 -53L38 -42L69 -54L58 -43L92 -45Q64 -27 31 -18L12 -8Z';
      ink(brow,grad(-52,-11,'#465c6f','#152139','#405a70','#101728'));
      hairs(brow,5,-50,86,44,253,-.52,.17,17,.54);
      penline('M11 -10Q36 -25 56 -27L75 -36','#a9d8f18f',1.15);
      ink('M18 -9L53 -22Q40 1 18 -9Z','#154875');
      ink('M15 1L49 -9L61 -4L48 -3L35 3L47 2L34 18L28 40Z',grad(-8,39,'#263e55','#101e2e','#344459'));
      penline('M38 -3L56 -12M52 -18L62 -24 M38 23L50 8','#b4ccdf86',1);
    });
    // Heavy muzzle, upper lip, lips pulled back from the canines.
    const muzzle='M0 -14C21 -11 21 3 31 8Q43 14 60 3L53 32Q37 25 22 41L0 42L-22 41Q-42 25 -53 32L-60 3Q-43 14 -31 8C-21 3 -21 -11 0 -14Z';
    ink(muzzle,grad(-18,39,'#2b3f54','#647f94','#2d414f','#0b101a'));
    pair(()=>{
      const lip='M1 21Q16 -4 38 7L53 1L45 15L61 6L56 23L42 18L35 28L24 33L3 34Z';
      ink(lip,ramp(3,21,56,9,'#243649','#9aaab6','#546779','#191f2b'));
      hairs(lip,1,-2,65,41,209,.14,.24,12,.59);
      for(let i=0;i<18;i++)oval(rand(21,39),rand(12,21),rand(.4,1.3),.62,'#132131c5');
      ink('M0 39Q21 32 36 22L57 19L43 26L35 31L11 44Z','#060911');
    });
    const nose='M-23 7Q-25 0 -16 -3L-1 -5L16 -3Q25 0 23 7L17 18L0 27L-17 18Z';
    ink(nose,grad(-5,26,'#798ea2','#243343','#0b1421','#010509'));
    pair(()=>{
      ink('M6 14C14 -2 23 3 18 11L14 16L16 9Q12 8 6 14Z','#010307');
      penline('M6 16L13 8L19 7M16 17L10 20','#7893a57a',1);
    });
    penline('M-15 0L-2 -2L11 -1M0 26V35','#a2c3d55a',1.4);
    pair(()=>{
      for(let i=0;i<5;i++){
        joint(10+9*i,36-i*3,.13-i*.11,i===2?1:.49,i===2?1:.34+.046*i,()=>{
          const fang='M-7 0Q-1 -5 8 0Q9 20 0 37Q-3 10 -7 0Z';
          path(fang,ramp(-7,1,8,7,'#483f3b','#dfd2af','#d8effa','#5b6b76'),abyss,1.8);
          penline('M-2 1Q2 9 0 25','#6559549c',1.2);
        });
      }
    });
  }
  function mandible(){
    path('M-63 -3L-53 28L-37 74L-24 65L-14 86L3 73L10 82L22 62L37 74L56 32L64 -4Z',
      grad(0,86,'#0b0c13','#273549','#07101c','#101c2a'),abyss,2);
    ink('M-54 -14Q-49 48 -12 55H12Q49 48 54 -14Z',grad(-1,52,'#020206','#13060c','#622436'));
    ink('M-23 41Q-16 29 0 33Q16 29 23 41L11 52H-11Z',grad(31,54,'#45131d','#a64e59','#411826'));
    pair(()=>{
      for(let i=0;i<5;i++){
        joint(8+i*8,53-i*i*1.29,-.16*i,.86,i===3?1:.55,()=>{
          path('M-4 0Q-6 -7 0 -19L5 -2Z',grad(-16,1,ivory,'#997763'),abyss,1.4);
        });
      }
      penline('M47 34L33 62L30 55L14 74','#7894aa8c',1.3);
    });
  }
  function iceBlade(){
    const d='M-21 2L-19 -46L-7 -71L1 -108L9 -68L19 -48L14 -27L24 -8L3 7Z';
    path(d,grad(-108,0,'#f5ffff','#90dcff','#3481b0','#153d68','#071d32'),'#071b2d',2);
    ink('M-15 -48L-7 -68L0 -97L-4 -48L3 -11L-12 -32Z','#c9ffff9b');
    ink('M1 -95L8 -67L15 -47L8 -38L1 -53Z','#2378ac');
    ink('M-5 -44L7 -35L0 -20L13 -35L10 -10L-5 4Z','#09305890');
    penline('M-19 -46L-7 -71L1 -107L-1 -54L9 -36L6 -21 M-20 -28L-8 -44L-13 -17','#ceffffcb',1.5);
    penline('M1 -99L8 -69L17 -47L15 -33M-8 -61L1 -49L13 -48','#b0ebff9e',1.1);
    trim(d,()=>ageMetal(-15,-93,31,70,62));
  }
  function wolf(t,face,q,p){
    const sway=sin(t*2.4),spirit=p?1.19:.96;
    ambience(0,0,p?252:164,116,'#020c1cce');
    pair(side=>{
      if(p){
        for(let j=0;j<6;j++){
          const a=.79+j*.298+.026*sin(t*2+j)-.08*q;
          const z=[1.12,1.46,1.33,1.16,.94,.76][j];
          joint(82+4*j,-40+19*j,a,1.26,z,()=>stamp('quill'));
        }
        joint(29,-34,.39-.046*q,.97,1.07,()=>stamp('quill'));
      }else for(let j=0;j<2;j++)joint(60,-20+j*36,1.02+j*.37,.83,.88-j*.13,()=>stamp('quill'));
      joint(1,1,.04*sway*side-.08*q,spirit,spirit,()=>stamp('ruff'));
    });
    joint(face*(3+q*4),sway*2-q*4,sway*.023,spirit,spirit,()=>{
      joint(0,16+12*q+sin(t*5)*2,0,1,1,()=>stamp('jaw'));
      stamp('wolf');
      pair(()=>{
        const c=p?'#87fcff':frost;
        halo(33,-11,21+13*q,'#1ab9ff91');
        ink('M19 -9L48 -19Q37 -3 19 -9Z',c);
        ink('M32 -13L36 -15L33 -8Z',abyss);
        glint(36,-13,1.85+q,'#ffffff');
        if(p)penline('M42 -12Q68 -10 86 -25','#6affffaf',1.55);
      });
      if(p){
        joint(0,-44,0,.86,.59,()=>stamp('quill'));
        gem(0,-43,8,17,frost);glowEye(0,-43,25+q*12,frost);
      }
      if(q>.07){
        pen.save();pen.globalAlpha*=q*.54;
        for(let j=0;j<6;j++)ambience(sin(t*4+j)*14,50+7*j,16+j*3,19,'#9fdcff99');
        pen.restore();
      }
    });
  }

  // ─── Priest of the drowned bell ───
  function coral(){
    function branch(x,y,r,w,h,n){
      joint(x,y,r,1,1,()=>{
        const d='M'+(-w)+' 2Q'+(-w*1.3)+' '+(-h*.56)+' '+(-w*.51)+' '+(-h)+'L'+(w*.62)+' '+(-h)+'L'+w+' 2Z';
        ink(d,ramp(-w,0,w,0,'#1a141f','#8c4236','#c98562','#4e241e','#14151c'));
        for(let j=0;j<5;j++)oval(rand(-w*.68,w*.7),-rand(.1,.92)*h,w*rand(.06,.22),w*.24,'#1d121498');
        if(n>0){
          branch(0,-h+.9,rand(-.35,.23),w*.71,h*.79,n-1);
          branch(0,-h*.58,rand(.38,.97)*(n%2?-1:1),w*.58,h*.77,n-1);
        }else oval(0,-h,w*.66,w*.84,'#cf9270');
      });
    }
    branch(21,6,.48,6.1,32,3);
    branch(2,3,-.12,4.85,30,3);
    branch(44,4,.86,4.1,25,2);
  }
  function mitre(){
    pair(()=>{
      const hood='M-2 -82Q36 -85 61 -38L73 -12L92 3L65 5L85 24L50 30L46 70L31 52L7 110L-2 96Z';
      path(hood,ramp(0,-29,75,17,'#451c3d','#1c1635','#0b1220','#131326','#132e3e'),abyss,3.5);
      for(let i=0;i<5;i++){
        joint(40+9*i,-12+10*i,.31+.22*i,.6,1,()=>{
          path('M-4 0L21 -34L22 14L31 17L5 32Z',grad(-31,32,'#795c42','#255353','#112634','#05111c'),abyss,2.8);
          penline('M1 -2L19 -30L18 -4','#be9464',2);
        });
      }
      penline('M21 -71L44 -43L54 -18L57 -27L72 -6L61 -4M35 48L15 77','#aa8556',2.1);
    });
    const face='M-51 -24Q-47 -69 0 -65Q47 -69 51 -24Q50 25 27 39L0 68L-27 39Q-50 25 -51 -24Z';
    path(face,grad(-65,50,'#569696','#23535c','#0c363e','#0b192b','#1c1737'),abyss,2.7);
    trim(face,()=>{
      for(let j=0;j<360;j++){
        const x=rand(-57,57),y=rand(-60,49);
        oval(x,y,rand(.5,2.1),rand(.65,3.5),j%3?'#02132166':'#76c8bd46');
      }
    });
    pair(()=>{
      for(let j=0;j<5;j++){
        joint(4+j*1.8,-30-j*4,-.35,.91,.77,()=>{
          penline('M-2 1Q17 8 37 -10','#062031dc',2.4);
          penline('M-2 2Q19 11 33 -5','#86c6b788',1.1);
        });
      }
      ink('M3 -21Q21 -13 52 -34L43 -17L54 -12L40 -3L24 2L6 -3Z','#02060d');
      ink('M4 -25Q29 -22 63 -48L53 -28L33 -18L14 -13Z',grad(-44,-15,'#437b7e','#133645','#418f89'));
      penline('M6 -19L20 -19L46 -29L53 -34 M10 -1L28 4L49 -5','#a3e2c8ad',1.6);
      for(let j=0;j<4;j++){
        const x=11+j*7;
        penline('M'+x+' 2q-6 18 4 28','#0b1b28',3.4);
        penline('M'+x+' 2q-2 15 4 25','#71ac9b77',1.4);
      }
    });
    const crown='M-60 -41L-86 -76L-48 -65L-58 -94L-23 -68L-10 -83L0 -118L10 -83L23 -68L58 -94L48 -65L86 -76L60 -41L33 -43L0 -26L-33 -43Z';
    path(crown,grad(-116,-28,'#c1a469','#43301c','#99804d','#49311a','#161c24'),abyss,3.4);
    trim(crown,()=>ageMetal(-83,-113,168,90,182));
    pair(()=>{
      ink('M5 -82L23 -55L49 -82L39 -53L71 -65L53 -46L30 -50L6 -34Z','#152e36');
      penline('M11 -43L31 -56L48 -52L61 -59','#b8995e',1.5);
      gem(38,-57,5,8,tide);
    });
    ink('M-21 -57L0 -90L21 -57L0 -32Z','#070f17');
  }
  function seaEye(x,y,r,ratio,c,offset,q){
    joint(x,y,0,r,ratio*r,()=>{
      path('M-17 0Q-2 -14 17 -4Q7 15 -17 0Z',grad(-9,7,'#b7521d','#ffe78f','#ee6525'),'#190d10',1.45);
      oval(offset,-1,7,7,c);oval(offset,-1,2.6,8,'#180708');oval(offset+2,-3,1.1,1.2,ivory);
      halo(0,0,16+9*q,'#ff763742');
    });
  }
  function mantle(){
    path('M-35 -19L-53 25L-44 59L-15 85L0 104L16 83L48 54L54 22L35 -19Z',
      grad(-16,99,'#112834','#162239','#161128','#06131d'),abyss,2.7);
    pair(()=>{
      penline('M41 16L45 39L23 63L9 83L5 72','#91794e',2.5);
      for(let i=0;i<6;i++)oval(44-5*i,40+i*5,2.1,2.1,i%2?'#9c835e':'#376467');
    });
    gem(0,78,9,16,tide);
  }
  function gills(){
    pair(()=>{
      const rim='M0 -5Q16 7 47 -6L56 -1L49 0L54 13L42 8L42 18L33 10L28 21L23 12L17 24L10 17L0 31Z';
      ink(rim,grad(-5,29,'#0a121f','#21515c','#143140','#0a1323'));
      trim(rim,()=>ageMetal(-7,-6,66,35,180));
      penline('M6 3L16 6L33 3L44 0L49 5L41 4L37 8M11 12L16 17L20 9L26 14L31 7','#6ba093bf',1.3);
      penline('M4 1L16 4L42 -3L51 2','#bf8051',1.7);
      ink('M8 -1L16 5L35 0L27 5L16 8L10 6Z','#07121f');
    });
  }
  // Sample an arm along a moving cubic centreline. Each colour band follows
  // its local normal, which also keeps the suction cups on the inside edge.
  function tentacle(t,x,y,a,b,c,d,h,v,r,phase){
    const n=24,points=[],bend=sin(t*2.5+phase),wave=cos(t*2.5+phase);
    b+=bend*10;c+=wave*11;d-=bend*12;h+=7*bend;v+=9*wave;
    for(let j=0;j<=n;j++){
      const u=j/n,k=1-u;
      const xx=k*k*k*x+3*k*k*u*a+3*k*u*u*c+u*u*u*h;
      const yy=k*k*k*y+3*k*k*u*b+3*k*u*u*d+u*u*u*v;
      const dx=k*k*(a-x)+2*k*u*(c-a)+u*u*(h-c);
      const dy=k*k*(b-y)+2*k*u*(d-b)+u*u*(v-d);
      const size=(r*pow(k,.8)+.41)/(Math.hypot(dx,dy)||1);
      points.push({x:xx,y:yy,u:-dy*size,v:dx*size});
    }
    if(pen.gpu)return pen.tentacle(points);
    function band(low,high,color){
      pen.beginPath();
      for(let j=0;j<=n;j++){const z=points[j];pen.lineTo(z.x+z.u*low,z.y+z.v*low)}
      for(let j=n;j>=0;j--){const z=points[j];pen.lineTo(z.x+z.u*high,z.y+z.v*high)}
      pen.fillStyle=color;pen.fill();
    }
    band(-1.07,1.07,'#030b13');band(-.89,.91,'#142a38');
    band(-.91,-.12,'#1b4957');band(-.74,-.41,'#377079');
    band(-.69,-.60,'#9fc9b49e');band(.23,.74,'#593448');
    for(let j=3;j<23;j+=2){
      const z=points[j],size=Math.hypot(z.u,z.v);
      const x=z.x+.54*z.u,y=z.y+.54*z.v;
      oval(x,y,size*.29,size*.25,'#0b1321','#ae827a',size*.091);
      oval(x+size*.12,y-size*.09,size*.081,size*.046,'#e9b784');
      oval(z.x-.35*z.u,z.y-.35*z.v,size*.12,size*.09,'#70a4a58a');
    }
  }
  function priest(t,face,q,p){
    const rise=2*sin(t*2.7)-3*q;
    ambience(0,0,p?231:145,127,'#06071de0');
    if(p)pair(s=>{
      tentacle(t,27,43,137,120,283,-42,184,-95,24,s*2);
      tentacle(t,34,-13,196,-9,106,-146,211,-110,17,s*.8);
      tentacle(t,52,47,98,136,199,128,212,52,17,s*.6);
      joint(65,-8,.54+.043*sin(t*2.3+s),1.3,1.41,()=>stamp('coral'));
    });
    const z=p?1.21:.96;
    joint(0,rise,0,z,z,()=>{
      stamp('mantle');
      pair(s=>{
        tentacle(t,27,34,144,138,179,15,111,-9,17,s*.85);
        tentacle(t,49,41,170,40,111,-88,163,-47,13,s*1.25);
        joint(23,-34,.12+.08*sin(t*2+s),1,.96,()=>stamp('coral'));
      });
      stamp('mitre');
      pair(s=>{
        joint(24,-10,-.29,1,1,()=>seaEye(0,0,.86,.83,'#ffc96b',s*face*2,q));
        tentacle(t,35,9,99,36,68,120,118,74,13,2+s);
        tentacle(t,20,12,22,72,95,54,72,98,14,-s*.76);
        tentacle(t,6,20,6,54,57,97,22,116,11,1.64*s);
      });
      stamp('gills');
      if(p){
        seaEye(0,-57,1.04,1.51,'#54e1d7',face*2,q);
        halo(0,-58,28,'#29fff846');
      }else gem(0,-58,9,18,tide);
      gem(0,8,6,12,tide);glowEye(0,8,20+q*15,tide);
    });
  }

  // ─── The faceless regent ───
  function feather(len,width,burnt){
    const w=width,l=len;
    const d='M1 0C'+(l*.22)+' '+(-w)+' '+(l*.6)+' '+(-w*1.28)+' '+l+' '+(-w*.11)+'L'+(l*.77)+' '+(w*.39)+'L'+(l*.75)+' 0L'+(l*.67)+' '+(w*.62)+'L'+(l*.4)+' '+w+'L'+(l*.32)+' '+(w*.61)+'L'+(l*.25)+' '+(w*.89)+'Z';
    path(d,grad(-w,w,burnt?'#987544':'#545058','#343039','#111019','#060812'),black,1.73);
    trim(d,()=>{
      for(let i=0;i<57;i++){
        const u=rand(.06,.96),sign=i%2?1:-1;
        const x=l*u,y=-w*sin(u*3.42)*.13;
        penline('M'+x+' '+y+'l'+(l*rand(.045,.18))+' '+sign*w*rand(.46,1),i%3?'#00000d73':burnt?'#dfb46976':'#90838264',rand(.35,1.5));
      }
    });
    penline('M1 0Q'+(l*.46)+' '+(-w*.4)+' '+(l*.966)+' '+(-w*.14),burnt?'#d0a35e':'#675339',1.1);
    if(burnt)penline('M'+l+' '+(-w*.1)+'l'+(-l*.17)+' '+(-w*.31),'#ffc960b3',1.72);
  }
  function wing(){
    const contour='M3 24Q31 -39 62 -45L105 -56L165 -93L137 -55L160 -60L129 -33L140 -31L99 7L60 22L48 34L18 50Z';
    path(contour,grad(-93,48,'#594e40','#18121b','#0d0a14','#07070e'),black,2);
    for(let j=0;j<9;j++){
      joint(35,1,.65-.159*j,1,1,()=>feather(49+j*13,18,j===8||j===5));
    }
    for(let j=0;j<8;j++){
      joint(15,-1,.63-.165*j,1,1,()=>feather(36+j*12,13,j===6||j===3));
    }
    for(let j=0;j<6;j++)joint(0,3,.62-j*.204,1,1,()=>feather(30+j*12,13,j===1));
    const bone='M0 1L32 -36L67 -51L62 -38L108 -59L100 -43L145 -71L125 -49L87 -28L95 -38L49 -20L55 -32L31 -22Z';
    ink(bone,grad(-64,11,'#dcb870','#483121','#957648','#2e221b'));
    trim(bone,()=>ageMetal(0,-67,132,72,104));
    penline('M7 -8L36 -36L61 -44M66 -38L103 -55M108 -47L133 -59','#f0d28d',1.21);
  }
  function sunsteel(){
    for(let i=0;i<6;i++){
      const len=110+17*i;
      joint(0,0,.075*i,1,1,()=>{
        const d='M0 -13L'+(len*.58)+' -19L'+(len*.49)+' -13L'+len+' 0L'+(len*.62)+' 11L'+(len*.69)+' 15L39 18Z';
        path(d,grad(-18,18,'#f6ca73','#ab6926','#52301a','#0a0a13','#67411f'),black,2.6);
        trim(d,()=>{
          ink('M-3 -10L'+(len*.6)+' -9L'+(len*.88)+' 0L'+(len*.59)+' 6L'+(len*.55)+' 2L0 12Z','#21171a');
          penline('M15 5L'+(len*.58)+' -2L'+len+' 0','#efb858',1.7);
          ageMetal(20,-17,len-25,38,164);
        });
        gem(len*.57,-2,5,10,fire);
      });
    }
  }
  function ecliptic(){
    oval(0,0,81,81,'#0a090e','#4a2f18',5);
    const metal=ramp(-58,-70,69,76,'#75502a','#d0a25e','#fff5bb','#8d5a29','#b69a61');
    for(let i=0;i<13;i++){
      pen.save();pen.rotate(i*tau/13);
      const length=i%3===1?88:i%3===2?84:85;
      pen.beginPath();pen.arc(0,0,length,.022,.429);
      pen.strokeStyle=metal;pen.lineWidth=i%2===0?5.1:3.4;pen.stroke();
      pen.beginPath();pen.arc(0,0,76,.053,.39);pen.strokeStyle='#f9d48e';pen.lineWidth=1.45;pen.stroke();
      lineMark(17,i%4===1?12:5);
      for(let j=1;j<6;j++){
        pen.rotate(.075);lineMark(7,2);
      }
      pen.restore();
    }
    function lineMark(off,w){
      ink('M'+(75+off-w)+' -1.4L'+(75+off+w)+' 0L'+(75+off-w)+' 1.4Z',metal);
    }
  }
  function armor(){
    path('M-39 -49L-61 -11L-70 36L-53 54L-55 78L-27 70L-19 98L0 117L22 91L36 74L52 82L55 55L70 32L59 -21L30 -47Z',
      grad(-49,114,'#4b3a29','#0b0a12','#15121f','#060611'),black,3.5);
    pair(()=>{
      const chest='M0 20L32 9L38 -17L50 4L77 -2L60 33L36 53L17 75L0 103Z';
      path(chest,ramp(0,16,55,41,'#463627','#15141e','#312a23','#0b0911','#211d1c'),black,2);
      trim(chest,()=>ageMetal(0,0,73,97,183));
      for(let j=0;j<3;j++){
        joint(5,17+j*15,0,1-.14*j,1,()=>{
          const band='M0 14L16 3L39 -3L50 -14L41 6L24 15L15 31Z';
          path(band,grad(-11,31,'#805928','#3e301f','#0a0a13','#08070b'),black,1.7);
          penline('M3 13L18 4L38 -1L48 -11M8 15L13 16L27 7','#b69356',1.36);
        });
      }
      const shoulder='M24 -6L44 -42L58 -30L83 -37L77 -27L99 -30L84 -14L108 9L90 6L98 31L76 19L72 43L58 23L44 18Z';
      path(shoulder,grad(-39,40,'#b29560','#433426','#13111a','#0b0b13','#302421'),black,2.73);
      trim(shoulder,()=>ageMetal(24,-42,84,86,211));
      ink('M46 -33L60 -20L82 -31L63 -7L90 -13L72 -1L80 15L65 8L66 24L45 8Z',grad(-30,21,'#1e1c21','#090810','#29211e'));
      penline('M31 -4L45 -36L54 -21L73 -30L60 -13M60 3L70 9L63 14L70 29M79 -10L96 3L86 0','#d2a564',1.7);
      gem(60,-6,5,10,fire);
      penline('M36 50L35 64L18 74L9 96','#b48641',2.1);
    });
    path('M-34 -7L0 11L34 -7L20 21L0 55L-20 21Z',grad(-7,58,'#be975a','#705124','#47301b','#150e0d'),black,2.7);
    oval(0,19,14,14,'#04030a','#d19843',1.82);
    oval(0,19,11,11,'#0c080c','#ffcb74',1.1);
    ink('M-2 3L0 -7L3 3L0 13Z',ivory);
    gem(0,77,6,15,fire);
  }
  function helm(){
    const crest='M0 -111L14 -74L34 -96L31 -64L60 -79L43 -36L30 -10L0 21L-30 -10L-43 -36L-60 -79L-31 -64L-34 -96L-14 -74Z';
    path(crest,grad(-111,9,'#e7bd75','#966730','#342319','#18151b','#03040a'),black,3.3);
    trim(crest,()=>ageMetal(-57,-110,118,122,266));
    const shell='M-40 -40Q-37 -68 0 -73Q38 -67 40 -40L33 -15L17 -3L0 18L-17 -3L-33 -15Z';
    path(shell,ramp(-37,-23,36,-47,'#604726','#24222b','#887451','#49341d','#09070e'),black,2.4);
    trim(shell,()=>ageMetal(-44,-71,90,85,222));
    pair(()=>{
      ink('M2 -96L12 -63L28 -82L21 -53L49 -70L34 -38L16 -25L14 -13L2 8Z','#13111a');
      ink('M5 -73L15 -49L23 -68L20 -41L35 -50L19 -21L13 -24L0 -9Z',
        grad(-74,-16,'#ffdb86','#936434','#3d301d','#170f0e'));
      penline('M4 -79L14 -59L27 -83L24 -54L46 -65L33 -42M5 -70L8 -51L17 -43','#ffd47b',1.42);
    });
    const hollow='M0 -51L10 -40L27 -43L23 -21L0 8L-23 -21L-27 -43L-10 -40Z';
    path(hollow,grad(-49,9,'#0e0a10','#010108','#000006','#0f0c11'),'#a7793d',1.6);
    pair(()=>{
      penline('M1 -49L10 -37L24 -40M26 -35L20 -22L4 1','#f4c36a9c',1.6);
      ink('M27 -28L35 -40L39 -21L34 -25L27 -8L13 1Z',grad(-41,2,'#d8af62','#3d2918','#241717'));
    });
    gem(0,-67,4.85,14,fire);
  }
  function seraph(t,face,q,p){
    const beat=sin(t*2.95),tilt=.01*cos(t*2.1),k=p?1.22:.95;
    const z=p?1.22:.85;
    ambience(0,-9,p?263:181,p?157:115,'#1c1012e9');
    halo(0,-18,138*z,'#ff9b3c87');
    joint(0,-21,t*.145,z,z,()=>stamp('halo'));
    pair(side=>{
      if(p)joint(20,-2,.24+.063*sin(t*3.1+.9),1.14,1,()=>stamp('solar'));
      joint(19,-8,(p?.39:.54)+.085*cos(t*2.95)+.07*q,p?1.27:.78,p?.98:.76,()=>stamp('wing'));
      joint(17,-7,(p?-.079:0)+.06*beat-.024*q,p?1.37:.89,p?1.14:.89,()=>stamp('wing'));
      for(let j=0;j<(p?7:3);j++){
        const a=t*.39+j*.9+side*.42;
        const r=(p?170:127)+24*sin(a*1.7);
        joint(r*cos(a),r*.65*sin(a),a+.465,1,1,()=>{
          ink('M-4 6L0 -9L4 1L0 4Z',grad(-9,6,'#ffdf8e','#955c22','#21180f'));
        });
      }
    });
    joint(0,3*sin(t*2.9)-2*q,tilt,k,k,()=>{
      stamp('armor');
      joint(2*face,2*q,-.03*face,1,1,()=>stamp('helm'));
      glowEye(0,18,19+q*28,fire);
      if(p){
        pair(()=>{
          halo(17,-27,13,'#ff5d145e');
          penline('M6 -26L22 -31','#ffc96d',1.7);
          penline('M21 -19L13 -7L19 12','#fa952c9e',1.1);
        });
      }
    });
  }
  // The three pieces of the broken sun use the same etched-brass palette as the
  // citadel. Paint at double resolution once, then move only their joints.
  const brass=(a,b)=>ramp(a,0,b,7,'#49231d','#b17738','#ffecaf','#a35a23','#723920','#ffda82','#69341b');
  const jade='#7bfce1',azur='#92e5ff',ember='#ffb147',enamel='#06101d',rim='#ffdd86';
  function etched(d,fill,x,y,w,h,n=80){
    path(d,fill,black,3.3);
    trim(d,()=>ageMetal(x,y,w,h,n));
    penline(d,'#f6c572ac',1.08);
  }
  function annulus(r,stroke,width){
    oval(0,0,r,r,null,stroke,width)
  }
  function huan(r,n,col){
    annulus(r,black,8);annulus(r,ramp(-r,-r,r,r,ivory,'#7d4726',rim,'#4f2819',ivory),5.4);
    annulus(r-1,enamel,2.2);annulus(r-6,col,1);
    for(let i=0;i<n;i++)joint(0,0,tau*i/n,1,1,()=>{
      if(i%4===0)gem(0,-r,4.4,7,col);
      else penline('M0 -'+(r+1)+'v'+(i%2?4:7),i%2?rim:ivory,1.3);
    });
  }
  // A suspended temple bell, hinged kingfisher feathers and jade wind chimes.
  function bellFan(){
    const vane='M0 2 C34 -38 92 -16 169 -53 Q154 -26 127 -18 L142 -18 Q119 -4 92 -3 L105 0 Q64 17 0 8Z';
    etched(vane,grad(-42,12,'#abf2be','#2b987d','#0d594e','#091b2d'),0,-53,170,68,104);
    trim(vane,()=>{
      for(let j=15;j<151;j+=5){
        const y=2-j*j*.00183;
        penline('M'+j+' '+y+'l19 -14m-17 15l7 7',j%2?'#73ffcd66':'#04142295',1.35);
      }
    });
    path('M4 3 Q109 -9 164 -49 Q112 -2 4 6Z',brass(4,161),black,1.4);
    path('M77 -6 Q103 -35 138 -33 Q109 -10 77 -6Z','#0a303d',rim,1.2);
    path('M88 -10 Q107 -26 124 -28 Q106 -13 88 -10Z','#5ee9be');
    glint(107,-20,1.7,ivory);
    path('M3 3 Q26 -26 69 -22 Q56 -13 52 -5 Q39 7 3 3Z',brass(2,65),black,2);
    path('M8 1 Q37 -18 60 -19 L39 -5Z','#0c4142');
  }
  function bellShell(){
    const shell='M0 -71 Q-39 -68 -45 -35 Q-45 7 -65 26 L-74 40 Q-75 54 0 57 Q75 54 74 40 L65 26 Q45 7 45 -35 Q39 -68 0 -71Z';
    etched(shell,ramp(-67,-17,62,0,'#053636','#0b191f','#1b6655','#39987a','#12423c','#061726','#1a7459'),-74,-73,148,130,550);
    pair(()=>{
      for(let j=1;j<=3;j++){
        penline('M'+(j*12)+' -44 Q'+(j*12+1)+' 6 '+(j*19)+' 38','#d4b871a5',1.3);
      }
      path('M2 -58Q37 -58 50 -20 Q37 -24 28 -14 Q31 -2 44 2 Q29 4 21 1 L4 22Z',brass(2,52),black,2);
      path('M7 -53 Q29 -53 43 -26 Q29 -29 25 -16Z','#0a2d32');
      path('M18 24Q32 6 49 10 Q47 23 30 23 Q22 20 32 16 C27 25 44 15 39 14 Q34 11 18 24Z',rim);
      for(let i=0;i<3;i++)oval(35+3*i,1+7*i,2,2,rim,black,1);
    });
    path('M-66 24 Q0 35 66 24L75 38 Q-1 55 -75 38Z',brass(-72,72),black,2.5);
    penline('M-63 31 Q0 42 63 31','#542d22',3);
    for(let j=-5;j<=5;j++)oval(j*12,36.8-j*j*.195,2.1,2.1,ivory,'#5b2917',1);
    oval(0,45,73,13.5,'#060d1a',black,4);
    oval(0,45,73,13.5,null,brass(-78,78),3.1);
    oval(0,47,61,8.6,'#041820','#14816a',1.8);
    for(let j=0;j<2;j++){
      const s=j?1.03:.71;
      joint(0,j?-43:-65,0,s,s,()=>{
        etched('M0 -29 C17 -16 42 -2 77 -15 Q68 0 55 2 L60 6 Q26 4 0 26 Q-26 4 -60 6 L-55 2 Q-68 0 -77 -15 Q-42 -2 -17 -16 0 -29Z',grad(-26,23,'#aed492','#156158','#041727','#29705c'),-74,-26,148,54,160);
        pair(()=>{
          path('M1 -24Q38 -1 75 -13Q46 2 0 -12Z',brass(1,75),black,1.1);
          penline('M5 7 Q32 -7 57 -2 M16 9 L39 -1',rim,1.4);
          gem(55,6,3,7,jade);
        });
      });
    }
    path('M0 -110 L12 -81 L7 -62H-7 L-12 -81Z',brass(-13,13),black,2);gem(0,-80,8,14,jade);
    const plaque='M0 -53 Q8 -38 32 -30 L23 -3 L0 28 L-23 -3 L-32 -30 Q-8 -38 0 -53Z';
    etched(plaque,brass(-27,28),-30,-53,62,81,90);
    path('M0 -43L23 -24 L16 -3 L0 19 L-16 -3 L-23 -24Z',enamel,'#c07c35',2);
    path('M0 -35 L14 -15 L0 11 L-14 -15Z',grad(-35,12,'#f5ffd2','#4ceabd','#00796e'),ivory,1.2);
    ink('M0 -35V9L-10 -15Z','#f0fff590');
    glint(0,-13,4.3,'white');
  }
  function pendant(){
    penline('M0 0V39',black,4);penline('M0 0V39',rim,1.4);
    gem(0,13,9,12,jade);
    oval(0,30,5,5,'#cf3b27',rim,1.4);
    path('M0 33 Q-13 52 -8 77 L-4 67 L0 81 L4 65 L8 76 Q14 49 0 33Z',grad(31,77,'#ffb559','#b63427','#602023'),black,2);
    penline('M-2 41 Q-6 53 -6 64 M2 41 Q5 56 3 63','#ffce71',1);
    box(-7,39,14,4,brass(-7,7));
  }
  function windChime(t,q,p){
    const k=sin(t*2.38),beat=cos(t*2.38),z=p?1.08:.97;
    ambience(0,-6,211,130,'#07332fb8');
    pair(side=>{
      for(let j=0;j<(p?5:4);j++){
        const u=j/(p?4:3),a=-.52+u*1.12+.09*sin(t*2.38-u)+.095*q;
        joint(27,-12+u*28,a,(p?1.13:.94)-.19*abs(u-.45),1,()=>stamp('bellFan'));
      }
      const sway=side*.19*k;
      joint(68,-46,sway,.61,.61,()=>stamp('pendant'));
      if(p)joint(144,-15,sway*.78,.48,.61,()=>stamp('pendant'));
    });
    joint(0,3*beat,.085*k+.035*q,z,z,()=>{
      stamp('bellShell');
      joint(0,45,-.32*sin(t*2.38-.81),1,1,()=>stamp('pendant'));
      halo(0,-11,35+q*20,'#7cffe395');glint(0,-13,3.8+.65*beat+q,ivory);
    });
  }
  // Armillary sphere: independently tilting meridians, a night sky enamel
  // dial, orbiting moons and a compass whose points open with the shock wave.
  function dialFace(){
    const g=pen.createRadialGradient(-18,-22,2,0,0,80);
    ['#395799','#233768','#0b1938','#050e21','#294c75'].forEach((c,i)=>g.addColorStop(i*.25,c));
    oval(0,0,78,78,g,black,5);
    for(let i=0;i<200;i++){
      const r=rand(9,72),theta=rand(0,tau),w=rand(.25,1.2);
      oval(cos(theta)*r,sin(theta)*r,w,w,i%3?'#bcefffac':'#fffbc5');
    }
    huan(77,60,azur);
    annulus(64,'#88c3ff8a',1.2);
    for(let j=0;j<12;j++)joint(0,0,tau*j/12,1,1,()=>{
      penline('M0 -61L23 12L-23 12Z','#719ecd87',1.1);
      path('M0 -70 L4 -59 L0 -55 L-4 -59Z',j%3?ivory:azur,black,1);
      glint(0,-46,1.6,azur);
    });
  }
  function starArm(){
    const point='M0 -144 Q7 -109 22 -88 L15 -68 L24 -55 L8 -32H-8L-24 -55 L-15 -68 L-22 -88 Q-7 -109 0 -144Z';
    etched(point,brass(-18,18),-25,-140,50,110,182);
    path('M0 -129L13 -88L0 -66L-13 -88Z',grad(-124,-68,ivory,'#468cbd','#07142c'),black,2);
    path('M0 -125L10 -88L0 -75Z','#102849',rim,1);
    gem(0,-86,6,12,azur);
    pair(()=>{
      path('M6 -42Q36 -74 31 -103L18 -85Q33 -88 6 -59Z',brass(6,36),black,2);
      penline('M23 -78L30 -96',ivory,1.4);
    });
  }
  function polarStar(){
    for(let i=0;i<8;i++)joint(0,0,tau*i/8,i%2?.68:1,i%2?.68:1,()=>{
      path('M0 -67 L15 -15 L0 -9 L-15 -15Z',i%2?brass(-15,15):grad(-67,-10,'#ecfdff','#83ddfb','#1f467c'),black,2.3);
      path('M0 -63 L12 -16 L0 -10Z',i%2?'#713726':'#1976ab',rim,1);
      penline('M0 -42V-23',ivory,1);
    });
    oval(0,0,25,25,enamel,rim,2.3);
    const cut='M0 -22L17 -14L21 6L10 20H-10L-21 6L-17 -14Z';
    path(cut,grad(-23,22,ivory,'#44dfff','#376fea','#102361'),'#77dfff',1.4);
    penline('M0 -22L13 3L-10 20L-17 -14L17 -14L10 20L-13 3Z','#effdffc5',1.4);
    glint(0,0,6,ice);
  }
  function meridian(){
    oval(0,0,150,44,null,enamel,6.6);
    oval(0,0,150,44,null,ramp(-139,25,131,-42,ivory,'#9c612b','#ffd992','#684527',ivory),3.4);
    oval(0,0,143,40,null,'#76e1feac',1);
    for(let j=0;j<32;j++)joint(150*cos(j*tau/32),44*sin(j*tau/32),j*tau/32,1,1,()=>{
      if(j%8===0)gem(0,0,4,8,azur);
      else oval(0,0,1.45,1.45,ivory);
    });
  }
  function moonstone(){
    const g=pen.createRadialGradient(-5,-6,1,0,0,15);
    g.addColorStop(0,'#fffdda');g.addColorStop(.41,'#68c5fc');g.addColorStop(.83,'#333286');g.addColorStop(1,'#152241');
    oval(0,0,15,15,g,black,3);annulus(17,rim,1.55);
    path('M-11 -2 Q-2 -15 9 -9 Q-3 -10 -11 2Z',ivory);glint(-6,-6,1.8,'white');
  }
  function astrolabe(t,q,p){
    const a=-.54+.14*cos(t*1.36),b=.98+.19*sin(t*1.49);
    const size=p?1.12:1,k=.92+.09*sin(t*2.2);
    ambience(0,0,171,129,'#071038b0');
    joint(0,0,a,size,k,()=>stamp('meridian'));
    joint(0,0,b,.94*size,1.1*k,()=>stamp('meridian'));
    const orbit=front=>{for(let i=0;i<(p?4:2);i++){
      const theta=(i%2?t*1.84:-t*1.33)+(i>1?Math.PI:0);
      const y=sin(theta),z=.87+.22*y;
      if((y>=0)!==front)continue;
      joint(0,0,i%2?a:b,(i%2?1:.94)*size,(i%2?1:1.1)*k,()=>{
        const x=150*cos(theta);
        joint(x,44*y,theta*.31,z,z,()=>stamp('moonstone'));
      });
    }};
    orbit(false);
    joint(0,0,t*.126-.32,1,1,()=>stamp('dialFace'));
    for(let j=0;j<4;j++){
      joint(0,0,tau*j/4+.27*sin(t*1.23),1,1,()=>{
        joint(0,8-(p?14:0)-q*10,0,1,1,()=>stamp('starArm'));
      });
    }
    joint(0,0,-t*.44,1,1,()=>stamp('polarStar'));
    orbit(true);
    halo(0,0,46+q*32,'#58cffe97');glint(0,0,4+q*3,ice);
  }
  // The last fragment is an eclipse sealed inside a sun mask. The outer
  // sickles spread as the lower crown splits to uncover the incandescent core.
  function solarSickle(){
    const d='M-19 -55 C-57 -101 -9 -128 23 -166 Q12 -137 16 -121 Q32 -129 37 -140 C38 -108 16 -102 18 -79 L9 -52Z';
    etched(d,ramp(-26,-125,29,-94,'#ffecb3','#daa34e','#79322a','#321523','#c5802b','#ffe992'),-30,-167,75,117,203);
    path('M-17 -69 Q-30 -109 13 -147 Q-4 -118 5 -96 L26 -116 Q6 -79 7 -64Z',grad(-145,-65,'#ffed8f','#f08d2a','#bb2b1b','#441222'),black,1.8);
    path('M-12 -82 Q-23 -110 6 -131 Q-7 -112 -2 -99 L9 -105Z',ivory);
    penline('M-22 -73 Q-47 -99 19 -159 M-18 -77 L-26 -95',ivory,1.35);
    path('M-23 -81 Q-5 -84 4 -98 Q7 -85 24 -82 L12 -55 H-9Z',brass(-16,17),black,2.2);
    gem(0,-79,8,13,'#ff8142');
  }
  function disk(){
    const g=pen.createRadialGradient(0,0,7,0,0,93);
    ['#130f1d','#080916','#240f21','#6d2518','#dc4523','#ffeb97'].forEach((c,i)=>g.addColorStop(i/5,c));
    oval(0,0,93,93,g,black,5);
    for(let j=0;j<185;j++){
      const a=rand(0,tau),r=rand(47,91);
      pen.beginPath();pen.arc(0,0,r,a,a+rand(.04,.41));pen.strokeStyle=rand()<.5?'#ff9f3a90':'#4e121392';
      pen.lineWidth=rand(.46,2.4);pen.stroke();
    }
    huan(91,48,ember);annulus(77,ivory,3.1);annulus(74,'#ff9c44',1.9);
    for(let i=0;i<12;i++)joint(0,0,tau*i/12,1,1,()=>{
      path('M-8 -82 L0 -64 L8 -82 Q0 -77 -8 -82Z',brass(-8,8),black,1);
      glint(0,-77,1.7,ivory);
    });
  }
  function sunMask(){
    const shape='M-3 -34 L24 -57 L34 -40 L61 -50 L53 -18 L75 -30 Q70 4 41 18 L24 68 L0 102 L0 27Z';
    etched(shape,ramp(0,0,64,22,'#9c472a','#ffe4a5','#d69030','#733322','#1f1421','#c87a32','#fff0a5'),-4,-58,78,162,195);
    path('M2 -26L20 -46L23 -27L53 -40L40 -12L60 -19L33 12L15 48L3 69Z','#170f20',black,2);
    path('M1 -12Q22 -31 53 -32 Q44 -12 12 2Z',brass(1,49),black,1.5);
    path('M9 1 L42 -14 Q27 9 14 10Z',grad(-16,12,'#ff9129',ivory,'white'),'#ffb542',1.8);
    penline('M7 19L29 9 L17 33 M8 54 L25 29 L10 65',rim,1.4);
    path('M31 20Q53 3 64 1 Q41 33 36 62 L28 45 L16 62Z',brass(14,64),black,2);
    gem(37,23,5,9,'#ff531d');
    path('M9 -30 Q55 -58 70 -104 Q76 -55 40 -28 L29 -33Z',brass(10,68),black,2.6);
    penline('M36 -40Q58 -53 67 -84','#fff2b3',2);
  }
  function crest(){
    etched('M0 -124L17 -78L34 -86L29 -49L0 -11L-29 -49L-34 -86L-17 -78Z',brass(-29,31),-30,-123,63,109,127);
    path('M0 -102L10 -64L22 -69L0 -26L-22 -69L-10 -64Z','#3d1721',black,1.8);
    gem(0,-57,11,21,ember);glint(0,-58,3,ivory)
  }
  function dawngate(t,q,p){
    const turn=t*(p?.37:.22),breathe=sin(t*2.1),z=p?1:.87;
    ambience(0,0,215,184,'#711c0fd5');halo(0,0,186,'#ff932d9b');
    if(p)joint(0,0,-turn,1.67,1.67,()=>stamp('dialRing'));
    for(let i=0;i<12;i++)joint(0,0,turn+tau*i/12,z,z,()=>{
      joint(0,-(p?12:0)-6*sin(t*2.1+i*1.57)-10*q,.054*breathe,1,1,()=>stamp('sickle'));
    });
    joint(0,0,-turn*.54,1,1,()=>stamp('disk'));
    const split=p?15+2*breathe+q*7:1.5+q*3;
    if(p){
      glowEye(0,9,44+q*24,ember);
      path('M0 -43 Q32 -7 0 73 Q-32 -7 0 -43Z',grad(-46,72,'#ff6e26',ivory,'#fff5dd','#fc702e'),rim,1);
      glint(0,3,11,'white');
    }
    pair(side=>joint(split,3*breathe,-.045*(p?1:0),1,1,()=>{
      stamp('sunMask');
      halo(22,-1,26+14*q,'#ff7f27a1');glint(21,1,2.7+q,ivory);
    }));
    joint(0,-2*breathe-5*q,0,1,1,()=>stamp('crest'));
    if(p)glint(0,10,6+2*breathe,ivory);
  }
  function prepareSky(level){
    if(level===6){
      bake('bellFan',-6,-60,182,85,bellFan);
      bake('bellShell',-87,-119,174,187,bellShell);
      bake('pendant',-21,-3,42,91,pendant);
    }else if(level===7){
      bake('dialFace',-91,-91,182,182,dialFace);
      bake('starArm',-44,-153,88,132,starArm);
      bake('meridian',-165,-60,330,120,meridian);
      bake('polarStar',-74,-74,148,148,polarStar);
      bake('moonstone',-22,-22,44,44,moonstone);
    }else if(level===8){
      bake('sickle',-52,-175,101,129,solarSickle);
      bake('disk',-106,-106,212,212,disk);
      bake('dialRing',-98,-98,196,196,()=>huan(84,56,ember));
      bake('sunMask',-8,-114,97,224,sunMask);
      bake('crest',-42,-133,84,130,crest);
    }
  }
  function prepare(level){
    if(level>=6){prepareSky(level);return}
    if(level===3){
      bake('ruff',-14,-91,171,216,wolfRuff);
      bake('jaw',-71,-23,142,116,mandible);
      bake('wolf',-126,-118,252,202,wolfFace);
      bake('quill',-28,-112,58,128,iceBlade,.42);
    }else if(level===4){
      bake('coral',-67,-115,209,145,coral);
      bake('mitre',-125,-125,250,241,mitre);
      bake('mantle',-67,-27,134,139,mantle);
      bake('gills',-62,-9,124,45,gills);
    }else if(level===5){
      bake('halo',-113,-113,226,226,ecliptic,.46);
      bake('wing',-13,-117,193,193,wing);
      bake('solar',-13,-32,225,128,sunsteel);
      bake('armor',-115,-59,230,185,armor);
      bake('helm',-65,-120,130,144,helm);
    }
  }
  function drawElder(level,x,y,face,t,charge=0,blink=0,phase=1){
    prepare(level);
    const q=clamp(charge,0,1),p=phase>=2,b=clamp(blink,0,1);
    const tone=level===3?frost:level===4?tide:level===6?jade:level===7?azur:fire;
    pen.save();pen.translate(x,y);pen.lineCap=pen.lineJoin='round';
    if(level===3)wolf(t,face,q,p);
    else if(level===4)priest(t,face,q,p);
    else if(level===5)seraph(t,face,q,p);
    else if(level===6)windChime(t,q,p);
    else if(level===7)astrolabe(t,q,p);
    else if(level===8)dawngate(t,q,p);
    if(q>.01){
      pen.save();pen.globalAlpha*=q*.52;
      halo(0,0,70+q*46,tone+'a3');pen.restore();
    }
    if(b>.001){
      pen.save();pen.globalCompositeOperation='lighter';pen.globalAlpha*=b*.79;
      halo(0,0,p?163:129,'#fff8dce8');pen.restore();
    }
    pen.restore();
  }
  drawElder.fur=(d,x,y,w,h,n,a,s,l)=>{
    seed=0x7c4af1;hairs(d,x,y,w,h,n,a,s,l,.31)
  };
  drawElder.runningWolf=(t,q,blink)=>{
    prepare(3);
    const bob=sin(3*t);
    // Offset the muzzle beyond the shoulder, with the far cheek foreshortened.
    joint(-9,4,-.13-.04*q,-.68,.61,()=>stamp('ruff'));
    joint(13,4,.06,.38,.52,()=>stamp('ruff'));
    joint(15+q*7,-6+2*bob,.06+.045*q,.59,.63,()=>{
      joint(5,14+q*12+sin(t*4)*3,-.06,.96,.94,()=>stamp('jaw'));
      stamp('wolf');
      pair(()=>{
        halo(33,-11,23+q*17,'#1ab9ffb3');
        ink('M19 -9L48 -19Q37 -3 19 -9Z','#b3f4ff');
        glint(36,-13,2.4+q,'#ffffff')
      })
    });
    if(blink>0)halo(7,-4,92,'#fffbe4ab')
  };
  // Keep the patina, dark recesses and engraved trim from the breastplate
  // on the smaller plates as well. These are built only on first use.
  function sentinelPlates(){
    if(current(cache.get('crestBlue')))return;
    const edged=(d,x,y,w,h)=>{
      path(d,ramp(x,y,x+w,y+h*.28,'#c3995c','#614124','#1d181a','#0c0c16','#423124','#140f13','#967044'),black,1.68);
      trim(d,()=>ageMetal(x,y,w,h,Math.floor(w*h*.14)))
    };
    bake('thigh',-26,-14,52,70,()=>{
      edged('M-16 -7L20 -3L12 45L-6 50L-17 29Z',-18,-8,38,61);
      for(let j=0;j<3;j++)joint(-3,1+j*11,0,1-j*.11,1,()=>{
        edged('M-19 1L-5 7L17 -6L19 10L-4 22L-22 14Z',-22,-6,42,30);
        penline('M-18 1L-4 9L15 -3M-19 12L-5 18L17 6','#e4ba73',1.1);
        gem(-4,12,2.6,4.7,'#ffc475')
      })
    });
    bake('shin',-25,-23,53,69,()=>{
      edged('M-14 -4L15 -9L8 30L14 38L-7 42L-13 18Z',-15,-10,34,52);
      edged('M-15 -6L-21 -14L-6 -10L0 -20L8 -10L18 -15L12 -2L15 4L-1 21L-18 3Z',-23,-20,46,42);
      ink('M-12 0L-6 2L0 14L7 -2L-1 -10Z','#080814');
      penline('M-17 -11L-5 -5L0 -16L8 -5L14 -10M-15 3L-1 18L12 5M-8 15L0 31L10 14M-7 31L1 37L9 32','#d4a55c',1.35);
      gem(-1,0,5.7,8.6,fire);penline('M0 21L0 29','#ffe3a0',1)
    });
    bake('boot',-17,-24,48,28,()=>{
      edged('M-12 -17L5 -19L17 -11L28 -4L25 0H-13L-15 -6Z',-15,-20,44,21);
      penline('M-11 -7L2 -9L9 -15M-12 -2L19 -3L26 -5L16 -8M6 -7L12 -12M11 -5L16 -9','#e1b96f',1.35)
    });
    bake('gauntlet',-19,-14,40,62,()=>{
      edged('M-13 -1L-17 -9L14 -4L6 30L12 40L3 43L-14 37L-10 17Z',-17,-10,34,55);
      penline('M-13 0L0 8L10 0M-12 8L-1 17L7 9M-10 15L-1 24L7 17M-8 26L2 32L7 28','#d6aa64',1.3)
    });
    bake('crestBlue',-65,-120,130,144,()=>{
      edged('M-46 -17L-60 -102L-22 -75L9 -111L25 -82L60 -102L47 -43L30 -3L-1 18Z',-61,-112,122,133);
      ink('M-35 -55L0 -37L41 -55L25 -11L0 12L-27 -16Z','#060814');
      edged('M-48 -83L-15 -62L5 -93L18 -55L49 -82L35 -46L1 -25L-38 -43Z',-51,-93,102,71);
      penline('M-53 -87L-21 -65L8 -101L21 -64L51 -88L41 -46L1 -19L-41 -42L-49 -67M-37 -25L0 8L26 -17M-34 -55L5 -32L33 -55','#ffd17b',1.94);
      gem(3,-61,8,16,fire)
    });
  }
  function steel(name,blue){
    if(!blue){stamp(name);return}
    const key='steel-'+name;
    if(!current(cache.get(key))){
      const src=cache.get(name),c=layer(src.width,src.height,()=>{
        pen.drawImage(src,0,0);
        const pixels=pen.getImageData(0,0,src.width,src.height),d=pixels.data;
        for(let i=0;i<d.length;i+=4){
          if(!d[i+3])continue;
          const r=d[i],g=d[i+1],b=d[i+2];
          d[i]=.71*b+.13*r;d[i+1]=g*.45+r*.52;d[i+2]=r*.94+b*.42
        }
        pen.putImageData(pixels,0,0)
      });
      c.at=src.at;cache.set(key,c)
    }
    stamp(key)
  }
  drawElder.jointPlate=(name,blue)=>{
    sentinelPlates();steel(name,blue)
  };
  drawElder.plate=(t,blue)=>{
    prepare(5);sentinelPlates();
    const light=blue?'#95efff':'#ffca67';
    joint(0,-4,0,.63,.63,()=>steel('armor',blue));
    joint(5,-21,-.04,.67,.67,()=>steel(blue?'crestBlue':'helm',blue));
    penline('M-5 -40L5 -36L19 -42',light,2.3);
    glowEye(5,12,18+3*sin(6*t),light)
  };
  drawElder.prepare=prepare;
  return drawElder;
})();
