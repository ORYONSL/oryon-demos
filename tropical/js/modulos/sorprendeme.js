/* SORPRÉNDEME · dinos cuántos sois y te montamos la mesa: platos al azar con foto, raciones y el total
   (y lo que sale por persona). Dos modos: brunch o comida/cena. Respeta los filtros de la carta.
   Las cartas son hojas de monstera que se dan la vuelta. La selección se guarda en este navegador
   ('sorpresa') para poder pedirla al reservar (fase 5). */
import { PLATOS } from '../../config/carta.js?v=202611261733';
import { t, aplicar } from '../nucleo/i18n.js?v=202611261733';
import { reducido } from '../nucleo/movimiento.js?v=202611261733';
import { guardar } from '../nucleo/almacen.js?v=202611261733';
import { tx, euros, esc, fotoPlato, cumple } from './carta-util.js?v=202611261733';
import { monstera } from './hojas.js?v=202611261733';
import { icono } from './iconos.js?v=202611261733';

const barajar = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
// Cuántos platos de cada sección según las personas
const PLAN = {
  comida: n => ({ compartir: Math.min(4, Math.ceil(n / 2) + 1), principales: Math.ceil(n / 2), postres: Math.max(1, Math.ceil(n / 3)) }),
  brunch: n => ({ brunch: n, postres: n >= 3 ? 1 : 0 })
};

export function montarSorprendeme(raiz, { filtros, brunch }) {
  let personas = 2, modo = brunch() ? 'brunch' : 'comida', ultima = null;
  raiz.innerHTML = `
    <div class="sp">
      <div class="sp-hoja" aria-hidden="true">${monstera({ color: 'rgba(167, 211, 111, .16)', vena: 'rgba(15, 61, 46, 0)', tallo: false })}</div>
      <div class="sp-cab">
        <p class="kicker" data-t="sp_kick"></p>
        <h3 class="tit" data-t="sp_tit"></h3>
        <p data-t="sp_txt"></p>
      </div>
      <div class="sp-ctl">
        <div class="sp-personas" role="group" data-t-attr="aria-label:sp_personas_g">
          <button type="button" class="btn redondo" data-d="-1" data-t-attr="aria-label:sp_menos">${icono('menos')}</button>
          <output class="sp-n" aria-live="polite"></output>
          <button type="button" class="btn redondo" data-d="1" data-t-attr="aria-label:sp_mas">${icono('mas')}</button>
        </div>
        <div class="sp-modo" role="group" data-t-attr="aria-label:sp_modo_g">
          <button type="button" class="chip" data-modo="brunch" data-t="sp_brunch"></button>
          <button type="button" class="chip" data-modo="comida" data-t="sp_comida"></button>
        </div>
        <button type="button" class="btn btn-cta sp-ir">${icono('dado')}<span data-t="sp_ir"></span></button>
      </div>
      <ol class="sp-cartas" aria-live="polite"></ol>
      <div class="sp-total" hidden></div>
      <p class="sp-nota" data-t="sp_nota"></p>
    </div>`;
  aplicar(raiz);
  const nEl = raiz.querySelector('.sp-n'), cartas = raiz.querySelector('.sp-cartas'), total = raiz.querySelector('.sp-total');

  function pintarCtl() {
    nEl.innerHTML = t(personas === 1 ? 'sp_persona' : 'sp_personas', { n: `<b>${personas}</b>` });
    raiz.querySelector('[data-d="-1"]').disabled = personas <= 1;
    raiz.querySelector('[data-d="1"]').disabled = personas >= 8;
    raiz.querySelectorAll('[data-modo]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.modo === modo)));
  }
  raiz.querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', () => { personas = Math.min(8, Math.max(1, personas + +b.dataset.d)); pintarCtl(); }));
  raiz.querySelectorAll('[data-modo]').forEach(b => b.addEventListener('click', () => { modo = b.dataset.modo; pintarCtl(); }));
  raiz.querySelector('.sp-ir').addEventListener('click', sortear);

  function sortear() {
    const f = filtros(), plan = PLAN[modo](personas), eleccion = [];
    for (const [cat, cuantos] of Object.entries(plan)) {
      if (!cuantos) continue;
      const opciones = barajar(PLATOS.filter(p => p.cat === cat && p.foto && cumple(p, f)));
      if (!opciones.length) continue;
      // Si hacen falta más platos de los que hay, se repiten raciones (×2, ×3…)
      const elegidos = opciones.slice(0, Math.min(cuantos, opciones.length)).map(p => ({ p, n: 1 }));
      for (let k = elegidos.length; k < cuantos; k++) elegidos[k % elegidos.length].n++;
      eleccion.push(...elegidos);
    }
    if (!eleccion.length) {
      cartas.innerHTML = `<li class="sp-vacio">${icono('aviso', { tam: 18 })}<span>${t('sp_vacio')}</span></li>`;
      total.hidden = true; ultima = null; return;
    }
    const suma = eleccion.reduce((s, { p, n }) => s + p.precio * n, 0);
    ultima = { personas, modo, platos: eleccion.map(({ p, n }) => ({ id: p.id, n })), total: suma, fecha: Date.now() };
    guardar('sorpresa', ultima);
    pintar();
  }

  function pintar() {
    if (!ultima) return;
    const items = ultima.platos.map(({ id, n }) => ({ p: PLATOS.find(x => x.id === id), n })).filter(x => x.p);
    cartas.innerHTML = items.map(({ p, n }, i) => `
      <li class="sp-carta" style="--i:${i}">
        <div class="sp-gira">
          <div class="sp-dorso" aria-hidden="true">${monstera({ color: '#2F7D4F', vena: '#14513C', tallo: false })}</div>
          <div class="sp-cara">
            <figure>${fotoPlato(p, { tam: '(max-width: 760px) 46vw, 18vw' })}${n > 1 ? `<span class="sp-x">×${n}</span>` : ''}</figure>
            <p class="sp-nom">${esc(tx(p.nombre))}</p>
            <p class="sp-precio">${euros(p.precio * n)}</p>
          </div>
        </div>
      </li>`).join('');
    total.innerHTML = `<p><span>${t('sp_total')}</span> <b>${euros(ultima.total)}</b></p><p><span>${t('sp_por_persona')}</span> <b>${euros(Math.round(ultima.total / ultima.personas * 100) / 100)}</b></p><button type="button" class="btn btn-1 pequeno sp-otra">${icono('repetir', { tam: 18 })}<span>${t('sp_otra')}</span></button>`;
    total.hidden = false;
    total.querySelector('.sp-otra').addEventListener('click', sortear);
    // Las hojas se dan la vuelta una detrás de otra
    if (reducido) cartas.querySelectorAll('.sp-carta').forEach(c => c.classList.add('girada'));
    else requestAnimationFrame(() => requestAnimationFrame(() => cartas.querySelectorAll('.sp-carta').forEach(c => c.classList.add('girada'))));
  }

  pintarCtl();
  addEventListener('idioma', () => { pintarCtl(); pintar(); });
  return { filtrosCambiados() { if (ultima) sortear(); } };
}
