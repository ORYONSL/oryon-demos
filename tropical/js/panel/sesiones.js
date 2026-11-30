/* PANEL · SUNSET SESSIONS: el dueño añade una sesión (día, hora, DJ y estilo) y sale al momento
   en el calendario de «Experiencias» de la web, con su botón de reservar. También puede quitar las suyas.
   Se guardan en este navegador (almacén 'eventos'). Las automáticas de viernes y sábado salen de la configuración. */
import { REGLAS } from '../../config/reservas.js?v=202611261733';
import { t, locale } from '../nucleo/i18n.js?v=202611261733';
import { $ } from '../nucleo/util.js?v=202611261733';
import { leerLista, guardar, escuchar } from '../nucleo/almacen.js?v=202611261733';
import { icono } from '../modulos/iconos.js?v=202611261733';
import { tx } from '../modulos/carta-util.js?v=202611261733';
import { proximasSesiones } from '../modulos/experiencias.js?v=202611261733';
import { proximosDias, reservaValida, hhmm } from '../modulos/agenda.js?v=202611261733';
import { esc, fechaLarga } from './comun.js?v=202611261733';

const HORAS = Array.from({ length: 7 }, (_, k) => hhmm(18 * 60 + k * 30));   // 18:00 a 21:00

export function vistaSesiones(v, ctx) {
  const dias = proximosDias(REGLAS.dias).filter(d => d.abierto && d.i >= 1);
  v.innerHTML = `
    <p class="pn-intro">${t('pn_ses_intro')}</p>
    <div class="pn-rejilla uno-uno">
      <form class="pn-tarjeta pn-form pn-ses-form" novalidate>
        <h2 class="pn-h3">${icono('mas', { tam: 18 })} ${t('pn_ses_nueva')}</h2>
        <div class="pn-dos">
          <label class="pn-campo"><span class="pn-etq">${t('f_fecha')}</span><select class="pn-select" name="fecha">${dias.map(d => `<option value="${d.iso}">${fechaLarga(d.iso)}</option>`).join('')}</select></label>
          <label class="pn-campo"><span class="pn-etq">${t('f_hora')}</span><select class="pn-select" name="hora">${HORAS.map(h => `<option ${h === '18:30' ? 'selected' : ''}>${h}</option>`).join('')}</select></label>
        </div>
        <label class="pn-campo"><span class="pn-etq">${t('pn_ses_dj')}</span><input class="pn-entrada" name="dj" maxlength="40" autocomplete="off" placeholder="${t('pn_ses_dj_ej')}"><small class="pn-error" data-e="dj" hidden>${t('pn_ses_dj_mal')}</small></label>
        <label class="pn-campo"><span class="pn-etq">${t('pn_ses_estilo')}</span><input class="pn-entrada" name="estilo" maxlength="40" autocomplete="off" placeholder="${t('pn_ses_estilo_ej')}"></label>
        <div class="pn-acciones"><button type="submit" class="btn pequeno">${icono('check', { tam: 18 })}<span>${t('pn_publicar')}</span></button></div>
        <p class="pn-nota">${t('pn_ses_demo')}</p>
      </form>
      <section class="pn-tarjeta" aria-labelledby="pn-ses-t">
        <div class="pn-tarjeta-cab"><h2 class="pn-h3" id="pn-ses-t">${t('pn_ses_proximas')}</h2><button type="button" class="enlace pn-ver-ses">${t('pn_ver_web')}</button></div>
        <ol class="pn-ses-lista"></ol>
      </section>
    </div>`;
  const form = $('.pn-ses-form', v);

  function pintar() {
    const ses = proximasSesiones();
    $('.pn-ses-lista', v).innerHTML = ses.length ? ses.map(s => {
      const f = new Date(`${s.fecha}T12:00:00Z`);
      return `<li class="${s.nueva ? 'tuya' : ''}">
        <p class="pn-ses-dia"><small>${f.toLocaleDateString(locale(), { weekday: 'short', timeZone: 'UTC' })}</small><b>${f.getUTCDate()}</b><small>${f.toLocaleDateString(locale(), { month: 'short', timeZone: 'UTC' })}</small></p>
        <div><b>${esc(s.dj)}</b>${s.nueva ? `<span class="etq">${t('pn_tuya')}</span>` : ''}<small>${esc(tx(s.estilo))} · ${s.hora}–${s.fin}</small></div>
        ${s.nueva ? `<button type="button" class="enlace pn-ses-quitar" data-id="${esc(s.id)}">${t('pn_ses_quitar')}</button>` : `<span class="pn-est neutro">${icono('repetir', { tam: 14, grosor: 2 })}<span>${t('pn_ses_auto')}</span></span>`}
      </li>`;
    }).join('') : `<li class="pn-vacio">${t('pn_ses_vacia')}</li>`;
  }
  form.addEventListener('input', e => { if (e.target.name === 'dj') $('[data-e=dj]', form).hidden = true; });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const dj = form.dj.value.trim(), estilo = form.estilo.value.trim();
    if (dj.length < 2) { $('[data-e=dj]', form).hidden = false; form.dj.focus(); return; }
    const lista = leerLista('eventos', reservaValida).filter(x => x.fecha !== form.fecha.value);   // una por día: la nueva sustituye a la anterior
    const texto = estilo || t('pn_ses_especial');
    lista.push({ id: `EV-${Date.now().toString(36)}`, fecha: form.fecha.value, hora: form.hora.value, dj, estilo: { es: texto, ca: texto, en: texto }, creada: new Date().toISOString() });
    guardar('eventos', lista);
    ctx.aviso(t('pn_ses_ok', { n: dj, d: fechaLarga(form.fecha.value) }));
    form.dj.value = ''; form.estilo.value = '';
    pintar();
  });
  v.addEventListener('click', e => {
    const q = e.target.closest('.pn-ses-quitar');
    if (q) { guardar('eventos', leerLista('eventos', reservaValida).filter(x => x.id !== q.dataset.id)); ctx.aviso(t('pn_ses_quitada')); pintar(); return; }
    if (e.target.closest('.pn-ver-ses')) ctx.cerrar('#experiencias');
  });
  pintar();
  escuchar('eventos', () => { if (v.isConnected) pintar(); });
}
