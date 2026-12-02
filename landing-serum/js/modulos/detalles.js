/* Detalles que reaccionan al visitante:
   - antes y después: la línea sigue al dedo, al ratón o a las flechas del teclado (es un control deslizante);
   - cifras que suben al aparecer (30 s, 60 días, 230 °C);
   - el frasco de la portada: parallax suave al bajar y una ligera inclinación con el ratón.
   Con «reducir movimiento», las cifras salen ya puestas y el frasco no se mueve. */
import { reducido, tactil } from '../nucleo/movimiento.js?v=202612021726';

export function montarComparar() {
  document.querySelectorAll('.co-caja').forEach(caja => {
    const rango = caja.querySelector('.co-rango');
    const poner = () => caja.style.setProperty('--pos', rango.value + '%');
    rango.addEventListener('input', poner); poner();
  });
}

export function montarContadores() {
  const els = [...document.querySelectorAll('[data-contar]')];
  if (reducido) return;
  els.forEach(el => { el.textContent = '0'; });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const el = e.target, fin = +el.dataset.contar, t0 = performance.now(), dur = 1400;
    const paso = ahora => { const p = Math.min(1, (ahora - t0) / dur), v = Math.round(fin * (1 - Math.pow(1 - p, 3))); el.textContent = v; if (p < 1) requestAnimationFrame(paso); };
    requestAnimationFrame(paso);
  }), { threshold: .6 });
  els.forEach(el => io.observe(el));
}

export function montarProducto() {
  const foto = document.querySelector('.po-foto'), arco = foto?.querySelector('.po-arco');
  if (!foto || reducido) return;
  let visible = true, pend = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(foto);
  const leer = () => { pend = false; if (visible) arco.style.setProperty('--par', `${Math.min(60, scrollY * .12).toFixed(1)}px`); };
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(leer); } }, { passive: true });
  if (tactil) return;
  const portada = foto.closest('section');
  portada.addEventListener('pointermove', e => {
    const r = portada.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    foto.style.transform = `perspective(1200px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 4).toFixed(2)}deg)`;
  }, { passive: true });
  portada.addEventListener('pointerleave', () => { foto.style.transform = ''; });
  foto.style.transition = 'transform .8s cubic-bezier(.2,.8,.2,1)';
}
