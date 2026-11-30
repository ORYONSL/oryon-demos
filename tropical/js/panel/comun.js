/* Piezas comunes de las secciones del panel: fechas, estados (siempre con icono y texto),
   canales, filtro de días, filas de reservas y la ficha de una reserva con sus mensajes. */
import { ZONAS, MENSAJES, MESAS, TEMPERATURAS } from '../../config/reservas.js?v=202611261733';
import { t, locale } from '../nucleo/i18n.js?v=202611261733';
import { icono } from '../modulos/iconos.js?v=202611261733';
import { tx, nombreAlergeno, platoPorId } from '../modulos/carta-util.js?v=202611261733';
import { crearTelefono } from '../modulos/mensajes.js?v=202611261733';
import { esc } from '../modulos/resenas-util.js?v=202611261733';
import { ZONA, hash, hoyIso, diasEntre, sumarDias, hhmm, proximosDias, atardecerDe } from '../modulos/agenda.js?v=202611261733';
import { ahoraEn } from '../nucleo/util.js?v=202611261733';
import { nf } from '../modulos/graficas.js?v=202611261733';

export { esc, nf };
const fecha = (iso, op) => new Date(`${iso}T12:00:00Z`).toLocaleDateString(locale(), { ...op, timeZone: 'UTC' });
export const fechaLarga = iso => fecha(iso, { weekday: 'long', day: 'numeric', month: 'long' });
export const fechaMedia = iso => `${fecha(iso, { weekday: 'long' })} ${new Date(`${iso}T12:00:00Z`).getUTCDate()}`;   // «martes 24»
export const fechaCorta = iso => fecha(iso, { day: 'numeric', month: 'short' });
export const diaSemana = iso => fecha(iso, { weekday: 'long' });
export const personasTxt = n => n === 1 ? t('rs_persona_1') : t('rs_personas_n', { n });

// Hace cuánto (para la actividad): «hace 5 minutos», «hace 2 horas», «ayer»
export function haceRel(ms) {
  const f = new Intl.RelativeTimeFormat(locale(), { numeric: 'auto' }), min = Math.round((ms - Date.now()) / 6e4);
  if (Math.abs(min) < 1) return f.format(0, 'minute');
  if (Math.abs(min) < 60) return f.format(min, 'minute');
  if (Math.abs(min) < 1440) return f.format(Math.round(min / 60), 'hour');
  return f.format(Math.round(min / 1440), 'day');
}

// Estados: el color nunca va solo (icono + texto)
const ESTADOS = {
  confirmada: ['check', 'bien'], pendiente: ['reloj', 'atencion'], 'en-mesa': ['personas', 'info'], asistio: ['check', 'neutro'],
  liberada: ['repetir', 'neutro'], noshow: ['cerrar', 'grave'], cancelada: ['cerrar', 'neutro'], esperando: ['reloj', 'atencion'],
  avisada: ['mensaje', 'bien'], 'sin-responder': ['aviso', 'atencion'], respondida: ['check', 'bien'], activa: ['check', 'bien'], pausada: ['pausa', 'neutro']
};
export const pastilla = e => `<span class="pn-est ${ESTADOS[e][1]}">${icono(ESTADOS[e][0], { tam: 14, grosor: 2 })}<span>${t('pn_est_' + e)}</span></span>`;
const CANALES = { web: 'web', whatsapp: 'mensaje', telefono: 'telefono' };
export const canal = (c, { corto = false } = {}) => `<span class="pn-canal" title="${t('pn_canal_' + c)}">${icono(CANALES[c], { tam: 16 })}<span${corto ? ' class="sr"' : ''}>${t('pn_canal_' + c)}</span></span>`;

// Variación frente a otro periodo: flecha + texto (el color acompaña, no informa solo)
export function delta(ahora, antes, frase, { porcentaje = true, dec = 0 } = {}) {
  if (antes == null || (porcentaje && !antes)) return '';
  const d = porcentaje ? Math.round((ahora - antes) / antes * 100) : +(ahora - antes).toFixed(dec);
  const tono = d > 0 ? 'sube' : d < 0 ? 'baja' : 'igual';
  const num = `${d > 0 ? '+' : d < 0 ? '−' : '±'}${nf(Math.abs(d), dec)}${porcentaje ? ' %' : ''}`;
  return `<p class="pn-delta ${tono}">${icono(tono === 'igual' ? 'menos' : 'tendencia', { tam: 15, grosor: 2 })}<b>${num}</b> <span>${frase}</span></p>`;
}

// Filtro de días (los cerrados, desactivados)
export function botonesDias(elegido, n = 14) {
  return proximosDias(n).map(d => {
    const arriba = d.i === 0 ? t('rs_hoy') : d.i === 1 ? t('rs_manana') : fecha(d.iso, { weekday: 'short' });
    return `<button type="button" class="pn-dia" data-iso="${d.iso}" aria-pressed="${d.iso === elegido}" ${d.abierto ? '' : 'disabled'} aria-label="${fechaLarga(d.iso)}${d.abierto ? '' : ` · ${t('rs_cerrado')}`}"><small>${arriba}</small><b>${new Date(`${d.iso}T12:00:00Z`).getUTCDate()}</b><small>${d.abierto ? fecha(d.iso, { month: 'short' }) : t('rs_cerrado')}</small></button>`;
  }).join('');
}
export const primerDiaAbierto = () => (proximosDias(14).find(d => d.abierto) || proximosDias(1)[0]).iso;

// Datos de una reserva en texto
// «Cama C3», «Taburetes B2» o «Mesa P4»
export const sitioTxt = id => { const m = MESAS.find(x => x.id === id); return m ? t(m.forma === 'cama' ? 'rs_cama' : m.forma === 'barra' ? 'rs_taburetes' : 'rs_mesa', { m: id }) : id; };
export const mesaTxt = r => r.mesa ? `${sitioTxt(r.mesa)} · ${tx(ZONAS[r.zona].nombre)}` : t('rs_cualquier_mesa');
export const codigoDe = r => r.codigo || `MO·${[0, 1, 2, 3].map(k => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(hash(`${r.id}|c${k}`) * 32)]).join('')}`;
const notaDe = r => r.propia ? (r.notaLibre ? esc(r.notaLibre) : '') : (r.nota ? esc(tx(r.nota)) : '');

// Fila de una reserva (agenda del resumen y listas)
export function filaReserva(r) {
  const extra = [r.zona === 'camas' ? icono('estrella', { tam: 15 }) : '', r.ocasion && r.ocasion !== 'ninguna' ? icono('regalo', { tam: 15 }) : '', r.alergias.length ? icono('aviso', { tam: 15 }) : '', r.mascota ? icono('perro', { tam: 15 }) : '', notaDe(r) ? icono('mensaje', { tam: 15 }) : ''].join('');
  return `<li><button type="button" class="pn-fila" data-id="${esc(r.id)}">
    <span class="pn-fila-h">${r.hora}</span>
    <span class="pn-fila-n"><b>${esc(r.nombre)}</b>${r.propia ? `<span class="etq">${t('pn_tuya')}</span>` : ''}<small>${personasTxt(r.personas)} · ${mesaTxt(r)}</small></span>
    <span class="pn-fila-x" aria-hidden="true">${extra}</span>
    ${pastilla(r.estado)}
  </button></li>`;
}

// Los mensajes automáticos de una reserva, como burbujas del teléfono
export function burbujasDe(r) {
  const vals = { n: r.nombre.split(' ')[0], f: fechaLarga(r.fecha), h: r.hora, p: personasTxt(r.personas), m: mesaTxt(r), c: codigoDe(r), o: r.posicion || 1, s: atardecerDe(r.fecha), t: `${TEMPERATURAS[new Date(`${r.fecha}T12:00:00Z`).getUTCMonth()]} °C` };
  const txt = k => tx(MENSAJES[k]).replace(/\{(\w)\}/g, (_, x) => vals[x] ?? '');
  const b = [{ de: 'local', texto: txt('confirmacion'), hora: '', nota: t('pn_auto_confirmacion') }];
  const faltan = diasEntre(hoyIso(), r.fecha) * 1440 + r.min - aMinAhora();
  if (faltan <= 24 * 60) {
    b.push({ de: 'local', texto: txt('recordatorio'), hora: hhmm(r.min), nota: t('pn_auto_recordatorio') });
    if (r.estado === 'liberada') b.push({ de: 'cliente', texto: t('pn_resp_cambiar'), hora: hhmm(r.min + 12) });
    else if (r.propia || r.confirmo) b.push({ de: 'cliente', texto: tx(MENSAJES.respuestaSi), hora: hhmm(r.min + 6) }, { de: 'local', texto: tx(MENSAJES.graciasSi), hora: hhmm(r.min + 7) });
  }
  if (r.estado === 'asistio') b.push({ de: 'local', texto: txt('valoracion'), hora: '12:00', nota: t('pn_auto_valoracion') });
  return b;
}
const aMinAhora = () => ahoraEn(ZONA).min;

// Ficha de una reserva (en el cajón lateral): datos, notas y los mensajes que se le han enviado
export function fichaReserva(ctx, r) {
  const nota = notaDe(r), faltan = diasEntre(hoyIso(), r.fecha) * 1440 + r.min - aMinAhora();
  const sel = r.seleccion && Array.isArray(r.seleccion.platos) ? r.seleccion.platos.map(x => ({ p: platoPorId(x.id || x), n: x.n || 1 })).filter(x => x.p).map(({ p, n }) => `${tx(p.nombre)}${n > 1 ? ` ×${n}` : ''}`).join(' · ') : '';
  const paso = (hecho, tit, sub) => `<li class="${hecho ? 'hecho' : ''}">${icono(hecho ? 'check' : 'reloj', { tam: 16, grosor: 2 })}<div><b>${tit}</b><small>${sub}</small></div></li>`;
  const recordatorioSub = faltan > 24 * 60 ? t('pn_se_enviara', { f: fechaLarga(sumarDias(r.fecha, -1)), h: r.hora })
    : r.estado === 'liberada' ? t('pn_resp_liberada') : (r.propia || r.confirmo) ? t('pn_resp_si') : t('pn_resp_nada');
  const html = `
    <div class="pn-ficha">
      <div class="pn-ficha-cab">${pastilla(r.estado)}<span class="etq">${r.propia ? t('pn_tuya') : t('ejemplo')}</span></div>
      <p class="pn-ficha-cuando">${fechaLarga(r.fecha)} · <b>${r.hora}</b></p>
      <dl class="pn-dl">
        <div><dt>${t('f_personas')}</dt><dd>${personasTxt(r.personas)}</dd></div>
        <div><dt>${t('rs_sitio_t')}</dt><dd>${mesaTxt(r)}</dd></div>
        <div><dt>${t('f_telefono')}</dt><dd>${esc(r.telefono || '—')}</dd></div>
        <div><dt>${t('pn_canal')}</dt><dd>${canal(r.canal)}</dd></div>
        ${r.ocasion && r.ocasion !== 'ninguna' ? `<div><dt>${t('rs_ocasion')}</dt><dd>${t('oc_' + r.ocasion)}</dd></div>` : ''}
        ${r.senal ? `<div><dt>${t('rs_senal')}</dt><dd>${r.senal} € · ${t('rs_senal_demo')}</dd></div>` : ''}
        ${r.mascota ? `<div><dt>${t('rs_mascota_t')}</dt><dd>${t('rs_mascota_si')}</dd></div>` : ''}
        ${r.alergias.length ? `<div><dt>${t('rs_alergias')}</dt><dd>${r.alergias.map(nombreAlergeno).join(', ')}</dd></div>` : ''}
        ${nota ? `<div class="ancho"><dt>${t('pn_nota')}</dt><dd>${nota}</dd></div>` : ''}
        ${sel ? `<div class="ancho"><dt>${t('rs_seleccion')}</dt><dd>${esc(sel)}</dd></div>` : ''}
        <div><dt>${t('rs_codigo')}</dt><dd>${codigoDe(r)}</dd></div>
      </dl>
      <h3 class="pn-h3">${t('pn_mensajes')}</h3>
      ${r.propia && r.whatsapp === false ? `<p class="pn-nota">${t('pn_sin_whatsapp')}</p>` : `
      <ol class="pn-pasos">
        ${paso(true, t('pn_auto_confirmacion'), t('pn_enviado_reservar'))}
        ${paso(faltan <= 24 * 60, t('pn_auto_recordatorio'), recordatorioSub)}
        ${paso(r.estado === 'asistio', t('pn_auto_valoracion'), r.estado === 'asistio' ? t('pn_enviada_dia_sig') : t('pn_se_enviara_visita'))}
      </ol>
      <div class="pn-tel-mini"></div>`}
      <div class="pn-acciones"><button type="button" class="btn pequeno secundario pn-reenviar">${icono('repetir')}<span>${t('pn_reenviar')}</span></button></div>
      <p class="pn-nota">${t('pn_ficha_demo')}</p>
    </div>`;
  const c = ctx.cajon({ titulo: r.nombre, contenido: html });
  const tel = c.querySelector('.pn-tel-mini');
  if (tel) crearTelefono(tel).mostrar(burbujasDe(r), { animar: false });
  c.querySelector('.pn-reenviar').addEventListener('click', () => ctx.aviso(t('pn_reenviada', { n: r.nombre })));
}
