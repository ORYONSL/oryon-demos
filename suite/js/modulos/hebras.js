/* ============================================================================
   LAS HEBRAS · la melena de la portada se convierte en hilos de cobre, oro y rosa
   - Entran por la izquierda abiertas (como las puntas al vuelo), se juntan en un mechón en el centro,
     se hunden bajo el arco crema de «Tratamientos» y se vuelven a abrir a la derecha.
   - Se dibujan una vez al aparecer (CSS) y luego ondean SOLAS, siempre; el ratón las aparta.
     No dependen del scroll: bajar o no bajar no cambia nada.
   - Solo se animan mientras se ven. Con «reducir movimiento», quietas.
   ============================================================================ */
import { reducido, tactil } from '../nucleo/movimiento.js?v=202611301914';

const NS = 'http://www.w3.org/2000/svg';
const el = (n, a = {}) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
// Generador pseudoaleatorio con semilla: las hebras salen siempre iguales (no cambian al recargar)
const semilla = s => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

// Curva suave que pasa por todos los puntos (Catmull-Rom convertida a Bézier)
function trazo(p) {
  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
    d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)},${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)},${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)}`;
  }
  return d;
}

export function montarHebras() {
  const sec = document.querySelector('.hebras'), svg = sec?.querySelector('.hebras-svg');
  if (!svg) return;
  const movil = matchMedia('(max-width: 760px)').matches;
  const N = movil ? 14 : 24, PUNTOS = movil ? 18 : 28;
  const azar = semilla(7);

  // Degradados: cobre → oro → rosa (y uno más rosa), que se desvanecen en los extremos
  const defs = el('defs');
  const degradado = (id, paradas) => {
    const g = el('linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: 1000, y2: 0 });
    paradas.forEach(([o, c, a]) => g.appendChild(el('stop', { offset: o, 'stop-color': c, 'stop-opacity': a })));
    defs.appendChild(g); return g;
  };
  const grads = [
    degradado('hebra-oro', [[0, '#C27A4A', 0], [.1, '#C27A4A', 1], [.38, '#E2A866', 1], [.6, '#F1D9A0', 1], [.86, '#F5C5D5', 1], [1, '#F5C5D5', 0]]),
    degradado('hebra-rosa', [[0, '#D9437D', 0], [.12, '#D9437D', 1], [.45, '#F5C5D5', 1], [.75, '#F1D9A0', 1], [1, '#D4A747', 0]])
  ];
  const filtro = el('filter', { id: 'hebra-brillo', x: '-10%', y: '-50%', width: '120%', height: '200%' });
  filtro.appendChild(el('feGaussianBlur', { stdDeviation: 5 }));
  defs.appendChild(filtro);
  svg.appendChild(defs);

  // Cada hebra: dónde va dentro del mechón, cómo ondea, grosor, color y retraso al dibujarse
  const hebras = Array.from({ length: N }, (_, i) => {
    const brillo = i % 5 === 2;
    const h = {
      lado: (i / (N - 1)) * 2 - 1 + (azar() - .5) * .18,
      amp: .022 + azar() * .03, k: .9 + azar() * 1.1, vel: .35 + azar() * .4, fase: azar() * Math.PI * 2,
      ancho: brillo ? 9 : .8 + azar() * 2.2, opac: brillo ? .26 : .5 + azar() * .5
    };
    h.path = el('path', {
      class: 'hebra', pathLength: 1, stroke: `url(#${azar() < .7 ? 'hebra-oro' : 'hebra-rosa'})`,
      'stroke-width': h.ancho.toFixed(2), opacity: h.opac.toFixed(2), style: `--hd:${(.1 + azar() * .9).toFixed(2)}s`
    });
    if (brillo) h.path.setAttribute('filter', 'url(#hebra-brillo)');
    svg.appendChild(h.path);
    return h;
  });

  let W = 0, H = 0;
  const medir = () => {
    W = sec.clientWidth; H = sec.clientHeight;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    grads.forEach(g => g.setAttribute('x2', W));
  };

  // Ratón: aparta las hebras cercanas (con suavidad)
  let px = -1e4, py = -1e4, fuerza = 0, objetivo = 0;
  if (!tactil && !reducido) {
    sec.addEventListener('pointermove', e => { const r = sec.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; objetivo = 1; }, { passive: true });
    sec.addEventListener('pointerleave', () => { objetivo = 0; });
  }

  function dibujar(t) {
    fuerza += (objetivo - fuerza) * .06;
    const radio = Math.min(160, W * .14);
    for (const h of hebras) {
      const p = [];
      for (let j = 0; j < PUNTOS; j++) {
        const u = -.04 + 1.08 * j / (PUNTOS - 1), x = u * W;
        // El mechón: abierto a los lados, recogido en el centro (donde se hunde bajo el arco)
        const base = H * (.6 + .15 * Math.sin(Math.PI * Math.min(1, Math.max(0, u)) * .95));
        const abierto = H * (.15 - .12 * Math.exp(-(((u - .52) / .2) ** 2)));
        let y = base + abierto * h.lado
          + H * h.amp * Math.sin(2 * Math.PI * h.k * u - t * h.vel * 2 + h.fase) * (.55 + .45 * Math.abs(u - .52) * 2)
          + H * .012 * Math.sin(2 * Math.PI * 1.3 * u + t * .5 + h.fase * .5);
        if (fuerza > .01) {
          const dx = x - px, dy = y - py, d2 = dx * dx + dy * dy;
          y += Math.sign(dy || 1) * 70 * fuerza * Math.exp(-d2 / (2 * radio * radio));
        }
        p.push([x, y]);
      }
      h.path.setAttribute('d', trazo(p));
    }
  }

  medir(); dibujar(0);
  new ResizeObserver(() => { medir(); if (reducido) dibujar(0); }).observe(sec);

  // Se dibujan al aparecer; luego ondean mientras se ven
  let visible = false, raf = 0, t0 = performance.now();
  const bucle = ahora => { raf = 0; if (!visible || document.hidden) return; dibujar((ahora - t0) / 1000); raf = requestAnimationFrame(bucle); };
  const arrancar = () => { if (!raf && visible && !reducido && !document.hidden) raf = requestAnimationFrame(bucle); };
  // Se dibujan cuando la parte de arriba de la sección ya ha subido al 45 % de la pantalla (así se ven nacer)
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && e.boundingClientRect.top < innerHeight * .45) sec.classList.add('visto');
    arrancar();
  }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) }).observe(sec);
  document.addEventListener('visibilitychange', arrancar);
}
