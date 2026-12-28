// Permanent detail belongs to the part, never to the frame. The leading
// edges face the same pale, overhead light as the stage illustrations.
function enamel(x,y,w,h,...colors){
  const g=pen.createLinearGradient(x,y,w,h);
  colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));
  return g
}
function incise(d,c='#fff2b4',w=.48){path(d,null,c,w)}
function fleck(x,y,r,c){oval(x,y,r,r,c)}
function engrave(shape,fn){
  pen.save();pen.clip(new Path2D(shape));fn();pen.restore()
}
// Local seeded flecks keep the combat RNG and animated poses independent.
function facets(seed,x,y,w,h,n,c,a=.46){
  for(let i=0;i<n;i++){
    seed=Math.imul(seed,1664525)+1013904223|0;
    const u=(seed>>>16)/65536,v=(seed&65535)/65536;
    fleck(x+w*u,y+h*v,a*(.18+(seed>>>28)/18),c)
  }
}
// Original wardrobe silhouettes, cached at the joints that move separately.
function anklePiece(id,front){
  path('M-4 0 Q-5 11 -3 18 Q-1 21 6 18 L4 15 L2 1Z',front?'#22455e':'#10283d','#040d20',2.7);
  path('M-3 14L3 12',null,'#4d97a8',1.3)
}
function spiritEyes(id,closed){
  const fox=id===3,c=id===6?'#ffca4e':fox?'#5e1025':'#b2fbff';
  pairArt(()=>{
    if(!closed&&!fox)halo(9,1,8,id===6?'#ff6a1aa3':'#77faffaa');
    path(closed?'M4 2 L13 0':'M4 2 Q10 0 15 -3 Q13 5 4 2Z',closed?null:c,c,1.1);
    if(!closed&&fox)oval(11,1,1.2,1.5,gold)
  })
}
function silkKnot(){
  path('M0 0 L0 10',null,'#ffdf8a',1.4);oval(0,10,3,3,'#c93126',gold,.9);
  path('M0 12 L4 20 L-3 21Z','#ea3e2a','#080d20',1)
}
