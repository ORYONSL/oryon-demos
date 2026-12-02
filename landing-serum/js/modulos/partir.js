/* Títulos que entran palabra a palabra: cada palabra sube desde detrás de una máscara (css/secciones.css, .pl).
   En el HTML: data-partir (al aparecer en pantalla) o data-partir="carga" (nada más cargar, como la portada).
   Al cambiar de idioma, el texto se vuelve a partir (el título ya visto se queda visible). */
import { reducido } from '../nucleo/movimiento.js?v=202612021726';

function partir(el) {
  let i = 0;
  const recorrer = nodo => [...nodo.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const trozo = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(pal => {
        if (!pal) return;
        if (/^\s+$/.test(pal)) { trozo.appendChild(document.createTextNode(pal)); return; }
        const caja = document.createElement('span'), dentro = document.createElement('span');
        caja.className = 'pl'; dentro.textContent = pal; dentro.style.setProperty('--i', i++);
        caja.appendChild(dentro); trozo.appendChild(caja);
      });
      n.replaceWith(trozo);
    } else if (n.nodeType === 1 && !n.classList.contains('pl')) recorrer(n);
  });
  recorrer(el);
}

export function montarPartir() {
  const els = [...document.querySelectorAll('[data-partir]')];
  els.forEach(partir);
  addEventListener('idioma', () => els.forEach(partir));
  if (reducido) { els.forEach(el => el.classList.add('visto')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  els.forEach(el => {
    if (el.dataset.partir === 'carga') requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('visto')));
    else io.observe(el);
  });
}
