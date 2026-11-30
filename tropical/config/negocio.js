/* ============================================================================
   MONSTERA · datos del negocio (FICTICIO: demostración de la plantilla Tropical de ORYON)
   Para otro cliente se cambia esto: nombre, contacto, horario, ubicación y vídeos.
   ============================================================================ */
export const NEGOCIO = {
  nombre: 'Monstera',
  lema: { es: 'Terraza tropical · La Patacona', ca: 'Terrassa tropical · La Patacona', en: 'Tropical terrace · La Patacona' },
  direccion: 'Passeig de les Palmeres, 7 · 46120 La Patacona (dirección ficticia)',
  telefono: '+34 960 000 000',
  whatsapp: '+34 600 000 000',
  // Horario: 0 = domingo … 6 = sábado. Brunch el fin de semana desde las 9:30.
  horario: {
    0: [['09:30', '16:30'], ['18:00', '00:30']],
    1: [],
    2: [['13:00', '16:30'], ['18:00', '00:30']],
    3: [['13:00', '16:30'], ['18:00', '00:30']],
    4: [['13:00', '16:30'], ['18:00', '00:30']],
    5: [['13:00', '16:30'], ['18:00', '00:30']],
    6: [['09:30', '16:30'], ['18:00', '00:30']]
  },
  ubicacion: { lat: 39.4935, lon: -0.3237, zona: 'Europe/Madrid' },
  // Vídeos de fondo (bucles que se reproducen solos: herramientas/preparar-videos.py). «foco»: qué parte se conserva al recortar.
  videos: {
    portada: { foco: '55% 50%', alt: { es: 'Palmeras moviéndose con la brisa bajo un cielo azul', ca: 'Palmeres movent-se amb la brisa sota un cel blau', en: 'Palm trees swaying in the breeze under a blue sky' } },
    brunch: { foco: '62% 50%', alt: { es: 'Un bowl de yogur con fruta y granola', ca: 'Un bol de iogurt amb fruita i granola', en: 'A yogurt bowl with fruit and granola' } },
    comida: { foco: '55% 50%', alt: { es: 'Una terraza de madera rodeada de plantas tropicales', ca: 'Una terrassa de fusta envoltada de plantes tropicals', en: 'A wooden terrace surrounded by tropical plants' } },
    sunset: { foco: '68% 50%', alt: { es: 'Dos cócteles frente al mar al atardecer', ca: 'Dos còctels davant del mar a la posta de sol', en: 'Two cocktails by the sea at sunset' } }
  }
};
