import {normalize,puzzleSolved} from '../engine.js?v=28';
import {soups,riddles,isFestiveSoup,plaza} from './datos.js';
export {soups,plaza};

const $=id=>document.getElementById(id);
function initRiddles(){
  let current=null,shown=false,enabled=false;
  const toggle=$('soup-riddles'),box=$('riddle-box');
  function reset(){current=null;shown=false;}
  function paint(theme,found){
    const festive=isFestiveSoup(theme.id),finished=found.length===theme.words.length;
    const active=festive&&enabled&&!finished;
    $('soup-choice').hidden=!festive;
    toggle.hidden=!festive||finished;
    toggle.setAttribute('aria-expanded',String(active));
    toggle.textContent=active?'Ver lista':'Adivinanzas';
    toggle.setAttribute('aria-label',active?'Ver lista de palabras':'Adivinanzas en lugar de la lista');
    $('word-list').hidden=$('word-list-title').hidden=active;
    $('word-list-toggle').hidden=active;
    box.hidden=!active;
    if(!active)return;
    const left=theme.words.filter(name=>!found.includes(normalize(name)));
    if(!left.includes(current)){reset();current=left[0];}
    $('riddle-next').disabled=left.length===1;
    $('riddle-length').textContent='· '+normalize(current).length+' letras';
    const text=shown?current+' · '+riddles[current]:riddles[current];
    if($('riddle-text').textContent!==text)$('riddle-text').textContent=text;
    $('riddle-show').textContent=shown?'Ocultar palabra':'Ver palabra';
  }
  function bind(getGame,update){
    const change=fn=>{fn(getGame());update();};
    toggle.addEventListener('click',()=>change(()=>{enabled=!enabled;shown=false;}));
    $('riddle-show').addEventListener('click',()=>change(()=>{shown=!shown;}));
    $('riddle-next').addEventListener('click',()=>change(({theme,found})=>{
      const left=theme.words.filter(name=>!found.includes(normalize(name)));
      current=left[(left.indexOf(current)+1)%left.length];shown=false;
    }));
  }
  return {reset,paint,bind,preferred:()=>box.hidden?null:current};
}


// La foto de Zarateman se muestra completa. Cada zona es un botón grande y
// se puede señalar aunque el detalle en sí apenas ocupe unos píxeles.
function initPhotoHunt(openDialog){
  const scene=$('hunt-scene'),notice=$('hunt-notice'),next=$('hunt-next'),help=$('hunt-help');
  const spots=[
    {area:0,question:'¿Dónde está la estrella que corona el árbol?',note:'Brilla en lo alto del árbol, a la izquierda.'},
    {area:5,question:'¿Dónde ves el lazo de luz más a la derecha?',note:'Cuelga de la fachada, justo sobre los arcos de la derecha.'},
    {area:6,question:'¿Dónde se refleja el azul del árbol en las losas?',note:'A los pies del árbol, la lluvia ha encendido otro.'}
  ];
  let step=0,score=0,answered=false;
  const cells=[];
  function reveal(withHelp){
    if(answered)return;
    const spot=spots[step];
    answered=true;
    if(!withHelp)score++;
    cells[spot.area].classList.add('located');
    notice.textContent=(withHelp?'Mira el marco amarillo. ':'¡Ahí está! ')+spot.note;
    cells.forEach(cell=>cell.disabled=true);
    help.hidden=true;next.hidden=false;
    next.textContent=step===spots.length-1?'Ver resultado':'Buscar otro detalle';
    next.focus({preventScroll:true});next.scrollIntoView({block:'nearest'});
  }
  for(const [i,pos] of ['Arriba a la izquierda','Arriba en el centro','Arriba a la derecha','Centro izquierda','Centro','Centro derecha','Abajo a la izquierda','Abajo en el centro','Abajo a la derecha'].entries()){
    const b=document.createElement('button');
    b.setAttribute('aria-label',pos);
    b.addEventListener('click',()=>{
      if(i===spots[step].area){reveal(false);return;}
      b.classList.add('tried');b.setAttribute('aria-label',pos+', ya probado');
      notice.textContent='Ahí no está. Prueba en otro recuadro.';
    });
    scene.append(b);cells.push(b);
  }
  function show(){
    const done=step===spots.length;
    $('hunt-heading').textContent=done?'Un paseo por la Plaza Mayor':'Busca en la plaza · '+(step+1)+' de '+spots.length;
    $('hunt-question').textContent=done?(score===spots.length?'¡Has encontrado los tres detalles!':'Has encontrado '+score+' de 3 sin ayuda.'):spots[step].question;
    notice.textContent=done?'Salamanca, Navidad de 2009. Fotografía de Zarateman.':'Toca el recuadro donde veas el detalle.';
    answered=false;
    cells.forEach(cell=>{
      cell.disabled=done;cell.className='';
      cell.setAttribute('aria-label',cell.getAttribute('aria-label').split(',')[0]);
    });
    scene.classList.toggle('finished',done);
    next.hidden=true;help.hidden=done;$('hunt-again').hidden=!done;
    $('hunt-question').focus({preventScroll:true});
    $('hunt-dialog').scrollTop=0;
  }
  $('hunt-open').addEventListener('click',event=>{
    step=score=0;
    openDialog('hunt-dialog',event.currentTarget);show();
  });
  next.addEventListener('click',()=>{step++;show();});
  help.addEventListener('click',()=>reveal(true));
  $('hunt-again').addEventListener('click',()=>{step=score=0;show();});
}

 // El repaso es voluntario y no vuelve a puntuar ni escribe en la ronda guardada.
 function offerRetry(round,topic){
   const missed=round.ids.map((id,i)=>({
     q:topic.questions.find(q=>q.id===id),order:round.orders[i],answer:round.answers[i]
   })).filter(({q,answer})=>answer!==q.answer);
   const area=$('second-chance'),start=$('quiz-retry'),box=$('retry-round');
   area.hidden=!missed.length;
   start.hidden=false;
   start.textContent=missed.length===1?'Volver a intentar una pregunta':'Volver a intentar '+missed.length+' preguntas';
   box.hidden=true;box.replaceChildren();
   let index=0,score=0;
   const focus=el=>{el.focus({preventScroll:true});el.scrollIntoView({block:'nearest'});};
   function ask(){
     const {q,order}=missed[index],title=document.createElement('h4'),answers=document.createElement('div');
     const lead=document.createElement('p');
     lead.textContent='Segunda vuelta · '+(index+1)+' de '+missed.length+' · Tu marcador se conserva';
     title.tabIndex=-1;title.textContent=q.question;
     answers.className='quiz-answers';
     for(const option of order){
       const choice=document.createElement('button');
       choice.className='quiz-answer';choice.textContent=q.options[option];choice.dataset.retry=option;
       choice.addEventListener('click',()=>{
         for(const button of answers.children){
           button.disabled=true;
           if(+button.dataset.retry===q.answer)button.classList.add('correct');
           else if(button===choice)button.classList.add('incorrect');
         }
         const correct=option===q.answer;
         if(correct)score++;
         const message=document.createElement('p'),next=document.createElement('button');
         message.tabIndex=-1;
         message.textContent=(correct?'¡Ahora sí! ':'Era «'+q.options[q.answer]+'». ')+q.explanation;
         next.className='comfort-button';
         next.textContent=index+1===missed.length?'Terminar el repaso':'Siguiente del repaso';
         next.addEventListener('click',()=>{
           if(++index<missed.length){ask();return;}
           const summary=document.createElement('p');
           summary.tabIndex=-1;
           summary.textContent='Repaso terminado · '+score+' de '+missed.length+(score===missed.length?' ¡Todas resueltas!':'.');
           box.replaceChildren(summary);start.hidden=false;start.textContent='Repetir el repaso';focus(summary);
         });
         box.append(message,next);focus(message);next.scrollIntoView({block:'nearest'});
       });
       answers.append(choice);
     }
     box.replaceChildren(lead,title,answers);
     focus(title);box.scrollIntoView({block:'nearest'});
   }
   start.onclick=()=>{index=score=0;box.hidden=false;start.hidden=true;ask();};
 }

export function updateHolidayQuiz(topic,round){
  const special=topic.id==='navidad';
  $('quiz-view').classList.toggle('seasonal-quiz',special);
  $('back-season-quiz').hidden=!special;
  $('quiz-instruction').hidden=special&&round.answers.length>round.index;
  $('second-chance').hidden=true;
  $('finish-quiz').hidden=!special||round.index!==10;
  if(special&&round.index===10)offerRetry(round,topic);
}

// Los tres accesos usan las partidas, el historial y los controles de cada web.
export function initHoliday(api){
  const choices=$('especial-navidad'),heading={words:'word-title',quiz:'quiz-title',puzzle:'puzzle-title'};
  const clues=initRiddles();
  let activeSoup=soups.find(s=>s.id===api.lastSoup)||soups[0],target=null;
  initPhotoHunt(api.openDialog);
  function openSeason(){
    if(location.hash!=='#especial-navidad')return;
    choices.open=true;
    choices.scrollIntoView({block:'start'});
  }
  window.addEventListener('hashchange',openSeason);
  window.addEventListener('load',openSeason);
  if(location.hash==='#especial-navidad')choices.open=true;
  function reveal(game){
    const title=$(heading[game]);
    title.tabIndex=-1;title.focus({preventScroll:true});
    $('back-season-'+game).scrollIntoView({block:'start'});
  }
  for(const button of choices.querySelectorAll('[data-christmas-game]')){
    button.disabled=false;
    button.addEventListener('click',()=>{
      const game=button.dataset.christmasGame;
      if($('personal-welcome')&&!$('personal-welcome').hidden)$('close-personal-welcome').click();
      api.openGame(game,activeSoup);
      reveal(game);
    });
  }
  for(const link of document.querySelectorAll('[data-season-return]')){
    link.addEventListener('click',event=>{
      event.preventDefault();
      const back=()=>{choices.open=true;
        choices.querySelector('[data-christmas-game="'+link.dataset.seasonReturn+'"]').focus({preventScroll:true});
        choices.scrollIntoView({block:'start'});
      };
      const zoom=$('puzzle-zoom-dialog');
      if(zoom.open){zoom.addEventListener('close',back,{once:true});zoom.close();}else back();
    });
  }

  function startSoup(theme){
    const special=isFestiveSoup(theme.id);
    clues.reset();
    $('words-view').classList.toggle('seasonal-soup',special);
    $('back-season-words').hidden=!special;
    $('word-description').hidden=special;
    if(special){
      activeSoup=theme;
      $('christmas-soup').value=theme.id;
      $('word-list').parentElement.classList.remove('words-collapsed');
    }
  }
  function nextSoup(){
    const {wordStates,difficulty}=api.words();
    const i=soups.indexOf(activeSoup),order=[...soups.slice(i+1),...soups.slice(0,i)];
    return order.find(s=>{
      const list=wordStates[s.id+'-'+difficulty]?.found;
      return !Array.isArray(list)||!s.words.every(w=>list.includes(normalize(w)));
    });
  }
  function paintSoup(){
    const {theme,found,wordStates,difficulty}=api.words();
    const special=isFestiveSoup(theme.id),won=found.length===theme.words.length;
    clues.paint(theme,found);
    const following=special&&won?nextSoup():null;
    $('next-soup').hidden=!following;
    $('finish-words').hidden=!special||!won;
    $('word-again').textContent=special?'Mezclar esta sopa':'Jugar otra vez';
    $('word-win-note').textContent=!special?'Otra sopa cuando te apetezca.':following?'Las doce palabras están en su sitio.':'¡Tres sopas y 36 palabras en este nivel!';
    if(!special)return;
    if(following)$('next-soup').textContent='Otra sopa · '+following.title;
    for(const option of $('christmas-soup').options){
      const s=soups.find(item=>item.id===option.value),list=wordStates[s.id+'-'+difficulty]?.found;
      const done=s===theme?won:Array.isArray(list)&&s.words.every(w=>list.includes(normalize(w)));
      if(!option.dataset.name)option.dataset.name=option.textContent;
      const text=option.dataset.name+(done?' ✓':'');
      if(option.textContent!==text)option.textContent=text;
    }
  }
  $('christmas-soup').addEventListener('change',e=>{
    const chosen=soups.find(s=>s.id===e.target.value);
    if(chosen)api.selectSoup(chosen);
  });
  $('next-soup').addEventListener('click',()=>{
    const s=nextSoup();
    if(s){api.selectSoup(s);reveal('words');}
  });
  clues.bind(api.words,()=>{
    $('word-list').parentElement.classList.remove('words-collapsed');
    api.clearLetter();
    if(!$('riddle-box').hidden){
      const top=$('riddle-box').getBoundingClientRect().top,bottom=$('word-grid').getBoundingClientRect().bottom;
      if(top>=0&&bottom>innerHeight&&bottom-top<innerHeight-80)$('word-grid').scrollIntoView({block:'nearest'});
      else $('riddle-box').scrollIntoView({block:'nearest'});
    }
  });

  function paintPhoto(){
    const {photo,puzzle,selected}=api.photo(),special=photo.id===plaza.id;
    $('puzzle-play').querySelector('.game-tag').textContent=special?'NAVIDAD EN SALAMANCA':'ÁLBUM DE ELSA';
    const solved=puzzleSolved(puzzle);
    $('puzzle-play').classList.toggle('seasonal-puzzle',special);
    $('back-season-puzzle').hidden=!special;
    $('hunt-open').hidden=$('finish-puzzle').hidden=!special||!solved;
    $('puzzle-hint').hidden=!special||solved;
    $('puzzle-win-note').textContent=special?'Salamanca, diciembre de 2009.':'Un recuerdo, pieza a pieza.';
    if(!special||selected===null||puzzle[selected]!==target)target=null;
    $('puzzle-hint').textContent=target===null?'Dame una pista':'Quitar pista';
    $('puzzle-instruction').textContent=target===null?'Toca dos piezas para intercambiarlas.':'Toca «Aquí» para colocar la pieza amarilla.';
    if(special)[...$('puzzle-board').children].forEach((b,i)=>{
      b.classList.toggle('destination',i===target);
      b.setAttribute('aria-label',(i===target?'Aquí, destino de la pieza. ':'')+'Pieza '+(puzzle[i]+1)+', posición '+(i+1));
    });
  }
  $('puzzle-hint').addEventListener('click',()=>{
    if(api.sync())return;
    const {puzzle,selected,size,photo}=api.photo();
    if(photo.id!==plaza.id||puzzleSolved(puzzle))return;
    if(target!==null){api.pick(null);api.say('Pista retirada.');return;}
    if(selected!==null&&puzzle[selected]===selected){
      api.pick(null);api.say('Esa pieza ya está bien. Elige otra o pide una nueva pista.');return;
    }
    const index=selected??puzzle.findIndex((tile,i)=>tile!==i);
    target=puzzle[index];api.pick(index);
    const button=$('puzzle-board').children[target];
    button.focus({preventScroll:true});button.scrollIntoView({block:'nearest'});
    api.say('Toca «Aquí», en la fila '+(1+Math.floor(target/size))+', columna '+(1+target%size)+'.');
  });
  $('puzzle-board').addEventListener('keydown',e=>{
    if(e.key==='Escape'&&target!==null){e.preventDefault();api.pick(null);api.say('Pista retirada.');}
  });
  return {startSoup,paintSoup,paintPhoto,preferred:clues.preferred,lastSoup:()=>activeSoup.id};
}
