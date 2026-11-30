/* ============================================================================
   PORTADA · telón de hojas de la entrada, marco de hojas en capas y datos en directo
   (abierto o cerrado según el horario real y la hora real del atardecer en La Patacona)
   ============================================================================ */
import { NEGOCIO } from '../../config/negocio.js?v=202611261733';
import { t, locale } from '../nucleo/i18n.js?v=202611261733';
import { $, estadoHorario, atardecer, ahoraEn, nombreDia } from '../nucleo/util.js?v=202611261733';
import { reducido, tactil } from '../nucleo/movimiento.js?v=202611261733';
import { monstera, palmera, platanera, emblema } from './hojas.js?v=202611261733';

const aMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };

/* ---------- Entrada: el telón de hojas va escrito en index.html y se abre SOLO con CSS (como mucho 2,1 s).
   Aquí solo se añade la forma de saltarlo: el botón «Saltar», rodar la rueda, tocar la pantalla o pulsar una tecla. ---------- */
export function entrada() {
  const telon = $('#telon');
  document.body.classList.add('listo');
  if (!telon || document.documentElement.classList.contains('sin-telon')) return;
  const queda = 2200 - performance.now();
  if (queda <= 0) { telon.classList.add('fuera'); return; }      // el código ha llegado tarde: el telón ya se fue solo
  const eventos = ['wheel', 'touchstart', 'keydown'];
  const quitar = () => eventos.forEach(ev => removeEventListener(ev, abrir));
  function abrir() { telon.classList.add('abierto'); quitar(); setTimeout(() => telon.classList.add('fuera'), 400); }
  eventos.forEach(ev => addEventListener(ev, abrir, { passive: true, once: true }));
  const saltar = telon.querySelector('.saltar-telon');
  if (saltar) { saltar.tabIndex = 0; saltar.addEventListener('click', abrir); }
  setTimeout(() => { quitar(); telon.classList.add('fuera'); }, queda);
}

export function montarPortada() {
  const portada = $('#portada');
  $('#nav-emblema').innerHTML = emblema({ tam: 42 });
  const pe = $('#pie-emblema'); if (pe) pe.innerHTML = emblema({ tam: 56 });

  /* Marco de hojas en capas: se apartan un poco al mover el ratón y se abren hacia los lados al bajar.
     Solo se LEE la posición del ratón y del scroll: nada se bloquea. */
  const movil = innerWidth < 760;
  const capas = [
    [monstera({ color: '#2F7D4F' }), 'left:-9vw;top:-10vh;width:max(30vw,230px)', -20, 1, -1],
    [palmera({ color: '#A7D36F' }), 'right:-10vw;top:-14vh;width:max(38vw,280px)', 196, .7, 1],
    [platanera({ color: '#24603D' }), 'right:-14vw;bottom:-8vh;width:max(40vw,300px)', -168, 1.4, 1],
    ...(movil ? [] : [[monstera({ color: '#14513C', tallo: false }), 'left:-5vw;bottom:-22vh;width:22vw', 14, 1.2, -1]])
  ];
  const caja = $('#portada-hojas');
  caja.innerHTML = capas.map(([svg, pos, g]) => `<div class="capa" style="${pos};rotate:${g}deg">${svg}</div>`).join('');
  const els = [...caja.children];
  let mx = 0, my = 0, apertura = 0, pend = false;
  const pintar = () => { pend = false; els.forEach((el, i) => { const [, , , prof, lado] = capas[i]; el.style.transform = `translate3d(${(mx * -24 * prof + lado * apertura * 160 * prof).toFixed(1)}px, ${(my * -14 * prof - apertura * 40 * prof).toFixed(1)}px, 0)`; }); };
  const pedir = () => { if (!pend) { pend = true; requestAnimationFrame(pintar); } };
  if (!reducido) {
    if (!tactil) portada.addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; pedir(); });
    addEventListener('scroll', () => { const a = Math.min(1, scrollY / innerHeight); if (Math.abs(a - apertura) > .002) { apertura = a; pedir(); } }, { passive: true });
  }

  pintarDatos();
  setInterval(pintarDatos, 60000);
  addEventListener('idioma', pintarDatos);
}

/* Abierto o cerrado (horario real) y atardecer de hoy con su cuenta atrás */
export function pintarDatos() {
  const { horario, ubicacion: u } = NEGOCIO;
  const e = estadoHorario(horario, u.zona);
  let txt;
  if (e.abierto) txt = t('abierto_cierra', { h: e.cierra });
  else if (e.abre) txt = e.abre.dentro === 0 ? t('cerrado_hoy', { h: e.abre.hora }) : e.abre.dentro === 1 ? t('cerrado_manana', { h: e.abre.hora }) : t('cerrado_dia', { d: nombreDia(e.abre.dia, locale()), h: e.abre.hora });
  ['#estado-nav', '#estado-portada'].forEach(s => { const el = $(s); if (!el) return; el.classList.toggle('cerrado', !e.abierto); el.innerHTML = `<i></i>${txt}`; });

  const hoy = atardecer(u.lat, u.lon, u.zona), { min } = ahoraEn(u.zona), falta = aMin(hoy) - min;
  const sol = $('#sol'); if (!sol) return;
  const icono = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 18h18M6 18a6 6 0 0 1 12 0M12 6v2M4.9 9.9l1.4 1.4M19.1 9.9l-1.4 1.4"/></svg>';
  if (falta > 0) {
    const h = Math.floor(falta / 60), m = falta % 60;
    sol.innerHTML = `${icono}<span>${t('sunset_hoy', { h: `<b>${hoy}</b>` })} · ${t('sunset_falta', { t: h ? `${h} h ${m} min` : `${m} min` })}</span>`;
  } else {
    const manana = atardecer(u.lat, u.lon, u.zona, new Date(Date.now() + 864e5));
    sol.innerHTML = `${icono}<span>${t('sunset_pasado', { h: `<b>${manana}</b>` })}</span>`;
  }
}
