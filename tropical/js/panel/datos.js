/* ============================================================================
   DATOS DEL PANEL · todo sale de la agenda simulada compartida con la web (js/modulos/agenda.js)
   más lo que el visitante haya hecho en esta demo (sus reservas, lista de espera, respuestas…).
   Cada reserva simulada es una mesa ocupada en franjas seguidas (hasta 2 horas).
   Es una DEMOSTRACIÓN: datos de ejemplo, estables y guardados solo en este navegador.
   ============================================================================ */
import { MESAS, REGLAS } from '../../config/reservas.js?v=202611261733';
import { NOMBRES, CANALES, NOTAS, ALERGIAS_FRECUENTES, AUTOMATIZACIONES, OCASIONES_SIM } from '../../config/panel.js?v=202611261733';
import { RESENAS } from '../../config/resenas.js?v=202611261733';
import { ZONA, aMin, hash, hoyIso, sumarDias, diasEntre, diaDe, horasDe, completaForzada, ocupadaSim, enEsperaSim, avance, crecimiento, reservaValida, servicioDe } from '../modulos/agenda.js?v=202611261733';
import { ahoraEn } from '../nucleo/util.js?v=202611261733';
import { leer, leerLista } from '../nucleo/almacen.js?v=202611261733';

export const PLAZAS = MESAS.reduce((a, m) => a + m.plazas, 0);
export const NUM_MESAS = MESAS.length;
const LARGO = Math.round(REGLAS.duracion / REGLAS.intervalo);   // una reserva ocupa como mucho 4 franjas (2 horas)
const lerp = (a, b, k) => a + (b - a) * k;
const cache = new Map();

// ---- Reservas simuladas de un día ----
function crear(m, franjas, dia) {
  const h = franjas[0], id = `${dia.iso}|${m.id}|${h.hora}`, x = k => hash(`${id}|${k}`);
  const P = m.plazas, p = x('p');
  const personas = P <= 2 ? (p < .15 ? 1 : 2) : P === 4 ? (p < .35 ? 3 : 4) : P === 6 ? (p < .4 ? 5 : 6) : 6 + Math.floor(p * 3);
  const a = avance(dia), web = lerp(CANALES.web.antes, CANALES.web.ahora, a), wa = lerp(CANALES.whatsapp.antes, CANALES.whatsapp.ahora, a), c = x('c');
  const e = x('e'), o = x('o');
  return {
    id, fecha: dia.iso, hora: h.hora, min: h.min, servicio: h.servicio, franjas: franjas.length, mesa: m.id, zona: m.zona, personas,
    nombre: NOMBRES[Math.floor(x('nombre') * NOMBRES.length)],
    telefono: `+34 6${10 + Math.floor(x('t1') * 89)} ••• ${100 + Math.floor(x('t2') * 899)}`,
    canal: c < web ? 'web' : c < web + wa ? 'whatsapp' : 'telefono',
    desenlace: e < .03 ? 'liberada' : e < .045 ? 'noshow' : 'vino',     // qué pasa (o pasó) con la reserva
    confirmo: x('f') < .82,                                                // si respondió SÍ al recordatorio
    ocasion: o < .16 ? OCASIONES_SIM[Math.floor(o / .04)] : 'ninguna',
    alergias: x('a') < .12 ? [ALERGIAS_FRECUENTES[Math.floor(x('a2') * ALERGIAS_FRECUENTES.length)]] : [],
    nota: x('n') < .1 ? NOTAS[Math.floor(x('n2') * NOTAS.length)] : null,
    antelacion: Math.floor(Math.pow(x('ant'), 2) * 9),                     // días antes de la fecha en que se hizo
    minutoCreada: 9 * 60 + Math.floor(x('mc') * 13 * 60),
    simulada: true
  };
}
export function agendaSim(iso) {
  if (cache.has(iso)) return cache.get(iso);
  const dia = diaDe(iso), lista = [];
  if (dia.abierto) {
    const horas = horasDe(dia, { todas: true }), forzada = completaForzada(dia);
    for (const servicio of ['brunch', 'comida', 'sunset']) {
      const hs = horas.filter(h => h.servicio === servicio);
      for (const m of MESAS) {
        let racha = [];
        const cerrar = () => { for (let k = 0; k < racha.length; k += LARGO) lista.push(crear(m, racha.slice(k, k + LARGO), dia)); racha = []; };
        for (const h of hs) { if (h.hora === forzada || ocupadaSim(m, dia, h.hora, h.min)) racha.push(h); else cerrar(); }
        cerrar();
      }
    }
    lista.sort((a, b) => a.min - b.min || a.mesa.localeCompare(b.mesa));
  }
  // Días pasados: había menos reservas cuanto más atrás (la web nueva las ha ido haciendo crecer)
  const k = crecimiento(dia), quedan = k < 1 ? lista.filter(r => hash(`${r.id}|crece`) < k) : lista;
  cache.set(iso, quedan);
  return quedan;
}

// ---- Las reservas hechas en esta demo (formulario de la web) ----
function propiasDe(iso) {
  const dia = diaDe(iso), horas = horasDe(dia, { todas: true });
  return leerLista('reservas', reservaValida).filter(r => r.fecha === iso).map(r => {
    const h = horas.find(x => x.hora === r.hora);
    return {
      id: r.codigo, codigo: r.codigo, fecha: r.fecha, hora: r.hora, min: h ? h.min : aMin(r.hora), servicio: h ? h.servicio : servicioDe(aMin(r.hora)),
      franjas: LARGO, mesa: r.mesa, zona: r.zona, personas: r.personas, nombre: r.nombre, telefono: r.telefono, email: r.email, canal: 'web',
      ocasion: r.ocasion || 'ninguna', alergias: r.alergias || [], notaLibre: r.peticiones || '', seleccion: r.seleccion, whatsapp: r.whatsapp, mascota: !!r.mascota, senal: r.senal || 0,
      propia: true, estadoPropio: r.estado, creada: r.creada
    };
  });
}

// Estado de una reserva ahora mismo
export function estadoDe(r) {
  const hoy = hoyIso(), ahora = ahoraEn(ZONA).min, d = diasEntre(hoy, r.fecha);
  const ini = r.min, fin = r.min + r.franjas * REGLAS.intervalo;
  const fase = d < 0 || (d === 0 && ahora >= fin) ? 'pasada' : d === 0 && ahora >= ini ? 'ahora' : 'futura';
  if (r.propia) return r.estadoPropio === 'cancelada' ? 'cancelada' : fase === 'pasada' ? 'asistio' : fase === 'ahora' ? 'en-mesa' : 'confirmada';
  if (fase === 'pasada') return { vino: 'asistio', liberada: 'liberada', noshow: 'noshow' }[r.desenlace];
  if (fase === 'ahora') return r.desenlace === 'vino' ? 'en-mesa' : r.desenlace === 'liberada' ? 'liberada' : (ahora - ini > 20 ? 'noshow' : 'pendiente');
  const faltan = d * 1440 + ini - ahora;
  if (faltan <= 24 * 60) return r.desenlace === 'liberada' ? 'liberada' : r.confirmo ? 'confirmada' : 'pendiente';
  return 'confirmada';
}
const activa = r => !['cancelada', 'liberada'].includes(estadoDe(r));

// Todas las reservas de un día (simuladas + las de esta demo), con su estado
export function reservasDe(iso) {
  return [...agendaSim(iso), ...propiasDe(iso)].map(r => ({ ...r, estado: estadoDe(r) })).sort((a, b) => a.min - b.min || String(a.mesa).localeCompare(String(b.mesa)));
}

// Ocupación de mesas por franja (lo que ve el dueño en la gráfica)
export function ocupacion(iso) {
  const dia = diaDe(iso); if (!dia.abierto) return [];
  const lista = reservasDe(iso).filter(r => r.estado !== 'cancelada'), forzada = completaForzada(dia);
  return horasDe(dia, { todas: true }).map(h => {
    const enCurso = lista.filter(r => r.min <= h.min && h.min < r.min + r.franjas * REGLAS.intervalo);
    const mesas = new Set(enCurso.map(r => r.mesa || `x-${r.id}`));
    const ocupadas = Math.min(NUM_MESAS, mesas.size);
    return { ...h, mesas: ocupadas, personas: enCurso.reduce((a, r) => a + r.personas, 0), pct: Math.round(ocupadas / NUM_MESAS * 100), completa: h.hora === forzada || ocupadas >= NUM_MESAS };
  });
}

// Lista de espera del día: grupos simulados en la hora completa + los apuntados en esta demo
export function esperaDe(iso) {
  const dia = diaDe(iso), hora = completaForzada(dia), avisos = leer('panel-avisos', {}) || {};
  const sim = Array.from({ length: enEsperaSim(dia) }, (_, k) => {
    const id = `${iso}|E${k}`, x = s => hash(`${id}|${s}`);
    return { id, fecha: iso, hora, personas: 2 + Math.floor(x('p') * 3), nombre: NOMBRES[Math.floor(x('n') * NOMBRES.length)], posicion: k + 1, simulada: true };
  });
  const propias = leerLista('espera', reservaValida).filter(e => e.fecha === iso).map(e => ({ ...e, propia: true }));
  return [...sim, ...propias].map(e => ({ ...e, estado: avisos[e.id] ? 'avisada' : 'esperando', avisada: avisos[e.id] || null }))
    .sort((a, b) => a.hora.localeCompare(b.hora) || a.posicion - b.posicion);
}

// Resumen de un día para las tarjetas del panel
export function resumenDia(iso) {
  const lista = reservasDe(iso).filter(activa), oc = ocupacion(iso), tardes = oc.filter(h => h.servicio === 'sunset');
  const pico = oc.reduce((m, h) => h.pct > (m?.pct ?? -1) ? h : m, null);
  return {
    reservas: lista.length, personas: lista.reduce((a, r) => a + r.personas, 0),
    brunch: lista.filter(r => r.servicio === 'brunch').length, comida: lista.filter(r => r.servicio === 'comida').length, sunset: lista.filter(r => r.servicio === 'sunset').length,
    camas: lista.filter(r => r.zona === 'camas').length,
    ocupSunset: tardes.length ? Math.round(tardes.reduce((a, h) => a + h.pct, 0) / tardes.length) : 0,
    pico, espera: esperaDe(iso).filter(e => e.estado === 'esperando'),
    pendientes: lista.filter(r => r.estado === 'pendiente').length
  };
}

// ---- Tendencias ----
export const lunesDe = iso => sumarDias(iso, -((diaDe(iso).wd + 6) % 7));
const cuenta = iso => reservasDe(iso).filter(activa).length;
export function semanas(n = 12) {
  const lunes = lunesDe(hoyIso());
  return Array.from({ length: n }, (_, k) => {
    const desde = sumarDias(lunes, -7 * (n - 1 - k));
    return { desde, total: Array.from({ length: 7 }, (_, j) => cuenta(sumarDias(desde, j))).reduce((a, b) => a + b, 0), actual: k === n - 1 };
  });
}
export function canales(dias = 30) {
  const hoy = hoyIso(), c = { web: 0, whatsapp: 0, telefono: 0 };
  for (let k = 0; k < dias; k++) reservasDe(sumarDias(hoy, -k)).forEach(r => { c[r.canal]++; });
  return c;
}
// Mes en curso (hasta hoy): reservas, no-shows evitados, no-shows y mensajes automáticos
export function mesEnCurso(desplazamiento = 0) {
  const hoy = hoyIso(), [Y, M] = hoy.split('-').map(Number), ini = new Date(Date.UTC(Y, M - 1 + desplazamiento, 1)), fin = new Date(Date.UTC(Y, M + desplazamiento, 0));
  const desde = ini.toISOString().slice(0, 10), hasta = desplazamiento === 0 ? hoy : fin.toISOString().slice(0, 10);
  const r = { reservas: 0, liberadas: 0, noshows: 0, asistieron: 0, recordatorios: 0, desde, hasta };
  for (let iso = desde; iso <= hasta; iso = sumarDias(iso, 1)) reservasDe(iso).forEach(x => {
    r.reservas++;
    if (x.estado === 'liberada') r.liberadas++;
    if (x.estado === 'noshow') r.noshows++;
    if (x.estado === 'asistio') r.asistieron++;
    if (x.simulada && x.antelacion > 0) r.recordatorios++;
  });
  return r;
}
// Mensajes automáticos del mes por automatización (para el panel de automatizaciones)
export function mensajesMes() {
  const m = mesEnCurso(), espera = Math.round(m.liberadas * .8);
  const n = { confirmacion: m.reservas, recordatorio: m.recordatorios, lluvia: Math.round(m.recordatorios * .06), valoracion: Math.round(m.asistieron * .9), espera };
  const minutos = AUTOMATIZACIONES.reduce((a, x) => a + (n[x.id] || 0) * x.minutos, 0);
  return { ...n, total: Object.values(n).reduce((a, b) => a + b, 0), horas: Math.round(minutos / 60), mes: m };
}

// ---- Actividad reciente (lo simulado + lo hecho en esta demo) ----
export function actividad(max = 9) {
  const hoy = hoyIso(), ahora = ahoraEn(ZONA).min, ev = [];
  // Momento de un suceso (día y minuto en la hora del local), contado desde ahora
  const cuando = (iso, min) => Date.now() + (diasEntre(hoy, iso) * 1440 + min - ahora) * 6e4;
  // Reservas nuevas hechas hoy y ayer (para los próximos días)
  for (let k = 0; k <= 9; k++) agendaSim(sumarDias(hoy, k)).forEach(r => {
    const creadaIso = sumarDias(r.fecha, -r.antelacion), d = diasEntre(hoy, creadaIso);
    if ((d === 0 && r.minutoCreada <= ahora) || d === -1) ev.push({ tipo: 'reserva', r, t: cuando(creadaIso, r.minutoCreada) });
  });
  // Recordatorios de mañana (lote de las 12:00) y respuestas
  const manana = sumarDias(hoy, 1), lote = agendaSim(manana).filter(r => r.antelacion > 0);
  if (lote.length && ahora >= 12 * 60) {
    ev.push({ tipo: 'recordatorios', n: lote.length, t: cuando(hoy, 12 * 60) });
    lote.filter(r => r.confirmo).slice(0, 3).forEach((r, i) => ev.push({ tipo: 'confirma', r, t: cuando(hoy, 12 * 60 + 7 + i * 11) }));
  }
  // Reseñas de ayer y de hoy
  RESENAS.filter(r => r.hace <= 1).forEach(r => ev.push({ tipo: 'resena', resena: r, t: cuando(sumarDias(hoy, -r.hace), 11 * 60 + 40) }));
  // Lo hecho en esta demo
  leerLista('reservas', reservaValida).forEach(r => ev.push({ tipo: r.estado === 'cancelada' ? 'propia-cancelada' : 'propia', r, t: Date.parse(r.cancelada || r.modificada || r.creada) }));
  leerLista('espera', reservaValida).forEach(e => ev.push({ tipo: 'propia-espera', r: e, t: Date.parse(e.creada) }));
  const pd = leer('plato-dia'); if (pd && pd.publicado) ev.push({ tipo: 'plato', d: pd, t: Date.parse(pd.publicado) });
  const cd = leer('coctel-dia'); if (cd && cd.publicado) ev.push({ tipo: 'coctel', d: cd, t: Date.parse(cd.publicado) });
  leerLista('eventos', reservaValida).forEach(e => ev.push({ tipo: 'evento', e, t: Date.parse(e.creada) }));
  Object.entries(leer('respuestas', {}) || {}).forEach(([id, p]) => ev.push({ tipo: 'respuesta', resena: RESENAS.find(r => r.id === id), t: Date.parse(p.fecha) }));
  Object.entries(leer('panel-avisos', {}) || {}).forEach(([id, f]) => ev.push({ tipo: 'aviso-espera', id, t: Date.parse(f) }));
  leerLista('solicitudes').forEach(s => ev.push({ tipo: 'solicitud', s, t: Date.parse(s.creada) }));
  return ev.filter(e => e.t && e.t <= Date.now() + 6e4).sort((a, b) => b.t - a.t).slice(0, max);
}
