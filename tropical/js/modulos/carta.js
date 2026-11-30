/* ============================================================================
   LA CARTA · pestañas (brunch, para compartir, principales, postres), filtros (vegano, vegetariano,
   sin gluten, sin lactosa y los 14 alérgenos), platos con foto real, plato del día, «Sorpréndeme»
   y toda la carta con los alérgenos. Los datos están en config/carta.js.
   - La pestaña de inicio sigue al sol: el fin de semana por la mañana abre en el brunch.
   - Los filtros se guardan en este navegador y valen para todo (plato del día y Sorpréndeme incluidos).
   - Otros módulos pueden pedir ver un plato: dispatchEvent(new CustomEvent('ver-plato', { detail: id })).
   ============================================================================ */
import { PLATOS, ALERGENOS, CATEGORIAS } from '../../config/carta.js?v=202611261733';
import { NEGOCIO } from '../../config/negocio.js?v=202611261733';
import { t } from '../nucleo/i18n.js?v=202611261733';
import { $, ahoraEn } from '../nucleo/util.js?v=202611261733';
import { irA, reducido } from '../nucleo/movimiento.js?v=202611261733';
import { tx, euros, esc, fotoPlato, chipsAlergenos, etiquetas, iconoAlergeno, nombreAlergeno, filtrosGuardados, guardarFiltros, cumple, hayFiltros } from './carta-util.js?v=202611261733';
import { montarPlatoDia, datosPlatoDia } from './plato-dia.js?v=202611261733';
import { montarSorprendeme } from './sorprendeme.js?v=202611261733';
import { momentoActual } from './dia.js?v=202611261733';
import { icono } from './iconos.js?v=202611261733';
import { escuchar } from '../nucleo/almacen.js?v=202611261733';

const FILTROS = [['vegano', 'fi_vegano', 'vegetal'], ['vegetariano', 'fi_vegetariano', 'vegetal'], ['sinGluten', 'fi_sin_gluten', 'gluten'], ['sinLactosa', 'fi_sin_lactosa', 'lactosa']];

export const esHoraDeBrunch = () => { const { dia } = ahoraEn(NEGOCIO.ubicacion.zona); return (dia === 0 || dia === 6) && momentoActual().momento === 'manana'; };

export function montarCarta() {
  const raiz = $('#carta'); if (!raiz) return;
  const f = filtrosGuardados();
  let cat = esHoraDeBrunch() ? 'brunch' : 'todo';
  const conFoto = PLATOS.filter(p => p.foto);

  const pestanas = $('#carta-pestanas'), barra = $('#carta-filtros'), panel = $('#al-panel'), lista = $('#platos'), cuenta = $('#carta-cuenta'), nota = $('#carta-nota');

  /* ---------- Pestañas ---------- */
  function pintarPestanas() {
    const todas = [{ id: 'todo', nombre: null }, ...CATEGORIAS];
    pestanas.innerHTML = todas.map(c => `<button type="button" role="tab" id="pest-${c.id}" aria-controls="platos" aria-selected="${c.id === cat}" tabindex="${c.id === cat ? 0 : -1}" data-cat="${c.id}">${c.nombre ? tx(c.nombre) : t('c_todo')}</button>`).join('');
  }
  pestanas.addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (b) elegir(b.dataset.cat); });
  pestanas.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const bs = [...pestanas.querySelectorAll('[role=tab]')], i = bs.findIndex(b => b.dataset.cat === cat);
    const sig = bs[(i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length];
    elegir(sig.dataset.cat); sig.focus(); e.preventDefault();
  });
  function elegir(c) {
    cat = c;
    pestanas.querySelectorAll('[role=tab]').forEach(b => { const si = b.dataset.cat === cat; b.setAttribute('aria-selected', String(si)); b.tabIndex = si ? 0 : -1; });
    lista.setAttribute('aria-labelledby', `pest-${cat}`);
    filtrar(true);
  }

  /* ---------- Filtros ---------- */
  function pintarFiltros() {
    barra.innerHTML = FILTROS.map(([k, clave, ico]) => `<button type="button" class="chip" data-f="${k}" aria-pressed="${f[k]}">${icono(ico, { tam: 17 })}<span>${t(clave)}</span></button>`).join('')
      + `<button type="button" class="chip chip-al" aria-expanded="${!panel.hidden}" aria-controls="al-panel">${icono('aviso', { tam: 17 })}<span>${t('fi_alergias')}</span><b class="chip-n"${f.excluir.size ? '' : ' hidden'}>${f.excluir.size}</b></button>`
      + `<button type="button" class="chip chip-quitar" data-quitar${hayFiltros(f) ? '' : ' hidden'}>${icono('cerrar', { tam: 15 })}<span>${t('fi_quitar')}</span></button>`;
    panel.innerHTML = `<p>${t('fi_alergias_txt')}</p><div class="al-lista" role="group" aria-label="${t('fi_alergenos')}">${Object.keys(ALERGENOS).map(a => `<button type="button" class="chip chip-a" data-a="${a}" aria-pressed="${f.excluir.has(a)}">${iconoAlergeno(a, 17)}<span>${t('fi_sin')} ${nombreAlergeno(a).toLowerCase()}</span></button>`).join('')}</div>`;
  }
  barra.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.f) { f[b.dataset.f] = !f[b.dataset.f]; if (b.dataset.f === 'vegano' && f.vegano) f.vegetariano = false; if (b.dataset.f === 'vegetariano' && f.vegetariano) f.vegano = false; }
    else if (b.classList.contains('chip-al')) { panel.hidden = !panel.hidden; b.setAttribute('aria-expanded', String(!panel.hidden)); return; }
    else if (b.hasAttribute('data-quitar')) quitarFiltros();
    cambio();
  });
  panel.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a; f.excluir.has(a) ? f.excluir.delete(a) : f.excluir.add(a); cambio(); });
  function quitarFiltros() { f.vegano = f.vegetariano = f.sinGluten = f.sinLactosa = false; f.excluir.clear(); }
  function cambio() {
    guardarFiltros(f);
    const foco = document.activeElement && document.activeElement.closest('#carta-filtros, #al-panel') ? (document.activeElement.dataset.f || document.activeElement.dataset.a || (document.activeElement.classList.contains('chip-al') ? 'al' : null)) : null;
    pintarFiltros(); filtrar(true); platoDia.pintar(); completa(); sorpresa.filtrosCambiados();
    if (foco) { const b = raiz.querySelector(`[data-f="${foco}"], [data-a="${foco}"]`) || (foco === 'al' && raiz.querySelector('.chip-al')); b && b.focus({ preventScroll: true }); }
  }

  /* ---------- Platos con foto ---------- */
  function pintarPlatos() {
    const hoy = datosPlatoDia();
    lista.innerHTML = conFoto.map(p => `
      <li class="plato" id="plato-${p.id}" data-cat="${p.cat}">
        <article class="plato-in">
          <figure class="plato-foto">${fotoPlato(p)}${hoy.dentro === 0 && hoy.plato === p.id ? `<span class="plato-sello">${icono('estrella', { tam: 14 })}${t('pd_kick')}</span>` : ''}</figure>
          <div class="plato-txt">
            <div class="plato-cab"><h3 class="plato-nom">${esc(tx(p.nombre))}</h3><p class="plato-precio">${euros(p.precio)}</p></div>
            <p class="plato-desc">${esc(tx(p.desc))}</p>
            <ul class="plato-etq">${etiquetas(p).map(([c, txt]) => `<li class="etq ${c}">${txt}</li>`).join('')}</ul>
            <ul class="plato-al" aria-label="${t('fi_alergenos')}">${chipsAlergenos(p)}</ul>
            <p class="plato-no">${icono('aviso', { tam: 15 })}${t('fi_no_cumple')}</p>
          </div>
        </article>
      </li>`).join('');
  }
  function filtrar(animar) {
    let n = 0, total = 0, k = 0;
    [...lista.children].forEach(li => {
      const p = conFoto.find(x => `plato-${x.id}` === li.id);
      const enCat = cat === 'todo' || p.cat === cat;
      const si = enCat && cumple(p, f);
      if (enCat) total++;
      if (si) n++;
      li.classList.remove('no-cumple');
      li.hidden = !si;
      if (si && animar && !reducido) { li.style.setProperty('--i', k++); li.classList.remove('entra'); void li.offsetWidth; li.classList.add('entra'); }
    });
    cuenta.innerHTML = hayFiltros(f) ? t('c_cuenta_f', { n, total }) : t('c_cuenta', { n: total });
    const c = CATEGORIAS.find(x => x.id === cat);
    nota.innerHTML = n === 0 ? `<span>${t('c_vacio')}</span> <button type="button" class="enlace" data-quitar>${t('fi_quitar')}</button>` : c && c.nota ? `${icono('reloj', { tam: 16 })}<span>${tx(c.nota)}</span>` : '';
    nota.hidden = !nota.innerHTML;
  }
  nota.addEventListener('click', e => { if (e.target.closest('[data-quitar]')) { quitarFiltros(); cambio(); } });

  /* ---------- Toda la carta (con los platos sin foto) y alérgenos ---------- */
  const ct = $('#carta-completa');
  function completa() {
    ct.querySelector('.ct-cols').innerHTML = CATEGORIAS.map(c => `
      <section class="ct-sec"><h4>${tx(c.nombre)}</h4><ul>${PLATOS.filter(p => p.cat === c.id).map(p => `
        <li class="ct-plato${cumple(p, f) ? '' : ' apagado'}">
          <span class="ct-nom">${esc(tx(p.nombre))}${p.vegano || p.vegetariano ? ` <span class="ct-v" title="${t(p.vegano ? 'fi_vegano' : 'fi_vegetariano')}">${icono('vegetal', { tam: 15 })}<span class="sr">${t(p.vegano ? 'fi_vegano' : 'fi_vegetariano')}</span></span>` : ''}</span>
          <span class="ct-precio">${euros(p.precio)}${p.porPersona ? ` <small>${t('fi_por_persona')}</small>` : ''}</span>
          <span class="ct-desc">${esc(tx(p.desc))}</span>
          <ul class="ct-al" aria-label="${t('fi_alergenos')}">${chipsAlergenos(p, { mini: false })}</ul>
          ${cumple(p, f) ? '' : `<span class="ct-no">${t('fi_no_cumple')}</span>`}
        </li>`).join('')}</ul></section>`).join('');
  }

  /* ---------- Ver un plato concreto (lo piden los cócteles: «va genial con…») ---------- */
  addEventListener('ver-plato', e => {
    const p = conFoto.find(x => x.id === e.detail); if (!p) return;
    if (cat !== 'todo' && cat !== p.cat) elegir('todo');
    const li = $(`#plato-${p.id}`);
    if (li.hidden) { li.hidden = false; li.classList.add('no-cumple'); }
    irA(li, { desfase: -($('.carta-barra').offsetHeight + $('#nav').offsetHeight + 24), alLlegar: () => { li.classList.remove('resalta'); void li.offsetWidth; li.classList.add('resalta'); } });
  });

  /* ---------- Montaje ---------- */
  const platoDia = montarPlatoDia($('#plato-dia'), { filtros: () => f });
  const sorpresa = montarSorprendeme($('#sorprendeme'), { filtros: () => f, brunch: esHoraDeBrunch });
  function todo() { pintarPestanas(); pintarFiltros(); pintarPlatos(); filtrar(false); completa(); platoDia.pintar(); }
  todo();
  lista.setAttribute('aria-labelledby', `pest-${cat}`);
  addEventListener('idioma', todo);
  // Si el dueño cambia el plato del día desde su panel, el sello de la carta se mueve al momento
  escuchar('plato-dia', () => { pintarPlatos(); filtrar(false); });
}
