/* DIÁLOGO · ventana encima de la página (formularios, textos legales…). Componente reutilizable.
   abrirDialogo({ titulo, contenido, clase }) → { cuerpo, cerrar }
   Mientras está abierta, la página de detrás no se mueve (es una ventana a pantalla completa en el móvil);
   se cierra con la X, con Esc o tocando fuera, y el foco vuelve a donde estaba. */
import { t } from '../nucleo/i18n.js?v=202611261733';
import { bloquear } from '../nucleo/movimiento.js?v=202611261733';
import { icono } from './iconos.js?v=202611261733';

let n = 0;
export function abrirDialogo({ titulo, contenido = '', clase = '', alCerrar } = {}) {
  const id = `dlg-${++n}`, origen = document.activeElement;
  const el = document.createElement('div');
  el.className = `dlg ${clase}`;
  el.innerHTML = `<div class="dlg-fondo"></div>
    <section class="dlg-hoja" role="dialog" aria-modal="true" aria-labelledby="${id}-t" tabindex="-1" data-lenis-prevent>
      <header class="dlg-cab"><h2 class="dlg-t" id="${id}-t"></h2><button type="button" class="dlg-x" aria-label="${t('cerrar')}">${icono('cerrar')}</button></header>
      <div class="dlg-cuerpo"></div>
    </section>`;
  el.querySelector('.dlg-t').textContent = titulo;
  const cuerpo = el.querySelector('.dlg-cuerpo');
  if (typeof contenido === 'string') cuerpo.innerHTML = contenido; else if (contenido) cuerpo.appendChild(contenido);
  document.body.appendChild(el);
  bloquear(true);
  requestAnimationFrame(() => el.classList.add('on'));
  const hoja = el.querySelector('.dlg-hoja');
  (cuerpo.querySelector('input, select, textarea, button') || el.querySelector('.dlg-x')).focus({ preventScroll: true });

  let cerrado = false;
  function cerrar() {
    if (cerrado) return; cerrado = true;
    el.classList.remove('on');
    removeEventListener('keydown', teclas, true);
    bloquear(false);
    setTimeout(() => el.remove(), 320);
    if (origen && document.contains(origen)) origen.focus({ preventScroll: true });
    alCerrar && alCerrar();
  }
  function teclas(e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cerrar(); return; }
    if (e.key !== 'Tab') return;
    const f = [...hoja.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex="0"]')].filter(x => x.offsetParent !== null);
    if (!f.length) return;
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  }
  addEventListener('keydown', teclas, true);
  el.querySelector('.dlg-x').addEventListener('click', cerrar);
  el.querySelector('.dlg-fondo').addEventListener('click', cerrar);
  return { cuerpo, cerrar, el };
}
