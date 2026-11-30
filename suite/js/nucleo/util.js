/* Utilidades comunes: selección, horario («abierto ahora») y puesta de sol real. */
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const html = s => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstElementChild; };

/* Día y minuto actuales en la zona horaria del negocio (no la del visitante) */
export function ahoraEn(zona, fecha = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: zona, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(fecha).map(x => [x.type, x.value]));
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
  return { dia, min: (+p.hour % 24) * 60 + +p.minute };
}
const aMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };

/* ¿Está abierto? Devuelve { abierto, cierra } o { abierto:false, abre:{ dentro (días), hora } } */
export function estadoHorario(horario, zona, fecha = new Date()) {
  const { dia, min } = ahoraEn(zona, fecha);
  const tramos = d => (horario[(d + 7) % 7] || []).map(([a, c]) => { const ia = aMin(a); let ic = aMin(c); if (ic <= ia) ic += 1440; return { ia, ic, a, c }; });
  for (const t of tramos(dia)) if (min >= t.ia && min < t.ic) return { abierto: true, cierra: t.c };
  for (const t of tramos(dia - 1)) if (t.ic > 1440 && min + 1440 < t.ic) return { abierto: true, cierra: t.c };
  for (let k = 0; k < 8; k++) for (const t of tramos(dia + k)) if (k > 0 || t.ia > min) return { abierto: false, abre: { dentro: k, hora: t.a, dia: (dia + k) % 7 } };
  return { abierto: false };
}

/* Puesta de sol (fórmula de la NOAA). Devuelve la hora en la zona del negocio, «hh:mm». */
export function atardecer(lat, lon, zona, fecha = new Date()) {
  const y = fecha.getFullYear(), n = Math.round((Date.UTC(y, fecha.getMonth(), fecha.getDate()) - Date.UTC(y, 0, 0)) / 864e5), g = 2 * Math.PI / 365 * (n - .5), r = Math.PI / 180;
  const eot = 229.18 * (.000075 + .001868 * Math.cos(g) - .032077 * Math.sin(g) - .014615 * Math.cos(2 * g) - .040849 * Math.sin(2 * g));
  const dec = .006918 - .399912 * Math.cos(g) + .070257 * Math.sin(g) - .006758 * Math.cos(2 * g) + .000907 * Math.sin(2 * g) - .002697 * Math.cos(3 * g) + .00148 * Math.sin(3 * g);
  const ha = Math.acos(Math.cos(90.833 * r) / (Math.cos(lat * r) * Math.cos(dec)) - Math.tan(lat * r) * Math.tan(dec)) / r;
  const d = new Date(Date.UTC(y, fecha.getMonth(), fecha.getDate()) + (720 - 4 * (lon - ha) - eot) * 6e4);
  return d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', timeZone: zona });
}

export const nombreDia = (d, loc) => new Date(Date.UTC(2024, 0, 7 + d)).toLocaleDateString(loc, { weekday: 'long', timeZone: 'UTC' });
