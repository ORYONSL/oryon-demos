/* Secciones de la página que se construyen desde la configuración:
   - paredes decorativas de las secciones en obra
   - pie completo: Club Brasa Azul con suscripción simulada, dirección, horario, redes ficticias,
     textos legales de ejemplo (en una ventana) y la identificación «Demo de ORYON». */
import { NEGOCIO } from '../../config/negocio.js?v=202611241732';
import { CLUB, REDES, LEGAL, EMPRESA } from '../../config/secciones.js?v=202611241732';
import { t, aplicar } from '../nucleo/i18n.js?v=202611241732';
import { $, $$ } from '../nucleo/util.js?v=202611241732';
import { leer, guardar, borrar } from '../nucleo/almacen.js?v=202611241732';
import { emblema, pared, NOMBRES_PATRONES } from './azulejo.js?v=202611241732';
import { icono } from './iconos.js?v=202611241732';
import { tx } from './carta-util.js?v=202611241732';
import { abrirDialogo } from './dialogo.js?v=202611241732';

export function montarParedes() {
  $$('[data-pared]').forEach(el => {
    const [cols, filas] = (el.dataset.pared || '4x2').split('x').map(Number);
    pared(el, { patrones: (el.dataset.patrones || NOMBRES_PATRONES.join(',')).split(','), cols, filas });
  });
}

// Aviso flotante (lo comparten las secciones)
export function aviso(texto) {
  let a = $('#aviso');
  if (!a) { a = document.createElement('div'); a.id = 'aviso'; a.className = 'aviso'; a.setAttribute('role', 'status'); document.body.appendChild(a); }
  a.textContent = texto; a.classList.add('on');
  clearTimeout(a.__t); a.__t = setTimeout(() => a.classList.remove('on'), 3400);
}

// Textos legales de ejemplo, en una ventana
export function abrirLegal(clave) {
  const doc = LEGAL[clave]; if (!doc) return;
  const relleno = s => s.replace('{razon}', EMPRESA.razon).replace('{nif}', EMPRESA.nif).replace('{registro}', tx(EMPRESA.registro));
  const parrafos = tx(doc.texto).map(p => `<p>${relleno(p)}</p>`).join('');
  abrirDialogo({ titulo: tx(doc.titulo), contenido: `<div class="legal"><p class="etq">${icono('aviso', { tam: 13 })}${t('legal_ejemplo')}</p>${parrafos}</div>` });
}

export function montarPie() {
  const pie = $('#pie');
  if (!pie) return;
  pie.innerHTML = `
    <div class="pared cenefa" data-pared="14x1" data-patrones="brasa,rosa,estrella,ola"></div>
    <section class="pie-club" aria-labelledby="club-t">
      <div class="pc-txt">
        <p class="kicker" data-t="club_kick"></p>
        <h2 class="h2" id="club-t" data-t="club_tit"></h2>
        <p class="pc-lead" data-t="club_lead"></p>
        <ul class="pc-ventajas">${CLUB.ventajas.map(v => `<li>${icono('check', { tam: 17 })}<span>${tx(v)}</span></li>`).join('')}</ul>
      </div>
      <div class="pc-caja"></div>
    </section>
    <div class="pie-in">
      <div class="pie-marca">
        <a class="marca" href="#portada" data-t-attr="aria-label:ir_inicio"><span class="emb">${emblema()}</span><span><b>${NEGOCIO.nombre}</b><small data-t="kicker"></small></span></a>
        <p data-t="lema"></p>
      </div>
      <div><h4 data-t="dir_ficticia"></h4><p>${NEGOCIO.direccion}</p><p>${NEGOCIO.contacto.telefono} · ${NEGOCIO.contacto.email}</p></div>
      <div><h4 data-t="horario_t"></h4><p data-t="horario_txt"></p></div>
      <div><h4 data-t="pie_redes"></h4><ul class="pie-redes">${REDES.map(r => `<li><button type="button" class="pie-red" data-red="${r.id}">${icono(r.id, { tam: 20 })}<span><b>${r.nombre}</b><small>${r.usuario}</small></span></button></li>`).join('')}</ul></div>
    </div>
    <div class="pie-abajo"><span data-t="demo"></span>
      <span class="pie-enlaces">${Object.keys(LEGAL).map(k => `<button type="button" class="pie-legal" data-legal="${k}">${tx(LEGAL[k].titulo)}</button>`).join('')}<a href="#panel" data-libre data-t="pie_panel"></a><a href="identidad.html" data-t="guia"></a></span></div>`;
  aplicar(pie);
  const cenefa = $('.cenefa', pie);
  const cols = innerWidth < 860 ? 7 : 14;
  pared(cenefa, { patrones: ['brasa', 'rosa', 'estrella', 'ola'], cols, filas: 1 });

  // ---- Club Brasa Azul: suscripción simulada (no se guarda el correo, solo que te has unido) ----
  function pintarClub() {
    const caja = $('.pc-caja', pie), dentro = !!leer('club');
    caja.innerHTML = dentro
      ? `<div class="pc-ok">${icono('check', { tam: 30 })}<h3 class="h3">${t('club_ok_t')}</h3><p>${t('club_ok')}</p><button type="button" class="enlace pc-baja">${t('club_baja')}</button></div>`
      : `<form class="pc-form" novalidate>
          <label class="campo"><span class="etiq">${t('club_email')}</span><input class="entrada" name="email" type="email" autocomplete="email" placeholder="${t('rs_email_ej')}" required><small class="rs-error" data-e="email" hidden>${t('rs_err_email')}</small></label>
          <label class="casilla"><input type="checkbox" name="privacidad" required><span>${t('club_acepto')} <button type="button" class="enlace" data-legal="privacidad">${tx(LEGAL.privacidad.titulo).toLowerCase()}</button>.</span></label>
          <small class="rs-error" data-e="privacidad" hidden>${t('rs_err_priv')}</small>
          <button type="submit" class="btn terracota">${t('club_unirme')}${icono('flecha')}</button>
          <p class="pc-demo">${icono('aviso', { tam: 14 })}<span>${t('club_demo')}</span></p>
        </form>`;
  }
  pie.addEventListener('submit', e => {
    const f = e.target.closest('.pc-form'); if (!f) return;
    e.preventDefault();
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()), okPriv = f.privacidad.checked;
    $('[data-e=email]', f).hidden = okEmail; f.email.setAttribute('aria-invalid', String(!okEmail));
    $('[data-e=privacidad]', f).hidden = okPriv;
    if (!okEmail) { f.email.focus(); return; }
    if (!okPriv) { f.privacidad.focus(); return; }
    guardar('club', { desde: new Date().toISOString() });   // solo la fecha: el correo no se guarda en ningún sitio
    pintarClub(); $('.pc-ok', pie)?.setAttribute('tabindex', '-1'); $('.pc-ok', pie)?.focus();
  });
  pie.addEventListener('click', e => {
    const l = e.target.closest('[data-legal]'); if (l) { abrirLegal(l.dataset.legal); return; }
    const r = e.target.closest('[data-red]'); if (r) { const red = REDES.find(x => x.id === r.dataset.red); aviso(t('pie_red_demo', { r: red.nombre, u: red.usuario })); return; }
    if (e.target.closest('.pc-baja')) { borrar('club'); pintarClub(); $('.pc-form input', pie)?.focus(); }
  });
  addEventListener('idioma', () => {
    pintarClub();
    $$('.pie-legal', pie).forEach(b => { b.textContent = tx(LEGAL[b.dataset.legal].titulo); });
    $$('.pc-ventajas span', pie).forEach((s, k) => { s.textContent = tx(CLUB.ventajas[k]); });
  });
  pintarClub();
}
