/* Arranque de la web de Brasa Azul. Cada módulo es una pieza independiente y reutilizable. */
import { aplicarTema } from './nucleo/tema.js?v=202611241732';
import { aplicar } from './nucleo/i18n.js?v=202611241732';
import { iniciarScroll, iniciarCursor, revelar, enlacesInternos, lenis } from './nucleo/movimiento.js?v=202611241732';
import { registrarPatrones } from './modulos/azulejo.js?v=202611241732';
import { montarNavegacion } from './modulos/navegacion.js?v=202611241732';
import { montarPortada, intro } from './modulos/portada.js?v=202611241732';
import { montarParedes, montarPie } from './modulos/secciones.js?v=202611241732';
import { montarCine } from './modulos/cine.js?v=202611241732';
import { montarCarta } from './modulos/carta.js?v=202611241732';
import { montarReservas } from './modulos/reservas.js?v=202611241732';
import { montarUbicacion } from './modulos/ubicacion.js?v=202611241732';
import { montarResenas } from './modulos/resenas.js?v=202611241732';
import { montarGaleria } from './modulos/galeria.js?v=202611241732';
import { montarHistoria } from './modulos/historia.js?v=202611241732';
import { montarExperiencias } from './modulos/experiencias.js?v=202611241732';
import { montarRegalo } from './modulos/regalo.js?v=202611241732';
import { montarRutaPanel } from './modulos/ruta-panel.js?v=202611241732';

aplicarTema();
registrarPatrones();
aplicar();
iniciarScroll();
montarCine();          // la película va antes que la navegación: crea las marcas #escena-… que usa el índice
montarCarta();         // la carta, también antes: así sus enlaces internos se suavizan con los demás
montarGaleria();       // galería editorial con visor a pantalla completa
montarHistoria();      // equipo e historia (ficticia), firma y línea del tiempo
montarRegalo();        // tarjeta regalo (sin cobros)
montarResenas();       // reseñas de ejemplo con respuestas del dueño
const reservas = montarReservas();   // reservas, lista de espera y mensajes automáticos (simulados)
montarExperiencias({ reservas });    // experiencias: sus botones abren la reserva ya preparada
montarUbicacion();     // cómo llegar, horario y preguntas frecuentes
montarParedes();
montarPie();
montarNavegacion();
const portada = montarPortada();
enlacesInternos();
revelar('.rv');
iniciarCursor();
intro(() => portada.entrar());
montarRutaPanel();     // el panel del dueño se abre con #panel (y solo entonces se carga)
if (window.ScrollTrigger) addEventListener('load', () => window.ScrollTrigger.refresh());

/* ?ir=seccion abre la página ya colocada en esa sección. Se usa en lugar de «#seccion» cuando la web va
   dentro de un marco (la guía de identidad): con «#», el navegador movería también la página de fuera. */
const ir = new URLSearchParams(location.search).get('ir');
if (ir) addEventListener('load', () => {
  const el = document.getElementById(ir); if (!el) return;
  const y = el.getBoundingClientRect().top + scrollY;
  if (lenis) lenis.scrollTo(y, { immediate: true }); else scrollTo(0, y);
});
