/* ============================================================================
   TEXTOS EN TRES IDIOMAS (es · ca · en) · SUITE (plantilla de belleza)
   Si se añade un texto, va en los tres.
   ============================================================================ */
export const LOCALES = { es: 'es-ES', ca: 'ca-ES', en: 'en-GB' };

export const TEXTOS = {
  // Título y descripción de la página
  meta_titulo: { es: 'Suite · Beauty studio en València (demo de ORYON)', ca: 'Suite · Beauty studio a València (demo d’ORYON)', en: 'Suite · Beauty studio in València (ORYON demo)' },
  meta_desc: { es: 'Cabello, uñas, piel y mirada en un estudio de belleza de lujo pop. Demostración de la plantilla de belleza de ORYON.', ca: 'Cabell, ungles, pell i mirada en un estudi de bellesa de luxe pop. Demostració de la plantilla de bellesa d’ORYON.', en: 'Hair, nails, skin and lashes in a pop-luxury beauty studio. A demo of ORYON’s beauty template.' },

  // Navegación
  saltar_contenido: { es: 'Saltar al contenido', ca: 'Saltar al contingut', en: 'Skip to content' },
  nav_tratamientos: { es: 'Tratamientos', ca: 'Tractaments', en: 'Treatments' },
  nav_experiencia: { es: 'La experiencia', ca: 'L’experiència', en: 'The experience' },
  nav_equipo: { es: 'Equipo', ca: 'Equip', en: 'Team' },
  nav_contacto: { es: 'Contacto', ca: 'Contacte', en: 'Contact' },
  reservar: { es: 'Reservar', ca: 'Reservar', en: 'Book' },
  reservar_cita: { es: 'Reservar cita', ca: 'Reservar cita', en: 'Book an appointment' },
  menu: { es: 'Menú', ca: 'Menú', en: 'Menu' },
  idioma: { es: 'Idioma', ca: 'Idioma', en: 'Language' },

  // Portada
  p_kicker: { es: 'Beauty studio · València', ca: 'Beauty studio · València', en: 'Beauty studio · València' },
  p_tit: { es: 'Belleza que <em>deja huella.</em>', ca: 'Bellesa que <em>deixa empremta.</em>', en: 'Beauty that <em>leaves a mark.</em>' },
  p_txt: { es: 'Cabello, uñas, piel y mirada en un espacio pensado solo para ti. Lujo, sin prisas.', ca: 'Cabell, ungles, pell i mirada en un espai pensat només per a tu. Luxe, sense presses.', en: 'Hair, nails, skin and lashes in a space made just for you. Luxury, unhurried.' },
  p_ver: { es: 'Ver tratamientos', ca: 'Veure tractaments', en: 'See treatments' },
  p_bajar: { es: 'Descubre Suite', ca: 'Descobreix Suite', en: 'Discover Suite' },
  p_movimiento: { es: 'Pausar el movimiento', ca: 'Pausar el moviment', en: 'Pause the motion' },
  p_movimiento_on: { es: 'Activar el movimiento', ca: 'Activar el moviment', en: 'Play the motion' },
  p_alt: { es: 'Una mujer de espaldas con una melena castaña, larga y ondulada al viento, en un salón rosa con un espejo en arco dorado.', ca: 'Una dona d’esquena amb una cabellera castanya, llarga i ondulada al vent, en un saló rosa amb un espill en arc daurat.', en: 'A woman seen from behind with long, wavy chestnut hair blowing in the wind, in a pink salon with a golden arched mirror.' },

  // La experiencia (la transición de las hebras)
  h_kicker: { es: 'La experiencia', ca: 'L’experiència', en: 'The experience' },
  h_tit: { es: 'Cada melena cuenta <em>una historia.</em>', ca: 'Cada cabellera explica <em>una història.</em>', en: 'Every head of hair tells <em>a story.</em>' },
  h_txt: { es: 'Aquí el tiempo va más lento: luz cálida, rosa y oro, y manos expertas que escuchan antes de empezar.', ca: 'Ací el temps va més lent: llum càlida, rosa i or, i mans expertes que escolten abans de començar.', en: 'Time slows down here: warm light, pink and gold, and expert hands that listen before they begin.' },

  // Tratamientos (avance de la siguiente fase)
  t_kicker: { es: 'Tratamientos', ca: 'Tractaments', en: 'Treatments' },
  t_tit: { es: 'Todo lo que te hace <em>sentir tú.</em>', ca: 'Tot el que et fa <em>sentir tu.</em>', en: 'Everything that makes you <em>feel like you.</em>' },
  t_txt: { es: 'Cada cita es una pequeña escapada, pensada solo para ti.', ca: 'Cada cita és una petita escapada, pensada només per a tu.', en: 'Every appointment is a little escape, designed just for you.' },

  s_mas: { es: 'Más información', ca: 'Més informació', en: 'More information' },
  s_servicio: { es: 'Servicio', ca: 'Servei', en: 'Service' },
  s_cerrar: { es: 'Cerrar', ca: 'Tancar', en: 'Close' },
  s_nota: { es: 'Demo: en la web real, aquí va la carta de esta categoría con los tratamientos, la duración y el precio que confirme el estudio.', ca: 'Demo: a la web real, ací va la carta d’aquesta categoria amb els tractaments, la durada i el preu que confirme l’estudi.', en: 'Demo: on the real website, this is where the studio’s confirmed treatments, durations and prices for this category go.' },
  t_nota: { es: 'Categorías de ejemplo, sacadas de las fotos del estudio. Sin precios: los pone cada estudio.', ca: 'Categories d’exemple, tretes de les fotos de l’estudi. Sense preus: els posa cada estudi.', en: 'Sample categories, taken from the studio’s photos. No prices: each studio adds its own.' },

  // Galería «La campaña»
  nav_galeria: { es: 'Galería', ca: 'Galeria', en: 'Gallery' },
  g_kicker: { es: 'La campaña', ca: 'La campanya', en: 'The campaign' },
  g_tit: { es: 'Rosa, oro <em>y tú.</em>', ca: 'Rosa, or <em>i tu.</em>', en: 'Pink, gold <em>and you.</em>' },
  g_txt: { es: 'Un estudio pensado como una suite: luz cálida, mármol rosa y detalles dorados.', ca: 'Un estudi pensat com una suite: llum càlida, marbre rosa i detalls daurats.', en: 'A studio designed like a suite: warm light, pink marble and golden details.' },
  cinta: { es: 'Lujo pop · Rosa y oro · Beauty studio · València ·', ca: 'Luxe pop · Rosa i or · Beauty studio · València ·', en: 'Pop luxury · Pink & gold · Beauty studio · València ·' },

  // Pie (contacto y horario)
  f_kicker: { es: 'Contacto', ca: 'Contacte', en: 'Contact' },
  f_tit: { es: 'Tu momento <em>te espera.</em>', ca: 'El teu moment <em>t’espera.</em>', en: 'Your moment <em>awaits.</em>' },
  f_visitanos: { es: 'Visítanos', ca: 'Visita’ns', en: 'Visit us' },
  f_llamanos: { es: 'Llámanos o escríbenos', ca: 'Telefona’ns o escriu-nos', en: 'Call or message us' },
  f_horario: { es: 'Horario', ca: 'Horari', en: 'Opening hours' },
  f_cerrado: { es: 'Cerrado', ca: 'Tancat', en: 'Closed' },
  f_ficticio: { es: 'número ficticio', ca: 'número fictici', en: 'fictional number' },
  f_hecho: { es: 'Plantilla de belleza de ORYON', ca: 'Plantilla de bellesa d’ORYON', en: 'Beauty template by ORYON' },
  demo: { es: 'Demostración de ORYON: Suite es un estudio ficticio y los datos son de ejemplo.', ca: 'Demostració d’ORYON: Suite és un estudi fictici i les dades són d’exemple.', en: 'ORYON demo: Suite is a fictional studio and all details are examples.' }
};
