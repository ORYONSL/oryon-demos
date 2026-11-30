/* ============================================================================
   MONSTERA · experiencias, galería, Club, tarjeta regalo, redes y textos legales (TODO DE EJEMPLO)
   Para otro cliente se cambia ESTE archivo. Cada texto lleva sus tres idiomas.
   ============================================================================ */

/* Sunset sessions: los viernes y sábados, con DJ invitado. La web enseña las próximas fechas
   (y las que añada el dueño desde su panel). Los nombres de los DJ son inventados. */
export const SESIONES = {
  dias: [5, 6],                 // viernes y sábado
  cuantas: 6,                   // cuántas fechas se enseñan
  duracion: 210,                // minutos de música
  plazasCama: 6,                // camas balinesas por sesión
  djs: [
    { nombre: 'Coral Sound', estilo: { es: 'house tropical', ca: 'house tropical', en: 'tropical house' } },
    { nombre: 'Lía Marea', estilo: { es: 'funk y disco', ca: 'funk i disco', en: 'funk & disco' } },
    { nombre: 'Bruma DJ', estilo: { es: 'chill y bossa nova', ca: 'chill i bossa nova', en: 'chill & bossa nova' } },
    { nombre: 'Sol de Nit', estilo: { es: 'afro house', ca: 'afro house', en: 'afro house' } },
    { nombre: 'Palmera Records', estilo: { es: 'soul y groove', ca: 'soul i groove', en: 'soul & groove' } }
  ]
};

/* Experiencias. accion: 'reservar' deja la reserva preparada; 'presupuesto' abre el formulario.
   preparar: { servicio (brunch · comida · sunset), personas, ocasion, zona } */
export const EXPERIENCIAS = [
  { id: 'brunch', foto: 'assets/img/galeria/brunch-mini.webp', accion: 'reservar', preparar: { servicio: 'brunch', personas: 2 },
    titulo: { es: 'Brunch de domingo', ca: 'Brunch de diumenge', en: 'Sunday brunch' },
    txt: { es: 'Bowls, tostadas, tortitas y zumos recién hechos, con el mar delante y sin mirar el reloj.', ca: 'Bols, torrades, pancakes i sucs acabats de fer, amb el mar davant i sense mirar el rellotge.', en: 'Bowls, toast, pancakes and fresh juices, with the sea in front of you and no clock to watch.' },
    precio: { es: 'Sábados y domingos · desde 9,50 €', ca: 'Dissabtes i diumenges · des de 9,50 €', en: 'Saturdays and Sundays · from €9.50' },
    cta: { es: 'Reservar brunch', ca: 'Reservar brunch', en: 'Book brunch' } },
  { id: 'camas', foto: 'assets/img/local/local-chill-out.webp', accion: 'reservar', preparar: { servicio: 'sunset', personas: 2, zona: 'camas' },
    titulo: { es: 'Camas balinesas', ca: 'Llits balinesos', en: 'Bali beds' },
    txt: { es: 'Primera línea, dosel y cojines para dos a cuatro. La mejor butaca para ver caer el sol.', ca: 'Primera línia, dosser i coixins per a dos a quatre. La millor butaca per veure caure el sol.', en: 'Front row, canopy and cushions for two to four. The best seat in the house for the sunset.' },
    precio: { es: 'Consumo mínimo 60 € por cama', ca: 'Consum mínim 60 € per llit', en: 'Minimum spend €60 per bed' },
    cta: { es: 'Reservar una cama', ca: 'Reservar un llit', en: 'Book a bed' } },
  { id: 'celebraciones', foto: 'assets/img/local/local-brindis.webp', accion: 'reservar', preparar: { servicio: 'sunset', personas: 6, ocasion: 'cumpleanos', zona: 'palmeras' },
    titulo: { es: 'Cumpleaños y despedidas', ca: 'Aniversaris i comiats', en: 'Birthdays and parties' },
    txt: { es: 'Mesa larga bajo las palmeras, cóctel de bienvenida y tarta con velas. Nosotros nos ocupamos de todo.', ca: 'Taula llarga sota les palmeres, còctel de benvinguda i pastís amb espelmes. Nosaltres ens n’ocupem de tot.', en: 'A long table under the palms, a welcome cocktail and a cake with candles. We take care of everything.' },
    precio: { es: 'Grupos de 6 a 8 · cóctel de bienvenida', ca: 'Grups de 6 a 8 · còctel de benvinguda', en: 'Groups of 6 to 8 · welcome cocktail' },
    cta: { es: 'Preparar la celebración', ca: 'Preparar la celebració', en: 'Plan the party' } },
  { id: 'privado', foto: 'assets/img/local/local-primera-linea.webp', accion: 'presupuesto',
    titulo: { es: 'Monstera para vosotros', ca: 'Monstera per a vosaltres', en: 'Monstera all to yourselves' },
    txt: { es: 'Bodas íntimas, eventos de empresa o una fiesta privada: la terraza entera, con menú y DJ a medida.', ca: 'Noces íntimes, esdeveniments d’empresa o una festa privada: la terrassa sencera, amb menú i DJ a mida.', en: 'Intimate weddings, company events or a private party: the whole terrace, with a tailored menu and DJ.' },
    precio: { es: 'Hasta 120 personas · presupuesto en 24 h', ca: 'Fins a 120 persones · pressupost en 24 h', en: 'Up to 120 guests · quote within 24 h' },
    cta: { es: 'Pedir presupuesto', ca: 'Demanar pressupost', en: 'Ask for a quote' } }
];

/* Galería (herramientas/preparar-galeria.py). forma: ancha · alta · normal (el hueco que ocupa en el mosaico) */
const G = (id, forma, foco, titulo, alt) => ({ id, forma, foco, src: `assets/img/galeria/${id}.webp`, mini: `assets/img/galeria/${id}-mini.webp`, titulo, alt });
export const GALERIA = [
  G('sunset', 'ancha', '50% 60%', { es: 'Dos cócteles y el sol que se va', ca: 'Dos còctels i el sol que se’n va', en: 'Two cocktails and the setting sun' }, { es: 'Dos cócteles sobre una roca frente al mar al atardecer', ca: 'Dos còctels sobre una roca davant del mar a la posta de sol', en: 'Two cocktails on a rock by the sea at sunset' }),
  G('palmeras', 'alta', '45% 50%', { es: 'Mirando arriba', ca: 'Mirant amunt', en: 'Looking up' }, { es: 'Copas de palmeras contra el cielo azul', ca: 'Copes de palmeres contra el cel blau', en: 'Palm crowns against a blue sky' }),
  G('brindis', 'normal', '50% 40%', { es: 'El primer brindis', ca: 'El primer brindis', en: 'The first toast' }, { es: 'Tres personas brindan con cócteles frente al mar', ca: 'Tres persones brinden amb còctels davant del mar', en: 'Three people toasting with cocktails by the sea' }),
  G('camas', 'normal', '50% 55%', { es: 'Camas balinesas', ca: 'Llits balinesos', en: 'Bali beds' }, { es: 'Sofás con cojines entre plantas tropicales', ca: 'Sofàs amb coixins entre plantes tropicals', en: 'Cushioned sofas among tropical plants' }),
  G('brunch', 'normal', '62% 50%', { es: 'Brunch del domingo', ca: 'Brunch de diumenge', en: 'Sunday brunch' }, { es: 'Un bowl de yogur con fruta y granola', ca: 'Un bol de iogurt amb fruita i granola', en: 'A yogurt bowl with fruit and granola' }),
  G('terraza', 'ancha', '50% 50%', { es: 'La terraza cuando cae el sol', ca: 'La terrassa quan cau el sol', en: 'The terrace as the sun goes down' }, { es: 'Terraza con palmeras y sofás frente al mar al atardecer', ca: 'Terrassa amb palmeres i sofàs davant del mar a la posta', en: 'Terrace with palms and sofas facing the sea at sunset' }),
  G('orilla', 'normal', '50% 60%', { es: 'La orilla, a treinta pasos', ca: 'La vora, a trenta passos', en: 'The shoreline, thirty steps away' }, { es: 'Olas llegando a una playa de arena clara', ca: 'Ones arribant a una platja d’arena clara', en: 'Waves reaching a pale sandy beach' }),
  G('dj', 'alta', '58% 50%', { es: 'Sunset session', ca: 'Sunset session', en: 'Sunset session' }, { es: 'Un DJ pincha música con el sol poniéndose detrás', ca: 'Un DJ punxa música amb el sol ponent-se darrere', en: 'A DJ playing music with the sun setting behind' }),
  G('tacos', 'normal', '50% 50%', { es: 'Tacos de gamba', ca: 'Tacos de gamba', en: 'Prawn tacos' }, { es: 'Tacos de gamba con col morada y lima', ca: 'Tacos de gamba amb col morada i llima', en: 'Prawn tacos with red cabbage and lime' }),
  G('sombra', 'normal', '55% 50%', { es: 'Comida a la sombra', ca: 'Dinar a l’ombra', en: 'Lunch in the shade' }, { es: 'Una mesa de madera rodeada de plantas tropicales', ca: 'Una taula de fusta envoltada de plantes tropicals', en: 'A wooden table surrounded by tropical plants' }),
  G('barra', 'normal', '40% 50%', { es: 'La barra de cócteles', ca: 'La barra de còctels', en: 'The cocktail bar' }, { es: 'Un barman sirve un cóctel en la barra', ca: 'Un cambrer serveix un còctel a la barra', en: 'A bartender pouring a cocktail at the bar' }),
  G('contraluz', 'ancha', '50% 50%', { es: 'Palmeras a contraluz', ca: 'Palmeres a contrallum', en: 'Palms against the light' }, { es: 'Hojas de palmera recortadas contra el sol de la tarde', ca: 'Fulles de palmera retallades contra el sol de la vesprada', en: 'Palm leaves silhouetted against the evening sun' })
];

/* TARJETA REGALO (sin cobros: es una demostración) */
export const REGALO = {
  importes: [30, 50, 80, 120], porDefecto: 50, minimo: 20, maximo: 300, mesesValidez: 12,
  disenos: [
    { id: 'selva', nombre: { es: 'Selva', ca: 'Selva', en: 'Jungle' }, fondo: '#0F3D2E', hoja: '#2F7D4F', vena: '#14513C', texto: '#F6E7C1', acento: '#A7D36F' },
    { id: 'arena', nombre: { es: 'Arena', ca: 'Arena', en: 'Sand' }, fondo: '#F6E7C1', hoja: '#A7D36F', vena: '#2F7D4F', texto: '#0F3D2E', acento: '#A93B14' },
    { id: 'atardecer', nombre: { es: 'Atardecer', ca: 'Posta', en: 'Sunset' }, fondo: '#F26B3A', hoja: '#F8A07E', vena: '#A93B14', texto: '#0F3D2E', acento: '#0F3D2E' }
  ]
};

/* CLUB MONSTERA (suscripción simulada: no se guarda el correo) */
export const CLUB = {
  ventajas: [
    { es: 'Un cóctel de regalo el día de tu cumpleaños', ca: 'Un còctel de regal el dia del teu aniversari', en: 'A free cocktail on your birthday' },
    { es: 'Las sunset sessions, antes que nadie', ca: 'Les sunset sessions, abans que ningú', en: 'Sunset sessions before anyone else' },
    { es: '10 % en el brunch de los domingos', ca: '10 % al brunch dels diumenges', en: '10% off Sunday brunch' }
  ]
};

export const REDES = [
  { id: 'instagram', nombre: 'Instagram', usuario: '@monstera.demo' },
  { id: 'tiktok', nombre: 'TikTok', usuario: '@monstera.demo' },
  { id: 'facebook', nombre: 'Facebook', usuario: 'Monstera (demo)' }
];

export const EMPRESA = { razon: 'Monstera Beach, S. L. (ficticia)', nif: 'B00000000', registro: { es: 'Registro Mercantil de València (dato de ejemplo)', ca: 'Registre Mercantil de València (dada d’exemple)', en: 'València Commercial Register (sample data)' } };

export const LEGAL = {
  aviso: {
    titulo: { es: 'Aviso legal', ca: 'Avís legal', en: 'Legal notice' },
    texto: {
      es: ['Esta web es una demostración creada por ORYON. Monstera es un local ficticio y todos los datos de esta página son de ejemplo.', 'Titular (ficticio): {razon}, NIF {nif}, Passeig de les Palmeres, 7, 46120 La Patacona. {registro}.', 'Los textos, el diseño y las ilustraciones son de ORYON. Las fotografías de los platos son de Unsplash y los vídeos de Mixkit, con licencias que permiten su uso.'],
      ca: ['Aquest web és una demostració creada per ORYON. Monstera és un local fictici i totes les dades d’aquesta pàgina són d’exemple.', 'Titular (fictici): {razon}, NIF {nif}, Passeig de les Palmeres, 7, 46120 la Patacona. {registro}.', 'Els textos, el disseny i les il·lustracions són d’ORYON. Les fotografies dels plats són d’Unsplash i els vídeos de Mixkit, amb llicències que en permeten l’ús.'],
      en: ['This website is a demo built by ORYON. Monstera is a fictional venue and every detail on this page is a sample.', 'Owner (fictional): {razon}, tax ID {nif}, Passeig de les Palmeres, 7, 46120 La Patacona. {registro}.', 'The text, design and illustrations belong to ORYON. The food photos come from Unsplash and the videos from Mixkit, under licences that allow their use.']
    }
  },
  privacidad: {
    titulo: { es: 'Política de privacidad', ca: 'Política de privacitat', en: 'Privacy policy' },
    texto: {
      es: ['En esta demostración ningún dato sale de tu navegador: las reservas, la lista de espera y tus filtros se guardan solo en este dispositivo y puedes borrarlos cuando quieras.', 'En la web real de un cliente, el responsable sería el propio negocio. Los datos de la reserva se usarían solo para gestionarla y enviar los avisos que tú aceptes, y podrías pedir acceso, rectificación o supresión en cualquier momento.', 'El correo del Club no se guarda en ningún sitio en esta demostración.'],
      ca: ['En aquesta demostració cap dada ix del teu navegador: les reserves, la llista d’espera i els teus filtres es guarden només en aquest dispositiu i els pots esborrar quan vulgues.', 'Al web real d’un client, el responsable seria el mateix negoci. Les dades de la reserva s’usarien només per gestionar-la i enviar els avisos que acceptes, i podries demanar-ne l’accés, la rectificació o la supressió en qualsevol moment.', 'El correu del Club no es guarda enlloc en aquesta demostració.'],
      en: ['In this demo no data ever leaves your browser: bookings, the waiting list and your filters are stored only on this device and you can delete them whenever you like.', 'On a client’s real website, the business itself would be the data controller. Booking details would be used only to manage the booking and send the messages you agree to, and you could ask for access, correction or deletion at any time.', 'The Club email is not stored anywhere in this demo.']
    }
  },
  cookies: {
    titulo: { es: 'Cookies', ca: 'Galetes', en: 'Cookies' },
    texto: {
      es: ['Esta demostración no usa cookies de seguimiento ni de publicidad.', 'Solo guarda en tu navegador lo necesario para que funcione: el idioma elegido, tus filtros de la carta y tus reservas de prueba.'],
      ca: ['Aquesta demostració no fa servir galetes de seguiment ni de publicitat.', 'Només guarda al teu navegador el necessari perquè funcioni: l’idioma triat, els teus filtres de la carta i les teves reserves de prova.'],
      en: ['This demo uses no tracking or advertising cookies.', 'It only stores what it needs in your browser to work: your chosen language, your menu filters and your test bookings.']
    }
  }
};
