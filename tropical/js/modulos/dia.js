/* ============================================================================
   UN DÍA EN MONSTERA · la web sigue al sol
   Según la hora real en La Patacona, la página toma la luz de la mañana, la tarde o la noche
   (data-momento en <html>) y marca con «Ahora» lo que toca en ese momento.
   Para probar otra hora: ?momento=manana | tarde | noche
   ============================================================================ */
import { NEGOCIO } from '../../config/negocio.js?v=202611261733';
import { $$ } from '../nucleo/util.js?v=202611261733';
import { ahoraEn, atardecer } from '../nucleo/util.js?v=202611261733';

const aMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };

export function momentoActual() {
  const pedido = new URLSearchParams(location.search).get('momento');
  if (['manana', 'tarde', 'noche'].includes(pedido)) return { momento: pedido, hayServicio: true };
  const { lat, lon, zona } = NEGOCIO.ubicacion, { dia, min } = ahoraEn(zona);
  const sol = aMin(atardecer(lat, lon, zona));
  const noche = min >= Math.min(18 * 60, sol - 20) || min < 5 * 60;
  const momento = noche ? 'noche' : min < 13 * 60 ? 'manana' : 'tarde';
  // ¿Hay servicio de eso hoy? (brunch solo sábado y domingo; los lunes, cerrado)
  const finde = dia === 0 || dia === 6;
  const hayServicio = dia !== 1 && (momento !== 'manana' || (finde && min >= 9 * 60 + 30));
  return { momento, hayServicio };
}

export function montarDia() {
  const pintar = () => {
    const { momento, hayServicio } = momentoActual();
    document.documentElement.dataset.momento = momento;
    $$('.momento').forEach(li => li.classList.toggle('es-ahora', hayServicio && li.dataset.momento === momento));
  };
  pintar(); setInterval(pintar, 60000);
  // Los textos de cada momento aparecen al llegar (y se quedan)
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -18% 0px' });
  $$('.momento').forEach(li => io.observe(li));
}
