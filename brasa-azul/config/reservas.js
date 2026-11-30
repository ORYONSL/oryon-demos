/* ============================================================================
   RESERVAS · plano de mesas, reglas y datos de la visita (para otro cliente se cambia ESTE archivo)
   Todo es una SIMULACIÓN de demostración: la disponibilidad se inventa de forma estable
   y las reservas se guardan solo en el navegador de quien prueba. No se envía nada a nadie.
   ============================================================================ */

export const REGLAS = {
  dias: 14,                 // días que se pueden reservar por adelantado
  intervalo: 30,            // minutos entre horas de reserva
  ultimaAntes: 60,          // última reserva: tantos minutos antes de cerrar
  margenHoy: 30,            // hoy, solo horas a partir de dentro de tantos minutos
  maxPersonas: 8,           // más personas: menú de grupo
  duracion: 120             // minutos que dura una reserva (para el calendario)
};

// Zonas del local, con la foto que se enseña al elegir una mesa
export const ZONAS = {
  terraza: { foto: 'assets/img/escenas/llegada-puerta.webp', nombre: { es: 'Terraza', ca: 'Terrassa', en: 'Terrace' },
    desc: { es: 'Junto a los ventanales, con la calle de fondo.', ca: 'Al costat dels finestrals, amb el carrer de fons.', en: 'By the big windows, with the street outside.' } },
  sala: { foto: 'assets/img/escenas/cine-sala.webp', nombre: { es: 'Sala', ca: 'Sala', en: 'Dining room' },
    desc: { es: 'Bajo las lámparas de mimbre, junto a la barra de azulejo.', ca: 'Sota les làmpades de vímet, al costat de la barra de rajola.', en: 'Under the wicker lamps, next to the tiled bar.' } },
  barra: { foto: 'assets/img/escenas/sala-alta.webp', nombre: { es: 'Barra', ca: 'Barra', en: 'Bar' },
    desc: { es: 'Mesas altas y taburetes, viendo la brasa.', ca: 'Taules altes i tamborets, veient la brasa.', en: 'High tables and stools, watching the grill.' } }
};

// Mesas del plano (coordenadas del dibujo, de 0 a 600 × 0 a 380)
export const MESAS = [
  { id: 'T1', zona: 'terraza', plazas: 2, forma: 'redonda', x: 60, y: 70 },
  { id: 'T2', zona: 'terraza', plazas: 2, forma: 'redonda', x: 60, y: 150 },
  { id: 'T3', zona: 'terraza', plazas: 4, forma: 'cuadrada', x: 62, y: 238 },
  { id: 'T4', zona: 'terraza', plazas: 4, forma: 'cuadrada', x: 62, y: 318 },
  { id: 'S1', zona: 'sala', plazas: 2, forma: 'redonda', x: 210, y: 70 },
  { id: 'S2', zona: 'sala', plazas: 4, forma: 'cuadrada', x: 300, y: 70 },
  { id: 'S3', zona: 'sala', plazas: 4, forma: 'cuadrada', x: 390, y: 70 },
  { id: 'S4', zona: 'sala', plazas: 2, forma: 'redonda', x: 210, y: 170 },
  { id: 'S5', zona: 'sala', plazas: 6, forma: 'larga', x: 335, y: 175 },
  { id: 'S6', zona: 'sala', plazas: 8, forma: 'larga8', x: 300, y: 300 },
  { id: 'B1', zona: 'barra', plazas: 2, forma: 'alta', x: 495, y: 205 },
  { id: 'B2', zona: 'barra', plazas: 2, forma: 'alta', x: 495, y: 262 },
  { id: 'B3', zona: 'barra', plazas: 2, forma: 'alta', x: 495, y: 319 }
];

// Ocasiones especiales que se pueden marcar
export const OCASIONES = ['ninguna', 'cumpleanos', 'aniversario', 'negocios', 'celebracion'];

// Mensajes automáticos de la demostración (WhatsApp simulado). {n} nombre, {f} fecha, {h} hora, {p} personas, {m} mesa, {c} código, {o} posición
export const MENSAJES = {
  confirmacion: { es: '¡Hola, {n}! Tu mesa en Brasa Azul está confirmada ✅\n📅 {f} · {h}\n👥 {p} · {m}\nCódigo: {c}\nSi necesitas cambiar algo, responde a este mensaje.', ca: 'Hola, {n}! La teva taula a Brasa Azul està confirmada ✅\n📅 {f} · {h}\n👥 {p} · {m}\nCodi: {c}\nSi necessites canviar res, respon aquest missatge.', en: 'Hi {n}! Your table at Brasa Azul is confirmed ✅\n📅 {f} · {h}\n👥 {p} · {m}\nCode: {c}\nIf you need to change anything, just reply to this message.' },
  recordatorio: { es: 'Hola, {n}: te esperamos mañana a las {h} 🔥\n¿Seguís siendo {p}? Responde SÍ para confirmar o CAMBIAR si necesitas otra hora.', ca: 'Hola, {n}: us esperem demà a les {h} 🔥\nContinueu sent {p}? Respon SÍ per confirmar o CANVIAR si necessites una altra hora.', en: "Hi {n}: we'll see you tomorrow at {h} 🔥\nStill {p}? Reply YES to confirm or CHANGE if you need another time." },
  respuestaSi: { es: 'SÍ', ca: 'SÍ', en: 'YES' },
  graciasSi: { es: '¡Perfecto! La mesa os espera. Hasta mañana.', ca: 'Perfecte! La taula us espera. Fins demà.', en: 'Perfect! Your table is waiting. See you tomorrow.' },
  valoracion: { es: 'Gracias por venir anoche, {n} 🙌\n¿Qué tal la experiencia? Tu opinión nos ayuda mucho: ⭐⭐⭐⭐⭐\n(enlace de ejemplo)', ca: 'Gràcies per venir ahir a la nit, {n} 🙌\nQuè tal l’experiència? La teva opinió ens ajuda molt: ⭐⭐⭐⭐⭐\n(enllaç d’exemple)', en: 'Thanks for coming last night, {n} 🙌\nHow was it? Your review helps us a lot: ⭐⭐⭐⭐⭐\n(sample link)' },
  respuestaValoracion: { es: '¡Todo buenísimo! Volveremos.', ca: 'Tot boníssim! Tornarem.', en: 'Everything was great! We’ll be back.' },
  espera: { es: 'Hola, {n}: estás el nº {o} de la lista de espera para el {f} a las {h}.\nSi se libera una mesa, te escribimos aquí al momento.', ca: 'Hola, {n}: ets el núm. {o} de la llista d’espera per al {f} a les {h}.\nSi s’allibera una taula, t’escrivim aquí de seguida.', en: "Hi {n}: you're number {o} on the waiting list for {f} at {h}.\nIf a table frees up, we'll message you here straight away." },
  mesaLibre: { es: '¡Buenas noticias, {n}! Se ha liberado una mesa para {p} el {f} a las {h} 🎉\n¿La quieres? Responde SÍ en los próximos 15 minutos y es tuya.', ca: 'Bones notícies, {n}! S’ha alliberat una taula per a {p} el {f} a les {h} 🎉\nLa vols? Respon SÍ en els pròxims 15 minuts i és teva.', en: 'Good news, {n}! A table for {p} has just freed up on {f} at {h} 🎉\nWant it? Reply YES within 15 minutes and it’s yours.' },
  cancelada: { es: 'Tu reserva {c} está cancelada. Gracias por avisar: así otra persona puede disfrutar de la mesa. ¡Esperamos verte pronto!', ca: 'La teva reserva {c} està cancel·lada. Gràcies per avisar: així una altra persona pot gaudir de la taula. Esperem veure’t aviat!', en: 'Your booking {c} is cancelled. Thanks for letting us know: now someone else can enjoy the table. Hope to see you soon!' }
};
