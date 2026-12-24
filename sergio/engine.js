export const themes=[{"id":"wraeclast","title":"Path of Exile 2","short":"Wraeclast","subtitle":"Tu equipo para el exilio.","icon":"compass","words":["Wraeclast","Gema","Orbe","Escudo","Ballesta","Carcaj","Frasco","Armadura","Anillo","Amuleto"]},{"id":"exilio","title":"Clases y atributos de PoE 2","short":"Clases de PoE 2","subtitle":"Elige cómo pelear en Path of Exile 2.","icon":"classes","words":["Guerrero","Monje","Bruja","Hechicera","Mercenario","Cazadora","Druida","Fuerza","Destreza","Espíritu"]},{"id":"combate","title":"La senda del exilio","short":"Combate en PoE 2","subtitle":"Elementos, estados y golpes críticos.","icon":"combat","words":["Hielo","Rayo","Fuego","Caos","Sangrado","Veneno","Crítico","Esquiva","Bloqueo","Aturdir"]},{"id":"leonida","title":"GTA VI · Leonida","short":"Leonida","subtitle":"Un paseo por las calles y los cayos de Leonida.","icon":"map","words":["Leonida","Vice City","Gellhorn","Kalaga","Ambrosia","Keys","Pantano","Puerto","Cayos","Playa"]},{"id":"asfalto","title":"El garaje de GTA","short":"Garaje de GTA","subtitle":"Diez vehículos de la saga. ¿Cuál llevarías a dar una vuelta?","icon":"car","words":["Banshee","Cheetah","Infernus","Sultan","Comet","Buffalo","Turismo","Faggio","Sanchez","Sentinel"]},{"id":"gta","title":"De costa a costa","short":"Mapa de GTA","subtitle":"Lugares para perderse en la saga GTA.","icon":"pin","words":["Los Santos","San Fierro","Venturas","Paleto Bay","Liberty","Vinewood","Blaine","Vespucci","Broker","Algonquin"]},{"id":"viaje","title":"Final Fantasy VII","short":"Ruta por FFVII","subtitle":"Una ruta desde Midgar hasta el norte del planeta.","icon":"compass","words":["Midgar","Kalm","Junon","Nibelheim","Corel","Gongaga","Wutai","Cañón Cosmo","Costa del Sol","Gold Saucer"]},{"id":"materia","title":"Materia y magia","short":"Magia de FFVII","subtitle":"Llena las ranuras de tu equipo en Final Fantasy VII.","icon":"magic","words":["Materia","Mako","Éter","Poción","Elixir","Cura","Prisa","Barrera","Espejo","Magia"]},{"id":"arcade","title":"Una partida más","short":"Videojuegos","subtitle":"Recuerdos de recreativa, consola y ordenador.","icon":"control","words":["Arcade","Mando","Combo","Pausa","Nivel","Récord","Crédito","Partida","Continúa","Jefe final"]}];
export const photos=[{"id":"bahia","title":"Bahía de neón","alt":"Un sol naranja se pone sobre la playa, entre palmeras y torres con luces de neón.","width":960,"height":696,"src":"./art/bahia.png","thumb":"./art/bahia-mini.png"},{"id":"fortin","title":"El faro del exilio","alt":"Una fortaleza en los riscos, con la luna y las velas de un barco en el agua.","width":960,"height":696,"src":"./art/fortin.png","thumb":"./art/fortin-mini.png"},{"id":"cielo","title":"El puerto del cielo","alt":"Un dirigible sobre una ciudad de cobre, con puentes y chimeneas.","width":960,"height":696,"src":"./art/cielo.png","thumb":"./art/cielo-mini.png"},{"id":"carretera","title":"Última salida","alt":"Un coche deportivo recorre la carretera de la costa a la luz de la luna.","width":960,"height":696,"src":"./art/carretera.png","thumb":"./art/carretera-mini.png"},{"id":"mina","title":"La gruta de amatista","alt":"Un puente de madera entre cristales morados y cascadas subterráneas.","width":960,"height":696,"src":"./art/mina.png","thumb":"./art/mina-mini.png"},{"id":"islas","title":"Islas a la deriva","alt":"Islas flotantes con cascadas, un molino y árboles entre las nubes.","width":960,"height":696,"src":"./art/islas.png","thumb":"./art/islas-mini.png"}];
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
