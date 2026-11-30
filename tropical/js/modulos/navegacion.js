/* Barra de navegación: transparente sobre la portada y con fondo al bajar; idiomas; menú del móvil;
   y la barra «Reservar mesa» del móvil, que aparece al salir de la portada. */
import { $, $$ } from '../nucleo/util.js?v=202611261733';
import { idiomaActual, cambiar } from '../nucleo/i18n.js?v=202611261733';
import { bloquear } from '../nucleo/movimiento.js?v=202611261733';

export function montarNavegacion() {
  const nav = $('#nav'), barra = $('.barra-movil'), boton = $('.nav-menu'), menu = $('#menu-movil');
  let pend = false, enReservas = false;
  const leer = () => {
    pend = false;
    nav.classList.toggle('compacta', scrollY > innerHeight * .72);
    if (barra) barra.classList.toggle('on', !enReservas && scrollY > innerHeight * .8 && innerHeight + scrollY < document.documentElement.scrollHeight - 160);
  };
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(leer); } }, { passive: true });
  leer();
  // Dentro de la sección de reservas, la barra «Reservar mesa» se esconde: no tapa el formulario
  const rs = $('#reservas');
  if (rs) new IntersectionObserver(([e]) => { enReservas = e.isIntersecting; leer(); }, { rootMargin: '0px 0px -30% 0px' }).observe(rs);

  const marcar = () => $$('.idiomas button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === idiomaActual())));
  $$('.idiomas button').forEach(b => b.addEventListener('click', () => { cambiar(b.dataset.lang); marcar(); }));
  marcar();

  const abrirMenu = si => {
    boton.setAttribute('aria-expanded', String(si)); menu.hidden = !si; bloquear(si);
    nav.classList.toggle('con-menu', si);
    if (si) menu.querySelector('a').focus();
  };
  boton.addEventListener('click', () => abrirMenu(menu.hidden));
  menu.addEventListener('click', e => { if (e.target.closest('a')) abrirMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { abrirMenu(false); boton.focus(); } });
}
