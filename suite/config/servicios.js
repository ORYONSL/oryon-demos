/* ============================================================================
   SUITE · servicios y galería (lo que se ve en las fotos que pasó el socio)
   IMPORTANTE: no hay tratamientos, duraciones ni precios inventados. Son las CATEGORÍAS que muestran las fotos,
   con una descripción general. Para un cliente real, aquí va su carta confirmada.
   foto: la de la fila · foto2: la del panel «Más información» (en assets/img/, sin «.webp»; tam = ancho y alto)
   Las fotos salen de origen/ con herramientas/preparar-fotos.py.
   ============================================================================ */
export const SERVICIOS = [
  {
    id: 'cabello', foto: 'melena', foto2: 'modelo', tam: [680, 510], tam2: [740, 941],
    nombre: { es: 'Cabello', ca: 'Cabell', en: 'Hair' },
    corto: { es: 'Tu melena, sana, con brillo y con movimiento.', ca: 'La teva cabellera, sana, amb brillantor i moviment.', en: 'Your hair: healthy, glossy and full of movement.' },
    largo: { es: 'El cuidado de tu melena de la raíz a las puntas, para que se vea sana, luminosa y con vida.', ca: 'La cura de la teva cabellera de l’arrel a les puntes, perquè es veja sana, lluminosa i amb vida.', en: 'Care for your hair from root to tip, so it looks healthy, luminous and alive.' },
    alt: { es: 'Primer plano de una melena castaña ondulada con reflejos cobrizos.', ca: 'Primer pla d’una cabellera castanya ondulada amb reflexos de coure.', en: 'Close-up of wavy chestnut hair with copper highlights.' },
    alt2: { es: 'Una mujer de espaldas con la melena larga y ondulada en un salón rosa.', ca: 'Una dona d’esquena amb la cabellera llarga i ondulada en un saló rosa.', en: 'A woman seen from behind with long wavy hair in a pink salon.' }
  },
  {
    id: 'unas', foto: 'unas', foto2: 'manicura', tam: [800, 600], tam2: [412, 466],
    nombre: { es: 'Uñas', ca: 'Ungles', en: 'Nails' },
    corto: { es: 'Manos cuidadas al detalle.', ca: 'Mans cuidades al detall.', en: 'Hands cared for down to the last detail.' },
    largo: { es: 'Manos cuidadas al detalle en una zona de manicura tranquila, de mármol y luz cálida.', ca: 'Mans cuidades al detall en una zona de manicura tranquil·la, de marbre i llum càlida.', en: 'Hands cared for down to the last detail at a calm manicure bar of marble and warm light.' },
    alt: { es: 'Una mano con las uñas largas pintadas de burdeos y un anillo dorado, sobre un sillón de terciopelo.', ca: 'Una mà amb les ungles llargues pintades de bordeus i un anell daurat, sobre una butaca de vellut.', en: 'A hand with long burgundy nails and a gold ring resting on a velvet armchair.' },
    alt2: { es: 'Zona de manicura con mesas de mármol, lámparas doradas y sillones de terciopelo burdeos.', ca: 'Zona de manicura amb taules de marbre, làmpades daurades i butaques de vellut bordeus.', en: 'Manicure bar with marble tables, golden lamps and burgundy velvet armchairs.' }
  },
  {
    id: 'facial', foto: 'facial', foto2: 'cabina', tam: [409, 465], tam2: [407, 466],
    nombre: { es: 'Facial', ca: 'Facial', en: 'Facial' },
    corto: { es: 'Una piel que brilla.', ca: 'Una pell que brilla.', en: 'Skin that glows.' },
    largo: { es: 'El cuidado de la piel del rostro en una cabina privada, tranquila y pensada para desconectar.', ca: 'La cura de la pell del rostre en una cabina privada, tranquil·la i pensada per a desconnectar.', en: 'Care for the skin of your face in a private, quiet treatment room made for unwinding.' },
    alt: { es: 'Una mujer con los ojos cerrados, una toalla en el pelo y una mascarilla blanca en la cara.', ca: 'Una dona amb els ulls tancats, una tovallola al cabell i una mascareta blanca a la cara.', en: 'A woman with her eyes closed, a towel on her hair and a white mask on her face.' },
    alt2: { es: 'Cabina de tratamiento con camilla, una toalla burdeos y un espejo en arco iluminado.', ca: 'Cabina de tractament amb llitera, una tovallola bordeus i un espill en arc il·luminat.', en: 'Treatment room with a bed, a burgundy towel and a lit arched mirror.' }
  },
  {
    id: 'mirada', foto: 'pestanas', foto2: 'pestanas-2', tam: [407, 465], tam2: [407, 469],
    nombre: { es: 'Mirada', ca: 'Mirada', en: 'Lashes & brows' },
    corto: { es: 'Pestañas y cejas que enmarcan tu mirada.', ca: 'Pestanyes i celles que emmarquen la teua mirada.', en: 'Lashes and brows that frame your eyes.' },
    largo: { es: 'Pestañas y cejas cuidadas para enmarcar tu mirada con naturalidad.', ca: 'Pestanyes i celles cuidades per a emmarcar la teua mirada amb naturalitat.', en: 'Lashes and brows cared for to frame your eyes naturally.' },
    alt: { es: 'Primer plano de un ojo con pestañas largas y una ceja definida.', ca: 'Primer pla d’un ull amb pestanyes llargues i una cella definida.', en: 'Close-up of an eye with long lashes and a defined brow.' },
    alt2: { es: 'Primer plano de un ojo marrón con pestañas largas y espesas.', ca: 'Primer pla d’un ull marró amb pestanyes llargues i espesses.', en: 'Close-up of a brown eye with long, thick lashes.' }
  },
  {
    id: 'corporal', foto: 'piernas', foto2: 'piernas-2', tam: [412, 465], tam2: [411, 469],
    nombre: { es: 'Corporal', ca: 'Corporal', en: 'Body' },
    corto: { es: 'Una piel suave y luminosa.', ca: 'Una pell suau i lluminosa.', en: 'Soft, luminous skin.' },
    largo: { es: 'El cuidado del cuerpo para una piel suave, hidratada y luminosa.', ca: 'La cura del cos per a una pell suau, hidratada i lluminosa.', en: 'Body care for soft, hydrated, luminous skin.' },
    alt: { es: 'Unas piernas con la piel hidratada y brillante sobre una toalla blanca.', ca: 'Unes cames amb la pell hidratada i brillant sobre una tovallola blanca.', en: 'Legs with hydrated, glowing skin on a white towel.' },
    alt2: { es: 'Unas piernas con la piel brillante en una cabina rosa.', ca: 'Unes cames amb la pell brillant en una cabina rosa.', en: 'Legs with glowing skin in a pink treatment room.' }
  }
];

/* Galería «La campaña»: cada foto con su forma en la composición (ver css/secciones.css, .gal:nth-child) */
export const GALERIA = [
  { foto: 'recepcion', tam: [1672, 697], forma: 'ancha',
    pie: { es: 'Recepción', ca: 'Recepció', en: 'Reception' },
    alt: { es: 'Recepción de Suite con el logotipo dorado, un mostrador de mármol rosa y sillones burdeos.', ca: 'Recepció de Suite amb el logotip daurat, un taulell de marbre rosa i butaques bordeus.', en: 'Suite reception with the golden logo, a pink marble counter and burgundy armchairs.' } },
  { foto: 'modelo', tam: [740, 941], forma: 'alta',
    pie: { es: 'La melena', ca: 'La cabellera', en: 'The hair' },
    alt: { es: 'Una mujer de espaldas con la melena larga y ondulada en un salón rosa.', ca: 'Una dona d’esquena amb la cabellera llarga i ondulada en un saló rosa.', en: 'A woman seen from behind with long wavy hair in a pink salon.' } },
  { foto: 'productos', tam: [1400, 788], forma: 'media',
    pie: { es: 'Cosmética', ca: 'Cosmètica', en: 'Skincare' },
    alt: { es: 'Productos de cosmética con tapas doradas sobre mármol rosa, junto a un jarrón con hortensias.', ca: 'Productes de cosmètica amb taps daurats sobre marbre rosa, al costat d’un gerro amb hortènsies.', en: 'Skincare products with gold caps on pink marble, next to a vase of hydrangeas.' } },
  { foto: 'cabina-2', tam: [407, 457], forma: 'media',
    pie: { es: 'La cabina', ca: 'La cabina', en: 'The treatment room' },
    alt: { es: 'Cabina de tratamiento rosa con camilla, manta burdeos y espejo redondo.', ca: 'Cabina de tractament rosa amb llitera, manta bordeus i espill redó.', en: 'Pink treatment room with a bed, a burgundy blanket and a round mirror.' } },
  { foto: 'flores', tam: [332, 400], forma: 'pequena',
    pie: { es: 'Detalles', ca: 'Detalls', en: 'Details' },
    alt: { es: 'Hortensias rosas en un jarrón de cristal junto a velas y perfumes.', ca: 'Hortènsies roses en un gerro de vidre al costat d’espelmes i perfums.', en: 'Pink hydrangeas in a glass vase beside candles and perfumes.' } },
  { foto: 'unas-detalle', tam: [1400, 788], forma: 'media',
    pie: { es: 'Manicura', ca: 'Manicura', en: 'Manicure' },
    alt: { es: 'Una mano con las uñas burdeos junto a un tocador de mármol con un esmalte y velas.', ca: 'Una mà amb les ungles bordeus al costat d’un tocador de marbre amb un esmalt i espelmes.', en: 'A hand with burgundy nails beside a marble vanity with nail polish and candles.' } }
];
