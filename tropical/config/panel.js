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
  web: { color: 'var(--serie-1)', antes: .46, ahora: .66 },
  whatsapp: { color: 'var(--serie-2)', antes: .12, ahora: .15 },
  telefono: { color: 'var(--serie-3)' }            // el resto
};

// Notas que dejan algunos clientes al reservar
export const NOTAS = [
  { es: 'Trona para un bebé', ca: 'Trona per a un nadó', en: 'High chair for a baby' },
  { es: 'Venimos con perro', ca: 'Venim amb gos', en: 'Bringing a dog' },
  { es: 'Llegarán 10 minutos tarde', ca: 'Arribaran 10 minuts tard', en: 'Will arrive 10 minutes late' },
  { es: 'Silla de ruedas: entrada sin escalón', ca: 'Cadira de rodes: entrada sense esglaó', en: 'Wheelchair: step-free entrance' },
  { es: 'Celebran algo: tarta con velas', ca: 'Celebren alguna cosa: pastís amb espelmes', en: 'Celebrating: cake with candles' },
  { es: 'Lo más cerca posible del mar', ca: 'El més a prop possible del mar', en: 'As close to the sea as possible' }
];
export const ALERGIAS_FRECUENTES = ['gluten', 'lacteos', 'frutos', 'crustaceos', 'pescado'];
export const OCASIONES_SIM = ['cumpleanos', 'aniversario', 'despedida', 'celebracion'];

// Automatizaciones que se enseñan en el panel (las mismas que el cliente ve en su teléfono al reservar)
//   minutos: tiempo que ahorra al equipo cada mensaje automático (para calcular las horas ahorradas)
export const AUTOMATIZACIONES = [
  { id: 'confirmacion', icono: 'check', minutos: 1.5 },
  { id: 'recordatorio', icono: 'sol', minutos: 2 },
  { id: 'lluvia', icono: 'aviso', minutos: 3 },
  { id: 'valoracion', icono: 'estrella', minutos: .5 },
  { id: 'espera', icono: 'personas', minutos: 3 }
];
