/* PANEL · RESEÑAS: valoración media, reparto por estrellas, desglose por aspectos y la lista de reseñas
   con su RESPUESTA SUGERIDA (se puede editar o pedir otra). «Publicar» la enseña en la web al momento.
   Todas las reseñas son de ejemplo. */
import { RESENAS, RESUMEN_RESENAS, ASPECTOS } from '../../config/resenas.js?v=202611261733';
import { t } from '../nucleo/i18n.js?v=202611261733';
import { $, $$ } from '../nucleo/util.js?v=202611261733';
import { guardar } from '../nucleo/almacen.js?v=202611261733';
import { icono } from '../modulos/iconos.js?v=202611261733';
import { estrellas, haceTexto, textoResaltado, respuestaDe, respuestaSugerida, opcionesRespuesta, publicadas, numero } from '../modulos/resenas-util.js?v=202611261733';
import { medidor } from '../modulos/graficas.js?v=202611261733';
import { esc, nf, delta, pastilla } from './comun.js?v=202611261733';

const FILTROS = { pendientes: r => !r.__resp, todas: () => true, 5: r => r.estrellas === 5, 4: r => r.estrellas === 4, 3: r => r.estrellas <= 3 };

export function vistaResenas(v, ctx) {
  const st = ctx.estado;
  st.variantes = st.variantes || {};
  st.borradores = st.borradores || {};
  const R = RESUMEN_RESENAS;
  const conResp = () => { const pub = publicadas(); return RESENAS.map(r => Object.assign(Object.create(r), { __resp: respuestaDe(r, pub), __pub: pub[r.id] })); };
  if (!st.filtroRes) st.filtroRes = conResp().some(r => !r.__resp) ? 'pendientes' : 'todas';

  const dist = [5, 4, 3, 2, 1].map(e => ({ e, n: R.distribucion[e] }));
  v.innerHTML = `
    <div class="pn-rejilla uno-dos">
      <div class="pn-col">
        <section class="pn-tarjeta pn-rep" aria-labelledby="pn-rep-t">
          <h2 class="pn-h3" id="pn-rep-t">${t('pn_reputacion')}</h2>
          <div class="pn-rep-media"><p class="pn-kpi-v">${numero(R.media)}</p><div>${estrellas(R.media, { tam: 20 })}<p class="pn-kpi-x">${t('re_total', { n: nf(R.total) })}</p></div></div>
          ${delta(R.media, R.mediaAntes, t('pn_vs_3meses'), { porcentaje: false, dec: 1 })}
          <dl class="pn-ind dos">
            <div><dt>${t('pn_respondidas')}</dt><dd>${nf(Math.round(R.respondidas * 100))} %</dd></div>
            <div><dt>${t('pn_tiempo_resp')}</dt><dd>${t('pn_horas', { n: R.horasRespuesta })}</dd></div>
          </dl>
        </section>
        <figure class="gf pn-tarjeta">
          <figcaption class="gf-cab"><div><h3 class="gf-tit">${t('pn_g_estrellas')}</h3><p class="gf-sub">${t('pn_g_estrellas_sub', { n: nf(R.total) })}</p></div>
            <button type="button" class="gf-ver" aria-pressed="false">${icono('tabla', { tam: 16 })}<span>${t('pn_tabla')}</span></button></figcaption>
          <div class="gf-lienzo"><ul class="pn-medidores">${dist.map(d => `<li><span>${d.e} ${icono('estrella', { tam: 13 })}</span>${medidor(d.n, R.total, t('re_estrellas', { n: d.e }))}<b>${nf(d.n)}</b></li>`).join('')}</ul></div>
          <div class="gf-tabla" hidden><table class="gf-t"><caption class="sr">${t('pn_g_estrellas')}</caption><thead><tr><th scope="col">${t('pn_estrellas')}</th><th scope="col" class="num">${t('pn_resenas_n')}</th><th scope="col" class="num">%</th></tr></thead>
            <tbody>${dist.map(d => `<tr><td>${d.e}</td><td class="num">${nf(d.n)}</td><td class="num">${Math.round(d.n / R.total * 100)} %</td></tr>`).join('')}</tbody></table></div>
        </figure>
        <section class="pn-tarjeta" aria-labelledby="pn-asp-t">
          <h3 class="pn-h3" id="pn-asp-t">${t('re_desglose')}</h3>
          <ul class="pn-medidores">${ASPECTOS.map(a => `<li><span>${t('asp_' + a)}</span>${medidor(R.aspectos[a], 5, `${t('asp_' + a)}: ${numero(R.aspectos[a])}`)}<b>${numero(R.aspectos[a])}</b></li>`).join('')}</ul>
        </section>
      </div>
      <section class="pn-col" aria-labelledby="pn-lista-res-t">
        <h2 class="sr" id="pn-lista-res-t">${t('pn_v_resenas')}</h2>
        <div class="pn-filtros-res chips" role="group" aria-label="${t('re_filtro_est')}"></div>
        <ul class="pn-resenas"></ul>
        <p class="pn-nota">${icono('estrella', { tam: 15 })} ${t('re_nota')}</p>
      </section>
    </div>`;
  // La tabla del reparto por estrellas
  const fig = $('figure.gf', v), boton = $('.gf-ver', fig);
  boton.addEventListener('click', () => { const ver = boton.getAttribute('aria-pressed') !== 'true'; boton.setAttribute('aria-pressed', String(ver)); $('.gf-tabla', fig).hidden = !ver; $('.gf-lienzo', fig).hidden = ver; });

  function pintar() {
    const todas = conResp(), pendientes = todas.filter(r => !r.__resp).length;
    $('.pn-filtros-res', v).innerHTML = Object.keys(FILTROS).map(k => `<button type="button" class="chip pequeno" data-f="${k}" aria-pressed="${st.filtroRes === k}">${k === 'pendientes' ? t('pn_sin_responder_n', { n: pendientes }) : k === 'todas' ? t('re_todas') : t('re_' + k)}</button>`).join('');
    const lista = todas.filter(FILTROS[st.filtroRes]);
    $('.pn-resenas', v).innerHTML = lista.length ? lista.map(r => {
      const var_ = st.variantes[r.id] || 0, sugerida = st.borradores[r.id] ?? respuestaSugerida(r, var_), ops = opcionesRespuesta(r).length;
      return `<li class="pn-tarjeta pn-res" data-id="${r.id}">
        <div class="pn-res-cab">${estrellas(r.estrellas, { tam: 16 })}<b>${esc(r.autor)}</b><small>${haceTexto(r.hace)} · ${t('rs_' + r.visita)}, ${t('grupo_' + r.grupo)}</small>${pastilla(r.__resp ? 'respondida' : 'sin-responder')}</div>
        <p class="pn-res-txt">${textoResaltado(r)}</p>
        <p class="pn-res-asp">${ASPECTOS.map(a => `<span>${t('asp_' + a)} <b>${r.aspectos[a]}</b></span>`).join('')}<span class="etq">${t('ejemplo')}</span></p>
        ${r.__resp ? `<div class="respuesta${r.__pub ? ' nueva' : ''}"><span class="re-emb" aria-hidden="true">${icono('mensaje', { tam: 22 })}</span><div><b>${t('r_resp_t')}${r.__pub ? ` · ${t('pn_desde_panel')}` : ''}</b><span>${esc(r.__resp.texto)}</span></div></div>
          ${r.__pub ? `<div class="pn-acciones"><button type="button" class="enlace pn-quitar">${t('pn_quitar_resp')}</button><button type="button" class="enlace pn-ver-web">${t('pn_ver_web')}</button></div>` : ''}`
        : `<div class="pn-sugerida">
          <label class="pn-sug-t" for="sug-${r.id}">${icono('editar', { tam: 16 })}<span>${t('pn_sugerida')}</span></label>
          <textarea class="pn-entrada" id="sug-${r.id}" rows="3" maxlength="500">${esc(sugerida)}</textarea>
          <div class="pn-acciones"><button type="button" class="btn pequeno pn-publicar">${icono('check')}<span>${t('pn_publicar_resp')}</span></button>
            ${ops > 1 ? `<button type="button" class="btn pequeno secundario pn-otra">${icono('repetir')}<span>${t('pn_otra')}</span></button>` : ''}</div></div>`}
      </li>`;
    }).join('') : `<li class="pn-vacio">${st.filtroRes === 'pendientes' ? t('pn_todas_respondidas') : t('re_vacio')}</li>`;
  }

  v.addEventListener('input', e => { const li = e.target.closest('.pn-res'); if (li && e.target.tagName === 'TEXTAREA') st.borradores[li.dataset.id] = e.target.value; });
  v.addEventListener('click', e => {
    const f = e.target.closest('[data-f]'); if (f) { st.filtroRes = f.dataset.f; pintar(); return; }
    const li = e.target.closest('.pn-res'); if (!li) return;
    const r = RESENAS.find(x => x.id === li.dataset.id), pub = publicadas();
    if (e.target.closest('.pn-otra')) { st.variantes[r.id] = (st.variantes[r.id] || 0) + 1; delete st.borradores[r.id]; pintar(); $(`.pn-res[data-id="${r.id}"] .pn-otra`, v)?.focus(); return; }
    if (e.target.closest('.pn-publicar')) {
      const texto = $('textarea', li).value.trim(), var_ = st.variantes[r.id] || 0;
      if (!texto) { $('textarea', li).focus(); return; }
      // Si es la sugerencia tal cual, se guarda cuál es: así en la web se lee en el idioma de cada visitante
      pub[r.id] = texto === respuestaSugerida(r, var_) ? { variante: var_, fecha: new Date().toISOString() } : { texto, fecha: new Date().toISOString() };
      guardar('respuestas', pub); delete st.borradores[r.id];
      ctx.aviso(t('pn_resp_publicada')); pintar(); ctx.refrescarBarra(); return;
    }
    if (e.target.closest('.pn-quitar')) { delete pub[r.id]; guardar('respuestas', pub); ctx.aviso(t('pn_resp_quitada')); pintar(); ctx.refrescarBarra(); return; }
    if (e.target.closest('.pn-ver-web')) ctx.cerrar('#resenas', () => dispatchEvent(new CustomEvent('ver-resena', { detail: r.id })));
  });
  pintar();
  const alCambio = e => { if ((e.detail?.clave || (e.key || '').replace('monstera-', '')) === 'respuestas') pintar(); };
  addEventListener('storage', alCambio);
  return { destruir() { removeEventListener('storage', alCambio); } };
}
