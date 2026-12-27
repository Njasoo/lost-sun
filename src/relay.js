// One arena per run. Keep the runner, powers (including timed effects),
// shields, cooldowns, combo clock, weapon progress and inventory in place.
const rounds=[[0],[1],[2],[3],[4],[5],[6],[7],[8],[0,1],[3,4],[5,7]];
const roundTitle=i=>rounds[i].map(l=>chapters[l].boss).join(' × ');
let relayBest=clamp(Math.floor(+readLocal('relayBest',0))||0,0,rounds.length);
function relayStart(){
  if(!ready)return;
  syncRole();
  arena=new Arena(0,progress(),role,{time:0,kills:0,relay:true});
  arena.forge=forge;arena.trait=equipped[role];
  arena.chain={index:0,done:0,start:0,rest:0};
  record=firstClear=false;last=performance.now();accumulator=0;
  changeState('play');sfx.play('start')
}
function roundClear(a){
  const c=a.chain;
  c.done++;
  if(c.done>relayBest){relayBest=c.done;saveLocal('relayBest',relayBest)}
  if(c.done===rounds.length)return;
  c.rest=1.05;
  a.won=false;a.field=null;a.shots.length=a.motifs.length=a.friendly.length=0;
  a.powers.stars.length=0;
  if(!a.role)a.powers.effects[2]=null;
  jumpEdges.length=skills.length=0;downEdge=dashEdge=attackEdge=false;
  a.jBuffer=0;tapDir=0;
}
function nextDuel(a){
  const c=a.chain,seq=rounds[++c.index];
  c.start=a.time;c.rest=0;
  a.level=seq[0];a.rank=Math.min(a.level,2);a.pair=seq.length===2;
  a.contacts=[];a.rings=[];a.groundStrikes=[];a.fx=[];a.ghosts=[];
  a.beginRoom();
  if(a.pair){
    const partner=a.addEnemy('boss');
    [a.boss,partner].forEach((e,j)=>{
      e.variant=seq[j];e.lane=j;
      e.hp=e.maxHp=Math.ceil(RELAY_HP[e.variant]*.55);
      e.x=a.cam+(j?968:312);e.y=floorHeight(e.variant)||405;
      e.until=j?2.25:.95;
    });
  }
  syncScore();
}
// Duos use the bosses' portable moves, with separate clocks and health.
// A full-arena wall or flood is never scheduled during a duet.
function pairMove(a,e,dt){
  const p=a.player,side=e.lane?1:-1;
  e.windup=Math.max(0,e.windup-dt);
  if(!e.windup){
    e.x=a.cam+640+side*(306+94*Math.sin(e.age*1.3+e.variant));
    e.y=floorHeight(e.variant)||417+74*Math.sin(e.age*1.95+e.lane*2);
    e.face=p.x>e.x?1:-1;
  }
  if(e.until<=0){
    const move=(e.fired++ + e.lane)%2;
    sendMotif(a,e,move);
    e.until=a.enemies.length===1?(e.phase===2?1.58:1.92):2.60;
  }
}
function relayHUD(a){
  const c=a.chain;
  if(!c)return;
  if(a.pair&&!c.rest&&!a.ending){
    const seq=rounds[c.index];
    for(let i=0;i<2;i++){
      const b=a.enemies.find(e=>e.lane===i),x=363+i*280,clr=chapters[seq[i]].color;
      battleStrip.panel('pair'+i,x,17,273,61,b?clr:'#627986');
      txt(chapters[seq[i]].boss,x+18,40,20,b?ice:'#8aa5b5',700,'left');
      txt(b?b.hp+' / '+b.maxHp:'擊破',x+255,40,18,b?gold:'#8aa5b5',600,'right');
      pane(x+17,57,239,9,3,'#372432');
      if(b)pane(x+17,57,239*b.hp/b.maxHp,9,Math.min(3,119*b.hp/b.maxHp),clr)
    }
  }
  if(c.rest){
    const next=c.done;
    battleStrip.panel('nextRound',417,169,446,82,'#e1c390');
    txt('連戰　'+(next+1)+' / '+rounds.length,640,191,18,gold);
    txt(roundTitle(next),640,225,28,ice,700,'center',0,serif);
  }
  if(c.rest)return;
  if(!touch)txt('連戰　'+(c.index+1)+' / '+rounds.length,1238,682,19,gold,600,'right');
  else txt('連戰 '+(c.index+1)+' / '+rounds.length,1230,108,17,gold,600,'right',3)
}
