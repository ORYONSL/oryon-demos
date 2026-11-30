/* ============================================================================
   RESERVAS · zonas, plano de la terraza, reglas y mensajes (para otro cliente se cambia ESTE archivo)
   Todo es una SIMULACIÓN de demostración: la disponibilidad se inventa de forma estable
   y las reservas se guardan solo en el navegador de quien prueba. No se envía nada a nadie.
   ============================================================================ */

export const REGLAS = {
  dias: 30,                 // días que se pueden reservar por adelantado
  intervalo: 30,            // minutos entre horas de reserva
  ultimaAntes: 60,          // última reserva: tantos minutos antes de cerrar
  margenHoy: 30,            // hoy, solo horas a partir de dentro de tantos minutos
  maxPersonas: 8,           // más personas: se pide presupuesto de grupo
  duracion: 120             // minutos que dura una reserva (para el calendario)
};

// Camas balinesas: consumo mínimo por cama y señal para guardarla (SIMULADA: no se cobra nada)
export const CAMAS = { minimo: 60, senal: 20 };

// Para el panel del dueño: hace semanas había algo menos de trabajo (0,78 = 78 % de lo de ahora)
export const CRECIMIENTO = { semanas: 12, desde: .78 };

// Zonas de la terraza, con la foto que se enseña al elegir sitio
export const ZONAS = {
  camas: { foto: 'assets/img/local/local-chill-out.webp', nombre: { es: 'Camas balinesas', ca: 'Llits balinesos', en: 'Bali beds' },
    desc: { es: 'En primera línea, con dosel y cojines. Para 2 a 4 personas.', ca: 'En primera línia, amb dosser i coixins. Per a 2 a 4 persones.', en: 'On the front row, with canopy and cushions. For 2 to 4 people.' } },
  palmeras: { foto: 'assets/img/local/local-terraza.webp', nombre: { es: 'Bajo las palmeras', ca: 'Sota les palmeres', en: 'Under the palms' },
    desc: { es: 'Mesas a la sombra, con el mar de fondo. Perros bienvenidos.', ca: 'Taules a l’ombra, amb el mar de fons. Gossos benvinguts.', en: 'Shaded tables with the sea behind. Dogs welcome.' } },
  barra: { foto: 'assets/img/local/local-barra.webp', nombre: { es: 'Barra de cócteles', ca: 'Barra de còctels', en: 'Cocktail bar' },
    desc: { es: 'Taburetes por parejas, viendo cómo se preparan los cócteles.', ca: 'Tamborets per parelles, veient com es preparen els còctels.', en: 'Stools in pairs, watching the cocktails being made.' } }
};

/* Sitios del plano (dibujo de 600 × 420). forma: redonda (2), cuadrada (4), larga (6), larga8 (8),
   cama (cama balinesa, de 2 a 4) y barra (pareja de taburetes). La zona chill no se reserva. */
export const MESAS = [
  // Barra de cócteles: 5 parejas de taburetes (10 plazas)
  { id: 'B1', zona: 'barra', plazas: 2, forma: 'barra', x: 402, y: 94 },
  { id: 'B2', zona: 'barra', plazas: 2, forma: 'barra', x: 446, y: 94 },
  { id: 'B3', zona: 'barra', plazas: 2, forma: 'barra', x: 490, y: 94 },
  { id: 'B4', zona: 'barra', plazas: 2, forma: 'barra', x: 534, y: 94 },
  { id: 'B5', zona: 'barra', plazas: 2, forma: 'barra', x: 576, y: 94 },
  // Bajo las palmeras: 14 mesas
  { id: 'P1', zona: 'palmeras', plazas: 2, forma: 'redonda', x: 50, y: 196 },
  { id: 'P2', zona: 'palmeras', plazas: 4, forma: 'cuadrada', x: 128, y: 196 },
  { id: 'P3', zona: 'palmeras', plazas: 2, forma: 'redonda', x: 206, y: 196 },
  { id: 'P4', zona: 'palmeras', plazas: 4, forma: 'cuadrada', x: 284, y: 196 },
  { id: 'P5', zona: 'palmeras', plazas: 6, forma: 'larga', x: 386, y: 196 },
  { id: 'P6', zona: 'palmeras', plazas: 4, forma: 'cuadrada', x: 486, y: 196 },
  { id: 'P7', zona: 'palmeras', plazas: 2, forma: 'redonda', x: 562, y: 196 },
  { id: 'P8', zona: 'palmeras', plazas: 4, forma: 'cuadrada', x: 50, y: 276 },
  { id: 'P9', zona: 'palmeras', plazas: 2, forma: 'redonda', x: 124, y: 276 },
  { id: 'P10', zona: 'palmeras', plazas: 4, forma: 'cuadrada', x: 198, y: 276 },
  { id: 'P11', zona: 'palmeras', plazas: 2, forma: 'redonda', x: 272, y: 276 },
  { id: 'P12', zona: 'palmeras', plazas: 4, forma: 'cuadrada', x: 346, y: 276 },
  { id: 'P13', zona: 'palmeras', plazas: 2, forma: 'redonda', x: 420, y: 276 },
  { id: 'P14', zona: 'palmeras', plazas: 8, forma: 'larga8', x: 523, y: 276 },
  // Camas balinesas: 6, en primera línea
  { id: 'C1', zona: 'camas', plazas: 4, forma: 'cama', x: 58, y: 344 },
  { id: 'C2', zona: 'camas', plazas: 4, forma: 'cama', x: 154, y: 344 },
  { id: 'C3', zona: 'camas', plazas: 4, forma: 'cama', x: 250, y: 344 },
  { id: 'C4', zona: 'camas', plazas: 4, forma: 'cama', x: 346, y: 344 },
  { id: 'C5', zona: 'camas', plazas: 4, forma: 'cama', x: 442, y: 344 },
  { id: 'C6', zona: 'camas', plazas: 4, forma: 'cama', x: 538, y: 344 }
];

// Ocasiones especiales que se pueden marcar
export const OCASIONES = ['ninguna', 'cumpleanos', 'aniversario', 'despedida', 'celebracion'];

/* Mensajes automáticos de la demostración (WhatsApp simulado).
   {n} nombre, {f} fecha, {h} hora, {p} personas, {m} sitio, {c} código, {o} posición, {s} atardecer de ese día, {t} temperatura */
export const MENSAJES = {
  confirmacion: { es: '¡Hola, {n}! Tu sitio en Monstera está confirmado 🌴\n📅 {f} · {h}\n👥 {p} · {m}\nCódigo: {c}\nSi necesitas cambiar algo, responde a este mensaje.', ca: 'Hola, {n}! El teu lloc a Monstera està confirmat 🌴\n📅 {f} · {h}\n👥 {p} · {m}\nCodi: {c}\nSi necessites canviar res, respon aquest missatge.', en: 'Hi {n}! Your spot at Monstera is confirmed 🌴\n📅 {f} · {h}\n👥 {p} · {m}\nCode: {c}\nIf you need to change anything, just reply to this message.' },
  recordatorio: { es: 'Hola, {n}: te esperamos mañana a las {h} 🍹\n☀️ Mañana hace sol en La Patacona: unos {t} y el atardecer a las {s}.\n¿Seguís siendo {p}? Responde SÍ para confirmar o CAMBIAR si necesitas otra hora.', ca: 'Hola, {n}: us esperem demà a les {h} 🍹\n☀️ Demà fa sol a la Patacona: uns {t} i la posta a les {s}.\nContinueu sent {p}? Respon SÍ per confirmar o CANVIAR si necessites una altra hora.', en: "Hi {n}: we'll see you tomorrow at {h} 🍹\n☀️ Sunny tomorrow in La Patacona: around {t}, with sunset at {s}.\nStill {p}? Reply YES to confirm or CHANGE if you need another time." },
  respuestaSi: { es: 'SÍ', ca: 'SÍ', en: 'YES' },
  graciasSi: { es: '¡Perfecto! Tu sitio os espera. Si venís a las camas, traed bañador: la playa está a 30 pasos 🌊', ca: 'Perfecte! El vostre lloc us espera. Si veniu als llits, porteu banyador: la platja és a 30 passos 🌊', en: 'Perfect! Your spot is waiting. If you’re coming to the beds, bring a swimsuit: the beach is 30 steps away 🌊' },
  lluvia: { es: 'Hola, {n}: mañana se esperan lluvias en La Patacona 🌧️\nPlan B: tu reserva pasa a nuestro porche cubierto, con las mismas vistas al mar.\n¿Prefieres otro día? Responde CAMBIAR y lo movemos sin coste.', ca: 'Hola, {n}: demà s’esperen pluges a la Patacona 🌧️\nPla B: la teva reserva passa al nostre porxo cobert, amb les mateixes vistes al mar.\nPrefereixes un altre dia? Respon CANVIAR i la movem sense cost.', en: 'Hi {n}: rain is expected in La Patacona tomorrow 🌧️\nPlan B: your booking moves to our covered porch, with the same sea views.\nPrefer another day? Reply CHANGE and we’ll move it at no cost.' },
  respuestaLluvia: { es: 'Nos quedamos en el porche, ¡gracias!', ca: 'Ens quedem al porxo, gràcies!', en: 'We’ll take the porch, thanks!' },
  graciasLluvia: { es: 'Hecho ✅ Os guardamos la mejor mesa del porche.', ca: 'Fet ✅ Us guardem la millor taula del porxo.', en: 'Done ✅ We’ll save you the best table on the porch.' },
  valoracion: { es: 'Gracias por venir ayer, {n} 🌺\n¿Qué tal el atardecer? Tu opinión nos ayuda mucho: ⭐⭐⭐⭐⭐\n(enlace de ejemplo)', ca: 'Gràcies per venir ahir, {n} 🌺\nQuè tal la posta de sol? La teva opinió ens ajuda molt: ⭐⭐⭐⭐⭐\n(enllaç d’exemple)', en: 'Thanks for coming yesterday, {n} 🌺\nHow was the sunset? Your review helps us a lot: ⭐⭐⭐⭐⭐\n(sample link)' },
  respuestaValoracion: { es: '¡Increíble! El cóctel de maracuyá, un 10. Volveremos.', ca: 'Increïble! El còctel de maracujà, un 10. Tornarem.', en: 'Amazing! The passion fruit cocktail was a 10. We’ll be back.' },
  espera: { es: 'Hola, {n}: estás el nº {o} de la lista de espera para el {f} a las {h}.\nSi se libera un sitio, te escribimos aquí al momento.', ca: 'Hola, {n}: ets el núm. {o} de la llista d’espera per al {f} a les {h}.\nSi s’allibera un lloc, t’escrivim aquí de seguida.', en: "Hi {n}: you're number {o} on the waiting list for {f} at {h}.\nIf a spot frees up, we'll message you here straight away." },
  mesaLibre: { es: '¡Buenas noticias, {n}! Se ha liberado un sitio para {p} el {f} a las {h} 🎉\n¿Lo quieres? Responde SÍ en los próximos 15 minutos y es tuyo.', ca: 'Bones notícies, {n}! S’ha alliberat un lloc per a {p} el {f} a les {h} 🎉\nEl vols? Respon SÍ en els pròxims 15 minuts i és teu.', en: 'Good news, {n}! A spot for {p} has just freed up on {f} at {h} 🎉\nWant it? Reply YES within 15 minutes and it’s yours.' },
  cancelada: { es: 'Tu reserva {c} está cancelada. Gracias por avisar: así otra persona puede disfrutar del sitio. ¡Esperamos verte pronto!', ca: 'La teva reserva {c} està cancel·lada. Gràcies per avisar: així una altra persona pot gaudir del lloc. Esperem veure’t aviat!', en: 'Your booking {c} is cancelled. Thanks for letting us know: now someone else can enjoy the spot. Hope to see you soon!' }
};

// Temperatura máxima de ejemplo en La Patacona por mes (para el mensaje «mañana hace sol»)
export const TEMPERATURAS = [16, 17, 19, 21, 24, 28, 31, 31, 28, 24, 20, 17];
