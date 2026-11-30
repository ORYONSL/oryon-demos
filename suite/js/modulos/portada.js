/* Portada: arranca el cabello en movimiento (cabello.js) y, mientras bajas por la portada, pone --p (0 → 1):
   la foto se recoge en el arco del espejo, salen el marco dorado y las letras SUITE, y la melena se desliza.
   Solo se LEE el scroll (la página baja siempre a su ritmo). Con «reducir movimiento», nada de esto. */
import { $ } from '../nucleo/util.js?v=202611301914';
import { reducido } from '../nucleo/movimiento.js?v=202611301914';
import { montarCabello } from './cabello.js?v=202611301914';

export function montarPortada() {
  const portada = $('.portada');
  if (!portada) return;
  const cabello = montarCabello($('.cabello', portada), { boton: $('.pausa', portada) });
  if (reducido) return;
  let pend = false, ultimo = -1;
  const leer = () => {
    pend = false;
    const r = portada.getBoundingClientRect(), recorrido = Math.max(1, r.height - innerHeight);
    const p = Math.round(Math.min(1, Math.max(0, -r.top / recorrido)) * 1000) / 1000;
    if (p !== ultimo) { ultimo = p; portada.style.setProperty('--p', p); cabello?.salida(p); }
  };
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(leer); } }, { passive: true });
  addEventListener('resize', leer, { passive: true });
  leer();
}
