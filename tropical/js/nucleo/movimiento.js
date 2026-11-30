/* Movimiento: scroll suave (Lenis, solo vertical), GSAP + ScrollTrigger y apariciones.
   Regla de oro: el scroll es sagrado. Nada aquí bloquea ni convierte el scroll vertical en horizontal.
   Si falla GSAP o Lenis, la página sigue funcionando con el scroll nativo. */
export const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const tactil = matchMedia('(pointer: coarse)').matches;
export let lenis = null;
let bloqueos = 0;

export function iniciarScroll() {
  const G = window.gsap, ST = window.ScrollTrigger;
  if (G && ST) G.registerPlugin(ST);
  else document.documentElement.classList.add('sin-gsap');
  if (!reducido && window.Lenis) {
    // Lenis solo suaviza la rueda del ratón. En el móvil se usa el scroll nativo del teléfono.
    lenis = new window.Lenis({ lerp: .1, smoothWheel: true, gestureOrientation: 'vertical' });
    if (G && ST) { lenis.on('scroll', ST.update); G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  document.documentElement.classList.toggle('movimiento-reducido', reducido);
}

/* Ir a una sección (enlaces internos) */
export function irA(destino, { desfase = 0, duracion = 1.6, alLlegar } = {}) {
  const el = typeof destino === 'string' ? document.querySelector(destino) : destino;
  if (!el) return;
  const y = el.getBoundingClientRect().top + scrollY + desfase;
  if (lenis) lenis.scrollTo(y, { duration: duracion, onComplete: alLlegar });
  else { scrollTo({ top: y, behavior: reducido ? 'auto' : 'smooth' }); if (alLlegar) setTimeout(alLlegar, reducido ? 30 : 800); }
}
export function enlacesInternos(raiz = document) {
  raiz.querySelectorAll('a[href^="#"]:not([data-libre])').forEach(a => {
    if (a.__ir) return; a.__ir = true;
    a.addEventListener('click', e => { const h = a.getAttribute('href'); if (h.length < 2 || !document.querySelector(h)) return; e.preventDefault(); irA(h); history.replaceState(null, '', h); });
  });
}

/* Bloqueo temporal SOLO para ventanas a pantalla completa (visor, menú). Se suelta al cerrar. */
export function bloquear(si) {
  bloqueos = Math.max(0, bloqueos + (si ? 1 : -1));
  const on = bloqueos > 0;
  document.documentElement.classList.toggle('bloqueado', on);
  if (lenis) on ? lenis.stop() : lenis.start();
}

/* Apariciones al entrar en pantalla (.rv). Sin GSAP o con movimiento reducido, todo visible. */
export function revelar(sel = '.rv') {
  const els = [...document.querySelectorAll(sel)].filter(el => !el.__rv);
  els.forEach(el => el.__rv = true);
  if (reducido || !window.gsap || !window.ScrollTrigger) { els.forEach(el => el.classList.add('visto')); return; }
  window.ScrollTrigger.batch(els, { start: 'top 88%', once: true, onEnter: b => window.gsap.to(b, { opacity: 1, y: 0, duration: 1, stagger: .08, ease: 'power3.out', onStart() { b.forEach(el => el.classList.add('visto')); } }) });
}

/* Cursor de azulejo (solo ordenador, solo si no se pide reducir movimiento) */
export function iniciarCursor() {
  if (tactil || reducido) return;
  const c = document.createElement('div'); c.className = 'cursor'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, vis = false;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; if (!vis) { vis = true; c.classList.add('on'); } }, { passive: true });
  document.addEventListener('pointerleave', () => { vis = false; c.classList.remove('on'); });
  document.addEventListener('pointerover', e => c.classList.toggle('grande', !!e.target.closest('a,button,[role=button],input,select,textarea,label,summary')));
  (function bucle() { cx += (x - cx) * .2; cy += (y - cy) * .2; c.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(bucle); })();
}
