/* PANEL · AUTOMATIZACIONES: los mensajes que salen solos por WhatsApp (confirmación, recordatorio 24 h antes,
   petición de reseña y aviso a la lista de espera), con lo que han conseguido este mes, el tiempo que ahorran
   y cómo le llega cada mensaje al cliente. Se pueden pausar (demostración: no se envía nada de verdad). */
import { AUTOMATIZACIONES } from '../../config/panel.js?v=202611261733';
import { MENSAJES, ZONAS, TEMPERATURAS } from '../../config/reservas.js?v=202611261733';
import { t } from '../nucleo/i18n.js?v=202611261733';
import { $, $$ } from '../nucleo/util.js?v=202611261733';
import { leer, guardar } from '../nucleo/almacen.js?v=202611261733';
import { icono } from '../modulos/iconos.js?v=202611261733';
import { tx } from '../modulos/carta-util.js?v=202611261733';
import { crearTelefono } from '../modulos/mensajes.js?v=202611261733';
import { mensajesMes } from './datos.js?v=202611261733';
import { nf, pastilla, fechaLarga, fechaCorta, primerDiaAbierto, personasTxt } from './comun.js?v=202611261733';
import { atardecerDe } from '../modulos/agenda.js?v=202611261733';

export function vistaAutomatizaciones(v, ctx) {
  const st = ctx.estado;
  st.autoSel = st.autoSel || 'confirmacion';
  const n = mensajesMes(), m = n.mes, confirman = m.recordatorios ? Math.round((1 - (m.liberadas + m.noshows) / m.recordatorios) * 100) : 0;
  const resenas = Math.round(n.valoracion * .04);
  const resultado = {
    confirmacion: t('pn_res_confirmacion'),
    recordatorio: t('pn_res_recordatorio', { n: nf(m.liberadas), p: confirman }),
    lluvia: t('pn_res_lluvia', { n: nf(n.lluvia) }),
    valoracion: t('pn_res_valoracion', { n: nf(resenas) }),
    espera: t('pn_res_espera', { n: nf(n.espera) })
  };
  const activas = () => leer('automatizaciones', {}) || {};

  v.innerHTML = `
    <p class="pn-intro">${t('pn_auto_intro')}</p>
    <h2 class="sr">${t('pn_este_mes')}</h2>
    <div class="pn-kpis">
      <article class="pn-kpi"><h3 class="pn-kpi-t">${t('pn_k_mensajes')}</h3><p class="pn-kpi-v">${nf(n.total)}</p><p class="pn-kpi-x">${t('pn_desde', { d: fechaCorta(m.desde) })}</p></article>
      <article class="pn-kpi"><h3 class="pn-kpi-t">${t('pn_k_horas')}</h3><p class="pn-kpi-v">${nf(n.horas)} h</p><p class="pn-kpi-x">${t('pn_horas_txt')}</p></article>
      <article class="pn-kpi"><h3 class="pn-kpi-t">${t('pn_k_noshows')}</h3><p class="pn-kpi-v">${nf(m.liberadas)}</p><p class="pn-kpi-x">${t('pn_noshows_corto')}</p></article>
      <article class="pn-kpi"><h3 class="pn-kpi-t">${t('pn_k_resenas_nuevas')}</h3><p class="pn-kpi-v">${nf(resenas)}</p><p class="pn-kpi-x">${t('pn_resenas_txt')}</p></article>
    </div>
    <div class="pn-rejilla dos-uno">
      <ul class="pn-autos"></ul>
      <aside class="pn-tarjeta pn-tel-caja" aria-labelledby="pn-tel-t">
        <h2 class="pn-h3" id="pn-tel-t">${t('pn_asi_llega')}</h2>
        <p class="pn-nota pn-tel-nombre"></p>
        <div class="pn-tel"></div>
        <p class="pn-nota">${icono('mensaje', { tam: 15 })} ${t('ms_simulacion')}</p>
      </aside>
    </div>`;

  function pintarLista() {
    const act = activas();
    $('.pn-autos', v).innerHTML = AUTOMATIZACIONES.map(a => {
      const on = act[a.id] !== false;
      return `<li class="pn-tarjeta pn-auto${on ? '' : ' pausada'}">
        <div class="pn-auto-cab">
          <span class="pn-auto-i">${icono(a.icono)}</span>
          <div><h3 class="pn-h3">${t('pn_auto_' + a.id)}</h3>${pastilla(on ? 'activa' : 'pausada')}</div>
          <label class="interruptor"><input type="checkbox" data-auto="${a.id}" ${on ? 'checked' : ''}><span class="sr">${t('pn_auto_interruptor', { n: t('pn_auto_' + a.id) })}</span></label>
        </div>
        <p class="pn-auto-txt">${t('pn_auto_' + a.id + '_txt')}</p>
        <ol class="pn-flujo">
          <li>${icono('rayo', { tam: 16 })}<span>${t('pn_auto_' + a.id + '_cuando')}</span></li>
          <li>${icono('mensaje', { tam: 16 })}<span>${t('pn_auto_' + a.id + '_que')}</span></li>
          <li>${icono('check', { tam: 16 })}<span>${t('pn_auto_' + a.id + '_res')}</span></li>
        </ol>
        <dl class="pn-ind dos"><div><dt>${t('pn_enviados_mes')}</dt><dd>${nf(n[a.id])}</dd></div><div><dt>${t('pn_resultado')}</dt><dd>${resultado[a.id]}</dd></div></dl>
        <button type="button" class="btn pequeno secundario pn-ver-msg" data-id="${a.id}" aria-pressed="${st.autoSel === a.id}">${icono('mensaje')}<span>${t('pn_ver_mensaje')}</span></button>
      </li>`;
    }).join('');
  }

  // El teléfono enseña el mensaje de la automatización elegida, con datos de ejemplo
  const tel = crearTelefono($('.pn-tel', v));
  function pintarTelefono(animar) {
    const dia = primerDiaAbierto(), vals = { n: 'Lucía', f: fechaLarga(dia), h: '19:30', p: personasTxt(4), m: `${t('rs_cama', { m: 'C3' })} · ${tx(ZONAS.camas.nombre)}`, c: 'MO·7K2Q', o: 2, s: atardecerDe(dia), t: `${TEMPERATURAS[new Date(`${dia}T12:00:00Z`).getUTCMonth()]} °C` };
    const txt = k => tx(MENSAJES[k]).replace(/\{(\w)\}/g, (_, x) => vals[x] ?? '');
    const B = {
      confirmacion: [{ de: 'local', texto: txt('confirmacion'), hora: '18:42', nota: t('pn_auto_confirmacion') }],
      recordatorio: [{ de: 'local', texto: txt('recordatorio'), hora: '19:30', nota: t('pn_auto_recordatorio') }, { de: 'cliente', texto: tx(MENSAJES.respuestaSi), hora: '19:36' }, { de: 'local', texto: tx(MENSAJES.graciasSi), hora: '19:36' }],
      lluvia: [{ de: 'local', texto: txt('lluvia'), hora: '10:00', nota: t('pn_auto_lluvia') }, { de: 'cliente', texto: tx(MENSAJES.respuestaLluvia), hora: '10:06' }, { de: 'local', texto: tx(MENSAJES.graciasLluvia), hora: '10:07' }],
      valoracion: [{ de: 'local', texto: txt('valoracion'), hora: '12:00', nota: t('pn_auto_valoracion') }, { de: 'cliente', texto: tx(MENSAJES.respuestaValoracion), hora: '12:20' }],
      espera: [{ de: 'local', texto: txt('espera'), hora: '19:15', nota: t('pn_auto_espera') }, { de: 'local', texto: txt('mesaLibre'), hora: '20:31' }, { de: 'cliente', texto: tx(MENSAJES.respuestaSi), hora: '20:32' }]
    };
    const on = activas()[st.autoSel] !== false;
    $('.pn-tel-nombre', v).innerHTML = `<b>${t('pn_auto_' + st.autoSel)}</b>${on ? '' : ` · ${t('pn_auto_pausada_nota')}`}`;
    tel.mostrar(B[st.autoSel], { animar });
  }

  v.addEventListener('change', e => {
    const c = e.target.closest('[data-auto]'); if (!c) return;
    const act = activas(); if (c.checked) delete act[c.dataset.auto]; else act[c.dataset.auto] = false;
    guardar('automatizaciones', act);
    ctx.aviso(t(c.checked ? 'pn_auto_on' : 'pn_auto_off', { n: t('pn_auto_' + c.dataset.auto) }));
    pintarLista(); pintarTelefono(false);
    $(`[data-auto="${c.dataset.auto}"]`, v)?.focus();
  });
  v.addEventListener('click', e => {
    const b = e.target.closest('.pn-ver-msg'); if (!b) return;
    st.autoSel = b.dataset.id;
    $$('.pn-ver-msg', v).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    pintarTelefono(true);
    if (matchMedia('(max-width: 1080px)').matches) $('.pn-tel-caja', v).scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  pintarLista(); pintarTelefono(false);
}
