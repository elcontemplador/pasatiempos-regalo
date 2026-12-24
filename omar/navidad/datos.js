// Datos exclusivos de los pasatiempos de Navidad. La plaza no forma parte del álbum personal.
export const plaza={id:'navidad-plaza-2009',thumb:'./navidad/plaza.thumb.jpg',src:'./navidad/plaza.jpg',width:1200,height:900,title:'Navidad en la Plaza Mayor',alt:'Plaza Mayor de Salamanca en diciembre de 2009, con un árbol de luces azules reflejado en el suelo de la plaza',attribution:{author:'Zarateman',source:'https://commons.wikimedia.org/wiki/File%3ASalamanca_-_Plaza_Mayor_%28Navidad_de_2009%29_02.jpg',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/deed.es'}};
export const soups=[
  {id:'navidad',title:'Palabras de Navidad',short:'Navidad',subtitle:'Entre dulces, villancicos y campanadas. Encuentra las doce palabras.',icon:'book',words:['Aguinaldo','Belén','Campanas','Estrella','Mazapán','Nochebuena','Polvorón','Portal','Roscón','Turrón','Villancico','Zambomba']},
  {id:'navidad-mesa',title:'La cena en familia',subtitle:'Del primer plato al brindis.',words:['Almendra','Besugo','Brindis','Cava','Cordero','Langostino','Mantel','Nueces','Peladillas','Servilleta','Sopa','Uvas']},
  {id:'navidad-reyes',title:'La noche de Reyes',subtitle:'Desde que sale la cabalgata hasta el desayuno.',words:['Balcón','Cabalgata','Camello','Carbón','Carta','Corona','Haba','Juguete','Paje','Regalo','Zapatos','Chocolate']}
];
export const isFestiveSoup=id=>soups.some(s=>s.id===id);

// Las adivinanzas son opcionales. Se puede encontrar cualquier palabra, en cualquier orden.
export const riddles={
  Aguinaldo:'Antes iba de puerta en puerta una canción. Yo volvía en el bolsillo del que cantaba.',
  Belén:'Tengo un río de plata, montañas de corcho y vecinos que nunca se mueven.',
  Campanas:'Vivo en lo alto con mis hermanas. A medianoche damos la señal para comer las uvas.',
  Estrella:'Corono el árbol y también les enseño el camino a tres viajeros.',
  Mazapán:'Soy de almendra y azúcar. En Toledo me dan hasta forma de anguila.',
  Nochebuena:'Llevo una buena noticia en mi nombre y acabo cuando empieza el día 25.',
  Polvorón:'Me aprietan sin quitarme el papel. Si no lo hacen, me deshago en las manos.',
  Portal:'Soy la primera parte de una dirección y también el cobijo del Niño en el belén.',
  Roscón:'Tengo corona de fruta, una sorpresa en la miga y un día de enero para mí.',
  Turrón:'Soy una tableta de almendra. En Alicante pongo a prueba tus dientes y en Jijona les doy descanso.',
  Villancico:'Me cantas en diciembre y a veces me acompañan los peces en el río.',
  Zambomba:'Con una caña y una piel pongo la voz ronca en el villancico.',
  Almendra:'Tengo cáscara, no soy huevo y sin mí cuesta hacer un buen mazapán.',
  Besugo:'Llego del mar a la cena, con una mancha negra tras la cabeza y, a menudo, limón en el lomo.',
  Brindis:'Alguien se levanta, dice «por los que estamos y por los que faltan» y las copas se tocan.',
  Cava:'Duermo en una botella. Cuando despierto, sale el corcho y suben las burbujas.',
  Cordero:'De pequeño balaba. En la cena salgo del horno con patatas.',
  Langostino:'Llevo bigotes muy largos y, aunque salí del agua, me pongo rojo al volver a ella caliente.',
  Mantel:'Me estiran antes de cenar y al acabar me sacuden las migas.',
  Nueces:'En nuestra cáscara de madera guardamos un pequeño cerebro arrugado.',
  Peladillas:'Somos almendras que van de fiesta con un abrigo blanco de azúcar.',
  Servilleta:'Empiezo doblada junto al plato, paso al regazo y termino cerca de los labios.',
  Sopa:'Antes del asado llego en plato hondo. Con cuchara me comes y con letras también juego.',
  Uvas:'Somos doce hermanas y el último minuto del año nos pone en fila.',
  Balcón:'Salgo de la fachada sin caerme. Desde aquí se ve pasar la cabalgata.',
  Cabalgata:'Avanzo por la calle la tarde del cinco. Detrás de mis carrozas quedan caramelos.',
  Camello:'Llevo a un rey a cuestas y dejo las huellas en la arena. ¿Me habrás puesto agua?',
  Carbón:'Dicen que lo traigo si te portas mal. Si soy de azúcar, tampoco está tan mal.',
  Carta:'Empiezo por «Queridos Reyes Magos» y a veces necesito una segunda hoja.',
  Corona:'Paso la noche sobre la cabeza de un rey y no soy su almohada.',
  Haba:'Me escondo en la masa y al que me encuentra le puede tocar pagar el roscón.',
  Juguete:'Me piden en diciembre. El seis de enero, a veces gusta más la caja que yo.',
  Paje:'Trabajo para un rey y en diciembre recojo cartas sin ser cartero.',
  Regalo:'Me envuelven con esmero para que alguien me desenvuelva en un segundo.',
  Zapatos:'Siempre vamos en pareja. Esta noche nos dejan bien limpios junto a la ventana.',
  Chocolate:'En la taza del desayuno de Reyes estoy caliente y espero que mojes el roscón.'
};
