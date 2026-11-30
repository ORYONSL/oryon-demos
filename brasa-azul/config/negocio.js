/* ============================================================================
   CONFIGURACIÓN DEL NEGOCIO
   Para hacer la web de otro cliente se cambia ESTE archivo (y config/textos.js).
   El código de js/ no lleva datos del negocio: los lee de aquí.
   ============================================================================ */
export const NEGOCIO = {
  id: 'brasa-azul',
  nombre: 'Brasa Azul',
  palabras: ['Brasa', 'Azul'],           // las dos palabras que flanquean el arco de la portada
  ficticio: true,                          // demo: se indica en el pie
  ciudad: 'València',
  direccion: 'Carrer del Taulell, 12 · 46003 València',
  ubicacion: { lat: 39.4699, lon: -0.3763, zona: 'Europe/Madrid' }, // para el atardecer y el «abierto ahora»
  contacto: { telefono: '+34 960 000 000', email: 'hola@brasaazul.demo' },

  // Horario por día (0 = domingo … 6 = sábado). Si el cierre es menor que la apertura, cruza la medianoche.
  horario: {
    0: [['13:00', '16:30'], ['20:00', '23:30']],
    1: [],
    2: [['13:00', '16:30'], ['20:00', '23:30']],
    3: [['13:00', '16:30'], ['20:00', '23:30']],
    4: [['13:00', '16:30'], ['20:00', '23:30']],
    5: [['13:00', '16:30'], ['20:00', '00:30']],
    6: [['13:00', '16:30'], ['20:00', '00:30']]
  },

  marca: {
    colores: {
      azulejo: '#1F4E8C',   // azul azulejo: marca, enlaces, botones principales
      cobalto: '#0E2340',   // cobalto profundo: texto y fondos oscuros
      crema: '#F4EDE1',     // crema: tarjetas y superficies
      terracota: '#C8643B', // terracota: acentos y la «brasa»
      madera: '#B88A5A',    // madera: detalles cálidos
      cal: '#FBF8F2'        // blanco cal: fondo principal
    },
    tipografias: {
      titulos: { familia: 'Fraunces', google: 'Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..700,0..100,0..1;1,9..144,300..700,0..100,0..1' },
      texto: { familia: 'Manrope', google: 'Manrope:wght@400..700' }
    },
    azulejo: 'brasa'        // patrón de firma (ver js/modulos/azulejo.js)
  },

  portada: { imagen: 'assets/img/escenas/sala-entrada.webp', ancho: 1920, alto: 1080 },

  // Las seis escenas de la película con scroll (js/modulos/cine.js).
  //   video: ruta base de los vídeos y pósteres (los genera herramientas/preparar-cine.mjs a partir de config/cine-planos.json)
  //   foto: ruta base de la foto de la escena (modo sin vídeo y versión fija)
  //   scroll: cuánto hay que bajar en esta escena, en alturas de pantalla (más = más lenta)
  //   foco: qué parte del vídeo se conserva si la pantalla lo recorta
  //   entrada: azulejo y dirección de la transición con la que empieza la escena
  //   texto: 'derecha' si lo importante del vídeo está a la izquierda (el texto no lo tapa)
  escenas: [
    { id: 'llegada', video: 'assets/video/llegada', foto: 'assets/img/escenas/cine-llegada', scroll: 1.15, foco: '30% 50%', texto: 'derecha' },
    { id: 'sala', video: 'assets/video/sala', foto: 'assets/img/escenas/cine-sala', scroll: 1.45, foco: '52% 50%', entrada: { patron: 'brasa', desde: 'izquierda' } },
    { id: 'cocina', video: 'assets/video/cocina', foto: 'assets/img/escenas/cine-cocina', scroll: 1.55, foco: '50% 50%', entrada: { patron: 'terracota', desde: 'centro' } },
    { id: 'compartir', video: 'assets/video/compartir', foto: 'assets/img/escenas/cine-compartir', scroll: 1.3, foco: '45% 50%', entrada: { patron: 'rosa', desde: 'abajo' } },
    { id: 'salud', video: 'assets/video/salud', foto: 'assets/img/escenas/cine-salud', scroll: 1.45, foco: '55% 50%', entrada: { patron: 'ola', desde: 'esquina' } },
    { id: 'noche', video: 'assets/video/noche', foto: 'assets/img/escenas/cine-noche', scroll: 1.35, foco: '50% 50%', entrada: { patron: 'noche', desde: 'derecha' } }
  ]
};
