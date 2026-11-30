/* GALERÍA EDITORIAL · mosaico asimétrico de fotos (de tamaños distintos) que aparecen al llegar a ellas
   y se abren a pantalla completa en el visor (js/modulos/visor.js), con gestos y transición de cine.
   Las fotos y sus textos están en config/secciones.js (GALERIA). */
import { GALERIA } from '../../config/secciones.js?v=202611241732';
import { t } from '../nucleo/i18n.js?v=202611241732';
import { $, $$ } from '../nucleo/util.js?v=202611241732';
import { reducido } from '../nucleo/movimiento.js?v=202611241732';
import { tx } from './carta-util.js?v=202611241732';
import { icono } from './iconos.js?v=202611241732';
import { abrirVisor } from './visor.js?v=202611241732';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function montarGaleria() {
  const app = $('#galeria-app'); if (!app) return;
  function pintar() {
    app.innerHTML = `
      <ul class="ga">${GALERIA.map((g, k) => `
        <li class="ga-i ${g.forma}">
          <button type="button" class="ga-b" data-i="${k}" aria-label="${esc(t('ga_abrir', { t: tx(g.titulo) }))}">
            <img src="${g.mini}" alt="" width="760" height="${Math.round(760 * g.alto / g.ancho)}" loading="lazy" decoding="async" style="object-position:${g.foco}">
            <span class="ga-t"><span>${esc(tx(g.titulo))}</span>${icono('mas', { tam: 16 })}</span>
          </button>
        </li>`).join('')}</ul>
      <p class="ga-nota">${icono('imagen', { tam: 15 })}<span>${t('ga_nota')}</span></p>`;
    observar();
  }
  // Aparecen al entrar en pantalla, por tandas (sin animación si se pide reducir movimiento)
  function observar() {
    const items = $$('.ga-i', app);
    if (reducido || !('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('visto')); return; }
    let tanda = 0, reloj = 0;
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      en.target.style.setProperty('--d', tanda++);
      clearTimeout(reloj); reloj = setTimeout(() => { tanda = 0; }, 120);
      en.target.classList.add('visto');
    }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach(el => io.observe(el));
  }
  app.addEventListener('click', e => {
    const b = e.target.closest('.ga-b'); if (!b) return;
    abrirVisor({
      fotos: GALERIA.map(g => ({ src: g.src, mini: g.mini, alt: tx(g.alt), titulo: tx(g.titulo) })),
      indice: +b.dataset.i,
      miniatura: k => app.querySelector(`.ga-b[data-i="${k}"] img`),
      nota: t('ga_nota_corta')
    });
  });
  addEventListener('idioma', pintar);
  pintar();
}
