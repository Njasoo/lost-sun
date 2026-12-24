const {chromium}=require('playwright'),path=require('node:path'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
process.chdir(__dirname);
require('node:fs').mkdirSync('screenshots',{recursive:true});
const inputs=require('./relay-inputs.json');
(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true});
try{
 const p=await b.newPage({viewport:{width:1280,height:720}}),errors=[];
 await p.context().setOffline(true);
 p.on('pageerror',e=>{errors.push(e.message);console.error('ERR',e.stack.slice(0,580))});
 p.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,160))});
 await p.addInitScript(()=>{window.requestAnimationFrame=()=>0});
 await p.goto(pathToFileURL(path.resolve(process.argv[2]||'../index.html')).href);
 await p.waitForFunction('typeof ready!=="undefined"&&ready',null,{polling:20,timeout:9000});
 const snap=async n=>{await p.evaluate('render()');await p.screenshot({path:'screenshots/new-'+n+'.png'})};
 await p.evaluate(()=>{muted=true;sfx.setMuted(true)});
 for(let r=0;r<2;r++){
   await p.evaluate(r=>{home();setRole(r)},r);
   await snap('home'+r);
   for(let [key,name] of [['s','look'],['Escape'],['h','guide'],['Escape'],['c','bag'],['c']]){
     await p.keyboard.press(key);if(name)await snap(name+r)
   }
   await p.keyboard.press('q');
   for(let i=0;i<inputs[r].length;i++){
     const result=await p.evaluate(({actions,i})=>{
       if(!arena.chain||arena.chain.index!==i)throw Error('Wrong battle '+state);
       const a=arena,c=a.chain;
       let d=0,h=0,k=0,prev=a.life;
       const held=(code,value)=>{if(value&&!keys.has(code))input(code);if(!value)keys.delete(code)};
       for(const [dir,jump,dash,down,n] of actions){
         held('KeyA',dir<0);held('KeyD',dir>0);
         if(jump){keys.delete('KeyK');input('KeyK')}
         if(dash){keys.delete('KeyL');input('KeyL')}
         held('KeyS',down);held('KeyJ',true);
         for(let j=0;j<n;j++){
           step();k++;
           if(k%53===0)render();
           if(prev>a.life)h++;
           if(a.slash?.hitAt===a.time)d++;
           if(state!=='play'||h)throw Error('Hit '+[i,k,a.life,h,a.time,dir,jump,dash,down]);
         }
       }
       if(!a.ending)throw Error('Did not reach end '+[i,k,a.time,a.enemies.map(e=>e.hp)]);
       for(let k=0;k<31;k++)step();
       render();
       return [h,a.life,a.time.toFixed(2),d,usingGL,progress(),brush?.renderer.gl.getError()]
     },{actions:inputs[r][i],i});
     console.log('Run',r,i+1,result.join(' '));assert.equal(result[0],0);assert.equal(result[4],true);assert.equal(result[5],0);assert.equal(result[6],0);
     if(!r&&(i===0||i===2||i===8))await snap('fin'+i);
     await p.evaluate(()=>{
       let k=0;while(state==='play'&&(arena.ending||arena.chain.rest)&&k<500){step();if(++k%43===0)render()}
       render()
     });
     if(!r&&i>=8)await snap('next'+i);
   }
   assert.deepEqual(await p.evaluate('[arena.chain.done,state,relayBest,progress(),arena.kills,arena.life]'),[12,'victory',12,0,15,6+r]);
   assert.deepEqual(errors,[])
 }
 console.log('PASS both offline WebGL relays, no heal/spells/upgrades/traits or damage, all 24 bouts');
}finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(0,1050));process.exitCode=1})
