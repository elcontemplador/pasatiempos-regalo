// Las tres entradas de Navidad comparten motores, pero no deben sustituir
// al último tema de videojuegos al volver por las pestañas principales.
import {readState,saveState} from './storage.js?v=22';
const $=id=>document.getElementById(id);
export function initExtras(){
 // El enlace directo abre el especial solo mientras se está eligiendo juego.
 document.addEventListener('click',event=>{
   if(location.hash==='#especial-navidad'&&event.target.closest('.game-tab,[data-christmas-game],#surprise')){
     history.replaceState(history.state,'',location.pathname+location.search);
   }
 });
 const key='regalo-sergio-temas-v1';
 const personal=readState(key);
 const selectors={words:['theme','#themes [data-theme]'],puzzle:['photo','#photo-options [data-photo]'],quiz:['quizTopic','#quiz-topics [data-quiz-topic]']};
 function remember(game){
   const [field,selector]=selectors[game];
   const id=document.querySelector(selector+'.active')?.dataset[field];
   if(id&&personal[game]!==id){personal[game]=id;saveState(key,personal);}
 }
 for(const game of Object.keys(selectors)){
   const [field,selector]=selectors[game];
   remember(game);
   $('especial-navidad').querySelector('[data-christmas-game="'+game+'"]').addEventListener('click',()=>remember(game),true);
   $('tab-'+game).addEventListener('click',()=>{
     if($('back-season-'+game).hidden)return;
     const list=[...document.querySelectorAll(selector)];
     (list.find(node=>node.dataset[field]===personal[game])||list[0])?.click();
   },true);
 }
 const grid=$('word-grid'),scroller=grid.parentElement;
 function measure(){
   const overflow=scroller.scrollWidth>scroller.clientWidth+1;
   $('word-zoom-help').hidden=!grid.classList.contains('word-grid-zoomed')||!overflow;
 }
 const resize=()=>{scroller.scrollLeft=0;measure();};
 new ResizeObserver(measure).observe(scroller);
 new ResizeObserver(measure).observe(grid);
 window.addEventListener('orientationchange',resize);
 $('word-zoom').addEventListener('click',resize);
 $('near-grid').addEventListener('click',()=>$('word-jump').click());
}
