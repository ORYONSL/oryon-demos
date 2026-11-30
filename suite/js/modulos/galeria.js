/* Galería «La campaña» (fotos en config/servicios.js, composición en css/secciones.css):
   - cada foto se revela con una máscara al entrar en pantalla;
   - parallax en dos capas: la foto se mueve dentro de su marco y cada pieza va a su propia velocidad
     (solo se LEE el scroll y solo se calcula lo que se ve). Con «reducir movimiento», quieta. */
import { GALERIA } from '../../config/servicios.js?v=202611301914';
import { idiomaActual } from '../nucleo/i18n.js?v=202611301914';
import { reducido } from '../nucleo/movimiento.js?v=202611301914';

const VELOCIDAD = [0, -1, .8, -.5, 1, -.7];   // cuánto se adelanta o se retrasa cada pieza respecto a la página

export function montarGaleria() {
  const caja = document.querySelector('[data-galeria]');
  if (!caja) return;
  caja.innerHTML = GALERIA.map((g, i) => `
    <figure class="gal gal-${g.forma}">
      <div class="gal-marco"><div class="gal-par"><img src="assets/img/${g.foto}.webp" width="${g.tam[0]}" height="${g.tam[1]}" alt="" loading="lazy" decoding="async"></div></div>
      <figcaption><b>${String(i + 1).padStart(2, '0')}</b><span></span></figcaption>
    </figure>`).join('');
  const piezas = [...caja.children];
  const textos = () => piezas.forEach((f, i) => {
    const g = GALERIA[i], l = idiomaActual();
    f.querySelector('img').alt = g.alt[l] ?? g.alt.es;
    f.querySelector('figcaption span').textContent = g.pie[l] ?? g.pie.es;
  });
  textos();
  addEventListener('idioma', textos);

  if (reducido) { piezas.forEach(f => f.classList.add('visto')); return; }
  const aparecer = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); aparecer.unobserve(e.target); } }), { rootMargin: '0px 0px -14% 0px' });
  piezas.forEach(f => aparecer.observe(f));

  // Parallax: solo las piezas que se ven
  const vistas = new Set(), desfase = new Map();
  let pend = false;
  const pedir = () => { if (!pend) { pend = true; requestAnimationFrame(mover); } };
  function mover() {
    pend = false;
    const h = innerHeight, movil = innerWidth < 761;
    vistas.forEach(f => {
      const i = piezas.indexOf(f), r = f.getBoundingClientRect(), antes = desfase.get(f) || 0;
      const c = Math.max(-1, Math.min(1, ((r.top - antes) + r.height / 2 - h / 2) / h));   // -1 abajo … 1 arriba
      const d = movil ? 0 : Math.round(c * VELOCIDAD[i] * 46);
      if (d !== antes) { f.style.translate = `0 ${d}px`; desfase.set(f, d); }
      f.querySelector('.gal-par').style.setProperty('--par', `${(c * .075 * r.height).toFixed(1)}px`);
    });
  }
  const mirar = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vistas.add(e.target) : vistas.delete(e.target)); pedir(); }, { rootMargin: '15% 0px' });
  piezas.forEach(f => mirar.observe(f));
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir, { passive: true });
}
