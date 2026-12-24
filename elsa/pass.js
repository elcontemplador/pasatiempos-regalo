import {plays,reason,advice,restore,intercepted} from './playbook.js';
import {readState,saveState} from './storage.js?v=22';
const key='regalo-elsa-pases-v1', titles=['Calentamiento','En equipo','Todo el quinteto'];
const names=['Primer pase','Por la banda','Puerta atrás','Dos caminos','A la esquina','Bajo el aro','Cambio de lado','Pase extra','Sin bote','A campo abierto','Entre líneas','La asistencia','Cinco en pista','Una de estrategia','La trenza','Última posesión','Tiempo muerto','La final'];
const court=`<svg class="floor" viewBox="0 0 100 90" aria-hidden="true">
 <defs>
 <pattern id="wood" width="32" height="12" patternUnits="userSpaceOnUse"><rect width="32" height="12" fill="#edb879"/><path fill="#f3c489" d="M0 0H19V3H0M12 6H32V9H12"/><path fill="#d88b54" opacity=".21" d="M0 9H8V12H0M8 3H23V6H8"/><path stroke="#ad7148" opacity=".34" stroke-width=".13" d="M0 0H32M0 3H32M0 6H32M0 9H32M19 0V3M23 3V6M12 6V9M8 9V12M0 0V3M0 6V9"/></pattern>
 </defs>
 <rect width="100" height="90" fill="url(#wood)"/>
 <g fill="none" stroke="#fff9df" stroke-width=".65">
 <rect x="3" y="3" width="94" height="84"/><path d="M10 3V25A42 42 0 0 0 90 25V3"/>
 <path fill="#297475" d="M34 3H66V40H34Z"/><circle cx="50" cy="40" r="11"/>
 <path d="M38 87a12 12 0 0 1 24 0M41 12a9 9 0 0 0 18 0"/>
 <path d="M31 14H34M31 20H34M31 26H34M31 32H34M66 14H69M66 20H69M66 26H69M66 32H69"/>
 </g>
 <path stroke="#172f40" stroke-width="1.4" d="M41 6H59"/><circle cx="50" cy="9.5" r="2.7" fill="#fff5d5" stroke="#d64a22" stroke-width="1.1"/>
 <g id="pass-lines"></g></svg>`;
const dot=(p)=>'left:'+p[0]+'%;top:'+p[1]/.9+'%';
export function mountPass(root){
 let saved=readState(key),memoryOnly=false;
 let index=Number.isInteger(saved.index)&&plays[saved.index]?saved.index:0;
 const paths=plays.map((p,i)=>restore(p,saved.paths?.[i]));
 const done=plays.map((_,i)=>saved.done?.[i]===true||paths[i].at(-1)===4);
 const backups=plays.map((p,i)=>paths[i].length===1?restore(p,saved.backups?.[i]):[0]);
 root.innerHTML=`<div class="tactic">
  <div class="chalk">
   <div class="gamebar"><label class="sr-only" for="play-level">Elige una jugada</label><select id="play-level"></select><span id="play-count"></span></div>
   <div class="hardwood" role="group" aria-label="Pista. Toca un dorsal o arrastra el balón." aria-describedby="mission">${court}<div id="pieces"></div><span class="game-ball" aria-hidden="true"></span></div>
   <div class="key"><span><i>4</i> Tu equipo</span><span><b>×</b> Defensa</span><span><i class="end">8</i> Destino</span></div>
  </div>
  <div class="coach">
   <div class="eyeline"><span>Minibasket</span><span id="play-record"></span></div>
   <h2 tabindex="-1" id="pases-title">Pase y canasta</h2>

   <p id="mission"></p>
   <div class="route-log" role="img" aria-label="Secuencia de pases"></div>
   <p id="feedback" role="status" aria-live="polite"></p>
   <div id="coach-keys"><button id="pass-undo">Deshacer</button><button id="pass-hint">Dame una pista</button></div>
   <button id="pass-next" hidden>Siguiente jugada →</button>
   <button id="pass-retry">Reiniciar jugada</button>
  </div></div>`;
 const $=s=>root.querySelector(s),board=$('.hardwood'),sel=$('#play-level'),status=$('#feedback');
 // Conservar los progresos de las demás jugadas si hay varias pestañas abiertas.
 function sync(){
  if(memoryOnly)return false;
  const disk=readState(key);
  if(JSON.stringify(saved)===JSON.stringify(disk))return false;
  const was=paths[index].join();
  plays.forEach((play,i)=>{
   paths[i]=restore(play,disk.paths?.[i]);
   done[i]=disk.done?.[i]===true||paths[i].at(-1)===4;
   backups[i]=paths[i].length===1?restore(play,disk.backups?.[i]):[0];
  });
  saved=disk;
  start();
  if(was===paths[index].join())return false;
  status.textContent='Jugada actualizada desde otra pestaña. '+status.textContent;
  return true;
 }
 function save(){
  saved={index,paths,done,backups};
  memoryOnly=!saveState(key,saved);
 }
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)sync()});
 window.addEventListener('focus',sync);
 function start(){
  cancelDrag();
  $('.game-ball').getAnimations?.().forEach(anim=>anim.cancel());
  sel.innerHTML=titles.map((title,k)=>'<optgroup label="'+title+'">'+names.slice(k*6,k*6+6).map((name,t)=>{
   const i=k*6+t;return '<option value="'+i+'">'+(done[i]?'✓ ':'')+String(i+1).padStart(2,'0')+' · '+name+'</option>';
  }).join('')+'</optgroup>').join('');
  sel.value=String(index);
  const play=plays[index];
  $('#pieces').innerHTML=play.opp.map(p=>'<span class="defender" style="'+dot(p)+'" aria-hidden="true">×</span>').join('')+play.players.map((p,i)=>'<button data-player="'+i+'" style="'+dot(p)+'">'+(i+4)+'</button>').join('');
  $('#mission').innerHTML='Del <strong>4 al 8 en '+play.n+' pases</strong>. Toca o arrastra el balón. Evita las <strong>X</strong> y no repitas dorsal.';
  draw();
 }
 function draw(message='',bad=-1,tip=-1){
  cancelDrag();
  const play=plays[index],path=paths[index],owner=path.at(-1),won=owner===4;
  if(won)done[index]=true;
  const count=done.filter(Boolean).length;
  const help=won?null:advice(play,path);
  $('#play-count').textContent='Pases '+(path.length-1)+' / '+play.n;
  $('#play-record').textContent=count+' de 18 resueltas';
  root.classList.toggle('scored',won);
  const pts=play.players,line=(a,b,color)=>'<line x1="'+pts[a][0]+'" y1="'+pts[a][1]+'" x2="'+pts[b][0]+'" y2="'+pts[b][1]+'" stroke="'+color+'" stroke-width="1" stroke-dasharray="2 1.4"/>';
  $('#pass-lines').innerHTML=path.slice(1).map((j,i)=>line(path[i],j,'#173545')).join('')+(bad>-1?line(owner,bad,'#b52f1c'):tip>-1?line(owner,tip,'#fff'):'');
  $('.game-ball').style.cssText=dot(won?[50,9.5]:[pts[owner][0]+5.1,pts[owner][1]-4]);
  for(const node of root.querySelectorAll('[data-player]')){
   const j=Number(node.dataset.player);
   node.classList.toggle('owner',j===owner);node.classList.toggle('hinted',j===tip);
   node.classList.toggle('used',path.includes(j)&&j!==owner);
   node.setAttribute('aria-disabled',String(won||path.includes(j)));
   node.setAttribute('aria-label','Dorsal '+(j+4)+(j===owner?', con el balón':path.includes(j)?', ya recibió':j===4?', destino':'')+(j===tip?', pase sugerido':'')+(!won&&!path.includes(j)&&intercepted(play,owner,j)?', defensa en la línea de pase':''));
  }
  $('.route-log').setAttribute('aria-label','Secuencia de pases: '+path.map(j=>j+4).join(', '));
  $('.route-log').innerHTML=Array.from({length:play.n+1},(_,i)=>(i?' <span>→</span> ':'')+'<b class="'+(i<path.length?'filled':'')+'">'+(i<path.length?path[i]+4:i===play.n?'8':'?')+'</b>').join('');
  $('#coach-keys').hidden=won;$('#pass-next').hidden=!won;const recover=backups[index].length>1&&path.length===1;
  $('#pass-undo').disabled=path.length===1&&!recover;
  $('#pass-undo').textContent=recover?'Recuperar':'Deshacer';
  $('#pass-hint').textContent=help?.back?'Volver al '+(help.from+4):'Dame una pista';
  $('#pass-retry').disabled=path.length===1;$('#pass-retry').textContent=won?'Repetir jugada':'Reiniciar jugada';
  if(won){
    sel.selectedOptions[0].textContent='✓ '+String(index+1).padStart(2,'0')+' · '+names[index];
    $('#pass-next').textContent=count===plays.length?'Jugar otra vez →':'Siguiente jugada →';
  }
  status.textContent=won?(count===18?'¡18 de 18, Elsa! Blackie te guarda un sitio en el sofá.':'¡Canasta! '+(play.n===4?'Ha participado todo el equipo.':'El 8 recibe y anota.')):message||(help.back?'Sin salida. Deshaz '+help.back+(help.back===1?' pase':' pases')+' para volver al '+(help.from+4)+'.':path.length===1?'Empieza el 4. ¿A quién se la pasas?':path.length===play.n?'¡Ahora al 8!':'Tiene el balón el '+(owner+4)+'. Busca el siguiente pase.');
 }
 function change(i){sync();index=i;start();save()}
 // Mantener el campo y la botonera visibles al cambiar de jugada o girar.
 function fit(){
  if(root.hidden||innerWidth>960||document.querySelector('dialog[open]'))return;
  const nav=document.getElementById('mobile-nav').getBoundingClientRect();
  const top=nav.bottom+5,bottom=innerHeight-6;
  const area=$('.chalk').getBoundingClientRect();
  const action=($('#pass-next').hidden?$('#coach-keys'):$('#pass-next')).getBoundingClientRect();
  const start=Math.min(area.top,action.top),end=Math.max(area.bottom,action.bottom);
  if(start>=top&&end<=bottom)return;
  const delta=start<top?start-top:Math.min(end-bottom,board.getBoundingClientRect().top-top);
  window.scrollBy({top:delta,behavior:'instant'});
 }
 function focusNext(){
  const target=$('#pass-next').hidden?$('#pases-title'):$('#pass-next');
  target.focus({preventScroll:true});
  if(innerWidth<=960){document.getElementById('main').scrollIntoView({block:'start',behavior:'instant'});fit()}else if(target.id==='pass-next')target.scrollIntoView({block:'nearest'});
 }
 sel.onchange=()=>{change(Number(sel.value));fit()};
 function pass(j){
  if(sync()||paths[index].at(-1)===4)return;
  const play=plays[index],path=paths[index],error=reason(play,path,j);
  if(error){draw(error,error.includes('cortado')?j:-1);fit();return}
  backups[index]=[0];path.push(j);draw();save();
  if(j===4){
   const ball=$('.game-ball'),pt=play.players;
   if(ball.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const keyframe=([x,y])=>({left:x+'%',top:y/.9+'%'});
    ball.animate([keyframe(pt[path.at(-2)]),{...keyframe(pt[4]),offset:.5},keyframe([50,9.5])],{duration:480,easing:'ease-in-out'});
   }
   focusNext();
  }else fit();
 }
 let drag=null,skip=false;
 function cancelDrag(){
  if(!drag)return;
  const {id,line}=drag;drag=null;
  line.remove();board.querySelector('.target')?.classList.remove('target');
  if(board.hasPointerCapture(id))board.releasePointerCapture(id);
 }
 board.addEventListener('pointerdown',e=>{
  if(!e.isPrimary){cancelDrag();return}
  if(e.button!==0)return;
  skip=false;
  if(drag||!e.target.closest('.owner,.game-ball')||paths[index].at(-1)===4)return;
  const line=document.createElementNS('http://www.w3.org/2000/svg','line');
  const owner=paths[index].at(-1),[x,y]=plays[index].players[owner];
  line.setAttribute('x1',x);line.setAttribute('y1',y);line.setAttribute('class','aim');
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,line,owner};
  board.setPointerCapture(e.pointerId);
 });
 function aim(e){
  const r=board.getBoundingClientRect(),x=(e.clientX-r.left)*100/r.width,y=(e.clientY-r.top)*90/r.height;
  const {line,owner}=drag;
  if(!skip&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return -1;
  skip=true;
  line.setAttribute('x2',x);line.setAttribute('y2',y);$('#pass-lines').append(line);
  let nearest=-1,distance=Math.max(7,2200/r.width);
  plays[index].players.forEach(([a,b],j)=>{
   const d=Math.hypot(a-x,b-y);if(j!==owner&&d<distance){nearest=j;distance=d}
  });
  board.querySelectorAll('[data-player]').forEach((el,j)=>el.classList.toggle('target',j===nearest));
  return nearest;
 }
 // Un arrastre rápido no debe iniciar desplazamiento inercial ni consumir el toque siguiente.
 board.addEventListener('touchmove',e=>{
  if(drag&&e.touches.length===1&&e.cancelable)e.preventDefault();
 },{passive:false});
 board.addEventListener('pointermove',e=>{if(drag?.id===e.pointerId)aim(e)});
 board.addEventListener('pointerup',e=>{
  if(drag?.id!==e.pointerId)return;
  const j=aim(e);cancelDrag();if(j>=0)pass(j);
 });
 for(const kind of ['lostpointercapture','pointercancel'])board.addEventListener(kind,e=>{if(drag?.id===e.pointerId)cancelDrag()});
 window.addEventListener('blur',cancelDrag);
 window.addEventListener('resize',cancelDrag);
 board.addEventListener('click',e=>{
  const player=e.target.closest('[data-player]');
  if(player&&!(skip&&e.detail)&&!drag)pass(Number(player.dataset.player));
 });
 $('#pass-undo').onclick=()=>{
  if(sync())return;
  if(paths[index].length>1)paths[index].pop();
  else paths[index]=backups[index].slice();
  backups[index]=[0];draw();save();fit();
 };
 $('#pass-hint').onclick=()=>{
  if(sync()||paths[index].at(-1)===4)return;
  const path=paths[index],help=advice(plays[index],path);
  if(help.back){path.splice(-help.back);save()}
  draw('Pasa del '+(help.from+4)+' al '+(help.to+4)+'.',-1,help.to);fit();
 };
 $('#pass-retry').onclick=()=>{
  if(sync())return;
  backups[index]=paths[index].at(-1)===4?[0]:paths[index].slice();
  paths[index]=[0];start();save();focusNext();
 };
 $('#pass-next').onclick=()=>{
  if(sync()||paths[index].at(-1)!==4)return;
  let i=(index+1)%plays.length;
  if(!done.every(Boolean)){while(done[i])i=(i+1)%plays.length}
  else if(paths[i].at(-1)===4)paths[i]=[0];
  index=i;start();save();focusNext();
 };
 start();
 return {fit,surprise:()=>{const options=plays.map((_,i)=>i).filter(i=>!done[i]&&i!==index);if(options.length)change(options[Math.floor(Math.random()*options.length)]);return 'Pase y canasta · '+names[index]}};
}