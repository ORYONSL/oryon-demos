/* Movimiento: scroll suave (Lenis, solo con la rueda del ratón) y apariciones al entrar en pantalla.
   Regla de oro: el scroll es sagrado. Nada aquí lo bloquea, lo frena ni lo convierte en otra cosa.
   Si Lenis no carga, la página sigue con el scroll nativo. Sin GSAP: lo que aparece lo mueve el CSS. */
export const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const tactil = matchMedia('(pointer: coarse)').matches;
export let lenis = null;
let bloqueos = 0;

export function iniciarScroll() {
  if (!reducido && !tactil && window.Lenis) {
    lenis = new window.Lenis({ lerp: .1, smoothWheel: true, gestureOrientation: 'vertical' });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
  }
  document.documentElement.classList.toggle('movimiento-reducido', reducido);
}

/* Ir a una sección (enlaces internos) */
export function irA(destino, { desfase = 0, duracion = 1.6 } = {}) {
  const el = typeof destino === 'string' ? document.querySelector(destino) : destino;
  if (!el) return;
  const y = el.getBoundingClientRect().top + scrollY + desfase;
  if (lenis) lenis.scrollTo(y, { duration: duracion });
  else scrollTo({ top: y, behavior: reducido ? 'auto' : 'smooth' });
  // El foco va al destino (teclado y lectores de pantalla)
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}
export function enlacesInternos(raiz = document) {
  raiz.querySelectorAll('a[href^="#"]:not([data-libre])').forEach(a => {
    if (a.__ir) return; a.__ir = true;
    a.addEventListener('click', e => { const h = a.getAttribute('href'); if (h.length < 2 || !document.querySelector(h)) return; e.preventDefault(); irA(h); history.replaceState(null, '', h); });
  });
}

/* Bloqueo temporal SOLO para ventanas a pantalla completa (menú del móvil). Se suelta al cerrar. */
export function bloquear(si) {
  bloqueos = Math.max(0, bloqueos + (si ? 1 : -1));
  const on = bloqueos > 0;
  document.documentElement.classList.toggle('bloqueado', on);
  if (lenis) on ? lenis.stop() : lenis.start();
}

/* Apariciones (.rv): al entrar en pantalla se les pone .visto y el CSS hace el resto. */
export function revelar(sel = '.rv') {
  const els = [...document.querySelectorAll(sel)].filter(el => !el.__rv);
  els.forEach(el => el.__rv = true);
  if (reducido || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('visto')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  els.forEach(el => io.observe(el));
}
