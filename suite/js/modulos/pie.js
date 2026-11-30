/* Pie: dirección, teléfono (ficticios en la demo) y horario de la semana, con el día de hoy marcado.
   Los nombres de los días los da el navegador en el idioma elegido. */
import { $, ahoraEn } from '../nucleo/util.js?v=202611301914';
import { t, locale } from '../nucleo/i18n.js?v=202611301914';
import { NEGOCIO } from '../../config/negocio.js?v=202611301914';

export function montarPie() {
  const pie = $('.pie');
  if (!pie) return;
  const pintar = () => {
    $('.pie-dir', pie).textContent = NEGOCIO.direccion;
    $('.pie-tel', pie).innerHTML = `${NEGOCIO.telefono}<br>WhatsApp ${NEGOCIO.whatsapp}<small>(${t('f_ficticio')})</small>`;
    const nombre = new Intl.DateTimeFormat(locale(), { weekday: 'long' });
    const hoy = ahoraEn(NEGOCIO.ubicacion.zona).dia;
    // Lunes primero: 1 … 6 y luego 0 (domingo). El 1 de noviembre de 2026 fue domingo: sirve para sacar los nombres
    $('.pie-horario', pie).innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => {
      const tramos = NEGOCIO.horario[d] || [];
      const horas = tramos.length ? tramos.map(([a, c]) => `${a}–${c}`).join(' · ') : t('f_cerrado');
      const cls = d === hoy ? ' class="hoy"' : '';
      return `<dt${cls}>${nombre.format(new Date(2026, 10, 1 + d))}</dt><dd${cls}>${horas}</dd>`;
    }).join('');
  };
  pintar();
  addEventListener('idioma', pintar);
}
