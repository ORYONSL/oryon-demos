/* ============================================================================
   CONTENIDO DE LAS SECCIONES DE LA FASE 8 · galería, equipo e historia, experiencias, tarjeta regalo y pie
   Para otro cliente se cambia ESTE archivo. Cada texto lleva sus tres idiomas.
   La historia, la chef, los precios y los textos legales son FICTICIOS (demostración de ORYON).
   ============================================================================ */

/* GALERÍA · fotogramas del vídeo de origen (herramientas/preparar-galeria.mjs).
   forma: el hueco que ocupa en el mosaico (grande, alta, pequena, ancha). Cada foto tiene su versión -p (pequeña). */
const G = (id, ancho, alto, forma, titulo, alt, foco = '50% 50%') => ({ id, src: `assets/img/galeria/${id}.webp`, mini: `assets/img/galeria/${id}-p.webp`, ancho, alto, forma, titulo, alt, foco });
export const GALERIA = [
  G('sala', 1600, 900, 'grande', { es: 'La sala, a media tarde', ca: 'La sala, a mitja tarda', en: 'The dining room, mid-afternoon' },
    { es: 'La sala con lámparas de mimbre, mesas de madera y la barra de azulejo azul, vista entre las hojas de una planta.', ca: 'La sala amb làmpades de vímet, taules de fusta i la barra de rajola blava, vista entre les fulles d’una planta.', en: 'The dining room with wicker lamps, wooden tables and the blue-tiled bar, seen through the leaves of a plant.' }),
  G('cana', 864, 1080, 'alta', { es: 'La primera caña', ca: 'La primera canya', en: 'The first beer' },
    { es: 'Una caña recién tirada, con su espuma, en la mano del camarero.', ca: 'Una canya acabada de tirar, amb la seva escuma, a la mà del cambrer.', en: 'A freshly pulled beer with its foamy head, in the waiter’s hand.' }),
  G('cafetera', 1080, 1080, 'pequena', { es: 'La cafetera, siempre a punto', ca: 'La cafetera, sempre a punt', en: 'The coffee machine, always ready' },
    { es: 'Detalle de la cafetera de la barra, con su manómetro y el vapor.', ca: 'Detall de la cafetera de la barra, amb el manòmetre i el vapor.', en: 'Close-up of the bar’s coffee machine, with its gauge and steam.' }),
  G('brindis', 1600, 900, 'pequena', { es: 'Salud, sin prisa', ca: 'Salut, sense pressa', en: 'Cheers, no rush' },
    { es: 'Dos amigas brindan con vino blanco junto a la pared de azulejo azul.', ca: 'Dues amigues brinden amb vi blanc al costat de la paret de rajola blava.', en: 'Two friends toast with white wine by the blue-tiled wall.' }, '55% 50%'),
  G('postre', 864, 1080, 'alta', { es: 'El postre de los peques', ca: 'Les postres dels petits', en: 'Dessert for the little ones' },
    { es: 'Un niño prueba el postre con una cuchara y mira a la cámara.', ca: 'Un nen tasta les postres amb una cullera i mira la càmera.', en: 'A little boy tastes his dessert with a spoon and looks at the camera.' }, '50% 32%'),
  G('horno', 1600, 900, 'ancha', { es: 'Pan en el horno de leña', ca: 'Pa al forn de llenya', en: 'Bread in the wood-fired oven' },
    { es: 'Un pan se dora dentro del horno de leña.', ca: 'Un pa es daura dins del forn de llenya.', en: 'A loaf turns golden inside the wood-fired oven.' }),
  G('familia', 1600, 900, 'grande', { es: 'Platos al centro', ca: 'Plats al mig', en: 'Plates in the middle' },
    { es: 'Una familia comparte varios platos en la misma mesa.', ca: 'Una família comparteix diversos plats a la mateixa taula.', en: 'A family shares several dishes at the same table.' }),
  G('llegada', 1600, 900, 'alta', { es: 'Las de siempre, llegando', ca: 'Les de sempre, arribant', en: 'The regulars arriving' },
    { es: 'Dos amigas entran en la tasca por la puerta de la terraza.', ca: 'Dues amigues entren a la tasca per la porta de la terrassa.', en: 'Two friends walk into the tavern through the terrace door.' }, '30% 50%'),
  G('cafe', 1600, 900, 'pequena', { es: 'Café de sobremesa', ca: 'Cafè de sobretaula', en: 'After-dinner coffee' },
    { es: 'El camarero vierte la leche y dibuja en el café.', ca: 'El cambrer aboca la llet i dibuixa al cafè.', en: 'The waiter pours the milk and draws in the coffee.' }, '30% 50%'),
  G('gulas', 1260, 500, 'pequena', { es: 'De la cocina a la mesa', ca: 'De la cuina a la taula', en: 'From the kitchen to the table' },
    { es: 'Un tenedor coge patatas con huevo y gulas de un plato de cerámica.', ca: 'Una forquilla agafa patates amb ou i gules d’un plat de ceràmica.', en: 'A fork lifts potatoes with egg and baby eel-style gulas from a ceramic plate.' }, '45% 50%'),
  G('sala-alta', 1600, 900, 'alta', { es: 'La sala desde el altillo', ca: 'La sala des de l’altell', en: 'The room from the mezzanine' },
    { es: 'La sala vista desde arriba, entre la barandilla y una planta.', ca: 'La sala vista des de dalt, entre la barana i una planta.', en: 'The dining room seen from above, between the railing and a plant.' }, '62% 50%'),
  G('sobremesa', 1600, 900, 'ancha', { es: 'Sobremesa en buena compañía', ca: 'Sobretaula en bona companyia', en: 'Good company, long sobremesa' },
    { es: 'Una pareja ríe en la mesa junto a la ventana, con dos cañas y pan.', ca: 'Una parella riu a la taula al costat de la finestra, amb dues canyes i pa.', en: 'A couple laughs at a table by the window, with two beers and bread.' }, '50% 40%')
];

/* EQUIPO E HISTORIA (ficticia) */
export const HISTORIA = {
  chef: {
    nombre: 'Amparo Vidal',
    foto: 'assets/img/galeria/manos.webp',
    alt: { es: 'Unas manos dan forma a la masa sobre la harina.', ca: 'Unes mans donen forma a la massa sobre la farina.', en: 'Hands shaping dough on a floured counter.' }
  },
  hitos: [
    { anio: '1962', titulo: { es: 'La bodega', ca: 'El celler', en: 'The wine shop' }, texto: { es: 'La abuela Pepa abre una bodega de vino a granel en una esquina del Carmen.', ca: 'L’àvia Pepa obre un celler de vi a granel en una cantonada del Carme.', en: 'Grandma Pepa opens a bulk wine shop on a corner in El Carmen.' } },
    { anio: '1987', titulo: { es: 'La primera brasa', ca: 'La primera brasa', en: 'The first grill' }, texto: { es: 'Su hijo Vicent la convierte en tasca: cuatro mesas, tapas y una brasa de encina.', ca: 'El seu fill Vicent la converteix en tasca: quatre taules, tapes i una brasa d’alzina.', en: 'Her son Vicent turns it into a tavern: four tables, tapas and an oak-fired grill.' } },
    { anio: '2004', titulo: { es: 'El arroz del domingo', ca: 'L’arròs del diumenge', en: 'Sunday rice' }, texto: { es: 'Rosa añade el arroz de los domingos y se empieza a formar cola en la calle.', ca: 'La Rosa afegeix l’arròs dels diumenges i es comença a formar cua al carrer.', en: 'Rosa adds Sunday rice and a queue starts forming down the street.' } },
    { anio: '2015', titulo: { es: 'Los azulejos', ca: 'Les rajoles', en: 'The tiles' }, texto: { es: 'Tras una pared aparecen los azulejos originales de 1920. Los restauramos uno a uno.', ca: 'Darrere d’una paret apareixen les rajoles originals de 1920. Les restaurem una a una.', en: 'The original 1920 tiles turn up behind a wall. We restore them one by one.' } },
    { anio: '2021', titulo: { es: 'Amparo, a los fogones', ca: 'L’Amparo, als fogons', en: 'Amparo takes the stove' }, texto: { es: 'La nieta vuelve de cocinar fuera y afina las recetas de la familia.', ca: 'La néta torna de cuinar fora i afina les receptes de la família.', en: 'The granddaughter comes home from cooking abroad and fine-tunes the family recipes.' } },
    { anio: { es: 'Hoy', ca: 'Avui', en: 'Today' }, titulo: { es: 'Sobremesa sin reloj', ca: 'Sobretaula sense rellotge', en: 'Sobremesa, no clock' }, texto: { es: 'Se reserva en la web, el WhatsApp avisa solo y la sobremesa sigue sin prisa.', ca: 'Es reserva al web, el WhatsApp avisa sol i la sobretaula continua sense pressa.', en: 'You book online, WhatsApp sends the reminders, and sobremesa still takes its time.' } }
  ]
};

/* EXPERIENCIAS Y MOMENTOS · cada una con su llamada a la acción.
   accion: 'reservar' (abre la reserva ya preparada con «preparar») o 'presupuesto' (formulario de solicitud) */
export const EXPERIENCIAS = [
  { id: 'mediodia', foto: 'assets/img/galeria/sala-p.webp', foco: '40% 50%', accion: 'reservar', preparar: { servicio: 'comida', personas: 2 },
    precio: { es: '22 € · de martes a viernes', ca: '22 € · de dimarts a divendres', en: '€22 · Tuesday to Friday' } },
  { id: 'grupos', foto: 'assets/img/galeria/familia-p.webp', foco: '50% 50%', accion: 'reservar', preparar: { servicio: 'cena', personas: 8 },
    precio: { es: 'Desde 38 € por persona', ca: 'Des de 38 € per persona', en: 'From €38 per person' } },
  { id: 'empresa', foto: 'assets/img/galeria/sala-alta-p.webp', foco: '60% 50%', accion: 'presupuesto',
    precio: { es: 'De 10 a 60 personas', ca: 'De 10 a 60 persones', en: '10 to 60 guests' } },
  { id: 'celebraciones', foto: 'assets/img/galeria/brindis-p.webp', foco: '55% 50%', accion: 'reservar', preparar: { servicio: 'cena', personas: 6, ocasion: 'cumpleanos' },
    precio: { es: 'Tarta casera con vela incluida', ca: 'Pastís casolà amb espelma inclòs', en: 'Homemade cake with a candle included' } },
  { id: 'terraza', foto: 'assets/img/galeria/llegada-p.webp', foco: '35% 50%', accion: 'reservar', preparar: { servicio: 'cena', personas: 2, zona: 'terraza' },
    precio: { es: 'De mayo a octubre', ca: 'De maig a octubre', en: 'May to October' } }
];

/* TARJETA REGALO (sin cobros: es una demostración) */
export const REGALO = {
  importes: [30, 50, 75, 100, 150],
  minimo: 10, maximo: 500, porDefecto: 50, mesesValidez: 12,
  disenos: [
    { id: 'clasico', patron: 'brasa', tinta: '#1F4E8C', fondo: '#FBF8F2', placa: '#FBF8F2', texto: '#0E2340', acento: '#C8643B', nombre: { es: 'Azulejo clásico', ca: 'Rajola clàssica', en: 'Classic tile' } },
    { id: 'terracota', patron: 'rosa', tinta: '#C8643B', fondo: '#F4EDE1', placa: '#FBF8F2', texto: '#5E2A14', acento: '#1F4E8C', nombre: { es: 'Terracota', ca: 'Terracota', en: 'Terracotta' } },
    { id: 'noche', patron: 'estrella', tinta: '#F2B48F', fondo: '#0E2340', placa: '#0E2340', texto: '#FBF8F2', acento: '#F2B48F', nombre: { es: 'Noche de verano', ca: 'Nit d’estiu', en: 'Summer night' } }
  ]
};

/* PIE · Club Brasa Azul, redes ficticias y textos legales de ejemplo */
export const CLUB = {
  ventajas: [
    { es: 'Prioridad en la lista de espera', ca: 'Prioritat a la llista d’espera', en: 'Priority on the waiting list' },
    { es: 'Una cata de vinos al mes con el sumiller', ca: 'Un tast de vins al mes amb el sommelier', en: 'A monthly wine tasting with our sommelier' },
    { es: 'El postre de tu cumpleaños, invita la casa', ca: 'Les postres del teu aniversari, convida la casa', en: 'Your birthday dessert is on the house' }
  ]
};
export const REDES = [
  { id: 'instagram', nombre: 'Instagram', usuario: '@brasaazul.demo' },
  { id: 'tiktok', nombre: 'TikTok', usuario: '@brasaazul.demo' },
  { id: 'facebook', nombre: 'Facebook', usuario: 'Brasa Azul (demo)' }
];
// Datos de empresa FICTICIOS para los textos legales de ejemplo
export const EMPRESA = { razon: 'Brasa Azul Hostelería, S. L. (ficticia)', nif: 'B00000000', registro: { es: 'Registro Mercantil de València (dato de ejemplo)', ca: 'Registre Mercantil de València (dada d’exemple)', en: 'València Commercial Register (sample data)' } };
export const LEGAL = {
  aviso: {
    titulo: { es: 'Aviso legal', ca: 'Avís legal', en: 'Legal notice' },
    texto: {
      es: ['Esta web es una demostración creada por ORYON. Brasa Azul es un local ficticio y los datos de esta página son de ejemplo.', 'Titular (ficticio): {razon}, NIF {nif}, Carrer del Taulell, 12, 46003 València. {registro}.', 'Los textos, el diseño y el sistema de azulejos son de ORYON. Las fotografías proceden de un vídeo usado con permiso y solo para esta demostración privada.', 'Quien use esta web se compromete a hacerlo de buena fe. No se vende nada ni se cobra nada en ella.'],
      ca: ['Aquest web és una demostració creada per ORYON. Brasa Azul és un local fictici i les dades d’aquesta pàgina són d’exemple.', 'Titular (fictici): {razon}, NIF {nif}, Carrer del Taulell, 12, 46003 València. {registro}.', 'Els textos, el disseny i el sistema de rajoles són d’ORYON. Les fotografies provenen d’un vídeo usat amb permís i només per a aquesta demostració privada.', 'Qui faci servir aquest web es compromet a fer-ho de bona fe. No s’hi ven res ni s’hi cobra res.'],
      en: ['This website is a demo built by ORYON. Brasa Azul is a fictional venue and the details on this page are samples.', 'Owner (fictional): {razon}, tax ID {nif}, Carrer del Taulell, 12, 46003 València. {registro}.', 'The text, design and tile system belong to ORYON. The photographs come from a video used with permission, only for this private demo.', 'Anyone using this website agrees to do so in good faith. Nothing is sold or charged here.']
    }
  },
  privacidad: {
    titulo: { es: 'Política de privacidad', ca: 'Política de privacitat', en: 'Privacy policy' },
    texto: {
      es: ['En esta demostración, lo que escribes (reservas, lista de espera, tarjeta regalo o el Club) se guarda solo en tu navegador. No se envía a ningún servidor ni a terceros.', 'En la web real: el responsable sería el restaurante; los datos se usarían solo para gestionar tu reserva y avisarte por WhatsApp o correo, y se borrarían al año de tu última visita.', 'Podrías pedir en cualquier momento ver, corregir o borrar tus datos escribiendo al correo del restaurante.', 'Para borrar ahora lo guardado en esta demo, usa «Borrar los datos de esta demo» en el panel del dueño o borra los datos del sitio en tu navegador.'],
      ca: ['En aquesta demostració, el que escrius (reserves, llista d’espera, targeta regal o el Club) es desa només al teu navegador. No s’envia a cap servidor ni a tercers.', 'Al web real: el responsable seria el restaurant; les dades s’usarien només per gestionar la teva reserva i avisar-te per WhatsApp o correu, i s’esborrarien a l’any de la teva última visita.', 'Podries demanar en qualsevol moment veure, corregir o esborrar les teves dades escrivint al correu del restaurant.', 'Per esborrar ara el que s’ha desat en aquesta demo, fes servir «Esborrar les dades d’aquesta demo» al panell del propietari o esborra les dades del lloc al navegador.'],
      en: ['In this demo, whatever you type (bookings, waiting list, gift card or the Club) is saved only in your browser. Nothing is sent to any server or third party.', 'On the real website, the restaurant would be the data controller; your details would only be used to manage your booking and message you on WhatsApp or by email, and would be deleted one year after your last visit.', 'You could ask at any time to see, correct or delete your details by emailing the restaurant.', 'To clear what this demo has saved, use “Clear this demo’s data” in the owner’s dashboard or clear this site’s data in your browser.']
    }
  },
  cookies: {
    titulo: { es: 'Cookies', ca: 'Galetes', en: 'Cookies' },
    texto: {
      es: ['Esta demostración no usa cookies de publicidad ni de análisis.', 'Solo guarda en tu navegador lo necesario para que funcione: el idioma elegido, tus reservas de prueba y los cambios hechos desde el panel.', 'Las tipografías y las librerías de animación se cargan de sus servidores públicos, sin enviarles ningún dato tuyo.'],
      ca: ['Aquesta demostració no fa servir galetes de publicitat ni d’anàlisi.', 'Només desa al teu navegador el necessari perquè funcioni: l’idioma triat, les teves reserves de prova i els canvis fets des del panell.', 'Les tipografies i les llibreries d’animació es carreguen dels seus servidors públics, sense enviar-los cap dada teva.'],
      en: ['This demo uses no advertising or analytics cookies.', 'It only saves what it needs to work in your browser: your chosen language, your test bookings and changes made from the dashboard.', 'Fonts and animation libraries load from their public servers, without sending them any of your data.']
    }
  },
  accesibilidad: {
    titulo: { es: 'Accesibilidad', ca: 'Accessibilitat', en: 'Accessibility' },
    texto: {
      es: ['Queremos que cualquiera pueda reservar: la web se maneja con teclado, tiene textos alternativos y respeta la opción «reducir movimiento» de tu dispositivo.', 'Con «reducir movimiento», la película se ve como fotos con texto y las animaciones se quedan quietas.', 'Si algo no te funciona, en la web real nos lo podrías contar por teléfono o WhatsApp y lo arreglaríamos.'],
      ca: ['Volem que tothom pugui reservar: el web es fa servir amb teclat, té textos alternatius i respecta l’opció «reduir moviment» del teu dispositiu.', 'Amb «reduir moviment», la pel·lícula es veu com a fotos amb text i les animacions es queden quietes.', 'Si alguna cosa no et funciona, al web real ens ho podries explicar per telèfon o WhatsApp i ho arreglaríem.'],
      en: ['We want everyone to be able to book: the website works with a keyboard, has alternative text and respects your device’s “reduce motion” setting.', 'With “reduce motion” on, the film becomes photos with text and animations stay still.', 'If something doesn’t work for you, on the real website you could tell us by phone or WhatsApp and we would fix it.']
    }
  }
};
