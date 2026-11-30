/* PANEL · RESERVAS: las del día elegido (simuladas + las hechas en esta demo desde la web),
   en lista o sobre el plano de la sala a una hora, con filtros, ficha de cada reserva y la lista de espera. */
import { MESAS, MENSAJES, ZONAS, REGLAS } from '../../config/reservas.js?v=202611261733';
import { t } from '../nucleo/i18n.js?v=202611261733';
import { $, $$ } from '../nucleo/util.js?v=202611261733';
import { leer, guardar } from '../nucleo/almacen.js?v=202611261733';
import { icono } from '../modulos/iconos.js?v=202611261733';
import { tx } from '../modulos/carta-util.js?v=202611261733';
import { crearPlano } from '../modulos/plano.js?v=202611261733';
import { crearTelefono } from '../modulos/mensajes.js?v=202611261733';
import { ZONA, hoyIso, diaDe, horasDe, hhmm } from '../modulos/agenda.js?v=202611261733';
import { ahoraEn } from '../nucleo/util.js?v=202611261733';
import { reservasDe, esperaDe, ocupacion } from './datos.js?v=202611261733';
import { esc, nf, fechaLarga, botonesDias, primerDiaAbierto, filaReserva, fichaReserva, pastilla, personasTxt, codigoDe, sitioTxt } from './comun.js?v=202611261733';

const ESTADOS_FILTRO = ['todas', 'confirmada', 'pendiente', 'en-mesa', 'asistio', 'cancelada', 'noshow'];

export function vistaReservas(v, ctx) {
  const st = ctx.estado;
  if (!st.dia || !diaDe(st.dia).abierto || st.dia < hoyIso()) st.dia = primerDiaAbierto();
  st.res = st.res || { servicio: 'todo', buscar: '', estado: 'todas', modo: 'lista', franja: null };
  const f = st.res;

  v.innerHTML = `
    <div class="pn-dias" role="group" aria-label="${t('pn_elegir_dia')}"></div>
    <div class="pn-herr">
      <div class="pn-seg" role="group" aria-label="${t('pn_servicio')}">${['todo', 'brunch', 'comida', 'sunset'].map(s => `<button type="button" data-serv="${s}" aria-pressed="${f.servicio === s}">${t(s === 'todo' ? 'pn_todo' : 'rs_' + s)}</button>`).join('')}</div>
      <label class="pn-buscar">${icono('buscar', { tam: 18 })}<span class="sr">${t('pn_buscar')}</span><input type="search" value="${esc(f.buscar)}" placeholder="${t('pn_buscar_ej')}" autocomplete="off"></label>
      <label class="pn-select-l"><span class="sr">${t('pn_estado')}</span><select class="pn-select">${ESTADOS_FILTRO.map(e => `<option value="${e}" ${f.estado === e ? 'selected' : ''}>${e === 'todas' ? t('pn_todos_estados') : t('pn_est_' + e)}</option>`).join('')}</select></label>
      <div class="pn-seg pn-modo" role="group" aria-label="${t('pn_ver_como')}">
        <button type="button" data-modo="lista" aria-pressed="${f.modo === 'lista'}">${icono('lista', { tam: 17 })}<span>${t('pn_lista')}</span></button>
        <button type="button" data-modo="plano" aria-pressed="${f.modo === 'plano'}">${icono('plano', { tam: 17 })}<span>${t('pn_plano')}</span></button>
      </div>
    </div>
    <p class="pn-linea" aria-live="polite"></p>
    <div class="pn-rejilla dos-uno">
      <section class="pn-tarjeta pn-res-caja" aria-labelledby="pn-res-t">
        <div class="pn-tarjeta-cab"><h2 class="pn-h3" id="pn-res-t"></h2></div>
        <div class="pn-res-cuerpo"></div>
      </section>
      <section class="pn-tarjeta pn-espera" aria-labelledby="pn-esp-t"></section>
    </div>`;

  let lista = [];
  const filtradas = () => {
    const q = f.buscar.trim().toLowerCase();
    return lista.filter(r => (f.servicio === 'todo' || r.servicio === f.servicio)
      && (f.estado === 'todas' || r.estado === f.estado || (f.estado === 'cancelada' && r.estado === 'liberada'))
      && (!q || [r.nombre, r.mesa || '', codigoDe(r), r.hora].some(x => x.toLowerCase().includes(q))));
  };
  function pintar() {
    lista = reservasDe(st.dia);
    $('.pn-dias', v).innerHTML = botonesDias(st.dia);
    const vivas = lista.filter(r => !['cancelada', 'liberada'].includes(r.estado)), esp = esperaDe(st.dia).filter(e => e.estado === 'esperando');
    // Las canceladas o liberadas salen en la lista (con su estado) pero no cuentan como reservas: se dice cuántas son para que cuadren los números
    const anuladas = lista.length - vivas.length;
    $('.pn-linea', v).innerHTML = `<b>${fechaLarga(st.dia)}</b> · ${t('pn_n_reservas', { n: nf(vivas.length) })} · ${personasTxt(vivas.reduce((a, r) => a + r.personas, 0))} · ${t('pn_n_espera', { n: esp.length })}${anuladas ? ` · ${t('pn_n_anuladas', { n: anuladas })}` : ''}`;
    pintarCuerpo(); pintarEspera();
  }

  // ---- Lista ----
  function pintarCuerpo() {
    const cuerpo = $('.pn-res-cuerpo', v), sel = filtradas();
    $('#pn-res-t', v).textContent = f.modo === 'plano' ? t('pn_plano_t') : t('pn_lista_t', { n: sel.length });
    if (f.modo === 'lista') {
      const grupos = ['brunch', 'comida', 'sunset'].map(s => [s, sel.filter(r => r.servicio === s)]).filter(([, l]) => l.length);
      cuerpo.innerHTML = grupos.length ? grupos.map(([s, l]) => `<h3 class="pn-grupo">${icono({ brunch: 'sol', comida: 'plato', sunset: 'coctel' }[s], { tam: 16 })}${t('rs_' + s)} <small>${t('pn_n_reservas', { n: l.length })} · ${personasTxt(l.reduce((a, r) => a + r.personas, 0))}</small></h3>
        <ul class="pn-filas pn-filas-larga">${l.map(filaReserva).join('')}</ul>`).join('')
        : `<p class="pn-vacio">${t('pn_sin_resultados')}</p>`;
      return;
    }
    // ---- Plano de la sala a una hora ----
    const horas = horasDe(diaDe(st.dia), { todas: true }), oc = ocupacion(st.dia);
    if (!f.franja || !horas.some(h => h.hora === f.franja)) {
      const ahora = ahoraEn(ZONA).min, enCurso = st.dia === hoyIso() && horas.find(h => h.min <= ahora && ahora < h.min + REGLAS.intervalo);
      f.franja = (enCurso || oc.reduce((m, h) => h.pct > m.pct ? h : m, oc[0]) || horas[0]).hora;
    }
    const h = horas.find(x => x.hora === f.franja);
    cuerpo.innerHTML = `<div class="pn-franjas" role="group" aria-label="${t('f_hora')}">${horas.map(x => `<button type="button" class="pn-franja" data-franja="${x.hora}" aria-pressed="${x.hora === f.franja}">${x.hora}<small>${oc.find(o => o.hora === x.hora)?.pct ?? 0} %</small></button>`).join('')}</div>
      <div class="pn-plano"></div>
      <ul class="pn-leyenda"><li class="l-res">${t('pn_reservada')}</li><li class="l-lib">${t('rs_libre')}</li></ul>`;
    const enMesa = {};
    lista.filter(r => !['cancelada'].includes(r.estado) && r.mesa && r.min <= h.min && h.min < r.min + r.franjas * REGLAS.intervalo).forEach(r => { enMesa[r.mesa] = r; });
    const plano = crearPlano($('.pn-plano', cuerpo), { mesas: MESAS, pulsables: true, rotulos: { entrada: t('rs_entrada'), chill: t('rs_chill'), barra: tx(ZONAS.barra.nombre), palmeras: tx(ZONAS.palmeras.nombre), camas: tx(ZONAS.camas.nombre), mar: t('rs_mar') },
      alElegir: id => { const r = enMesa[id]; if (r) fichaReserva(ctx, r); else ctx.aviso(t('pn_mesa_libre', { m: sitioTxt(id), h: f.franja })); } });
    const estados = {}; MESAS.forEach(m => { estados[m.id] = enMesa[m.id] ? 'ocupada' : 'libre'; });
    plano.pintar(estados, null, id => { const r = enMesa[id]; return r ? `${sitioTxt(id)} · ${r.nombre} · ${personasTxt(r.personas)} · ${r.hora}` : `${sitioTxt(id)} · ${t('rs_libre')}`; });
  }

  // ---- Lista de espera ----
  function pintarEspera() {
    const caja = $('.pn-espera', v), esp = esperaDe(st.dia);
    caja.innerHTML = `<div class="pn-tarjeta-cab"><h2 class="pn-h3" id="pn-esp-t">${t('pn_espera_t')}</h2><span class="pn-cont-g">${esp.filter(e => e.estado === 'esperando').length}</span></div>
      <p class="pn-nota">${t('pn_espera_ayuda')}</p>
      ${esp.length ? `<ol class="pn-esp-lista">${esp.map(e => `<li>
        <span class="pn-esp-pos">${e.posicion}</span>
        <div><b>${esc(e.nombre)}</b>${e.propia ? `<span class="etq">${t('pn_tuya')}</span>` : ''}<small>${personasTxt(e.personas)} · ${e.hora}</small></div>
        ${e.estado === 'esperando' ? `<button type="button" class="btn pequeno pn-avisar" data-id="${esc(e.id)}">${icono('mensaje')}<span>${t('pn_avisar')}</span></button>` : pastilla('avisada')}
      </li>`).join('')}</ol>` : `<p class="pn-vacio">${t('pn_espera_vacia')}</p>`}`;
    if (st.verEspera) { st.verEspera = false; requestAnimationFrame(() => caja.scrollIntoView({ block: 'center' })); }
  }

  // ---- Eventos ----
  v.addEventListener('click', e => {
    const d = e.target.closest('.pn-dia'); if (d && !d.disabled) { st.dia = d.dataset.iso; f.franja = null; pintar(); return; }
    const s = e.target.closest('[data-serv]'); if (s) { f.servicio = s.dataset.serv; $$('[data-serv]', v).forEach(b => b.setAttribute('aria-pressed', String(b === s))); pintarCuerpo(); return; }
    const m = e.target.closest('[data-modo]'); if (m) { f.modo = m.dataset.modo; $$('[data-modo]', v).forEach(b => b.setAttribute('aria-pressed', String(b === m))); pintarCuerpo(); return; }
    const fr = e.target.closest('.pn-franja'); if (fr) { f.franja = fr.dataset.franja; pintarCuerpo(); $(`.pn-franja[data-franja="${f.franja}"]`, v)?.focus(); return; }
    const fila = e.target.closest('.pn-fila'); if (fila) { const r = lista.find(x => x.id === fila.dataset.id); if (r) fichaReserva(ctx, r); return; }
    const av = e.target.closest('.pn-avisar'); if (av) avisar(av.dataset.id);
  });
  $('.pn-buscar input', v).addEventListener('input', e => { f.buscar = e.target.value; pintarCuerpo(); });
  $('.pn-select', v).addEventListener('change', e => { f.estado = e.target.value; pintarCuerpo(); });

  // Avisar al de la lista de espera: se guarda y se enseña el WhatsApp que recibiría
  function avisar(id) {
    const e = esperaDe(st.dia).find(x => x.id === id); if (!e) return;
    const avisos = leer('panel-avisos', {}) || {}; avisos[id] = new Date().toISOString(); guardar('panel-avisos', avisos);
    const vals = { n: e.nombre.split(' ')[0], p: personasTxt(e.personas), f: fechaLarga(e.fecha), h: e.hora, o: e.posicion };
    const txt = k => tx(MENSAJES[k]).replace(/\{(\w)\}/g, (_, x) => vals[x] ?? '');
    const ahora = hhmm(ahoraEn(ZONA).min);
    const c = ctx.cajon({ titulo: t('pn_aviso_t', { n: e.nombre }), contenido: `<p class="pn-nota">${t('pn_aviso_txt')}</p><div class="pn-tel-mini"></div>` });
    crearTelefono($('.pn-tel-mini', c)).mostrar([{ de: 'local', texto: txt('espera'), hora: '', nota: t('pn_auto_espera') }, { de: 'local', texto: txt('mesaLibre'), hora: ahora, nota: t('pn_ahora') }, { de: 'cliente', texto: tx(MENSAJES.respuestaSi), hora: ahora }]);
    ctx.aviso(t('pn_avisado', { n: e.nombre }));
    pintarEspera();
  }

  pintar();
  const alCambio = e => { const k = e.detail?.clave || (e.key || '').replace('monstera-', ''); if (['reservas', 'espera', 'panel-avisos'].includes(k)) pintar(); };
  addEventListener('almacen', alCambio); addEventListener('storage', alCambio);
  return { destruir() { removeEventListener('almacen', alCambio); removeEventListener('storage', alCambio); } };
}
