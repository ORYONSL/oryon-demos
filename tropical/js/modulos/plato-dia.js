/* PLATO DEL DÍA · uno distinto cada día, con su precio de hoy y la cuenta atrás hasta que cierra la cocina.
   Sale de config/carta.js (PLATO_DIA). El panel del dueño (fase 7) podrá cambiarlo: se guardará en este
   navegador (almacén 'plato-dia') y la web lo mostrará al momento, también si el panel está en otra pestaña. */
import { PLATO_DIA, COCINA_CIERRA_ANTES } from '../../config/carta.js?v=202611261733';
import { NEGOCIO } from '../../config/negocio.js?v=202611261733';
import { t, locale } from '../nucleo/i18n.js?v=202611261733';
import { ahoraEn, nombreDia } from '../nucleo/util.js?v=202611261733';
import { leer, escuchar } from '../nucleo/almacen.js?v=202611261733';
import { tx, euros, esc, platoPorId, chipsAlergenos, cumple, fotoPlato } from './carta-util.js?v=202611261733';
import { icono } from './iconos.js?v=202611261733';

const aMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const hhmm = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };

/* ¿Está la cocina abierta? Segundos que quedan hasta que cierra, o cuándo vuelve a abrir. */
export function estadoCocina(fecha = new Date()) {
  const { dia, min } = ahoraEn(NEGOCIO.ubicacion.zona, fecha);
  const ahora = min + fecha.getSeconds() / 60;
  const tramos = d => (NEGOCIO.horario[(d + 7) % 7] || []).map(([a, c]) => { const ia = aMin(a); let ic = aMin(c); if (ic <= ia) ic += 1440; return { ia, ic, a }; });
  for (const x of [...tramos(dia).map(x => ({ ...x, off: 0 })), ...tramos(dia - 1).map(x => ({ ...x, off: -1440 }))]) {
    const ini = x.ia + x.off, cierre = x.ic + x.off - COCINA_CIERRA_ANTES;
    if (ahora >= ini && ahora < cierre) return { abierta: true, segundos: Math.round((cierre - ahora) * 60), hora: hhmm(cierre) };
  }
  for (let k = 0; k < 8; k++) for (const x of tramos(dia + k)) if (k > 0 || x.ia > ahora) return { abierta: false, abre: { dentro: k, hora: x.a, dia: (dia + k) % 7 } };
  return { abierta: false };
}

/* El plato del día vigente. Si hoy no hay (lunes, cerrado), el del próximo día que haya. */
export function datosPlatoDia() {
  const { dia } = ahoraEn(NEGOCIO.ubicacion.zona);
  let k = 0;
  while (k < 7 && !PLATO_DIA[(dia + k) % 7]) k++;
  const base = { ...PLATO_DIA[(dia + k) % 7], dentro: k, dia: (dia + k) % 7 };
  const o = leer('plato-dia');                                  // lo que publique el dueño desde el panel (solo vale para hoy)
  const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: NEGOCIO.ubicacion.zona }).format(new Date());
  return o && o.fecha === hoy && platoPorId(o.plato) && typeof o.precio === 'number' && o.precio > 0 && k === 0 ? { ...base, plato: o.plato, precio: o.precio, nota: o.nota && typeof o.nota === 'object' ? o.nota : base.nota, publicado: o.publicado, propio: true } : base;
}

export function htmlPlatoDia(d, { filtros = null } = {}) {
  const p = platoPorId(d.plato); if (!p) return '';
  const cuando = d.dentro === 0 ? t('pd_hoy') : d.dentro === 1 ? t('pd_manana') : t('pd_el', { d: nombreDia(d.dia, locale()) });
  const nota = tx(d.nota);
  return `
    <article class="pd${!filtros || cumple(p, filtros) ? '' : ' no-cumple'}">
      <figure class="pd-foto">${fotoPlato(p, { tam: '(max-width: 760px) 92vw, 46vw' })}<span class="pd-sello">${icono('estrella', { tam: 16 })}<span>${t('pd_kick')}</span></span></figure>
      <div class="pd-txt">
        <p class="kicker">${t('pd_kick')} · ${cuando}</p>
        <h3 class="pd-nom tit">${esc(tx(p.nombre))}</h3>
        <p class="pd-desc">${esc(tx(p.desc))}</p>
        ${nota ? `<p class="pd-nota">${icono('mensaje', { tam: 17 })}<span>${esc(nota)}</span></p>` : ''}
        <p class="pd-precio"><b>${euros(d.precio)}</b>${d.precio < p.precio ? ` <s>${t('pd_en_carta', { p: euros(p.precio) })}</s>` : ''}</p>
        <ul class="pd-al" aria-label="${t('fi_alergenos')}">${chipsAlergenos(p)}</ul>
        <p class="pd-aviso">${icono('aviso', { tam: 16 })}<span>${t('fi_no_cumple')}</span></p>
        <div class="pd-cuenta" role="timer" aria-atomic="true"></div>
      </div>
    </article>`;
}

// Cuenta atrás hasta que cierra la cocina (o cuándo abre)
export function pintarCuenta(caja) {
  if (!caja) return;
  const e = estadoCocina();
  if (e.abierta) {
    const h = Math.floor(e.segundos / 3600), m = Math.floor(e.segundos % 3600 / 60), s = e.segundos % 60, dd = n => String(n).padStart(2, '0');
    caja.className = `pd-cuenta${e.segundos < 1800 ? ' ultimos' : ''}`;
    caja.innerHTML = `<span class="pd-k">${icono('reloj', { tam: 17 })}${t('pd_cierra')}</span>
      <span class="pd-reloj" aria-hidden="true"><b>${dd(h)}</b><i>h</i><b>${dd(m)}</b><i>min</i><b>${dd(s)}</b><i>s</i></span>
      <span class="sr">${h} h ${m} min</span>
      <span class="pd-hora">${t('pd_a_las', { h: e.hora })}${e.segundos < 1800 ? ` · <strong>${t('pd_ultimos')}</strong>` : ''}</span>`;
  } else {
    const a = e.abre, cuando = !a ? '' : a.dentro === 0 ? t('abre_hoy', { h: a.hora }) : a.dentro === 1 ? t('abre_manana', { h: a.hora }) : t('abre_dia', { d: nombreDia(a.dia, locale()), h: a.hora });
    caja.className = 'pd-cuenta cerrada';
    caja.innerHTML = `<span class="pd-k">${icono('reloj', { tam: 17 })}${t('pd_cerrada', { x: cuando })}</span>`;
  }
}

export function montarPlatoDia(raiz, { filtros }) {
  let reloj = 0;
  const tic = () => pintarCuenta(raiz.querySelector('.pd-cuenta'));
  function pintar() { raiz.innerHTML = htmlPlatoDia(datosPlatoDia(), { filtros: filtros() }); tic(); }
  // La cuenta atrás corre cada segundo, solo mientras se ve
  new IntersectionObserver(([en]) => { clearInterval(reloj); if (en.isIntersecting) { tic(); reloj = setInterval(tic, 1000); } }).observe(raiz);
  escuchar('plato-dia', pintar);
  pintar();
  return { pintar };
}
