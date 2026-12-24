// Las posiciones se miden en una media cancha de 100 × 90.
export const plays=[
{"n":2,"players":[[49,77],[19,49],[83,59],[29,21],[53,25]],"opp":[[31,60]]},
{"n":2,"players":[[59,75],[12,41],[88,36],[44,54],[49,20]],"opp":[[77,51]]},
{"n":2,"players":[[59,78],[18,44],[88,57],[45,46],[45,20]],"opp":[[31,33],[73,44]]},
{"n":2,"players":[[71,76],[20,34],[84,37],[33,52],[57,19]],"opp":[[57,67],[53,46]]},
{"n":2,"players":[[55,78],[19,57],[87,54],[40,56],[56,20]],"opp":[[37,39],[56,41],[72,37]]},
{"n":2,"players":[[38,78],[12,38],[83,31],[60,60],[43,19]],"opp":[[70,47],[42,51],[50,34]]},
{"n":3,"players":[[62,77],[20,50],[85,53],[51,44],[56,24]],"opp":[[68,36],[35,39],[41,64]]},
{"n":3,"players":[[24,77],[21,20],[85,61],[50,52],[57,20]],"opp":[[62,67],[39,20],[67,35]]},
{"n":3,"players":[[29,78],[11,21],[75,58],[46,49],[51,23]],"opp":[[36,22],[55,67],[30,36]]},
{"n":3,"players":[[74,74],[22,44],[84,30],[62,57],[47,21]],"opp":[[78,58],[54,37],[66,26]]},
{"n":3,"players":[[42,76],[20,45],[80,56],[39,56],[55,24]],"opp":[[65,36],[38,34],[58,68]]},
{"n":3,"players":[[62,72],[23,54],[81,41],[62,51],[50,20]],"opp":[[68,32],[40,33],[40,53]]},
{"n":4,"players":[[54,70],[17,48],[76,39],[41,53],[43,19]],"opp":[[32,31],[65,55],[59,28]]},
{"n":4,"players":[[42,72],[19,49],[86,20],[63,59],[46,19]],"opp":[[55,42],[46,55],[65,19]]},
{"n":4,"players":[[72,72],[19,40],[86,17],[36,51],[53,22]],"opp":[[63,48],[52,60],[68,20]]},
{"n":4,"players":[[72,72],[21,36],[88,44],[37,54],[52,21]],"opp":[[54,63],[37,28],[66,30]]},
{"n":4,"players":[[32,76],[18,21],[76,32],[33,46],[54,20]],"opp":[[33,21],[61,47],[48,60]]},
{"n":4,"players":[[23,78],[23,33],[80,59],[39,59],[48,19]],"opp":[[63,38],[55,67],[23,57]]}
];
export function intercepted({players,opp},from,to){
 const [x,y]=players[from],dx=players[to][0]-x,dy=players[to][1]-y;
 return opp.some(([a,b])=>{
  const t=Math.max(0,Math.min(1,((a-x)*dx+(b-y)*dy)/(dx*dx+dy*dy)));
  return Math.hypot(a-x-dx*t,b-y-dy*t)<=5.5;
 });
}
export function reason(play,path,j){
 if(!Number.isInteger(j)||!play.players[j]||path.includes(j))return 'Ese dorsal ya ha tocado el balón.';
 if(j===4&&path.length<play.n)return 'Aún es pronto para pasar al 8. Busca otro dorsal.';
 if(j!==4&&path.length>=play.n)return 'El último pase tiene que llegar al 8.';
 if(intercepted(play,path.at(-1),j))return '¡Pase cortado! Una X se cruza en esa línea.';
 return '';
}
export function solve(play,path=[0]){
 if(path.at(-1)===4)return path;
 for(let j=1;j<=4;j++){
  if(reason(play,path,j))continue;
  const answer=solve(play,[...path,j]);if(answer)return answer;
 }
 return null;
}
export function restore(play,values){
 const path=[0];
 if(Array.isArray(values))for(const j of values.slice(1,5)){
  if(path.at(-1)===4||reason(play,path,j))break;
  path.push(j);
 }
 return path;
}
// El prefijo más largo que aún admite una canasta indica el retroceso mínimo.
export function advice(play,path){
 for(let length=path.length;length>0;length--){
  const solution=solve(play,path.slice(0,length));
  if(solution)return {back:path.length-length,from:path[length-1],to:solution[length]};
 }
 throw Error('Jugada sin solución');
}
