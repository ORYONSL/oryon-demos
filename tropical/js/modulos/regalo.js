/* TARJETA REGALO · se elige el importe, uno de los tres diseños (selva, arena, atardecer) y se escribe un mensaje.
   La tarjeta se ve al momento (gira al tocarla), se «crea» con una animación y se descarga como imagen PNG
   dibujada en el propio navegador. NO SE COBRA NADA: es una demostración (lo dice la propia tarjeta).
   Datos en config/secciones.js (REGALO). */
import { REGALO } from '../../config/secciones.js?v=202611261733';
import { NEGOCIO } from '../../config/negocio.js?v=202611261733';
import { t, aplicar, locale } from '../nucleo/i18n.js?v=202611261733';
import { $, $$ } from '../nucleo/util.js?v=202611261733';
import { reducido } from '../nucleo/movimiento.js?v=202611261733';
import { tx, euros } from './carta-util.js?v=202611261733';
import { icono } from './iconos.js?v=202611261733';
import { emblema, monstera } from './hojas.js?v=202611261733';

const codigoNuevo = () => { const L = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let c = ''; for (let i = 0; i < 4; i++) c += L[Math.floor(Math.random() * L.length)]; return `MO-R-${c}`; };
const imagenSvg = svg => new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.includes('xmlns') ? svg : svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')); });
const redondo = v => euros(v).replace(/[,.]00(?=\D|$)/, '');
const hojaDe = d => monstera({ color: d.hoja, vena: d.vena, tallo: false });

export function montarRegalo() {
  const app = $('#regalo-app'); if (!app) return;
  const st = { importe: REGALO.porDefecto, diseno: REGALO.disenos[0].id, para: '', de: '', mensaje: '', codigo: null, validez: null };
  const diseno = () => REGALO.disenos.find(d => d.id === st.diseno);
  const validoImporte = v => Number.isFinite(v) && v >= REGALO.minimo && v <= REGALO.maximo;
  app.innerHTML = `
    <div class="rg">
      <form class="rg-form" novalidate>
        <fieldset class="campo"><legend class="etiq" data-t="rg_importe"></legend>
          <div class="chips rg-importes">${REGALO.importes.map(v => `<button type="button" class="chip" data-v="${v}"></button>`).join('')}
            <label class="rg-otro"><span class="sr" data-t="rg_otro"></span><input class="entrada" name="otro" type="number" inputmode="numeric" min="${REGALO.minimo}" max="${REGALO.maximo}" step="5" data-t-attr="placeholder:rg_otro"></label></div>
          <small class="rs-error" data-e="importe" hidden></small></fieldset>
        <fieldset class="campo"><legend class="etiq" data-t="rg_diseno"></legend>
          <div class="rg-disenos">${REGALO.disenos.map(d => `<label class="rg-diseno"><input type="radio" name="diseno" value="${d.id}" ${d.id === st.diseno ? 'checked' : ''}><span class="rg-muestra" style="--f:${d.fondo};--h:${d.hoja}">${hojaDe(d)}</span><span class="rg-dn" data-d="${d.id}"></span></label>`).join('')}</div></fieldset>
        <div class="rs-dos">
          <label class="campo"><span class="etiq" data-t="rg_para"></span><input class="entrada" name="para" maxlength="28" autocomplete="off" data-t-attr="placeholder:rg_para_ej"></label>
          <label class="campo"><span class="etiq" data-t="rg_de"></span><input class="entrada" name="de" maxlength="28" autocomplete="off" data-t-attr="placeholder:rg_de_ej"></label>
        </div>
        <label class="campo"><span class="etiq" data-t="rg_mensaje"></span><textarea class="entrada rs-area" name="mensaje" rows="3" maxlength="140" data-t-attr="placeholder:rg_mensaje_ej"></textarea><small class="rg-cuenta" aria-live="polite"></small></label>
        <div class="rs-acciones"><button type="submit" class="btn btn-cta rg-crear">${icono('regalo', { tam: 20 })}<span data-t="rg_crear"></span></button></div>
        <p class="rs-demo">${icono('check', { tam: 16 })}<span data-t="rg_demo"></span></p>
      </form>
      <div class="rg-vista">
        <div class="rg-tarjeta" role="button" tabindex="0" aria-pressed="false" data-t-attr="aria-label:rg_girar">
          <div class="rg-in">
            <div class="rg-cara rg-frente">
              <span class="rg-hoja h1" aria-hidden="true"></span><span class="rg-hoja h2" aria-hidden="true"></span><span class="rg-hoja h3" aria-hidden="true"></span>
              <div class="rg-placa"><span class="rg-emb">${emblema({ tam: 54 })}</span><p class="rg-k"></p><p class="rg-imp"></p><p class="rg-marca">${NEGOCIO.nombre} · La Patacona</p></div>
            </div>
            <div class="rg-cara rg-dorso"><div class="rg-dorso-in">
              <p class="rg-para"></p><p class="rg-msg"></p><p class="rg-de"></p>
              <p class="rg-cod"></p><p class="rg-sello" data-t="rg_sello"></p></div></div>
          </div>
        </div>
        <p class="rg-ayuda">${icono('repetir', { tam: 15 })}<span data-t="rg_ayuda"></span></p>
        <div class="rg-listo" hidden>
          <p class="rg-ok">${icono('check', { tam: 18 })}<span></span></p>
          <div class="rs-acciones"><button type="button" class="btn btn-1 rg-bajar">${icono('abajo', { tam: 18 })}<span data-t="rg_descargar"></span></button><button type="button" class="btn secundario rg-otra"><span data-t="rg_otra"></span></button></div>
        </div>
      </div>
    </div>`;
  aplicar(app);
  const form = $('.rg-form', app), tarjeta = $('.rg-tarjeta', app);

  function pintar() {
    const d = diseno();
    $$('.rg-importes .chip', app).forEach(b => { b.textContent = redondo(+b.dataset.v); b.setAttribute('aria-pressed', String(+b.dataset.v === st.importe && !form.otro.value)); });
    $$('.rg-dn', app).forEach(s => { s.textContent = tx(REGALO.disenos.find(x => x.id === s.dataset.d).nombre); });
    tarjeta.dataset.diseno = d.id;
    tarjeta.style.setProperty('--rg-fondo', d.fondo); tarjeta.style.setProperty('--rg-texto', d.texto); tarjeta.style.setProperty('--rg-acento', d.acento);
    $$('.rg-hoja', app).forEach(h => { h.innerHTML = hojaDe(d); });
    $('.rg-k', app).textContent = t('rg_tarjeta');
    $('.rg-imp', app).textContent = validoImporte(st.importe) ? redondo(st.importe) : '—';
    $('.rg-para', app).textContent = t('rg_para_x', { n: st.para || t('rg_para_ej') });
    $('.rg-msg', app).textContent = st.mensaje || t('rg_mensaje_ej');
    $('.rg-msg', app).classList.toggle('vacio', !st.mensaje);
    $('.rg-de', app).textContent = `— ${st.de || t('rg_de_ej')}`;
    $('.rg-cod', app).textContent = st.codigo ? t('rg_codigo', { c: st.codigo, f: st.validez }) : t('rg_sin_codigo');
    $('.rg-cuenta', app).textContent = `${st.mensaje.length} / 140`;
  }

  // ---- Formulario ----
  $('.rg-importes', app).addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; st.importe = +b.dataset.v; form.otro.value = ''; marcarImporte(true); cambio(); });
  form.addEventListener('input', e => {
    const n = e.target.name;
    if (n === 'otro') { st.importe = form.otro.value ? +form.otro.value : REGALO.porDefecto; if (validoImporte(st.importe)) marcarImporte(true); }
    if (n === 'para' || n === 'de' || n === 'mensaje') st[n] = e.target.value.trim();
    cambio();
  });
  form.addEventListener('change', e => { if (e.target.name === 'diseno') { st.diseno = e.target.value; cambio(); } });
  const marcarImporte = ok => { const er = $('[data-e=importe]', app); er.hidden = ok; er.textContent = t('rg_err_importe', { a: euros(REGALO.minimo), b: euros(REGALO.maximo) }); form.otro.setAttribute('aria-invalid', String(!ok)); };
  // Si se cambia algo después de crearla, hay que volver a crearla (nuevo código)
  function cambio() { if (st.codigo) { st.codigo = null; $('.rg-listo', app).hidden = true; } pintar(); }

  // ---- Girar la tarjeta (tocándola o con Intro/espacio) ----
  const girar = () => { const g = !tarjeta.classList.contains('girada'); tarjeta.classList.toggle('girada', g); tarjeta.setAttribute('aria-pressed', String(g)); };
  tarjeta.addEventListener('click', girar);
  tarjeta.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); girar(); } });

  // ---- Crear la tarjeta (con su código y su validez) ----
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validoImporte(st.importe)) { marcarImporte(false); form.otro.focus(); return; }
    st.codigo = codigoNuevo();
    const hasta = new Date(); hasta.setMonth(hasta.getMonth() + REGALO.mesesValidez);
    st.validez = hasta.toLocaleDateString(locale(), { month: 'long', year: 'numeric' });
    pintar();
    tarjeta.classList.remove('girada', 'nace'); void tarjeta.offsetWidth;
    if (!reducido) tarjeta.classList.add('nace');
    setTimeout(() => { if (st.codigo) { tarjeta.classList.add('girada'); tarjeta.setAttribute('aria-pressed', 'true'); } }, reducido ? 0 : 1600);
    $('.rg-listo', app).hidden = false;
    $('.rg-ok span', app).textContent = t('rg_lista', { c: st.codigo });
    if (matchMedia('(max-width: 900px)').matches) tarjeta.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'center' });
  });
  $('.rg-otra', app).addEventListener('click', () => {
    form.reset(); Object.assign(st, { importe: REGALO.porDefecto, diseno: REGALO.disenos[0].id, para: '', de: '', mensaje: '', codigo: null });
    form.diseno.value = st.diseno; tarjeta.classList.remove('girada', 'nace'); $('.rg-listo', app).hidden = true; pintar(); form.otro.focus();
  });
  $('.rg-bajar', app).addEventListener('click', descargar);

  // ---- Descargar como imagen (se dibuja en el navegador, no se sube a ningún sitio) ----
  async function descargar() {
    const d = diseno(), W = 1600, H = 1000, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d');
    try { await Promise.all(['400 150px Fraunces', 'italic 400 42px Fraunces', '700 24px Outfit', '500 30px Outfit'].map(f => document.fonts.load(f))); } catch (e) {}
    x.fillStyle = d.fondo; x.fillRect(0, 0, W, H);
    const hoja = await imagenSvg(hojaDe(d).replace('<svg', '<svg width="400" height="500"'));
    const ponerHoja = (cx, cy, w, g) => { x.save(); x.translate(cx, cy); x.rotate(g * Math.PI / 180); x.drawImage(hoja, -w / 2, -w * .625, w, w * 1.25); x.restore(); };
    ponerHoja(170, 150, 560, -28); ponerHoja(1460, 860, 640, 152); ponerHoja(1430, 120, 380, 24); ponerHoja(160, 900, 360, -150);
    const caja = (X, Y, w, h, r) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); };
    x.shadowColor = 'rgba(0,0,0,.25)'; x.shadowBlur = 40; x.shadowOffsetY = 14;
    caja(250, 130, W - 500, H - 260, 48); x.fillStyle = d.fondo; x.globalAlpha = .93; x.fill(); x.globalAlpha = 1;
    x.shadowColor = 'transparent'; x.lineWidth = 3; x.strokeStyle = d.acento; x.stroke();
    x.drawImage(await imagenSvg(emblema({ tam: 112 })), W / 2 - 56, 170, 112, 112);
    x.textAlign = 'center'; x.fillStyle = d.texto;
    if ('letterSpacing' in x) x.letterSpacing = '6px';
    x.font = '700 24px Outfit, sans-serif'; x.fillText(`${t('rg_tarjeta').toUpperCase()} · ${NEGOCIO.nombre.toUpperCase()}`, W / 2, 330);
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.font = '400 150px Fraunces, Georgia, serif'; x.fillText(redondo(st.importe), W / 2, 485);
    x.font = '500 30px Outfit, sans-serif'; x.fillText(t('rg_para_x', { n: st.para || t('rg_para_ej') }), W / 2, 555);
    x.font = 'italic 400 42px Fraunces, Georgia, serif';
    const palabras = (st.mensaje || t('rg_mensaje_ej')).split(/\s+/), lineas = [''];
    palabras.forEach(p => { const prueba = (lineas[lineas.length - 1] + ' ' + p).trim(); if (x.measureText(`«${prueba}»`).width > W - 640 && lineas[lineas.length - 1]) lineas.push(p); else lineas[lineas.length - 1] = prueba; });
    lineas.slice(0, 3).forEach((l, k, a) => x.fillText(`${k === 0 ? '«' : ''}${l}${k === a.length - 1 ? '»' : ''}`, W / 2, 625 + k * 54));
    x.font = '500 30px Outfit, sans-serif'; x.fillText(`— ${st.de || t('rg_de_ej')}`, W / 2, 625 + Math.min(3, lineas.length) * 54 + 20);
    x.font = '500 22px Outfit, sans-serif'; x.globalAlpha = .85; x.fillText(t('rg_codigo', { c: st.codigo, f: st.validez }), W / 2, H - 178); x.globalAlpha = 1;
    x.fillStyle = d.acento; if ('letterSpacing' in x) x.letterSpacing = '4px';
    x.font = '700 20px Outfit, sans-serif'; x.fillText(t('rg_sello').toUpperCase(), W / 2, H - 146);
    c.toBlob(b => {
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `tarjeta-regalo-monstera-${st.codigo}.png`;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, 'image/png');
  }
  addEventListener('idioma', () => {
    if (st.codigo) { const h = new Date(); h.setMonth(h.getMonth() + REGALO.mesesValidez); st.validez = h.toLocaleDateString(locale(), { month: 'long', year: 'numeric' }); $('.rg-ok span', app).textContent = t('rg_lista', { c: st.codigo }); }
    pintar();
  });
  pintar();
}
