/* ============================================================================
   LA PELÍCULA · «La noche en Brasa Azul»
   Seis escenas. Cada una tiene su vídeo, que SE REPRODUCE SOLO (en bucle, sin saltos) mientras estás en ella.
   El scroll solo decide en qué escena estás: no hay que ir «empujando» el vídeo con la rueda ni con el dedo.

   - El fondo (escenario) se queda fijo mientras se recorren las seis escenas; los textos suben con el scroll
     de siempre, una escena por pantalla. Nada se bloquea ni se convierte en horizontal.
   - Al pasar de una escena a otra, los azulejos giran y se ensamblan (una animación corta, por tiempo).
   - Solo se reproduce el vídeo de la escena en la que estás; los demás esperan parados. Se carga el vídeo de la
     escena actual y el de la siguiente, nada más.
   - Si el navegador no deja reproducir solo (p. ej., iPhone en ahorro de batería) se ve el póster con un movimiento
     suave y el vídeo arranca al primer toque. Con ahorro de datos (o ?video=0), fotos con movimiento suave.
   - Con «reducir movimiento», sin JavaScript o con ?cine=fijo, una versión fija que se lee de arriba abajo.
   Los bucles los prepara herramientas/preparar-cine.mjs (modo «bucles»): cámara lenta suave y final fundido con el principio.
   ============================================================================ */
import { NEGOCIO } from '../../config/negocio.js?v=202611241732';
import { t, aplicar } from '../nucleo/i18n.js?v=202611241732';
import { $, $$, clamp, atardecer } from '../nucleo/util.js?v=202611241732';
import { reducido, tactil, irA } from '../nucleo/movimiento.js?v=202611241732';
import { textoEstado, ROMANOS } from './navegacion.js?v=202611241732';

const T_TAPAR = 560, T_DESTAPAR = 600;   // ms de la transición de azulejos (tapar y destapar)
const ESCALON = 280;                       // ms entre el primer y el último azulejo

/* Datos de cada escena. @estado, @direccion y @atardecer se rellenan con datos reales del negocio. */
function pintarDatos(raiz) {
  $$('[data-datos]', raiz).forEach(ul => {
    ul.innerHTML = t(ul.dataset.datos).split('|').map(d => {
      if (d === '@estado') { const s = textoEstado(); return `<li class="dato-estado${s.abierto ? '' : ' cerrado'}"><i></i>${s.texto}</li>`; }
      if (d === '@direccion') return `<li>${NEGOCIO.direccion}</li>`;
      if (d === '@atardecer') { const u = NEGOCIO.ubicacion; return `<li class="dato-sol">${t('atardecer', { h: atardecer(u.lat, u.lon, u.zona) })}</li>`; }
      return `<li>${d}</li>`;
    }).join('');
  });
}

export function montarCine() {
  const sec = $('#cine');
  if (!sec) return null;
  const params = new URLSearchParams(location.search);
  pintarDatos(sec);
  addEventListener('idioma', () => pintarDatos(sec));
  setInterval(() => pintarDatos(sec), 60000);
  // Versión fija: con «reducir movimiento», si se pide (?cine=fijo) o en navegadores muy antiguos
  if (reducido || params.get('cine') === 'fijo' || !('IntersectionObserver' in window)) {
    sec.classList.add('cine--fijo');
    return null;
  }
  return pelicula(sec, params);
}

function pelicula(sec, params) {
  const ESC = NEGOCIO.escenas;
  const movil = matchMedia('(max-width: 860px)').matches || (tactil && innerHeight > innerWidth);
  const red = navigator.connection || {};
  const ahorro = !!red.saveData || /(^|-)2g$/.test(red.effectiveType || '');
  const forzado = params.get('video') === '0';
  let sinVideo = forzado || ahorro;
  const suf = movil ? '-movil' : '';
  const ruta = (e, tipo) => tipo === 'poster' ? `${e.video}-bucle${suf}.webp` : tipo === 'foto' ? `${e.foto}${suf}.webp` : `${e.video}-bucle${suf}.mp4`;

  const lista = $('.cine-lista', sec), cab = $('.cine-cab', sec), items = $$('.cine-escena', lista);
  sec.classList.add('cine--peli');

  // ---- El escenario fijo: capas de vídeo, velo, grano, azulejos, índice y aviso ----
  const esc = document.createElement('div');
  esc.className = 'cine-escenario';
  esc.innerHTML = `
    <div class="cine-fondo-titulo on" aria-hidden="true"></div>
    <div class="cine-capas" aria-hidden="true"></div>
    <div class="cine-velo" aria-hidden="true"></div>
    <div class="cine-grano" aria-hidden="true"></div>
    <div class="cine-azulejos" aria-hidden="true"></div>
    <nav class="cine-ruta" data-t-attr="aria-label:escenas"><span class="cine-ruta-linea" aria-hidden="true"><i></i></span><ol></ol></nav>
    <div class="cine-modo" role="status" hidden></div>`;
  sec.insertBefore(esc, sec.firstChild);
  const fondoTit = $('.cine-fondo-titulo', esc), capaAz = $('.cine-azulejos', esc), modo = $('.cine-modo', esc);

  // ---- El recorrido: el título y un tramo por escena (una pantalla cada uno), con el scroll de siempre ----
  const flujo = document.createElement('div');
  flujo.className = 'cine-flujo';
  const tramoTit = document.createElement('div');
  tramoTit.className = 'cine-tramo cine-tramo--titulo';
  if (cab) tramoTit.appendChild(cab);
  tramoTit.insertAdjacentHTML('beforeend', '<p class="cine-pista" aria-hidden="true"><span data-t="cine_pista"></span><i></i></p>');
  flujo.appendChild(tramoTit);
  const tramos = items.map((li, i) => {
    const tr = document.createElement('div');
    tr.className = 'cine-tramo' + (ESC[i].texto === 'derecha' ? ' derecha' : '');
    tr.id = li.id; li.removeAttribute('id');         // #escena-… sigue funcionando (enlaces e índice de la barra)
    tr.dataset.i = i;
    tr.appendChild($('.cine-texto', li));
    flujo.appendChild(tr);
    return tr;
  });
  esc.after(flujo);
  lista.hidden = true;

  // Los textos aparecen al llegar (y se quedan): se leen mientras suben con el scroll
  const ioTexto = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('vista'); ioTexto.unobserve(en.target); } }), { rootMargin: '0px 0px -12% 0px' });
  tramos.forEach(tr => ioTexto.observe($('.cine-texto', tr)));

  // ---- Capas: póster (o foto) y, cuando hace falta, su vídeo ----
  const capas = ESC.map(e => {
    const capa = document.createElement('div');
    capa.className = 'cine-capa' + (sinVideo ? ' foto' : '');
    capa.style.setProperty('--foco', movil ? '50% 50%' : (e.foco || '50% 50%'));
    const img = new Image();
    img.alt = ''; img.decoding = 'async'; img.loading = 'lazy';
    img.src = ruta(e, sinVideo ? 'foto' : 'poster');
    capa.appendChild(img);
    $('.cine-capas', esc).appendChild(capa);
    return { e, capa, img, video: null, error: false };
  });

  // ---- Índice lateral ----
  const ol = $('.cine-ruta ol', esc);
  ol.innerHTML = ESC.map((e, i) => `<li><button type="button" data-i="${i}"><i aria-hidden="true">${ROMANOS[i]}</i><span data-t="e_${e.id}"></span></button></li>`).join('');
  const botones = $$('button', ol), linea = $('.cine-ruta-linea i', esc);
  ol.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) irA(tramos[+b.dataset.i]); });
  aplicar(esc); aplicar(flujo);

  // ---- Vídeo ----
  let bloqueado = false, avisado = false, cerca = false, enPantalla = false;
  function prepararVideo(c) {
    if (!c || sinVideo || c.video || c.error) return;
    const v = document.createElement('video');
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.disablePictureInPicture = true; v.tabIndex = -1;
    v.setAttribute('muted', ''); v.setAttribute('loop', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
    v.addEventListener('playing', () => { c.capa.classList.add('con-video'); c.capa.classList.remove('quieta'); });
    v.addEventListener('error', () => fallo(c));
    // Si el navegador lo para por su cuenta (ahorro de energía, una interrupción…) y es la escena que se ve, sigue
    v.addEventListener('pause', () => { if (c.pausaPropia) { c.pausaPropia = false; return; } setTimeout(seguir, 300); });
    v.src = ruta(c.e, 'video');
    c.capa.appendChild(v);
    c.video = v;
  }
  function reproducir(c, desdeCero) {
    if (!c || sinVideo || c.error) return;
    prepararVideo(c);
    const v = c.video; if (!v) return;
    if (desdeCero) { try { v.currentTime = 0; } catch (e) {} }
    const p = v.play();
    // El navegador no deja reproducir solo: se queda el póster con movimiento suave y se intenta al primer toque
    if (p && p.catch) p.catch(() => { if (v.paused) { bloqueado = true; c.capa.classList.add('quieta'); } });
  }
  const parar = c => { if (c.video && !c.video.paused) { c.pausaPropia = true; try { c.video.pause(); } catch (e) {} } };
  // Un vídeo lejos de la escena actual se suelta del todo (memoria y decodificador libres); si se vuelve, se carga otra vez
  function soltar(c) {
    const v = c.video; if (!v) return;
    c.pausaPropia = true; c.video = null;
    try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {}
    v.remove();
    c.capa.classList.remove('con-video');
  }
  // La escena que se ve tiene que estar sonando (salvo que el navegador no deje: entonces, póster con movimiento)
  const seguir = () => { const c = capas[mostrada]; if (c && c.video && c.video.paused && enPantalla && !document.hidden && !bloqueado && !sinVideo) reproducir(c); };
  setInterval(seguir, 1500);
  const alGesto = () => { if (!bloqueado) return; bloqueado = false; if (mostrada >= 0 && enPantalla) reproducir(capas[mostrada]); };
  ['pointerdown', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, alGesto, { passive: true }));
  function fallo(c) {
    c.error = true;
    if (c.video) { c.video.remove(); c.video = null; }
    c.capa.classList.remove('con-video'); c.capa.classList.add('foto');
    c.img.src = ruta(c.e, 'foto');
    if (!avisado) { avisado = true; aviso('cine_error'); }
  }
  function aviso(clave, conBoton) {
    modo.hidden = false;
    modo.innerHTML = `<span data-t="${clave}"></span>${conBoton ? '<button type="button" class="btn pequeno claro" data-t="cine_ver_video"></button>' : ''}`;
    aplicar(modo);
    if (conBoton) $('button', modo).addEventListener('click', () => {
      sinVideo = false; modo.hidden = true;
      capas.forEach(c => { c.capa.classList.remove('foto'); c.img.src = ruta(c.e, 'poster'); });
      if (mostrada >= 0) { reproducir(capas[mostrada], true); prepararVideo(capas[mostrada + 1]); }
    });
  }
  if (sinVideo) aviso(forzado ? 'cine_sin' : 'cine_ahorro', !forzado);

  // ---- Azulejos entre escenas: tapan la pantalla, cambia la escena y se van girando hacia el otro lado ----
  let piezas = [], cols = 0, filas = 0, anchoMedido = 0;
  function montarAzulejos() {
    const W = esc.offsetWidth || innerWidth, H = esc.offsetHeight || innerHeight, lado = W < 700 ? 92 : 136;
    anchoMedido = innerWidth;
    cols = Math.ceil(W / lado); filas = Math.ceil(H / lado);
    capaAz.style.gridTemplateColumns = `repeat(${cols}, ${lado}px)`;
    capaAz.style.gridAutoRows = `${lado}px`;
    const n = cols * filas;
    while (capaAz.children.length < n) capaAz.appendChild(document.createElement('i'));
    while (capaAz.children.length > n) capaAz.lastChild.remove();
    piezas = [...capaAz.children].map((el, i) => ({ el, c: i % cols, f: Math.floor(i / cols) }));
  }
  const retardo = (p, desde) => {
    const x = cols > 1 ? p.c / (cols - 1) : 0, y = filas > 1 ? p.f / (filas - 1) : 0;
    const d = desde === 'derecha' ? 1 - x : desde === 'arriba' ? y : desde === 'abajo' ? 1 - y
      : desde === 'esquina' ? (x + y) / 2 : desde === 'centro' ? Math.hypot(x - .5, y - .5) / .7072 : x;
    return clamp(d * .88 + ((p.c * 7 + p.f * 13) % 10) / 10 * .12);
  };
  const esperar = ms => new Promise(ok => setTimeout(ok, ms));
  async function tapar(en) {
    const e = en || { patron: 'brasa', desde: 'izquierda' };
    capaAz.style.setProperty('--az', `var(--patron-${e.patron})`);
    capaAz.style.setProperty('--az-fondo', e.patron === 'noche' ? 'var(--cobalto)' : 'var(--cal)');
    piezas.forEach(p => p.el.style.setProperty('--d', `${Math.round(retardo(p, e.desde) * ESCALON)}ms`));
    capaAz.className = 'cine-azulejos on';
    void capaAz.offsetWidth;                 // parte de la posición escondida
    capaAz.classList.add('tapa');
    await esperar(T_TAPAR);
    capaAz.classList.add('lleno');
  }
  async function destapar() {
    capaAz.classList.remove('lleno');
    capaAz.classList.add('destapa');
    await esperar(T_DESTAPAR);
    capaAz.className = 'cine-azulejos';
  }

  // ---- Qué escena se ve ----
  let mostrada = -1, pedida = -1, cambiando = false;
  function mostrar(i, corte) {
    if (corte) esc.classList.add('al-corte');
    capas.forEach((c, k) => {
      c.capa.classList.toggle('on', k === i);
      if (k === i && enPantalla) reproducir(c, true);
      else if (Math.abs(k - Math.max(i, 0)) > 1) soltar(c);   // solo quedan cargadas la anterior, la actual y la siguiente
      else parar(c);
    });
    fondoTit.classList.toggle('on', i < 0);
    esc.classList.toggle('velo-der', i >= 0 && ESC[i].texto === 'derecha');
    mostrada = i;
    if (i >= 0) { prepararVideo(capas[i + 1]); prepararVideo(capas[i - 1]); }   // la siguiente y la anterior, ya cargándose
    if (corte) requestAnimationFrame(() => requestAnimationFrame(() => esc.classList.remove('al-corte')));
  }
  function marcarIndice(i) {
    botones.forEach((b, k) => { b.classList.toggle('activa', k === i); if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  }
  async function cambiar() {
    if (cambiando || pedida === mostrada) return;
    const de = mostrada, a = pedida;
    marcarIndice(a);
    if (a >= 0) prepararVideo(capas[a]);
    // Del título a la primera escena (o al revés): fundido. Entre escenas: azulejos.
    if (de < 0 || a < 0) { mostrar(a, false); return; }
    cambiando = true;
    await tapar(ESC[a].entrada);
    mostrar(pedida, true);                         // si mientras tanto se ha pedido otra, se va directamente a esa
    marcarIndice(pedida);
    await destapar();
    cambiando = false;
    if (pedida !== mostrada) cambiar();
  }

  // ---- Lectura del scroll: solo LEE la posición (nunca la cambia) ----
  let dentro = null, ctaVista = null, pendiente = false;
  function leer() {
    pendiente = false;
    const vh = innerHeight, r = sec.getBoundingClientRect();
    // Escena: el último tramo cuyo borde de arriba ya ha pasado del 55 % de la pantalla (antes de la primera, el título)
    let act = -1;
    for (let i = 0; i < tramos.length; i++) if (tramos[i].getBoundingClientRect().top < vh * .55) act = i;
    if (act !== pedida) { pedida = act; cambiar(); }
    const ini = tramos[0].offsetTop, fin = flujo.offsetHeight - vh;
    linea.style.transform = `scaleY(${clamp((-r.top - ini + vh * .45) / Math.max(1, fin - ini + vh * .45)).toFixed(4)})`;
    // Fuera de la pantalla, ningún vídeo se reproduce; al volver, sigue el de la escena
    const vis = r.bottom > 0 && r.top < vh;
    if (vis !== enPantalla) { enPantalla = vis; if (vis) { if (mostrada >= 0) reproducir(capas[mostrada]); } else capas.forEach(parar); }
    const en = r.top < vh * .4 && r.bottom > vh * .2;
    if (en !== dentro) { dentro = en; document.documentElement.classList.toggle('en-cine', en); }
  }
  const alScroll = () => { if (!pendiente && cerca) { pendiente = true; requestAnimationFrame(leer); } };
  addEventListener('scroll', alScroll, { passive: true });

  // En el móvil, mientras se ve el «Reserva tu mesa» final, la barra de reserva de abajo se aparta (no se repite)
  const cta = $('.cine-cta', tramos[tramos.length - 1]);
  if (cta) new IntersectionObserver(([en]) => {
    if (en.isIntersecting === ctaVista) return;
    ctaVista = en.isIntersecting; document.documentElement.classList.toggle('cta-cine', ctaVista);
  }).observe(cta);

  // Solo se trabaja cuando la sección está cerca; lejos de ella, todos los vídeos parados
  new IntersectionObserver(([en]) => {
    cerca = en.isIntersecting;
    if (cerca) { prepararVideo(capas[Math.max(0, mostrada)]); leer(); }
    else { capas.forEach(parar); enPantalla = false; if (dentro) { dentro = false; document.documentElement.classList.remove('en-cine'); } }
  }, { rootMargin: '60% 0px' }).observe(sec);
  // Pestaña en segundo plano: se para; al volver, sigue
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) capas.forEach(parar);
    else if (enPantalla && mostrada >= 0) reproducir(capas[mostrada]);
  });

  addEventListener('resize', () => { if (tactil && innerWidth === anchoMedido) return; montarAzulejos(); alScroll(); });
  montarAzulejos();

  const api = {
    capas, tramos, ir: i => irA(tramos[i]),
    get actual() { return mostrada; }, get sinVideo() { return sinVideo; }, get bloqueado() { return bloqueado; }
  };
  window.__cine = api;   // para las pruebas automáticas
  return api;
}
