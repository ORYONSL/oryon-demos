/* SORPRÉNDEME · una selección al azar de 3 a 5 platos para compartir, con el precio por persona.
   Las cartas son azulejos que se dan la vuelta. Respeta los filtros de alérgenos.
   La selección se guarda en este navegador para poder pedirla al reservar (fase 6). */
import { t, aplicar } from '../nucleo/i18n.js?v=202611241732';
import { reducido } from '../nucleo/movimiento.js?v=202611241732';
import { guardar } from '../nucleo/almacen.js?v=202611241732';
import { tx, euros, precioPara } from './carta-util.js?v=202611241732';
import { icono } from './iconos.js?v=202611241732';

const PATRONES = ['brasa', 'rosa', 'estrella', 'ola', 'cuadrante'];
const PLAN = { 3: ['tapas', 'tapas', 'brasa'], 4: ['tapas', 'tapas', 'brasa', 'postres'], 5: ['tapas', 'tapas', 'tapas', 'brasa', 'postres'] };
const barajar = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

export function montarSorprendeme(raiz, { disponibles }) {
  let personas = 2, seleccion = [], ocupado = false;
  raiz.innerHTML = `
    <div class="sp-cab">
      <p class="kicker" data-t="sp_kick"></p>
      <h3 class="h3" data-t="sp_tit"></h3>
      <p class="sp-txt" data-t="sp_txt"></p>
    </div>
    <div class="sp-mandos">
      <div class="campo"><span class="etiq" id="sp-pers" data-t="sp_personas"></span>
        <div class="contador" role="group" aria-labelledby="sp-pers"><button type="button" class="sp-menos" data-t-attr="aria-label:menos">${icono('menos')}</button><output aria-live="polite">2</output><button type="button" class="sp-mas" data-t-attr="aria-label:mas">${icono('mas')}</button></div>
      </div>
      <button type="button" class="btn terracota sp-boton">${icono('estrella')}<span data-t="sp_boton"></span></button>
    </div>
    <ol class="sp-rejilla" aria-live="polite"></ol>
    <div class="sp-pie">
      <p class="sp-total" hidden></p>
      <p class="sp-aviso" hidden data-t="sp_pocos"></p>
      <div class="sp-acciones" hidden>
        <button type="button" class="btn secundario pequeno sp-otra">${icono('estrella', { tam: 16 })}<span data-t="sp_otra"></span></button>
        <a class="btn pequeno sp-reservar" href="#reservas"><span data-t="sp_reservar"></span>${icono('flecha')}</a>
      </div>
      <p class="sp-nota" data-t="sp_nota"></p>
    </div>`;
  aplicar(raiz);
  const rejilla = raiz.querySelector('.sp-rejilla'), salida = raiz.querySelector('output');
  const total = raiz.querySelector('.sp-total'), aviso = raiz.querySelector('.sp-aviso'), acciones = raiz.querySelector('.sp-acciones');

  // Cartas boca abajo (azulejos) al principio
  function cartas(n) {
    rejilla.innerHTML = Array.from({ length: n }, (_, i) => `
      <li class="sp-carta" style="--i:${i}">
        <div class="sp-giro">
          <div class="sp-cara sp-azulejo" style="background-image:var(--patron-${PATRONES[i % PATRONES.length]})"><span>${i + 1}</span></div>
          <div class="sp-cara sp-plato"></div>
        </div>
      </li>`).join('');
  }
  cartas(4);
  const vaciaTxt = document.createElement('p'); vaciaTxt.className = 'sp-vacia'; vaciaTxt.dataset.t = 'sp_vacia'; rejilla.after(vaciaTxt); aplicar(raiz);

  function elegir() {
    const pool = disponibles();
    const n = personas <= 2 ? 3 : personas <= 4 ? 4 : 5;
    const bolsas = { tapas: barajar(pool.filter(p => p.seccion === 'tapas')), brasa: barajar(pool.filter(p => p.seccion === 'brasa')), postres: barajar(pool.filter(p => p.seccion === 'postres')) };
    const usados = new Set(), sel = [];
    for (const s of PLAN[n]) {
      const p = bolsas[s].find(x => !usados.has(x.id)) || barajar(pool).find(x => !usados.has(x.id));
      if (p) { usados.add(p.id); sel.push(p); }
    }
    return sel.length >= 3 ? sel : null;
  }
  const clave = s => s.map(p => p.id).sort().join();

  function pintarTotal() {
    if (!seleccion.length) { total.hidden = true; return; }
    const suma = seleccion.reduce((a, p) => a + precioPara(p, personas), 0);
    total.hidden = false;
    total.innerHTML = `<span>${t('sp_total')} <b>${euros(suma)}</b></span><span class="sp-pp"><b>${euros(suma / personas)}</b> ${t('sp_persona')}</span>`;
    guardar('seleccion', { personas, platos: seleccion.map(p => p.id), total: suma });
  }
  function rellenar() {
    rejilla.querySelectorAll('.sp-carta').forEach((li, i) => {
      const p = seleccion[i]; if (!p) return;
      li.querySelector('.sp-plato').innerHTML = `<img src="${p.foto}" alt="" loading="lazy" decoding="async"><div><p class="sp-nom">${tx(p.nombre)}</p><p class="sp-precio">${euros(precioPara(p, personas))}</p></div>`;
      li.setAttribute('aria-label', `${tx(p.nombre)}, ${euros(precioPara(p, personas))}`);
    });
  }
  function sorprender() {
    if (ocupado) return;
    let nueva = elegir();
    for (let k = 0; k < 6 && nueva && seleccion.length && clave(nueva) === clave(seleccion); k++) nueva = elegir();
    if (!nueva) { aviso.hidden = false; acciones.hidden = true; total.hidden = true; return; }
    aviso.hidden = true;
    const giradas = rejilla.querySelectorAll('.sp-carta.girada').length;
    const espera = giradas && !reducido ? 620 : 0;
    ocupado = true;
    rejilla.querySelectorAll('.sp-carta').forEach(li => li.classList.remove('girada'));   // primero se tapan
    setTimeout(() => {
      seleccion = nueva;
      if (rejilla.children.length !== seleccion.length) cartas(seleccion.length);
      rellenar();
      vaciaTxt.hidden = true;
      requestAnimationFrame(() => requestAnimationFrame(() => rejilla.querySelectorAll('.sp-carta').forEach(li => li.classList.add('girada'))));
      pintarTotal();
      acciones.hidden = false;
      setTimeout(() => { ocupado = false; }, reducido ? 0 : 700);
    }, espera);
  }
  raiz.querySelector('.sp-boton').addEventListener('click', sorprender);
  raiz.querySelector('.sp-otra').addEventListener('click', sorprender);
  const cambiarPersonas = d => {
    personas = Math.min(6, Math.max(2, personas + d));
    salida.textContent = String(personas);
    raiz.querySelector('.sp-menos').disabled = personas <= 2; raiz.querySelector('.sp-mas').disabled = personas >= 6;
    if (seleccion.length) { const n = personas <= 2 ? 3 : personas <= 4 ? 4 : 5; if (n !== seleccion.length) sorprender(); else { rellenar(); pintarTotal(); } }
  };
  raiz.querySelector('.sp-menos').addEventListener('click', () => cambiarPersonas(-1));
  raiz.querySelector('.sp-mas').addEventListener('click', () => cambiarPersonas(1));
  raiz.querySelector('.sp-menos').disabled = true;
  addEventListener('idioma', () => { rellenar(); pintarTotal(); });
  return {
    // Si cambian los filtros y algún plato elegido ya no cumple, se vuelve a sorprender
    filtrosCambiados(cumple) { if (seleccion.length && seleccion.some(p => !cumple(p))) sorprender(); }
  };
}
