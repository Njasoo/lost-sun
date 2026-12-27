// Each puppet has its own articulated, hand-painted parts. Only fixed shapes
// are cached; flapping, balance, breathing and the spell windup stay continuous.
const drawGuardian=(()=>{
  const P=path,O=oval,G=grad,H=halo,S=glint;
  const bone='#fff1b6',night='#090e21',brass='#df9c58',pink='#ff95c7';
  const stamps=new Map();
  function stamp(name,x,y,w,h,draw){
    let c=stamps.get(name);
    if(!current(c)){
      c=layer(w*2,h*2,()=>{
        pen.scale(2,2);pen.translate(-x,-y);
        pen.lineJoin=pen.lineCap='round';draw();
      });
      stamps.set(name,c);
    }
    pen.drawImage(c,x,y,w,h);
  }
  function joint(x,y,a,sx,sy,draw){
    pen.save();pen.translate(x,y);pen.rotate(a);pen.scale(sx,sy);draw();pen.restore();
  }
  function mirror(draw){
    for(const d of [-1,1])joint(0,0,0,d,1,()=>draw(d));
  }
  function line(d,c,w=1.4){P(d,null,c,w)}
  function jewel(x,y,r,light,shade){
    joint(x,y,0,r/7,r/7,()=>{
      P('M0 -10 L7 0 L0 10 L-7 0Z',shade,night,3);
      P('M0 -10 L7 0 L0 10 L-7 0Z',null,bone,1.25);
      P('M0 -8 L5 0 L0 5 L-4 0Z',light);
      S(-1,-2,1.15,'white');
    });
  }
  function charm(x,y,angle,length,r,c){
    joint(x,y,angle,1,1,()=>{
      line('M0 0V'+length,night,2.4);
      line('M0 0V'+length,bone,.85);
      O(0,4,2.2,2.2,brass,night,.8);
      jewel(0,length,r,c,'#591f48');
    });
  }
  const fir='#052337',sea='#19d6d0',mist='#9effee';
  function antler(){
    stamp('antler',-12,-69,103,85,()=>{
      const branch='M-6 7 C4 -11 20 -13 19 -29 Q9 -42 12 -58 Q16 -45 23 -41 Q28 -50 25 -61 Q40 -46 27 -28 Q29 -19 40 -23 Q48 -29 43 -43 Q51 -41 52 -30 Q61 -40 58 -56 Q67 -48 62 -31 Q73 -34 78 -45 Q75 -24 54 -21 Q46 -14 35 -13 Q50 -6 68 -16 Q63 -3 45 -3 L23 -8 Q10 -5 7 11Z';
      P(branch,G(-60,10,'#d6fff6','#58e7e2','#139cad','#164565'),fir,3.1);
      P('M2 5 Q6 -7 22 -11 L42 -7 Q26 -7 24 -12 C40 -17 53 -16 60 -34 Q44 -17 32 -19 Q22 -19 24 -37 L21 -27 Q20 -18 16 -14Z','#097786');
      line('M6 -6 Q24 -16 22 -28 L18 -39 M28 -29 Q28 -21 32 -21 M38 -20 Q56 -23 60 -43 M51 -22 Q69 -26 73 -33 M41 -8 Q53 -7 62 -12',mist,1.8);
      line('M12 -8 Q21 -15 30 -13 L41 -11',bone,1.5);
      groveBranch(branch);
      for(const [x,y] of [[13,-55],[26,-58],[59,-54],[76,-42]]){
        H(x,y,10,'#27fff0cc');S(x,y,1.1,'#f1ffff');
      }
    });
  }
  function leaf(){
    stamp('leaf',-17,-7,35,88,()=>{
      P('M0 0 Q-21 15 -9 47 L-7 41 Q-6 59 1 77 Q7 57 13 51 L8 53 Q23 21 0 0Z',
         G(0,76,'#0a4053','#12788a','#1dc7b7','#95fae3'),fir,2.1);
      P('M1 5 C-4 22 -5 43 1 70 Q-11 23 -10 37 Q-15 21 1 5Z','#0a4f63');
      line('M0 15 Q-3 38 1 70 M-1 51 L7 36 M-2 36 L-7 27 M-1 28 L6 21',mist,1);
      P('M-2 49 L2 53 L0 62Z',bone);groveFeather();
    });
  }
  function stag(t,q,b){
    const wind=Math.sin(t*3),tilt=.045*Math.sin(2.4*t);
    H(0,-8,105,'#45fff880');
    // A pair of long vines and a cascade of independently breathing leaves.
    mirror(d=>{
      joint(10,3,-.09+wind*.04,1,1,()=>{
        P('M8 -6 Q74 -44 90 -6 Q84 -22 61 -16 C88 -15 93 40 63 45 Q85 23 60 6 Q62 21 49 30 Q51 5 11 11Z',G(-20,46,'#135766','#077b82','#59dbc2'),fir,2);
        line('M54 -12 C87 -10 82 34 71 39 M48 -10 Q61 1 55 20',mist);
        charm(67,39,wind*.16,18,3.8,sea);
      });
      for(let i=0;i<5;i++){
        const a=.09+.34*i+.05*Math.sin(t*2+i)+.18*q;
        joint(6+i*4,-1+.85*i,-a,.94+i*.065,1.16-.05*i,leaf);
      }
      joint(19,2,-.85+.03*wind,1.23,.84,leaf);
    });
    P('M0 -21 C-15 -7 -44 10 -36 43 Q-24 39 -18 59 L-10 52 L1 79 L13 51 L23 57 L27 43 L41 46 Q46 17 0 -21Z',
      G(-6,76,'#0f1d3a','#073753','#0d6980'),fir,2.6);
    line('M-22 29 L-13 44 L-10 39 L1 64 L10 40 L16 46 L24 29',brass,2);
    jewel(1,47,7,mist,'#167486');
    charm(1,62,.14*wind,22,4.7,sea);
    // The head turns slightly forward under the weight of the crown.
    joint(5+4*q,-9-5*q,tilt+.09*q,1,1,()=>{
      mirror(d=>{
        joint(18,-23,-.025+q*.07,1,1,antler);
        charm(80,-36,-.24*wind*d,24+4*d,4.2,sea);
        stamp('grove-ear',4,-36,71,85,()=>{
        P('M24 -15 Q48 -37 68 -29 Q61 -4 31 -1Z',G(-30,0,'#9effe1','#259798','#093653'),fir,2.6);
        P('M33 -9 Q48 -26 61 -25 Q54 -13 33 -9Z',fir);
        line('M35 -9 L54 -22',brass);
        P('M9 -20 Q38 -28 39 -9 Q40 1 53 9 L41 10 L49 23 L36 20 L39 37 Q16 25 11 43Z',G(-20,42,'#2d8e91','#0e424e','#063048'),fir,2);
        line('M38 3 L45 8 L36 8 L42 18 L33 14 L35 29',sea,1.3);
        incise('M33 -17L47 -25L53 -27M53 -14L59 -22L52 -19M48 -17L41 -14M31 7L37 12L31 10L32 21L27 16L28 24','#abffea',.98);
        gemInlay(39,-15,2.8,'#49eab7')
        });
      });
      joint(4,0,0,1,1,()=>{
        stamp('grove-mask',-44,-54,88,108,()=>{
        const mask='M-1 -31 Q-16 -24 -39 -28 L-34 -6 Q-40 10 -25 17 L-17 17 Q-15 34 0 48 Q17 34 17 17 Q37 13 34 -5 L38 -28 Q18 -23 -1 -31Z';
        P(mask,G(-32,47,'#b6e4ce','#ffffdd','#fff3c7','#96d4c1'),fir,3);
        mirror(()=>{
          P('M33 -22 L28 -4 L13 13 L12 22 L3 39 L13 27 L17 12 Q29 10 31 5 L30 -1Z','#70b8ab');
          P('M6 10 Q12 -9 32 -10 Q28 10 6 10Z',fir,'#479b96',1.1);
          H(19,1,13,'#21e4ebd4');
          P('M11 6 Q16 -4 26 -5 Q22 5 11 6Z','#caffef');
          P('M21 14 L28 11 L24 19 L20 22Z','#0b8b93');
          line('M6 -13 L14 -18 L23 -17 M8 -11 L13 -13',brass,1.45);
          line('M3 22 L10 12 L7 23',fir,1.4);
        });
        P('M-8 31 Q0 28 8 31 L0 38Z',fir);
        line('M0 36 L0 43',fir,1.4);
        P('M-24 -28 L-14 -36 L-9 -29 L0 -48 L9 -29 L15 -36 L24 -28 L13 -23 L0 -7 L-12 -23Z',G(-46,-8,'#ffd172','#995728','#d99745'),fir,1.75);
        jewel(0,-24,8,mist,'#12908a');
        hartMask(mask)
        });
        H(0,-24,14+q*15,'#5dfae6af');S(0,-24,1.75+2*q,'white');
      });
    });
  }
  const plum='#301034',iris='#c05fc5';
  function mothWing(){
    stamp('upperwing',-8,-92,122,124,()=>{
      const contour='M0 -4 Q13 -49 53 -58 Q84 -60 103 -85 Q115 -60 100 -44 L103 -38 Q94 -17 82 -12 Q90 -4 69 6 Q64 22 45 21 Q20 21 0 10Z';
      P(contour,G(-85,18,'#4a225b','#923679','#581a57','#261235'),plum,3.2);
      P('M7 -3 Q23 -46 57 -52 Q91 -57 100 -75 Q99 -59 93 -53 L92 -46 Q64 -29 7 -3Z',
        G(-72,-4,'#ffddb6','#ffa9dc','#e34099','#982571'),plum,1.9);
      P('M7 1 L85 -33 Q83 -11 69 -8 Q71 -2 62 0 Q48 10 7 1Z',G(-32,6,'#ffbdc3','#f36cae','#bb286f'),plum,1.9);
      P('M16 6 Q40 11 60 6 Q51 23 29 14Z',iris);
      line('M4 2 Q35 -21 46 -51 M34 -14 Q67 -34 84 -55 M23 -3 Q54 -12 59 -23 M20 0 L61 -3',plum,2);
      line('M20 -21 Q30 -41 57 -47 M60 -46 Q86 -51 93 -62 M92 -33 L78 -15 L81 -23',bone,1.3);
      joint(65,-34,.9,1,1,()=>{
        O(0,0,10,17,'#4c164f','#ffcd9f',1.8);O(0,0,6,11,'#be3d9a');
        S(0,0,3,bone);O(0,-7,1.6,1.6,'white');
      });
      silkWing(contour);
      for(const [x,y,r] of [[99,-60,2],[95,-42,3],[89,-30,1.7],[77,-7,2.4],[70,0,1.6],[63,5,2.8],[57,14,1.6]]){
        O(x,y,r,r,bone);
      }
    });
  }
  function mothTail(){
    stamp('lowerwing',-6,-19,99,112,()=>{
      P('M0 1 Q47 -20 76 2 Q95 20 78 31 Q70 56 62 54 Q57 75 81 85 Q49 84 39 59 Q10 49 0 1Z',
        G(-13,76,'#51144f','#ab4078','#562159','#2e1539'),plum,2.9);
      P('M7 6 Q55 -11 74 13 Q60 15 52 31 Q27 26 7 6Z',G(1,30,'#ffb5bb','#f65c9c','#bd368d'),plum,1.7);
      P('M16 19 Q30 31 53 33 Q44 52 59 70 Q31 49 16 19Z',G(20,71,'#e57db8','#ac3ca3','#dd6eaa'),plum,1.5);
      O(58,25,14,15,plum,'#ffbea0',1.6);O(58,25,8,10,iris);
      S(58,25,2.67,bone);S(35,12,1.45,bone);S(41,41,1.4,bone);
      line('M50 56 Q55 75 72 81 M70 43 Q81 31 82 18 M24 31 L36 43','#ffb6c9',1.3);
      O(78,14,2.3,2.3,bone);silkTrain();
    });
  }
  function moth(t,q,b){
    const a=Math.sin(t*6),u=Math.cos(t*6),s=Math.sin(t*3);
    H(0,-6,112,'#ff81c1a0');
    mirror(d=>{
      const k=.9+.10*a+.05*q;
      joint(15,2,.078*u-.12*q,k,1,mothTail);
      joint(13,-2,.13*u-.08*q,k,1,mothWing);
      // Pendant silk filaments.
      joint(18,1,.08*s*d+.07,1,1,()=>{
        P('M0 0 Q42 19 17 59 Q10 71 18 82 Q6 74 9 56 Q34 18 0 6Z',G(0,82,'#ffedc9','#dc498b','#fc9bba'),plum,1.35);
        O(18,82,2.5,3.3,'#ffcf92',plum,1);
      });
    });
    P('M-24 0 Q-7 20 -28 53 Q-17 52 0 78 Q12 57 30 55 Q10 25 24 0Z',G(0,79,'#92306e','#421949','#260e2e'),plum,2.6);
    mirror(d=>{
      joint(7,8,-.10-.09*q+.04*s*d,1,1,()=>{
        stamp('moth-ruff',-5,-4,51,59,()=>{
        P('M0 0 Q27 4 26 25 Q27 38 39 41 Q28 48 20 39 L19 50 Q3 44 0 28Z',G(0,51,'#c5418a','#911e67','#ff91ba'),plum,2.3);
        line('M7 25 Q13 40 16 41 L18 33 Q24 41 32 41',bone);
        incise('M5 12L12 14L21 25L18 17L24 19M14 26L18 31L20 28L27 36M6 17L14 21','#ffad9e',.99);
        incise('M15 32L19 24L27 35M7 23L11 30L12 24','#611550',.92);
        gemInlay(15,23,3.59,'#ff4e98')
        });
      });
    });
    P('M-15 14 L0 21 L15 14 Q7 37 0 64 Q-10 38 -15 14Z','#ca6db0',bone,1.25);
    jewel(0,36,5,'#ffd8ac','#c63281');
    charm(0,63,.17*s,18,4.4,pink);
    joint(4+3*q,-8+2*b,.043*s,1,1,()=>{
      mirror(d=>{
        joint(13,-28,.085*a*d,1,1,()=>{
          P('M0 2 Q16 -33 33 -28 Q43 -24 36 -18 C35 -33 18 -26 4 5Z','#f6a1c0',plum,1.8);
          O(35,-18,3.8,5.5,bone,plum,1.8);
        });
        P('M0 11 Q15 -17 53 6 L35 11 L43 23 L28 21 L25 34 Q9 31 0 27Z',G(0,34,'#ffcaa6','#ff94b2','#e44589'),plum,2.2);
      });
      stamp('royal-silk',-48,-66,96,108,()=>{
      P('M-32 -19 Q-29 -41 0 -42 Q36 -40 32 -6 Q30 20 2 26 Q-39 20 -32 -19Z',G(-44,24,'#ffd3ce','#ff84b3','#d43174','#7a1951'),plum,2.8);
      P('M-20 -10 L2 -21 L25 -12 Q30 14 4 19 Q-22 15 -20 -10Z',G(-19,22,'#58134a','#22112e'),plum,1.4);
      mirror(d=>{
        P('M0 -35 Q44 -42 39 12 Q37 26 42 31 Q30 29 27 21 L22 31 Q16 28 19 20 Q32 2 17 -8 Q5 -12 0 -27Z',G(-29,29,'#ffe0ca','#ff8db4','#bf346d'),plum,2);
        line('M6 -30 Q35 -28 34 -2 M26 -15 Q36 6 26 19',bone);
      });
      for(const x of [-6,14]){
        H(x,1,11,'#ff3685dd');O(x,1,3.7,6.7,'#ffae96');O(x+.35,.2,2.6,5,'#fff9df');
      }
      P('M-26 -35 L-28 -50 L-13 -39 L0 -61 L13 -39 L27 -50 L24 -32 L11 -28 L0 -13 L-10 -29Z',G(-60,-9,'#fff7b4','#ea9855','#a14b50'),plum,2.4);
      jewel(0,-36,9,pink,'#80205f');
      empressMask()
      });
      H(0,-36,19+q*14,'#ff769ccb');S(0,-36,1.7+2*q,'white');
    });
  }
  const ember='#ff672d',sun='#ffde7e',obs='#180e1d';
  function dragonWing(){
    stamp('dragonWing',-11,-85,134,142,()=>{
      const skin='M-4 0 Q5 -52 48 -62 L46 -75 L59 -62 Q92 -58 110 -24 L99 -25 Q111 -15 113 9 C102 0 87 4 86 24 Q65 6 54 42 Q38 29 11 51Z';
      P(skin,G(-74,53,'#ffb856','#b42d26','#862536','#401d32'),obs,3.2);
      P('M5 1 Q9 -51 48 -62 L46 -75 L59 -62 Q86 -59 108 -27 Q80 -51 61 -50 Q85 -38 94 -3 Q77 -1 80 17 Q78 -26 52 -48 Q69 -25 55 32 Q52 -20 44 -44 Q22 -25 16 21Z',G(-62,35,'#612235','#2e1831','#151327'),obs,2.2);
      P('M52 -39 Q63 -12 59 12 Q64 3 74 6 Q67 -24 52 -39Z M71 -42 Q95 -35 105 -2 L95 -7Z M23 1 Q25 -18 42 -37 L36 17Z','#ef6131');
      line('M8 -15 Q21 -47 52 -57 Q80 -55 100 -37 M57 -52 Q82 -32 85 0 M47 -44 Q57 -23 55 12',ember,2.2);
      P('M42 -50 Q48 -71 39 -81 Q61 -74 55 -54Z',G(-81,-52,'#fff5a6','#ff9029','#b13327'),obs,2.3);
      P('M53 -55 L61 -48 L49 -32 L46 -43Z','#ffca51',obs,1.5);
      kilnSail(skin);
      for(const [x,y] of [[34,-35],[73,-42],[90,-24],[21,-18]])S(x,y,1.27,sun);
    });
  }
  function plume(x,y,a,k,t){
    joint(x,y,a,k,k,()=>{
      pen.transform(1,0,.18*Math.sin(t*11+x),1+.18*Math.cos(t*9+y),0,0);
      P('M0 4 Q-15 -3 -6 -22 L-5 -12 Q0 -17 1 -33 Q8 -24 6 -11 L11 -18 Q13 -3 0 4Z',G(-33,5,'#ffc342','#ff5c14','#d72822'),'#721c29',1.35);
      P('M0 2 Q-5 -1 -4 -11 L-1 -8 Q2 -14 1 -19 Q10 -8 0 2Z','#fffbb3');
    });
  }
  function dragon(t,q,b){
    const w=Math.sin(4*t),s=Math.sin(2.7*t);
    H(-6,0,108,'#ff692fce');
    // Overlapping wing bones rise while the jaws open.
    mirror(d=>{
      joint(11,4,.16*w-.105*q,d===1?.89:1,1,dragonWing);
      joint(16,9,.12*w,1,1,()=>{
        P('M-4 -11 Q38 -8 55 9 L43 10 L60 26 L40 23 L49 40 L24 32 L21 47 L-4 32Z',G(-10,46,'#541833','#2c1d35','#191321'),obs,2.6);
        P('M10 2 Q31 0 43 6 L28 6 L45 20 L28 16 L38 31 L11 15Z','#a63230');
        line('M21 2 L33 4 M22 7 L38 16 M23 16 L31 24','#ff8e3c',2);
      });
    });
    // Coiled tail and ribbed, obsidian breastplate.
    joint(-17,31,.08*s,1,1,()=>{
      stamp('ember-tail',-84,-29,139,90,()=>{
      P('M23 -22 Q61 53 -7 52 Q-91 48 -72 -9 Q-54 30 -7 17 L-14 -15Z',G(-9,56,'#622538','#311f36','#161321'),obs,3);
      P('M-71 1 Q-56 37 -15 23 Q-45 44 -71 1Z','#ac3b2d');
      line('M-68 8 Q-43 41 -14 25',ember,1.8);
      for(let i=0;i<4;i++){
        joint(-54+i*14,16+Math.sin(i)*5,.2*(i-2),1,1,()=>{
          P('M-6 3 L-3 -13 L6 1 L1 7Z',G(-11,7,sun,'#ec6421','#75182c'),obs,1.7);
        });
      }
      kilnTail()
      });
      plume(-70,1,-.27,1.1,t);
    });
    stamp('dragon-mail',-55,-22,104,109,()=>{
    P('M-37 -13 Q-63 37 -10 69 L5 78 Q49 52 27 -4Z',G(-19,76,'#862634','#3c1b2e','#110f24'),obs,2.8);
    for(let i=0;i<4;i++){
      joint(-4+i*2,16+i*13,.08,1-i*.15,1-i*.07,()=>{
        P('M-31 -3 L-6 5 L3 1 L26 -3 L21 12 L1 23 L-23 12Z',G(-4,24,'#8e2f29','#4d1e30','#231727'),obs,2.3);
        P('M-24 2 L0 10 L22 1 L-1 16Z',G(0,16,'#ff7a32','#dc4022',sun));firedPlate();
      });
    }
    });
    H(0,42,22,'#ff5224ad');jewel(0,42,7,sun,'#e84119');
    joint(6+5*q,-14-4*q,.04*s-.125*q,1,1,()=>{
      // Blazing mane and back-swept ivory horns.
      for(let i=0;i<5;i++)plume(-44+i*11,-13-7*i,-1+i*.19,.98+i*.05,t+i);
      stamp('ember-horn',-87,-83,133,69,()=>{
      P('M-16 -31 Q-29 -50 -17 -76 Q-11 -57 12 -56 Q38 -55 34 -74 Q45 -46 16 -29Z',G(-76,-31,'#ffe7ac','#e87933','#661f25'),obs,2.6);
      P('M-10 -28 Q-61 -20 -80 -65 Q-54 -47 -26 -54 L-39 -71 Q-11 -66 4 -42Z',G(-71,-22,'#fff0b0','#ee8d2f','#942b24'),obs,2.8);
      line('M-68 -55 Q-45 -41 -19 -48 M-31 -65 L-16 -52',bone,1.75);
      P('M-40 -37 L-36 -47 L-25 -38 L-34 -29Z M-51 -43 L-48 -49 L-44 -44 L-47 -37Z','#78352c');
      firedCrown()
      });
      // Lower jaw hinges at the cheek. The flame builds inside its mouth.
      joint(0,10,.08+.055*b+.28*q,1,1,()=>{
        stamp('lower-jaw',-24,-17,90,56,()=>{
        P('M-17 -12 Q17 -10 58 3 Q63 23 36 25 L11 23 L2 32 L-11 17Z',G(-12,28,'#e84928','#592338','#231323'),obs,2.5);
        P('M1 -2 L52 5 L49 17 Q15 19 1 -2Z','#cf372c',obs,1.8);
        P('M24 13 L28 7 L31 15 L37 15 L41 8 L44 16 L48 13 L53 4 L54 16 L42 20Z',bone,obs,1.55);
        incise('M10 14L23 20L42 22L50 19M5 19L14 22L24 21M7 9L9 15L24 18','#ea7430',1.14);
        incise('M27 10L28 13M40 12L40 15M51 8L50 14','#ffc155',1.12)
        });
        H(33,10,13+15*q,'#ff7d23dd');
        if(q>.16)plume(34,10,1.51,.4+.55*q,t);
      });
      stamp('dragon-upper',-71,-54,145,90,()=>{
      P('M-48 -5 L-65 -33 L-36 -28 L-43 -44 L-12 -38 L3 -47 L25 -34 Q34 -23 33 -11 L52 -9 L66 -20 L65 4 Q65 18 43 13 L23 8 L4 15 L-28 29 L-23 17 L-50 20 L-40 9 L-58 2Z',
        G(-47,26,'#6e3140','#3b2035','#241832','#181126'),obs,2.8);
      P('M-36 -39 L-10 -33 L6 -40 L17 -32 L-12 -25 L-25 -28 L-15 -16 L-43 -25 L-32 -25Z','#a43831');
      P('M-45 -16 L-22 -11 L-41 -2 L-34 -1 L-44 8 L-16 2 L-27 14 L2 3 L-16 -21Z','#51213a');
      line('M-51 -25 L-34 -18 L-38 -24 L-19 -18 M-49 1 L-26 -6 M-38 14 L-18 7 M-26 20 L-10 14',ember,1.65);
      P('M-15 -26 Q-2 -50 25 -26 L33 -10 L19 -13 L6 -7 L-14 -14Z',obs);
      P('M-13 -23 Q6 -15 24 -18 Q17 3 -2 -7Z','#ff6728',obs,1.7);
      H(9,-13,18,'#ff6d28bc');
      P('M-4 -17 L19 -14 Q14 -3 2 -10Z','#ffe693');
      P('M8 -15 L12 -15 L10 -6Z',obs);
      P('M-25 -32 L2 -27 L17 -34 L28 -19 L17 -20 L8 -17 L-10 -22Z',G(-34,-17,'#b94123','#fa7932',sun),obs,2);
      P('M25 -5 L45 -4 L61 -14 L57 0 L41 3Z','#924032');
      P('M45 -1 L56 -5 L53 1 L46 2Z',obs);
      P('M6 8 L21 5 L27 10 L22 24 L15 12 L4 17 L0 14Z M37 10 L45 10 L41 18Z',bone,obs,1.7);
      line('M-5 2 L13 3 L24 -1 M51 9 L60 6 L62 1',sun,1.25);
      kilnHead()
      });
      H(0,-31,17+q*11,'#ff8428c6');S(-1,-33,1.5+q*1.25,ice);
    });
  }
  function beetle(t,q){
    const w=Math.sin(t*17),s=Math.cos(t*17);
    const shell='#15213d';
    for(let i=0;i<3;i++){
      const f=Math.sin(t*17+i*2.11);
      joint(-19+i*18+f*3,13-Math.abs(f)*2,.12*f,1,1,()=>{
        P('M-3 0 L-8 14 L-5 19 L5 18 L1 15 L5 2Z',G(0,18,'#554d6e','#24213d'),night,1.7);
        P('M-4 3L3 4L1 10L-5 13Z','#436a86',night,.91);
        line('M-5 10L-2 5M-5 14L0 12M-3 17L2 17','#89f4df',.81);
      });
    }
    joint(-2-3*q,1.3*w+2*q,.04*s+.11*q,1,1,()=>{
      stamp('beetle',-43,-34,93,62,()=>{
      P('M-29 -6 L-39 -13 L-35 3 L-39 9 L-21 14Z',G(-13,14,'#7798b0','#242440'),night,2);
      P('M-34 5 Q-33 -22 -12 -24 Q7 -29 23 -7 L17 16 Q-19 25 -34 5Z',G(-24,17,'#5baabc','#37577f','#201835'),night,2.4);
      P('M-30 5 Q-23 -21 -8 -21 Q-19 -13 -19 3 L-14 9Z','#25415e');
      line('M-25 -12 Q-13 -26 2 -19 M-20 -3 L-20 1 L-14 10 M-9 -15 Q-15 1 -4 12','#77e3dc',1.55);
      P('M-5 -17 Q10 -10 9 9 L-1 14 Q-11 -1 -5 -17Z','#466b8d',night,1.6);
      P('M2 -18 Q26 -24 31 1 Q36 13 26 18 Q9 25 4 12 Q9 -6 2 -18Z',G(-19,15,'#80c1ce','#324963','#191731'),night,2.2);
      P('M8 2 L29 -1 Q36 16 21 17 Q3 19 8 2Z',night);
      P('M19 -7 Q40 -11 43 -28 Q50 -4 24 1Z',G(-26,3,'#fff6b6','#e9a952','#973f3d'),night,2.1);
      P('M-1 -13 L10 -16 L21 -8 L32 -13 L29 -1 L20 5 L5 -1Z',G(-17,3,'#9ee8d4','#46798f','#282442'),night,1.7);
      line('M3 -11 L11 -13 L20 -6 L27 -9','#b3fff0');
      H(16,8,11,'#ff7132bb');O(16,8,3.2,4.8,sun);O(28,6,1.65,3.1,sun);
      P('M21 14 Q33 13 37 7 Q36 16 30 18Z',bone,night,1.55);
      jewel(13,-7,3.8,sun,'#ed7828');
      scarabCarving()
      });
      if(q>0){H(17,2,14+q*10,'#ff7845a3');S(15,7,2*q,'white')}
    });
  }
  const tints=['#4affdf','#ff80be','#ff7a29','#ff9146'];
  function render(type,t,q){
    const b=Math.sin(t*3.1);
    pen.lineJoin=pen.lineCap='round';pen.imageSmoothingEnabled=true;
    if(type===3){beetle(t,q);return}
    pen.translate(0,b*2.8-3*q);
    if(q>0){
      pen.save();pen.globalAlpha*=q;
      H(0,0,117,tints[type]+'cb');pen.restore();
    }
    if(type===0)stag(t,q,b);
    if(type===1)moth(t,q,b);
    if(type===2)dragon(t,q,b);
    if(q>.02){
      pen.save();pen.globalAlpha*=q;
      for(let i=0;i<10;i++) {
        const a=i*TAU/10+t*1.2,r=105-39*q+8*Math.sin(t*6+i);
        const x=Math.cos(a)*r,y=Math.sin(a)*r*.8;
        H(x,y,9,tints[type]+'d9');S(x,y,1.65+.55*Math.sin(i+t*9),bone);
      }
      pen.restore();
    }
  }
  let flash;
  return function drawGuardian(type,x,y,face,t,charge=0,hit=0){
    const q=clamp(charge,0,1);
    pen.save();pen.translate(x,y);pen.scale(face,1);
    if(pen.gpu&&type<3){
      pen.flash(hit);render(type,t,q);pen.plane(4)
    }else if(hit>0){
      if(!current(flash))flash=layer(336,270,()=>{});
      const screen=pen;pen=flash.getContext('2d');
      pen.clearRect(0,0,336,270);pen.save();pen.translate(168,135);
      render(type,t,q);pen.restore();
      pen.save();pen.globalCompositeOperation='source-atop';
      pen.globalAlpha=.84*clamp(hit,0,1);pen.fillStyle='#ffffed';pen.fillRect(0,0,336,270);
      pen.restore();pen=screen;
      if(pen.gpu)pen.live('bug',-168,-135,336,270,()=>pen.drawImage(flash,-168,-135));
      else pen.drawImage(flash,-168,-135);
    }else render(type,t,q);
    pen.restore();
  };
})();
