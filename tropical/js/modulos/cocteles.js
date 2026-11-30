/* ============================================================================
   CÓCTELES QUE SE SIRVEN SOLOS · fila de vasos reales (fotos propias) sobre una barra curva
   - El vaso del centro se llena solo (de abajo arriba) y su ficha aparece debajo.
   - Pasan solos, despacio, mientras la sección se ve. En cuanto el visitante toca la fila, se paran
     y manda él (deslizar, flechas, teclado o tocar un vaso). Botón de pausa siempre a mano.
   - La fila es horizontal y VOLUNTARIA: la rueda del ratón y el dedo en vertical siguen bajando la página.
   - «Solo sin alcohol», cóctel del día con su precio en la hora del sunset y «va genial con…» (lleva a la carta).
   ============================================================================ */
import { COCTELES, COCTEL_DIA } from '../../config/carta.js?v=202611261733';
import { NEGOCIO } from '../../config/negocio.js?v=202611261733';
import { t } from '../nucleo/i18n.js?v=202611261733';
import { $, ahoraEn } from '../nucleo/util.js?v=202611261733';
import { reducido } from '../nucleo/movimiento.js?v=202611261733';
import { leer, escuchar } from '../nucleo/almacen.js?v=202611261733';
import { tx, euros, esc, platoPorId, nombreAlergeno } from './carta-util.js?v=202611261733';
import { crearRiel } from './riel.js?v=202611261733';
import { icono } from './iconos.js?v=202611261733';

const aMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const vaso = (c, estado) => `assets/img/cocteles/coctel-${String(c.vaso).padStart(2, '0')}-${estado}.webp`;
const PASO = 5200;   // cada cuánto pasa al siguiente vaso cuando van solos

function coctelDelDia() {
  const { dia, min } = ahoraEn(NEGOCIO.ubicacion.zona), abierto = (NEGOCIO.horario[dia] || []).length > 0;
  // El dueño puede cambiarlo hoy desde su panel (almacén 'coctel-dia')
  const o = leer('coctel-dia'), hoy = new Intl.DateTimeFormat('en-CA', { timeZone: NEGOCIO.ubicacion.zona }).format(new Date());
  const propio = o && o.fecha === hoy && COCTELES.some(c => c.id === o.id) && typeof o.precio === 'number' && o.precio > 0;
  return { id: propio ? o.id : COCTEL_DIA.dias[dia], precio: propio ? o.precio : COCTEL_DIA.precio, ahora: abierto && min >= aMin(COCTEL_DIA.desde) && min < aMin(COCTEL_DIA.hasta) };
}

export function montarCocteles() {
  const raiz = $('#cocteles'); if (!raiz) return;
  const caja = $('#riel-cocteles'), ficha = $('#coctel-ficha'), botonSin = $('#solo-sin'), botonPausa = $('#cocteles-pausa');
  let soloSin = false, pausado = reducido, visible = false, reloj = 0, dia = coctelDelDia();

  const riel = crearRiel(caja, {
    render: c => `<span class="beb-vis beb-coctel" style="--c:${c.color}"><i class="coctel-chorro"></i><img class="coctel-vacio" src="${vaso(c, 'vacio')}" alt="" loading="lazy" decoding="async"><img class="coctel-lleno" src="${vaso(c, 'lleno')}" alt="" loading="lazy" decoding="async"></span>${c.id === dia.id ? `<span class="beb-hoy">${t('co_hoy')}</span>` : ''}<span class="beb-nombre">${esc(tx(c.nombre))}</span>`,
    etiqueta: c => `${tx(c.nombre)}${c.abv ? '' : ` · ${t('co_sin')}`}`,
    alCambiar: c => pintarFicha(c)
  });

  function lista() { return soloSin ? COCTELES.filter(c => !c.abv) : COCTELES; }
  function poner(idActivo) {
    riel.poner(lista(), { idActivo });
    riel.etiquetas({ grupo: t('co_grupo'), ant: t('co_ant'), sig: t('co_sig') });
  }

  function pintarFicha(c) {
    const esDia = c.id === dia.id, plato = platoPorId(c.marida);
    const puntos = n => `<span class="bf-puntos" aria-hidden="true">${[1, 2, 3, 4, 5].map(k => `<i${k <= n ? ' class="on"' : ''}></i>`).join('')}</span>`;
    const sabor = ['co_dulce', 'co_acido', 'co_intenso'].map((k, i) => `<div><dt>${t(k)}</dt><dd>${puntos(c.sabor[i])}<span class="sr">${c.sabor[i]} / 5</span></dd></div>`).join('');
    const precio = esDia
      ? `<b>${euros(dia.ahora ? dia.precio : c.precio)}</b>${dia.ahora ? ` <s>${euros(c.precio)}</s>` : ''}<span class="bf-sunset">${icono('sol', { tam: 16 })}${dia.ahora ? t('co_sunset_ahora', { p: euros(dia.precio), h: COCTEL_DIA.hasta }) : t('co_sunset', { p: euros(dia.precio), a: COCTEL_DIA.desde, b: COCTEL_DIA.hasta })}</span>`
      : `<b>${euros(c.precio)}</b>`;
    ficha.innerHTML = `
      <p class="bf-kick">${esDia ? `${icono('estrella', { tam: 15 })}${t('co_del_dia')}` : c.abv ? `${icono('coctel', { tam: 15 })}${t('co_grados', { n: c.abv })}` : `${icono('sinalcohol', { tam: 15 })}${t('co_sin')}`}</p>
      <h3 class="bf-nom">${esc(tx(c.nombre))}</h3>
      <p class="bf-ing">${esc(tx(c.ing))}</p>
      <p class="bf-precio">${precio}</p>
      <dl class="bf-sabor">${sabor}</dl>
      ${plato ? `<p class="bf-va">${t('co_va')} <button type="button" class="enlace" data-plato="${plato.id}">${esc(tx(plato.nombre))}</button></p>` : ''}
      ${c.alergenos.length ? `<p class="bf-al">${icono('aviso', { tam: 15 })}${t('co_contiene', { a: c.alergenos.map(nombreAlergeno).join(', ').toLowerCase() })}</p>` : ''}`;
    ficha.classList.remove('nueva'); void ficha.offsetWidth; ficha.classList.add('nueva');
  }
  ficha.addEventListener('click', e => { const b = e.target.closest('[data-plato]'); if (b) { detener(); dispatchEvent(new CustomEvent('ver-plato', { detail: b.dataset.plato })); } });

  /* ---------- Solo sin alcohol ---------- */
  botonSin.addEventListener('click', () => {
    soloSin = !soloSin; botonSin.setAttribute('aria-pressed', String(soloSin));
    const actual = riel.actual;
    poner(soloSin ? lista()[0].id : actual && actual.id);
  });

  /* ---------- Pasan solos (y se paran cuando el visitante toma el mando) ---------- */
  function pintarPausa() {
    botonPausa.setAttribute('aria-pressed', String(!pausado));
    botonPausa.innerHTML = `${icono(pausado ? 'play' : 'pausa2', { tam: 18 })}<span>${t(pausado ? 'co_seguir' : 'co_pausa')}</span>`;
  }
  function programar() {
    clearInterval(reloj);
    if (pausado || !visible || document.hidden) return;
    reloj = setInterval(() => {
      const l = lista(), a = riel.actual, i = a ? l.findIndex(c => c.id === a.id) : -1;
      riel.ir(l[(i + 1) % l.length].id);
    }, PASO);
  }
  function detener() { if (!pausado) { pausado = true; pintarPausa(); programar(); } }
  botonPausa.addEventListener('click', () => { pausado = !pausado; pintarPausa(); programar(); });
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => caja.addEventListener(ev, detener, { passive: true }));
  caja.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) detener(); }, { passive: true });
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; programar(); }, { threshold: .35 }).observe(caja);
  document.addEventListener('visibilitychange', programar);

  /* ---------- Montaje ---------- */
  poner(dia.id);
  pintarPausa();
  const revisarDia = () => { const antes = dia; dia = coctelDelDia(); if (antes.id !== dia.id || antes.ahora !== dia.ahora || antes.precio !== dia.precio) { const a = riel.actual; poner(a && a.id); } };
  setInterval(revisarDia, 60000);
  escuchar('coctel-dia', revisarDia);
  // Desde el panel («Ver en la web»): se para y enseña ese cóctel
  addEventListener('ver-coctel', e => { detener(); const c = COCTELES.find(x => x.id === e.detail); if (!c) return; if (soloSin && c.abv) { soloSin = false; botonSin.setAttribute('aria-pressed', 'false'); poner(c.id); } else riel.ir(c.id); });
  addEventListener('idioma', () => { const a = riel.actual; poner(a && a.id); pintarPausa(); });
}
