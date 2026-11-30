/* Navegación: marca, índice de escenas, estado «abierto ahora», idiomas, botón Reservar,
   menú del móvil y barra inferior de reserva. Todo se construye desde la configuración. */
import { NEGOCIO } from '../../config/negocio.js?v=202611241732';
import { t, aplicar, cambiar, idiomaActual, IDIOMAS, locale } from '../nucleo/i18n.js?v=202611241732';
import { estadoHorario, nombreDia, $, $$ } from '../nucleo/util.js?v=202611241732';
import { bloquear, enlacesInternos } from '../nucleo/movimiento.js?v=202611241732';
import { emblema } from './azulejo.js?v=202611241732';
import { icono } from './iconos.js?v=202611241732';

export const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

export function textoEstado() {
  const e = estadoHorario(NEGOCIO.horario, NEGOCIO.ubicacion.zona);
  if (e.abierto) return { abierto: true, texto: `${t('abierto')} · ${t('cierra', { h: e.cierra })}` };
  if (!e.abre) return { abierto: false, texto: t('cerrado') };
  const { dentro, hora: h, dia } = e.abre;
  const sub = dentro === 0 ? t('abre_hoy', { h }) : dentro === 1 ? t('abre_manana', { h }) : t('abre_dia', { d: nombreDia(dia, locale()), h });
  return { abierto: false, texto: `${t('cerrado')} · ${sub}` };
}
const botonesIdioma = () => IDIOMAS.map(l => `<button type="button" data-l="${l}" aria-pressed="${l === idiomaActual()}">${l.toUpperCase()}</button>`).join('');

export function montarNavegacion({ indice = true } = {}) {
  const nav = $('#nav');
  nav.innerHTML = `
    <a class="marca" href="#portada" data-t-attr="aria-label:ir_inicio"><span class="emb">${emblema()}</span><span><b>${NEGOCIO.nombre}</b><small data-t="kicker"></small></span></a>
    ${indice ? `<nav class="indice" data-t-attr="aria-label:escenas"><ol>${NEGOCIO.escenas.map((e, i) => `<li><a href="#escena-${e.id}" data-escena="${e.id}"><i>${ROMANOS[i]}</i><span data-t="e_${e.id}"></span></a></li>`).join('')}</ol></nav>` : ''}
    <div class="nav-d">
      <p class="estado" role="status"><i></i><span></span></p>
      <div class="idiomas" role="group" data-t-attr="aria-label:idioma">${botonesIdioma()}</div>
      <a class="btn pequeno" href="#reservas"><span data-t="reservar"></span></a>
      <button class="btn-menu" type="button" aria-expanded="false" aria-controls="menuMovil" data-t-attr="aria-label:menu">${icono('menu')}</button>
    </div>`;

  const menu = document.createElement('div');
  menu.id = 'menuMovil'; menu.className = 'menu-movil'; menu.hidden = true; menu.setAttribute('role', 'dialog'); menu.setAttribute('aria-modal', 'true');
  menu.innerHTML = `<div class="mm-in">
      <button class="mm-x" type="button" data-t-attr="aria-label:cerrar">${icono('cerrar')}</button>
      <p class="mm-k" data-t="escenas"></p>
      <ol class="mm-esc">${NEGOCIO.escenas.map((e, i) => `<li><a href="#escena-${e.id}"><i>${ROMANOS[i]}</i><span data-t="e_${e.id}"></span></a></li>`).join('')}</ol>
      <div class="mm-links"><a href="#carta" data-t="nav_carta"></a><a href="#resenas" data-t="nav_resenas"></a><a href="#reservas" data-t="nav_reservas"></a></div>
      <div class="mm-pie"><p class="estado" role="status"><i></i><span></span></p><div class="idiomas oscuro" role="group" data-t-attr="aria-label:idioma">${botonesIdioma()}</div>
      <a class="btn claro" href="#reservas"><span data-t="reservar_mesa"></span>${icono('flecha')}</a></div>
    </div>`;
  document.body.appendChild(menu);

  const barra = document.createElement('div');
  barra.className = 'barra-movil';
  barra.innerHTML = `<a class="btn" href="#reservas">${icono('calendario')}<span data-t="reservar_mesa"></span></a>`;
  document.body.appendChild(barra);

  aplicar(nav); aplicar(menu); aplicar(barra);
  enlacesInternos(document);

  // Idiomas
  document.addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) cambiar(b.dataset.l); });
  const pintarIdioma = () => $$('[data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === idiomaActual()));
  // Estado «abierto ahora»
  const pintarEstado = () => { const s = textoEstado(); $$('.estado').forEach(el => { el.classList.toggle('cerrado', !s.abierto); el.querySelector('span').textContent = s.texto; }); };
  addEventListener('idioma', () => { pintarIdioma(); pintarEstado(); });
  pintarEstado(); setInterval(pintarEstado, 60000);

  // Menú móvil
  const boton = $('.btn-menu', nav), abrir = si => { menu.hidden = !si; boton.setAttribute('aria-expanded', si); bloquear(si); if (si) $('.mm-x', menu).focus(); else boton.focus(); };
  boton.addEventListener('click', () => abrir(true));
  $('.mm-x', menu).addEventListener('click', () => abrir(false));
  menu.addEventListener('click', e => { if (e.target.closest('a')) abrir(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) abrir(false); });

  // Barra compacta, color sobre fondos oscuros y barra inferior del móvil
  const oscuros = $$('[data-tema=oscuro]');
  const enReservas = () => { const r = $('#reservas'); if (!r) return false; const b = r.getBoundingClientRect(); return b.top < innerHeight * .8 && b.bottom > 0; };
  const alScroll = () => {
    nav.classList.toggle('compacta', scrollY > innerHeight * .9);
    const y = 40; nav.classList.toggle('sobre-oscuro', oscuros.some(s => { const b = s.getBoundingClientRect(); return b.top <= y && b.bottom > y; }));
    barra.classList.toggle('on', scrollY > innerHeight * 1.1 && !enReservas());
  };
  addEventListener('scroll', alScroll, { passive: true }); alScroll();

  // Escena activa en el índice: la primera que cruza el centro de la pantalla. Fuera de las escenas, ninguna.
  const enlaces = $$('.indice a', nav);
  if (enlaces.length && 'IntersectionObserver' in window) {
    const vistas = new Set(), orden = NEGOCIO.escenas.map(e => `escena-${e.id}`);
    const io = new IntersectionObserver(es => {
      es.forEach(en => en.isIntersecting ? vistas.add(en.target.id) : vistas.delete(en.target.id));
      const activa = orden.find(id => vistas.has(id));
      enlaces.forEach(a => a.classList.toggle('activo', `escena-${a.dataset.escena}` === activa));
    }, { rootMargin: '-45% 0px -45% 0px' });
    NEGOCIO.escenas.forEach(e => { const s = document.getElementById(`escena-${e.id}`); if (s) io.observe(s); });
  }
}
