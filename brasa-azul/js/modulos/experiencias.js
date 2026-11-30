/* EXPERIENCIAS Y MOMENTOS · menú del mediodía, cenas de grupo, eventos de empresa, celebraciones y terraza.
   Cada tarjeta lleva su llamada a la acción y FUNCIONA:
   - «reservar» abre el sistema de reservas ya preparado (servicio, personas, ocasión o zona);
   - «presupuesto» abre un formulario de solicitud (demostración: no se envía nada; se guarda en este navegador
     y el panel del dueño lo ve en su actividad). Datos en config/secciones.js (EXPERIENCIAS). */
import { EXPERIENCIAS } from '../../config/secciones.js?v=202611241732';
import { t, aplicar } from '../nucleo/i18n.js?v=202611241732';
import { $, $$ } from '../nucleo/util.js?v=202611241732';
import { irA, reducido } from '../nucleo/movimiento.js?v=202611241732';
import { leer, leerLista, guardar } from '../nucleo/almacen.js?v=202611241732';
import { tx } from './carta-util.js?v=202611241732';
import { icono } from './iconos.js?v=202611241732';
import { abrirDialogo } from './dialogo.js?v=202611241732';

export function montarExperiencias({ reservas } = {}) {
  const app = $('#experiencias-app'); if (!app) return;
  function pintar() {
    app.innerHTML = `<ul class="ex" tabindex="-1">${EXPERIENCIAS.map((x, k) => `
      <li class="ex-i" style="--k:${k}">
        <article class="momento ex-tarjeta">
          <div class="foto"><img src="${x.foto}" alt="" width="760" height="428" loading="lazy" decoding="async" style="object-position:${x.foco}"></div>
          <div class="cuerpo">
            <p class="ex-etq">${icono(x.accion === 'presupuesto' ? 'mensaje' : 'calendario', { tam: 15 })}<span>${tx(x.precio)}</span></p>
            <h3>${t('ex_' + x.id)}</h3>
            <p>${t('ex_' + x.id + '_txt')}</p>
            <button type="button" class="btn pequeno ${k % 2 ? 'secundario' : ''} ex-cta" data-id="${x.id}">${t('ex_' + x.id + '_cta')}${icono('flecha')}</button>
          </div>
        </article>
      </li>`).join('')}</ul>
      <p class="ex-nota">${icono('aviso', { tam: 15 })}<span>${t('ex_nota')}</span></p>`;
  }
  app.addEventListener('click', e => {
    const b = e.target.closest('.ex-cta'); if (!b) return;
    const x = EXPERIENCIAS.find(y => y.id === b.dataset.id);
    if (x.accion === 'presupuesto') { formularioEvento(); return; }
    if (reservas && reservas.preparar) { reservas.preparar({ ...x.preparar, motivo: 'ex_' + x.id }); irA('#reservas', { desfase: -70, duracion: 1.4 }); }
  });
  addEventListener('idioma', pintar);
  pintar();
}

/* Formulario de solicitud de presupuesto para eventos de empresa (reutilizable para otros encargos) */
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
        <label class="campo"><span class="etiq">${t('f_personas')}</span><input class="entrada" name="personas" type="number" inputmode="numeric" min="10" max="60" value="20" required><small class="rs-error" data-e="personas" hidden>${t('ev_err_personas')}</small></label>
      </div>
      <fieldset class="campo"><legend class="etiq">${t('ev_tipo')}</legend><div class="chips ev-tipos">${['comida', 'cena', 'coctel'].map((k, i) => `<button type="button" class="chip" data-tipo="${k}" aria-pressed="${i === 1}">${t('ev_tipo_' + k)}</button>`).join('')}</div></fieldset>
      <label class="campo"><span class="etiq">${t('ev_mensaje')}</span><textarea class="entrada rs-area" name="mensaje" rows="3" placeholder="${t('ev_mensaje_ej')}"></textarea></label>
      <label class="casilla"><input type="checkbox" name="privacidad" required><span>${t('f_privacidad')}</span></label>
      <small class="rs-error" data-e="privacidad" hidden>${t('rs_err_priv')}</small>
      <div class="rs-acciones"><button type="submit" class="btn terracota">${t('ev_enviar')}${icono('flecha')}</button></div>
      <p class="rs-demo">${icono('check', { tam: 16 })}<span>${t('ev_demo')}</span></p>
    </form>`;
  const { cuerpo, cerrar } = abrirDialogo({ titulo: t('ev_titulo'), contenido: html, clase: 'dlg-ancho' });
  const form = $('.ev-form', cuerpo);
  $('.ev-tipos', cuerpo).addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) $$('.ev-tipos .chip', cuerpo).forEach(c => c.setAttribute('aria-pressed', String(c === b))); });
  const REGLAS = {
    nombre: el => el.value.trim().length >= 2,
    email: el => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()),
    fecha: el => !!el.value && el.value >= hoy,
    personas: el => +el.value >= 10 && +el.value <= 60,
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
      tipo: $('.ev-tipos [aria-pressed=true]', cuerpo)?.dataset.tipo || 'cena', creada: new Date().toISOString() };   // el correo y el teléfono no se guardan
    const lista = leerLista('solicitudes'); lista.push(s); guardar('solicitudes', lista);
    cuerpo.innerHTML = `<div class="ev-ok">${icono('check', { tam: 34 })}<h3 class="h3">${t('ev_ok_t')}</h3><p>${t('ev_ok', { n: s.nombre.split(' ')[0] })}</p><p class="rs-nota">${t('ev_demo')}</p><button type="button" class="btn secundario ev-cerrar">${t('cerrar')}</button></div>`;
    $('.ev-cerrar', cuerpo).addEventListener('click', cerrar);
    $('.ev-cerrar', cuerpo).focus();
  });
}
