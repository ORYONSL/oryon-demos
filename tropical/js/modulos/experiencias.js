/* ============================================================================
   EXPERIENCIAS · sunset sessions con DJ (calendario de próximas fechas), brunch, camas balinesas,
   cumpleaños y despedidas, y alquiler privado. Cada tarjeta FUNCIONA:
   - «reservar» deja la reserva preparada (turno, personas, ocasión, zona y, en las sesiones, el día);
   - «presupuesto» abre un formulario (demostración: no se envía nada; se guarda en este navegador
     sin el correo ni el teléfono, y el panel del dueño lo verá en su actividad).
   Las sesiones salen de config/secciones.js (SESIONES) y de las que añada el dueño desde el panel
   (almacén 'eventos'), y la web las enseña al momento.
   ============================================================================ */
import { EXPERIENCIAS, SESIONES } from '../../config/secciones.js?v=202611261733';
import { REGLAS } from '../../config/reservas.js?v=202611261733';
import { t, locale } from '../nucleo/i18n.js?v=202611261733';
import { $, $$ } from '../nucleo/util.js?v=202611261733';
import { leerLista, guardar, escuchar } from '../nucleo/almacen.js?v=202611261733';
import { tx, esc } from './carta-util.js?v=202611261733';
import { icono } from './iconos.js?v=202611261733';
import { abrirDialogo } from './dialogo.js?v=202611261733';
import { proximosDias, atardecerDe, aMin, hhmm, hash, reservaValida, hoyIso } from './agenda.js?v=202611261733';

/* Las próximas sunset sessions: viernes y sábados abiertos (y las que publique el dueño) */
export function proximasSesiones() {
  const dias = proximosDias(REGLAS.dias).filter(d => d.abierto && SESIONES.dias.includes(d.wd) && d.i >= 0);
  const base = dias.map((d, k) => {
    const semana = Math.floor(Date.parse(`${d.iso}T12:00:00Z`) / (7 * 864e5)), dj = SESIONES.djs[(semana * SESIONES.dias.length + SESIONES.dias.indexOf(d.wd)) % SESIONES.djs.length];   // los DJ se turnan
    const ini = Math.max(18 * 60, Math.floor((aMin(atardecerDe(d.iso)) - 30) / 30) * 30);
    return { fecha: d.iso, hora: hhmm(ini), fin: hhmm(ini + SESIONES.duracion), dj: dj.nombre, estilo: dj.estilo, libres: Math.floor(hash(`camas|${d.iso}`) * (SESIONES.plazasCama + 1)) };
  });
  const propias = leerLista('eventos', reservaValida).filter(e => e.fecha >= hoyIso())
    .map(e => ({ id: e.id, fecha: e.fecha, hora: e.hora, fin: hhmm(aMin(e.hora) + SESIONES.duracion), dj: String(e.dj || '').slice(0, 40), estilo: e.estilo || { es: 'sesión especial', ca: 'sessió especial', en: 'special session' }, libres: SESIONES.plazasCama, nueva: true }));
  // Las del dueño sustituyen a la automática de ese día
  const todas = [...propias, ...base.filter(b => !propias.some(p => p.fecha === b.fecha))].sort((a, b) => a.fecha.localeCompare(b.fecha));
  return todas.slice(0, SESIONES.cuantas);
}

export function montarExperiencias({ reservas } = {}) {
  const app = $('#experiencias-app'); if (!app) return;
  const fechaCorta = iso => new Date(`${iso}T12:00:00Z`);
  function pintar() {
    const ses = proximasSesiones();
    app.innerHTML = `
      <article class="ex-sesiones">
        <div class="ex-ses-cab">
          <figure class="ex-ses-foto"><img src="assets/img/local/local-dj.webp" alt="" loading="lazy" decoding="async"></figure>
          <div>
            <p class="kicker">${t('ex_ses_kick')}</p>
            <h3 class="tit">${t('ex_ses_tit')}</h3>
            <p>${t('ex_ses_txt')}</p>
          </div>
        </div>
        <ol class="ex-cal">${ses.map(s => {
          const f = fechaCorta(s.fecha), loc = locale();
          return `<li class="ex-fecha${s.nueva ? ' nueva' : ''}">
            <p class="ex-dia"><small>${f.toLocaleDateString(loc, { weekday: 'short', timeZone: 'UTC' })}</small><b>${f.getUTCDate()}</b><small>${f.toLocaleDateString(loc, { month: 'short', timeZone: 'UTC' })}</small></p>
            <div class="ex-quien"><b>${esc(s.dj)}</b><span>${esc(tx(s.estilo))} · ${s.hora}–${s.fin}</span>
              <span class="ex-libres${s.libres <= 1 ? ' pocas' : ''}">${s.libres ? t(s.libres === 1 ? 'ex_cama_1' : 'ex_camas_n', { n: s.libres }) : t('ex_camas_0')}</span></div>
            <button type="button" class="btn pequeno btn-1 ex-ses-btn" data-fecha="${s.fecha}" aria-label="${t('ex_ses_cta')}: ${f.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })}, ${esc(s.dj)}">${t('ex_ses_cta')}${icono('flecha', { tam: 18 })}</button>
          </li>`;
        }).join('')}</ol>
      </article>
      <ul class="ex">${EXPERIENCIAS.map((x, k) => `
        <li class="ex-i" style="--k:${k}">
          <article class="ex-tarjeta">
            <figure class="ex-foto"><img src="${x.foto}" alt="" loading="lazy" decoding="async"></figure>
            <div class="ex-cuerpo">
              <p class="ex-etq">${icono(x.accion === 'presupuesto' ? 'mensaje' : 'calendario', { tam: 15 })}<span>${tx(x.precio)}</span></p>
              <h3>${tx(x.titulo)}</h3>
              <p>${tx(x.txt)}</p>
              <button type="button" class="btn pequeno ${x.accion === 'presupuesto' ? 'btn-cta' : 'secundario'} ex-cta" data-id="${x.id}">${tx(x.cta)}${icono('flecha', { tam: 18 })}</button>
            </div>
          </article>
        </li>`).join('')}</ul>
      <p class="ex-nota">${icono('aviso', { tam: 15 })}<span>${t('ex_nota')}</span></p>`;
  }
  app.addEventListener('click', e => {
    const s = e.target.closest('.ex-ses-btn');
    if (s && reservas) { reservas.preparar({ servicio: 'sunset', personas: 2, zona: 'camas', fecha: s.dataset.fecha, motivo: 'ex_ses_motivo' }); return; }
    const b = e.target.closest('.ex-cta'); if (!b) return;
    const x = EXPERIENCIAS.find(y => y.id === b.dataset.id);
    if (x.accion === 'presupuesto') { formularioEvento(); return; }
    if (reservas) reservas.preparar({ ...x.preparar, motivo: `ex_motivo_${x.id}` });
  });
  escuchar('eventos', pintar);
  addEventListener('idioma', pintar);
  setInterval(pintar, 30 * 60000);
  pintar();
}

/* Formulario de presupuesto para alquilar el local (bodas, empresas, fiestas privadas) */
function formularioEvento() {
  const hoy = new Date().toISOString().slice(0, 10);
  const html = `
    <form class="ev-form" novalidate>
      <p class="ev-intro">${t('ev_intro')}</p>
      <div class="rs-dos">
        <label class="campo"><span class="etiq">${t('f_nombre')}</span><input class="entrada" name="nombre" autocomplete="name" required><small class="rs-error" data-e="nombre" hidden>${t('rs_err_nombre')}</small></label>
        <label class="campo"><span class="etiq">${t('ev_empresa')}</span><input class="entrada" name="empresa" autocomplete="organization"></label>
      </div>
      <div class="rs-dos">
        <label class="campo"><span class="etiq">${t('rs_email')}</span><input class="entrada" name="email" type="email" autocomplete="email" required><small class="rs-error" data-e="email" hidden>${t('rs_err_email')}</small></label>
        <label class="campo"><span class="etiq">${t('f_telefono')}</span><input class="entrada" name="telefono" type="tel" autocomplete="tel"></label>
      </div>
      <div class="rs-dos">
        <label class="campo"><span class="etiq">${t('ev_fecha')}</span><input class="entrada" name="fecha" type="date" min="${hoy}" required><small class="rs-error" data-e="fecha" hidden>${t('ev_err_fecha')}</small></label>
        <label class="campo"><span class="etiq">${t('f_personas')}</span><input class="entrada" name="personas" type="number" inputmode="numeric" min="10" max="120" value="40" required><small class="rs-error" data-e="personas" hidden>${t('ev_err_personas')}</small></label>
      </div>
      <fieldset class="campo"><legend class="etiq">${t('ev_tipo')}</legend><div class="chips ev-tipos">${['boda', 'empresa', 'fiesta'].map((k, i) => `<button type="button" class="chip" data-tipo="${k}" aria-pressed="${i === 0}">${t('ev_tipo_' + k)}</button>`).join('')}</div></fieldset>
      <label class="campo"><span class="etiq">${t('ev_mensaje')}</span><textarea class="entrada rs-area" name="mensaje" rows="3" placeholder="${t('ev_mensaje_ej')}"></textarea></label>
      <label class="casilla"><input type="checkbox" name="privacidad" required><span>${t('f_privacidad')}</span></label>
      <small class="rs-error" data-e="privacidad" hidden>${t('rs_err_priv')}</small>
      <div class="rs-acciones"><button type="submit" class="btn btn-cta">${t('ev_enviar')}${icono('flecha', { tam: 18 })}</button></div>
      <p class="rs-demo">${icono('check', { tam: 16 })}<span>${t('ev_demo')}</span></p>
    </form>`;
  const { cuerpo, cerrar } = abrirDialogo({ titulo: t('ev_titulo'), contenido: html, clase: 'dlg-ancho' });
  const form = $('.ev-form', cuerpo);
  $('.ev-tipos', cuerpo).addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) $$('.ev-tipos .chip', cuerpo).forEach(c => c.setAttribute('aria-pressed', String(c === b))); });
  const REGLAS = {
    nombre: el => el.value.trim().length >= 2,
    email: el => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()),
    fecha: el => !!el.value && el.value >= hoy,
    personas: el => +el.value >= 10 && +el.value <= 120,
    privacidad: el => el.checked
  };
  const marcar = (k, ok) => { const er = $(`[data-e=${k}]`, form); if (er) er.hidden = ok; form.elements[k].setAttribute('aria-invalid', String(!ok)); };
  form.addEventListener('input', e => { const k = e.target.name; if (REGLAS[k] && form.elements[k].getAttribute('aria-invalid') === 'true' && REGLAS[k](form.elements[k])) marcar(k, true); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const mal = Object.keys(REGLAS).filter(k => !REGLAS[k](form.elements[k]));
    Object.keys(REGLAS).forEach(k => marcar(k, !mal.includes(k)));
    if (mal.length) { form.elements[mal[0]].focus(); return; }
    const d = Object.fromEntries(new FormData(form));
    const s = { id: `S-${Date.now().toString(36)}`, nombre: d.nombre.trim(), empresa: (d.empresa || '').trim(), fecha: d.fecha, personas: +d.personas,
      tipo: $('.ev-tipos [aria-pressed=true]', cuerpo)?.dataset.tipo || 'boda', creada: new Date().toISOString() };   // el correo y el teléfono no se guardan
    const lista = leerLista('solicitudes'); lista.push(s); guardar('solicitudes', lista);
    cuerpo.innerHTML = `<div class="ev-ok">${icono('check', { tam: 34 })}<h3 class="rs-ok-t">${t('ev_ok_t')}</h3><p>${t('ev_ok', { n: esc(s.nombre.split(' ')[0]) })}</p><p class="rs-nota">${t('ev_demo')}</p><button type="button" class="btn secundario ev-cerrar">${t('cerrar')}</button></div>`;
    $('.ev-cerrar', cuerpo).addEventListener('click', cerrar);
    $('.ev-cerrar', cuerpo).focus();
  });
}
