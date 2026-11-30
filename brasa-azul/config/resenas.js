/* ============================================================================
   RESEÑAS · todas son DE EJEMPLO (Brasa Azul es un local ficticio) y así se indica en la web.
   Para otro cliente se cambia ESTE archivo. Cada texto lleva sus tres idiomas.
   hace: días desde la reseña (la fecha se calcula sola, así la demo siempre parece reciente).
   palabras: las «palabras destacadas» que menciona (sirven de filtro y se resaltan en el texto).
   tema: de qué se queja una reseña mejorable (elige la respuesta sugerida en el panel).
   respuesta: la respuesta ya publicada por el dueño; las que no tienen se responden desde el panel.
   ============================================================================ */

// Resumen de TODAS las reseñas del local (aquí se enseñan solo las más recientes)
export const RESUMEN_RESENAS = {
  media: 4.7,
  total: 312,
  distribucion: { 5: 241, 4: 52, 3: 12, 2: 4, 1: 3 },
  aspectos: { comida: 4.8, servicio: 4.6, ambiente: 4.9, precio: 4.3 },
  mediaAntes: 4.5,          // media de hace tres meses (el panel enseña la diferencia)
  respondidas: 0.92,        // parte de reseñas con respuesta del dueño
  horasRespuesta: 3         // tiempo medio en responder
};

export const ASPECTOS = ['comida', 'servicio', 'ambiente', 'precio'];

// Palabras destacadas: nombre en cada idioma y la expresión que se busca en el texto de cada idioma
export const PALABRAS = {
  arroz: { nombre: { es: 'arroz', ca: 'arròs', en: 'rice' }, busca: { es: 'arroz|arroces', ca: 'arròs|arrossos', en: 'rice' } },
  terraza: { nombre: { es: 'terraza', ca: 'terrassa', en: 'terrace' }, busca: { es: 'terraza', ca: 'terrassa', en: 'terrace' } },
  servicio: { nombre: { es: 'servicio', ca: 'servei', en: 'service' }, busca: { es: 'servicio', ca: 'servei', en: 'service' } },
  precio: { nombre: { es: 'precio', ca: 'preu', en: 'price' }, busca: { es: 'calidad-precio|precio', ca: 'qualitat-preu|preu', en: 'value for money|price' } },
  pulpo: { nombre: { es: 'pulpo', ca: 'pop', en: 'octopus' }, busca: { es: 'pulpo', ca: 'pop', en: 'octopus' } },
  croquetas: { nombre: { es: 'croquetas', ca: 'croquetes', en: 'croquettes' }, busca: { es: 'croquetas', ca: 'croquetes', en: 'croquettes' } },
  sobremesa: { nombre: { es: 'sobremesa', ca: 'sobretaula', en: 'sobremesa' }, busca: { es: 'sobremesa', ca: 'sobretaula', en: 'sobremesa' } },
  vinos: { nombre: { es: 'vinos', ca: 'vins', en: 'wines' }, busca: { es: 'vinos|vino', ca: 'vins|vi', en: 'wines|wine' } }
};

const R = (id, autor, hace, estrellas, [comida, servicio, ambiente, precio], palabras, visita, grupo, texto, extra = {}) =>
  ({ id, autor, hace, estrellas, aspectos: { comida, servicio, ambiente, precio }, palabras, visita, grupo, texto, respuesta: null, tema: null, ...extra });

export const RESENAS = [
  R('r01', 'Lucía M.', 1, 5, [5, 5, 5, 4], ['pulpo', 'sobremesa'], 'cena', 'amigos', {
    es: 'El pulpo, de los mejores que he probado. La sobremesa se nos alargó hasta la medianoche y nadie nos metió prisa.',
    ca: 'El pop, dels millors que he tastat. La sobretaula se’ns va allargar fins a la mitjanit i ningú ens va donar pressa.',
    en: 'One of the best octopus dishes I’ve had. Our sobremesa ran until midnight and nobody rushed us.' }),
  R('r02', 'Marc P.', 2, 5, [5, 5, 5, 5], ['arroz', 'vinos'], 'cena', 'pareja', {
    es: 'Pedimos el arroz del día y un vino blanco de la casa que nos recomendaron. Volveremos solo por ese arroz.',
    ca: 'Vam demanar l’arròs del dia i un vi blanc de la casa que ens van recomanar. Tornarem només per aquest arròs.',
    en: 'We had the rice of the day and a house white wine they recommended. We’ll be back just for that rice.' }),
  R('r03', 'Sarah K.', 3, 4, [5, 4, 5, 3], ['croquetas', 'terraza', 'precio'], 'comida', 'amigos', {
    es: 'Las croquetas de carabinero son adictivas y la terraza es muy agradable a mediodía. El precio, algo alto para el centro.',
    ca: 'Les croquetes de carabiner són addictives i la terrassa és molt agradable al migdia. El preu, una mica alt per al centre.',
    en: 'The scarlet prawn croquettes are addictive and the terrace is lovely at lunchtime. The price is a bit high for the old town.' }, { tema: 'precio' }),
  R('r04', 'Joan R.', 4, 3, [4, 3, 4, 3], ['arroz', 'servicio'], 'cena', 'familia', {
    es: 'La comida, muy buena, pero el arroz tardó casi cuarenta minutos y el servicio iba desbordado. Un sábado complicado.',
    ca: 'El menjar, molt bo, però l’arròs va tardar gairebé quaranta minuts i el servei anava desbordat. Un dissabte complicat.',
    en: 'The food was very good, but the rice took almost forty minutes and the service was overwhelmed. A tough Saturday.' }, { tema: 'espera' }),
  R('r05', 'Andrea G.', 6, 5, [5, 5, 5, 5], ['servicio', 'sobremesa'], 'cena', 'pareja', {
    es: 'Celebramos nuestro aniversario y el servicio tuvo mil detalles: una vela en el postre y una mesa tranquila. Sobremesa perfecta.',
    ca: 'Vam celebrar el nostre aniversari i el servei va tenir mil detalls: una espelma a les postres i una taula tranquil·la. Sobretaula perfecta.',
    en: 'We celebrated our anniversary and the service was full of thoughtful touches: a candle on the dessert and a quiet table. Perfect sobremesa.' }),
  R('r06', 'Tom H.', 8, 5, [5, 5, 5, 4], ['pulpo', 'vinos'], 'cena', 'pareja', {
    es: 'Una joya escondida en el Carmen. El pulpo y los vinos valencianos, impecables. El personal nos explicó cada plato.',
    ca: 'Una joia amagada al Carme. El pop i els vins valencians, impecables. El personal ens va explicar cada plat.',
    en: 'A hidden gem in El Carmen. The octopus and the Valencian wines were spot on. The staff talked us through every dish.' }, {
    respuesta: { es: '¡Gracias, Tom! Nos encanta enseñar los vinos de la tierra. Te esperamos en tu próxima visita a València.',
      ca: 'Gràcies, Tom! Ens encanta ensenyar els vins de la terra. T’esperem en la teva pròxima visita a València.',
      en: 'Thank you, Tom! We love showing off our local wines. See you on your next trip to València.' } }),
  R('r07', 'Carmen T.', 10, 4, [4, 5, 4, 4], ['croquetas', 'servicio'], 'comida', 'familia', {
    es: 'Fuimos con los niños y el servicio fue encantador. Las croquetas de jamón, de diez; el postre, mejorable.',
    ca: 'Vam anar amb els nens i el servei va ser encantador. Les croquetes de pernil, de deu; les postres, millorables.',
    en: 'We went with the kids and the service was lovely. The ham croquettes were top marks; dessert could be better.' }, {
    respuesta: { es: 'Gracias, Carmen. Tomamos nota del postre: esta semana estrenamos tarta de limón. ¡Que la prueben los peques!',
      ca: 'Gràcies, Carmen. Prenem nota de les postres: aquesta setmana estrenem pastís de llimona. Que el tastin els petits!',
      en: 'Thanks, Carmen. Noted on the dessert: we’ve just launched a new lemon tart. Let the little ones try it!' } }),
  R('r08', 'Pau V.', 12, 5, [5, 4, 5, 5], ['arroz', 'precio'], 'comida', 'amigos', {
    es: 'Arroz meloso de marisco de verdad, con socarrat. Por la calidad, el precio es más que justo.',
    ca: 'Arròs melós de marisc de veritat, amb socarrat. Per la qualitat, el preu és més que just.',
    en: 'Proper seafood rice, creamy with a crispy socarrat. For the quality, the price is more than fair.' }),
  R('r09', 'Claire D.', 14, 2, [3, 2, 3, 2], ['terraza', 'precio'], 'cena', 'pareja', {
    es: 'Nos tocó la terraza un viernes y había mucho ruido de la calle. Tuvimos que pedir dos veces la cuenta y el precio no compensa.',
    ca: 'Ens va tocar la terrassa un divendres i hi havia molt de soroll del carrer. Vam haver de demanar dues vegades el compte i el preu no compensa.',
    en: 'We were seated on the terrace on a Friday and the street noise was loud. We had to ask for the bill twice, and the price isn’t worth it.' }, {
    tema: 'ruido',
    respuesta: { es: 'Sentimos mucho la experiencia, Claire. Hemos reforzado el equipo de los viernes y ahora avisamos al reservar de que la terraza da a la calle. Nos gustaría que volvieras para demostrártelo.',
      ca: 'Sentim molt l’experiència, Claire. Hem reforçat l’equip dels divendres i ara avisem en reservar que la terrassa dona al carrer. Ens agradaria que tornessis perquè t’ho puguem demostrar.',
      en: 'We’re very sorry, Claire. We’ve added staff on Fridays and now mention when booking that the terrace faces the street. We’d love to have you back to show you the difference.' } }),
  R('r10', 'Iván N.', 17, 5, [5, 5, 5, 5], ['croquetas', 'vinos', 'sobremesa'], 'cena', 'amigos', {
    es: 'Cena de amigos de las que se recuerdan: croquetas, entraña a la brasa y una botella de vino tras otra. La sobremesa, épica.',
    ca: 'Sopar d’amics dels que es recorden: croquetes, entranya a la brasa i una ampolla de vi rere l’altra. La sobretaula, èpica.',
    en: 'One of those dinners with friends you remember: croquettes, chargrilled skirt steak and one bottle of wine after another. An epic sobremesa.' }, {
    respuesta: { es: '¡Así nos gustan las cenas, Iván! Gracias por contarlo: la próxima ronda de croquetas corre de nuestra cuenta.',
      ca: 'Així ens agraden els sopars, Iván! Gràcies per explicar-ho: la pròxima ronda de croquetes va a compte nostre.',
      en: 'That’s how we like our dinners, Iván! Thanks for sharing: the next round of croquettes is on us.' } }),
  R('r11', 'Laia F.', 20, 4, [4, 4, 5, 4], ['terraza'], 'comida', 'pareja', {
    es: 'Comida tranquila en la terraza, con sombra y buen ritmo. Las alcachofas a la brasa, una sorpresa.',
    ca: 'Dinar tranquil a la terrassa, amb ombra i bon ritme. Les carxofes a la brasa, una sorpresa.',
    en: 'A relaxed lunch on the terrace, in the shade and nicely paced. The chargrilled artichokes were a surprise.' }),
  R('r12', 'Hugo S.', 23, 5, [5, 5, 4, 5], ['servicio', 'precio'], 'comida', 'negocios', {
    es: 'Comida de trabajo rápida sin renunciar a comer bien. El servicio, atento y ágil; la relación calidad-precio, muy buena.',
    ca: 'Dinar de feina ràpid sense renunciar a menjar bé. El servei, atent i àgil; la relació qualitat-preu, molt bona.',
    en: 'A quick business lunch without giving up good food. The service was attentive and quick; great value for money.' }, {
    respuesta: { es: 'Gracias, Hugo. Si vuelves con el equipo, avísanos al reservar y os preparamos la mesa grande.',
      ca: 'Gràcies, Hugo. Si tornes amb l’equip, avisa’ns en reservar i us preparem la taula gran.',
      en: 'Thank you, Hugo. If you come back with your team, let us know when booking and we’ll set up the big table.' } }),
  R('r13', 'Nerea B.', 27, 5, [5, 5, 5, 4], ['pulpo', 'arroz'], 'cena', 'familia', {
    es: 'Cumpleaños de mi madre: pulpo, arroz de marisco y tarta de queso. Nos trataron como en casa.',
    ca: 'Aniversari de la meva mare: pop, arròs de marisc i pastís de formatge. Ens van tractar com a casa.',
    en: 'My mum’s birthday: octopus, seafood rice and cheesecake. They treated us like family.' }, {
    respuesta: { es: '¡Felicidades a tu madre, Nerea! Gracias por celebrarlo con nosotros.',
      ca: 'Per molts anys a la teva mare, Nerea! Gràcies per celebrar-ho amb nosaltres.',
      en: 'Happy birthday to your mum, Nerea! Thanks for celebrating with us.' } }),
  R('r14', 'Àlex C.', 31, 3, [3, 4, 4, 3], ['arroz', 'precio'], 'cena', 'amigos', {
    es: 'Buen ambiente y buen trato, pero el arroz nos llegó algo pasado de sal. Por ese precio esperaba más.',
    ca: 'Bon ambient i bon tracte, però l’arròs ens va arribar una mica passat de sal. Per aquest preu esperava més.',
    en: 'Nice atmosphere and friendly staff, but our rice came a little too salty. For that price I expected more.' }, {
    tema: 'general',
    respuesta: { es: 'Gracias por decírnoslo, Àlex. Lo hemos hablado en cocina y hemos ajustado la receta. Ojalá nos des otra oportunidad.',
      ca: 'Gràcies per dir-nos-ho, Àlex. Ho hem parlat a la cuina i hem ajustat la recepta. Tant de bo ens donis una altra oportunitat.',
      en: 'Thanks for telling us, Àlex. We’ve talked it over in the kitchen and adjusted the recipe. We hope you’ll give us another chance.' } }),
  R('r15', 'Elena D.', 36, 5, [5, 5, 5, 5], ['vinos', 'sobremesa'], 'cena', 'amigos', {
    es: 'Nos dejaron probar tres vinos antes de elegir. Ambiente precioso con las lámparas de mimbre: ideal para alargar la sobremesa.',
    ca: 'Ens van deixar tastar tres vins abans de triar. Ambient preciós amb les làmpades de vímet: ideal per allargar la sobretaula.',
    en: 'They let us taste three wines before choosing. Gorgeous atmosphere with the wicker lamps: perfect for a long sobremesa.' }),
  R('r16', 'Maria J.', 41, 4, [4, 4, 5, 4], ['croquetas', 'terraza'], 'comida', 'amigos', {
    es: 'Vermut en la terraza y croquetas de carabinero. Hubo que esperar un poco a la mesa, pero mereció la pena.',
    ca: 'Vermut a la terrassa i croquetes de carabiner. Vam haver d’esperar una mica la taula, però va valer la pena.',
    en: 'Vermouth on the terrace and scarlet prawn croquettes. We had to wait a bit for our table, but it was worth it.' }, {
    respuesta: { es: 'Gracias, Maria. La próxima vez, si reservas en la web eliges tu mesa y te ahorras la espera.',
      ca: 'Gràcies, Maria. La pròxima vegada, si reserves al web tries la taula i t’estalvies l’espera.',
      en: 'Thanks, Maria. Next time, book on our website: you can pick your table and skip the wait.' } }),
  R('r17', 'David L.', 46, 5, [5, 5, 5, 5], ['pulpo', 'servicio'], 'cena', 'pareja', {
    es: 'Servicio de diez y un pulpo tiernísimo. Reservamos por la web en un minuto y nos confirmaron por WhatsApp al momento.',
    ca: 'Servei de deu i un pop tendríssim. Vam reservar pel web en un minut i ens van confirmar per WhatsApp al moment.',
    en: 'Top-notch service and incredibly tender octopus. We booked on the website in a minute and got a WhatsApp confirmation straight away.' }, {
    respuesta: { es: '¡Gracias, David! Nos alegra que reservar fuera tan fácil. Hasta la próxima.',
      ca: 'Gràcies, David! Ens alegra que reservar fos tan fàcil. Fins a la pròxima.',
      en: 'Thank you, David! Glad booking was so easy. See you next time.' } }),
  R('r18', 'Sofía L.', 52, 5, [5, 4, 5, 5], ['arroz', 'terraza'], 'comida', 'familia', {
    es: 'Domingo de arroz en familia, en la terraza y sin prisas. Los camareros, pendientes de los abuelos en todo momento.',
    ca: 'Diumenge d’arròs en família, a la terrassa i sense presses. Els cambrers, pendents dels avis en tot moment.',
    en: 'A Sunday family rice lunch on the terrace, no rush at all. The waiters looked after the grandparents the whole time.' })
];

/* RESPUESTAS SUGERIDAS (panel del dueño). {n} = nombre de quien escribe, {frase} = frase sobre lo que menciona.
   Una reseña de 5 estrellas usa «muyBuena»; de 4, «buena»; de 3 o menos, la de su tema y la general. */
export const PLANTILLAS = {
  muyBuena: [
    { es: '¡Gracias, {n}! {frase} Os esperamos muy pronto en Brasa Azul.', ca: 'Gràcies, {n}! {frase} Us esperem molt aviat a Brasa Azul.', en: 'Thank you, {n}! {frase} We hope to see you again very soon.' },
    { es: 'Qué alegría leerte, {n}. {frase} Gracias por elegirnos y hasta la próxima.', ca: 'Quina alegria llegir-te, {n}. {frase} Gràcies per triar-nos i fins a la pròxima.', en: 'So lovely to read this, {n}. {frase} Thanks for choosing us, and see you next time.' }
  ],
  buena: [
    { es: 'Gracias por la visita y por la reseña, {n}. {frase} Tomamos nota de lo que podemos mejorar para que la próxima sea de cinco estrellas.', ca: 'Gràcies per la visita i per la ressenya, {n}. {frase} Prenem nota del que podem millorar perquè la pròxima sigui de cinc estrelles.', en: 'Thanks for visiting and for the review, {n}. {frase} We’ve noted what we can improve so next time is a five-star visit.' },
    { es: '¡Gracias, {n}! {frase} Si algo no estuvo perfecto, cuéntanoslo: nos ayuda a mejorar.', ca: 'Gràcies, {n}! {frase} Si alguna cosa no va ser perfecta, explica’ns-ho: ens ajuda a millorar.', en: 'Thank you, {n}! {frase} If anything wasn’t perfect, do tell us: it helps us improve.' }
  ],
  espera: { es: 'Gracias por contárnoslo, {n}, y perdona la espera. Ese día la cocina fue más lenta de lo que nos gusta; ya hemos reorganizado los turnos para que no se repita. Nos encantaría volver a verte.', ca: 'Gràcies per explicar-nos-ho, {n}, i perdona l’espera. Aquell dia la cuina va anar més lenta del que ens agrada; ja hem reorganitzat els torns perquè no es repeteixi. Ens encantaria tornar a veure’t.', en: 'Thanks for letting us know, {n}, and sorry about the wait. The kitchen was slower than we like that day; we’ve already reorganised our shifts so it doesn’t happen again. We’d love to see you again.' },
  ruido: { es: 'Sentimos que el ruido no os dejara disfrutar, {n}. Desde ahora, al reservar puedes pedir mesa en la sala, la zona más tranquila. Gracias por ayudarnos a mejorar.', ca: 'Sentim que el soroll no us deixés gaudir, {n}. D’ara endavant, en reservar pots demanar taula a la sala, la zona més tranquil·la. Gràcies per ajudar-nos a millorar.', en: 'We’re sorry the noise spoiled your evening, {n}. From now on you can ask for a table in the dining room, our quietest area, when booking. Thank you for helping us improve.' },
  precio: { es: 'Gracias por tu sinceridad, {n}. Trabajamos con producto de lonja y de temporada, y entendemos que el precio importa: te esperamos para probar el plato del día, nuestra mejor relación calidad-precio.', ca: 'Gràcies per la teva sinceritat, {n}. Treballem amb producte de llotja i de temporada, i entenem que el preu importa: t’esperem per tastar el plat del dia, la nostra millor relació qualitat-preu.', en: 'Thank you for your honesty, {n}. We cook with fresh, seasonal market produce and we understand price matters: come and try the dish of the day, our best value on the menu.' },
  general: { es: 'Gracias por tu reseña, {n}. Sentimos que la visita no fuera redonda; lo hemos hablado con todo el equipo. Si nos escribes, nos encantará compensarte.', ca: 'Gràcies per la teva ressenya, {n}. Sentim que la visita no fos rodona; ho hem parlat amb tot l’equip. Si ens escrius, ens encantarà compensar-te.', en: 'Thank you for your review, {n}. We’re sorry your visit wasn’t perfect; we’ve discussed it with the whole team. If you write to us, we’d love to make it up to you.' }
};

// Frase para cada palabra destacada (la primera que mencione la reseña)
export const FRASES = {
  pulpo: { es: 'Se lo diremos a cocina: el pulpo es su orgullo.', ca: 'Ho direm a la cuina: el pop és el seu orgull.', en: 'We’ll tell the kitchen: the octopus is their pride and joy.' },
  arroz: { es: 'Cada arroz se hace al momento para cada mesa, y nos encanta que se note.', ca: 'Cada arròs es fa al moment per a cada taula, i ens encanta que es noti.', en: 'Every rice is cooked to order for each table, and we love that it shows.' },
  croquetas: { es: 'Las croquetas se hacen a mano cada mañana: se lo contaremos al equipo.', ca: 'Les croquetes es fan a mà cada matí: ho explicarem a l’equip.', en: 'Our croquettes are hand-made every morning: we’ll pass this on to the team.' },
  vinos: { es: 'Elegir vino juntos es de lo que más disfrutamos en sala.', ca: 'Triar vi junts és del que més gaudim a la sala.', en: 'Choosing a wine together is one of our favourite parts of the job.' },
  sobremesa: { es: 'Para eso estamos: aquí la sobremesa no tiene reloj.', ca: 'Per això som aquí: aquí la sobretaula no té rellotge.', en: 'That’s what we’re here for: our sobremesa has no clock.' },
  servicio: { es: 'Se lo diremos al equipo de sala: leer esto les alegra el día.', ca: 'Ho direm a l’equip de sala: llegir això els alegra el dia.', en: 'We’ll pass this on to our floor team: it will make their day.' },
  terraza: { es: 'La terraza es nuestro rincón favorito en esta época.', ca: 'La terrassa és el nostre racó preferit en aquesta època.', en: 'The terrace is our favourite spot at this time of year.' },
  precio: { es: 'Cuidar la relación calidad-precio es una de nuestras obsesiones.', ca: 'Cuidar la relació qualitat-preu és una de les nostres obsessions.', en: 'Getting value for money right is one of our obsessions.' },
  otra: { es: 'Nos alegra muchísimo que disfrutarais de la visita.', ca: 'Ens alegra moltíssim que gaudíssiu de la visita.', en: 'We’re so glad you enjoyed your visit.' }
};
