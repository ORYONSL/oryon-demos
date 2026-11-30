/* ============================================================================
   VINOS Y CÓCTELES · el riel curvo de la barra con la animación de servido
   - Vinos: botellas REALES (fotos oficiales de cada bodega, sin fondo: herramientas/preparar-vinos.py).
     Al llegar al centro se ilumina con el color del vino y un destello recorre el cristal.
   - Cócteles: los vasos recortados de la plantilla Altamar (vacío y lleno). Al llegar al centro se llenan solos.
   ============================================================================ */
import { VINOS, COCTELES, PLATOS } from '../../config/carta.js?v=202611241732';
import { t, aplicar } from '../nucleo/i18n.js?v=202611241732';
import { $ } from '../nucleo/util.js?v=202611241732';
import { icono } from './iconos.js?v=202611241732';
import { crearRiel } from './riel.js?v=202611241732';
import { tx, euros } from './carta-util.js?v=202611241732';

export const nombreBebida = b => typeof b.nombre === 'string' ? b.nombre : tx(b.nombre);
export const buscarBebida = id => VINOS.find(v => v.id === id) ? { tipo: 'vinos', b: VINOS.find(v => v.id === id) } : COCTELES.find(c => c.id === id) ? { tipo: 'cocteles', b: COCTELES.find(c => c.id === id) } : null;

/* Botella REAL (foto oficial de la bodega, sin fondo). Detrás, un brillo del color del vino cuando llega al centro;
   debajo, su sombra sobre la barra; al «servirse», un destello recorre el cristal (solo la botella). */
function botella(v) {
  const foto = new URL(v.foto, location.href).href;   // ruta completa: la usa también la máscara del destello
  return `<span class="vino-marco" style="--c:${v.liquido};--foto:url('${foto}');--ar:${v.ancho || 290}/1000">
    <span class="vino-luz" aria-hidden="true"></span>
    <img class="vino-foto" src="${v.foto}" alt="" width="${v.ancho || 290}" height="1000" decoding="async">
    <i class="vino-brillo" aria-hidden="true"></i>
    <i class="vino-sombra" aria-hidden="true"></i>
  </span>`;
}

const visual = (tipo, b) => tipo === 'vinos'
  ? `<span class="beb-vis beb-vino">${botella(b)}</span><span class="beb-nombre">${b.nombre}</span>`
  : `<span class="beb-vis beb-coctel" style="--c:${b.color}"><i class="coctel-chorro"></i><img class="coctel-vacio" src="${b.vacio}" alt="" decoding="async"><img class="coctel-lleno" src="${b.lleno}" alt="" decoding="async"></span><span class="beb-nombre">${tx(b.nombre)}</span>`;

export function montarBebidas(raiz, { alPlato }) {
  raiz.innerHTML = `
    <div class="beb-cab">
      <div><p class="kicker" data-t="bb_kick"></p><h3 class="h2" data-t="bb_tit"></h3></div>
      <p class="beb-txt" data-t="bb_txt"></p>
    </div>
    <div class="beb-pestanas" role="tablist" data-t-attr="aria-label:bb_kick">
      <button type="button" role="tab" data-tipo="vinos" aria-selected="true">${icono('vino')}<span data-t="bb_vinos"></span></button>
      <button type="button" role="tab" data-tipo="cocteles" aria-selected="false">${icono('coctel')}<span data-t="bb_cocteles"></span></button>
    </div>
    <div class="beb-riel"></div>
    <article class="beb-ficha" aria-live="polite"></article>`;
  aplicar(raiz);
  const ficha = $('.beb-ficha', raiz), pestanas = [...raiz.querySelectorAll('[role=tab]')];
  let tipo = 'vinos';
  const lista = () => tipo === 'vinos' ? VINOS : COCTELES;
  const etiqueta = b => `${nombreBebida(b)}, ${tipo === 'vinos' ? `${t('bb_copa')} ${euros(b.copa)}` : euros(b.precio)}`;

  const riel = crearRiel($('.beb-riel', raiz), {
    render: b => visual(tipo, b), etiqueta,
    alCambiar: b => pintarFicha(b)
  });

  function pintarFicha(b) {
    if (!b) { ficha.innerHTML = ''; return; }
    const platos = PLATOS.filter(p => p.maridaje === b.id);
    const vaCon = platos.length ? `<p class="bf-va"><span data-t="bb_va_con"></span> ${platos.map(p => `<button type="button" class="enlace" data-plato="${p.id}">${tx(p.nombre)}</button>`).join(', ')}</p>` : '';
    ficha.innerHTML = tipo === 'vinos'
      ? `<p class="bf-kick">${tx(b.tipo)} · ${b.uva} · ${b.do}</p>
         <h4 class="bf-nom">${b.nombre}</h4>
         <p class="bf-bodega">${b.bodega}</p>
         <p class="bf-desc">${tx(b.desc)}</p>
         <p class="bf-precio"><span><small data-t="bb_copa"></small> ${euros(b.copa)}</span><span><small data-t="bb_botella"></small> ${euros(b.botella)}</span></p>
         ${vaCon}
         <p class="bf-nota">${icono('vino', { tam: 16 })}<span data-t="bb_nota"></span></p>`
      : `<p class="bf-kick">${icono('coctel', { tam: 16 })} ${tx(b.ingredientes)}</p>
         <h4 class="bf-nom">${tx(b.nombre)}</h4>
         <p class="bf-desc">${tx(b.desc)}</p>
         <p class="bf-precio"><span>${euros(b.precio)}</span>${b.sinAlcohol ? `<span class="etq"><span data-t="bb_sin_alcohol"></span></span>` : ''}</p>
         ${vaCon}
         <button type="button" class="btn pequeno secundario bf-servir">${icono('coctel')}<span data-t="bb_servir"></span></button>`;
    aplicar(ficha);
  }
  ficha.addEventListener('click', e => {
    if (e.target.closest('.bf-servir')) riel.servir();
    const p = e.target.closest('[data-plato]'); if (p && alPlato) alPlato(p.dataset.plato);
  });

  function cambiar(nuevo, idActivo = null) {
    tipo = nuevo;
    pestanas.forEach(b => b.setAttribute('aria-selected', String(b.dataset.tipo === tipo)));
    raiz.classList.toggle('es-vino', tipo === 'vinos');
    riel.poner(lista(), { idActivo });
    aplicar($('.beb-riel', raiz));
    riel.etiquetas({ grupo: t(tipo === 'vinos' ? 'bb_vinos' : 'bb_cocteles'), ant: t('bb_ant'), sig: t('bb_sig') });
  }
  pestanas.forEach(b => b.addEventListener('click', () => { if (b.dataset.tipo !== tipo) cambiar(b.dataset.tipo); }));
  // Flechas izquierda y derecha entre las dos pestañas
  raiz.querySelector('[role=tablist]').addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault(); const otra = tipo === 'vinos' ? 'cocteles' : 'vinos'; cambiar(otra);
    pestanas.find(b => b.dataset.tipo === otra).focus();
  });
  addEventListener('idioma', () => { const a = riel.actual; cambiar(tipo, a && a.id); });
  cambiar('vinos', 'pasion-blanco');
  // Al acercarse a la barra se precargan los vasos de los cócteles: así, al cambiar de pestaña, ya están
  const io = new IntersectionObserver(([en]) => { if (!en.isIntersecting) return; io.disconnect(); COCTELES.forEach(c => { new Image().src = c.vacio; new Image().src = c.lleno; }); }, { rootMargin: '600px 0px' });
  io.observe(raiz);

  // Para enlazar desde la ficha de un plato: enseña esa bebida
  return {
    mostrar(id) { const r = buscarBebida(id); if (!r) return; cambiar(r.tipo, id); }
  };
}
