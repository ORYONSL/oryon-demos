/* ============================================================================
   LA CARTA DEL NEGOCIO · platos, vinos, cócteles, alérgenos y plato del día
   Para otro cliente se cambia ESTE archivo. Cada texto lleva sus tres idiomas.
   Carta ficticia de demostración (precios de ejemplo, IVA incluido).
   ============================================================================ */

// Los 14 alérgenos de declaración obligatoria (Reglamento UE 1169/2011)
export const ALERGENOS = {
  gluten: { es: 'Gluten', ca: 'Gluten', en: 'Gluten' },
  crustaceos: { es: 'Crustáceos', ca: 'Crustacis', en: 'Crustaceans' },
  huevo: { es: 'Huevo', ca: 'Ou', en: 'Egg' },
  pescado: { es: 'Pescado', ca: 'Peix', en: 'Fish' },
  cacahuetes: { es: 'Cacahuetes', ca: 'Cacauets', en: 'Peanuts' },
  soja: { es: 'Soja', ca: 'Soja', en: 'Soy' },
  lacteos: { es: 'Lácteos', ca: 'Lactis', en: 'Dairy' },
  frutos: { es: 'Frutos de cáscara', ca: 'Fruits de closca', en: 'Tree nuts' },
  apio: { es: 'Apio', ca: 'Api', en: 'Celery' },
  mostaza: { es: 'Mostaza', ca: 'Mostassa', en: 'Mustard' },
  sesamo: { es: 'Sésamo', ca: 'Sèsam', en: 'Sesame' },
  sulfitos: { es: 'Sulfitos', ca: 'Sulfits', en: 'Sulphites' },
  altramuces: { es: 'Altramuces', ca: 'Tramussos', en: 'Lupin' },
  moluscos: { es: 'Moluscos', ca: 'Mol·luscs', en: 'Molluscs' }
};

export const SECCIONES = ['tapas', 'brasa', 'postres'];

// Platos. formato: 'compartir' o 'individual'. porPersona: el precio se multiplica por comensal.
// recorte: foto sin fondo (rueda); foto: foto entera (tarjetas). maridaje: id de un vino o cóctel.
const P = id => ({ recorte: `assets/img/platos-recorte/${id}.webp`, foto: `assets/img/platos/${id}.webp` });
export const PLATOS = [
  // --- Para picar (la rueda de tapas) ---
  { id: 'pulpo-brasa', seccion: 'tapas', precio: 18.5, formato: 'compartir', alergenos: ['moluscos', 'lacteos'], maridaje: 'mar-de-frades', ...P('pulpo-brasa'),
    nombre: { es: 'Pulpo a la brasa', ca: 'Pop a la brasa', en: 'Chargrilled octopus' },
    desc: { es: 'Sobre parmentier de patata, pimentón de la Vera y aceite de oliva virgen.', ca: "Sobre parmentier de patata, pebre roig de la Vera i oli d'oliva verge.", en: 'On potato parmentier with smoked paprika and virgin olive oil.' } },
  { id: 'croquetas-jamon', seccion: 'tapas', precio: 9, formato: 'compartir', alergenos: ['gluten', 'huevo', 'lacteos'], maridaje: 'pasion-cuvee', ...P('croquetas-jamon'),
    nombre: { es: 'Croquetas de jamón ibérico', ca: 'Croquetes de pernil ibèric', en: 'Iberian ham croquettes' },
    desc: { es: 'Bechamel cremosa y jamón de bellota. Cuatro unidades.', ca: 'Beixamel cremosa i pernil de gla. Quatre unitats.', en: 'Creamy béchamel and acorn-fed ham. Four pieces.' } },
  { id: 'croquetas-carabinero', seccion: 'tapas', precio: 11.5, formato: 'compartir', alergenos: ['gluten', 'huevo', 'lacteos', 'crustaceos'], maridaje: 'pasion-blanco', ...P('croquetas-carabinero'),
    nombre: { es: 'Croquetas de carabinero', ca: 'Croquetes de carabiner', en: 'Scarlet prawn croquettes' },
    desc: { es: 'Con alioli de su coral. Cuatro unidades.', ca: 'Amb allioli del seu corall. Quatre unitats.', en: 'With a coral aioli. Four pieces.' } },
  { id: 'gambas-ajillo', seccion: 'tapas', precio: 14, formato: 'compartir', alergenos: ['crustaceos'], maridaje: 'mar-de-frades', ...P('gambas-ajillo'),
    nombre: { es: 'Gambas al ajillo', ca: "Gambes a l'all", en: 'Garlic prawns' },
    desc: { es: 'En cazuela de barro, con guindilla. El pan para mojar va aparte.', ca: 'En cassola de fang, amb bitxo. El pa per sucar va a part.', en: 'Sizzling in a clay dish with chilli. Bread for dipping comes on the side.' } },
  { id: 'calamares', seccion: 'tapas', precio: 12.5, formato: 'compartir', alergenos: ['moluscos', 'gluten', 'huevo'], maridaje: 'pasion-cuvee', ...P('calamares'),
    nombre: { es: 'Calamares a la andaluza', ca: "Calamars a l'andalusa", en: 'Andalusian-style squid' },
    desc: { es: 'Anillas crujientes con limón y mayonesa de lima.', ca: 'Anelles cruixents amb llimona i maionesa de llima.', en: 'Crispy rings with lemon and lime mayonnaise.' } },
  { id: 'jamon-iberico', seccion: 'tapas', precio: 22, formato: 'compartir', alergenos: ['gluten'], maridaje: 'pasion-tinto', ...P('jamon-iberico'),
    nombre: { es: 'Jamón ibérico de bellota', ca: 'Pernil ibèric de gla', en: 'Acorn-fed Iberian ham' },
    desc: { es: 'Cortado a cuchillo, con pan de cristal y tomate rallado.', ca: 'Tallat a ganivet, amb pa de vidre i tomata ratllada.', en: 'Hand-carved, with crystal bread and grated tomato.' } },
  { id: 'burrata', seccion: 'tapas', precio: 13, formato: 'compartir', alergenos: ['lacteos', 'frutos'], vegetariano: true, maridaje: 'pasion-rosado', ...P('burrata'),
    nombre: { es: 'Burrata con tomate confitado', ca: 'Burrata amb tomata confitada', en: 'Burrata with confit tomatoes' },
    desc: { es: 'Tomates de temporada, albahaca y pistacho tostado.', ca: 'Tomates de temporada, alfàbrega i festuc torrat.', en: 'Seasonal tomatoes, basil and toasted pistachio.' } },
  { id: 'alcachofas', seccion: 'tapas', precio: 11, formato: 'compartir', alergenos: ['lacteos'], vegetariano: true, maridaje: 'pasion-blanco', ...P('alcachofas'),
    nombre: { es: 'Alcachofas a la brasa', ca: 'Carxofes a la brasa', en: 'Chargrilled artichokes' },
    desc: { es: 'Con lascas de queso curado y aceite de romero.', ca: 'Amb encenalls de formatge curat i oli de romaní.', en: 'With shavings of cured cheese and rosemary oil.' } },
  { id: 'almejas', seccion: 'tapas', precio: 16, formato: 'compartir', alergenos: ['moluscos', 'sulfitos', 'gluten'], maridaje: 'mar-de-frades', ...P('almejas'),
    nombre: { es: 'Almejas a la marinera', ca: 'Cloïsses a la marinera', en: 'Clams marinera' },
    desc: { es: 'Salsa de vino blanco, ajo y perejil.', ca: 'Salsa de vi blanc, all i julivert.', en: 'In a white wine, garlic and parsley sauce.' } },
  { id: 'tartar-trufa', seccion: 'tapas', precio: 17.5, formato: 'individual', alergenos: ['huevo', 'mostaza', 'gluten'], maridaje: 'la-tremenda', ...P('tartar-trufa'),
    nombre: { es: 'Steak tartar con trufa', ca: 'Steak tàrtar amb tòfona', en: 'Steak tartare with truffle' },
    desc: { es: 'Solomillo picado a cuchillo, yema curada y trufa negra.', ca: 'Filet picat a ganivet, rovell curat i tòfona negra.', en: 'Hand-chopped sirloin, cured yolk and black truffle.' } },
  { id: 'tataki-atun', seccion: 'tapas', precio: 16.5, formato: 'compartir', alergenos: ['pescado', 'sesamo', 'soja'], maridaje: 'pasion-rosado', ...P('tataki-atun'),
    nombre: { es: 'Tataki de atún rojo', ca: 'Tataki de tonyina vermella', en: 'Bluefin tuna tataki' },
    desc: { es: 'Costra de sésamo, encurtidos y flores comestibles.', ca: 'Crosta de sèsam, envinagrats i flors comestibles.', en: 'Sesame crust, pickles and edible flowers.' } },
  { id: 'vieiras', seccion: 'tapas', precio: 15, formato: 'compartir', alergenos: ['moluscos', 'lacteos', 'frutos'], maridaje: 'pasion-cuvee', ...P('vieiras'),
    nombre: { es: 'Vieiras con panceta crujiente', ca: 'Vieires amb cansalada cruixent', en: 'Scallops with crispy pancetta' },
    desc: { es: 'Sobre crema de coliflor y aceite de avellana.', ca: "Sobre crema de coliflor i oli d'avellana.", en: 'On cauliflower cream with hazelnut oil.' } },

  // --- De la brasa ---
  { id: 'entrana-padron', seccion: 'brasa', precio: 21, formato: 'individual', alergenos: [], maridaje: 'pasion-tinto', ...P('entrana-padron'),
    nombre: { es: 'Entraña con pimientos de Padrón', ca: 'Entranya amb pebrots de Padrón', en: 'Skirt steak with Padrón peppers' },
    desc: { es: 'A la brasa de encina, con sal en escamas.', ca: "A la brasa d'alzina, amb sal en escates.", en: 'Grilled over holm-oak embers, with flaky salt.' } },
  { id: 'costillas', seccion: 'brasa', precio: 19, formato: 'compartir', alergenos: ['mostaza', 'sulfitos'], maridaje: 'la-tremenda', ...P('costillas'),
    nombre: { es: 'Costillas glaseadas', ca: 'Costelles glacejades', en: 'Glazed pork ribs' },
    desc: { es: 'Doce horas a baja temperatura y lacadas en la brasa con miel y romero.', ca: 'Dotze hores a baixa temperatura i lacades a la brasa amb mel i romaní.', en: 'Twelve hours low and slow, then lacquered over the embers with honey and rosemary.' } },
  { id: 'carrillera', seccion: 'brasa', precio: 18, formato: 'individual', alergenos: ['lacteos', 'sulfitos', 'apio'], maridaje: 'pasion-tinto', ...P('carrillera'),
    nombre: { es: 'Carrillera al vino tinto', ca: 'Galta al vi negre', en: 'Beef cheek in red wine' },
    desc: { es: 'Ocho horas de guiso, puré de patata y chalotas.', ca: 'Vuit hores de guisat, puré de patata i escalunyes.', en: 'Eight-hour braise with mashed potato and shallots.' } },
  { id: 'panceta-glaseada', seccion: 'brasa', precio: 16, formato: 'individual', alergenos: ['soja', 'sesamo'], maridaje: 'la-tremenda', ...P('panceta-glaseada'),
    nombre: { es: 'Panceta ibérica glaseada', ca: 'Cansalada ibèrica glacejada', en: 'Glazed Iberian pork belly' },
    desc: { es: 'Crujiente por fuera, melosa por dentro, con crema de boniato.', ca: 'Cruixent per fora, melosa per dins, amb crema de moniato.', en: 'Crisp outside, meltingly tender inside, with sweet potato cream.' } },
  { id: 'burger-brasa', seccion: 'brasa', precio: 15.5, formato: 'individual', alergenos: ['gluten', 'lacteos', 'huevo', 'sesamo', 'mostaza'], maridaje: 'pasion-tinto', ...P('burger-brasa'),
    nombre: { es: 'Burger de vaca madurada', ca: 'Burger de vaca madurada', en: 'Dry-aged beef burger' },
    desc: { es: 'Pan brioche, queso curado, cebolla confitada y rúcula.', ca: 'Pa brioix, formatge curat, ceba confitada i ruca.', en: 'Brioche bun, cured cheese, confit onion and rocket.' } },
  { id: 'bacalao-pisto', seccion: 'brasa', precio: 19.5, formato: 'individual', alergenos: ['pescado'], maridaje: 'pasion-blanco', ...P('bacalao-pisto'),
    nombre: { es: 'Bacalao confitado con pisto', ca: 'Bacallà confitat amb samfaina', en: 'Confit cod with pisto' },
    desc: { es: 'Lomo a baja temperatura sobre pisto de la huerta.', ca: "Llom a baixa temperatura sobre samfaina de l'horta.", en: 'Slow-cooked loin on a garden-vegetable pisto.' } },
  { id: 'arroz-marisco', seccion: 'brasa', precio: 19, porPersona: true, formato: 'compartir', alergenos: ['crustaceos', 'moluscos', 'pescado', 'apio'], maridaje: 'mar-de-frades', ...P('arroz-marisco'),
    nombre: { es: 'Arroz meloso de marisco', ca: 'Arròs melós de marisc', en: 'Creamy seafood rice' },
    desc: { es: 'Gamba roja, mejillón y fumet de roca. Precio por persona, mínimo dos.', ca: 'Gamba vermella, musclo i fumet de roca. Preu per persona, mínim dues.', en: 'Red prawn, mussels and rockfish stock. Price per person, minimum two.' } },
  { id: 'carabineros', seccion: 'brasa', precio: 24, formato: 'compartir', alergenos: ['crustaceos'], maridaje: 'pasion-cuvee', ...P('carabineros'),
    nombre: { es: 'Carabineros a la plancha', ca: 'Carabiners a la planxa', en: 'Grilled scarlet prawns' },
    desc: { es: 'Dos piezas, con sal gruesa y aceite de ajo.', ca: "Dues peces, amb sal grossa i oli d'all.", en: 'Two pieces, with coarse salt and garlic oil.' } },
  { id: 'langostinos-brasa', seccion: 'brasa', precio: 17, formato: 'compartir', alergenos: ['crustaceos', 'lacteos'], maridaje: 'pasion-blanco', ...P('langostinos-brasa'),
    nombre: { es: 'Langostinos a la brasa', ca: 'Llagostins a la brasa', en: 'Chargrilled king prawns' },
    desc: { es: 'Con mantequilla de ajo negro y lima.', ca: "Amb mantega d'all negre i llima.", en: 'With black garlic and lime butter.' } },
  { id: 'coliflor', seccion: 'brasa', precio: 12, formato: 'compartir', alergenos: ['frutos'], vegetariano: true, maridaje: 'pasion-blanco', ...P('coliflor'),
    nombre: { es: 'Coliflor asada', ca: 'Coliflor rostida', en: 'Roasted cauliflower' },
    desc: { es: 'Crema de almendra, almendra laminada y ralladura de limón.', ca: "Crema d'ametlla, ametlla laminada i ratlladura de llimona.", en: 'Almond cream, flaked almonds and lemon zest.' } },

  // --- Postres ---
  { id: 'tarta-queso', seccion: 'postres', precio: 7.5, formato: 'individual', alergenos: ['lacteos', 'huevo', 'gluten'], vegetariano: true, maridaje: 'moscatel-marina', ...P('tarta-queso'),
    nombre: { es: 'Tarta de queso al horno', ca: 'Pastís de formatge al forn', en: 'Baked cheesecake' },
    desc: { es: 'Cremosa por dentro, con compota de frutos rojos.', ca: 'Cremosa per dins, amb compota de fruits vermells.', en: 'Creamy centre with red berry compote.' } },
  { id: 'coulant', seccion: 'postres', precio: 7.5, formato: 'individual', alergenos: ['lacteos', 'huevo', 'gluten'], vegetariano: true, maridaje: 'espresso-martini', ...P('coulant'),
    nombre: { es: 'Coulant de chocolate', ca: 'Coulant de xocolata', en: 'Chocolate fondant' },
    desc: { es: 'Corazón fundido, helado de vainilla y frambuesas.', ca: 'Cor fos, gelat de vainilla i gerds.', en: 'Molten centre, vanilla ice cream and raspberries.' } },
  { id: 'tarta-limon', seccion: 'postres', precio: 7, formato: 'individual', alergenos: ['lacteos', 'huevo', 'gluten'], vegetariano: true, maridaje: 'moscatel-marina', ...P('tarta-limon'),
    nombre: { es: 'Tarta de limón y merengue', ca: 'Pastís de llimona i merenga', en: 'Lemon meringue tart' },
    desc: { es: 'Crema de limón, merengue tostado y crumble de mantequilla.', ca: 'Crema de llimona, merenga torrada i crumble de mantega.', en: 'Lemon curd, toasted meringue and butter crumble.' } }
];

// Vinos: botellas ILUSTRADAS (no hay fotos de producto autorizadas). Etiquetas y bodegas de ejemplo.
// liquido: color del vino en la copa · vidrio: color de la botella · patron: azulejo de la etiqueta
// Vinos REALES: fotos oficiales de cada bodega (origen/vinos, preparadas con herramientas/preparar-vinos.py).
// Uva, D.O. y notas, de las fichas de las propias bodegas. Los precios son de ejemplo (los pondría el restaurante).
// «liquido» = color del vino (el brillo que sale detrás de la botella al llegar al centro).
export const VINOS = [
  { id: 'pasion-blanco', nombre: 'Pasión de Bobal Blanco', bodega: 'Raíces Ibéricas', uva: 'Bobal (blanc de noirs)', do: 'D.O. Utiel-Requena', copa: 4.5, botella: 22, liquido: '#E9D68C', foto: 'assets/img/vinos/pasion-blanco.webp', ancho: 295,
    tipo: { es: 'Blanco', ca: 'Blanc', en: 'White' },
    desc: { es: 'Un blanco hecho con uva tinta: floral, con un recuerdo de frutos rojos. Fresco y elegante.', ca: 'Un blanc fet amb raïm negre: floral, amb un record de fruits vermells. Fresc i elegant.', en: 'A white made from red grapes: floral, with a hint of red berries. Fresh and elegant.' } },
  { id: 'mar-de-frades', nombre: 'Mar de Frades Albariño', bodega: 'Mar de Frades', uva: 'Albariño', do: 'D.O. Rías Baixas', copa: 7, botella: 36, liquido: '#9CC3EE', foto: 'assets/img/vinos/mar-de-frades.webp', ancho: 328,
    tipo: { es: 'Blanco', ca: 'Blanc', en: 'White' },
    desc: { es: 'Fresco y salino, con pera y manzana. El de la botella azul: hecho para el marisco.', ca: 'Fresc i salí, amb pera i poma. El de l’ampolla blava: fet per al marisc.', en: 'Fresh and saline, with pear and apple. The one in the blue bottle: made for seafood.' } },
  { id: 'pasion-rosado', nombre: 'Pasión de Bobal Rosado', bodega: 'Raíces Ibéricas', uva: 'Bobal', do: 'D.O. Utiel-Requena', copa: 4.5, botella: 22, liquido: '#F2A6A2', foto: 'assets/img/vinos/pasion-rosado.webp', ancho: 294,
    tipo: { es: 'Rosado', ca: 'Rosat', en: 'Rosé' },
    desc: { es: 'Fresa y frambuesa, ágil y con una acidez muy viva.', ca: 'Maduixa i gerd, àgil i amb una acidesa molt viva.', en: 'Strawberry and raspberry, lively and crisp.' } },
  { id: 'pasion-cuvee', nombre: 'Pasión Cuvée Brut Nature', bodega: 'Raíces Ibéricas', uva: 'Chardonnay · Macabeo · Xarel·lo', do: 'D.O. Cava', copa: 5, botella: 24, liquido: '#F3E6A8', foto: 'assets/img/vinos/pasion-cuvee.webp', ancho: 274, espumoso: true,
    tipo: { es: 'Espumoso', ca: 'Escumós', en: 'Sparkling' },
    desc: { es: 'Burbuja fina, fruta blanca, cítricos y un punto de bollería. Sin azúcar añadido: para brindar.', ca: 'Bombolla fina, fruita blanca, cítrics i un punt de brioixeria. Sense sucre afegit: per brindar.', en: 'Fine bubbles, white fruit, citrus and a touch of brioche. No added sugar: made for toasting.' } },
  { id: 'pasion-tinto', nombre: 'Pasión de Bobal Tinto', bodega: 'Raíces Ibéricas', uva: 'Bobal', do: 'D.O. Utiel-Requena', copa: 5.5, botella: 28, liquido: '#8A2438', foto: 'assets/img/vinos/pasion-tinto.webp', ancho: 294,
    tipo: { es: 'Tinto', ca: 'Negre', en: 'Red' },
    desc: { es: 'De viñas de más de 80 años: fruta roja y negra madura, especias y un paso por barrica. Pide brasa.', ca: 'De vinyes de més de 80 anys: fruita vermella i negra madura, espècies i un pas per bóta. Demana brasa.', en: 'From vines over 80 years old: ripe red and black fruit, spice and a touch of oak. Made for the grill.' } },
  { id: 'la-tremenda', nombre: 'La Tremenda Monastrell', bodega: 'Enrique Mendoza', uva: 'Monastrell', do: 'D.O. Alicante', copa: 4.5, botella: 20, liquido: '#7A1E3A', foto: 'assets/img/vinos/la-tremenda.webp', ancho: 271,
    tipo: { es: 'Tinto', ca: 'Negre', en: 'Red' },
    desc: { es: 'Monastrell de Villena, vendimiada a mano: hierbas mediterráneas, arándanos y ciruela. Fresco y vibrante.', ca: 'Monastrell de Villena, veremada a mà: herbes mediterrànies, nabius i pruna. Fresc i vibrant.', en: 'Hand-picked Monastrell from Villena: Mediterranean herbs, blueberry and plum. Fresh and vibrant.' } },
  { id: 'moscatel-marina', nombre: 'Moscatel de la Marina', bodega: 'Enrique Mendoza', uva: 'Moscatel de Alejandría', do: 'D.O. Alicante', copa: 4.5, botella: 24, liquido: '#E3C766', foto: 'assets/img/vinos/moscatel-marina.webp', ancho: 226, dulce: true,
    tipo: { es: 'Dulce', ca: 'Dolç', en: 'Sweet' },
    desc: { es: 'Miel de azahar, piel de naranja y mandarina, con una acidez que lo hace ligero. Para los postres.', ca: 'Mel de tarongina, pell de taronja i mandarina, amb una acidesa que el fa lleuger. Per a les postres.', en: 'Orange-blossom honey, orange peel and mandarin, with a lift of acidity. For dessert.' } }
];

// Cócteles: vasos recortados de la plantilla Altamar (vacío y lleno, para la animación de servido)
const V = n => ({ vacio: `assets/img/servido/bebida-${n}-vacio.webp`, lleno: `assets/img/servido/bebida-${n}-lleno.webp` });
export const COCTELES = [
  { id: 'azul-mediterraneo', precio: 10, sinAlcohol: true, color: '#2BB3E6', ...V('01'),
    nombre: { es: 'Azul Mediterráneo', ca: 'Blau Mediterrani', en: 'Mediterranean Blue' },
    ingredientes: { es: 'Ginebra, curaçao azul, lima y tónica', ca: 'Ginebra, curaçao blau, llima i tònica', en: 'Gin, blue curaçao, lime and tonic' },
    desc: { es: 'El cóctel de la casa: del color del azulejo y fresco como la brisa.', ca: 'El còctel de la casa: del color de la rajola i fresc com la brisa.', en: 'The house cocktail: tile-blue and as fresh as the sea breeze.' } },
  { id: 'agua-valencia', precio: 9.5, color: '#F39A2B', ...V('02'),
    nombre: { es: 'Agua de València', ca: 'Aigua de València', en: 'Agua de València' },
    ingredientes: { es: 'Cava, zumo de naranja, vodka y ginebra', ca: 'Cava, suc de taronja, vodka i ginebra', en: 'Cava, orange juice, vodka and gin' },
    desc: { es: 'El clásico de la ciudad, con naranja recién exprimida.', ca: 'El clàssic de la ciutat, amb taronja acabada d’esprémer.', en: "The city's classic, with freshly squeezed orange." } },
  { id: 'rosa-albufera', precio: 10.5, color: '#E86A86', ...V('03'),
    nombre: { es: "Rosa d'Albufera", ca: "Rosa d'Albufera", en: "Rosa d'Albufera" },
    ingredientes: { es: 'Ginebra, frambuesa, lima y flor comestible', ca: 'Ginebra, gerd, llima i flor comestible', en: 'Gin, raspberry, lime and an edible flower' },
    desc: { es: 'Afrutado y floral, en copa coupé.', ca: 'Afruitat i floral, en copa coupé.', en: 'Fruity and floral, served in a coupe.' } },
  { id: 'horchata-colada', precio: 10, sinAlcohol: true, color: '#EFE3C8', ...V('04'),
    nombre: { es: 'Horchata Colada', ca: 'Orxata Colada', en: 'Horchata Colada' },
    ingredientes: { es: 'Horchata de chufa, ron blanco y piña', ca: 'Orxata de xufa, rom blanc i pinya', en: 'Tiger-nut horchata, white rum and pineapple' },
    desc: { es: 'La piña colada, a la valenciana.', ca: 'La piña colada, a la valenciana.', en: 'Piña colada, Valencian style.' } },
  { id: 'paloma-pomelo', precio: 9.5, color: '#F27B7B', ...V('05'),
    nombre: { es: 'Paloma de pomelo', ca: "Paloma d'aranja", en: 'Grapefruit Paloma' },
    ingredientes: { es: 'Tequila, pomelo rosa, lima y soda', ca: 'Tequila, aranja rosa, llima i soda', en: 'Tequila, pink grapefruit, lime and soda' },
    desc: { es: 'Cítrico, amargo y muy refrescante.', ca: 'Cítric, amarg i molt refrescant.', en: 'Citrusy, bitter and very refreshing.' } },
  { id: 'mojito-albahaca', precio: 9.5, sinAlcohol: true, color: '#C6DD4E', ...V('06'),
    nombre: { es: 'Mojito de albahaca', ca: "Mojito d'alfàbrega", en: 'Basil mojito' },
    ingredientes: { es: 'Ron, albahaca, lima y soda', ca: 'Rom, alfàbrega, llima i soda', en: 'Rum, basil, lime and soda' },
    desc: { es: 'El mojito de siempre, con albahaca del huerto.', ca: "El mojito de sempre, amb alfàbrega de l'hort.", en: 'The classic mojito, with basil from the garden.' } },
  { id: 'espresso-martini', precio: 10.5, color: '#C99A6B', ...V('07'),
    nombre: { es: 'Espresso Martini', ca: 'Espresso Martini', en: 'Espresso Martini' },
    ingredientes: { es: 'Vodka, café recién hecho y licor de café', ca: 'Vodka, cafè acabat de fer i licor de cafè', en: 'Vodka, fresh espresso and coffee liqueur' },
    desc: { es: 'Para alargar la sobremesa.', ca: 'Per allargar la sobretaula.', en: 'To make the evening last.' } },
  { id: 'margarita-sanguina', precio: 10.5, color: '#F08A24', ...V('08'),
    nombre: { es: 'Margarita de naranja sanguina', ca: 'Margarita de taronja sanguina', en: 'Blood orange margarita' },
    ingredientes: { es: 'Tequila, naranja sanguina, guindilla y sal ahumada', ca: 'Tequila, taronja sanguina, bitxo i sal fumada', en: 'Tequila, blood orange, chilli and smoked salt' },
    desc: { es: 'Con un punto picante que despierta.', ca: 'Amb un punt picant que desperta.', en: 'With a wake-up kick of chilli.' } },
  { id: 'old-fashioned', precio: 11, color: '#E08B3A', ...V('09'),
    nombre: { es: 'Old Fashioned de naranja', ca: 'Old Fashioned de taronja', en: 'Orange Old Fashioned' },
    ingredientes: { es: 'Bourbon, naranja amarga, angostura y cereza', ca: 'Bourbon, taronja amarga, angostura i cirera', en: 'Bourbon, bitter orange, Angostura and cherry' },
    desc: { es: 'Lento, aromático y sin prisas.', ca: 'Lent, aromàtic i sense presses.', en: 'Slow, aromatic and unhurried.' } },
  { id: 'spritz-sandia', precio: 9, sinAlcohol: true, color: '#E8434B', ...V('10'),
    nombre: { es: 'Spritz de sandía', ca: 'Spritz de síndria', en: 'Watermelon spritz' },
    ingredientes: { es: 'Vermú blanco, sandía, cava y menta', ca: 'Vermut blanc, síndria, cava i menta', en: 'White vermouth, watermelon, cava and mint' },
    desc: { es: 'Sabe a terraza de verano.', ca: "Té gust de terrassa d'estiu.", en: 'Tastes like a summer terrace.' } }
];

// Plato del día por defecto. El panel del dueño (fase 7) lo podrá cambiar; el cambio se guarda en este navegador.
export const PLATO_DIA = {
  plato: 'arroz-marisco',
  precio: 16.5,
  nota: { es: 'Solo hoy y hasta que se acabe.', ca: "Només avui i fins que s'acabi.", en: 'Today only, while it lasts.' }
};

// La cocina cierra este número de minutos antes que el local
export const COCINA_CIERRA_ANTES = 30;
