/* ============================================================================
   MONSTERA · carta y cócteles (FICTICIO: demostración de la plantilla Tropical de ORYON)
   Para otro cliente se cambia esto: platos, precios, fotos, alérgenos y cócteles.
   - foto: 'assets/img/platos/<nombre>' (sin extensión: la web usa <nombre>.webp y <nombre>-peq.webp).
     Sin foto (null), el plato sale solo en «Toda la carta».
   - alergenos: los 14 de la ley (claves de ALERGENOS). Si un plato no tiene ninguno, lista vacía.
   - Fotos de los platos: Unsplash (licencia gratuita), autores en herramientas/fotos-platos.json.
   - Vasos de cóctel: fotos propias de ORYON (las de la plantilla Altamar).
   ============================================================================ */

export const ALERGENOS = {
  gluten: { es: 'Gluten', ca: 'Gluten', en: 'Gluten' },
  crustaceos: { es: 'Crustáceos', ca: 'Crustacis', en: 'Crustaceans' },
  huevo: { es: 'Huevo', ca: 'Ou', en: 'Egg' },
  pescado: { es: 'Pescado', ca: 'Peix', en: 'Fish' },
  cacahuetes: { es: 'Cacahuetes', ca: 'Cacauets', en: 'Peanuts' },
  soja: { es: 'Soja', ca: 'Soja', en: 'Soy' },
  lacteos: { es: 'Lácteos', ca: 'Lactis', en: 'Milk' },
  frutos: { es: 'Frutos de cáscara', ca: 'Fruits de closca', en: 'Tree nuts' },
  apio: { es: 'Apio', ca: 'Api', en: 'Celery' },
  mostaza: { es: 'Mostaza', ca: 'Mostassa', en: 'Mustard' },
  sesamo: { es: 'Sésamo', ca: 'Sèsam', en: 'Sesame' },
  sulfitos: { es: 'Sulfitos', ca: 'Sulfits', en: 'Sulphites' },
  altramuces: { es: 'Altramuces', ca: 'Tramussos', en: 'Lupin' },
  moluscos: { es: 'Moluscos', ca: 'Mol·luscs', en: 'Molluscs' }
};

export const CATEGORIAS = [
  { id: 'brunch', nombre: { es: 'Brunch', ca: 'Brunch', en: 'Brunch' }, nota: { es: 'Sábados y domingos, de 9:30 a 13:00', ca: 'Dissabtes i diumenges, de 9:30 a 13:00', en: 'Saturdays and Sundays, 9:30 to 13:00' } },
  { id: 'compartir', nombre: { es: 'Para compartir', ca: 'Per compartir', en: 'To share' } },
  { id: 'principales', nombre: { es: 'Principales', ca: 'Principals', en: 'Mains' } },
  { id: 'postres', nombre: { es: 'Postres', ca: 'Postres', en: 'Desserts' } }
];

export const PLATOS = [
  // ---------- Brunch ----------
  { id: 'bowl-acai', cat: 'brunch', precio: 9.5, foto: 'assets/img/platos/bowl-acai', alergenos: ['gluten', 'frutos'], vegano: true,
    nombre: { es: 'Bowl de açaí', ca: 'Bol d’açaí', en: 'Açaí bowl' },
    desc: { es: 'Açaí, plátano, mango, coco tostado y granola casera.', ca: 'Açaí, plàtan, mango, coco torrat i granola casolana.', en: 'Açaí, banana, mango, toasted coconut and homemade granola.' } },
  { id: 'tostada-aguacate', cat: 'brunch', precio: 10.5, foto: 'assets/img/platos/tostada-aguacate', alergenos: ['gluten', 'huevo', 'sesamo'], vegetariano: true,
    nombre: { es: 'Tostada de aguacate y huevo poché', ca: 'Torrada d’alvocat i ou escalfat', en: 'Avocado toast with a poached egg' },
    desc: { es: 'Pan de masa madre, aguacate, huevo poché, brotes y semillas.', ca: 'Pa de massa mare, alvocat, ou escalfat, brots i llavors.', en: 'Sourdough, avocado, poached egg, sprouts and seeds.' } },
  { id: 'tortitas-fruta', cat: 'brunch', precio: 9, foto: 'assets/img/platos/tortitas-fruta', alergenos: ['gluten', 'huevo', 'lacteos'], vegetariano: true,
    nombre: { es: 'Tortitas con frutos rojos', ca: 'Pancakes amb fruits vermells', en: 'Pancakes with berries' },
    desc: { es: 'Tres tortitas esponjosas, fresas, arándanos y sirope de arce.', ca: 'Tres pancakes esponjosos, maduixes, nabius i xarop d’auró.', en: 'Three fluffy pancakes, strawberries, blueberries and maple syrup.' } },
  { id: 'huevos-benedict', cat: 'brunch', precio: 12.5, foto: 'assets/img/platos/huevos-benedict', alergenos: ['gluten', 'huevo', 'lacteos'],
    nombre: { es: 'Huevos benedict', ca: 'Ous Benedict', en: 'Eggs Benedict' },
    desc: { es: 'Muffin inglés, jamón asado, huevos poché y salsa holandesa.', ca: 'Muffin anglès, pernil rostit, ous escalfats i salsa holandesa.', en: 'English muffin, roast ham, poached eggs and hollandaise.' } },
  { id: 'yogur-granola-mango', cat: 'brunch', precio: 7.5, foto: 'assets/img/platos/yogur-granola-mango', alergenos: ['lacteos', 'gluten', 'frutos'], vegetariano: true,
    nombre: { es: 'Yogur con granola y mango', ca: 'Iogurt amb granola i mango', en: 'Yogurt with granola and mango' },
    desc: { es: 'Yogur griego, granola casera con miel y mango maduro.', ca: 'Iogurt grec, granola casolana amb mel i mango madur.', en: 'Greek yogurt, homemade honey granola and ripe mango.' } },
  { id: 'zumo-dia', cat: 'brunch', precio: 4.5, foto: null, alergenos: [], vegano: true,
    nombre: { es: 'Zumo natural del día', ca: 'Suc natural del dia', en: 'Fresh juice of the day' },
    desc: { es: 'Naranja, o mango con maracuyá: pregunta cuál hay hoy.', ca: 'Taronja, o mango amb fruita de la passió: pregunta quin hi ha avui.', en: 'Orange, or mango with passion fruit: ask what we have today.' } },

  // ---------- Para compartir ----------
  { id: 'guacamole', cat: 'compartir', precio: 9.5, foto: 'assets/img/platos/guacamole', alergenos: [], vegano: true,
    nombre: { es: 'Guacamole al momento', ca: 'Guacamole al moment', en: 'Freshly made guacamole' },
    desc: { es: 'Aguacate machacado en el molcajete, lima, cilantro y totopos de maíz.', ca: 'Alvocat aixafat al morter, llima, coriandre i nachos de blat de moro.', en: 'Avocado mashed in the molcajete, lime, coriander and corn tortilla chips.' } },
  { id: 'ceviche-corvina', cat: 'compartir', precio: 15, foto: 'assets/img/platos/ceviche-corvina', alergenos: ['pescado', 'apio'],
    nombre: { es: 'Ceviche de corvina', ca: 'Ceviche de corvina', en: 'Meagre ceviche' },
    desc: { es: 'Corvina marinada en leche de tigre, cebolla morada, cilantro y boniato.', ca: 'Corvina marinada en llet de tigre, ceba morada, coriandre i moniato.', en: 'Meagre cured in tiger’s milk, red onion, coriander and sweet potato.' } },
  { id: 'tartar-atun-mango', cat: 'compartir', precio: 16.5, foto: 'assets/img/platos/tartar-atun-mango', alergenos: ['pescado', 'soja', 'sesamo', 'gluten'],
    nombre: { es: 'Tartar de atún y mango', ca: 'Tàrtar de tonyina i mango', en: 'Tuna and mango tartare' },
    desc: { es: 'Atún rojo, mango, pepino, lima y un toque de soja y sésamo.', ca: 'Tonyina roja, mango, cogombre, llima i un toc de soja i sèsam.', en: 'Bluefin tuna, mango, cucumber, lime and a touch of soy and sesame.' } },
  { id: 'tacos-gamba', cat: 'compartir', precio: 13.5, foto: 'assets/img/platos/tacos-gamba', alergenos: ['crustaceos', 'huevo'], picante: true,
    nombre: { es: 'Tacos de gamba', ca: 'Tacos de gamba', en: 'Prawn tacos' },
    desc: { es: 'Tres tacos de maíz con gamba a la plancha, col morada, piña y mayonesa de chipotle.', ca: 'Tres tacos de blat de moro amb gamba a la planxa, col morada, pinya i maionesa de chipotle.', en: 'Three corn tacos with grilled prawns, red cabbage, pineapple and chipotle mayo.' } },
  { id: 'boniato', cat: 'compartir', precio: 6.5, foto: null, alergenos: ['huevo'], vegetariano: true,
    nombre: { es: 'Boniato frito con alioli de lima', ca: 'Moniato fregit amb allioli de llima', en: 'Sweet potato fries with lime aioli' },
    desc: { es: 'Crujiente por fuera, tierno por dentro.', ca: 'Cruixent per fora, tendre per dins.', en: 'Crisp outside, soft inside.' } },

  // ---------- Principales ----------
  { id: 'poke-salmon', cat: 'principales', precio: 15.5, foto: 'assets/img/platos/poke-salmon', alergenos: ['pescado', 'soja', 'sesamo'],
    nombre: { es: 'Poke de salmón', ca: 'Poke de salmó', en: 'Salmon poke' },
    desc: { es: 'Arroz de sushi, salmón marinado, mango, edamame, aguacate y sésamo.', ca: 'Arròs de sushi, salmó marinat, mango, edamame, alvocat i sèsam.', en: 'Sushi rice, marinated salmon, mango, edamame, avocado and sesame.' } },
  { id: 'curry-gambas-coco', cat: 'principales', precio: 17.5, foto: 'assets/img/platos/curry-gambas-coco', alergenos: ['crustaceos', 'apio'], picante: true,
    nombre: { es: 'Curry de gambas y coco', ca: 'Curri de gambes i coco', en: 'Prawn and coconut curry' },
    desc: { es: 'Gambas en curry rojo suave con leche de coco y arroz jazmín.', ca: 'Gambes en curri roig suau amb llet de coco i arròs jazmí.', en: 'Prawns in a mild red curry with coconut milk and jasmine rice.' } },
  { id: 'pescado-brasa', cat: 'principales', precio: 22, foto: 'assets/img/platos/pescado-brasa', alergenos: ['pescado'],
    nombre: { es: 'Pescado del día a la brasa', ca: 'Peix del dia a la brasa', en: 'Chargrilled catch of the day' },
    desc: { es: 'De la lonja de Valencia, con limón, tomate y cebolla encurtida.', ca: 'De la llotja de València, amb llimona, tomaca i ceba encurtida.', en: 'From the Valencia fish market, with lemon, tomato and pickled onion.' } },
  { id: 'arroz-marisco', cat: 'principales', precio: 19, porPersona: true, foto: null, alergenos: ['crustaceos', 'moluscos', 'pescado', 'apio'],
    nombre: { es: 'Arroz meloso de marisco (mín. 2)', ca: 'Arròs melós de marisc (mín. 2)', en: 'Creamy seafood rice (min. 2)' },
    desc: { es: 'Con gamba roja y sepia, hecho al momento: unos 25 minutos.', ca: 'Amb gamba roja i sípia, fet al moment: uns 25 minuts.', en: 'With red prawn and cuttlefish, cooked to order: about 25 minutes.' } },

  // ---------- Postres ----------
  { id: 'fruta-tropical', cat: 'postres', precio: 6.5, foto: 'assets/img/platos/fruta-tropical', alergenos: [], vegano: true,
    nombre: { es: 'Fruta tropical', ca: 'Fruita tropical', en: 'Tropical fruit plate' },
    desc: { es: 'Sandía, piña, pitaya y mango, cortados al momento.', ca: 'Síndria, pinya, pitaia i mango, tallats al moment.', en: 'Watermelon, pineapple, dragon fruit and mango, cut to order.' } },
  { id: 'carpaccio-pina', cat: 'postres', precio: 6.5, foto: 'assets/img/platos/carpaccio-pina', alergenos: [], vegano: true,
    nombre: { es: 'Carpaccio de piña', ca: 'Carpaccio de pinya', en: 'Pineapple carpaccio' },
    desc: { es: 'Piña en láminas finas con lima, menta y un hilo de ron.', ca: 'Pinya en làmines fines amb llima, menta i un fil de rom.', en: 'Thinly sliced pineapple with lime, mint and a dash of rum.' } },
  { id: 'tarta-lima', cat: 'postres', precio: 7, foto: 'assets/img/platos/tarta-lima', alergenos: ['gluten', 'lacteos', 'huevo'], vegetariano: true,
    nombre: { es: 'Tarta de lima', ca: 'Pastís de llima', en: 'Key lime pie' },
    desc: { es: 'Crema de lima sobre base de galleta, con ralladura fresca.', ca: 'Crema de llima sobre base de galeta, amb ratlladura fresca.', en: 'Lime cream on a biscuit base, with fresh zest.' } },
  { id: 'helado-coco', cat: 'postres', precio: 5, foto: null, alergenos: [], vegano: true,
    nombre: { es: 'Helado de coco', ca: 'Gelat de coco', en: 'Coconut ice cream' },
    desc: { es: 'Dos bolas, hecho aquí con leche de coco.', ca: 'Dues boles, fet aquí amb llet de coco.', en: 'Two scoops, made here with coconut milk.' } }
];

/* Plato del día: uno distinto cada día de la semana (0 = domingo … 6 = sábado), con su precio de hoy.
   El panel del dueño (fase 7) podrá cambiarlo; se guardará en este navegador. */
export const PLATO_DIA = {
  0: { plato: 'pescado-brasa', precio: 19.5, nota: { es: 'Hoy: dorada de la lonja de Valencia.', ca: 'Avui: orada de la llotja de València.', en: 'Today: gilt-head bream from the Valencia market.' } },
  2: { plato: 'curry-gambas-coco', precio: 14.9, nota: { es: 'Con pan naan para mojar.', ca: 'Amb pa naan per a sucar.', en: 'With naan bread for dipping.' } },
  3: { plato: 'poke-salmon', precio: 13.5, nota: { es: 'Con un zumo natural incluido.', ca: 'Amb un suc natural inclòs.', en: 'Fresh juice included.' } },
  4: { plato: 'ceviche-corvina', precio: 12.9, nota: { es: 'La corvina ha llegado esta mañana.', ca: 'La corvina ha arribat aquest matí.', en: 'The meagre arrived this morning.' } },
  5: { plato: 'tacos-gamba', precio: 11.5, nota: { es: 'Cuatro tacos en lugar de tres.', ca: 'Quatre tacos en lloc de tres.', en: 'Four tacos instead of three.' } },
  6: { plato: 'huevos-benedict', precio: 10.9, nota: { es: 'Con café o zumo natural.', ca: 'Amb cafè o suc natural.', en: 'With coffee or fresh juice.' } }
};
export const COCINA_CIERRA_ANTES = 30;   // minutos antes de cerrar el local

/* Cócteles: «vaso» es el número de la foto (assets/img/cocteles/coctel-NN-vacio|lleno.webp).
   sabor: dulce, ácido e intensidad de 0 a 5. abv: grados (0 = sin alcohol). marida: id de un plato. */
export const COCTELES = [
  { id: 'laguna', vaso: 1, color: '#1FA6D9', precio: 11, abv: 10, sabor: [2, 4, 2], alergenos: [], marida: 'poke-salmon',
    nombre: { es: 'Laguna Patacona', ca: 'Llacuna Patacona', en: 'Patacona Lagoon' },
    ing: { es: 'Vodka, lima, curaçao azul y soda', ca: 'Vodka, llima, curaçao blau i soda', en: 'Vodka, lime, blue curaçao and soda' } },
  { id: 'maracuya', vaso: 2, color: '#F29A12', precio: 12, abv: 11, sabor: [4, 3, 2], alergenos: [], marida: 'ceviche-corvina',
    nombre: { es: 'Maracuyá Sunset', ca: 'Maracujà Sunset', en: 'Passion Fruit Sunset' },
    ing: { es: 'Ron, maracuyá, mango y lima', ca: 'Rom, fruita de la passió, mango i llima', en: 'Rum, passion fruit, mango and lime' } },
  { id: 'sour', vaso: 3, color: '#B0173F', precio: 12, abv: 13, sabor: [3, 4, 3], alergenos: ['huevo'], marida: 'tartar-atun-mango',
    nombre: { es: 'Monstera Sour', ca: 'Monstera Sour', en: 'Monstera Sour' },
    ing: { es: 'Ginebra, frutos rojos, limón y clara de huevo', ca: 'Ginebra, fruits vermells, llimona i clara d’ou', en: 'Gin, red berries, lemon and egg white' } },
  { id: 'colada', vaso: 4, color: '#EADBBE', precio: 11, abv: 9, sabor: [5, 2, 2], alergenos: [], marida: 'curry-gambas-coco',
    nombre: { es: 'Colada de la Palmera', ca: 'Colada de la Palmera', en: 'Palm Tree Colada' },
    ing: { es: 'Ron, crema de coco, piña y lima', ca: 'Rom, crema de coco, pinya i llima', en: 'Rum, coconut cream, pineapple and lime' } },
  { id: 'pomelo', vaso: 5, color: '#EE8A86', precio: 11, abv: 8, sabor: [2, 4, 2], alergenos: [], marida: 'pescado-brasa',
    nombre: { es: 'Jardín de Pomelo', ca: 'Jardí d’Aranja', en: 'Grapefruit Garden' },
    ing: { es: 'Vodka, pomelo rosa, albahaca y tónica', ca: 'Vodka, aranja rosa, alfàbrega i tònica', en: 'Vodka, pink grapefruit, basil and tonic' } },
  { id: 'selva', vaso: 6, color: '#A3CC3E', precio: 7, abv: 0, sabor: [3, 4, 0], alergenos: [], marida: 'guacamole',
    nombre: { es: 'Selva Verde', ca: 'Selva Verda', en: 'Green Jungle' },
    ing: { es: 'Manzana verde, lima, menta y soda', ca: 'Poma verda, llima, menta i soda', en: 'Green apple, lime, mint and soda' } },
  { id: 'cafe', vaso: 7, color: '#B98B5E', precio: 12, abv: 15, sabor: [5, 1, 3], alergenos: ['lacteos'], marida: 'tarta-lima',
    nombre: { es: 'Café de Isla', ca: 'Cafè d’Illa', en: 'Island Coffee' },
    ing: { es: 'Licor de café, vainilla y nata', ca: 'Licor de cafè, vainilla i nata', en: 'Coffee liqueur, vanilla and cream' } },
  { id: 'mango', vaso: 8, color: '#F5A21C', precio: 13, abv: 14, sabor: [3, 3, 4], alergenos: [], marida: 'tacos-gamba', picante: true,
    nombre: { es: 'Mango Picante', ca: 'Mango Picant', en: 'Spicy Mango' },
    ing: { es: 'Tequila, mango, chile y lima', ca: 'Tequila, mango, bitxo i llima', en: 'Tequila, mango, chilli and lime' } },
  { id: 'palm', vaso: 9, color: '#C9802B', precio: 14, abv: 22, sabor: [3, 2, 5], alergenos: [], marida: 'carpaccio-pina',
    nombre: { es: 'Old Palm', ca: 'Old Palm', en: 'Old Palm' },
    ing: { es: 'Whisky, miel, cítricos y angostura', ca: 'Whisky, mel, cítrics i angostura', en: 'Whisky, honey, citrus and bitters' } },
  { id: 'sandia', vaso: 10, color: '#F2566B', precio: 7, abv: 0, sabor: [4, 3, 0], alergenos: [], marida: 'bowl-acai',
    nombre: { es: 'Sandía y Hierbabuena', ca: 'Síndria i Menta', en: 'Watermelon & Mint' },
    ing: { es: 'Sandía, hierbabuena y lima', ca: 'Síndria, menta i llima', en: 'Watermelon, mint and lime' } }
];

/* Cóctel del día (0 = domingo … 6 = sábado) y su «hora del sunset»: a precio especial en esa franja */
export const COCTEL_DIA = { dias: { 0: 'maracuya', 1: 'laguna', 2: 'pomelo', 3: 'colada', 4: 'mango', 5: 'sour', 6: 'maracuya' }, precio: 8, desde: '18:00', hasta: '20:00' };
