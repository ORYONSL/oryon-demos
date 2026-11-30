/* VISOR A PANTALLA COMPLETA · para la galería (componente reutilizable).
   abrirVisor({ fotos: [{ src, mini, alt, titulo }], indice, miniatura: i => elemento, nota })
   - Se abre creciendo desde la miniatura, como un plano de cine que se acerca, y al cerrar vuelve a ella.
   - Pasar de foto: flechas, teclado (← →), deslizar el dedo o arrastrar con el ratón. Deslizar hacia abajo cierra.
   - Mientras está abierto, la página de detrás no se mueve (es una ventana a pantalla completa). */
import { t } from '../nucleo/i18n.js?v=202611261733';
import { bloquear, reducido } from '../nucleo/movimiento.js?v=202611261733';
import { icono } from './iconos.js?v=202611261733';

const SUAVE = 'cubic-bezier(.2,.7,.2,1)';

export function abrirVisor({ fotos, indice = 0, miniatura = () => null, nota = '' }) {
  const origen = document.activeElement, n = fotos.length;
  let i = indice, cerrado = false, ocupado = false;
  const el = document.createElement('div');
  el.className = 'visor';
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', t('ga_visor'));
  el.innerHTML = `
    <div class="vi-fondo"></div>
    <figure class="vi-escena">
      <div class="vi-marco"><img class="vi-img" alt="" draggable="false"></div>
      <figcaption class="vi-pie"><span class="vi-num"></span><b class="vi-tit"></b>${nota ? `<small>${nota}</small>` : ''}</figcaption>
    </figure>
    <button type="button" class="vi-x" aria-label="${t('cerrar')}">${icono('cerrar')}</button>
    <button type="button" class="vi-flecha vi-ant" aria-label="${t('ga_anterior')}">${icono('flecha')}</button>
    <button type="button" class="vi-flecha vi-sig" aria-label="${t('ga_siguiente')}">${icono('flecha')}</button>
    <p class="vi-ayuda" aria-hidden="true">${t('ga_ayuda')}</p>
    <p class="sr vi-vivo" aria-live="polite"></p>`;
  document.body.appendChild(el);
  bloquear(true);
  const img = el.querySelector('.vi-img'), fondo = el.querySelector('.vi-fondo'), escena = el.querySelector('.vi-escena');

  // Pone la foto: primero la pequeña (ya está en la caché), luego la grande en cuanto llega
  function poner(k) {
    const f = fotos[k];
    img.src = f.mini; img.alt = f.alt;
    el.querySelector('.vi-num').textContent = `${k + 1} / ${n}`;
    el.querySelector('.vi-tit').textContent = f.titulo;
    el.querySelector('.vi-vivo').textContent = `${k + 1} / ${n}: ${f.titulo}`;
    const grande = new Image(); grande.src = f.src;
    grande.decode().then(() => { if (i === k && !cerrado) img.src = f.src; }).catch(() => {});
    [k + 1, k - 1].forEach(j => { const p = new Image(); p.src = fotos[(j + n) % n].src; });   // las vecinas, ya cargadas
  }

  // Transición «de la miniatura a la pantalla»: misma foto, recortada como la miniatura, que crece hasta verse entera
  function desdeMiniatura(m, inverso = false) {
    if (!m || reducido || !img.animate) return null;
    const a = m.getBoundingClientRect(), b = img.getBoundingClientRect();
    if (!a.width || !b.width || a.bottom < 0 || a.top > innerHeight) return null;
    const s = Math.max(a.width / b.width, a.height / b.height);
    const ix = Math.max(0, (b.width - a.width / s) / 2), iy = Math.max(0, (b.height - a.height / s) / 2);
    const tx = a.left + a.width / 2 - (b.left + b.width / 2), ty = a.top + a.height / 2 - (b.top + b.height / 2);
    const desde = { transform: `translate(${tx}px, ${ty}px) scale(${s})`, clipPath: `inset(${iy}px ${ix}px round ${18 / s}px)` };
    const hasta = { transform: 'none', clipPath: 'inset(0px 0px round 0px)' };
    return img.animate(inverso ? [hasta, desde] : [desde, hasta], { duration: inverso ? 520 : 700, easing: SUAVE, fill: 'both' });
  }

  poner(i);
  const entrar = () => {
    el.classList.add('on');
    const anim = desdeMiniatura(miniatura(i));
    if (anim) anim.onfinish = () => anim.cancel();
    el.querySelector('.vi-sig').focus({ preventScroll: true });
  };
  img.complete ? requestAnimationFrame(entrar) : img.addEventListener('load', () => requestAnimationFrame(entrar), { once: true });

  // Pasar de foto: sale hacia un lado y entra la siguiente por el otro
  async function ir(dir) {
    if (ocupado || n < 2) return;
    ocupado = true;
    const sale = !reducido && img.animate ? img.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-60 * dir}px) scale(.98)` }], { duration: 220, easing: 'ease-in', fill: 'forwards' }) : null;
    if (sale) await sale.finished.catch(() => {});
    i = (i + dir + n) % n; poner(i);
    try { await img.decode(); } catch (e) {}
    if (sale) sale.cancel();
    if (!reducido && img.animate) await img.animate([{ opacity: 0, transform: `translateX(${60 * dir}px) scale(1.02)` }, { opacity: 1, transform: 'none' }], { duration: 420, easing: SUAVE }).finished.catch(() => {});
    ocupado = false;
  }

  async function cerrar() {
    if (cerrado) return; cerrado = true;
    removeEventListener('keydown', teclas, true);
    el.classList.remove('on'); el.classList.add('saliendo');
    const m = miniatura(i), anim = desdeMiniatura(m, true);
    if (anim) await anim.finished.catch(() => {}); else await new Promise(r => setTimeout(r, reducido ? 0 : 260));
    el.remove();
    bloquear(false);
    const foco = (m && m.closest('button, a, [tabindex]')) || origen;   // el foco vuelve a la miniatura de la foto vista
    if (foco && document.contains(foco)) foco.focus({ preventScroll: true });
  }

  function teclas(e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cerrar(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); ir(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); ir(-1); }
    else if (e.key === 'Tab') {   // el foco no sale del visor
      const f = [...el.querySelectorAll('button')]; const k = f.indexOf(document.activeElement);
      if (e.shiftKey && k <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && k === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  }
  addEventListener('keydown', teclas, true);
  el.querySelector('.vi-x').addEventListener('click', cerrar);
  el.querySelector('.vi-ant').addEventListener('click', () => ir(-1));
  el.querySelector('.vi-sig').addEventListener('click', () => ir(1));

  // Gestos: arrastrar de lado pasa de foto; hacia abajo, cierra. Un toque fuera de la foto también cierra.
  let x0 = 0, y0 = 0, dx = 0, dy = 0, arrastrando = false, movido = false;
  escena.addEventListener('pointerdown', e => { if (e.button !== 0 || ocupado) return; arrastrando = true; movido = false; x0 = e.clientX; y0 = e.clientY; dx = dy = 0; escena.setPointerCapture(e.pointerId); });
  escena.addEventListener('pointermove', e => {
    if (!arrastrando) return;
    dx = e.clientX - x0; dy = e.clientY - y0;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) movido = true;
    if (!movido) return;
    const abajo = dy > 0 && Math.abs(dy) > Math.abs(dx);
    img.style.transform = abajo ? `translateY(${dy * .6}px) scale(${1 - Math.min(.12, dy / 2000)})` : `translateX(${dx * .9}px)`;
    fondo.style.opacity = abajo ? String(Math.max(.35, 1 - dy / 500)) : '';
  });
  const soltar = e => {
    if (!arrastrando) return; arrastrando = false;
    const abajo = dy > 0 && Math.abs(dy) > Math.abs(dx);
    img.style.transform = ''; fondo.style.opacity = '';
    if (!movido) { if (e.type === 'pointerup' && !e.target.closest('.vi-img')) cerrar(); return; }
    if (abajo && dy > 90) cerrar();
    else if (!abajo && Math.abs(dx) > 60) ir(dx < 0 ? 1 : -1);
  };
  escena.addEventListener('pointerup', soltar);
  escena.addEventListener('pointercancel', soltar);
  fondo.addEventListener('click', cerrar);
  return { cerrar };
}
