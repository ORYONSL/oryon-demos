/* ============================================================================
   VÍDEOS DE FONDO que se reproducen solos (bucles de herramientas/preparar-videos.py)
   <div data-video="portada" data-foco="55% 50%" [data-prioridad]> … </div>
   - Primero se ve el póster (primer fotograma); el vídeo aparece encima cuando de verdad se reproduce.
   - Solo se reproduce lo que se ve; fuera de la pantalla se para, y lejos se suelta (memoria libre).
   - Nunca depende del scroll: el scroll solo decide qué está a la vista.
   - Ahorro de datos, ?video=0 o «reducir movimiento»: póster quieto (o con un movimiento muy suave).
   - Si el navegador no deja reproducir solo, póster con movimiento suave y se intenta al primer toque.
   ============================================================================ */
import { reducido, tactil } from '../nucleo/movimiento.js?v=202611261733';

const movil = matchMedia('(max-width: 760px)').matches;   // igual que la «media» del precargado del póster en index.html
const red = navigator.connection || {};
export const sinVideo = !!red.saveData || /(^|-)2g$/.test(red.effectiveType || '') || new URLSearchParams(location.search).get('video') === '0';

export function fondosVideo(raiz = document) {
  const caps = [...raiz.querySelectorAll('[data-video]')];
  caps.forEach(el => {
    const nombre = el.dataset.video, suf = movil ? '-movil' : '';
    el.classList.add('fv');
    if (el.dataset.foco && !movil) el.style.setProperty('--foco', el.dataset.foco);
    const img = new Image();
    img.alt = ''; img.decoding = 'async'; img.className = 'fv-poster';
    if (el.dataset.prioridad !== undefined) img.fetchPriority = 'high'; else img.loading = 'lazy';
    img.src = `assets/video/${nombre}${suf}.webp`;
    el.prepend(img);
    if (sinVideo || reducido) { el.classList.add('quieta'); return; }
    el.__fv = { nombre, suf, img, video: null, visible: false, error: false };
  });

  const cargar = el => {
    const s = el.__fv; if (!s || s.video || s.error) return;
    const v = document.createElement('video');
    v.muted = v.defaultMuted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.disablePictureInPicture = true;
    ['muted', 'loop', 'playsinline'].forEach(a => v.setAttribute(a, ''));
    v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.className = 'fv-video';
    v.addEventListener('playing', () => { el.classList.add('con-video'); el.classList.remove('quieta'); });
    v.addEventListener('pause', () => { if (s.propia) { s.propia = false; return; } setTimeout(() => seguir(el), 300); });
    v.addEventListener('error', () => { s.error = true; el.classList.add('quieta'); soltar(el); });
    v.src = `assets/video/${s.nombre}${s.suf}.mp4`;
    s.img.after(v); s.video = v;
  };
  const jugar = el => {
    const s = el.__fv; if (!s || s.error) return;
    cargar(el);
    const p = s.video.play();
    if (p && p.catch) p.catch(() => { if (s.video && s.video.paused) el.classList.add('quieta'); });
  };
  const parar = el => { const s = el.__fv; if (s && s.video && !s.video.paused) { s.propia = true; s.video.pause(); } };
  const soltar = el => {
    const s = el.__fv; if (!s || !s.video) return;
    s.propia = true; const v = s.video; s.video = null;
    try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {}
    v.remove(); el.classList.remove('con-video');
  };
  const seguir = el => { const s = el.__fv; if (s && s.visible && !document.hidden && s.video && s.video.paused) jugar(el); };

  const cerca = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? cargar(e.target) : soltar(e.target)), { rootMargin: '90% 0px' });
  const vista = new IntersectionObserver(es => es.forEach(e => {
    const s = e.target.__fv; s.visible = e.isIntersecting;
    if (e.isIntersecting && !document.hidden) jugar(e.target); else parar(e.target);
  }), { threshold: .12 });
  const vivos = caps.filter(el => el.__fv);
  vivos.forEach(el => { cerca.observe(el); vista.observe(el); });
  document.addEventListener('visibilitychange', () => vivos.forEach(el => document.hidden ? parar(el) : seguir(el)));
  ['pointerdown', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, () => vivos.forEach(seguir), { passive: true }));
  setInterval(() => vivos.forEach(seguir), 2000);   // si el navegador lo ha parado por su cuenta, vuelve a sonar
}
