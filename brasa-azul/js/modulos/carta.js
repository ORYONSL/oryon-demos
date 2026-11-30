/* ============================================================================
   LA CARTA · rueda de tapas, filtros, plato del día, «Sorpréndeme», barra de vinos y cócteles
   y la carta completa. Cada pieza es un componente independiente; aquí solo se conectan.
   Regla de oro: nada de esto toca el scroll vertical de la página. Lo horizontal es voluntario.
   ============================================================================ */
import { PLATOS, ALERGENOS, SECCIONES } from '../../config/carta.js?v=202611241732';
import { t, aplicar } from '../nucleo/i18n.js?v=202611241732';
import { $, $$ } from '../nucleo/util.js?v=202611241732';
import { irA } from '../nucleo/movimiento.js?v=202611241732';
import { tx, euros, platoPorId, chipsAlergenos, nombreAlergeno, iconoAlergeno, filtrosVacios, cumple, hayFiltros } from './carta-util.js?v=202611241732';
import { crearRueda } from './rueda.js?v=202611241732';
import { montarBebidas, buscarBebida, nombreBebida } from './bebidas.js?v=202611241732';
import { montarPlatoDia } from './plato-dia.js?v=202611241732';
import { montarSorprendeme } from './sorprendeme.js?v=202611241732';
import { icono } from './iconos.js?v=202611241732';

const OTROS = Object.keys(ALERGENOS).filter(a => a !== 'gluten' && a !== 'lacteos');

export function montarCarta() {
  const app = $('#carta-app');
  if (!app) return;
  const f = filtrosVacios();
  app.innerHTML = `
    <div class="cf wrap" role="group" aria-labelledby="cf-t">
      <p class="cf-t" id="cf-t" data-t="fl_titulo"></p>
      <div class="cf-chips">
        <button type="button" class="chip" data-f="sinGluten" aria-pressed="false">${icono('gluten', { tam: 16 })}<span data-t="a_gluten"></span></button>
        <button type="button" class="chip" data-f="sinLactosa" aria-pressed="false">${icono('lactosa', { tam: 16 })}<span data-t="a_lactosa"></span></button>
        <button type="button" class="chip" data-f="vegetariano" aria-pressed="false">${icono('vegetal', { tam: 16 })}<span data-t="a_vegetariano"></span></button>
        <div class="cf-otros">
          <button type="button" class="chip cf-abrir" aria-expanded="false" aria-controls="cf-panel">${icono('mas', { tam: 16 })}<span data-t="fl_otros"></span><b class="cf-n" hidden></b></button>
          <div class="cf-panel" id="cf-panel" hidden>
            <p data-t="fl_otros_ayuda"></p>
            <div class="cf-opciones">${OTROS.map(a => `<label class="casilla cf-op"><input type="checkbox" value="${a}"><span class="cf-op-i">${iconoAlergeno(a, 16)}</span><span class="cf-op-n" data-al="${a}"></span></label>`).join('')}</div>
            <button type="button" class="btn pequeno cf-listo" data-t="fl_listo"></button>
          </div>
        </div>
      </div>
      <p class="cf-conteo" aria-live="polite"></p>
      <button type="button" class="enlace cf-quitar" hidden data-t="fl_quitar"></button>
    </div>

    <div class="cr" id="rueda" data-tema="oscuro">
      <div class="cr-in wrap">
        <div class="cr-cab"><h3 class="h3" data-t="ru_tit"></h3><p class="cr-ayuda">${icono('flecha', { tam: 16 })}<span data-t="ru_ayuda"></span></p></div>
        <div class="cr-cuerpo">
          <div class="cr-rueda"></div>
          <article class="fp"></article>
        </div>
      </div>
    </div>

    <div class="cd wrap">
      <div class="cd-dia"></div>
      <div class="cd-sorpresa"></div>
    </div>

    <div class="cb wrap" id="bebidas"></div>

    <details class="ct wrap">
      <summary>${icono('plato', { tam: 20 })}<span data-t="cc_ver"></span>${icono('abajo', { tam: 18 })}</summary>
      <div class="ct-cols"></div>
      <p class="ct-nota" data-t="cc_nota"></p>
    </details>`;

  const conteo = $('.cf-conteo', app), quitar = $('.cf-quitar', app), panel = $('#cf-panel'), abrir = $('.cf-abrir', app), ficha = $('.fp', app);
  const tapas = () => PLATOS.filter(p => p.seccion === 'tapas' && cumple(p, f));

  // ---- Ficha del plato que está al frente de la rueda ----
  function pintarFicha(p, i) {
    if (!p) { ficha.innerHTML = `<p class="fp-vacia">${t('ru_vacia')}</p><button type="button" class="btn pequeno secundario fp-quitar">${t('fl_quitar')}</button>`; return; }
    const beb = buscarBebida(p.maridaje);
    ficha.innerHTML = `
      <p class="fp-sec">${t('s_tapas')} · ${t('ru_de', { i: i + 1, n: tapas().length })}</p>
      <h4 class="fp-nom">${tx(p.nombre)}</h4>
      <p class="fp-desc">${tx(p.desc)}</p>
      <p class="fp-precio"><b>${euros(p.precio)}</b><span class="etq${p.formato === 'compartir' ? ' terracota' : ''}">${icono(p.formato === 'compartir' ? 'personas' : 'plato', { tam: 14 })}${t(p.formato === 'compartir' ? 'c_compartir' : 'c_individual')}</span>${p.vegetariano ? `<span class="etq verde">${icono('vegetal', { tam: 14 })}${t('a_vegetariano')}</span>` : ''}</p>
      <div class="fp-al"><p class="fp-k">${t('fi_alergenos')}</p><ul>${chipsAlergenos(p)}</ul></div>
      ${beb ? `<p class="fp-marida">${icono(beb.tipo === 'vinos' ? 'vino' : 'coctel', { tam: 18 })}<span>${t('c_maridaje')}</span> <button type="button" class="enlace" data-bebida="${p.maridaje}">${nombreBebida(beb.b)}</button></p>` : ''}`;
    ficha.classList.remove('cambia'); void ficha.offsetWidth; ficha.classList.add('cambia');
  }
  ficha.addEventListener('click', e => {
    const b = e.target.closest('[data-bebida]');
    if (b) { bebidas.mostrar(b.dataset.bebida); irA('#bebidas', { desfase: -80 }); }
    if (e.target.closest('.fp-quitar')) limpiar();
  });

  const rueda = crearRueda($('.cr-rueda', app), {
    render: p => `<img src="${p.recorte}" alt="" draggable="false" loading="lazy" decoding="async">`,
    etiqueta: p => `${tx(p.nombre)}, ${euros(p.precio)}`,
    alCambiar: (p, i) => pintarFicha(p, i),
    textos: { de: (i, n) => t('ru_de', { i, n }), rol: t('ru_rol') }
  });
  const etiquetasRueda = () => rueda.etiquetas({ grupo: t('ru_tit'), ant: t('ru_ant'), sig: t('ru_sig') });

  // ---- Plato del día, Sorpréndeme y barra de bebidas ----
  const platoDia = montarPlatoDia($('.cd-dia', app), { filtros: () => f });
  const sorpresa = montarSorprendeme($('.cd-sorpresa', app), { disponibles: () => PLATOS.filter(p => cumple(p, f)) });
  const bebidas = montarBebidas($('#bebidas'), { alPlato: id => verPlato(id) });

  // Llevar a un plato: si es una tapa visible, a la rueda; si no, a la carta completa
  function verPlato(id) {
    const p = platoPorId(id); if (!p) return;
    const lista = tapas(), i = lista.findIndex(x => x.id === id);
    if (i >= 0) { rueda.ir(i); irA('#rueda', { desfase: -60 }); return; }
    const det = $('.ct', app); det.open = true;
    const li = document.getElementById(`ct-${id}`);
    if (li) { li.classList.remove('resalta'); void li.offsetWidth; li.classList.add('resalta'); irA(li, { desfase: -140 }); }
  }

  // ---- La carta completa ----
  function pintarToda() {
    $('.ct-cols', app).innerHTML = SECCIONES.map(s => `
      <section class="ct-sec"><h4>${t(`s_${s}`)}</h4><ul>${PLATOS.filter(p => p.seccion === s).map(p => {
        const ok = cumple(p, f);
        return `<li class="ct-plato${ok ? '' : ' apagado'}" id="ct-${p.id}">
          <span class="ct-nom">${tx(p.nombre)}${p.vegetariano ? ` <span class="ct-v" title="${t('a_vegetariano')}">${icono('vegetal', { tam: 14 })}<span class="sr">${t('a_vegetariano')}</span></span>` : ''}</span>
          <span class="ct-precio">${euros(p.precio)}${p.porPersona ? `<small> ${t('fi_por_persona')}</small>` : ''}</span>
          <span class="ct-desc">${tx(p.desc)}</span>
          <ul class="ct-al">${chipsAlergenos(p, { mini: true })}</ul>
          ${ok ? '' : `<span class="ct-no">${t('fi_no_cumple')}</span>`}
        </li>`; }).join('')}</ul></section>`).join('');
  }

  // ---- Filtros ----
  function aplicarFiltros({ conservar = true } = {}) {
    const total = PLATOS.length, n = PLATOS.filter(p => cumple(p, f)).length;
    conteo.textContent = t('fl_conteo', { n, t: total });
    quitar.hidden = !hayFiltros(f);
    $$('.chip[data-f]', app).forEach(b => b.setAttribute('aria-pressed', String(!!f[b.dataset.f])));
    const nOtros = f.excluir.size, marca = $('.cf-n', app);
    marca.hidden = !nOtros; marca.textContent = String(nOtros);
    abrir.classList.toggle('con-filtro', nOtros > 0);
    $$('.cf-op input', app).forEach(c => { c.checked = f.excluir.has(c.value); });
    rueda.poner(tapas(), { idActivo: conservar && rueda.actual ? rueda.actual.id : null, vacio: `<p>${t('ru_vacia')}</p>` });
    etiquetasRueda();
    pintarToda();
    platoDia.pintar();
    sorpresa.filtrosCambiados(p => cumple(p, f));
  }
  function limpiar() { f.sinGluten = f.sinLactosa = f.vegetariano = false; f.excluir.clear(); aplicarFiltros(); }
  $$('.chip[data-f]', app).forEach(b => b.addEventListener('click', () => { f[b.dataset.f] = !f[b.dataset.f]; aplicarFiltros(); }));
  quitar.addEventListener('click', limpiar);
  const abrirPanel = si => { panel.hidden = !si; abrir.setAttribute('aria-expanded', String(si)); if (si) $('input', panel).focus(); };
  abrir.addEventListener('click', () => abrirPanel(panel.hidden));
  $('.cf-listo', app).addEventListener('click', () => { abrirPanel(false); abrir.focus(); });
  panel.addEventListener('change', e => { const c = e.target; if (c.type !== 'checkbox') return; if (c.checked) f.excluir.add(c.value); else f.excluir.delete(c.value); aplicarFiltros(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { abrirPanel(false); abrir.focus(); } });
  document.addEventListener('pointerdown', e => { if (!panel.hidden && !e.target.closest('.cf-otros')) abrirPanel(false); });

  // ---- Idioma ----
  const nombresOtros = () => $$('.cf-op-n', app).forEach(s => { s.textContent = t('fl_sin', { a: nombreAlergeno(s.dataset.al).toLowerCase() }); });
  addEventListener('idioma', () => { nombresOtros(); aplicarFiltros(); });

  aplicar(app);
  nombresOtros();
  aplicarFiltros({ conservar: false });
}
