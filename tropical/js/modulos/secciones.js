/* PIE Y PIEZAS COMUNES
   - aviso(texto): mensaje flotante breve (lo usan varias secciones).
   - abrirLegal(clave): textos legales de ejemplo en una ventana.
   - montarPie(): Club Monstera con suscripción simulada (no se guarda el correo), marca, dirección,
     horario, redes ficticias, textos legales, «Panel del dueño (demo)» y la identificación «Demo de ORYON». */
import { NEGOCIO } from '../../config/negocio.js?v=202611261733';
import { CLUB, REDES, LEGAL, EMPRESA } from '../../config/secciones.js?v=202611261733';
import { t, aplicar } from '../nucleo/i18n.js?v=202611261733';
import { $, $$ } from '../nucleo/util.js?v=202611261733';
import { leer, guardar, borrar } from '../nucleo/almacen.js?v=202611261733';
import { emblema, monstera } from './hojas.js?v=202611261733';
import { icono } from './iconos.js?v=202611261733';
import { tx } from './carta-util.js?v=202611261733';
import { abrirDialogo } from './dialogo.js?v=202611261733';

export function aviso(texto) {
  let a = $('#aviso');
  if (!a) { a = document.createElement('div'); a.id = 'aviso'; a.className = 'aviso'; a.setAttribute('role', 'status'); document.body.appendChild(a); }
  a.textContent = texto; a.classList.add('on');
  clearTimeout(a.__t); a.__t = setTimeout(() => a.classList.remove('on'), 3800);
}

export function abrirLegal(clave) {
  const doc = LEGAL[clave]; if (!doc) return;
  const relleno = s => s.replace('{razon}', EMPRESA.razon).replace('{nif}', EMPRESA.nif).replace('{registro}', tx(EMPRESA.registro));
  abrirDialogo({ titulo: tx(doc.titulo), contenido: `<div class="legal"><p class="etq-demo">${icono('aviso', { tam: 13 })}${t('legal_ejemplo')}</p>${tx(doc.texto).map(p => `<p>${relleno(p)}</p>`).join('')}</div>` });
}

export function montarPie() {
  const pie = $('#pie'); if (!pie) return;
  pie.innerHTML = `
    <section class="pie-club" aria-labelledby="club-t">
      <div class="pc-hoja" aria-hidden="true">${monstera({ color: 'rgba(167, 211, 111, .12)', vena: 'rgba(0,0,0,0)', tallo: false })}</div>
      <div class="pc-txt">
        <p class="kicker" data-t="club_kick"></p>
        <h2 class="tit" id="club-t" data-t="club_tit"></h2>
        <p class="pc-lead" data-t="club_lead"></p>
        <ul class="pc-ventajas">${CLUB.ventajas.map(() => `<li>${icono('check', { tam: 17 })}<span></span></li>`).join('')}</ul>
      </div>
      <div class="pc-caja"></div>
    </section>
    <div class="pie-in">
      <div class="pie-marca">
        <a class="pie-logo" href="#portada" data-t-attr="aria-label:ir_inicio">${emblema({ tam: 56 })}<span><b>${NEGOCIO.nombre}</b><small data-t="p_kicker"></small></span></a>
        <p class="pie-lema" data-t="pie_lema"></p>
      </div>
      <div><h3 data-t="pie_donde"></h3><p>${NEGOCIO.direccion}</p><p>${NEGOCIO.telefono}</p></div>
      <div><h3 data-t="horario_t"></h3><p data-t="horario_txt"></p></div>
      <div><h3 data-t="pie_redes"></h3><ul class="pie-redes">${REDES.map(r => `<li><button type="button" class="pie-red" data-red="${r.id}">${icono(r.id, { tam: 20 })}<span><b>${r.nombre}</b><small>${r.usuario}</small></span></button></li>`).join('')}</ul></div>
    </div>
    <div class="pie-abajo">
      <p data-t="demo"></p>
      <p class="pie-enlaces">${Object.keys(LEGAL).map(k => `<button type="button" class="pie-legal" data-legal="${k}"></button>`).join('')}<a href="#panel" class="pie-panel" data-libre data-t="pie_panel"></a><a href="identidad.html" data-t="guia"></a></p>
    </div>`;
  aplicar(pie);

  // ---- Club Monstera: suscripción simulada (solo se guarda que te has unido, nunca el correo) ----
  function pintarClub() {
    const caja = $('.pc-caja', pie), dentro = !!leer('club');
    caja.innerHTML = dentro
      ? `<div class="pc-ok" tabindex="-1">${icono('check', { tam: 30 })}<h3 class="rs-ok-t">${t('club_ok_t')}</h3><p>${t('club_ok')}</p><button type="button" class="enlace pc-baja">${t('club_baja')}</button></div>`
      : `<form class="pc-form" novalidate>
          <label class="campo"><span class="etiq">${t('club_email')}</span><input class="entrada" name="email" type="email" autocomplete="email" placeholder="${t('rs_email_ej')}" required><small class="rs-error" data-e="email" hidden>${t('rs_err_email')}</small></label>
          <label class="casilla"><input type="checkbox" name="privacidad" required><span>${t('club_acepto')} <button type="button" class="enlace" data-legal="privacidad">${tx(LEGAL.privacidad.titulo).toLowerCase()}</button>.</span></label>
          <small class="rs-error" data-e="privacidad" hidden>${t('rs_err_priv')}</small>
          <button type="submit" class="btn btn-cta">${t('club_unirme')}${icono('flecha', { tam: 18 })}</button>
          <p class="pc-demo">${icono('aviso', { tam: 14 })}<span>${t('club_demo')}</span></p>
        </form>`;
    $$('.pc-ventajas span', pie).forEach((s, k) => { s.textContent = tx(CLUB.ventajas[k]); });
    $$('.pie-legal', pie).forEach(b => { b.textContent = tx(LEGAL[b.dataset.legal].titulo); });
  }
  pie.addEventListener('submit', e => {
    const f = e.target.closest('.pc-form'); if (!f) return;
    e.preventDefault();
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()), okPriv = f.privacidad.checked;
    $('[data-e=email]', f).hidden = okEmail; f.email.setAttribute('aria-invalid', String(!okEmail));
    $('[data-e=privacidad]', f).hidden = okPriv;
    if (!okEmail) { f.email.focus(); return; }
    if (!okPriv) { f.privacidad.focus(); return; }
    guardar('club', { desde: new Date().toISOString() });
    pintarClub(); $('.pc-ok', pie)?.focus();
  });
  pie.addEventListener('click', e => {
    const l = e.target.closest('[data-legal]'); if (l) { abrirLegal(l.dataset.legal); return; }
    const r = e.target.closest('[data-red]'); if (r) { const red = REDES.find(x => x.id === r.dataset.red); aviso(t('pie_red_demo', { r: red.nombre, u: red.usuario })); return; }
    if (e.target.closest('.pc-baja')) { borrar('club'); pintarClub(); $('.pc-form input', pie)?.focus(); return; }
    // El panel del dueño llega en la siguiente fase: mientras, se avisa
    if (e.target.closest('.pie-panel') && !window.__panelMonstera) { e.preventDefault(); aviso(t('pie_panel_pronto')); }
  });
  addEventListener('idioma', pintarClub);
  pintarClub();
}
