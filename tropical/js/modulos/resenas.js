/* ============================================================================
   RESEÑAS Y REPUTACIÓN · valoración media, desglose (comida, servicio, ambiente y precio),
   palabras destacadas que filtran, filtro por estrellas y una cinta de reseñas que avanza sola
   (con pausa, flechas y deslizando). Las respuestas del dueño se publican desde el panel (#panel/resenas)
   y aparecen aquí al momento. TODAS LAS RESEÑAS SON DE EJEMPLO (config/resenas.js). Viene de Brasa Azul.
   El scroll es sagrado: la cinta es un desplazamiento horizontal nativo que solo se mueve si se pide
   (o sola, despacio, mientras se ve y nadie la está tocando). La rueda del ratón sigue bajando la página.
   ============================================================================ */
import { RESENAS, RESUMEN_RESENAS, PALABRAS, ASPECTOS } from '../../config/resenas.js?v=202611261733';
import { t, aplicar } from '../nucleo/i18n.js?v=202611261733';
import { $, $$ } from '../nucleo/util.js?v=202611261733';
import { reducido } from '../nucleo/movimiento.js?v=202611261733';
import { escuchar } from '../nucleo/almacen.js?v=202611261733';
import { tx } from './carta-util.js?v=202611261733';
import { icono } from './iconos.js?v=202611261733';
import { emblema } from './hojas.js?v=202611261733';
import { esc, numero, estrellas, haceTexto, textoResaltado, respuestaDe, publicadas } from './resenas-util.js?v=202611261733';

const DURACION = 7000;   // milisegundos que se queda cada reseña antes de pasar a la siguiente
const FILTROS_EST = { todas: () => true, 5: r => r.estrellas === 5, 4: r => r.estrellas === 4, 3: r => r.estrellas <= 3 };

export function montarResenas() {
  const app = $('#resenas-app'); if (!app) return;
  const R = RESUMEN_RESENAS;
  let est = 'todas', palabra = null, lista = RESENAS, indice = 0;

  app.innerHTML = `
    <div class="re">
      <aside class="re-resumen rv">
        <div class="re-media">
          <p class="re-num">${numero(R.media)}</p>
          <div class="re-media-d">
            <span class="re-est-g"></span>
            <p class="re-total"></p>
          </div>
        </div>
        <ul class="re-aspectos"></ul>
        <div class="re-palabras">
          <p class="etiq" id="re-pal-t" data-t="re_palabras"></p>
          <div class="chips" role="group" aria-labelledby="re-pal-t"></div>
          <p class="re-ayuda" data-t="re_palabras_ayuda"></p>
        </div>
      </aside>
      <div class="re-cinta rv">
        <div class="re-filtros chips" role="group" data-t-attr="aria-label:re_filtro_est">
          ${Object.keys(FILTROS_EST).reverse().map(k => `<button type="button" class="chip pequeno" data-est="${k}" aria-pressed="${k === 'todas'}"></button>`).join('')}
        </div>
        <p class="re-estado" aria-live="polite"></p>
        <ul class="re-pista" tabindex="0" data-t-attr="aria-label:re_pista"></ul>
        <div class="re-controles">
          <button type="button" class="re-flecha" data-dir="-1" data-t-attr="aria-label:re_anterior">${icono('flecha')}</button>
          <button type="button" class="re-flecha" data-dir="1" data-t-attr="aria-label:re_siguiente">${icono('flecha')}</button>
          <button type="button" class="re-pausa" aria-pressed="false"><span class="re-pausa-i"></span><span class="re-pausa-t"></span></button>
          <span class="re-barra" aria-hidden="true"><i></i></span>
          <span class="re-cuenta" aria-hidden="true"></span>
        </div>
        <p class="re-nota">${icono('estrella', { tam: 15 })}<span data-t="re_nota"></span> <a href="#panel/resenas" data-libre data-t="re_panel"></a></p>
      </div>
    </div>`;

  const pista = $('.re-pista', app), barra = $('.re-barra i', app), botonPausa = $('.re-pausa', app);

  // ---- Resumen: media, desglose y palabras ----
  function pintarResumen() {
    $('.re-est-g', app).innerHTML = estrellas(R.media, { tam: 22 });
    $('.re-total', app).innerHTML = `${t('re_total', { n: new Intl.NumberFormat().format(R.total) })} · <span class="etq">${t('ejemplo')}</span>`;
    $('.re-aspectos', app).innerHTML = ASPECTOS.map(a => `
      <li><span class="re-asp-n">${t('asp_' + a)}</span>
        <span class="re-medidor" role="meter" aria-valuemin="0" aria-valuemax="5" aria-valuenow="${R.aspectos[a]}" aria-label="${t('asp_' + a)}: ${t('re_estrellas', { n: numero(R.aspectos[a]) })}"><i style="--v:${R.aspectos[a] / 5}"></i></span>
        <b>${numero(R.aspectos[a])}</b></li>`).join('');
    $('.re-aspectos', app).setAttribute('aria-label', t('re_desglose'));
    const cuenta = k => RESENAS.filter(r => r.palabras.includes(k)).length;
    $('.re-palabras .chips', app).innerHTML = Object.keys(PALABRAS).map(k => `<button type="button" class="chip pequeno re-palabra" data-p="${k}" aria-pressed="${k === palabra}">${esc(tx(PALABRAS[k].nombre))}<small>${cuenta(k)}</small></button>`).join('');
    $$('.re-filtros .chip', app).forEach(b => { const k = b.dataset.est; b.textContent = k === 'todas' ? t('re_todas') : t('re_' + k); b.setAttribute('aria-pressed', String(k === est)); });
  }

  // ---- La cinta de reseñas ----
  function tarjeta(r, i, pub) {
    const resp = respuestaDe(r, pub);
    return `<li class="re-tarjeta resena" data-id="${r.id}" style="--i:${i}">
      <div class="re-cab">${estrellas(r.estrellas, { tam: 17 })}<span class="etq">${t('ejemplo')}</span></div>
      <blockquote class="re-cita"><p>${textoResaltado(r, palabra)}</p></blockquote>
      <p class="autor">${esc(r.autor)} · <time>${haceTexto(r.hace)}</time> · ${t('rs_' + r.visita)}, ${t('grupo_' + r.grupo)}</p>
      ${resp ? `<div class="respuesta${resp.nueva ? ' nueva' : ''}"><span class="re-emb" aria-hidden="true">${emblema({ tam: 32 })}</span><div><b>${t('r_resp_t')}</b><span>${esc(resp.texto)}</span></div></div>` : ''}
    </li>`;
  }
  function pintarLista({ reiniciar = true } = {}) {
    lista = RESENAS.filter(r => FILTROS_EST[est](r) && (!palabra || r.palabras.includes(palabra)));
    const pub = publicadas();
    pista.innerHTML = lista.length ? lista.map((r, i) => tarjeta(r, i, pub)).join('') : `<li class="re-vacio"><p>${t('re_vacio')}</p><button type="button" class="btn pequeno secundario re-quitar">${t('re_quitar')}</button></li>`;
    const filtrado = est !== 'todas' || palabra;
    $('.re-estado', app).innerHTML = `${t('re_mostrando', { n: lista.length, t: RESENAS.length })}${palabra ? ` ${t('re_con', { p: esc(tx(PALABRAS[palabra].nombre)) })}` : ''}${filtrado && lista.length ? ` · <button type="button" class="re-quitar enlace">${t('re_quitar')}</button>` : ''}`;
    if (reiniciar) { indice = 0; pista.scrollTo({ left: 0 }); transcurrido = 0; }
    marcarActual();
  }
  const tarjetas = () => $$('.re-tarjeta', pista);
  const inicioDe = el => el.offsetLeft - pista.firstElementChild.offsetLeft;
  function marcarActual() {
    tarjetas().forEach((el, i) => el.classList.toggle('actual', i === indice));
    $('.re-cuenta', app).textContent = lista.length ? `${indice + 1} / ${lista.length}` : '';
    $$('.re-flecha', app).forEach(b => { b.disabled = lista.length < 2; });
  }
  let automatico = false, finScroll = 0;
  function ir(i) {
    const els = tarjetas(); if (!els.length) return;
    const max = pista.scrollWidth - pista.clientWidth;
    if (i >= els.length || (i > indice && pista.scrollLeft >= max - 4)) i = 0;        // al final, vuelve al principio
    if (i < 0) i = els.length - 1;
    indice = i; marcarActual();
    automatico = true;
    pista.scrollTo({ left: Math.min(max, inicioDe(els[i])), behavior: reducido ? 'auto' : 'smooth' });
  }
  // Si el visitante desliza la cinta, la reseña actual es la que queda a la izquierda
  pista.addEventListener('scroll', () => {
    clearTimeout(finScroll);
    finScroll = setTimeout(() => {
      if (!automatico) {
        const els = tarjetas(); if (!els.length) return;
        let mejor = 0; els.forEach((el, i) => { if (Math.abs(inicioDe(el) - pista.scrollLeft) < Math.abs(inicioDe(els[mejor]) - pista.scrollLeft)) mejor = i; });
        if (pista.scrollLeft >= pista.scrollWidth - pista.clientWidth - 4 && mejor < indice) mejor = indice;
        indice = mejor; transcurrido = 0; marcarActual();
      }
      automatico = false;
    }, 140);
  }, { passive: true });

  // ---- Avance automático con pausa (se para al pasar el ratón, al enfocar, fuera de pantalla o con «reducir movimiento») ----
  let pausaUsuario = reducido, encima = false, enfocada = false, visible = false, transcurrido = 0, ultimo = 0, raf = 0;
  const corriendo = () => !pausaUsuario && !encima && !enfocada && visible && !document.hidden && lista.length > 1;
  function bucle(tiempo) {
    if (!corriendo()) { raf = 0; ultimo = 0; return; }
    if (ultimo) transcurrido += Math.min(100, tiempo - ultimo);
    ultimo = tiempo;
    barra.style.transform = `scaleX(${Math.min(1, transcurrido / DURACION)})`;
    if (transcurrido >= DURACION) { transcurrido = 0; ir(indice + 1); }
    raf = requestAnimationFrame(bucle);
  }
  const arrancar = () => { if (!raf && corriendo()) raf = requestAnimationFrame(bucle); };
  function pintarPausa() {
    botonPausa.setAttribute('aria-pressed', String(pausaUsuario));
    $('.re-pausa-i', app).innerHTML = icono(pausaUsuario ? 'play' : 'pausa', { tam: 18 });
    $('.re-pausa-t', app).textContent = t(pausaUsuario ? 're_seguir' : 're_pausar');
    app.querySelector('.re-cinta').classList.toggle('pausada', pausaUsuario);
  }
  botonPausa.addEventListener('click', () => { pausaUsuario = !pausaUsuario; pintarPausa(); arrancar(); });
  const cinta = $('.re-cinta', app);
  cinta.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { encima = true; } });
  cinta.addEventListener('pointerleave', () => { encima = false; arrancar(); });
  cinta.addEventListener('focusin', () => { enfocada = true; });
  cinta.addEventListener('focusout', e => { if (!cinta.contains(e.relatedTarget)) { enfocada = false; arrancar(); } });
  document.addEventListener('visibilitychange', arrancar);
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; arrancar(); }, { threshold: .35 }).observe(pista);

  // ---- Controles y filtros ----
  $$('.re-flecha', app).forEach(b => b.addEventListener('click', () => { transcurrido = 0; ir(indice + Number(b.dataset.dir)); }));
  $('.re-filtros', app).addEventListener('click', e => { const b = e.target.closest('[data-est]'); if (!b) return; est = b.dataset.est; pintarResumen(); pintarLista(); });
  $('.re-palabras', app).addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) return; palabra = palabra === b.dataset.p ? null : b.dataset.p; pintarResumen(); pintarLista(); });
  app.addEventListener('click', e => { if (e.target.closest('.re-quitar')) { est = 'todas'; palabra = null; pintarResumen(); pintarLista(); } });

  // Respuestas publicadas desde el panel (también en otra pestaña) e idioma
  escuchar('respuestas', () => pintarLista({ reiniciar: false }));
  // Desde el panel («Ver en la web»): se enseña esa reseña y la cinta se queda quieta para leerla
  addEventListener('ver-resena', e => {
    est = 'todas'; palabra = null; pintarResumen(); pintarLista();
    const i = lista.findIndex(r => r.id === e.detail);
    pausaUsuario = true; pintarPausa();
    if (i >= 0) requestAnimationFrame(() => { ir(i); tarjetas()[i]?.classList.add('destacada'); });
  });
  addEventListener('idioma', () => { pintarResumen(); pintarLista({ reiniciar: false }); pintarPausa(); });

  aplicar(app);
  pintarResumen(); pintarLista(); pintarPausa();
}
