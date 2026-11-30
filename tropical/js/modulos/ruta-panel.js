/* Abre el panel del dueño cuando la dirección es #panel (o #panel/reservas, #panel/plato…).
   El panel y su hoja de estilos se cargan SOLO entonces: la web pública no pesa más por tenerlo. */
import { t } from '../nucleo/i18n.js?v=202611261733';
import { aviso } from './secciones.js?v=202611261733';

let modulo = null, cargando = null;
export const esPanel = () => /^#panel(\/|$)/.test(location.hash);
const seccion = () => (location.hash.match(/^#panel\/([a-z]+)/) || [])[1] || 'resumen';

function cargarCss() {
  return new Promise(listo => {
    if (document.querySelector('link[data-panel]')) return listo();
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = 'css/panel.css?v=202611261733'; l.dataset.panel = '';
    l.onload = l.onerror = () => listo();
    document.head.appendChild(l);
  });
}
function cargar() {
  if (!cargando) cargando = Promise.all([import('../panel/panel.js?v=202611261733'), cargarCss()]).then(([m]) => (modulo = m));
  return cargando;
}
async function revisar() {
  if (esPanel()) {
    try { const m = await cargar(); if (esPanel()) m.abrirPanel(seccion()); }
    catch (e) {
      // Si algo falla, la web no se queda bloqueada: se cierra lo que se hubiera abierto, se avisa y se puede volver a intentar
      console.error('No se pudo abrir el panel', e);
      try { modulo && modulo.cerrarPanel(); } catch (er) {}
      if (!modulo) cargando = null;
      if (esPanel()) history.replaceState(null, '', location.pathname + location.search);
      aviso(t('pn_no_abre'));
    }
  } else if (modulo) modulo.cerrarPanel();
}
export function montarRutaPanel() {
  window.__panelMonstera = true;   // el pie ya no avisa de «próximamente»
  addEventListener('hashchange', revisar);
  revisar();
}
