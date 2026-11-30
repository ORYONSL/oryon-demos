/* Arranque de la web Monstera (plantilla Tropical de ORYON) */
import { aplicar } from './nucleo/i18n.js?v=202611261733';
import { iniciarScroll, enlacesInternos } from './nucleo/movimiento.js?v=202611261733';
import { montarNavegacion } from './modulos/navegacion.js?v=202611261733';
import { montarPortada, entrada } from './modulos/portada.js?v=202611261733';
import { montarDia } from './modulos/dia.js?v=202611261733';
import { fondosVideo } from './modulos/fondo-video.js?v=202611261733';
import { montarCarta } from './modulos/carta.js?v=202611261733';
import { montarCocteles } from './modulos/cocteles.js?v=202611261733';
import { montarReservas } from './modulos/reservas.js?v=202611261733';
import { montarExperiencias } from './modulos/experiencias.js?v=202611261733';
import { montarGaleria } from './modulos/galeria.js?v=202611261733';
import { montarResenas } from './modulos/resenas.js?v=202611261733';
import { montarUbicacion } from './modulos/ubicacion.js?v=202611261733';
import { montarRegalo } from './modulos/regalo.js?v=202611261733';
import { montarPie } from './modulos/secciones.js?v=202611261733';
import { montarRutaPanel } from './modulos/ruta-panel.js?v=202611261733';

aplicar();
iniciarScroll();
montarNavegacion();
montarPortada();
montarDia();
montarCarta();
montarCocteles();
const reservas = montarReservas();
montarExperiencias({ reservas });
montarGaleria();
montarResenas();
montarUbicacion();
montarRegalo();
montarPie();
fondosVideo();
enlacesInternos();
entrada();
montarRutaPanel();   // #panel abre el panel del dueño (se carga solo entonces)
