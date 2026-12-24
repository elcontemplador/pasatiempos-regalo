// Las posiciones son índices por filas. Cada impulso termina en una pared
// o al cruzar el portal con el inventario completo.
export const vectors = {U:[0,-1],R:[1,0],D:[0,1],L:[-1,0]};
export const directions = Object.keys(vectors);
export function unpack(rows) {
  const size=rows.length, gems=[], walls=new Set();
  let start, exit;
  [...rows.join('')].forEach((ch,i)=>{
    if(ch==='#') walls.add(i);
    if(ch==='*') gems.push(i);
    if(ch==='@') start=i;
    if(ch==='O') exit=i;
  });
  return {size,walls,gems,start,exit,all:(1<<gems.length)-1};
}
export function ready(map){return {at:map.start, collected:0};}
export function complete(map,state){return state.at===map.exit && state.collected===map.all;}
export function slide(map,state,dir){
  if(!directions.includes(dir)||complete(map,state)) return state;
  const [dx,dy]=vectors[dir], n=map.size;
  let {at,collected}=state;
  while(true){
    const x=at%n+dx, y=Math.floor(at/n)+dy;
    if(x<0||x>=n||y<0||y>=n||map.walls.has(y*n+x)) break;
    at=y*n+x;
    const gem=map.gems.indexOf(at);
    if(gem!==-1) collected|=1<<gem;
    if(at===map.exit && collected===map.all)break;
  }
  return at===state.at?state:{at,collected};
}
export function restore(map,history){
  let current=ready(map),valid='';
  if(typeof history==='string'){
    for(const dir of history){
      const next=slide(map,current,dir);
      if(next===current) break;
      valid+=dir; current=next;
    }
  }
  return {current,history:valid};
}
const key=s=>s.at*256+s.collected;
// Búsqueda en anchura. La pista nace del estado real y no de la posición inicial.
export function solve(map,initial=ready(map)){
  const queue=[[initial,'']], seen=new Set([key(initial)]);
  for(let i=0;i<queue.length;i++){
    const [current,steps]=queue[i];
    if(complete(map,current))return steps;
    for(const d of directions){
      const next=slide(map,current,d);
      if(seen.has(key(next)))continue;
      seen.add(key(next));queue.push([next,steps+d]);
    }
  }
  return null;
}
