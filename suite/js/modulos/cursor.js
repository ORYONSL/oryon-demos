/* Microinteracciones (solo con ratón y sin «reducir movimiento»):
   - un aro dorado que sigue al ratón con suavidad y crece sobre lo que se puede pulsar o mirar;
   - botones «imán»: el botón se acerca un poco al ratón (se usa la propiedad translate, no transform). */
import { reducido, tactil } from '../nucleo/movimiento.js?v=202611301914';

export function montarCursor() {
  if (reducido || tactil || !matchMedia('(pointer: fine)').matches) return;
  const aro = document.createElement('div');
  aro.className = 'cursor'; aro.setAttribute('aria-hidden', 'true'); document.body.appendChild(aro);
  let x = -100, y = -100, ax = x, ay = y, raf = 0;
  const bucle = () => {
    ax += (x - ax) * .2; ay += (y - ay) * .2;
    aro.style.transform = `translate3d(${ax.toFixed(1)}px, ${ay.toFixed(1)}px, 0)`;
    raf = Math.abs(x - ax) + Math.abs(y - ay) > .4 ? requestAnimationFrame(bucle) : 0;
  };
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; x = e.clientX; y = e.clientY; aro.classList.add('on'); if (!raf) raf = requestAnimationFrame(bucle); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => aro.classList.remove('on'));
  document.addEventListener('pointerover', e => aro.classList.toggle('grande', !!e.target.closest('a, button, .trat, .gal')));

  document.querySelectorAll('.btn-rosa, .btn-borde, .pausa, .panel-cerrar').forEach(b => {
    b.classList.add('iman');
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${((e.clientX - r.left - r.width / 2) * .22).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * .3).toFixed(1)}px`;
    });
    b.addEventListener('pointerleave', () => { b.style.translate = ''; });
  });
}
