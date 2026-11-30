/* ============================================================================
   RUEDA · carrusel giratorio con profundidad (un plato giratorio visto desde un poco arriba)
   Componente independiente y reutilizable (tapas, productos, habitaciones…).

   - Gira arrastrando DE LADO (ratón, dedo o lápiz), con inercia, y se detiene en un elemento.
   - También con los botones, con las flechas del teclado o tocando cualquier elemento.
   - El gesto vertical NUNCA se toca: en el móvil, deslizar arriba o abajo mueve la página
     (touch-action: pan-y) y la rueda del ratón también mueve la página. Para salir no hay que hacer nada.
   - Con «reducir movimiento», los cambios son instantáneos.
   ============================================================================ */
import { clamp } from '../nucleo/util.js?v=202611241732';
import { reducido } from '../nucleo/movimiento.js?v=202611241732';
import { icono } from './iconos.js?v=202611241732';

const AZULEJOS_ARO = 44;   // azulejos del borde del plato giratorio

export function crearRueda(raiz, { render, etiqueta, alCambiar, alAsentar, textos = {} }) {
  raiz.classList.add('rueda');
  raiz.setAttribute('role', 'group');
  raiz.innerHTML = `
    <div class="rueda-escena">
      <div class="rueda-luz" aria-hidden="true"></div>
      <div class="rueda-mesa" aria-hidden="true"></div>
      <div class="rueda-aro" aria-hidden="true">${'<i></i>'.repeat(AZULEJOS_ARO)}</div>
      <div class="rueda-platos"></div>
      <div class="rueda-vacia" hidden></div>
    </div>
    <div class="rueda-controles">
      <button class="btn redondo secundario rueda-ant" type="button">${icono('flecha')}</button>
      <p class="rueda-cont" aria-hidden="true"><b>1</b><span>/</span><span class="rueda-total">1</span></p>
      <button class="btn redondo secundario rueda-sig" type="button">${icono('flecha')}</button>
    </div>
    <p class="sr rueda-vivo" aria-live="polite"></p>`;
  const escena = raiz.querySelector('.rueda-escena'), capa = raiz.querySelector('.rueda-platos'), vacia = raiz.querySelector('.rueda-vacia');
  const aro = [...raiz.querySelectorAll('.rueda-aro i')], vivo = raiz.querySelector('.rueda-vivo');
  const btnAnt = raiz.querySelector('.rueda-ant'), btnSig = raiz.querySelector('.rueda-sig');
  const contAct = raiz.querySelector('.rueda-cont b'), contTot = raiz.querySelector('.rueda-total');

  let items = [], els = [], N = 0;
  let rot = 0, vel = 0, objetivo = null, anim = 0, arrastre = null, reciente = false, idx = -1;
  let W = 0, H = 0, Rx = 0, Ry = 0, cx = 0, cy = 0;

  const mod = (a, n) => ((a % n) + n) % n;
  // Ángulo entre platos: con muchos, 40° (se ven unos cinco); con pocos, el círculo completo
  const PASO_MAX = 40 * Math.PI / 180;
  const paso = () => N > 9 ? PASO_MAX : 2 * Math.PI / Math.max(N, 1);
  const pasoPx = () => Math.max(60, Rx * paso());

  function medir() {
    W = escena.clientWidth; H = escena.clientHeight;
    const estrecha = W < 560;
    Rx = W * (estrecha ? .42 : .42); Ry = H * (estrecha ? .17 : .2);
    cx = W / 2; cy = H * (estrecha ? .42 : .44);
    raiz.style.setProperty('--plato-w', `${Math.round(clamp(W * (estrecha ? .58 : .42), 150, 340))}px`);
    raiz.style.setProperty('--mesa-rx', `${Math.round(Rx * 1.14)}px`);
    raiz.style.setProperty('--mesa-ry', `${Math.round(Ry * 1.28)}px`);
    raiz.style.setProperty('--mesa-cy', `${Math.round(cy + Ry * .1)}px`);
    raiz.style.setProperty('--luz-y', `${Math.round((cy + Ry * .6) / H * 100)}%`);
    colocar();
  }

  // Coloca cada plato en su sitio del arco según el giro actual
  function colocar() {
    if (!N) return;
    const p = paso();
    els.forEach((el, i) => {
      let d = mod(i - rot, N); if (d > N / 2) d -= N;          // distancia (en platos) al de delante
      const th = d * p, a = Math.abs(th);
      const c = Math.cos(Math.min(a, Math.PI)), s = Math.sin(Math.max(-Math.PI / 2, Math.min(Math.PI / 2, th)));
      const f = (1 + c) / 2;
      const x = N > 1 ? Rx * (a > Math.PI / 2 ? Math.sign(th) * (1 - (a - Math.PI / 2) * .3) : s) : 0;
      const y = N > 1 ? Ry * c : Ry;
      const sc = N > 1 ? .26 + .74 * Math.pow(f, 2.6) : 1;
      el.style.transform = `translate3d(${(cx + x).toFixed(1)}px, ${(cy + y).toFixed(1)}px, 0) translate(-50%, -74%) scale(${sc.toFixed(3)})`;
      // Orden de delante a detrás (solo cambia cuando dos platos se cruzan)
      const z = String(120 - Math.round(Math.abs(d) * 4));
      if (el.style.zIndex !== z) el.style.zIndex = z;
      // Los de detrás quedan más apagados (transparencia sobre el fondo oscuro: no cuesta nada al navegador)
      // y se desvanecen del todo antes de cruzarse
      const o = N > 1 ? clamp((1.95 - a) / .6) * (.42 + .58 * Math.pow(f, 1.4)) : 1;
      el.style.opacity = o.toFixed(3);
      const vis = o < .01 ? 'hidden' : 'visible';
      if (el.style.visibility !== vis) el.style.visibility = vis;
    });
    // Aro de azulejos: gira con la rueda
    aro.forEach((t, k) => {
      let th = (k / AZULEJOS_ARO) * 2 * Math.PI - rot * p;
      const c = Math.cos(th), s = Math.sin(th), f = (1 + c) / 2;
      t.style.transform = `translate3d(${(cx + Rx * 1.08 * s).toFixed(1)}px, ${(cy + Ry * 1.08 * c + Ry * .1).toFixed(1)}px, 0) translate(-50%, -50%) scale(${(.42 + .58 * f).toFixed(3)}, ${(.26 + .3 * f).toFixed(3)})`;
      t.style.opacity = (.25 + .75 * f).toFixed(3);
    });
    const nuevo = mod(Math.round(rot), N);
    if (nuevo !== idx) {
      idx = nuevo;
      els.forEach((el, i) => { const a = i === idx; el.classList.toggle('activo', a); el.tabIndex = a ? 0 : -1; if (a) el.setAttribute('aria-current', 'true'); else el.removeAttribute('aria-current'); });
      contAct.textContent = String(idx + 1);
      alCambiar && alCambiar(items[idx], idx);
    }
  }

  // Bucle de animación: muelle con inercia (solo mientras se mueve)
  function fotograma() {
    anim = 0;
    if (!arrastre || !arrastre.activo) {
      if (objetivo != null) {
        vel = vel * .82 + (objetivo - rot) * .07;
        rot += vel;
        if (Math.abs(objetivo - rot) < .0015 && Math.abs(vel) < .0015) { rot = objetivo; vel = 0; objetivo = null; colocar(); asentar(); return; }
      }
    }
    colocar();
    if ((arrastre && arrastre.activo) || objetivo != null) anim = requestAnimationFrame(fotograma);
  }
  const mover = () => { if (!anim) anim = requestAnimationFrame(fotograma); };
  function asentar() {
    if (!N) return;
    vivo.textContent = `${etiqueta ? etiqueta(items[idx]) : ''}. ${textos.de ? textos.de(idx + 1, N) : ''}`;
    alAsentar && alAsentar(items[idx], idx);
  }

  function irA(destino, { animar = true } = {}) {
    if (!N) return;
    objetivo = Math.round(destino);
    if (reducido || !animar) { rot = objetivo; vel = 0; objetivo = null; colocar(); asentar(); return; }
    mover();
  }
  // Lleva el elemento i al frente por el camino más corto
  function ir(i, opciones) {
    if (!N) return;
    const base = objetivo != null ? objetivo : rot;
    let d = mod(i - base, N); if (d > N / 2) d -= N;
    irA(base + d, opciones);
  }
  const siguiente = () => irA((objetivo != null ? objetivo : Math.round(rot)) + 1);
  const anterior = () => irA((objetivo != null ? objetivo : Math.round(rot)) - 1);

  // ---- Arrastre lateral con inercia (el vertical se deja a la página) ----
  raiz.addEventListener('pointerdown', e => {
    if (!N || (e.pointerType === 'mouse' && e.button !== 0) || e.target.closest('.rueda-controles')) return;
    arrastre = { id: e.pointerId, x0: e.clientX, y0: e.clientY, rot0: rot, activo: false, muestras: [] };
  });
  raiz.addEventListener('pointermove', e => {
    if (!arrastre || e.pointerId !== arrastre.id) return;
    const dx = e.clientX - arrastre.x0, dy = e.clientY - arrastre.y0;
    if (!arrastre.activo) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        arrastre.activo = true; objetivo = null; vel = 0;
        try { raiz.setPointerCapture(e.pointerId); } catch (er) {}
        raiz.classList.add('arrastrando');
      } else if (Math.abs(dy) > 10) { arrastre = null; return; }   // gesto vertical: es de la página
      else return;
    }
    rot = arrastre.rot0 - dx / pasoPx();
    arrastre.muestras.push([performance.now(), rot]);
    if (arrastre.muestras.length > 6) arrastre.muestras.shift();
    mover();
  });
  const soltar = e => {
    if (!arrastre || e.pointerId !== arrastre.id) return;
    if (arrastre.activo) {
      const m = arrastre.muestras, a = m[0], b = m[m.length - 1];
      const v = a && b && b[0] > a[0] ? (b[1] - a[1]) / (b[0] - a[0]) * 16 : 0;   // elementos por fotograma
      vel = clamp(v, -.6, .6);
      reciente = true; setTimeout(() => { reciente = false; }, 80);
      irA(rot + vel * 10);
      if (!reducido) vel = vel * .6;
    }
    arrastre = null;
    raiz.classList.remove('arrastrando');
  };
  raiz.addEventListener('pointerup', soltar);
  raiz.addEventListener('pointercancel', soltar);
  // Tras un arrastre no cuenta el «clic» que el navegador manda al soltar
  raiz.addEventListener('click', e => { if (reciente) { e.stopPropagation(); e.preventDefault(); } }, true);
  capa.addEventListener('click', e => { const b = e.target.closest('.rueda-plato'); if (b) ir(+b.dataset.i); });
  btnAnt.addEventListener('click', anterior);
  btnSig.addEventListener('click', siguiente);
  raiz.addEventListener('keydown', e => {
    if (!N || !e.target.closest('.rueda-platos')) return;
    const mapa = { ArrowRight: 1, ArrowDown: 0, ArrowLeft: -1, ArrowUp: 0 };
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); (mapa[e.key] > 0 ? siguiente : anterior)(); requestAnimationFrame(() => els[mod(objetivo ?? Math.round(rot), N)]?.focus({ preventScroll: true })); }
    else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); ir(e.key === 'Home' ? 0 : N - 1); requestAnimationFrame(() => els[e.key === 'Home' ? 0 : N - 1]?.focus({ preventScroll: true })); }
  });

  // ---- Poner (o cambiar) los elementos ----
  function poner(lista, { idActivo = null, vacio = '' } = {}) {
    const anterior = items[idx];
    items = lista; N = lista.length; idx = -1;
    capa.innerHTML = lista.map((it, i) => `<button class="rueda-plato" type="button" data-i="${i}" tabindex="-1" aria-label="${etiqueta ? etiqueta(it) : ''}">${render(it)}</button>`).join('');
    els = [...capa.children];
    contTot.textContent = String(N);
    raiz.classList.toggle('sin-elementos', !N);
    vacia.hidden = !!N; vacia.innerHTML = N ? '' : vacio;
    btnAnt.disabled = btnSig.disabled = N < 2;
    const quiero = idActivo ?? anterior?.id;
    const i = Math.max(0, lista.findIndex(x => x.id === quiero));
    rot = i; vel = 0; objetivo = null;
    capa.classList.remove('entrando'); void capa.offsetWidth; capa.classList.add('entrando');
    if (N) colocar(); else alCambiar && alCambiar(null, -1);
    if (N) asentar();
  }

  function etiquetas({ grupo, ant, sig }) {
    raiz.setAttribute('aria-label', grupo); raiz.setAttribute('aria-roledescription', textos.rol || 'carrusel');
    btnAnt.setAttribute('aria-label', ant); btnSig.setAttribute('aria-label', sig);
    els.forEach((el, i) => el.setAttribute('aria-label', etiqueta ? etiqueta(items[i]) : ''));
  }

  new ResizeObserver(() => medir()).observe(escena);
  medir();
  return { poner, ir, siguiente, anterior, etiquetas, get indice() { return idx; }, get actual() { return items[idx]; } };
}
