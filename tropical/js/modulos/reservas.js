/* ============================================================================
   RESERVAS · el sistema comercial de la demo (todo SIMULADO y guardado solo en este navegador)
   1 Cuándo (personas, día, hora) → 2 Dónde (plano de la terraza) → 3 Tus datos → 4 Confirmación
   - Turnos de brunch (fin de semana), comida y sunset; la hora del atardecer de ese día se marca.
   - Camas balinesas: consumo mínimo y señal SIMULADA (no se cobra nada ni se pide ninguna tarjeta).
   - Si la hora está completa: lista de espera. Confirmación con una hoja que gira, calendario,
     modificar y cancelar. Los mensajes automáticos se ven en el teléfono de al lado:
     al reservar, el día antes («mañana hace sol»), si llueve (plan B) y después (reseña).
   ============================================================================ */
import { NEGOCIO } from '../../config/negocio.js?v=202611261733';
import { REGLAS, ZONAS, MESAS, OCASIONES, MENSAJES, CAMAS, TEMPERATURAS } from '../../config/reservas.js?v=202611261733';
import { ALERGENOS } from '../../config/carta.js?v=202611261733';
import { t, aplicar, locale } from '../nucleo/i18n.js?v=202611261733';
import { $, $$ } from '../nucleo/util.js?v=202611261733';
import { irA, reducido } from '../nucleo/movimiento.js?v=202611261733';
import { leer, leerLista, guardar, escuchar } from '../nucleo/almacen.js?v=202611261733';
import { icono } from './iconos.js?v=202611261733';
import { monstera } from './hojas.js?v=202611261733';
import { tx, euros, esc, platoPorId, nombreAlergeno, iconoAlergeno } from './carta-util.js?v=202611261733';
import { crearPlano } from './plano.js?v=202611261733';
import { crearTelefono } from './mensajes.js?v=202611261733';
// Días, horas y disponibilidad simulada: compartidos con el panel del dueño
import { ZONA, aMin, hhmm, proximosDias, horasDe, cabe, ocupadaSim, completaForzada, enEsperaSim, reservaValida, atardecerDe } from './agenda.js?v=202611261733';

const fechaLarga = iso => new Date(`${iso}T12:00:00Z`).toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
const personasTxt = n => n === 1 ? t('rs_persona_1') : t('rs_personas_n', { n });
const codigoNuevo = () => { const L = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let c = ''; for (let i = 0; i < 4; i++) c += L[Math.floor(Math.random() * L.length)]; return `MO·${c}`; };
const mesaDe = id => MESAS.find(m => m.id === id);
// «Cama C3», «Barra B2» o «Mesa P4», con su zona
const nombreSitio = id => { const m = mesaDe(id); return t(m.forma === 'cama' ? 'rs_cama' : m.forma === 'barra' ? 'rs_taburetes' : 'rs_mesa', { m: id }); };
const sitioLargo = id => `${nombreSitio(id)} · ${tx(ZONAS[mesaDe(id).zona].nombre)}`;
const ICONO_SERVICIO = { brunch: 'sol', comida: 'plato', sunset: 'coctel' };

export function montarReservas() {
  const app = $('#reservas-app'); if (!app) return;
  let dias = proximosDias(), dia = dias.find(d => d.abierto) || dias[0];
  let st = { personas: 2, hora: null, mesa: null, cualquiera: false, espera: false, paso: 1, editando: null };
  let ultima = null;   // la última reserva o inscripción hecha en esta visita

  const propias = () => leerLista('reservas', reservaValida);
  const ocupada = (m, d, hora, min) => propias().some(r => r.estado === 'confirmada' && r.fecha === d.iso && r.hora === hora && r.mesa === m.id && r.codigo !== st.editando)
    || ocupadaSim(m, d, hora, min);
  function estadoHora(d, h) {
    if (h.hora === completaForzada(d)) return 'completo';
    const libres = MESAS.filter(m => cabe(m, st.personas) && !ocupada(m, d, h.hora, h.min)).length;
    return libres === 0 ? 'completo' : libres <= 2 ? 'pocas' : 'libre';
  }
  const esCama = () => !!st.mesa && mesaDe(st.mesa).zona === 'camas';

  app.innerHTML = `
    <div class="rs">
      <div class="rs-tarjeta">
        <ol class="rs-pasos">${[1, 2, 3, 4].map(n => `<li data-n="${n}"><b>${n}</b><span data-t="rs_paso${n}"></span></li>`).join('')}</ol>
        <p class="rs-editando" hidden></p>
        <p class="rs-preparada" hidden></p>

        <section class="rs-panel" data-paso="1" aria-labelledby="rs-p1">
          <h3 class="rs-h" id="rs-p1" tabindex="-1" data-t="rs_paso1_t"></h3>
          <div class="campo"><span class="etiq" id="rs-pers-t" data-t="f_personas"></span>
            <div class="rs-pers"><div class="contador" role="group" aria-labelledby="rs-pers-t"><button type="button" class="rs-menos" data-t-attr="aria-label:sp_menos">${icono('menos')}</button><output aria-live="polite">2</output><button type="button" class="rs-mas" data-t-attr="aria-label:sp_mas">${icono('mas')}</button></div><p class="rs-grupo"></p></div></div>
          <div class="campo"><span class="etiq" data-t="f_fecha"></span><div class="dias rs-dias" role="group" data-t-attr="aria-label:f_fecha"></div></div>
          <div class="campo"><span class="etiq" data-t="f_hora"></span><div class="rs-horas"></div></div>
          <div class="rs-acciones"><button type="button" class="btn btn-1 rs-sig1" disabled><span data-t="rs_siguiente"></span>${icono('flecha')}</button></div>
        </section>

        <section class="rs-panel" data-paso="2" aria-labelledby="rs-p2" hidden>
          <h3 class="rs-h" id="rs-p2" tabindex="-1" data-t="rs_elegir_sitio"></h3>
          <p class="rs-ayuda" data-t="rs_plano_ayuda"></p>
          <div class="rs-plano"></div>
          <ul class="rs-leyenda"><li class="l-libre" data-t="rs_libre"></li><li class="l-ocupada" data-t="rs_ocupada"></li><li class="l-pequena" data-t="rs_no_encaja"></li><li class="l-elegida" data-t="rs_elegido"></li></ul>
          <div class="rs-zona" hidden></div>
          <label class="casilla rs-igual"><input type="checkbox"><span><b data-t="rs_cualquiera"></b><br><small data-t="rs_cualquiera_txt"></small></span></label>
          <p class="rs-error" data-e="mesa" hidden data-t="rs_err_mesa"></p>
          <div class="rs-acciones"><button type="button" class="btn secundario rs-atras">${icono('flecha')}<span data-t="rs_atras"></span></button><button type="button" class="btn btn-1 rs-sig2"><span data-t="rs_siguiente"></span>${icono('flecha')}</button></div>
        </section>

        <section class="rs-panel" data-paso="3" aria-labelledby="rs-p3" hidden>
          <h3 class="rs-h" id="rs-p3" tabindex="-1" data-t="rs_paso3"></h3>
          <div class="rs-aviso-espera" hidden><b data-t="rs_espera_tit"></b><p data-t="rs_espera_txt"></p></div>
          <form class="rs-form" novalidate>
            <div class="rs-dos">
              <label class="campo"><span class="etiq" data-t="f_nombre"></span><input class="entrada" name="nombre" autocomplete="name" data-t-attr="placeholder:f_nombre_ej" required><small class="rs-error" data-e="nombre" hidden data-t="rs_err_nombre"></small></label>
              <label class="campo"><span class="etiq" data-t="f_telefono"></span><input class="entrada" name="telefono" type="tel" autocomplete="tel" placeholder="600 000 000" required><small class="rs-error" data-e="telefono" hidden data-t="rs_err_tel"></small></label>
            </div>
            <label class="campo"><span class="etiq" data-t="rs_email"></span><input class="entrada" name="email" type="email" autocomplete="email" data-t-attr="placeholder:rs_email_ej" required><small class="rs-error" data-e="email" hidden data-t="rs_err_email"></small></label>
            <div class="rs-cama rs-solo-reserva" hidden></div>
            <fieldset class="campo rs-solo-reserva"><legend class="etiq" data-t="rs_ocasion"></legend><div class="chips rs-ocasion">${OCASIONES.map(o => `<button type="button" class="chip" data-oc="${o}" aria-pressed="${o === 'ninguna'}"><span data-t="oc_${o}"></span></button>`).join('')}</div></fieldset>
            <label class="campo rs-solo-reserva"><span class="etiq" data-t="rs_peticiones"></span><textarea class="entrada rs-area" name="peticiones" rows="3" data-t-attr="placeholder:rs_peticiones_ej"></textarea></label>
            <fieldset class="campo rs-solo-reserva"><legend class="etiq" data-t="rs_alergias"></legend><div class="chips rs-alergias">${Object.keys(ALERGENOS).map(a => `<button type="button" class="chip pequeno" data-al="${a}" aria-pressed="false">${iconoAlergeno(a, 15)}<span class="al-n" data-al="${a}"></span></button>`).join('')}</div><small class="rs-nota" data-t="rs_alergias_nota"></small></fieldset>
            <div class="rs-mascota rs-solo-reserva"><label class="interruptor"><input type="checkbox" name="mascota"><span data-t="rs_mascota"></span></label><small class="rs-nota rs-mascota-nota" hidden></small></div>
            <div class="rs-seleccion rs-solo-reserva" hidden></div>
            <label class="interruptor"><input type="checkbox" name="whatsapp" checked><span data-t="rs_whatsapp"></span></label>
            <label class="casilla"><input type="checkbox" name="privacidad" required><span data-t="f_privacidad"></span></label>
            <small class="rs-error" data-e="privacidad" hidden data-t="rs_err_priv"></small>
            <div class="rs-acciones"><button type="button" class="btn secundario rs-atras">${icono('flecha')}<span data-t="rs_atras"></span></button><button type="submit" class="btn btn-cta rs-enviar"><span class="rs-enviar-t" data-t="rs_confirmar"></span>${icono('check')}</button></div>
          </form>
        </section>

        <section class="rs-panel" data-paso="4" aria-labelledby="rs-p4" hidden>
          <h3 class="rs-h sr" id="rs-p4" tabindex="-1" data-t="rs_paso4"></h3>
          <div class="rs-final"></div>
        </section>
        <p class="rs-demo">${icono('check', { tam: 16 })}<span data-t="rs_demo"></span></p>
      </div>

      <aside class="rs-lado">
        <div class="rs-resumen" aria-live="polite"></div>
        <div class="rs-mensajes">
          <h3 class="rs-mtit" data-t="ms_tit"></h3>
          <p class="rs-mtxt" data-t="ms_txt"></p>
          <div class="rs-tel"></div>
          <div class="rs-escenas" role="tablist" data-t-attr="aria-label:ms_tit">
            <button type="button" role="tab" data-esc="ahora" aria-selected="true" data-t="ms_ahora"></button>
            <button type="button" role="tab" data-esc="antes" aria-selected="false" data-t="ms_antes"></button>
            <button type="button" role="tab" data-esc="lluvia" aria-selected="false" data-t="ms_lluvia"></button>
            <button type="button" role="tab" data-esc="despues" aria-selected="false" data-t="ms_despues"></button>
          </div>
          <p class="rs-ejemplo" data-t="ms_ejemplo"></p>
          <p class="rs-simul">${icono('mensaje', { tam: 15 })}<span data-t="ms_simulacion"></span></p>
        </div>
      </aside>
    </div>`;

  const form = $('.rs-form', app);
  const rotulos = () => ({ entrada: t('rs_entrada'), chill: t('rs_chill'), barra: tx(ZONAS.barra.nombre), palmeras: tx(ZONAS.palmeras.nombre), camas: tx(ZONAS.camas.nombre), mar: t('rs_mar') });
  const plano = crearPlano($('.rs-plano', app), {
    mesas: MESAS, rotulos: rotulos(),
    alElegir: id => { st.mesa = id; st.cualquiera = false; $('.rs-igual input', app).checked = false; pintarPlano(); resumen(); }
  });
  const tel = crearTelefono($('.rs-tel', app));
  let escena = 'ahora';

  // ---- Paso 1: personas, día y hora ----
  function pintarDias() {
    $('.rs-dias', app).innerHTML = dias.map(d => {
      const f = new Date(`${d.iso}T12:00:00Z`), loc = locale();
      const arriba = d.i === 0 ? t('rs_hoy') : d.i === 1 ? t('rs_manana') : f.toLocaleDateString(loc, { weekday: 'short', timeZone: 'UTC' });
      return `<button type="button" class="dia-b" data-iso="${d.iso}" aria-pressed="${d.iso === dia.iso}" ${d.abierto ? '' : 'disabled'} aria-label="${fechaLarga(d.iso)}${d.abierto ? '' : ` · ${t('rs_cerrado')}`}"><small>${arriba}</small><b>${f.getUTCDate()}</b><small>${d.abierto ? f.toLocaleDateString(loc, { month: 'short', timeZone: 'UTC' }) : t('rs_cerrado')}</small></button>`;
    }).join('');
  }
  function pintarHoras() {
    const horas = horasDe(dia);
    if (!horas.length) { $('.rs-horas', app).innerHTML = `<p class="rs-vacio">${t(dia.abierto ? 'rs_sin_horas' : 'rs_dia_cerrado')}</p>`; st.hora = null; return; }
    const sol = aMin(atardecerDe(dia.iso));
    const grupos = ['brunch', 'comida', 'sunset'].map(s => [s, horas.filter(h => h.servicio === s)]).filter(([, l]) => l.length);
    $('.rs-horas', app).innerHTML = grupos.map(([s, l]) => `<div class="rs-servicio"><p class="rs-serv-t">${icono(ICONO_SERVICIO[s], { tam: 15 })}${t(`rs_${s}`)}</p><div class="horas">${l.map(h => {
      const e = estadoHora(dia, h), atardece = h.min >= sol - 45 && h.min <= sol + 10 && e !== 'completo';
      const nota = e === 'completo' ? t('rs_espera_hora') : atardece ? t('h_sunset') : e === 'pocas' ? t('h_pocas') : t('h_libre');
      return `<button type="button" class="hora${e === 'pocas' ? ' pocas' : ''}${e === 'completo' ? ' completa' : ''}${atardece ? ' atardecer' : ''}" data-h="${h.hora}" data-estado="${e}" aria-pressed="${h.hora === st.hora}">${h.hora}<small>${nota}</small></button>`;
    }).join('')}</div></div>`).join('');
    if (st.hora && !horas.some(h => h.hora === st.hora)) st.hora = null;
  }
  function pintarPaso1() {
    $('.rs-pers output', app).textContent = String(st.personas);
    $('.rs-menos', app).disabled = st.personas <= 1; $('.rs-mas', app).disabled = st.personas >= REGLAS.maxPersonas;
    $('.rs-grupo', app).textContent = st.personas >= REGLAS.maxPersonas ? t('rs_grupo', { n: REGLAS.maxPersonas }) : '';
    pintarDias(); pintarHoras();
    $('.rs-sig1', app).disabled = !st.hora;
    $('.rs-sig1 [data-t]', app).textContent = st.espera ? t('rs_apuntarme') : t('rs_siguiente');
  }
  $('.rs-menos', app).addEventListener('click', () => { st.personas = Math.max(1, st.personas - 1); st.mesa = null; refrescarHora(); });
  $('.rs-mas', app).addEventListener('click', () => { st.personas = Math.min(REGLAS.maxPersonas, st.personas + 1); st.mesa = null; refrescarHora(); });
  function refrescarHora() {
    // Si al cambiar personas la hora elegida pasa a estar completa, se convierte en lista de espera
    pintarPaso1();
    const b = st.hora && $(`.hora[data-h="${st.hora}"]`, app);
    st.espera = !!b && b.dataset.estado === 'completo';
    pintarPaso1(); resumen();
  }
  $('.rs-dias', app).addEventListener('click', e => { const b = e.target.closest('.dia-b'); if (!b || b.disabled) return; dia = dias.find(d => d.iso === b.dataset.iso); st.hora = null; st.mesa = null; st.espera = false; pintarPaso1(); resumen(); });
  $('.rs-horas', app).addEventListener('click', e => {
    const b = e.target.closest('.hora'); if (!b) return;
    st.hora = b.dataset.h; st.espera = b.dataset.estado === 'completo'; st.mesa = null;
    pintarPaso1(); resumen();
  });
  $('.rs-sig1', app).addEventListener('click', () => ir(st.espera ? 3 : 2));

  // ---- Paso 2: sitio en el plano ----
  function pintarPlano() {
    const h = horasDe(dia, { todas: true }).find(x => x.hora === st.hora);
    const estados = {};
    MESAS.forEach(m => { estados[m.id] = h && ocupada(m, dia, st.hora, h.min) ? 'ocupada' : m.plazas < st.personas ? 'pequena' : !cabe(m, st.personas) ? 'grande' : 'libre'; });
    if (st.mesa && estados[st.mesa] !== 'libre') st.mesa = null;
    const estadoTxt = { libre: 'rs_libre', ocupada: 'rs_ocupada', pequena: 'rs_pequena', grande: 'rs_grande' };
    plano.pintar(estados, st.mesa, (id, e) => `${sitioLargo(id)} · ${t('rs_plazas', { n: mesaDe(id).plazas })} · ${t(estadoTxt[e])}`);
    plano.rotular(rotulos());
    const zona = st.mesa && ZONAS[mesaDe(st.mesa).zona], caja = $('.rs-zona', app);
    caja.hidden = !zona;
    if (zona) caja.innerHTML = `<img src="${zona.foto}" alt="" loading="lazy" decoding="async"><div><p class="etiq">${t('rs_foto_zona')}</p><b>${sitioLargo(st.mesa)}</b><p>${tx(zona.desc)}</p>${esCama() ? `<p class="rs-cama-info">${icono('estrella', { tam: 15 })}${t('rs_cama_info', { m: euros(CAMAS.minimo), s: euros(CAMAS.senal) })}</p>` : ''}</div>`;
    $('[data-e=mesa]', app).hidden = true;
  }
  $('.rs-igual input', app).addEventListener('change', e => { st.cualquiera = e.target.checked; if (st.cualquiera) st.mesa = null; pintarPlano(); resumen(); });
  $('.rs-sig2', app).addEventListener('click', () => { if (!st.mesa && !st.cualquiera) { $('[data-e=mesa]', app).hidden = false; return; } ir(3); });
  $$('.rs-atras', app).forEach(b => b.addEventListener('click', () => ir(st.paso === 3 && !st.espera ? 2 : 1)));

  // ---- Paso 3: tus datos ----
  $('.rs-ocasion', app).addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; $$('.rs-ocasion .chip', app).forEach(c => c.setAttribute('aria-pressed', String(c === b))); });
  $('.rs-alergias', app).addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); });
  const nombresAlergenos = () => $$('.al-n', app).forEach(s => { s.textContent = nombreAlergeno(s.dataset.al); });
  // Perro: bienvenido bajo las palmeras; en las camas y la barra se avisa
  function notaMascota() {
    const n = $('.rs-mascota-nota', app), si = form.mascota.checked;
    n.hidden = !si;
    if (si) n.textContent = st.mesa && mesaDe(st.mesa).zona !== 'palmeras' ? t('rs_mascota_otra') : t('rs_mascota_ok');
  }
  form.mascota.addEventListener('change', notaMascota);
  // Camas balinesas: consumo mínimo y señal simulada (no se pide ninguna tarjeta)
  function pintarCama() {
    const caja = $('.rs-cama', app), si = !st.espera && esCama();
    caja.hidden = !si;
    if (!si) return;
    const marcado = form.elements.minimo?.checked;
    caja.innerHTML = `<p class="etiq">${icono('estrella', { tam: 14 })} ${t('rs_cama_t')}</p>
      <p>${t('rs_cama_txt', { m: euros(CAMAS.minimo), s: euros(CAMAS.senal) })}</p>
      <p class="rs-senal"><span>${t('rs_senal')}</span><b>${euros(CAMAS.senal)}</b><small>${t('rs_senal_demo')}</small></p>
      <label class="casilla"><input type="checkbox" name="minimo"${marcado ? ' checked' : ''}><span>${t('rs_cama_acepto', { m: euros(CAMAS.minimo) })}</span></label>
      <small class="rs-error" data-e="minimo" hidden>${t('rs_err_minimo')}</small>`;
  }
  // Selección de «Sorpréndeme» guardada en este navegador: se puede pedir para la mesa
  function pintarSeleccion() {
    const sel = leer('sorpresa'), caja = $('.rs-seleccion', app);
    const platos = sel && Array.isArray(sel.platos) ? sel.platos.map(x => ({ p: platoPorId(x.id), n: x.n || 1 })).filter(x => x.p) : [];
    caja.hidden = !platos.length;
    if (!platos.length) return;
    caja.innerHTML = `<p class="etiq">${icono('dado', { tam: 14 })} ${t('rs_seleccion')}</p><p class="rs-sel-platos">${platos.map(({ p, n }) => `${esc(tx(p.nombre))}${n > 1 ? ` ×${n}` : ''}`).join(' · ')}</p><p class="rs-sel-total">${personasTxt(sel.personas)} · ${euros(sel.total)}</p><label class="interruptor"><input type="checkbox" name="seleccion" checked><span>${t('rs_seleccion_pedir')}</span></label>`;
  }
  // Validación: cada campo se comprueba al enviar y su aviso se quita en cuanto el dato es correcto
  const REGLAS_CAMPO = {
    nombre: el => el.value.trim().length >= 2,
    telefono: el => /^\+?[\d\s().-]{9,}$/.test(el.value.trim()) && el.value.replace(/\D/g, '').length >= 9,
    email: el => st.espera || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()),
    minimo: el => st.espera || !esCama() || !!(el && el.checked),
    privacidad: el => el.checked
  };
  const marcar = (k, ok) => { const err = $(`[data-e=${k}]`, form); if (err) err.hidden = ok; form.elements[k]?.setAttribute('aria-invalid', String(!ok)); };
  function valido() {
    const mal = Object.keys(REGLAS_CAMPO).filter(k => !REGLAS_CAMPO[k](form.elements[k]));
    Object.keys(REGLAS_CAMPO).forEach(k => marcar(k, !mal.includes(k)));
    if (mal.length) { form.elements[mal[0]]?.focus(); return null; }
    return Object.fromEntries(new FormData(form));
  }
  const revisar = e => { const k = e.target.name; if (REGLAS_CAMPO[k] && form.elements[k].getAttribute('aria-invalid') === 'true' && REGLAS_CAMPO[k](form.elements[k])) marcar(k, true); };
  form.addEventListener('input', revisar);
  form.addEventListener('change', revisar);
  form.addEventListener('submit', e => {
    e.preventDefault();
    // Sin hora (o sin sitio, si no es lista de espera) no se guarda nada: se vuelve al paso que falta
    if (!st.hora) { ir(1); return; }
    if (!st.espera && !st.mesa && !st.cualquiera) { ir(2); $('[data-e=mesa]', app).hidden = false; return; }
    const d = valido(); if (!d) return;
    const boton = $('.rs-enviar', app); boton.disabled = true; $('.rs-enviar-t', app).textContent = t('rs_enviando');
    setTimeout(() => { boton.disabled = false; st.espera ? apuntarEspera(d) : confirmar(d); }, reducido ? 0 : 900);
  });

  // ---- Reservar, lista de espera, modificar y cancelar ----
  function confirmar(d) {
    const lista = propias(), ahoraIso = new Date().toISOString(), sel = leer('sorpresa');
    const r = {
      codigo: st.editando || codigoNuevo(), fecha: dia.iso, hora: st.hora, personas: st.personas,
      mesa: st.cualquiera ? null : st.mesa, zona: st.mesa ? mesaDe(st.mesa).zona : null,
      nombre: d.nombre.trim(), telefono: d.telefono.trim(), email: d.email.trim(),
      ocasion: $('.rs-ocasion [aria-pressed=true]', app)?.dataset.oc || 'ninguna',
      peticiones: (d.peticiones || '').trim(), alergias: $$('.rs-alergias [aria-pressed=true]', app).map(b => b.dataset.al),
      mascota: !!form.mascota.checked, senal: esCama() ? CAMAS.senal : 0,
      seleccion: form.elements.seleccion?.checked && sel ? sel : null, whatsapp: !!form.whatsapp.checked,
      estado: 'confirmada', creada: ahoraIso, origen: 'web'
    };
    const i = lista.findIndex(x => x.codigo === r.codigo);
    if (i >= 0) lista[i] = { ...lista[i], ...r, modificada: ahoraIso }; else lista.push(r);
    guardar('reservas', lista);
    ultima = { tipo: 'reserva', r }; st.editando = null;
    pintarFinal(true); ir(4);
    escena = 'ahora'; pintarEscenas(); telefono(true);
  }
  function apuntarEspera(d) {
    const lista = leerLista('espera', reservaValida);
    // Puesto en la lista: detrás de los grupos que ya esperan (los simulados de esa hora y los apuntados desde aquí)
    const enEsaHora = lista.filter(x => x.fecha === dia.iso && x.hora === st.hora && x.estado !== 'avisada').length;
    const antes = st.hora === completaForzada(dia) ? enEsperaSim(dia) : 0;
    const e = { id: `E-${Date.now().toString(36)}`, fecha: dia.iso, hora: st.hora, personas: st.personas, nombre: d.nombre.trim(), telefono: d.telefono.trim(), posicion: antes + enEsaHora + 1, estado: 'esperando', creada: new Date().toISOString() };
    lista.push(e); guardar('espera', lista);
    ultima = { tipo: 'espera', r: e };
    pintarFinal(true); ir(4);
    escena = 'ahora'; pintarEscenas(); telefono(true);
  }
  function cancelar() {
    const lista = propias(), i = lista.findIndex(x => x.codigo === ultima.r.codigo);
    if (i >= 0) { lista[i].estado = 'cancelada'; lista[i].cancelada = new Date().toISOString(); guardar('reservas', lista); }
    ultima = { tipo: 'cancelada', r: { ...ultima.r, estado: 'cancelada' } };
    pintarFinal(false); pintarEscenas(); telefono(true);
  }
  function modificar() {
    const r = ultima.r;
    st = { ...st, personas: r.personas, hora: r.hora, mesa: r.mesa, cualquiera: !r.mesa, espera: false, editando: r.codigo };
    dias = proximosDias();
    dia = dias.find(x => x.iso === r.fecha) || dia;
    form.nombre.value = r.nombre; form.telefono.value = r.telefono; form.email.value = r.email; form.peticiones.value = r.peticiones || '';
    form.mascota.checked = !!r.mascota;
    $$('.rs-ocasion .chip', app).forEach(c => c.setAttribute('aria-pressed', String(c.dataset.oc === r.ocasion)));
    $$('.rs-alergias .chip', app).forEach(c => c.setAttribute('aria-pressed', String(r.alergias.includes(c.dataset.al))));
    $('.rs-igual input', app).checked = st.cualquiera;
    ir(1);
  }
  function nueva() {
    st = { personas: 2, hora: null, mesa: null, cualquiera: false, espera: false, paso: 1, editando: null };
    form.reset(); form.whatsapp.checked = true;
    $$('.rs-ocasion .chip', app).forEach(c => c.setAttribute('aria-pressed', String(c.dataset.oc === 'ninguna')));
    $$('.rs-alergias .chip', app).forEach(c => c.setAttribute('aria-pressed', 'false'));
    $('.rs-igual input', app).checked = false;
    ultima = null; ir(1); pintarEscenas(); telefono(false); pintarPreparada();
  }
  /* Reserva ya preparada desde otra sección (experiencias, fase 6): turno, personas, ocasión y zona preferida.
     Elige el primer día y la primera hora libres de ese turno; el cliente puede cambiarlo todo. */
  function preparar({ personas = 2, servicio = null, ocasion = null, zona = null, motivo = '', fecha = null } = {}) {
    nueva();
    st.personas = Math.max(1, Math.min(REGLAS.maxPersonas, personas));
    st.preferencia = { zona, motivo };
    dias = proximosDias();
    for (const d of dias.filter(x => x.abierto && (!fecha || x.iso === fecha))) {
      const hs = horasDe(d).filter(h => !servicio || h.servicio === servicio);
      const h = hs.find(x => estadoHora(d, x) === 'libre') || hs.find(x => estadoHora(d, x) === 'pocas');
      if (h) { dia = d; st.hora = h.hora; break; }
    }
    if (ocasion) $$('.rs-ocasion .chip', app).forEach(c => c.setAttribute('aria-pressed', String(c.dataset.oc === ocasion)));
    pintarPaso1(); resumen(); pintarPreparada();
    irA('#reservas', { desfase: -70 });
  }
  function pintarPreparada() {
    const p = st.preferencia, caja = $('.rs-preparada', app);
    caja.hidden = !(p && p.motivo);
    if (p && p.motivo) caja.innerHTML = `${icono('estrella', { tam: 16 })}<span>${t('rs_preparada', { m: t(p.motivo), p: personasTxt(st.personas) })}</span>`;   // motivo: clave del texto
  }

  // Calendario (.ics) generado en el propio navegador: no se envía nada
  function calendario(r) {
    const [Y, M, D] = r.fecha.split('-'), ini = aMin(r.hora), fin = ini + REGLAS.duracion;
    const f = (min, extra = 0) => { const d = new Date(Date.UTC(+Y, +M - 1, +D + extra)); const ds = d.toISOString().slice(0, 10).replace(/-/g, ''); return `${ds}T${hhmm(min).replace(':', '')}00`; };
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ORYON//Monstera demo//ES', 'BEGIN:VEVENT', `UID:${r.codigo.replace('·', '-')}@monstera.demo`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`, `DTSTART;TZID=Europe/Madrid:${f(ini, ini >= 1440 ? 1 : 0)}`, `DTEND;TZID=Europe/Madrid:${f(fin, fin >= 1440 ? 1 : 0)}`,
      `SUMMARY:Monstera · ${personasTxt(r.personas)} (demo)`, `LOCATION:${NEGOCIO.direccion.replace(/,/g, '\\,')}`,
      `DESCRIPTION:${t('rs_codigo')}: ${r.codigo}. ${t('rs_ics_demo')}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = `monstera-${r.codigo.replace('·', '-')}.ics`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  // ---- Paso 4: confirmación, lista de espera o cancelada ----
  function pintarFinal(animar) {
    const caja = $('.rs-final', app), x = ultima; if (!x) return;
    const r = x.r, mesaTxt = r.mesa ? sitioLargo(r.mesa) : t('rs_cualquier_mesa');
    if (x.tipo === 'espera') {
      caja.innerHTML = `<div class="rs-ok espera">${icono('reloj', { tam: 40 })}<h3 class="rs-ok-t">${t('rs_espera_ok')}</h3><p>${t('rs_espera_pos', { o: r.posicion, f: fechaLarga(r.fecha), h: r.hora })}</p><p class="rs-nota">${t('rs_espera_txt')}</p><button type="button" class="btn secundario rs-nueva">${t('rs_nueva')}</button></div>`;
      return;
    }
    const cancelada = x.tipo === 'cancelada', llegar = !!document.querySelector('#ubicacion');
    caja.innerHTML = `
      <div class="rs-ok${cancelada ? ' cancelada' : ''}">
        <button class="giro${animar && !cancelada ? '' : ' girado'}" type="button" aria-label="${t('rs_codigo')}: ${r.codigo}"><span class="giro-in"><span class="cara frente">${monstera({ color: '#2F7D4F', vena: '#14513C', tallo: false })}<span class="giro-ok">${icono('check', { tam: 22 })}</span></span><span class="cara dorso"><small>${t('rs_codigo')}</small><span class="codigo">${r.codigo}</span><small>${fechaLarga(r.fecha)} · ${r.hora}</small></span></span></button>
        <div class="rs-ok-txt">
          <h3 class="rs-ok-t">${t(cancelada ? 'rs_cancelada' : 'rs_listo')}</h3>
          <p>${t(cancelada ? 'rs_cancelada_txt' : 'rs_listo_txt')}</p>
          <dl class="rs-dl"><div><dt>${t('f_fecha')}</dt><dd>${fechaLarga(r.fecha)}</dd></div><div><dt>${t('f_hora')}</dt><dd>${r.hora}</dd></div><div><dt>${t('f_personas')}</dt><dd>${personasTxt(r.personas)}</dd></div><div><dt>${t('rs_sitio_t')}</dt><dd>${mesaTxt}</dd></div>${r.senal ? `<div><dt>${t('rs_senal')}</dt><dd>${euros(r.senal)} · ${t('rs_senal_demo')}</dd></div>` : ''}${r.mascota ? `<div><dt>${t('rs_mascota_t')}</dt><dd>${t('rs_mascota_si')}</dd></div>` : ''}<div><dt>${t('f_nombre')}</dt><dd>${esc(r.nombre)}</dd></div></dl>
          <div class="rs-ok-acciones">${cancelada
            ? `<button type="button" class="btn btn-1 rs-nueva">${t('rs_nueva')}${icono('flecha')}</button>`
            : `<button type="button" class="btn btn-1 pequeno rs-cal">${icono('calendario', { tam: 18 })}${t('rs_calendario')}</button>${llegar ? `<button type="button" class="btn pequeno secundario rs-llegar">${icono('ubicacion', { tam: 18 })}${t('rs_llegar')}</button>` : ''}<button type="button" class="btn pequeno secundario rs-mod">${icono('editar', { tam: 18 })}${t('rs_modificar')}</button><button type="button" class="btn pequeno fantasma rs-can">${t('rs_cancelar')}</button>`}</div>
          ${cancelada ? '' : `<p class="rs-lluvia">${icono('aviso', { tam: 16 })}<span>${t('rs_lluvia_txt')}</span> <button type="button" class="enlace rs-ver-lluvia">${t('rs_lluvia_ver')}</button></p>`}
          <div class="rs-seguro" hidden><p>${t('rs_cancelar_seguro')}</p><button type="button" class="btn pequeno btn-cta rs-si">${t('rs_si_cancelar')}</button><button type="button" class="btn pequeno secundario rs-nocan">${t('rs_no')}</button></div>
        </div>
      </div>`;
    if (animar && !cancelada) setTimeout(() => $('.giro', caja)?.classList.add('girado'), reducido ? 0 : 450);
  }
  $('.rs-final', app).addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('giro')) b.classList.toggle('girado');
    if (b.classList.contains('rs-cal')) calendario(ultima.r);
    if (b.classList.contains('rs-llegar')) irA('#ubicacion', { desfase: -70 });
    if (b.classList.contains('rs-mod')) modificar();
    if (b.classList.contains('rs-can')) { $('.rs-seguro', app).hidden = false; $('.rs-si', app).focus(); }
    if (b.classList.contains('rs-nocan')) $('.rs-seguro', app).hidden = true;
    if (b.classList.contains('rs-si')) cancelar();
    if (b.classList.contains('rs-nueva')) nueva();
    if (b.classList.contains('rs-ver-lluvia')) { escena = 'lluvia'; pintarEscenas(); telefono(true); if (innerWidth < 1001) irA('.rs-mensajes', { desfase: -80 }); }
  });

  // ---- Navegación entre pasos ----
  function ir(n) {
    st.paso = n;
    $$('.rs-panel', app).forEach(p => { p.hidden = +p.dataset.paso !== n; });
    $$('.rs-pasos li', app).forEach(li => { const k = +li.dataset.n; li.classList.toggle('hecho', k < n); li.classList.toggle('actual', k === n); if (k === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
    $('.rs-editando', app).hidden = !st.editando; $('.rs-editando', app).textContent = st.editando ? t('rs_modificando', { c: st.editando }) : '';
    if (n === 1) pintarPaso1();
    if (n === 2) {
      pintarPlano();
      // Si se vino de una experiencia con zona (camas balinesas…), se elige ya un sitio libre de esa zona
      if (!st.mesa && !st.cualquiera && st.preferencia?.zona) {
        const h = horasDe(dia, { todas: true }).find(x => x.hora === st.hora);
        const m = h && MESAS.find(x => x.zona === st.preferencia.zona && cabe(x, st.personas) && !ocupada(x, dia, st.hora, h.min));
        if (m) { st.mesa = m.id; pintarPlano(); }
      }
      // En el móvil el plano se desliza de lado (voluntario): se centra solo en el primer sitio libre
      const caja = $('.rs-plano', app), libre = $('.mesa.elegida', caja) || $('.mesa.libre', caja);
      if (libre && caja.scrollWidth > caja.clientWidth + 4) requestAnimationFrame(() => {
        const rc = caja.getBoundingClientRect(), rm = libre.getBoundingClientRect();
        if (rm.left < rc.left + 10 || rm.right > rc.right - 10) caja.scrollTo({ left: caja.scrollLeft + rm.left - rc.left - rc.width / 2 + rm.width / 2, behavior: reducido ? 'auto' : 'smooth' });
      });
    }
    if (n === 3) {
      $('.rs-aviso-espera', app).hidden = !st.espera;
      $$('.rs-solo-reserva', app).forEach(el => { if (!el.classList.contains('rs-seleccion') && !el.classList.contains('rs-cama')) el.hidden = st.espera; });
      form.email.closest('.campo').hidden = st.espera;
      if (st.espera) { $('.rs-seleccion', app).hidden = true; $('.rs-cama', app).hidden = true; }
      else { pintarSeleccion(); pintarCama(); notaMascota(); }
      $('.rs-enviar-t', app).textContent = t(st.espera ? 'rs_apuntarme' : 'rs_confirmar');
    }
    resumen();
    const h = $(`.rs-panel[data-paso="${n}"] .rs-h`, app); h?.focus({ preventScroll: true });
    const top = $('.rs-tarjeta', app).getBoundingClientRect().top;
    if (top < 0 || top > innerHeight * .6) irA('.rs-tarjeta', { desfase: -90, duracion: .8 });
  }

  // ---- Resumen lateral y teléfono ----
  function resumen() {
    const mesa = st.mesa ? sitioLargo(st.mesa) : st.cualquiera ? t('rs_cualquier_mesa') : '—';
    $('.rs-resumen', app).innerHTML = `<p class="rs-res-t">${t('rs_resumen')}</p><dl class="rs-dl">
      <div><dt>${icono('calendario', { tam: 16 })}${t('f_fecha')}</dt><dd>${fechaLarga(dia.iso)}</dd></div>
      <div><dt>${icono('reloj', { tam: 16 })}${t('f_hora')}</dt><dd>${st.hora || '—'}${st.espera ? ` · <em>${t('rs_espera_hora')}</em>` : ''}</dd></div>
      <div><dt>${icono('personas', { tam: 16 })}${t('f_personas')}</dt><dd>${personasTxt(st.personas)}</dd></div>
      <div><dt>${icono('ubicacion', { tam: 16 })}${t('rs_sitio_t')}</dt><dd>${st.espera ? '—' : mesa}</dd></div>
      <div><dt>${icono('sol', { tam: 16 })}${t('rs_atardecer')}</dt><dd>${atardecerDe(dia.iso)}</dd></div></dl>`;
  }
  function pintarEscenas() { $$('.rs-escenas [role=tab]', app).forEach(b => { const si = b.dataset.esc === escena; b.setAttribute('aria-selected', String(si)); b.tabIndex = si ? 0 : -1; }); $('.rs-escenas', app).hidden = ultima?.tipo === 'espera' || ultima?.tipo === 'cancelada'; }
  $('.rs-escenas', app).addEventListener('click', e => { const b = e.target.closest('[role=tab]'); if (!b) return; escena = b.dataset.esc; pintarEscenas(); telefono(true); });
  $('.rs-escenas', app).addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const bs = $$('.rs-escenas [role=tab]', app), i = bs.findIndex(b => b.dataset.esc === escena), sig = bs[(i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length];
    escena = sig.dataset.esc; pintarEscenas(); telefono(true); sig.focus(); e.preventDefault();
  });
  function telefono(animar) {
    const ejemploDia = dias.find(d => d.abierto && d.i > 0) || dia;
    const r = ultima?.r || { nombre: 'Lucía', fecha: ejemploDia.iso, hora: '19:30', personas: 4, mesa: 'C3', zona: 'camas', codigo: 'MO·7K2Q', posicion: 2 };
    const mes = new Date(`${r.fecha}T12:00:00Z`).getUTCMonth();
    const vals = { n: r.nombre.split(' ')[0], f: fechaLarga(r.fecha), h: r.hora, p: personasTxt(r.personas), m: r.mesa ? sitioLargo(r.mesa) : t('rs_cualquier_mesa'), c: r.codigo, o: r.posicion, s: atardecerDe(r.fecha), t: `${TEMPERATURAS[mes]} °C` };
    const txt = k => tx(MENSAJES[k]).replace(/\{(\w)\}/g, (_, k2) => vals[k2] ?? '');
    const hAhora = new Date().toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit', timeZone: ZONA });
    let b;
    if (ultima?.tipo === 'espera') b = [{ de: 'local', texto: txt('espera'), hora: hAhora }];
    else if (ultima?.tipo === 'cancelada') b = [{ de: 'local', texto: txt('confirmacion'), hora: hAhora }, { de: 'local', texto: txt('cancelada'), hora: hAhora }];
    else if (escena === 'antes') b = [{ de: 'local', texto: txt('recordatorio'), hora: r.hora, nota: t('ms_antes') }, { de: 'cliente', texto: tx(MENSAJES.respuestaSi), hora: hhmm(aMin(r.hora) + 4) }, { de: 'local', texto: tx(MENSAJES.graciasSi), hora: hhmm(aMin(r.hora) + 5) }];
    else if (escena === 'lluvia') b = [{ de: 'local', texto: txt('lluvia'), hora: '10:00', nota: t('ms_lluvia') }, { de: 'cliente', texto: tx(MENSAJES.respuestaLluvia), hora: '10:06' }, { de: 'local', texto: tx(MENSAJES.graciasLluvia), hora: '10:07' }];
    else if (escena === 'despues') b = [{ de: 'local', texto: txt('valoracion'), hora: '12:00', nota: t('ms_despues') }, { de: 'cliente', texto: tx(MENSAJES.respuestaValoracion), hora: '12:20' }];
    else b = [{ de: 'local', texto: txt('confirmacion'), hora: hAhora, nota: t('ms_hoy') }];
    // Si el dueño ha pausado esa automatización en su panel (fase 7), el mensaje no sale (y se dice)
    const clave = ultima?.tipo === 'espera' ? 'espera' : escena === 'antes' ? 'recordatorio' : escena === 'lluvia' ? 'lluvia' : escena === 'despues' ? 'valoracion' : 'confirmacion';
    if ((leer('automatizaciones', {}) || {})[clave] === false && ultima?.tipo !== 'cancelada') b = [{ de: 'sistema', texto: t('ms_pausada'), nota: t('ms_pausada_t') }];
    $('.rs-ejemplo', app).hidden = !!ultima;
    tel.mostrar(b, { animar });
  }
  escuchar('automatizaciones', () => telefono(false));

  // ---- Idioma ----
  addEventListener('idioma', () => { nombresAlergenos(); pintarPaso1(); if (st.paso === 2) pintarPlano(); if (st.paso === 3 && !st.espera) { pintarSeleccion(); pintarCama(); notaMascota(); } if (ultima) pintarFinal(false); resumen(); telefono(false); pintarPreparada(); });

  aplicar(app);
  nombresAlergenos();
  pintarPaso1(); resumen(); pintarEscenas();
  // El teléfono empieza con una reserva de ejemplo cuando se acerca a la pantalla
  new IntersectionObserver(([en], io) => { if (en.isIntersecting) { io.disconnect(); telefono(true); } }, { rootMargin: '0px 0px -20% 0px' }).observe($('.rs-tel', app));
  // Cada minuto, por si cambia la hora (las de hoy se van cerrando)
  setInterval(() => { if (st.paso === 1) { dias = proximosDias(); dia = dias.find(d => d.iso === dia.iso) || dia; pintarPaso1(); } }, 60000);
  return { nueva, preparar };
}
