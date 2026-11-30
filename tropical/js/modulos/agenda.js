/* ============================================================================
   AGENDA SIMULADA · la comparten la web de reservas y el panel del dueño (fase 7).
   Es estable: para el mismo día, hora y sitio siempre sale lo mismo (se calcula con una «huella»
   del texto, no al azar). Así, si una hora sale completa en la web, en el panel también.
   Tres turnos: brunch (fin de semana por la mañana), comida y sunset. No guarda ni envía nada.
   ============================================================================ */
import { NEGOCIO } from '../../config/negocio.js?v=202611261733';
import { REGLAS, CRECIMIENTO } from '../../config/reservas.js?v=202611261733';
import { ahoraEn, atardecer } from '../nucleo/util.js?v=202611261733';

export const ZONA = NEGOCIO.ubicacion.zona;
export const aMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
// Una reserva guardada solo vale si tiene día y hora bien escritos (lo comprueban la web y el panel)
export const reservaValida = r => /^\d{4}-\d{2}-\d{2}$/.test(String(r.fecha)) && /^\d{1,2}:\d{2}$/.test(String(r.hora));
export const hhmm = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
export const isoDe = d => new Intl.DateTimeFormat('en-CA', { timeZone: ZONA, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
// Huella de un texto → número entre 0 y 1 (FNV-1a con mezcla final)
export const hash = s => {
  let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  h ^= h >>> 16; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
};
export const hoyIso = () => isoDe(new Date());
export const sumarDias = (iso, n) => { const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const diasEntre = (a, b) => Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / 864e5);
// Hora del atardecer de un día concreto en La Patacona («hh:mm»)
export const atardecerDe = iso => { const u = NEGOCIO.ubicacion; return atardecer(u.lat, u.lon, u.zona, new Date(`${iso}T12:00:00Z`)); };

// Un día del calendario: { iso, wd (0 = domingo), i (días desde hoy), abierto }
export function diaDe(iso) {
  const wd = new Date(`${iso}T12:00:00Z`).getUTCDay();
  return { iso, wd, i: diasEntre(hoyIso(), iso), abierto: (NEGOCIO.horario[wd] || []).length > 0 };
}
export function proximosDias(n = REGLAS.dias) {
  const hoy = hoyIso();
  return Array.from({ length: n }, (_, k) => diaDe(sumarDias(hoy, k)));
}

// Turno de una hora: brunch antes de las 13:00, comida hasta las 17:00 y, después, sunset
export const servicioDe = min => min < 13 * 60 ? 'brunch' : min < 17 * 60 ? 'comida' : 'sunset';

// Horas de reserva de un día. Hoy, sin «todas», solo las que aún se pueden reservar.
export function horasDe(dia, { todas = false } = {}) {
  const ahora = ahoraEn(ZONA), lista = [];
  for (const [a, c] of NEGOCIO.horario[dia.wd] || []) {
    const ia = aMin(a); let ic = aMin(c); if (ic <= ia) ic += 1440;
    for (let m = ia; m <= ic - REGLAS.ultimaAntes; m += REGLAS.intervalo) {
      if (!todas && dia.i === 0 && m < ahora.min + REGLAS.margenHoy) continue;
      lista.push({ hora: hhmm(m), servicio: servicioDe(m), min: m });
    }
  }
  return lista;
}

// ---- Disponibilidad simulada ----
// ¿Cabe el grupo en ese sitio? (sin dejar una mesa grande para dos)
export const cabe = (m, p) => m.plazas >= p && m.plazas <= p + 2;
export function presion(dia, min) {
  let p = .26;
  if (min >= 19 * 60 && min <= 21 * 60 + 30) p += .3;          // la hora del sunset y la cena
  if (min >= 14 * 60 && min <= 15 * 60) p += .2;               // pico de la comida
  if ((dia.wd === 0 || dia.wd === 6) && min >= 10 * 60 + 30 && min < 13 * 60) p += .25;   // brunch del fin de semana
  if (dia.wd === 5 || dia.wd === 6) p += .12;
  return Math.min(.9, p);
}
// Hace semanas había algo menos de trabajo (el panel enseña la evolución): 0 = hace 12 semanas, 1 = hoy y en adelante
export const avance = dia => dia.i >= 0 ? 1 : Math.max(0, 1 + dia.i / (CRECIMIENTO.semanas * 7));
export const crecimiento = dia => CRECIMIENTO.desde + (1 - CRECIMIENTO.desde) * avance(dia);

// ¿Está este sitio reservado a esa hora (sin contar las reservas hechas en este navegador)?
export const ocupadaSim = (m, dia, hora, min) => hash(`${dia.iso}|${hora}|${m.id}`) < presion(dia, min);

// Cada día abierto tiene una hora de sunset completa: así se ve la lista de espera (en la web y en el panel)
export function completaForzada(dia) {
  const tardes = horasDe(dia, { todas: true }).filter(h => h.min >= 19 * 60 && h.min <= 21 * 60);
  return tardes.length ? tardes[Math.floor(hash(dia.iso) * tardes.length)].hora : null;
}
// Grupos simulados que ya esperan en esa hora completa (la web da el puesto siguiente)
export const enEsperaSim = dia => dia.abierto && completaForzada(dia) ? 2 + Math.floor(hash(`${dia.iso}|espera`) * 3) : 0;
