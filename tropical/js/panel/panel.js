/* ============================================================================
   PANEL DEL DUEÑO (#panel) · un programa de gestión del restaurante dentro de la propia web.
   Demostración con DATOS DE EJEMPLO: no hay servidor ni cuentas; todo se guarda en este navegador.
   Secciones: Resumen · Reservas · Hoy en la carta (plato y cóctel del día) · Sunset sessions · Reseñas ·
   Automatizaciones (cada una en js/panel/). Viene del panel de Brasa Azul, adaptado a Monstera.
   Se abre con la dirección #panel (#panel/reservas, #panel/plato…). Mientras está abierto, la web de
   detrás no se mueve; el panel tiene su propio desplazamiento. «Volver a la web» lo cierra.
   ============================================================================ */
import { NEGOCIO } from '../../config/negocio.js?v=202611261733';
import { RESENAS } from '../../config/resenas.js?v=202611261733';
import { t, aplicar, idiomaActual, IDIOMAS, locale } from '../nucleo/i18n.js?v=202611261733';
import { $, $$ } from '../nucleo/util.js?v=202611261733';
import { bloquear, irA } from '../nucleo/movimiento.js?v=202611261733';
import { borrar } from '../nucleo/almacen.js?v=202611261733';
import { emblema } from '../modulos/hojas.js?v=202611261733';
import { icono } from '../modulos/iconos.js?v=202611261733';
import { respuestaDe, publicadas } from '../modulos/resenas-util.js?v=202611261733';
import { hoyIso } from '../modulos/agenda.js?v=202611261733';
import { reservasDe } from './datos.js?v=202611261733';
import { vistaResumen } from './resumen.js?v=202611261733';
import { vistaReservas } from './reservas.js?v=202611261733';
import { vistaHoy } from './hoy.js?v=202611261733';
import { vistaSesiones } from './sesiones.js?v=202611261733';
import { vistaResenas } from './resenas.js?v=202611261733';
import { vistaAutomatizaciones } from './automatizaciones.js?v=202611261733';

const VISTAS = {
  resumen: { icono: 'panel', vista: vistaResumen },
  reservas: { icono: 'calendario', vista: vistaReservas },
  hoy: { icono: 'plato', vista: vistaHoy },
  sesiones: { icono: 'sol', vista: vistaSesiones },
  resenas: { icono: 'estrella', vista: vistaResenas },
  automatizaciones: { icono: 'rayo', vista: vistaAutomatizaciones }
};
const ORDEN = Object.keys(VISTAS);
const ruta = v => v === 'resumen' ? '#panel' : `#panel/${v}`;
const CLAVES_DEMO = ['reservas', 'espera', 'plato-dia', 'coctel-dia', 'eventos', 'respuestas', 'panel-avisos', 'automatizaciones', 'sorpresa', 'solicitudes', 'club'];

let raiz = null, cuerpo = null, vistaEl = null, actual = null, destruir = null, origen = null;
const ctx = { estado: {} };

function montar() {
  if (raiz) return;
  raiz = document.createElement('div');
  raiz.id = 'panel-app'; raiz.className = 'pn'; raiz.hidden = true;
  raiz.setAttribute('role', 'dialog'); raiz.setAttribute('aria-modal', 'true'); raiz.setAttribute('aria-labelledby', 'pn-titulo');
  const enlaces = cls => ORDEN.map(v => `<a class="${cls}" href="${ruta(v)}" data-libre data-vista="${v}">${icono(VISTAS[v].icono, { tam: 20 })}<span data-t="pn_v_${v}${cls === 'pn-tab' ? '_c' : ''}"></span><b class="pn-cont" hidden></b></a>`).join('');
  raiz.innerHTML = `
    <aside class="pn-lado">
      <a class="pn-marca" href="#panel" data-libre><span class="pn-emb">${emblema({ tam: 40 })}</span><span><b>${NEGOCIO.nombre}</b><small data-t="pn_marca"></small></span></a>
      <nav class="pn-nav" data-t-attr="aria-label:pn_secciones">${enlaces('pn-enlace')}</nav>
      <div class="pn-lado-pie">
        <p class="pn-nota-demo">${icono('aviso', { tam: 16 })}<span data-t="pn_demo_nota"></span></p>
        <div class="pn-borrar"><button type="button" class="enlace pn-borrar-b" data-t="pn_borrar"></button>
          <div class="pn-borrar-ok" hidden><p data-t="pn_borrar_seguro"></p><button type="button" class="btn pequeno claro pn-borrar-si" data-t="pn_borrar_si"></button><button type="button" class="enlace pn-borrar-no" data-t="rs_no"></button></div></div>
      </div>
    </aside>
    <div class="pn-cuerpo" data-lenis-prevent>
      <header class="pn-barra">
        <div class="pn-barra-i">
          <p class="pn-miga"><span class="pn-miga-m">${NEGOCIO.nombre} ·</span> <span class="pn-hoy"></span><span class="pn-miga-demo"> · <span data-t="pn_ejemplo"></span></span></p>
          <h1 class="pn-h1" id="pn-titulo" tabindex="-1"></h1>
        </div>
        <div class="pn-barra-d">
          <span class="pn-sello">${icono('aviso', { tam: 15 })}<span data-t="pn_ejemplo"></span></span>
          <div class="idiomas" role="group" data-t-attr="aria-label:idioma">${IDIOMAS.map(l => `<button type="button" data-l="${l}" aria-pressed="${l === idiomaActual()}">${l.toUpperCase()}</button>`).join('')}</div>
          <button type="button" class="btn pequeno secundario pn-volver">${icono('flecha')}<span data-t="pn_volver"></span></button>
        </div>
      </header>
      <div class="pn-vista" role="region" aria-labelledby="pn-titulo"></div>
      <p class="pn-pie" data-t="pn_pie"></p>
    </div>
    <nav class="pn-tabs" data-t-attr="aria-label:pn_secciones">${enlaces('pn-tab')}</nav>
    <div class="pn-cajon" hidden>
      <div class="pn-cajon-fondo"></div>
      <section class="pn-cajon-hoja" role="dialog" aria-modal="true" aria-labelledby="pn-cajon-t" tabindex="-1" data-lenis-prevent>
        <header class="pn-cajon-cab"><h2 class="pn-h2" id="pn-cajon-t"></h2><button type="button" class="pn-x" data-t-attr="aria-label:cerrar">${icono('cerrar')}</button></header>
        <div class="pn-cajon-cuerpo"></div>
      </section>
    </div>`;
  document.body.appendChild(raiz);
  cuerpo = $('.pn-cuerpo', raiz); vistaEl = $('.pn-vista', raiz);
  aplicar(raiz);

  $('.pn-volver', raiz).addEventListener('click', () => cerrarPanel());
  // Borrar los datos de la demo (reservas de prueba, plato del día, respuestas…), con confirmación
  const ok = $('.pn-borrar-ok', raiz);
  $('.pn-borrar-b', raiz).addEventListener('click', () => { ok.hidden = false; $('.pn-borrar-si', raiz).focus(); });
  $('.pn-borrar-no', raiz).addEventListener('click', () => { ok.hidden = true; });
  $('.pn-borrar-si', raiz).addEventListener('click', () => { CLAVES_DEMO.forEach(borrar); ok.hidden = true; ctx.aviso(t('pn_borrado')); pintar(actual, { forzar: true }); });

  // Cajón lateral (detalles de una reserva, mensajes…)
  $('.pn-x', raiz).addEventListener('click', cerrarCajon);
  $('.pn-cajon-fondo', raiz).addEventListener('click', cerrarCajon);
  raiz.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('.pn-cajon', raiz).hidden) { e.stopPropagation(); cerrarCajon(); }
    if (e.key === 'Tab') atraparFoco(e);
  });
  addEventListener('idioma', () => { if (!raiz.hidden) { aplicar(raiz); pintarBarra(); pintar(actual, { forzar: true }); } });
}

// El foco no sale del panel (ni del cajón cuando está abierto)
function atraparFoco(e) {
  const cajon = $('.pn-cajon', raiz), zona = cajon.hidden ? raiz : $('.pn-cajon-hoja', raiz);
  const f = $$('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])', zona).filter(x => x.offsetParent !== null && !x.closest('[hidden]'));
  if (!f.length) return;
  const i = f.indexOf(document.activeElement);
  if (e.shiftKey && (i <= 0)) { e.preventDefault(); f[f.length - 1].focus(); }
  else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
}

function pintarBarra() {
  $('.pn-hoy', raiz).textContent = new Date().toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long', timeZone: NEGOCIO.ubicacion.zona });
  $$('.pn-enlace, .pn-tab', raiz).forEach(a => { const on = a.dataset.vista === actual; a.classList.toggle('activa', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  // Contadores: reservas de hoy y reseñas sin responder
  const pub = publicadas(), sinResponder = RESENAS.filter(r => !respuestaDe(r, pub)).length, hoy = reservasDe(hoyIso()).filter(r => !['cancelada', 'liberada'].includes(r.estado)).length;
  $$('[data-vista=resenas] .pn-cont', raiz).forEach(b => { b.hidden = !sinResponder; b.textContent = sinResponder; b.title = t('pn_sin_responder_n', { n: sinResponder }); });
  $$('[data-vista=reservas] .pn-cont', raiz).forEach(b => { b.hidden = !hoy; b.textContent = hoy; b.title = t('pn_reservas_hoy_n', { n: hoy }); });
}

function pintar(vista, { forzar = false } = {}) {
  if (!vista || (vista === actual && !forzar)) return;
  const nueva = vista !== actual;
  if (destruir) { try { destruir(); } catch (e) {} destruir = null; }
  cerrarCajon();
  actual = vista;
  $('#pn-titulo', raiz).textContent = t(`pn_v_${vista}`);
  pintarBarra();
  // Cada sección se dibuja en un contenedor nuevo: así no se quedan escuchando los botones de la anterior
  const limpio = vistaEl.cloneNode(false); vistaEl.replaceWith(limpio); vistaEl = limpio;
  const r = VISTAS[vista].vista(vistaEl, ctx);
  destruir = r && r.destruir;
  aplicar(vistaEl);
  if (nueva) { cuerpo.scrollTop = 0; $('#pn-titulo', raiz).focus({ preventScroll: true }); }
}

// ---- Abrir y cerrar ----
export function abrirPanel(sub) {
  montar();
  const vista = VISTAS[sub] ? sub : 'resumen';
  if (raiz.hidden) {
    origen = document.activeElement;
    raiz.hidden = false;
    bloquear(true);
    document.documentElement.classList.add('panel-abierto');
    ['#contenido', '#nav', '#pie', '.barra-movil', '#menu-movil'].forEach(s => $(s)?.setAttribute('inert', ''));
    actual = null;
  }
  pintar(vista);
}

export function cerrarPanel({ destino = null, despues = null } = {}) {
  if (!raiz || raiz.hidden) return;
  if (destruir) { try { destruir(); } catch (e) {} destruir = null; }
  cerrarCajon();
  raiz.hidden = true; actual = null;
  document.documentElement.classList.remove('panel-abierto');
  ['#contenido', '#nav', '#pie', '.barra-movil', '#menu-movil'].forEach(s => $(s)?.removeAttribute('inert'));
  bloquear(false);
  if (location.hash.startsWith('#panel')) history.replaceState(null, '', location.pathname + location.search);
  if (destino) {
    const el = $(destino);
    if (el) { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); irA(el, { desfase: -110, duracion: 1.2, alLlegar: despues }); }
  } else if (origen && document.contains(origen)) origen.focus({ preventScroll: true });
}

// ---- Herramientas para las secciones ----
ctx.ir = v => { location.hash = ruta(v); };
ctx.cerrar = (destino, despues) => cerrarPanel({ destino, despues });
ctx.refrescarBarra = () => pintarBarra();
ctx.aviso = texto => {
  let a = $('#aviso');
  if (!a) { a = document.createElement('div'); a.id = 'aviso'; a.className = 'aviso'; a.setAttribute('role', 'status'); document.body.appendChild(a); }
  a.textContent = texto; a.classList.add('on', 'sobre-panel');
  clearTimeout(a.__t); a.__t = setTimeout(() => a.classList.remove('on'), 3200);
};
let abridor = null;
ctx.cajon = ({ titulo, contenido }) => {
  const c = $('.pn-cajon', raiz), cuerpoC = $('.pn-cajon-cuerpo', raiz);
  abridor = document.activeElement;
  $('#pn-cajon-t', raiz).textContent = titulo;
  cuerpoC.replaceChildren();
  if (typeof contenido === 'string') cuerpoC.innerHTML = contenido; else if (contenido) cuerpoC.appendChild(contenido);
  c.hidden = false;
  requestAnimationFrame(() => c.classList.add('on'));
  $('.pn-cajon-hoja', raiz).scrollTop = 0;
  $('.pn-x', raiz).focus();
  return cuerpoC;
};
function cerrarCajon() {
  const c = raiz && $('.pn-cajon', raiz); if (!c || c.hidden) return;
  c.classList.remove('on'); c.hidden = true;
  $('.pn-cajon-cuerpo', raiz).replaceChildren();
  if (abridor && document.contains(abridor)) abridor.focus({ preventScroll: true });
  abridor = null;
}
ctx.cerrarCajon = cerrarCajon;
