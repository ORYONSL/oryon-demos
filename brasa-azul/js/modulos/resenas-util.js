/* Utilidades de reseñas (las usan la sección pública y el panel del dueño):
   fechas relativas, estrellas, palabras resaltadas y respuestas (publicadas o sugeridas). */
import { RESENAS, PALABRAS, PLANTILLAS, FRASES } from '../../config/resenas.js?v=202611241732';
import { t, locale, idiomaActual } from '../nucleo/i18n.js?v=202611241732';
import { leer } from '../nucleo/almacen.js?v=202611241732';
import { tx } from './carta-util.js?v=202611241732';
import { icono } from './iconos.js?v=202611241732';

export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const nombreDe = r => r.autor.split(' ')[0];
export const resenaPorId = id => RESENAS.find(r => r.id === id);
export const numero = (n, dec = 1) => new Intl.NumberFormat(locale(), { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n);

// Fecha de la reseña (hoy menos «hace» días) y su texto relativo: «ayer», «hace 2 semanas»…
export const fechaResena = r => { const d = new Date(); d.setDate(d.getDate() - r.hace); return d; };
export function haceTexto(dias) {
  const f = new Intl.RelativeTimeFormat(locale(), { numeric: 'auto' });
  if (dias < 7) return f.format(-dias, 'day');
  if (dias < 30) return f.format(-Math.round(dias / 7), 'week');
  return f.format(-Math.max(1, Math.round(dias / 30)), 'month');
}

// Cinco estrellas con relleno parcial (4,7 → la última, a medias)
export function estrellas(valor, { tam = 18 } = {}) {
  const fila = Array.from({ length: 5 }, () => icono('estrella', { tam, grosor: 1.4 })).join('');
  return `<span class="estrellas-v" role="img" aria-label="${t('re_estrellas', { n: numero(valor, valor % 1 ? 1 : 0) })}"><span class="ev-fondo" aria-hidden="true">${fila}</span><span class="ev-lleno" aria-hidden="true" style="width:${(valor / 5) * 100}%">${fila}</span></span>`;
}

// Texto de la reseña con las palabras destacadas resaltadas (la del filtro activo, más fuerte)
const expr = (k, l) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${PALABRAS[k].busca[l] || PALABRAS[k].busca.es})(?![\\p{L}\\p{N}])`, 'giu');
export function textoResaltado(r, activa = null) {
  const l = idiomaActual();
  let s = esc(tx(r.texto));
  for (const k of r.palabras) s = s.replace(expr(k, l), m => `<mark class="re-pal${k === activa ? ' activa' : ''}">${m}</mark>`);
  return s;
}

// ---- Respuestas ----
// Las posibles respuestas sugeridas para una reseña (según sus estrellas y de qué habla)
export function opcionesRespuesta(r) {
  const frase = FRASES[r.palabras.find(p => FRASES[p]) || 'otra'];
  const con = p => ({ p, frase });
  if (r.estrellas >= 5) return PLANTILLAS.muyBuena.map(con);
  if (r.estrellas === 4) return [...PLANTILLAS.buena, ...(r.tema && PLANTILLAS[r.tema] ? [PLANTILLAS[r.tema]] : [])].map(con);
  return [PLANTILLAS[r.tema] || PLANTILLAS.general, ...(r.tema && r.tema !== 'general' ? [PLANTILLAS.general] : [])].map(con);
}
export function respuestaSugerida(r, variante = 0) {
  const ops = opcionesRespuesta(r), o = ops[((variante % ops.length) + ops.length) % ops.length];
  return tx(o.p).split('{n}').join(nombreDe(r)).split('{frase}').join(tx(o.frase));
}
export const publicadas = () => leer('respuestas', {}) || {};
// La respuesta que se ve en la web: la publicada desde el panel o la que ya traía la reseña
export function respuestaDe(r, pub = publicadas()) {
  const p = pub[r.id];
  if (p) return { texto: p.texto ?? respuestaSugerida(r, p.variante || 0), nueva: true, fecha: p.fecha };
  if (r.respuesta) return { texto: tx(r.respuesta), nueva: false };
  return null;
}
