/* Arranque de la web Suite (plantilla de belleza de ORYON) */
import { aplicar } from './nucleo/i18n.js?v=202611301914';
import { iniciarScroll, enlacesInternos, revelar } from './nucleo/movimiento.js?v=202611301914';
import { montarNavegacion } from './modulos/navegacion.js?v=202611301914';
import { montarPortada } from './modulos/portada.js?v=202611301914';
import { montarPartir } from './modulos/partir.js?v=202611301914';
import { montarHebras } from './modulos/hebras.js?v=202611301914';
import { montarServicios } from './modulos/servicios.js?v=202611301914';
import { montarGaleria } from './modulos/galeria.js?v=202611301914';
import { montarPie } from './modulos/pie.js?v=202611301914';
import { montarCursor } from './modulos/cursor.js?v=202611301914';

aplicar();
iniciarScroll();
montarNavegacion();
montarPortada();
montarPartir();
montarHebras();
montarServicios();
montarGaleria();
montarPie();
enlacesInternos();
revelar();
montarCursor();
