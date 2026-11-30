/* ============================================================================
   SUITE · datos del negocio (FICTICIO: demostración de la plantilla de belleza de ORYON)
   Para otro cliente se cambia esto: nombre, contacto, horario y ubicación.
   ============================================================================ */
export const NEGOCIO = {
  nombre: 'Suite',
  lema: { es: 'Beauty studio · València', ca: 'Beauty studio · València', en: 'Beauty studio · València' },
  direccion: 'Carrer de la Pau, 00 · 46002 València (dirección ficticia)',
  telefono: '+34 960 000 000',
  whatsapp: '+34 600 000 000',
  // Horario: 0 = domingo … 6 = sábado
  horario: {
    0: [],
    1: [['10:00', '20:00']],
    2: [['10:00', '20:00']],
    3: [['10:00', '20:00']],
    4: [['10:00', '21:00']],
    5: [['10:00', '21:00']],
    6: [['10:00', '15:00']]
  },
  ubicacion: { lat: 39.4732, lon: -0.3731, zona: 'Europe/Madrid' }
};
