/* PANEL · PLATO DEL DÍA: el dueño elige el plato, la foto (de la carta, alternativa o la suya),
   el precio de hoy, la descripción y una nota en los tres idiomas, con vista previa en directo.
   «Publicar en la web» lo guarda en este navegador y la carta de la web lo enseña al momento
   (también en otra pestaña). «Ver en la web» cierra el panel y lleva al plato del día. */
import { PLATOS, SECCIONES, PLATO_DIA } from '../../config/carta.js?v=202611241732';
import { FOTOS_EXTRA } from '../../config/panel.js?v=202611241732';
import { t, idiomaActual, IDIOMAS, locale } from '../nucleo/i18n.js?v=202611241732';
import { $, $$ } from '../nucleo/util.js?v=202611241732';
import { guardar, borrar, escuchar } from '../nucleo/almacen.js?v=202611241732';
import { icono } from '../modulos/iconos.js?v=202611241732';
import { tx, euros, platoPorId } from '../modulos/carta-util.js?v=202611241732';
import { datosPlatoDia, htmlPlatoDia, pintarCuenta, fotoValida } from '../modulos/plato-dia.js?v=202611241732';
import { esc, nf } from './comun.js?v=202611241732';

const copia = d => ({ plato: d.plato, precio: d.precio, foto: fotoValida(d.foto) ? d.foto : null, desc: { ...(d.desc || {}) }, nota: { ...(d.nota || {}) } });
const igual = (a, b) => JSON.stringify(limpio(a)) === JSON.stringify(limpio(b));
function limpio(b) {
  const p = platoPorId(b.plato), desc = {}, nota = {};
  IDIOMAS.forEach(l => { const x = (b.desc[l] || '').trim(); if (x && x !== p.desc[l]) desc[l] = x; const y = (b.nota[l] || '').trim(); if (y) nota[l] = y; });
  return { plato: b.plato, precio: +b.precio, foto: b.foto && b.foto !== p.foto ? b.foto : null, desc: Object.keys(desc).length ? desc : null, nota: Object.keys(nota).length ? nota : null };
}

export function vistaPlato(v, ctx) {
  const st = ctx.estado;
  const b = st.borrador || (st.borrador = copia(datosPlatoDia()));
  st.lengua = st.lengua || idiomaActual();
  let reloj = 0;

  v.innerHTML = `
    <p class="pn-intro">${t('pn_plato_intro')}</p>
    <div class="pn-rejilla uno-uno pn-plato">
      <form class="pn-tarjeta pn-form" novalidate>
        <label class="pn-campo"><span class="pn-etq">${t('pn_plato_cual')}</span>
          <select class="pn-select" name="plato">${SECCIONES.map(s => `<optgroup label="${t('s_' + s)}">${PLATOS.filter(p => p.seccion === s).map(p => `<option value="${p.id}" ${p.id === b.plato ? 'selected' : ''}>${esc(tx(p.nombre))} · ${euros(p.precio)}</option>`).join('')}</optgroup>`).join('')}</select></label>
        <fieldset class="pn-campo"><legend class="pn-etq">${t('pn_foto')}</legend>
          <div class="pn-fotos"></div>
          <small class="pn-ayuda">${t('pn_foto_ayuda')}</small></fieldset>
        <label class="pn-campo"><span class="pn-etq">${t('pn_precio_hoy')}</span>
          <span class="pn-precio"><input class="pn-entrada" type="number" inputmode="decimal" name="precio" min="1" max="200" step="0.5" value="${b.precio}"><span>€</span><em class="pn-dto" hidden></em></span>
          <small class="pn-ayuda pn-en-carta"></small><small class="pn-error" data-e="precio" hidden>${t('pn_precio_mal')}</small></label>
        <div class="pn-campo">
          <div class="pn-campo-cab"><span class="pn-etq" id="pn-txt-t">${t('pn_textos')}</span>
            <div class="pn-seg pn-lenguas" role="group" aria-labelledby="pn-txt-t">${IDIOMAS.map(l => `<button type="button" data-lengua="${l}" aria-pressed="${l === st.lengua}">${l.toUpperCase()}</button>`).join('')}</div></div>
          <label class="pn-sub-campo"><span>${t('pn_descripcion')}</span><textarea class="pn-entrada" name="desc" rows="3" maxlength="220"></textarea></label>
          <button type="button" class="enlace pn-usar-carta">${t('pn_usar_carta')}</button>
          <label class="pn-sub-campo"><span>${t('pn_nota_dia')}</span><input class="pn-entrada" name="nota" maxlength="90" placeholder="${esc(tx(PLATO_DIA.nota))}"></label>
          <small class="pn-ayuda">${t('pn_textos_ayuda')}</small>
        </div>
        <div class="pn-acciones">
          <button type="submit" class="btn terracota pn-publicar">${icono('check')}<span>${t('pn_publicar')}</span></button>
          <button type="button" class="btn secundario pn-ver">${icono('ojo')}<span>${t('pn_ver_web')}</span></button>
        </div>
        <p class="pn-estado-pub" aria-live="polite"></p>
        <button type="button" class="enlace pn-restaurar">${t('pn_restaurar')}</button>
      </form>
      <section class="pn-tarjeta pn-previa" aria-labelledby="pn-prev-t">
        <div class="pn-tarjeta-cab"><h2 class="pn-h3" id="pn-prev-t">${t('pn_previa')}</h2><span class="pn-vivo"><i></i>${t('pn_en_directo')}</span></div>
        <div class="pn-navegador" aria-hidden="true"><i></i><i></i><i></i><span>brasaazul.demo/#carta</span></div>
        <div class="pn-previa-in"></div>
      </section>
    </div>`;

  const form = $('.pn-form', v);
  // ---- Fotos para elegir ----
  function pintarFotos() {
    const p = platoPorId(b.plato), elegida = b.foto || p.foto;
    const ops = [{ src: p.foto, n: t('pn_foto_carta') }, { src: p.recorte, n: t('pn_foto_recorte') }, ...(FOTOS_EXTRA[p.id] || []).map((src, i) => ({ src, n: t('pn_foto_alt', { n: i + 1 }) }))];
    if (b.foto && b.foto.startsWith('data:')) ops.push({ src: b.foto, n: t('pn_foto_tuya') });
    $('.pn-fotos', v).innerHTML = ops.map((o, i) => `<label class="pn-foto"><input type="radio" name="foto" value="${i}" ${o.src === elegida ? 'checked' : ''}><img src="${o.src}" alt="" loading="lazy" decoding="async"><span>${o.n}</span></label>`).join('')
      + `<label class="pn-foto pn-subir">${icono('subir', { tam: 22 })}<span>${t('pn_subir')}</span><input type="file" accept="image/*" class="sr"></label>`;
    $('.pn-fotos', v).__ops = ops;
  }
  // ---- Textos del idioma elegido ----
  function pintarTextos() {
    const p = platoPorId(b.plato);
    form.desc.value = b.desc[st.lengua] ?? p.desc[st.lengua];
    form.nota.value = b.nota[st.lengua] || '';
    form.desc.setAttribute('lang', st.lengua); form.nota.setAttribute('lang', st.lengua);
    $$('[data-lengua]', v).forEach(x => x.setAttribute('aria-pressed', String(x.dataset.lengua === st.lengua)));
  }
  function pintarPrecio() {
    const p = platoPorId(b.plato), ok = Number.isFinite(+b.precio) && +b.precio >= 1 && +b.precio <= 200;
    $('.pn-en-carta', v).textContent = t('pn_en_carta', { p: euros(p.precio) });
    const dto = ok && +b.precio < p.precio ? Math.round((1 - b.precio / p.precio) * 100) : 0;
    $('.pn-dto', v).hidden = !dto; $('.pn-dto', v).textContent = `−${dto} %`;
    $('[data-e=precio]', v).hidden = ok; form.precio.setAttribute('aria-invalid', String(!ok));
    $('.pn-publicar', v).disabled = !ok;
    return ok;
  }
  // ---- Estado: publicado o con cambios sin publicar ----
  function pintarEstado() {
    const pub = datosPlatoDia(), sinCambios = igual(b, copia(pub)), hoy = pub.publicado && new Date(pub.publicado).toDateString() === new Date().toDateString();
    const h = pub.publicado ? new Date(pub.publicado).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' }) : '';
    $('.pn-estado-pub', v).innerHTML = !sinCambios ? `<span class="pn-est atencion">${icono('editar', { tam: 14, grosor: 2 })}<span>${t('pn_cambios')}</span></span>`
      : `<span class="pn-est bien">${icono('check', { tam: 14, grosor: 2 })}<span>${pub.publicado ? (hoy ? t('pn_publicado_hoy', { h }) : t('pn_publicado')) : t('pn_de_carta')}</span></span>`;
    $('.pn-restaurar', v).hidden = !pub.publicado;
  }
  // ---- Vista previa en directo (la misma tarjeta que la web) ----
  let pendiente = 0;
  function previa() {
    clearTimeout(pendiente);
    pendiente = setTimeout(() => {
      const caja = $('.pn-previa-in', v); if (!caja) return;
      caja.innerHTML = htmlPlatoDia({ ...b, precio: +b.precio || 0, desc: b.desc, nota: b.nota, publicado: null });
      pintarCuenta($('.pd-cuenta', caja));
    }, 60);
    pintarEstado();
  }

  // ---- Cambios en el formulario ----
  form.plato.addEventListener('change', () => {
    const p = platoPorId(form.plato.value);
    b.plato = p.id; b.precio = p.precio; b.foto = null; b.desc = {};
    form.precio.value = p.precio;
    pintarFotos(); pintarTextos(); pintarPrecio(); previa();
  });
  form.precio.addEventListener('input', () => { b.precio = form.precio.value.replace(',', '.'); pintarPrecio(); previa(); });
  form.desc.addEventListener('input', () => { b.desc[st.lengua] = form.desc.value; previa(); });
  form.nota.addEventListener('input', () => { b.nota[st.lengua] = form.nota.value; previa(); });
  $('.pn-lenguas', v).addEventListener('click', e => { const x = e.target.closest('[data-lengua]'); if (!x) return; st.lengua = x.dataset.lengua; pintarTextos(); });
  $('.pn-usar-carta', v).addEventListener('click', () => { delete b.desc[st.lengua]; pintarTextos(); previa(); });
  $('.pn-fotos', v).addEventListener('change', async e => {
    if (e.target.type === 'radio') { const o = $('.pn-fotos', v).__ops[+e.target.value]; b.foto = o.src === platoPorId(b.plato).foto ? null : o.src; previa(); return; }
    if (e.target.type === 'file') { await subir(e.target.files[0]); e.target.value = ''; }
  });
  // Foto del propio dueño: se reduce en el navegador y se guarda solo aquí (no se sube a ningún sitio)
  async function subir(archivo) {
    if (!archivo || !archivo.type.startsWith('image/')) { ctx.aviso(t('pn_foto_mal')); return; }
    try {
      const url = URL.createObjectURL(archivo), img = new Image(); img.src = url; await img.decode();
      const k = Math.min(1, 1100 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      let datos = c.toDataURL('image/webp', .8);
      if (!datos.startsWith('data:image/webp')) datos = c.toDataURL('image/jpeg', .82);
      if (datos.length > 1.2e6) datos = c.toDataURL('image/jpeg', .6);
      b.foto = datos; pintarFotos(); previa();
      ctx.aviso(t('pn_foto_ok'));
    } catch (e) { ctx.aviso(t('pn_foto_mal')); }
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!pintarPrecio()) { form.precio.focus(); return; }
    const l = limpio(b);
    if (!guardar('plato-dia', { ...l, precio: Math.round(l.precio * 100) / 100, publicado: new Date().toISOString() })) { ctx.aviso(t('pn_no_cabe')); return; }
    ctx.aviso(t('pn_publicado_ok', { p: tx(platoPorId(b.plato).nombre) }));
    pintarEstado();
  });
  $('.pn-ver', v).addEventListener('click', () => ctx.cerrar('#carta .cd-dia', () => { const pd = document.querySelector('#carta .cd-dia .pd'); if (pd) { pd.classList.remove('recien'); void pd.offsetWidth; pd.classList.add('recien'); } }));
  $('.pn-restaurar', v).addEventListener('click', () => { borrar('plato-dia'); st.borrador = null; Object.assign(b, copia(datosPlatoDia())); form.plato.value = b.plato; form.precio.value = b.precio; pintarFotos(); pintarTextos(); pintarPrecio(); previa(); ctx.aviso(t('pn_restaurado')); });

  pintarFotos(); pintarTextos(); pintarPrecio(); previa();
  reloj = setInterval(() => pintarCuenta($('.pn-previa-in .pd-cuenta', v)), 1000);
  const alCambio = e => { if ((e.detail?.clave || (e.key || '').replace('brasa-', '')) === 'plato-dia') pintarEstado(); };
  addEventListener('almacen', alCambio); addEventListener('storage', alCambio);
  return { destruir() { clearInterval(reloj); clearTimeout(pendiente); removeEventListener('almacen', alCambio); removeEventListener('storage', alCambio); } };
}
