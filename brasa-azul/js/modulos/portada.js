/* Portada «la puerta del restaurante» + entrada (intro).
   Al bajar: las palabras se apartan como las hojas de una puerta, el arco crece hasta llenar la pantalla
   y la sala se ve a través de él (la foto no se agranda de más: el arco la «descubre»).
   La escena se queda fija un rato razonable (230vh) y deja seguir bajando siempre. */
import { NEGOCIO } from '../../config/negocio.js?v=202611241732';
import { t, aplicar } from '../nucleo/i18n.js?v=202611241732';
import { atardecer, clamp, $, $$ } from '../nucleo/util.js?v=202611241732';
import { reducido } from '../nucleo/movimiento.js?v=202611241732';
import { emblema, embaldosar } from './azulejo.js?v=202611241732';
import { icono } from './iconos.js?v=202611241732';

const suave = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

export function montarPortada() {
  const sec = $('#portada'), esc = $('.escenario', sec), arco = $('#arco'), vano = $('.vano', arco), img = $('img', arco);
  const izq = $('.pal.izq', sec), der = $('.pal.der', sec), seVan = $$('.se-va', sec), oscurece = $('.oscurece', sec);

  // Palabras partidas en letras (para su entrada) · aria-label en el h1 conserva el nombre
  [izq, der].forEach(p => { p.innerHTML = [...p.textContent].map(c => `<span class="l"><span>${c}</span></span>`).join(''); });

  // Atardecer real de hoy en la ubicación del negocio
  const sol = $('#atardecer');
  const pintarSol = () => { const { lat, lon, zona } = NEGOCIO.ubicacion; sol.innerHTML = icono('sol') + `<span>${t('atardecer', { h: atardecer(lat, lon, zona) })}</span>`; };
  pintarSol(); addEventListener('idioma', pintarSol);

  // Escala que necesita el arco para que su hueco cubra toda la pantalla
  let S = 4;
  const medir = () => {
    img.style.width = innerWidth + 'px'; img.style.height = innerHeight + 'px';
    const W = vano.offsetWidth, H = vano.offsetHeight, R = W / 2, vw = innerWidth / 2 + 2, vh = innerHeight / 2 + 2;
    const cabe = s => { if (vw > s * W / 2 || vh > s * H / 2) return false; const yc = s * (-H / 2 + R); if (-vh >= yc) return true; return vw * vw + (-vh - yc) * (-vh - yc) <= (s * R) * (s * R); };
    let s = 1; while (!cabe(s) && s < 40) s += .05;
    S = s * 1.06;
    pintar(ultimo);
  };
  let ultimo = 0, entrada = 1;
  const nav = document.getElementById('nav');
  const pintar = p => {
    ultimo = p;
    const e = suave(clamp(p / .86));
    const s = 1 + (S - 1) * e, zoom = 1.06 + .08 * e;
    arco.style.transform = `translate(-50%, -50%) scale(${s * entrada})`;
    img.style.transform = `translate(-50%, -50%) scale(${zoom / s})`;
    const ancho = innerWidth < 761 ? 0 : 1;
    izq.style.transform = `translate3d(${-e * 62 * ancho}vw, ${-e * 30 * (1 - ancho)}vh, 0)`;
    der.style.transform = `translate3d(${e * 62 * ancho}vw, ${-e * 30 * (1 - ancho)}vh, 0)`;
    const f = 1 - clamp(p / .28);
    seVan.forEach(el => { el.style.opacity = f; el.style.visibility = f < .01 ? 'hidden' : 'visible'; });
    izq.style.opacity = der.style.opacity = 1 - clamp((p - .1) / .4);
    oscurece.style.opacity = clamp((p - .84) / .16);
    if (nav) nav.classList.toggle('oscura-p', p > .9 && p < 1);
  };
  addEventListener('resize', medir);
  medir();

  const G = window.gsap, ST = window.ScrollTrigger;
  if (ST && !reducido) ST.create({ trigger: sec, start: 'top top', end: 'bottom bottom', onUpdate: s => pintar(s.progress), onRefresh: medir });
  else if (!reducido) addEventListener('scroll', () => pintar(clamp(scrollY / (sec.offsetHeight - innerHeight))), { passive: true });

  return {
    entrar() { // entrada de las letras, el arco y los textos (tras la intro)
      if (!G || reducido) return;
      G.fromTo($$('.pal .l > span', sec), { yPercent: 115 }, { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: .045 });
      const est = { k: .88 }; entrada = .88; pintar(ultimo);
      G.to(est, { k: 1, duration: 1.5, ease: 'expo.out', onUpdate() { entrada = est.k; pintar(ultimo); } });
      G.fromTo(arco, { opacity: 0 }, { opacity: 1, duration: .9, ease: 'power2.out', clearProps: 'opacity' });
      G.fromTo(img, { filter: 'brightness(.6) saturate(.6)' }, { filter: 'brightness(1) saturate(1)', duration: 1.8, ease: 'power2.out', clearProps: 'filter' });
      G.fromTo($$('.p-kicker, .bajo > *, .pie-portada, .umbral', sec), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: .08, delay: .35, clearProps: 'transform' });
    }
  };
}

/* Entrada: el emblema se dibuja, la pared se embaldosa y los azulejos se dan la vuelta para dejarte pasar.
   Se puede saltar (botón, tecla, rueda o dedo). La segunda vez en la misma sesión es más corta. */
export function intro(alAbrir) {
  const el = $('#intro');
  const params = new URLSearchParams(location.search);
  // Sin intro si se pide (?intro=0), con «reducir movimiento», sin GSAP, si se entra directo al panel del dueño (#panel)
  // o si la página ha tardado en cargar (conexión lenta): entonces se entra directa, sin hacer esperar más
  const lenta = performance.now() > 2500;
  if (!el || params.get('intro') === '0' || location.hash.startsWith('#panel') || reducido || !window.gsap || lenta) { el && el.remove(); alAbrir && alAbrir(); return; }
  el.style.animation = 'none';   // el JS toma el control: se anula el seguro de la CSS
  let vista = false; try { vista = sessionStorage.getItem('brasa-intro') === '1'; sessionStorage.setItem('brasa-intro', '1'); } catch (e) {}
  el.innerHTML = `<div class="intro-emb">${emblema({ trazar: true })}</div><button class="intro-saltar" type="button" data-t="saltar"></button>`;
  aplicar(el);
  const G = window.gsap;
  let hecho = false;
  const abrir = () => { if (hecho) return; hecho = true; quitar(); embaldosar({ modo: 'salir', duracion: .95, desde: 'center' }); el.remove(); alAbrir && alAbrir(); };
  const saltar = () => { tl.kill(); abrir(); };
  const eventos = ['wheel', 'touchstart', 'keydown'];
  const quitar = () => eventos.forEach(ev => removeEventListener(ev, saltar));
  eventos.forEach(ev => addEventListener(ev, saltar, { passive: true, once: true }));
  $('.intro-saltar', el).addEventListener('click', saltar);
  const tl = G.timeline();
  if (vista) { tl.to({}, { duration: .15 }).add(abrir); return; }
  tl.to($$('.tr', el), { strokeDashoffset: 0, duration: .85, ease: 'power2.inOut', stagger: .06 })
    .to($$('.rl', el), { opacity: 1, duration: .35, ease: 'power1.out' }, '-=.3')
    .to($('.intro-emb', el), { scale: .9, opacity: 0, duration: .32, ease: 'power2.in' }, '+=.25')
    .add(abrir);
}
