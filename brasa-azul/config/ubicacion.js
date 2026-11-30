/* ============================================================================
   UBICACIÓN · cómo llegar y preguntas frecuentes (para otro cliente se cambia ESTE archivo)
   Brasa Azul es un local ficticio: el mapa es una ilustración y la dirección, inventada.
   ============================================================================ */

export const BARRIO = { es: 'El Carme', ca: 'el Carme', en: 'El Carme' };

// Cómo llegar (icono de iconos.js + texto)
export const TRANSPORTE = [
  { icono: 'ubicacion', texto: { es: 'Metro: línea 3 y 5, parada de ejemplo, a 6 minutos andando.', ca: 'Metro: línies 3 i 5, parada d’exemple, a 6 minuts a peu.', en: 'Metro: lines 3 and 5, sample stop, a 6-minute walk.' } },
  { icono: 'personas', texto: { es: 'Autobús: líneas 5 y 95, parada en la plaza de al lado.', ca: 'Autobús: línies 5 i 95, parada a la plaça del costat.', en: 'Bus: lines 5 and 95, stop in the square next door.' } },
  { icono: 'calendario', texto: { es: 'Aparcamiento público a 200 m (de ejemplo).', ca: 'Aparcament públic a 200 m (d’exemple).', en: 'Public car park 200 m away (sample).' } },
  { icono: 'ola', texto: { es: 'Bicicleta: aparcabicis en la puerta y el jardín del río a dos calles.', ca: 'Bicicleta: aparcabicis a la porta i el jardí del riu a dos carrers.', en: 'Bike: racks at the door and the river garden two streets away.' } }
];

export const PREGUNTAS = [
  { p: { es: '¿Tenéis opciones sin gluten?', ca: 'Teniu opcions sense gluten?', en: 'Do you have gluten-free options?' },
    r: { es: 'Sí. En la carta puedes filtrar por alérgenos y la cocina adapta varios platos. Avísanos al reservar.', ca: 'Sí. A la carta pots filtrar per al·lèrgens i la cuina adapta diversos plats. Avisa’ns en reservar.', en: 'Yes. You can filter the menu by allergen and the kitchen adapts several dishes. Let us know when you book.' } },
  { p: { es: '¿Puedo reservar para un grupo grande?', ca: 'Puc reservar per a un grup gran?', en: 'Can I book for a large group?' },
    r: { es: 'En la web reservas hasta 8 personas. Para grupos más grandes preparamos un menú cerrado: escríbenos.', ca: 'A la web reserves fins a 8 persones. Per a grups més grans preparem un menú tancat: escriu-nos.', en: 'Online bookings go up to 8 people. For bigger groups we prepare a set menu: drop us a line.' } },
  { p: { es: '¿Hay terraza?', ca: 'Hi ha terrassa?', en: 'Is there a terrace?' },
    r: { es: 'Sí, junto a los ventanales. En el plano de reservas puedes elegir mesa en la terraza.', ca: 'Sí, al costat dels finestrals. Al plànol de reserves pots triar taula a la terrassa.', en: 'Yes, by the big windows. You can pick a terrace table on the booking map.' } },
  { p: { es: '¿Se puede ir con perro?', ca: 'Es pot anar amb gos?', en: 'Can I bring my dog?' },
    r: { es: 'En la terraza, sí. Te ponemos un cuenco con agua.', ca: 'A la terrassa, sí. Et posem un bol amb aigua.', en: 'On the terrace, yes. We’ll bring a bowl of water.' } },
  { p: { es: '¿Qué pasa si llego tarde?', ca: 'Què passa si arribo tard?', en: 'What if I’m running late?' },
    r: { es: 'Te guardamos la mesa 15 minutos. Si vas a tardar más, responde al recordatorio de WhatsApp.', ca: 'Et guardem la taula 15 minuts. Si trigaràs més, respon el recordatori de WhatsApp.', en: 'We hold the table for 15 minutes. If you’ll be later, just reply to the WhatsApp reminder.' } },
  { p: { es: '¿Puedo traer mi tarta de cumpleaños?', ca: 'Puc portar el meu pastís d’aniversari?', en: 'Can I bring my own birthday cake?' },
    r: { es: 'Claro. Márcalo como ocasión especial al reservar y la sacamos con velas.', ca: 'És clar. Marca-ho com a ocasió especial en reservar i el traiem amb espelmes.', en: 'Of course. Mark it as a special occasion when you book and we’ll bring it out with candles.' } }
];
