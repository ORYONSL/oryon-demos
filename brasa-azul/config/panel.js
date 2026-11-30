/* ============================================================================
   PANEL DEL DUEÑO · datos de ejemplo para la demostración (para otro cliente se cambia ESTE archivo)
   El panel no inventa números al azar: los saca de la misma agenda simulada que usa la web de reservas
   (js/modulos/agenda.js), así lo que ve el visitante y lo que ve el dueño coincide.
   ============================================================================ */

// Nombres ficticios para las reservas simuladas
export const NOMBRES = ['Lucía M.', 'Marc P.', 'Andrea G.', 'Joan R.', 'Sofía L.', 'Pau V.', 'Carmen T.', 'Hugo S.', 'Laia F.', 'Nerea B.',
  'Àlex C.', 'Elena D.', 'Iván N.', 'Maria J.', 'Tom H.', 'Claire D.', 'Jordi A.', 'Paula E.', 'Vicent O.', 'Irene Q.', 'Sergio K.', 'Núria W.',
  'Daniel Y.', 'Marta Z.', 'Pablo I.', 'Anna U.', 'Raúl G.', 'Clara S.', 'Óscar F.', 'Júlia R.', 'Emma B.', 'Lukas M.'];

// De dónde llegan las reservas. La web crece con el tiempo (es el valor que aporta ORYON).
export const CANALES = {
  web: { color: 'var(--serie-1)', antes: .44, ahora: .63 },
  whatsapp: { color: 'var(--serie-3)', antes: .10, ahora: .13 },
  telefono: { color: 'var(--serie-2)' }            // el resto
};

// Hace 12 semanas había menos reservas: la curva sube poco a poco hasta hoy
export const CRECIMIENTO = { semanas: 12, desde: .78 };

// Notas que dejan algunos clientes al reservar
export const NOTAS = [
  { es: 'Trona para un bebé', ca: 'Trona per a un nadó', en: 'High chair for a baby' },
  { es: 'Mesa tranquila, si puede ser', ca: 'Taula tranquil·la, si pot ser', en: 'A quiet table, if possible' },
  { es: 'Llegarán 10 minutos tarde', ca: 'Arribaran 10 minuts tard', en: 'Will arrive 10 minutes late' },
  { es: 'Silla de ruedas: entrada sin escalón', ca: 'Cadira de rodes: entrada sense esglaó', en: 'Wheelchair: step-free entrance' },
  { es: 'Celebran algo: postre con vela', ca: 'Celebren alguna cosa: postres amb espelma', en: 'Celebrating: dessert with a candle' }
];
export const ALERGIAS_FRECUENTES = ['gluten', 'lacteos', 'frutos', 'crustaceos', 'moluscos'];

// Fotos alternativas de algunos platos (el dueño puede elegirlas como foto del plato del día, o subir la suya)
export const FOTOS_EXTRA = {
  'pulpo-brasa': ['assets/img/alternativas/pulpo-2.webp', 'assets/img/alternativas/pulpo-3.webp'],
  burrata: ['assets/img/alternativas/burrata-2.webp', 'assets/img/alternativas/burrata-3.webp'],
  'tataki-atun': ['assets/img/alternativas/tataki-2.webp', 'assets/img/alternativas/tataki-3.webp'],
  'tartar-trufa': ['assets/img/alternativas/tartar-2.webp'],
  'entrana-padron': ['assets/img/alternativas/entrana-2.webp'],
  coulant: ['assets/img/alternativas/coulant-2.webp']
};

// Automatizaciones que se enseñan en el panel (las mismas que el cliente ve en su teléfono al reservar)
//   mensaje: clave de MENSAJES (config/reservas.js) que se enseña en el teléfono de muestra
//   minutos: tiempo que ahorra al equipo cada mensaje automático (para calcular las horas ahorradas)
export const AUTOMATIZACIONES = [
  { id: 'confirmacion', icono: 'check', mensaje: 'confirmacion', minutos: 1.5 },
  { id: 'recordatorio', icono: 'reloj', mensaje: 'recordatorio', minutos: 2 },
  { id: 'valoracion', icono: 'estrella', mensaje: 'valoracion', minutos: .5 },
  { id: 'espera', icono: 'personas', mensaje: 'espera', minutos: 3 }
];
