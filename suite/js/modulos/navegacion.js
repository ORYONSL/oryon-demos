/* Barra de navegación: transparente sobre la portada y crema al bajar; idiomas; menú del móvil. */
import { $, $$ } from '../nucleo/util.js?v=202611301914';
import { idiomaActual, cambiar } from '../nucleo/i18n.js?v=202611301914';
import { bloquear } from '../nucleo/movimiento.js?v=202611301914';

export function montarNavegacion() {
  const nav = $('#nav'), boton = $('.nav-menu'), menu = $('#menu-movil');
  let pend = false;
  // Se vuelve crema al terminar la portada (que dura más de una pantalla: la foto se recoge en el arco)
  const portada = $('.portada');
  const leer = () => { pend = false; nav.classList.toggle('compacta', scrollY > (portada?.offsetHeight || innerHeight) - 90); };
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(leer); } }, { passive: true });
  addEventListener('resize', leer, { passive: true });
  leer();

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
  // Si se agranda la ventana con el menú abierto, se cierra (en el ordenador no hay menú)
  matchMedia('(min-width: 1081px)').addEventListener('change', e => { if (e.matches && !menu.hidden) abrirMenu(false); });
}
