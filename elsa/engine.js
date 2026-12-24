export const themes=[{"id":"quintanalara","title":"Quintanalara","short":"Quintanalara","icon":"book","subtitle":"Un libro por otro y una tarde en el pueblo.","words":["Quintanalara","El Potro","Encinas","Carbonera","Los Tordos","San Olav","Ausín","Libros","Peñón","Lavadero"]},{"id":"mini","title":"Minibasket","short":"Minibasket","icon":"ball","subtitle":"Una tarde de entreno con el equipo.","words":["Pase","Tiro","Defensa","Canasta","Bote","Pivote","Rebote","Equipo","Apoyo","Entrada"]},{"id":"burgos","title":"Paseo por Burgos","short":"Paseo por Burgos","icon":"pin","subtitle":"Del río a las agujas de la catedral.","words":["Arlanzón","Espolón","Catedral","Castillo","San Pablo","Cartuja","Las Huelgas","Gamonal","Santa María","El Cid"]},{"id":"gradas","title":"Desde la grada","short":"Desde la grada","icon":"cup","subtitle":"El baloncesto de Burgos.","words":["Tizona","San Pablo","Coliseum","El Plantío","Afición","Cantera","Abono","Derbi","Ascenso","Peña"]},{"id":"blackie","title":"¿Dónde está Blackie?","short":"¿Dónde está Blackie?","icon":"chat","subtitle":"Puede que esté dentro de la bolsa.","words":["Blackie","Bolsa","Bigotes","Orejas","Ronroneo","Sofá","Ovillo","Cola","Zarpas","Siesta"]},{"id":"social","title":"Trabajo social","short":"Trabajo social","icon":"people","subtitle":"Palabras que tienen mucho que ver contigo.","words":["Escucha","Comunidad","Derechos","Autonomía","Inclusión","Igualdad","Redes","Cuidados","Apoyo","Respeto"]},{"id":"pizarra","title":"La pizarra","short":"La pizarra","icon":"compass","subtitle":"Un tiempo muerto para pensar la jugada.","words":["Bloqueo","Asistencia","Ayuda","Corte","Alero","Balance","Base","Esquina","Finta","Contraataque"]},{"id":"campo","title":"Tierra de Lara","short":"Tierra de Lara","icon":"sprout","subtitle":"Por los caminos entre campos y encinas.","words":["Lara","Sendero","Encina","Quejigo","Monte","Valle","Peña","Trigo","Rebaño","Carbonero"]},{"id":"viajes","title":"París e Italia","short":"París e Italia","icon":"map","subtitle":"De las orillas del Sena al golfo de Nápoles.","words":["París","Sena","Louvre","Italia","Alpes","Roma","Tíber","Nápoles","Vesubio","Pizza"]},{"id":"opos","title":"Entre apuntes","short":"Entre apuntes","icon":"book","subtitle":"Un descanso antes del siguiente tema.","words":["Temario","Esquema","Supuesto","Repaso","Test","Subrayar","Pausa","Apuntes","Plaza","Constancia"]}];
export const photos=[{"id":"blackie","title":"Blackie en la bolsa","alt":"Blackie asoma la cabeza desde una bolsa negra","width":924,"height":2048,"src":"./art/blackie.webp","thumb":"./art/blackie-mini.webp"},{"id":"burgos","title":"Canasta en Burgos","alt":"Las agujas de la catedral, el puente y una canasta junto al río","width":800,"height":600,"src":"./art/burgos.webp","thumb":"./art/burgos-mini.webp"},{"id":"quintanalara","title":"Libros en Quintanalara","alt":"Escena imaginada con un camino, una encina, libros y Blackie","width":800,"height":600,"src":"./art/quintanalara.webp","thumb":"./art/quintanalara-mini.webp"},{"id":"paris","title":"París desde el Sena","alt":"Un barco junto a la torre Eiffel","width":800,"height":600,"src":"./art/paris.webp","thumb":"./art/paris-mini.webp"},{"id":"roma","title":"Vacaciones en Roma","alt":"El Coliseo al atardecer","width":800,"height":600,"src":"./art/roma.webp","thumb":"./art/roma-mini.webp"},{"id":"napoles","title":"El golfo de Nápoles","alt":"Un velero con el Vesubio al fondo","width":800,"height":600,"src":"./art/napoles.webp","thumb":"./art/napoles-mini.webp"},{"id":"norte","title":"El norte de Italia","alt":"Un lago imaginado a los pies de los Alpes","width":800,"height":600,"src":"./art/norte.webp","thumb":"./art/norte-mini.webp"}];
export function normalize(text){return text.toLocaleUpperCase('es').replaceAll('Ñ','~').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('~','Ñ').replace(/[^A-ZÑ0-9]/g,'');}
export function seeded(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t^=t+Math.imul(t^t>>>7,61|t);return ((t^t>>>14)>>>0)/4294967296;};}
export function shuffle(list,rng=Math.random){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function lineBetween(a,b,cols){const ar=Math.floor(a/cols),ac=a%cols,br=Math.floor(b/cols),bc=b%cols;const dr=br-ar,dc=bc-ac;if(dr!==0&&dc!==0&&Math.abs(dr)!==Math.abs(dc))return [];const len=Math.max(Math.abs(dr),Math.abs(dc));return Array.from({length:len+1},(_,i)=>(ar+i*Math.sign(dr))*cols+ac+i*Math.sign(dc));}
// Las etiquetas completas se conservan como identificadores de las partidas.
const shortSearches={
 'FAHRENHEIT451':'FAHRENHEIT','SANMARTINDECASTAÑEDA':'CASTAÑEDA','VIGODESANABRIA':'VIGO','SOTILLODESANABRIA':'SOTILLO','QUINTANADESANABRIA':'QUINTANA',
 'VILLARINODELOSAIRES':'VILLARINO','PEREÑADELARIBERA':'PEREÑA','ALDEADAVILADELARIBERA':'ALDEADAVILA','HINOJOSADEDUERO':'HINOJOSA','LAFREGENEDA':'FREGENEDA',
 'VIANADOBOLO':'VIANA','QUINTELADOPANDO':'QUINTELA','ALBADETORMES':'ALBA','CIUDADRODRIGO':'RODRIGO','MIRANDADELCASTAÑAR':'MIRANDA','PEÑARANDADEBRACAMONTE':'PEÑARANDA',
 'LAPOLLARECORDS':'LAPOLLA','VICTORFRANKENSTEIN':'FRANKENSTEIN'
};
export function makeWordSearch(words,{difficulty='calma',seed=Date.now(),version=1}={}){
  const rng=seeded(seed), entries=words.map(label=>{const text=normalize(label);return version===2?{label,text,search:shortSearches[text]||text}:{label,text};});
  const maxLength=Math.max(10,...entries.map(w=>(w.search||w.text).length));
  const cols=version===2?maxLength:10,rows=Math.max(10,maxLength);
  if(version===2&&new Set(entries.map(w=>w.search)).size!==entries.length)throw new Error('Hay palabras de búsqueda repetidas.');
  const dirs=difficulty==='reto'?[[0,1],[1,0],[1,1],[-1,1],[0,-1],[-1,0],[-1,-1],[1,-1]]:[[0,1],[1,0]];
  for(let attempt=0;attempt<160;attempt++){
    const grid=Array(rows*cols).fill(''),placements=[];
    const sorted=shuffle(entries,rng).sort((a,b)=>(b.search||b.text).length-(a.search||a.text).length);
    for(const word of sorted){
      const letters=word.search||word.text,candidates=[];
      for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)for(const [dr,dc]of dirs){
        const er=r+dr*(letters.length-1),ec=c+dc*(letters.length-1);
        if(er<0||er>=rows||ec<0||ec>=cols)continue;
        const cells=Array.from(letters,(_,i)=>(r+i*dr)*cols+c+i*dc);
        if(cells.every((p,i)=>!grid[p]||grid[p]===letters[i]))candidates.push({cells,score:cells.filter(p=>grid[p]).length+rng()*.8});
      }
      if(!candidates.length)break;
      candidates.sort((a,b)=>b.score-a.score);const {cells}=candidates[0];
      cells.forEach((p,i)=>grid[p]=letters[i]);placements.push({...word,cells});
    }
    if(placements.length===entries.length){
      const alphabet='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
      return {cols,rows,grid:grid.map(c=>c||alphabet[Math.floor(rng()*alphabet.length)]),placements,seed,difficulty,...(version===2?{version:2}:{})};
    }
  }
  throw new Error('No se pudo preparar el tablero. Inténtalo de nuevo.');
}
export function matchWord(board,a,b){const cells=lineBetween(a,b,board.cols);if(!cells.length)return null;const str=cells.map(i=>board.grid[i]).join('');const word=board.placements.find(w=>(w.search||w.text)===str||(w.search||w.text)===[...str].reverse().join(''));return word?{text:word.text,label:word.label,cells}:null;}
export function puzzleSolved(tiles){return tiles.every((value,index)=>value===index);}
export function newPuzzle(size,rng=Math.random){let tiles=shuffle(Array.from({length:size*size},(_,i)=>i),rng);if(puzzleSolved(tiles))[tiles[0],tiles[1]]=[tiles[1],tiles[0]];return tiles;}
export function swapTiles(tiles,a,b){const next=[...tiles];[next[a],next[b]]=[next[b],next[a]];return next;}
