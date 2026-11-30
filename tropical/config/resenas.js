/* ============================================================================
   RESEÑAS · todas son DE EJEMPLO (Monstera es un local ficticio) y así se indica en la web.
   Para otro cliente se cambia ESTE archivo. Cada texto lleva sus tres idiomas.
   hace: días desde la reseña (la fecha se calcula sola, así la demo siempre parece reciente).
   palabras: las «palabras destacadas» que menciona (sirven de filtro y se resaltan en el texto).
   tema: de qué se queja una reseña mejorable (elige la respuesta sugerida en el panel).
   respuesta: la respuesta ya publicada por el dueño; las que no tienen se responden desde el panel.
   ============================================================================ */

// Resumen de TODAS las reseñas del local (aquí se enseñan solo las más recientes)
export const RESUMEN_RESENAS = {
  media: 4.7,
  total: 486,
  distribucion: { 5: 372, 4: 83, 3: 19, 2: 7, 1: 5 },
  aspectos: { comida: 4.7, servicio: 4.6, ambiente: 4.9, precio: 4.3 },
  mediaAntes: 4.5,          // media de hace tres meses (el panel enseña la diferencia)
  respondidas: 0.9,         // parte de reseñas con respuesta del dueño
  horasRespuesta: 4         // tiempo medio en responder
};

export const ASPECTOS = ['comida', 'servicio', 'ambiente', 'precio'];

// Palabras destacadas: nombre en cada idioma y lo que se busca en el texto de cada idioma
export const PALABRAS = {
  sunset: { nombre: { es: 'atardecer', ca: 'posta de sol', en: 'sunset' }, busca: { es: 'sunset|atardecer', ca: 'sunset|posta de sol', en: 'sunset' } },
  cocteles: { nombre: { es: 'cócteles', ca: 'còctels', en: 'cocktails' }, busca: { es: 'cóctel|cócteles', ca: 'còctel|còctels', en: 'cocktail|cocktails' } },
  brunch: { nombre: { es: 'brunch', ca: 'brunch', en: 'brunch' }, busca: { es: 'brunch', ca: 'brunch', en: 'brunch' } },
  camas: { nombre: { es: 'camas balinesas', ca: 'llits balinesos', en: 'Bali beds' }, busca: { es: 'camas balinesas|cama balinesa|cama', ca: 'llits balinesos|llit balinès|llit', en: 'Bali beds|Bali bed|bed' } },
  servicio: { nombre: { es: 'servicio', ca: 'servei', en: 'service' }, busca: { es: 'servicio|camareros', ca: 'servei|cambrers', en: 'service|staff' } },
  vistas: { nombre: { es: 'vistas al mar', ca: 'vistes al mar', en: 'sea views' }, busca: { es: 'vistas', ca: 'vistes', en: 'views' } },
  perros: { nombre: { es: 'perros', ca: 'gossos', en: 'dogs' }, busca: { es: 'perro|perra', ca: 'gos|gossa', en: 'dog' } },
  precio: { nombre: { es: 'precio', ca: 'preu', en: 'price' }, busca: { es: 'calidad-precio|precio', ca: 'qualitat-preu|preu', en: 'value for money|price' } }
};

const R = (id, autor, hace, estrellas, [comida, servicio, ambiente, precio], palabras, visita, grupo, texto, extra = {}) =>
  ({ id, autor, hace, estrellas, aspectos: { comida, servicio, ambiente, precio }, palabras, visita, grupo, texto, respuesta: null, tema: null, ...extra });

export const RESENAS = [
  R('r01', 'Lucía M.', 1, 5, [5, 5, 5, 4], ['sunset', 'cocteles', 'camas'], 'sunset', 'amigos', {
    es: 'El mejor sunset de La Patacona. Pedimos el cóctel de maracuyá y vimos caer el sol desde una cama balinesa. Repetiremos seguro.',
    ca: 'La millor posta de sol de la Patacona. Vam demanar el còctel de maracujà i vam veure caure el sol des d’un llit balinès. Repetirem segur.',
    en: 'The best sunset in La Patacona. We ordered the passion fruit cocktail and watched the sun go down from a Bali bed. We’ll be back for sure.' }),
  R('r02', 'Marc P.', 2, 5, [5, 5, 5, 5], ['brunch', 'vistas'], 'brunch', 'pareja', {
    es: 'Brunch de domingo de diez: bowl de açaí, huevos benedict y unas vistas al mar que no se pagan con dinero.',
    ca: 'Brunch de diumenge de deu: bol d’açaí, ous Benedict i unes vistes al mar que no es paguen amb diners.',
    en: 'A perfect Sunday brunch: açaí bowl, eggs Benedict and views over the sea that money can’t buy.' }),
  R('r03', 'Sarah K.', 3, 4, [4, 4, 5, 3], ['cocteles', 'precio'], 'sunset', 'amigos', {
    es: 'Los cócteles están buenísimos y el sitio es precioso, pero el precio de las copas es algo alto para ser la playa.',
    ca: 'Els còctels són boníssims i el lloc és preciós, però el preu de les copes és una mica alt per ser la platja.',
    en: 'The cocktails are delicious and the place is gorgeous, but the price of drinks is a bit high for the beach.' }, { tema: 'precio' }),
  R('r04', 'Joan R.', 4, 3, [4, 3, 4, 4], ['servicio', 'brunch'], 'brunch', 'familia', {
    es: 'La comida, muy rica, pero el brunch del sábado iba desbordado y el servicio tardó casi media hora en tomarnos nota.',
    ca: 'El menjar, molt bo, però el brunch del dissabte anava desbordat i el servei va tardar quasi mitja hora a prendre’ns nota.',
    en: 'The food was lovely, but Saturday brunch was overwhelmed and the service took almost half an hour to take our order.' }, { tema: 'espera' }),
  R('r05', 'Andrea G.', 6, 5, [5, 5, 5, 5], ['camas', 'servicio'], 'sunset', 'pareja', {
    es: 'Reservamos una cama balinesa para nuestro aniversario y el servicio tuvo mil detalles: flores, velas y un postre con mensaje.',
    ca: 'Vam reservar un llit balinès per al nostre aniversari i el servei va tenir mil detalls: flors, espelmes i unes postres amb missatge.',
    en: 'We booked a Bali bed for our anniversary and the service was full of touches: flowers, candles and a dessert with a message.' }),
  R('r06', 'Tom H.', 8, 5, [5, 4, 5, 4], ['perros', 'vistas'], 'comida', 'pareja', {
    es: 'Vinimos con nuestro perro y nos pusieron agua sin pedirla. Comida a la sombra de las palmeras y con vistas al mar. Perfecto.',
    ca: 'Vam venir amb el nostre gos i ens van posar aigua sense demanar-la. Dinar a l’ombra de les palmeres i amb vistes al mar. Perfecte.',
    en: 'We came with our dog and they brought water without us asking. Lunch in the shade of the palms with views of the sea. Perfect.' }),
  R('r07', 'Elena V.', 10, 3, [4, 4, 3, 4], ['sunset'], 'sunset', 'amigos', {
    es: 'El atardecer es espectacular, pero con el DJ la música estaba tan alta que costaba hablar. Para cenar tranquilos, mejor otro día.',
    ca: 'La posta de sol és espectacular, però amb el DJ la música estava tan alta que costava parlar. Per sopar tranquils, millor un altre dia.',
    en: 'The sunset is spectacular, but with the DJ the music was so loud it was hard to talk. For a quiet dinner, pick another day.' }, { tema: 'ruido' }),
  R('r08', 'Pau F.', 12, 5, [5, 5, 5, 5], ['cocteles', 'servicio'], 'sunset', 'amigos', {
    es: 'El cóctel Mango Picante es otro nivel y los camareros te recomiendan según lo que te gusta. Gran servicio de principio a fin.',
    ca: 'El còctel Mango Picant és un altre nivell i els cambrers et recomanen segons el que t’agrada. Gran servei de principi a fi.',
    en: 'The Spicy Mango cocktail is next level and the staff recommend drinks to suit your taste. Great service from start to finish.' }),
  R('r09', 'Claire D.', 15, 5, [5, 5, 5, 4], ['brunch', 'perros'], 'brunch', 'familia', {
    es: 'Brunch en familia con los niños y la perra. Espacio de sobra, tortitas riquísimas y nadie nos miró mal por el jaleo.',
    ca: 'Brunch en família amb els xiquets i la gossa. Espai de sobres, pancakes boníssims i ningú ens va mirar malament pel rebombori.',
    en: 'Family brunch with the kids and our dog. Plenty of space, delicious pancakes and nobody minded the commotion.' }),
  R('r10', 'Iker S.', 19, 5, [5, 5, 5, 5], ['sunset', 'camas'], 'sunset', 'pareja', {
    es: 'Me pidió matrimonio en la cama balinesa justo en el atardecer. El equipo lo preparó todo con una discreción increíble.',
    ca: 'Em va demanar matrimoni al llit balinès just a la posta de sol. L’equip ho va preparar tot amb una discreció increïble.',
    en: 'He proposed on the Bali bed right at sunset. The team arranged everything with incredible discretion.' }, {
    respuesta: { es: '¡Enhorabuena, Iker! Fue un honor formar parte de ese momento. Os esperamos para celebrar el aniversario.',
      ca: 'Enhorabona, Iker! Va ser un honor formar part d’aquell moment. Us esperem per celebrar l’aniversari.',
      en: 'Congratulations, Iker! It was an honour to be part of that moment. We look forward to celebrating your anniversary.' } }),
  R('r11', 'Marta C.', 24, 4, [5, 4, 4, 4], ['vistas', 'servicio'], 'comida', 'trabajo', {
    es: 'Comida de empresa con vistas al mar. El ceviche y el poke, muy buenos; el servicio, amable aunque algo lento al final.',
    ca: 'Dinar d’empresa amb vistes al mar. El ceviche i el poke, molt bons; el servei, amable encara que una mica lent al final.',
    en: 'A work lunch with views of the sea. The ceviche and poke were very good; the service was friendly, if a little slow at the end.' }, {
    respuesta: { es: 'Gracias, Marta. Tomamos nota del final: ya hemos reforzado la sala a mediodía.',
      ca: 'Gràcies, Marta. Prenem nota del final: ja hem reforçat la sala al migdia.',
      en: 'Thanks, Marta. Point taken about the end: we’ve added more staff at lunchtime.' } }),
  R('r12', 'Nil B.', 30, 5, [5, 5, 5, 5], ['cocteles', 'sunset'], 'sunset', 'amigos', {
    es: 'Fuimos a una sunset session con DJ: cócteles de fruta de verdad, buena música y el cielo naranja sobre el mar.',
    ca: 'Vam anar a una sunset session amb DJ: còctels de fruita de veritat, bona música i el cel taronja sobre el mar.',
    en: 'We went to a sunset session with a DJ: real-fruit cocktails, good music and an orange sky over the sea.' }, {
    respuesta: { es: '¡Gracias, Nil! Esta temporada repetimos cada viernes y sábado. ¡Os esperamos!',
      ca: 'Gràcies, Nil! Aquesta temporada repetim cada divendres i dissabte. Us esperem!',
      en: 'Thanks, Nil! This season we’re on every Friday and Saturday. See you there!' } }),
  R('r13', 'Laura M.', 38, 5, [5, 4, 5, 5], ['brunch', 'precio'], 'brunch', 'amigos', {
    es: 'Muy buena calidad-precio para estar en primera línea. El brunch completo para dos salió a menos de 30 €.',
    ca: 'Molt bona qualitat-preu per estar en primera línia. El brunch complet per a dos va eixir a menys de 30 €.',
    en: 'Great value for money for a beachfront spot. The full brunch for two came to under €30.' }),
  R('r14', 'David L.', 46, 5, [5, 5, 5, 5], ['servicio', 'camas'], 'sunset', 'pareja', {
    es: 'Reservamos la cama por la web en un minuto y nos llegó la confirmación por WhatsApp al momento. Servicio de diez.',
    ca: 'Vam reservar el llit pel web en un minut i ens va arribar la confirmació per WhatsApp al moment. Servei de deu.',
    en: 'We booked the bed on the website in a minute and got a WhatsApp confirmation straight away. Top-notch service.' }, {
    respuesta: { es: '¡Gracias, David! Nos alegra que reservar fuera tan fácil. Hasta la próxima puesta de sol.',
      ca: 'Gràcies, David! Ens alegra que reservar fos tan fàcil. Fins a la pròxima posta de sol.',
      en: 'Thank you, David! Glad booking was so easy. See you at the next sunset.' } })
];

/* RESPUESTAS SUGERIDAS (panel del dueño). {n} = nombre de quien escribe, {frase} = frase sobre lo que menciona.
   Una reseña de 5 estrellas usa «muyBuena»; de 4, «buena»; de 3 o menos, la de su tema y la general. */
export const PLANTILLAS = {
  muyBuena: [
    { es: '¡Gracias, {n}! {frase} Os esperamos muy pronto en Monstera.', ca: 'Gràcies, {n}! {frase} Us esperem molt prompte a Monstera.', en: 'Thank you, {n}! {frase} We hope to see you again very soon.' },
    { es: 'Qué alegría leerte, {n}. {frase} Gracias por elegirnos y hasta el próximo atardecer.', ca: 'Quina alegria llegir-te, {n}. {frase} Gràcies per triar-nos i fins a la pròxima posta de sol.', en: 'So lovely to read this, {n}. {frase} Thanks for choosing us, and see you at the next sunset.' }
  ],
  buena: [
    { es: 'Gracias por la visita y por la reseña, {n}. {frase} Tomamos nota de lo que podemos mejorar para que la próxima sea de cinco estrellas.', ca: 'Gràcies per la visita i per la ressenya, {n}. {frase} Prenem nota del que podem millorar perquè la pròxima siga de cinc estrelles.', en: 'Thanks for your visit and your review, {n}. {frase} We’re noting what we can improve so next time is five stars.' },
    { es: '¡Gracias, {n}! {frase} Si algo no estuvo perfecto, cuéntanoslo: nos ayuda a mejorar.', ca: 'Gràcies, {n}! {frase} Si alguna cosa no va ser perfecta, explica’ns-ho: ens ajuda a millorar.', en: 'Thank you, {n}! {frase} If anything wasn’t perfect, tell us: it helps us improve.' }
  ],
  espera: { es: 'Gracias por contárnoslo, {n}, y perdona la espera. Ese día la terraza se llenó más de lo previsto; ya hemos reforzado el equipo de los fines de semana para que no se repita.', ca: 'Gràcies per explicar-nos-ho, {n}, i perdona l’espera. Aquell dia la terrassa es va omplir més del previst; ja hem reforçat l’equip dels caps de setmana perquè no es repetisca.', en: 'Thanks for telling us, {n}, and sorry for the wait. The terrace filled up more than expected that day; we’ve added staff at weekends so it doesn’t happen again.' },
  ruido: { es: 'Sentimos que la música no os dejara hablar, {n}. Desde ahora, al reservar puedes pedir mesa en la zona más tranquila, lejos del DJ. Gracias por ayudarnos a mejorar.', ca: 'Sentim que la música no us deixara parlar, {n}. D’ara endavant, en reservar pots demanar taula a la zona més tranquil·la, lluny del DJ. Gràcies per ajudar-nos a millorar.', en: 'Sorry the music made it hard to talk, {n}. From now on you can ask for a table in the quietest area, away from the DJ, when you book. Thanks for helping us improve.' },
  precio: { es: 'Gracias por tu sinceridad, {n}. Usamos fruta fresca y destilados de calidad, y entendemos que el precio importa: te esperamos en la hora del sunset, con el cóctel del día a 8 €.', ca: 'Gràcies per la teva sinceritat, {n}. Fem servir fruita fresca i destil·lats de qualitat, i entenem que el preu importa: t’esperem a l’hora de la posta, amb el còctel del dia a 8 €.', en: 'Thanks for your honesty, {n}. We use fresh fruit and quality spirits, and we understand price matters: come at sunset hour, when the cocktail of the day is €8.' },
  general: { es: 'Gracias por tu reseña, {n}. Sentimos que la visita no fuera redonda; lo hemos hablado con todo el equipo. Si nos escribes, nos encantará compensarte.', ca: 'Gràcies per la teva ressenya, {n}. Sentim que la visita no fos rodona; ho hem parlat amb tot l’equip. Si ens escrius, ens encantarà compensar-te.', en: 'Thanks for your review, {n}. We’re sorry your visit wasn’t perfect; we’ve talked it over with the whole team. If you write to us, we’d love to make it up to you.' }
};

// Frase para cada palabra destacada (la primera que mencione la reseña)
export const FRASES = {
  sunset: { es: 'Los atardeceres de aquí son nuestro mejor plato.', ca: 'Les postes de sol d’ací són el nostre millor plat.', en: 'Our sunsets are our best dish.' },
  cocteles: { es: 'Se lo diremos a la barra: cada cóctel lleva fruta de verdad.', ca: 'Ho direm a la barra: cada còctel porta fruita de veritat.', en: 'We’ll tell the bar team: every cocktail is made with real fruit.' },
  brunch: { es: 'El brunch es nuestro momento favorito de la semana.', ca: 'El brunch és el nostre moment preferit de la setmana.', en: 'Brunch is our favourite moment of the week.' },
  camas: { es: 'Las camas balinesas están hechas para momentos así.', ca: 'Els llits balinesos estan fets per a moments així.', en: 'Our Bali beds are made for moments like that.' },
  servicio: { es: 'Se lo diremos al equipo: leer esto les alegra el día.', ca: 'Ho direm a l’equip: llegir això els alegra el dia.', en: 'We’ll pass this on to the team: it will make their day.' },
  vistas: { es: 'El mar es el mejor vecino que podíamos tener.', ca: 'El mar és el millor veí que podíem tindre.', en: 'The sea is the best neighbour we could ask for.' },
  perros: { es: 'Los perros siempre tendrán agua y sombra en Monstera.', ca: 'Els gossos sempre tindran aigua i ombra a Monstera.', en: 'Dogs will always find water and shade at Monstera.' },
  precio: { es: 'Cuidar la relación calidad-precio es una de nuestras obsesiones.', ca: 'Cuidar la relació qualitat-preu és una de les nostres obsessions.', en: 'Getting value for money right is one of our obsessions.' },
  otra: { es: 'Nos alegra muchísimo que disfrutarais de la visita.', ca: 'Ens alegra moltíssim que gaudíreu de la visita.', en: 'We’re so glad you enjoyed your visit.' }
};
