/* PANEL · RESUMEN (el tablero): el servicio del día elegido, la evolución de las reservas,
   de dónde llegan, los no-shows evitados, las reseñas recientes con su respuesta sugerida y la actividad. */
import { RESENAS, RESUMEN_RESENAS } from '../../config/resenas.js?v=202611261733';
import { t } from '../nucleo/i18n.js?v=202611261733';
import { $, $$ } from '../nucleo/util.js?v=202611261733';
import { leer, guardar } from '../nucleo/almacen.js?v=202611261733';
import { icono } from '../modulos/iconos.js?v=202611261733';
import { tx, platoPorId } from '../modulos/carta-util.js?v=202611261733';
import { COCTELES } from '../../config/carta.js?v=202611261733';
import { ZONA, hoyIso, sumarDias, diaDe } from '../modulos/agenda.js?v=202611261733';
import { ahoraEn } from '../nucleo/util.js?v=202611261733';
import { estrellas, haceTexto, respuestaDe, respuestaSugerida, publicadas, nombreDe, numero } from '../modulos/resenas-util.js?v=202611261733';
import { columnas, linea, segmentos, chispa, medidor } from '../modulos/graficas.js?v=202611261733';
import { resumenDia, ocupacion, reservasDe, semanas, canales, mesEnCurso, actividad, NUM_MESAS } from './datos.js?v=202611261733';
import { esc, nf, fechaMedia, fechaCorta, diaSemana, delta, botonesDias, primerDiaAbierto, filaReserva, fichaReserva, haceRel, personasTxt } from './comun.js?v=202611261733';

export function vistaResumen(v, ctx) {
  const st = ctx.estado;
  if (!st.dia || !diaDe(st.dia).abierto || st.dia < hoyIso()) st.dia = primerDiaAbierto();
  const quitar = [];

  v.innerHTML = `
    <section class="pn-sec" aria-labelledby="pn-s-dia">
      <div class="pn-sec-cab"><div><h2 class="pn-h2" id="pn-s-dia"></h2><p class="pn-sub pn-sub-dia"></p></div></div>
      <div class="pn-dias" role="group" aria-label="${t('pn_elegir_dia')}"></div>
      <div class="pn-kpis pn-kpis-dia"></div>
      <div class="pn-rejilla dos-uno">
        <figure class="gf pn-tarjeta gf-ocupacion">
          <figcaption class="gf-cab"><div><h3 class="gf-tit">${t('pn_g_ocupacion')}</h3><p class="gf-sub"></p></div>
            <button type="button" class="gf-ver" aria-pressed="false">${icono('tabla', { tam: 16 })}<span>${t('pn_tabla')}</span></button></figcaption>
          <div class="gf-lienzo"></div><div class="gf-tabla" hidden></div>
        </figure>
        <section class="pn-tarjeta pn-agenda" aria-labelledby="pn-agenda-t">
          <div class="pn-tarjeta-cab"><h3 class="pn-h3" id="pn-agenda-t"></h3></div>
          <ul class="pn-filas"></ul>
          <button type="button" class="btn pequeno secundario pn-todas">${icono('lista')}<span></span></button>
        </section>
      </div>
    </section>

    <section class="pn-sec" aria-labelledby="pn-s-evo">
      <div class="pn-sec-cab"><div><h2 class="pn-h2" id="pn-s-evo">${t('pn_s_evolucion')}</h2><p class="pn-sub">${t('pn_s_evolucion_sub')}</p></div></div>
      <div class="pn-rejilla dos-uno">
        <figure class="gf pn-tarjeta gf-evolucion">
          <figcaption class="gf-cab"><div><h3 class="gf-tit">${t('pn_g_evolucion')}</h3><p class="gf-sub"></p></div>
            <button type="button" class="gf-ver" aria-pressed="false">${icono('tabla', { tam: 16 })}<span>${t('pn_tabla')}</span></button></figcaption>
          <div class="gf-lienzo"></div><div class="gf-tabla" hidden></div>
        </figure>
        <div class="pn-col pn-kpis-col"></div>
      </div>
      <figure class="gf pn-tarjeta gf-canales">
        <figcaption class="gf-cab"><div><h3 class="gf-tit">${t('pn_g_canales')}</h3><p class="gf-sub"></p></div>
          <button type="button" class="gf-ver" aria-pressed="false">${icono('tabla', { tam: 16 })}<span>${t('pn_tabla')}</span></button></figcaption>
        <div class="gf-lienzo"></div><div class="gf-tabla" hidden></div>
      </figure>
    </section>

    <section class="pn-sec" aria-labelledby="pn-s-rep">
      <h2 class="sr" id="pn-s-rep">${t('pn_s_reputacion')}</h2>
      <div class="pn-rejilla uno-uno">
        <section class="pn-tarjeta pn-res-recientes" aria-labelledby="pn-rr-t"></section>
        <section class="pn-tarjeta pn-actividad" aria-labelledby="pn-act-t"></section>
      </div>
    </section>`;

  // ---------- El día ----------
  function pintarDia() {
    const iso = st.dia, r = resumenDia(iso), antes = resumenDia(sumarDias(iso, -7)), dSem = diaSemana(sumarDias(iso, -7));
    const hoy = hoyIso(), hoyCerrado = !diaDe(hoy).abierto;
    $('#pn-s-dia', v).textContent = iso === hoy ? t('pn_servicio_hoy') : t('pn_servicio_de', { d: fechaMedia(iso) });
    $('.pn-sub-dia', v).textContent = hoyCerrado ? t('pn_hoy_cerrado', { d: diaSemana(hoy) }) : t('pn_sub_dia');
    $('.pn-dias', v).innerHTML = botonesDias(iso);
    const pico = r.pico ? (r.pico.completa ? t('pn_pico_completo', { h: r.pico.hora }) : t('pn_pico', { h: r.pico.hora, p: r.pico.pct })) : '';
    $('.pn-kpis-dia', v).innerHTML = `
      <article class="pn-kpi"><h3 class="pn-kpi-t">${t('pn_k_reservas')}</h3><p class="pn-kpi-v">${nf(r.reservas)}</p>
        ${delta(r.reservas, antes.reservas, t('pn_vs_dia', { d: dSem }))}<p class="pn-kpi-x">${t('pn_turnos', { a: r.brunch, b: r.comida, c: r.sunset })}</p></article>
      <article class="pn-kpi"><h3 class="pn-kpi-t">${t('pn_k_personas')}</h3><p class="pn-kpi-v">${nf(r.personas)}</p>
        ${delta(r.personas, antes.personas, t('pn_vs_dia', { d: dSem }))}<p class="pn-kpi-x">${t('pn_pendientes', { n: r.pendientes })}</p></article>
      <article class="pn-kpi"><h3 class="pn-kpi-t">${t('pn_k_ocupacion')}</h3><p class="pn-kpi-v">${nf(r.ocupSunset)} %</p>
        ${medidor(r.ocupSunset, 100, t('pn_k_ocupacion'))}<p class="pn-kpi-x">${pico}</p></article>
      <article class="pn-kpi"><h3 class="pn-kpi-t">${t('pn_k_espera')}</h3><p class="pn-kpi-v">${nf(r.espera.length)}</p>
        <p class="pn-kpi-x">${r.espera.length ? t('pn_espera_txt', { h: r.espera[0].hora, n: r.espera.reduce((a, e) => a + e.personas, 0) }) : t('pn_espera_nadie')}</p>
        ${r.espera.length ? `<button type="button" class="enlace pn-ir-espera">${t('pn_gestionar')}</button>` : ''}</article>`;
    // Gráfica: ocupación de mesas por franja
    const oc = ocupacion(iso), datos = [];
    oc.forEach((h, i) => {
      if (i && h.servicio !== oc[i - 1].servicio) datos.push({ hueco: true });
      datos.push({ etiqueta: h.hora, valor: h.pct, grupo: !i || h.servicio !== oc[i - 1].servicio ? t('rs_' + h.servicio) : undefined,
        texto: `${t('pn_mesas_de', { n: h.mesas, t: NUM_MESAS })} · ${personasTxt(h.personas)}${h.completa ? ` · ${t('h_completo')}` : ''}` });
    });
    const fig = $('.gf-ocupacion', v);
    $('.gf-sub', fig).textContent = t('pn_g_ocupacion_sub', { d: fechaMedia(iso) });
    quitar.push(columnas(fig, { datos, tope: 100, formato: x => `${nf(x)} %`, nombre: t('pn_g_ocupacion'),
      tabla: { titulo: t('pn_g_ocupacion'), columnas: [t('f_hora'), t('pn_k_ocupacion_c'), t('pn_mesas'), t('f_personas')], filas: oc.map(h => [h.hora, `${h.pct} %`, `${h.mesas} / ${NUM_MESAS}`, String(h.personas)]) } }));
    // Agenda: las próximas reservas del día
    const lista = reservasDe(iso), minAhora = ahoraEn(ZONA).min;
    const proximas = (iso === hoy ? lista.filter(x => x.min + 30 >= minAhora) : lista).slice(0, 6);
    $('#pn-agenda-t', v).textContent = iso === hoy ? t('pn_proximas_hoy') : t('pn_proximas_de', { d: fechaMedia(iso) });
    $('.pn-agenda .pn-filas', v).innerHTML = proximas.length ? proximas.map(filaReserva).join('') : `<li class="pn-vacio">${t('pn_sin_reservas')}</li>`;
    $('.pn-todas span', v).textContent = t('pn_ver_todas', { n: lista.length });
    $('.pn-agenda .pn-filas', v).__lista = lista;
  }
  v.addEventListener('click', e => {
    const d = e.target.closest('.pn-dia'); if (d && !d.disabled) { st.dia = d.dataset.iso; quitar.splice(0).forEach(f => f && f()); pintarDia(); pintarEvolucion(); return; }
    const f = e.target.closest('.pn-fila'); if (f) { const r = $('.pn-agenda .pn-filas', v).__lista.find(x => x.id === f.dataset.id); if (r) fichaReserva(ctx, r); return; }
    if (e.target.closest('.pn-todas')) { ctx.ir('reservas'); return; }
    if (e.target.closest('.pn-ir-espera')) { st.verEspera = true; ctx.ir('reservas'); }
  });

  // ---------- Evolución, semana, no-shows y canales ----------
  function pintarEvolucion() {
    const s = semanas(12), u = s[s.length - 1], p = s[s.length - 2], primera = s[0];
    const fig = $('.gf-evolucion', v);
    $('.gf-sub', fig).innerHTML = `${t('pn_g_evolucion_sub')} · ${t('pn_crecimiento', { p: nf(Math.round((u.total - primera.total) / primera.total * 100)) })}`;
    quitar.push(linea(fig, { puntos: s.map(x => ({ valor: x.total, corta: fechaCorta(x.desde), etiqueta: `${t('pn_semana_del', { d: fechaCorta(x.desde) })}${x.actual ? ` (${t('pn_esta_semana')})` : ''}` })),
      nombre: t('pn_g_evolucion'), textoUltimo: t('pn_esta_semana'),
      tabla: { titulo: t('pn_g_evolucion'), columnas: [t('pn_semana'), t('pn_k_reservas')], filas: s.map(x => [t('pn_semana_del', { d: fechaCorta(x.desde) }), nf(x.total)]) } }));
    const meses = [-5, -4, -3, -2, -1, 0].map(k => mesEnCurso(k)), m = meses[5], ma = meses[4];
    const tasa = m.reservas ? m.noshows / m.reservas * 100 : 0;
    $('.pn-kpis-col', v).innerHTML = `
      <article class="pn-kpi con-chispa"><div><h3 class="pn-kpi-t">${t('pn_k_semana')}</h3><p class="pn-kpi-v">${nf(u.total)}</p>
        ${delta(u.total, p.total, t('pn_vs_semana'))}</div>${chispa(s.map(x => x.total))}</article>
      <article class="pn-kpi con-chispa"><div><h3 class="pn-kpi-t">${t('pn_k_noshows')}</h3><p class="pn-kpi-v">${nf(m.liberadas)}</p>
        <p class="pn-kpi-x">${t('pn_noshows_txt', { n: nf(m.noshows), p: nf(tasa, 1) })}</p></div>${chispa(meses.map(x => x.liberadas))}</article>
      <article class="pn-kpi"><h3 class="pn-kpi-t">${t('pn_k_valoracion')}</h3><p class="pn-kpi-v">${numero(RESUMEN_RESENAS.media)}</p>
        ${delta(RESUMEN_RESENAS.media, RESUMEN_RESENAS.mediaAntes, t('pn_vs_3meses'), { porcentaje: false, dec: 1 })}<p class="pn-kpi-x">${estrellas(RESUMEN_RESENAS.media, { tam: 15 })} ${t('re_total', { n: nf(RESUMEN_RESENAS.total) })}</p></article>`;
    const c = canales(30), fc = $('.gf-canales', v), total = c.web + c.whatsapp + c.telefono;
    $('.gf-sub', fc).textContent = t('pn_g_canales_sub', { p: nf(Math.round((c.web + c.whatsapp) / total * 100)) });
    const partes = [{ nombre: t('pn_canal_web'), valor: c.web, color: 'var(--serie-1)' }, { nombre: t('pn_canal_whatsapp'), valor: c.whatsapp, color: 'var(--serie-2)' }, { nombre: t('pn_canal_telefono'), valor: c.telefono, color: 'var(--serie-3)' }];
    quitar.push(segmentos(fc, { partes, nombre: t('pn_g_canales'), formato: x => t('pn_n_reservas', { n: nf(x) }),
      tabla: { titulo: t('pn_g_canales'), columnas: [t('pn_canal'), t('pn_k_reservas'), '%'], filas: partes.map(x => [x.nombre, nf(x.valor), `${Math.round(x.valor / total * 100)} %`]) } }));
  }

  // ---------- Reseñas recientes con respuesta sugerida ----------
  let variante = 0;
  function pintarResenas() {
    const caja = $('.pn-res-recientes', v), pub = publicadas();
    const recientes = [...RESENAS].sort((a, b) => a.hace - b.hace).slice(0, 3), pendiente = [...RESENAS].sort((a, b) => a.hace - b.hace).find(r => !respuestaDe(r, pub));
    const sinResp = RESENAS.filter(r => !respuestaDe(r, pub)).length;
    caja.innerHTML = `
      <div class="pn-tarjeta-cab"><h3 class="pn-h3" id="pn-rr-t">${t('pn_resenas_recientes')}</h3>${sinResp ? `<span class="pn-est atencion">${icono('aviso', { tam: 14, grosor: 2 })}<span>${t('pn_sin_responder_n', { n: sinResp })}</span></span>` : ''}</div>
      <ul class="pn-mini-res">${recientes.map(r => `<li><div>${estrellas(r.estrellas, { tam: 14 })}<b>${esc(r.autor)}</b><small>${haceTexto(r.hace)}</small></div><p>${esc(tx(r.texto))}</p></li>`).join('')}</ul>
      ${pendiente ? `<div class="pn-sugerida">
        <p class="pn-sug-t">${icono('editar', { tam: 16 })}<span>${t('pn_sugerida_para', { n: esc(pendiente.autor) })}</span><span class="pn-sug-est">${estrellas(pendiente.estrellas, { tam: 13 })}</span></p>
        <blockquote>${esc(respuestaSugerida(pendiente, variante))}</blockquote>
        <div class="pn-acciones"><button type="button" class="btn pequeno pn-publicar" data-id="${pendiente.id}">${icono('check')}<span>${t('pn_publicar_resp')}</span></button>
          <button type="button" class="btn pequeno secundario pn-otra">${icono('repetir')}<span>${t('pn_otra')}</span></button>
          <button type="button" class="enlace pn-a-resenas">${t('pn_editar_resenas')}</button></div></div>` : `<p class="pn-nota">${t('pn_todas_respondidas')}</p>`}`;
  }
  $('.pn-res-recientes', v).addEventListener('click', e => {
    if (e.target.closest('.pn-otra')) { variante++; pintarResenas(); $('.pn-otra', v)?.focus(); }
    if (e.target.closest('.pn-a-resenas')) ctx.ir('resenas');
    const b = e.target.closest('.pn-publicar');
    if (b) { const pub = publicadas(); pub[b.dataset.id] = { variante, fecha: new Date().toISOString() }; guardar('respuestas', pub); variante = 0; ctx.aviso(t('pn_resp_publicada')); pintarResenas(); pintarActividad(); ctx.refrescarBarra(); }
  });

  // ---------- Actividad ----------
  const TXT = {
    reserva: e => t('pn_a_reserva', { n: esc(e.r.nombre), p: e.r.personas, d: fechaMedia(e.r.fecha), h: e.r.hora }),
    recordatorios: e => t('pn_a_recordatorios', { n: e.n }),
    confirma: e => t('pn_a_confirma', { n: esc(e.r.nombre) }),
    resena: e => t('pn_a_resena', { n: esc(e.resena.autor), e: e.resena.estrellas }),
    propia: e => t('pn_a_propia', { n: esc(e.r.nombre), c: e.r.codigo }),
    'propia-cancelada': e => t('pn_a_propia_cancelada', { c: e.r.codigo }),
    'propia-espera': e => t('pn_a_propia_espera', { n: esc(e.r.nombre), h: e.r.hora }),
    plato: e => t('pn_a_plato', { p: esc(tx(platoPorId(e.d.plato)?.nombre)) }),
    coctel: e => t('pn_a_coctel', { p: esc(tx(COCTELES.find(c => c.id === e.d.id)?.nombre)) }),
    evento: e => t('pn_a_evento', { n: esc(e.e.dj), d: fechaMedia(e.e.fecha) }),
    respuesta: e => t('pn_a_respuesta', { n: esc(e.resena?.autor || '') }),
    'aviso-espera': () => t('pn_a_aviso_espera'),
    solicitud: e => t('pn_a_solicitud', { n: esc(e.s.nombre), e: esc(e.s.empresa || '—'), p: e.s.personas, d: fechaMedia(e.s.fecha) })
  };
  const ICONO = { coctel: 'coctel', evento: 'sol', reserva: 'calendario', recordatorios: 'reloj', confirma: 'check', resena: 'estrella', propia: 'calendario', 'propia-cancelada': 'cerrar', 'propia-espera': 'personas', plato: 'plato', respuesta: 'mensaje', 'aviso-espera': 'mensaje', solicitud: 'personas' };
  function pintarActividad() {
    const todos = actividad(1000), ev = todos.slice(0, 8), hace24 = Date.now() - 864e5;
    const nuevasHoy = todos.filter(e => (e.tipo === 'reserva' || e.tipo === 'propia') && e.t > hace24).length;
    const m = mesEnCurso();
    $('.pn-actividad', v).innerHTML = `
      <div class="pn-tarjeta-cab"><h3 class="pn-h3" id="pn-act-t">${t('pn_actividad')}</h3><span class="pn-vivo"><i></i>${t('pn_en_directo')}</span></div>
      <dl class="pn-ind">
        <div><dt>${t('pn_i_nuevas')}</dt><dd>${nf(nuevasHoy)}</dd></div>
        <div><dt>${t('pn_i_mensajes')}</dt><dd>${nf(m.reservas + m.recordatorios + m.asistieron)}</dd></div>
        <div><dt>${t('pn_i_resenas')}</dt><dd>${nf(Math.round(m.asistieron * .04))}</dd></div>
      </dl>
      <ol class="pn-feed">${ev.map(e => `<li class="${e.tipo.startsWith('propia') || ['plato', 'coctel', 'evento', 'respuesta', 'aviso-espera', 'solicitud'].includes(e.tipo) ? 'tuya' : ''}"><span class="pn-feed-i">${icono(ICONO[e.tipo] || 'campana', { tam: 16 })}</span><p>${TXT[e.tipo] ? TXT[e.tipo](e) : ''}</p><time>${haceRel(e.t)}</time></li>`).join('') || `<li class="pn-vacio">${t('pn_sin_actividad')}</li>`}</ol>`;
  }

  pintarDia(); pintarEvolucion(); pintarResenas(); pintarActividad();
  // Si en otra pestaña se reserva o se responde, el tablero se pone al día
  const alAlmacen = e => { if (['reservas', 'espera', 'respuestas', 'plato-dia', 'coctel-dia', 'eventos'].includes(e.detail?.clave)) { pintarResenas(); pintarActividad(); } };
  const alStorage = e => { if (e.key && e.key.startsWith('monstera-')) { quitar.splice(0).forEach(f => f && f()); pintarDia(); pintarEvolucion(); pintarResenas(); pintarActividad(); } };
  addEventListener('almacen', alAlmacen); addEventListener('storage', alStorage);
  const reloj = setInterval(pintarActividad, 60000);
  return { destruir() { quitar.forEach(f => f && f()); removeEventListener('almacen', alAlmacen); removeEventListener('storage', alStorage); clearInterval(reloj); } };
}
