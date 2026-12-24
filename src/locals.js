// Local coordinates for regional patrols. All animated parts use transforms
// so the WebGL atlas reuses the same curves at every animation frame.
function drawLocal(e,charge){
  const l=e.variant,b=e.lesson,t=e.age,c=chapters[l].color;
  const P=(d,f,s=ink,w=1.9)=>path(d,f,s,w);
  const shell=grad(-31,27,ice,c,['#21644c','#933f83','#a03527','#5278ab','#19718a','#9b5727','#216d63','#535296','#8d3f4a'][l]);
  const dark='#10213b',silver='#e9fbff',golden='#ffd384';
  const both=fn=>{for(const sign of [-1,1]){pen.save();pen.scale(sign,1);fn();pen.restore()}};
  const bead=(x,y,r)=>{oval(x,y,r,r,dark,c,1.7);glint(x,y,r*.56,ice)};
  const flap=Math.sin(t*7),wave=Math.sin(t*3.1);
  pen.save();pen.scale(e.face||1,1);
  if(charge)halo(0,2,32+charge*17,c+'9b');
  pen.rotate((b?.065:.03)*wave-.1*charge);
  if(l===0){
    if(!b){
      both(()=>{pen.rotate(flap*.09);
        P('M0 7Q-9 25 -25 28L-17 11L-34 16Q-28 -5 -11 -9Z',shell);
        P('M-7 -6Q-31 -15 -29 -33L-17 -26L-12 -36L-5 -21Z',shell);
        path('M-9 -11L-24 -27',null,'#195141',1.5)
      });
      P('M-20 -11Q-22 -23 0 -23Q24 -22 19 -1L11 17L1 24L-12 16Z',grad(-21,24,'#ffedb7','#965e42','#342635'));
      both(()=>{P('M-17 -6Q-6 -9 -4 6L-14 4Z',c);glint(-10,-1,2,ice)});
      glint(0,-15,3,golden);
    }else{
      both(()=>{pen.rotate(flap*.24);P('M-6 -9Q-44 -6 -44 -28Q-17 -33 -6 -9Z',shell);path('M-10 -12L-38 -24',null,ice,1)});
      P('M-20 -10Q-24 14 0 29Q25 15 20 -11Z',grad(-11,30,'#ffe5a1','#95523d','#492636'));
      P('M-28 -8Q-22 -24 -5 -23L1 -33L6 -23Q26 -19 27 -6L8 -8L0 -2L-10 -7Z',shell);bead(0,7,8)
    }
  }else if(l===1){
    both(()=>{
      pen.scale(.79+.21*flap,1);pen.rotate(b?.36:-.12);
      if(!b){
        P('M-4 4C-45 1 -52 -40 -29 -32L-11 -19Z',shell);
        P('M-3 3C-22 -6 -41 12 -24 28L-10 23Z',shell);
        path('M-5 1Q-21 -9 -30 -25M-7 4L-24 18',null,'#852956',1.8);
        glint(-23,-12,5,ice)
      }else{
        pen.rotate(wave*.26);
        P('M0 15Q-31 3 -24 -29L-7 -19L0 -37L6 9Z',shell);
        P('M0 5Q-12 14 -30 9Q-26 27 0 22Z','#7bbca3')
      }
    });
    if(!b){oval(0,0,6,22,dark,golden,1.4);path('M0 -15L-10 -29M1 -15L11 -29',null,golden,2)}
    bead(0,b?5:-4,8)
  }else if(l===2||l===3){
    if(b&&l===2){
      P('M-20 19Q-33 -5 -4 -36Q20 -30 25 4Q25 29 -5 30Z',grad(-29,28,'#f69b33','#942f35','#331b30'));
      P('M-21 -9L-6 -6L2 -14L7 -3L22 -10L10 7L0 2L-5 11Z',golden);
      both(()=>{pen.rotate(.18*flap);P('M-13 19L-33 10L-39 -13L-25 -2L-26 -15L-15 -6Z',shell)});bead(0,7,8)
    }else{
      pen.save();pen.rotate(wave*.16);
      P(l===2?'M-6 17Q-57 34 -44 -18L-34 -4L-31 -14Q-33 10 -3 2Z':'M-6 7Q-33 15 -47 -15L-48 0L-56 -3Q-43 28 -10 18Z',shell);
      if(b){pen.rotate(.39*flap);P('M1 11L-34 -1L-51 -36L-18 -25L-25 -37L6 -18Z',shell)}
      pen.restore();
      P('M-21 -4L-11 -20L-2 -14L7 -33L15 -17L29 -23L27 -5L42 1L30 11L12 12L21 26L6 24L-2 16L-16 28L-28 26L-20 13L-31 5Z',shell);
      P(l===2?'M3 -15L-16 -32L5 -26L14 -13Z':'M-11 -16L0 3L-12 18L-14 8L-26 14Z',l===2?golden:silver);
      P('M9 -9L27 -7L18 0Z',dark);glint(21,-6,2.3,ice);
      path('M23 6L36 4',null,dark,1.7)
    }
  }else if(l===4){
    if(b){
      for(let i=-2;i<3;i++){
        pen.save();pen.translate(i*8,6);pen.rotate(.29*Math.sin(t*5+i));
        path('M0 0Q-7 14 0 20Q7 27 0 34',null,i%2?c:silver,2.6);pen.restore()
      }
      P('M-32 8Q-29 -32 0 -32Q29 -30 32 8L19 4L11 12L0 6L-11 12L-21 4Z',shell);
      path('M-18 -6Q-14 -22 -3 -24',null,ice,3);bead(3,-5,7)
    }else{
      P('M-23 -3L-42 -24L-43 16L-24 7L-8 25L19 18L37 0L18 -11L9 -30Z',shell);
      oval(-6,-1,22,22,'#164363',ice,2);
      path('M-19 11C-41 -17 16 -37 10 -1C5 27 -21 9 -11 -1Q-8 -7 -3 0',null,c,4);
      glint(21,0,3,ice)
    }
  }else if(l===5){
    if(!b){
      P('M-24 23L-16 -13L10 -22L29 18L7 26Z','#953940');
      P('M-16 -5L-18 -24L4 -34L22 -19L24 3L5 11Z',shell);
      P('M1 -15L24 -11L17 -5L6 -6Z',dark);glint(13,-10,2,ice);
      P('M-34 -6L-10 -14L0 -4L-3 17L-19 30L-31 17Z',shell);
      path('M0 11L40 -1',null,golden,4);P('M32 -7L53 -6L37 4Z',ice)
    }else{
      both(()=>{pen.rotate(.22*wave);P('M-5 9L-40 -18L-17 -16L-21 -30L-6 -18Z',shell)});
      P('M-5 -25H5L8 17L0 37L-8 17Z',shell);path('M-19 -9H19',null,golden,6);bead(0,-8,8)
    }
  }else if(l===6){
    if(b){
      P('M-9 -29H9L12 -2H-12Z',shell);
      pen.rotate(.21*wave);rect(-33,-9,66,31,8,grad(-9,23,golden,'#885130','#393028'),ink,2);
      both(()=>rect(-28,-11,7,35,3,c,ink,1.5));bead(0,6,10)
    }else{
      both(()=>{pen.rotate(.3*flap);P('M0 -15Q-28 -32 -39 -9L-22 -6L-29 2L-1 -1Z',shell)});
      P('M-28 13L-18 4Q-23 -25 -4 -24L1 -34L6 -24Q24 -19 18 2L27 13Z',shell);
      path('M0 11L0 28',null,golden,2);bead(0,24,6);bead(0,-4,7)
    }
  }else{
    pen.rotate(t*(b?-1:1)*.88);
    if(l===7){
      oval(0,0,24,24,grad(-24,24,'#776ed2','#15204c'),c,2);
      for(let i=0;i<(b?3:2);i++){pen.rotate(b?TAU/3:TAU/4);oval(0,0,41,14,null,b?golden:c,2.4);glint(39,0,3.1,ice)}
      if(b)P('M-8 -21Q-13 14 22 7Q-3 36 -20 5Z',ice);else glint(0,0,9,ice)
    }else{
      for(let i=0;i<(b?4:8);i++){pen.rotate(b?TAU/4:TAU/8);P(b?'M-9 -12L-6 -44L3 -32L6 -12Z':'M-9 -14Q-21 -34 3 -38L0 -28L12 -21Z',shell)}
      oval(0,0,21,21,dark,golden,3);if(b)path('M0 14V-16',null,c,4);else glint(0,0,5,golden)
    }
  }
  if(charge)glint(9,-8,charge*6,ice);
  pen.restore()
}
