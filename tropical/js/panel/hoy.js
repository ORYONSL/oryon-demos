/* PANEL · HOY EN LA CARTA: el dueño cambia el plato del día (plato, precio de hoy y una nota en los tres idiomas,
   con vista previa en directo) y el cóctel del día (y su precio en la hora del sunset).
   «Publicar en la web» lo guarda en este navegador (almacenes 'plato-dia' y 'coctel-dia', solo para hoy)
   y la web lo enseña al momento, también si está abierta en otra pestaña. */
import { PLATOS, CATEGORIAS, COCTELES, COCTEL_DIA } from '../../config/carta.js?v=202611261733';
import { NEGOCIO } from '../../config/negocio.js?v=202611261733';
import { t, idiomaActual, IDIOMAS, locale } from '../nucleo/i18n.js?v=202611261733';
import { $, $$ } from '../nucleo/util.js?v=202611261733';
import { leer, guardar, borrar, escuchar } from '../nucleo/almacen.js?v=202611261733';
import { icono } from '../modulos/iconos.js?v=202611261733';
import { tx, euros, platoPorId } from '../modulos/carta-util.js?v=202611261733';
import { datosPlatoDia, htmlPlatoDia, pintarCuenta } from '../modulos/plato-dia.js?v=202611261733';
import { ahoraEn } from '../nucleo/util.js?v=202611261733';
import { hoyIso } from '../modulos/agenda.js?v=202611261733';
import { esc } from './comun.js?v=202611261733';

const vaso = c => `assets/img/cocteles/coctel-${String(c.vaso).padStart(2, '0')}-lleno.webp`;
const horaDe = iso => new Date(iso).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit', timeZone: NEGOCIO.ubicacion.zona });

export function vistaHoy(v, ctx) {
  const st = ctx.estado, hoy = hoyIso(), abiertoHoy = (NEGOCIO.horario[ahoraEn(NEGOCIO.ubicacion.zona).dia] || []).length > 0;
  const base = datosPlatoDia();
  const cd = () => { const o = leer('coctel-dia'); return o && o.fecha === hoy ? o : null; };
  const coctelBase = () => COCTEL_DIA.dias[ahoraEn(NEGOCIO.ubicacion.zona).dia];
  if (!st.hoy) {
    const o = cd();
    st.hoy = { plato: base.plato, precio: base.precio, nota: { ...(base.nota || {}) }, lengua: idiomaActual(), coctel: o ? o.id : coctelBase(), precioC: o ? o.precio : COCTEL_DIA.precio };
  }
  const b = st.hoy;
  const conFoto = PLATOS.filter(p => p.foto);
  let reloj = 0;

  v.innerHTML = `
    <p class="pn-intro">${t('pn_hoy_intro')}</p>
    ${abiertoHoy ? '' : `<p class="pn-aviso-dia">${icono('aviso', { tam: 16 })}<span>${t('pn_hoy_cerrado_pub')}</span></p>`}
    <div class="pn-rejilla uno-uno pn-hoy">
      <form class="pn-tarjeta pn-form pn-hoy-plato" novalidate>
        <div class="pn-tarjeta-cab"><h2 class="pn-h3">${icono('plato', { tam: 18 })} ${t('pd_kick')}</h2><span class="pn-pub-plato-est"></span></div>
        <label class="pn-campo"><span class="pn-etq">${t('pn_plato_cual')}</span>
          <select class="pn-select" name="plato">${CATEGORIAS.map(c => `<optgroup label="${esc(tx(c.nombre))}">${conFoto.filter(p => p.cat === c.id).map(p => `<option value="${p.id}" ${p.id === b.plato ? 'selected' : ''}>${esc(tx(p.nombre))} · ${euros(p.precio)}</option>`).join('')}</optgroup>`).join('')}</select></label>
        <label class="pn-campo"><span class="pn-etq">${t('pn_precio_hoy')}</span>
          <span class="pn-precio"><input class="pn-entrada" type="number" inputmode="decimal" name="precio" min="1" max="200" step="0.5" value="${b.precio}"><span>€</span></span>
          <small class="pn-ayuda pn-en-carta"></small><small class="pn-error" data-e="precio" hidden>${t('pn_precio_mal')}</small></label>
        <fieldset class="pn-campo"><legend class="pn-etq">${t('pn_nota_dia')}</legend>
          <div class="pn-seg pn-lenguas" role="group" aria-label="${t('idioma')}">${IDIOMAS.map(l => `<button type="button" data-l="${l}" aria-pressed="${l === b.lengua}">${l.toUpperCase()}</button>`).join('')}</div>
          <textarea class="pn-entrada" name="nota" rows="2" maxlength="120" aria-label="${t('pn_nota_dia')} (${b.lengua.toUpperCase()})"></textarea>
          <small class="pn-ayuda">${t('pn_textos_ayuda')}</small></fieldset>
        <div class="pn-acciones">
          <button type="submit" class="btn pequeno pn-pub-plato" ${abiertoHoy ? '' : 'disabled'}>${icono('check', { tam: 18 })}<span>${t('pn_publicar')}</span></button>
          <button type="button" class="btn pequeno secundario pn-rest-plato">${icono('repetir', { tam: 18 })}<span>${t('pn_restaurar')}</span></button>
          <button type="button" class="enlace pn-ver-plato">${t('pn_ver_web')}</button>
        </div>
        <h3 class="pn-etq pn-previa-t">${t('pn_previa')}</h3>
        <div class="pn-previa"></div>
      </form>

      <form class="pn-tarjeta pn-form pn-hoy-coctel" novalidate>
        <div class="pn-tarjeta-cab"><h2 class="pn-h3">${icono('coctel', { tam: 18 })} ${t('co_del_dia')}</h2><span class="pn-pub-coctel-est"></span></div>
        <fieldset class="pn-campo"><legend class="pn-etq">${t('pn_coctel_cual')}</legend>
          <div class="pn-vasos">${COCTELES.map(c => `<label class="pn-vaso"><input type="radio" name="coctel" value="${c.id}" ${c.id === b.coctel ? 'checked' : ''}><span class="pn-vaso-img"><img src="${vaso(c)}" alt="" loading="lazy"></span><span class="pn-vaso-n">${esc(tx(c.nombre))}</span><small>${c.abv ? euros(c.precio) : t('co_sin')}</small></label>`).join('')}</div></fieldset>
        <label class="pn-campo"><span class="pn-etq">${t('pn_precio_sunset', { a: COCTEL_DIA.desde, b: COCTEL_DIA.hasta })}</span>
          <span class="pn-precio"><input class="pn-entrada" type="number" inputmode="decimal" name="precioC" min="1" max="30" step="0.5" value="${b.precioC}"><span>€</span></span>
          <small class="pn-error" data-e="precioC" hidden>${t('pn_precio_c_mal')}</small></label>
        <div class="pn-acciones">
          <button type="submit" class="btn pequeno pn-pub-coctel" ${abiertoHoy ? '' : 'disabled'}>${icono('check', { tam: 18 })}<span>${t('pn_publicar')}</span></button>
          <button type="button" class="btn pequeno secundario pn-rest-coctel">${icono('repetir', { tam: 18 })}<span>${t('pn_restaurar_c')}</span></button>
          <button type="button" class="enlace pn-ver-coctel">${t('pn_ver_web')}</button>
        </div>
      </form>
    </div>`;

  const fp = $('.pn-hoy-plato', v), fc = $('.pn-hoy-coctel', v);
  fp.nota.value = b.nota[b.lengua] || '';

  // ---- Estado de lo publicado ----
  function pintarEstados() {
    const pd = leer('plato-dia'), pdHoy = pd && pd.fecha === hoy, c = cd();
    $('.pn-pub-plato-est', v).innerHTML = pdHoy ? `<span class="pn-est bien">${icono('check', { tam: 14, grosor: 2 })}<span>${t('pn_publicado_hoy', { h: horaDe(pd.publicado) })}</span></span>` : `<span class="pn-est neutro">${icono('plato', { tam: 14, grosor: 2 })}<span>${t('pn_de_carta')}</span></span>`;
    $('.pn-pub-coctel-est', v).innerHTML = c ? `<span class="pn-est bien">${icono('check', { tam: 14, grosor: 2 })}<span>${t('pn_publicado_hoy', { h: horaDe(c.publicado) })}</span></span>` : `<span class="pn-est neutro">${icono('coctel', { tam: 14, grosor: 2 })}<span>${t('pn_de_carta_c')}</span></span>`;
  }
  // ---- Vista previa del plato del día (la misma tarjeta que la web) ----
  function previa() {
    const p = platoPorId(b.plato);
    $('.pn-en-carta', v).textContent = t('pn_en_carta', { p: euros(p.precio) });
    const caja = $('.pn-previa', v);
    caja.innerHTML = htmlPlatoDia({ plato: b.plato, precio: +b.precio || p.precio, nota: b.nota, dentro: 0, dia: ahoraEn(NEGOCIO.ubicacion.zona).dia });
    pintarCuenta(caja.querySelector('.pd-cuenta'));
  }
  clearInterval(reloj); reloj = setInterval(() => pintarCuenta($('.pn-previa .pd-cuenta', v)), 1000);

  fp.addEventListener('input', e => {
    if (e.target.name === 'precio') { b.precio = e.target.value; $('[data-e=precio]', fp).hidden = true; }
    if (e.target.name === 'nota') b.nota[b.lengua] = e.target.value;
    previa();
  });
  fp.plato.addEventListener('change', () => {
    b.plato = fp.plato.value; const p = platoPorId(b.plato); b.precio = Math.max(1, Math.round((p.precio * .85) * 2) / 2); fp.precio.value = b.precio;
    b.nota = {}; fp.nota.value = '';   // la nota era del plato anterior (en los tres idiomas)
    previa();
  });
  $('.pn-lenguas', fp).addEventListener('click', e => {
    const l = e.target.closest('[data-l]'); if (!l) return;
    b.lengua = l.dataset.l; $$('.pn-lenguas [data-l]', fp).forEach(x => x.setAttribute('aria-pressed', String(x === l)));
    fp.nota.value = b.nota[b.lengua] || ''; fp.nota.setAttribute('aria-label', `${t('pn_nota_dia')} (${b.lengua.toUpperCase()})`); fp.nota.focus();
  });
  fp.addEventListener('submit', e => {
    e.preventDefault();
    const precio = +b.precio;
    if (!(precio >= 1 && precio <= 200)) { $('[data-e=precio]', fp).hidden = false; fp.precio.focus(); return; }
    const nota = {}; IDIOMAS.forEach(l => { const x = (b.nota[l] || '').trim().slice(0, 120); if (x) nota[l] = x; });
    guardar('plato-dia', { plato: b.plato, precio, nota: Object.keys(nota).length ? nota : null, fecha: hoy, publicado: new Date().toISOString() });
    ctx.aviso(t('pn_publicado_ok', { p: tx(platoPorId(b.plato).nombre) }));
    pintarEstados();
  });
  $('.pn-rest-plato', v).addEventListener('click', () => {
    borrar('plato-dia');
    const d = datosPlatoDia(); Object.assign(b, { plato: d.plato, precio: d.precio, nota: { ...(d.nota || {}) } });
    fp.plato.value = b.plato; fp.precio.value = b.precio; fp.nota.value = b.nota[b.lengua] || '';
    ctx.aviso(t('pn_restaurado')); previa(); pintarEstados();
  });
  $('.pn-ver-plato', v).addEventListener('click', () => ctx.cerrar('#plato-dia'));

  // ---- Cóctel del día ----
  fc.addEventListener('change', e => { if (e.target.name === 'coctel') b.coctel = e.target.value; });
  fc.addEventListener('input', e => { if (e.target.name === 'precioC') { b.precioC = e.target.value; $('[data-e=precioC]', fc).hidden = true; } });
  fc.addEventListener('submit', e => {
    e.preventDefault();
    const precio = +b.precioC;
    if (!(precio >= 1 && precio <= 30)) { $('[data-e=precioC]', fc).hidden = false; fc.precioC.focus(); return; }
    guardar('coctel-dia', { id: b.coctel, precio, fecha: hoy, publicado: new Date().toISOString() });
    ctx.aviso(t('pn_publicado_c_ok', { p: tx(COCTELES.find(c => c.id === b.coctel).nombre) }));
    pintarEstados();
  });
  $('.pn-rest-coctel', v).addEventListener('click', () => {
    borrar('coctel-dia'); b.coctel = coctelBase(); b.precioC = COCTEL_DIA.precio;
    fc.querySelector(`input[value="${b.coctel}"]`).checked = true; fc.precioC.value = b.precioC;
    ctx.aviso(t('pn_restaurado_c')); pintarEstados();
  });
  $('.pn-ver-coctel', v).addEventListener('click', () => ctx.cerrar('#cocteles', () => dispatchEvent(new CustomEvent('ver-coctel', { detail: (cd() || {}).id || coctelBase() }))));

  previa(); pintarEstados();
  const quitar = [];
  const alCambio = () => { if (v.isConnected) pintarEstados(); };   // solo mientras esta sección está abierta
  escuchar('plato-dia', alCambio); escuchar('coctel-dia', alCambio);
  return { destruir() { clearInterval(reloj); quitar.forEach(f => f()); } };
}
