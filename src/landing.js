// The player is the live in-game puppet. The cliff, orbit and menu occupy
// independent areas of the frame so an outfit change never moves a target.
function titleMark(){
 const x=266;
 pen.save();pen.translate(x,174);
 // The broken circle behind 的 echoes the eclipsed sun on the right.
 halo(0,-3,87,'#f4a74335');
 for(let d=0;d<2;d++){
   pen.save();pen.rotate(Math.PI*d);
   for(let i=-8;i<=8;i++){
     pen.save();pen.rotate(i*.082);
     const r=i===0?(d?73:87):i%4?58:65;
     path('M-1 -47L0 -'+r+'L1 -47Z',i%4?'#ddb0669c':parchment);
     pen.restore()
   }
   pen.beginPath();pen.arc(0,0,54,-2.48,-.67);
   pen.strokeStyle='#e4af60';pen.lineWidth=1.25;pen.stroke();
   pen.beginPath();pen.arc(0,0,47,-2.58,-.51);pen.strokeStyle=parchment;pen.stroke();
   diamond(0,-66,4.8,'#1e2b30',parchment,1.4);
   pen.restore()
 }
 const fill=grad(-50,48,'#fff8df','#fff4d1','#ffdfa0','#dc9d4c');
 const name='失落的太陽';
 for(let i=0;i<5;i++){
   const dx=[-175,-78,0,77,173][i],dy=[-5,3,2,1,-5][i];
   const n=[97,88,48,95,95][i];
   pen.save();pen.shadowColor='#020d17';pen.shadowBlur=9;pen.shadowOffsetY=4;
   txt(name[i],dx,dy,n,fill,750,'center',1.6,serif);pen.restore()
 }
 glint(-155,-41,3.1,'#fffde5');glint(125,31,2.3,'#ffefbd');
 pen.restore();
 const str='THE LOST SUN';
 for(let i=0;i<str.length;i++)txt(str[i],x+(i-(str.length-1)/2)*16,264,15,'#ffe7ab',600,'center',0,figures);
 titleFlanks(x,264,112,81,'#e2b668');
}
function modeMark(id,x,y,c){
 pen.save();pen.translate(x,y);pen.lineCap=pen.lineJoin='round';
 const line=(d,w=1.8)=>path(d,null,c,w);
 if(id==='journey'){
   line('M-20 13L-5 -10L1 0L9 -8L21 13ZM-9 -4L-6 -2L-3 -4M-7 13L1 0M4 -2L9 2L12 -2',2.1);
   pen.beginPath();pen.arc(6,-8,7,-Math.PI,-.31);pen.strokeStyle=c;pen.lineWidth=1.8;pen.stroke();
   line('M-17 -1L-14 -6L-12 -5M6 -18V-21M16 -15L19 -17M-3 -15L-5 -17',1.5)
 }else if(id==='relay'){
   for(const d of [1,-1]){
     pen.save();pen.scale(d,1);
     path('M-17 -18L-10 -15L8 7L5 10L-15 -10Z',c,'#112234',1.4);
     line('M2 13L13 2M8 8L15 15',2.8);diamond(16,16,3,c);pen.restore()
   }
   glint(0,-12,1.9,c)
 }else{
   line('M0 0C-8 -12 -19 -12 -19 0C-19 11 -9 12 0 0C9 -12 19 -11 19 0C19 12 8 12 0 0Z',2.7);
   glint(0,-12,1.75,c);glint(0,12,1.75,c)
 }
 pen.restore()
}
function modeButton(id,label,main=false){
 const {x,y,w,h}=ui[id],hot=hover===id,pressed=down===id;
 const face=main?'#1b2730':hot?parchment:pearl,metal=main?'#73522e':hot?parchment:'#dfbf81';
 const brush=uiSheet(id,w+56,h+22,+hot,()=>{
   pen.translate(28,11);
   const k=h/2;
   const outline='M0 17L17 0H'+(w-17)+'L'+w+' 17V'+(h-17)+'L'+(w-17)+' '+h+'H17L0 '+(h-17)+'Z';
   pen.save();pen.shadowColor=main?'#ffbf5061':'#02091488';pen.shadowBlur=main?16:8;pen.shadowOffsetY=2;
   path(outline,main?grad(0,h,hot?'#ffffd8':'#ffefb1','#ffd481',hot?'#f6c36b':'#e5ac54'):
       hgrad(0,w,hot?'#255061':'#173649f7',hot?'#1c4157':'#0b2336f2','#071723ed'),
       main||hot?'#ffecae':'#a78d63',1.5);
   pen.restore();
   pane(5,5,w-10,h-10,13,null,main?'#976020a6':'#9db5ad34');
   if(main){
     pen.save();bevel(4,4,w-8,h-8,12);pen.clip();
     pen.translate(59,k);pen.globalAlpha=.055;
     for(let i=0;i<46;i++){
       pen.rotate(TAU/46);path('M10 0L162 -6L162 0Z','#714517')
     }
     pen.restore()
   }
   for(const d of [-1,1]){
     pen.save();pen.translate(d<0?w:0,0);pen.scale(d,1);
     path('M1 17L17 1H59L18 3L3 18L1 32Z',main?'#fff8d4':'#eac786');
     pen.translate(0,h);pen.scale(1,-1);
     path('M1 17L17 1H59L18 3L3 18L1 32Z',main?'#fff8d4':'#eac786');
     pen.restore()
   }
   modeMark(id,57,k,main?'#453521':metal);
   box(103,k-20,1,40,grad(k-20,k+20,metal+'00',metal+'af',metal+'00'));
   diamond(103,k,3.1,metal);
   const space=label.length===2?9:5;
   for(let i=0;i<label.length;i++)txt(label[i],149+(31+space)*i,k-1,main?31:28,face,700,'center',0,serif);
   pen.save();pen.translate(w-44+(hot?5:0),k);
   path('M-7 -10L6 0L-7 10L0 0Z',metal);
   diamond(-10,0,2.4,metal);pen.restore();
 });
 paint(brush,x-28+(hot?4:0),y-11+(pressed?2:0))
}
function drawTitleRoles(){
 const y=560,center=910;
 txt(skins[skin].name,center,y,23,pearl,700,'center',2,serif);
 titleFlanks(center,y,61,79,'#e8c88d');
 for(let i=0;i<2;i++){
   const id='role'+i,{x,y,w,h}=ui[id],on=role===i,hot=hover===id;
   const c=on?parchment:hot?pearl:'#b6ced4';
   pen.save();pen.translate(x,y+(down===id?2:0));
   pane(2,3,w-4,h-6,13,on?grad(3,h-3,'#3f4238fa','#202729fa'):hot?'#1b3648':'#071824ec',
        on?parchment:hot?'#d8e2d7':'#7999a3',on?1.9:1.2);
   if(on){
     pane(7,8,w-14,h-16,10,null,'#e7be7457');
     diamond(w-24,h/2,10,parchment);glyph('check',w-24,h/2,ink,.56)
   }
   pen.save();pen.translate(41,h/2);
   if(i)katana(-19,18,-.77,.71,skins[looks[i]].id);
   else if(skins[looks[i]].id===7)frogPearl(0,18);
   else if(skins[looks[i]].id===5)shuriken(.74,1.26);
   else{halo(0,0,25,'#ffc45c69');Powers.star(19)}
   pen.restore();txt(i?'近戰':'遠程',100,h/2-1,24,c,700,'center',0,serif);
   pen.restore()
 }
}
function landing(t){
 if(motionPreference.matches)t=0;
 paint(uiSheet('cover',1280,720,0,()=>{
   box(0,0,680,720,hgrad(0,680,'#02081354','#05121c34','#030b1200'));
   box(0,492,1280,228,grad(492,720,'#03101c00','#030d1852','#030d18b4'));
   box(0,0,1280,92,grad(0,92,'#000b1657','#00091800'));
   titleMark();rule(36,580,462,'#cfb279');rule(36,666,462,'#cfb279',.38);

 }),0,0);
 fragmentCount(72,49);
 modeButton('journey','闖關冒險',true);
 modeButton('relay','連戰');
 modeButton('survival','無盡生存');
 pen.save();
 for(let i=0;i<36;i++){
   const k=(i*.618+t*(.04+.007*(i%3)))%1;
   const x=538+(i*233%670)+14*Math.sin(2*k+i),y=515-k*325;
   pen.globalAlpha=.92*Math.sin(Math.PI*k)**2;
   if(i%4)oval(x,y,.8+i%2*.45,.8+i%2*.45,'#ffe089');
   else glint(x,y,1.05+.53*Math.sin(t*2+i),'#fff4c5')
 }
 pen.restore();
 const x=910+skins[skin].homeX;
 oval(910,522,85,8,'#06142096');
 oval(910,521,50,5,'#04111ddc');
 halo(907,427,128,'#fff7b093');
 drawHero(x,521,1,skins[skin].size,'idle',0,t%4.4>4.27,0);
 drawTitleRoles()
}
