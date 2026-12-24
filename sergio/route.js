import {directions, unpack, restore, slide, solve, complete, ready} from './route-engine.js';
import {levels} from './levels.js';
import {readState, saveState} from './storage.js?v=22';

const key='regalo-sergio-ruta-v1';
const worlds=['Bahía de neón','La gruta de amatista','El puerto del cielo'];
const labels={U:'Arriba',R:'Derecha',D:'Abajo',L:'Izquierda'};
const arrows={U:'↑',R:'→',D:'↓',L:'←'};
const keys={ArrowUp:'U',ArrowRight:'R',ArrowDown:'D',ArrowLeft:'L',w:'U',d:'R',s:'D',a:'L'};
const maps=levels.map(unpack), minimum=maps.map(m=>solve(m).length);
const pad=n=>String(n).padStart(2,'0');
const gem='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#092133" d="M12 0 22 10 12 24 2 10Z"/><path fill="#62ffdd" d="m12 2 8 8-8 12-8-12Z"/><path fill="#15babd" d="m12 22 8-12H4Z"/><path fill="#fffbd2" d="M12 2 8 10H4ZM12 2l4 8H8Z"/><path fill="#53ffdc" d="m12 22-4-12h8Z"/></svg>';
const robot='<svg viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true"><path fill="#150e32" d="M11 1h5v4h3v2h3v12h-2v4h-6v-2h-4v2H4v-4H2V7h3V5h6z"/><path fill="#ff814b" d="M13 1h3v3h-3zM4 10h16v8H4zM6 17h12v3H6zM5 20h4v2H5zM15 20h4v2h-4z"/><path fill="#ffe899" d="M6 6h12v2h2v7H4V8h2zM9 17h6v2H9z"/><path fill="#fffcec" d="M6 6h10v2H6zM4 8h2v5H4z"/><path fill="#14102b" d="M7 9h11v6H6v-5h1z"/><path fill="#63ffef" d="M9 10h2v3H9zM15 10h2v3h-2z"/></svg>';
const gate='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21V8h2V5h3V3h8v2h3v3h2v13" stroke="currentColor" fill="#14122e" stroke-width="2.1"/><path d="M7 20V10l2-3h6l2 3v10" fill="currentColor" opacity=".23"/><path d="M1 22h22M8 16l4-4 4 4m-4-4v8" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const badge=n=>'<strong>'+pad(n+1)+'</strong>';

function read(){
 const raw=readState(key),index=Number.isInteger(raw?.index)&&maps[raw.index]?raw.index:0;
 const history=[],best=[],backup=[];
 maps.forEach((m,i)=>{
  const path=Array.isArray(raw.history)?raw.history[i]:null;
  const state=restore(m,typeof path==='string'&&path.length<=10000?path:'');
  history[i]=state.history;
  const previous=raw.backup?.[i];
  backup[i]=!history[i]&&typeof previous==='string'&&previous.length<=10000?restore(m,previous).history:'';
  const score=Array.isArray(raw.best)?raw.best[i]:null;
  best[i]=Number.isSafeInteger(score)&&score>=minimum[i]&&score<=10000?score:null;
  if(complete(m,state.current))best[i]=Math.min(best[i]||Infinity,history[i].length);
 });
 return {index,history,best,backup};
}

export function mountRoute(root){
 let data=read(),saved=JSON.stringify(data),storageDisabled=false,map,current,hint='',cells=[],pointer,ignoreClick=false;
 root.innerHTML=`
 <div class="rt-frame">
  <div class="rt-stage">
   <div class="rt-stage-head"><span class="rt-position"></span><span class="rt-counter" role="img"></span></div>
   <div class="rt-board" tabindex="0" role="group" aria-label="Mapa de juego" aria-describedby="rt-directions rt-summary"></div>
   <p class="rt-result"></p><span class="sr-only" role="status" id="rt-live" aria-atomic="true"></span>
  </div>
  <div class="rt-panel">
   <div class="rt-label"><span>Juego de Sergio</span><strong id="rt-progress"></strong></div>
   <h2 tabindex="-1" id="ruta-title">Ruta de cristal</h2>
   <p id="rt-directions">Recoge todos los cristales y cruza el portal. El robot se desliza hasta una pared o el borde.</p>
   <div class="rt-select"><label for="rt-level">Mapa</label><select id="rt-level"></select></div>
   <div class="rt-input">
    <div class="rt-pad" role="group" aria-label="Mover el robot">
      ${directions.map(d=>'<button aria-label="'+labels[d]+'" type="button" data-dir="'+d+'">'+arrows[d]+'</button>').join('')}
      <span aria-hidden="true"></span>
    </div>
    <div class="rt-actions">
      <button type="button" data-tool="undo">Deshacer</button>
      <button type="button" data-tool="reset">Reiniciar</button>
      <button type="button" data-tool="hint">Dame una pista</button>
    </div>
   </div>
   <div class="rt-win" hidden>
    <div id="rt-birthday" hidden>
      <svg viewBox="0 0 34 32" width="64" height="60" shape-rendering="crispEdges" aria-hidden="true">
        <path fill="#ed7336" d="M8 1h2v3h1v3H7V4h1zm8 0h2v3h1v3h-4V4h1zm8 0h2v3h1v3h-4V4h1z"/>
        <path fill="#ffe064" d="M8 4h2v3H8zm8 0h2v3h-2zm8 0h2v3h-2z"/>
        <path fill="#4a3068" d="M7 8h4v5h4V8h4v5h4V8h4v5h3v2h2v13h2v2H0v-2h2V15h2v-2h3Z"/>
        <path fill="#48dabd" d="M8 9h2v4H8zm8 0h2v4h-2zm8 0h2v4h-2z"/>
        <path fill="#f98386" d="M4 16h26v12H4Z"/>
        <path fill="#fff5c3" d="M4 15h26v4h-3v2h-4v-2h-4v2h-4v-2h-4v2H7v-2H4zm0 9h26v2H4Z"/>
      </svg>
      <span>Mapa 20 y 4 cristales.<br>¿Te suena la fecha, Sergio?</span>
    </div>
    <strong tabindex="-1" id="rt-congrats"></strong><p id="rt-score"></p>
    <button type="button" data-tool="next">Siguiente mapa</button>
    <button type="button" data-tool="again">Repetir mapa</button>
   </div>
   <p class="rt-tip">Desliza el dedo o toca una casilla en línea recta. Las flechas indican dónde te pararás. También puedes usar el teclado.</p>
   <p class="sr-only" id="rt-summary"></p>
  </div>
 </div>`;
 const $=s=>root.querySelector(s),board=$('.rt-board'),result=$('.rt-result'),select=$('#rt-level');
 const store=()=>{saved=JSON.stringify(data);storageDisabled=!saveState(key,data)};
 const number=()=>data.index;
 const location=i=>'fila '+(1+Math.floor(i/map.size))+', columna '+(1+i%map.size);
 function mapMenu(){
  if(!select.options.length){
  worlds.forEach((name,world)=>{
    const g=document.createElement('optgroup');g.label=name;
    for(let i=8*world;i<8*(world+1);i++){
      const opt=document.createElement('option');
      opt.value=String(i);opt.dataset.label=pad(i+1)+' · '+name;g.append(opt);
    }
    select.append(g);
  });
  }
  for(const [i,opt] of [...select.options].entries()){
    const title=opt.dataset.label+(data.best[i]===minimum[i]?' ★':data.best[i]?' ✓':'');
    if(opt.textContent!==title)opt.textContent=title;
  }
  select.value=String(number());
 }
 function load(){
  const i=number();map=maps[i];current=restore(map,data.history[i]).current;
  root.dataset.world=String(Math.floor(i/8));hint='';pointer=null;
  mapMenu();board.style.setProperty('--n',map.size);board.replaceChildren();cells=[];
  for(let j=0;j<map.size**2;j++){
    const cell=document.createElement('span');cell.className='rt-cell';
    cell.dataset.index=j;cell.setAttribute('aria-hidden','true');
    if(map.walls.has(j))cell.classList.add('rt-wall');
    board.append(cell);cells.push(cell);
  }
  const actor=document.createElement('span');actor.className='rt-actor';actor.innerHTML=robot;board.append(actor);render();
 }
 function position(pos){return [(pos%map.size)*100,Math.floor(pos/map.size)*100]}
 function count(){return map.gems.filter((_,i)=>current.collected&(1<<i)).length}
 function render(message=''){
  const i=number(),moves=data.history[i].length,won=complete(map,current),total=map.gems.length,found=count();
  const best=data.best[i],finished=data.best.filter(Boolean).length;
  $('#rt-progress').textContent=finished+' de '+levels.length+' mapas';
  $('.rt-position').innerHTML='Mapa '+badge(i)+' · '+moves+(moves===1?' paso':' pasos');
  $('.rt-counter').innerHTML=gem+'<span>'+found+' / '+total+'</span>';
  $('.rt-counter').setAttribute('aria-label',found+' cristales de '+total);
  board.classList.toggle('rt-cleared',won);
  board.classList.toggle('rt-on-gate',current.at===map.exit);
  const [x,y]=position(current.at);
  $('.rt-actor').style.transform='translate('+x+'%, '+y+'%)';
  cells.forEach((cell,j)=>{
   const idx=map.gems.indexOf(j);
   cell.innerHTML=j===map.exit?'<span class="rt-portal '+(total===found?'open':'')+'">'+gate+'</span>':
     idx>=0&&!(current.collected&(1<<idx))?'<span class="rt-gem">'+gem+'</span>':'';
   cell.classList.remove('rt-stop','rt-hint','rt-trace');delete cell.dataset.move;delete cell.dataset.pass;
  });
  const destinations=[];
  for(const d of directions){
   const next=slide(map,current,d),allowed=next!==current;
   const control=$('[data-dir="'+d+'"]');control.setAttribute('aria-disabled',String(!allowed));
   control.classList.toggle('rt-suggested',d===hint);
   if(!allowed)continue;
   const step={U:-map.size,D:map.size,L:-1,R:1}[d];
   for(let p=current.at+step;p!==next.at;p+=step){
     cells[p].dataset.pass=d;
     if(hint===d)cells[p].classList.add('rt-trace');
   }
   const cell=cells[next.at];cell.classList.add('rt-stop');if(hint===d)cell.classList.add('rt-hint');
   cell.dataset.move=d;
   const marker=document.createElement('span');marker.className='rt-point';marker.textContent=arrows[d];cell.append(marker);
   destinations.push(labels[d]+' hasta '+location(next.at));
  }
  $('#rt-summary').textContent='Robot en '+location(current.at)+'. Portal en '+location(map.exit)+'. '+map.gems.flatMap((p,j)=>current.collected&(1<<j)?[]:['Cristal en '+location(p)+'.']).join(' ')+' '+destinations.join('. ');
  board.setAttribute('aria-label','Mapa '+(i+1)+'. Robot en '+location(current.at)+'. '+found+' de '+total+' cristales.');
  $('[data-tool=undo]').textContent=data.backup[i]?'Recuperar ruta':'Deshacer';
  $('[data-tool=undo]').disabled=!moves&&!data.backup[i];$('[data-tool=reset]').disabled=!moves;
  $('.rt-input').hidden=won;$('.rt-tip').hidden=won;$('.rt-win').hidden=!won;
  $('#rt-birthday').hidden=!(won&&i===19);
  if(won){
    const perfect=moves===minimum[i];
    $('#rt-congrats').textContent=finished===levels.length?'¡Los 24 mapas son tuyos, Sergio!':i===19?'¡Feliz cumpleaños, Sergio!':perfect?'¡Ruta perfecta!':'¡Portal alcanzado!';
    $('#rt-score').textContent='Llegaste en '+moves+' pasos. '+(perfect?'Has igualado la ruta más corta.':'Tu récord es '+best+'. Se puede en '+minimum[i]+'.');
    $('[data-tool=next]').textContent=finished===levels.length&&i===levels.length-1?'Jugar desde el principio':'Siguiente mapa';
  }
  const left=total-found,remaining=hint?solve(map,current).length:0;
  const closed=current.at===map.exit&&left>0;
  result.textContent=won?'¡Mapa completado!':hint?'Pista · '+arrows[hint]+' '+labels[hint].toLowerCase()+' · '+remaining+(remaining===1?' paso':' pasos'):
    closed?'Portal cerrado · '+(left===1?'Falta 1 cristal':'Faltan '+left+' cristales'):
    message||(found===total?'¡Portal abierto! Cruza el arco dorado.':'Mínimo de '+minimum[i]+' pasos'+(best?' · Récord '+best:''));
  $('#rt-live').textContent='Mapa '+(i+1)+', paso '+moves+'. '+result.textContent+'. Robot en '+location(current.at)+'. '+found+' de '+total+' cristales. '+destinations.join('. ');
 }
 function sync(){
  if(storageDisabled)return false;
  const incoming=read(),now=JSON.stringify(incoming);
  if(now===saved)return false;
  data=incoming;saved=now;load();result.textContent='Partida actualizada desde otra pestaña.';return true;
 }
 // El alto útil cambia con la barra del navegador, la orientación y el tamaño de letra.
 const nav=document.getElementById('mobile-nav');
 function fitRoute(){
  if(root.hidden||innerWidth>960||nav.hidden||document.querySelector('dialog[open]'))return;
  const margin=innerHeight<=350?2:6;
  const top=nav.getBoundingClientRect().bottom+margin;
  const bottom=innerHeight-margin;
  const stage=$('.rt-stage').getBoundingClientRect();
  const panel=($('.rt-win').hidden?$('.rt-input'):$('.rt-win')).getBoundingClientRect();
  const start=Math.min(stage.top,panel.top),end=Math.max(stage.bottom,panel.bottom);
  if(start>=top&&end<=bottom)return;
  // Desplazar solo lo necesario. Si falta espacio, priorizar el tablero.
  const grid=board.getBoundingClientRect();
  const offset=end-start<=bottom-top ? (start<top ? start-top : end-bottom) :
    Math.min(grid.top-top,Math.max(start-top,end-bottom));
  window.scrollBy({top:offset,behavior:'instant'});
 }
 function focusMap(){
  board.focus({preventScroll:true});
  if(!nav.hidden&&innerWidth<=960){fitRoute();return;}
  if(board.getBoundingClientRect().top<60||board.getBoundingClientRect().bottom>innerHeight-60)board.scrollIntoView({block:'center'});
 }
 function choose(i,focus=true){
  if(!maps[i])return;
  data.index=i;store();load();if(focus)focusMap();else fitRoute();
 }
 function move(dir){
  if(sync()||complete(map,current))return;
  const next=slide(map,current,dir),i=number();
  if(next===current){result.textContent='Hay un obstáculo. Prueba otra dirección.';$('#rt-live').textContent=result.textContent;return;}
  if(data.history[i].length>=10000){result.textContent='Reinicia el mapa para empezar otra ruta.';return;}
  const old=count();data.backup[i]='';hint='';current=next;data.history[i]+=dir;
  const won=complete(map,current);
  if(won){
    data.best[i]=Math.min(data.best[i]||Infinity,data.history[i].length);mapMenu();
  }
  store();
  const gained=count()-old;
  render(gained>1?'¡'+gained+' cristales! '+(count()===map.gems.length?'Portal abierto':count()+' de '+map.gems.length):gained&&count()<map.gems.length?'¡Cristal recogido! '+count()+' de '+map.gems.length:undefined);
  if(!won)fitRoute();
  if(won){$('#rt-congrats').focus({preventScroll:true});$('.rt-win').scrollIntoView({block:'nearest'});}
 }
 function tool(name){
  if(sync())return;
  const i=number();
  if(name==='hint'){
    const path=solve(map,current);
    if(path){hint=path[0];render();fitRoute()}
    return;
  }
  if(name==='next'){
    if(data.best.every(Boolean)){const j=(i+1)%levels.length;if(complete(maps[j],restore(maps[j],data.history[j]).current))data.history[j]='';choose(j);return;}
    let j=0;
    for(let k=1;k<=levels.length;k++)if(!data.best[(i+k)%levels.length]){j=(i+k)%levels.length;break}
    choose(j);return;
  }
  if(name==='reset'){data.backup[i]=data.history[i];data.history[i]='';}
  else if(name==='undo'){data.history[i]=data.backup[i]||data.history[i].slice(0,-1);data.backup[i]='';}
  else{data.history[i]='';data.backup[i]='';}
  current=restore(map,data.history[i]).current;
  hint='';store();render(name==='reset'?'Puedes recuperar la ruta.':'');if(name==='again')focusMap();else fitRoute();
 }
 select.addEventListener('change',()=>{const dest=Number(select.value);sync();choose(dest,false)});
 root.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(button?.dataset.dir){if(button.getAttribute('aria-disabled')!=='true')move(button.dataset.dir);}
  else if(button?.dataset.tool)tool(button.dataset.tool);
 });
 // Un deslizamiento rápido no debe iniciar la inercia del navegador, que
 // en Chromium puede consumir el primer toque en «Siguiente mapa».
 board.addEventListener('touchmove',event=>{
  if(pointer&&event.touches.length===1&&event.cancelable)event.preventDefault();
 },{passive:false});
 board.addEventListener('pointerdown',event=>{
   if(!event.isPrimary||event.button!==0)return;
   pointer={x:event.clientX,y:event.clientY,id:event.pointerId,at:event.target.closest('[data-index]')?.dataset.index};
   ignoreClick=false;board.setPointerCapture(event.pointerId);
 });
 board.addEventListener('pointercancel',event=>{if(pointer?.id===event.pointerId)pointer=null});
 board.addEventListener('pointerup',event=>{
   if(!pointer||event.pointerId!==pointer.id)return;
   const {x,y,at}=pointer;pointer=null;ignoreClick=true;
   const dx=event.clientX-x,dy=event.clientY-y;
   const d=Math.max(Math.abs(dx),Math.abs(dy))>=15?(Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U')):(cells[at]?.dataset.move||cells[at]?.dataset.pass);
   if(d)move(d);
 });
 board.addEventListener('click',event=>{
  if(ignoreClick&&event.detail){ignoreClick=false;return;}
  const cell=event.target.closest('[data-index]');const dir=cell?.dataset.move||cell?.dataset.pass;if(dir)move(dir);
 });
 document.addEventListener('keydown',event=>{
   if(root.hidden||event.altKey||event.metaKey||event.ctrlKey||event.target.closest('select,textarea,input,[contenteditable=true]')||document.querySelector('dialog[open]'))return;
   const k=event.key.length===1?event.key.toLowerCase():event.key;
   const d=Object.prototype.hasOwnProperty.call(keys,k)&&keys[k];
   if(!d)return;
   if(complete(map,current)||!root.contains(event.target)||!event.target.closest('.rt-board,.rt-input'))return;
   event.preventDefault();if(!event.repeat){move(d);if(!complete(map,current))focusMap();}
 });
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)sync()});
 window.addEventListener('focus',sync);
 load();
 return {fitRoute,surprise:()=>{sync();const choices=maps.map((_,i)=>i).filter(i=>!data.best[i]&&i!==number());
   if(!choices.length)for(const [i,m] of maps.entries())if(i!==number()&&complete(m,restore(m,data.history[i]).current))choices.push(i);
   if(choices.length){
    data.index=choices[Math.floor(Math.random()*choices.length)];
    if(complete(maps[data.index],restore(maps[data.index],data.history[data.index]).current))data.history[data.index]='';
    store();load();
   }
   return 'Ruta de cristal · mapa '+pad(number()+1);
 }};
}
