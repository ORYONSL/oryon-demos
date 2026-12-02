/* ============================================================================
   EL PRODUCTO · todo lo que se lee en la landing (ficticio e ilustrativo)
   Para otro producto se cambia este archivo y se ejecuta:  node herramientas/construir.mjs
   Los títulos admiten <em>…</em> (la parte en cursiva y color). Precios en euros; los cálculos
   (por frasco, por día, ahorro, envío y total) los hace js/nucleo/precios.js: no se escriben a mano.
   ============================================================================ */
export const PRODUCTO = {
  nombre: 'Sérum Seda',
  marca: 'SUITE',
  formato: '30 ml',
  diasPorUnidad: 60,               // duración estimada de un frasco (para el «coste por día»)
  unidad: ['frasco', 'frascos'],
  precioReferencia: 34,            // se muestra tachado
  envio: { precio: 3.9, gratisDesde: 2, plazo: '24-48 h' },
  packs: [
    { id: 'uno', unidades: 1, precio: 27, nombre: '1 frasco', para: 'Para descubrirlo' },
    { id: 'dos', unidades: 2, precio: 49, nombre: '2 frascos', para: 'Uno en casa y otro en el bolso', recomendado: true, sello: 'El más elegido' },
    { id: 'tres', unidades: 3, precio: 69, nombre: '3 frascos', para: 'Para medio año de brillo' }
  ],
  packInicial: 'dos',
  oferta: { barra: 'Lanzamiento: −20 % y envío gratis desde dos unidades', termina: 'La oferta termina en', fin: 'domingo' },

  fotos: {
    producto: { src: 'assets/img/producto.webp', ancho: 580, alto: 725, alt: 'El Sérum Seda: un frasco rosa con cuentagotas dorado sobre mármol rosa, junto a una crema y un sérum de SUITE.' },
    detalle: { src: 'assets/img/producto-detalle.webp', ancho: 580, alto: 530, alt: 'El frasco rosa del Sérum Seda con tapón dorado, entre los productos de SUITE.' },
    cierre: { src: 'assets/img/productos.webp', ancho: 1400, alto: 788, alt: 'Los productos de SUITE sobre una mesa de mármol rosa con flores, en el estudio.' },
    resultado: { src: 'assets/img/portada.webp', peq: 'assets/img/portada-peq.webp', ancho: 1672, alto: 941, alt: 'Una mujer de espaldas con una melena larga, ondulada y brillante en un salón rosa.' },
    comparar: { src: 'assets/img/comparar.webp', ancho: 800, alto: 600, alt: 'Primer plano de una melena ondulada.' },
    ritual: { src: 'assets/img/modelo.webp', ancho: 740, alto: 941, alt: 'Una mujer de espaldas con la melena suelta y brillante.' }
  },

  portada: {
    kicker: 'Nuevo · Sérum Seda de SUITE',
    titulo: 'Tu melena, con brillo <em>de salón.</em> Cada mañana.',
    texto: 'Unas gotas, treinta segundos y sales de casa con el pelo suave, luminoso y sin encrespado. El sérum que usamos en el estudio, ahora en tu tocador.',
    secundario: 'Ver el resultado',
    garantias: ['Envío en 24-48 h', 'Recogida gratis en el estudio', 'Devolución en 30 días'],
    medalla: 'Lanzamiento · −20 % · '
  },

  problema: {
    kicker: '¿Te suena?',
    titulo: 'Lo cuidas. <em>Y aun así…</em>',
    situaciones: [
      { titulo: 'Se apaga.', texto: 'Lo lavas, lo secas con mimo… y a mediodía ya no tiene brillo.' },
      { titulo: 'Se encrespa.', texto: 'Basta un día de humedad en València para que el peinado desaparezca.' },
      { titulo: 'Se castiga.', texto: 'Plancha, secador y tenacillas: las puntas lo notan cada semana.' }
    ],
    molesta: 'Y lo que más molesta: sales de la peluquería con el pelo perfecto… y a los dos días vuelve a ser el de siempre.',
    puente: 'No necesitas diez productos. <em>Necesitas un gesto.</em>'
  },

  solucion: {
    kicker: 'La solución',
    titulo: 'Sérum Seda. <em>Un gesto, cuatro cambios.</em>',
    texto: 'Un sérum ligero que envuelve cada fibra y le devuelve lo que el día le quita. Se nota al tocarlo. Se ve al mirarte.',
    beneficios: [
      { icono: 'brillo', titulo: 'Un brillo que se nota', texto: 'Luz de salón desde la primera vez que lo usas.' },
      { icono: 'gota', titulo: 'Adiós al encrespado', texto: 'Melena disciplinada también los días de humedad.' },
      { icono: 'calor', titulo: 'Protege del calor', texto: 'Un escudo ilustrativo hasta 230 °C frente a plancha y secador.' },
      { icono: 'pluma', titulo: 'Ligero de verdad', texto: 'No apelmaza ni engrasa. Se absorbe en segundos.' }
    ],
    ingredientes: [
      { nombre: 'Aceite de camelia', texto: 'nutre sin peso' },
      { nombre: 'Proteína de seda', texto: 'suavidad al tacto' },
      { nombre: 'Vitamina E', texto: 'cuida las puntas' }
    ],
    cifras: [
      { valor: 30, unidad: 's', texto: 'al día' },
      { valor: 60, unidad: 'días', texto: 'por frasco' },
      { valor: 230, unidad: '°C', texto: 'de protección ilustrativa' }
    ],
    nota: 'Características e ingredientes ilustrativos de un producto ficticio.'
  },

  resultado: {
    kicker: 'El resultado',
    titulo: 'Brillo que <em>se mueve contigo.</em>',
    texto: 'Así se ve una melena cuidada cada día: viva, suelta y con luz.',
    nota: 'Imagen ilustrativa'
  },

  comparar: {
    kicker: 'Antes y después',
    titulo: 'Desliza <em>y compara.</em>',
    antes: 'Antes',
    despues: 'Con Sérum Seda',
    nota: 'Simulación ilustrativa: no es un resultado real.',
    etiqueta: 'Comparar antes y después'
  },

  ritual: {
    kicker: 'Tu ritual',
    titulo: 'Tres pasos. <em>Treinta segundos.</em>',
    pasos: [
      { titulo: 'Dos o tres gotas', texto: 'En la palma de la mano, con el pelo húmedo o seco.' },
      { titulo: 'De medios a puntas', texto: 'Repártelo con los dedos, sin tocar la raíz.' },
      { titulo: 'Peina y sal', texto: 'Sécalo o déjalo al aire. Brillo para todo el día.' }
    ],
    cierre: 'Un pequeño lujo cada mañana. <em>Tu momento SUITE.</em>'
  },

  opiniones: {
    kicker: 'Lo que dicen',
    titulo: 'Ya no salen <em>sin él.</em>',
    aviso: 'Opiniones de ejemplo: no son de clientas reales.',
    lista: [
      { texto: 'Me lo puse antes de una boda y no dejaron de preguntarme qué me había hecho en el pelo.', autora: 'Marta, 34', lugar: 'Russafa' },
      { texto: 'Tengo el pelo rizado y en València la humedad era un drama. Ahora mis rizos aguantan todo el día.', autora: 'Paula, 29', lugar: 'El Cabanyal' },
      { texto: 'Pensaba que me iba a engrasar el pelo fino y es justo al revés: ligero y con un brillo precioso.', autora: 'Andrea, 41', lugar: 'Benimaclet' }
    ],
    autoridad: { cita: 'Es el sérum que usamos en cada servicio del estudio.', firma: 'Equipo SUITE · ilustrativo' }
  },

  ofertaSeccion: {
    kicker: 'Oferta de lanzamiento',
    titulo: 'Elige <em>tu Seda.</em>',
    sellos: [
      { icono: 'pago', texto: 'Pago seguro con tarjeta o Bizum' },
      { icono: 'envio', texto: 'Envío en 24-48 h, gratis desde 2' },
      { icono: 'tienda', texto: 'Recogida gratis en el estudio' },
      { icono: 'vuelta', texto: 'Devolución en 30 días' }
    ],
    nota: 'Precios y condiciones ilustrativos.'
  },

  garantia: {
    kicker: 'Sin riesgo',
    titulo: 'Si no te enamora, <em>te devolvemos el dinero.</em>',
    texto: 'Pruébalo durante 30 días. Si no notas la diferencia, nos lo devuelves y te reembolsamos la compra. Sin preguntas.',
    sello: ['30', 'días de prueba'],
    nota: 'Condición ilustrativa.'
  },

  preguntas: {
    kicker: 'Preguntas frecuentes',
    titulo: 'Todo lo que <em>te preguntas.</em>',
    lista: [
      { p: '¿Sirve para mi tipo de pelo?', r: 'Sí: liso, ondulado o rizado. Con el pelo fino bastan una o dos gotas; con el pelo grueso o rizado, tres.' },
      { p: '¿Deja el pelo graso?', r: 'No. Es muy ligero y se absorbe en segundos. La clave es ponerlo de medios a puntas, nunca en la raíz.' },
      { p: '¿Puedo usarlo con el pelo teñido?', r: 'Sí, y ayuda a que el color se vea más luminoso.' },
      { p: '¿Cuánto me dura un frasco?', r: 'Unos dos meses usándolo cada día (30 ml).' },
      { p: '¿Cuándo lo recibo?', r: 'En 24-48 h en casa (gratis desde dos frascos) o recógelo gratis en el estudio SUITE de València.' },
      { p: '¿Y si no me convence?', r: 'Tienes 30 días para devolverlo y te reembolsamos la compra.' }
    ],
    nota: 'Respuestas ilustrativas de un producto ficticio.'
  },

  cierre: {
    kicker: 'Mañana por la mañana',
    titulo: 'Tu mejor melena <em>empieza aquí.</em>',
    texto: 'Treinta segundos al día, un brillo que se nota y la oferta de lanzamiento, solo hasta el domingo.'
  },

  boton: 'Lo quiero',
  botonCabecera: 'Comprar'
};
