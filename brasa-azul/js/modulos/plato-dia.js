/* PLATO DEL DÍA · con su precio de hoy y la cuenta atrás hasta que cierra la cocina.
   El panel del dueño (#panel) lo cambia: plato, descripción, nota, precio y foto. Se guarda en este navegador
   (almacén 'plato-dia') y la web lo muestra al momento, también si el panel está abierto en otra pestaña.
   htmlPlatoDia() y pintarCuenta() se usan también en la vista previa del panel. */
import { PLATO_DIA, COCINA_CIERRA_ANTES } from '../../config/carta.js?v=202611241732';
import { NEGOCIO } from '../../config/negocio.js?v=202611241732';
import { t, aplicar, locale, idiomaActual } from '../nucleo/i18n.js?v=202611241732';
import { ahoraEn, nombreDia } from '../nucleo/util.js?v=202611241732';
import { leer, escuchar } from '../nucleo/almacen.js?v=202611241732';
import { tx, euros, platoPorId, chipsAlergenos, cumple } from './carta-util.js?v=202611241732';
import { icono } from './iconos.js?v=202611241732';

const aMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const hhmm = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Texto en el idioma actual; si el dueño lo dejó vacío en ese idioma, el de español
const txo = o => (o && (o[idiomaActual()] || o.es)) || '';
// Solo se aceptan fotos de la propia web o fotos subidas desde el panel (guardadas en este navegador)
export const fotoValida = f => typeof f === 'string' && (/^assets\/img\/[\w/-]+\.webp$/.test(f) || /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(f));

/* ¿Está la cocina abierta? Devuelve los segundos que quedan hasta que cierra o la próxima apertura. */
export function estadoCocina(fecha = new Date()) {
  const { dia, min } = ahoraEn(NEGOCIO.ubicacion.zona, fecha);
  const ahora = min + fecha.getSeconds() / 60;
  const tramos = d => (NEGOCIO.horario[(d + 7) % 7] || []).map(([a, c]) => { const ia = aMin(a); let ic = aMin(c); if (ic <= ia) ic += 1440; return { ia, ic, a }; });
  const enCurso = [...tramos(dia).map(x => ({ ...x, off: 0 })), ...tramos(dia - 1).map(x => ({ ...x, off: -1440 }))];
  for (const x of enCurso) {
    const ini = x.ia + x.off, cierre = x.ic + x.off - COCINA_CIERRA_ANTES;
    if (ahora >= ini && ahora < cierre) return { abierta: true, segundos: Math.round((cierre - ahora) * 60), hora: hhmm(cierre) };
  }
  for (let k = 0; k < 8; k++) for (const x of tramos(dia + k)) if (k > 0 || x.ia > ahora) return { abierta: false, abre: { dentro: k, hora: x.a, dia: (dia + k) % 7 } };
  return { abierta: false };
}

// El plato del día vigente: el de la configuración o el que haya publicado el dueño desde el panel
export function datosPlatoDia() { const o = leer('plato-dia'); return { ...PLATO_DIA, ...(o && platoPorId(o.plato) ? o : {}) }; }

// La tarjeta del plato del día (en la carta y en la vista previa del panel)
export function htmlPlatoDia(d, { filtros = null } = {}) {
  const p = platoPorId(d.plato); if (!p) return '';
  // La descripción del dueño en este idioma o, si no la escribió, la de la carta (en este idioma)
  const nota = txo(d.nota), desc = (d.desc && d.desc[idiomaActual()]) || tx(p.desc), foto = fotoValida(d.foto) ? d.foto : p.foto;
  const hoy = d.publicado && new Date(d.publicado).toDateString() === new Date().toDateString();
  return `
      <article class="pd${!filtros || cumple(p, filtros) ? '' : ' no-cumple'}">
        <figure class="pd-foto"><img src="${foto}" alt="${esc(tx(p.nombre))}" loading="lazy" decoding="async"><span class="pd-sello" aria-hidden="true">${icono('estrella', { tam: 16 })}<span>${t('pd_kick')}</span></span></figure>
        <div class="pd-txt">
          <p class="kicker">${t('pd_kick')}</p>
          <h3 class="pd-nom">${esc(tx(p.nombre))}</h3>
          <p class="pd-desc">${esc(desc)}</p>
          ${nota ? `<p class="pd-nota">${esc(nota)}</p>` : ''}
          <p class="pd-precio"><b>${euros(d.precio)}</b>${p.porPersona ? ` <small>${t('fi_por_persona')}</small>` : ''}${d.precio < p.precio ? ` <s>${t('pd_en_carta', { p: euros(p.precio) })}</s>` : ''}</p>
          <ul class="pd-al">${chipsAlergenos(p, { mini: true })}</ul>
          <p class="pd-aviso">${icono('cerrar', { tam: 15 })}<span>${t('fi_no_cumple')}</span></p>
          <div class="pd-cuenta" role="timer" aria-atomic="true"></div>
          ${hoy ? `<p class="pd-actualizado">${icono('check', { tam: 14 })}${t('pd_actualizado', { h: new Date(d.publicado).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit', timeZone: NEGOCIO.ubicacion.zona }) })}</p>` : ''}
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
  let reloj = 0, visible = false;
  function pintar() {
    raiz.innerHTML = htmlPlatoDia(datosPlatoDia(), { filtros: filtros() });
    aplicar(raiz);
    tic();
  }
  const tic = () => pintarCuenta(raiz.querySelector('.pd-cuenta'));
  // La cuenta atrás se actualiza cada segundo, solo mientras se ve
  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    clearInterval(reloj);
    if (visible) { tic(); reloj = setInterval(tic, 1000); }
  }).observe(raiz);
  escuchar('plato-dia', pintar);
  addEventListener('idioma', pintar);
  pintar();
  return { pintar };
}
