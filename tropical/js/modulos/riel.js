/* ============================================================================
   RIEL CURVO · una fila horizontal VOLUNTARIA cuyos elementos siguen una curva
   Componente independiente y reutilizable (vinos, cócteles, galerías, líneas del tiempo…).

   - Es scroll horizontal nativo con imán (scroll-snap): solo se mueve si el visitante lo pide,
     deslizando de lado, con el trackpad, con los botones, con el teclado o tocando un elemento.
   - La rueda del ratón (vertical) y el deslizamiento vertical en el móvil siguen moviendo la página.
   - El elemento del centro se ilumina y, cuando el riel se detiene, se «sirve» (clase .servido).
   ============================================================================ */
import { clamp } from '../nucleo/util.js?v=202611261733';
import { reducido } from '../nucleo/movimiento.js?v=202611261733';
import { icono } from './iconos.js?v=202611261733';

export function crearRiel(raiz, { render, etiqueta, alCambiar, alServir }) {
  raiz.classList.add('riel');
  raiz.innerHTML = `
    <svg class="riel-barra" aria-hidden="true" focusable="false"><path class="riel-barra-sombra"/><path class="riel-barra-linea"/></svg>
    <ol class="riel-pista" tabindex="0"></ol>
    <div class="riel-controles">
      <button class="btn redondo secundario riel-ant" type="button">${icono('flecha')}</button>
      <button class="btn redondo secundario riel-sig" type="button">${icono('flecha')}</button>
    </div>`;
  const pista = raiz.querySelector('.riel-pista'), barra = raiz.querySelector('.riel-barra');
  const btnAnt = raiz.querySelector('.riel-ant'), btnSig = raiz.querySelector('.riel-sig');
  let items = [], lis = [], idx = -1, servido = -1, pendiente = 0, quieto = 0, curva = 56;

  function centrar(i, suave = true) {
    const li = lis[i]; if (!li) return;
    pista.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - pista.clientWidth / 2, behavior: suave && !reducido ? 'smooth' : 'auto' });
  }
  function servir() {
    if (idx < 0 || !lis[idx]) return;
    const el = lis[idx].firstElementChild;
    if (servido >= 0 && servido !== idx && lis[servido]) lis[servido].firstElementChild.classList.remove('servido');
    servido = idx;
    el.classList.remove('servido'); void el.offsetWidth; el.classList.add('servido');
    alServir && alServir(items[idx], el);
  }
  // Coloca cada elemento sobre la curva según su distancia al centro
  function pintar() {
    pendiente = 0;
    if (!lis.length) return;
    const mitad = pista.clientWidth / 2, sl = pista.scrollLeft;
    let mejor = -1, dmin = 1e9;
    lis.forEach((li, i) => {
      const d = (li.offsetLeft + li.offsetWidth / 2 - sl - mitad) / mitad, ad = Math.abs(d);
      if (ad < dmin) { dmin = ad; mejor = i; }
      const el = li.firstElementChild;
      el.style.transform = `translate3d(0, ${(d * d * curva).toFixed(1)}px, 0) rotate(${(clamp(d, -1.6, 1.6) * 9).toFixed(2)}deg) scale(${(1 - Math.min(ad, 1.3) * .2).toFixed(3)})`;
      el.style.opacity = (1 - Math.min(ad, 1.5) * .42).toFixed(3);
    });
    if (mejor !== idx) {
      if (idx >= 0 && lis[idx]) { lis[idx].firstElementChild.classList.remove('activo'); lis[idx].firstElementChild.removeAttribute('aria-current'); }
      idx = mejor;
      const el = lis[idx].firstElementChild; el.classList.add('activo'); el.setAttribute('aria-current', 'true');
      lis.forEach((li, i) => { li.firstElementChild.tabIndex = i === idx ? 0 : -1; });
      if (servido >= 0 && servido !== idx && lis[servido]) { lis[servido].firstElementChild.classList.remove('servido'); servido = -1; }
      alCambiar && alCambiar(items[idx], idx);
    }
    btnAnt.disabled = idx <= 0; btnSig.disabled = idx >= lis.length - 1;
    // Cuando el riel se queda quieto, se sirve lo del centro
    clearTimeout(quieto);
    quieto = setTimeout(() => { if (servido !== idx) servir(); }, reducido ? 0 : 160);
  }
  const pedir = () => { if (!pendiente) pendiente = requestAnimationFrame(pintar); };
  pista.addEventListener('scroll', pedir, { passive: true });

  // La barra curva sobre la que «apoyan» los elementos
  function dibujarBarra() {
    const w = raiz.clientWidth, base = pista.offsetTop + pista.clientHeight - parseFloat(getComputedStyle(pista).paddingBottom || 0);
    curva = w < 700 ? 30 : 56;
    barra.setAttribute('viewBox', `0 0 ${w} ${raiz.clientHeight}`);
    barra.setAttribute('width', w); barra.setAttribute('height', raiz.clientHeight);
    const pts = [];
    for (let k = 0; k <= 40; k++) { const x = w * k / 40, d = (x - w / 2) / (pista.clientWidth / 2); pts.push(`${x.toFixed(1)},${(base + d * d * curva).toFixed(1)}`); }
    const dPath = `M${pts.join(' L')}`;
    barra.querySelector('.riel-barra-linea').setAttribute('d', dPath);
    barra.querySelector('.riel-barra-sombra').setAttribute('d', dPath);
    pedir();
  }

  pista.addEventListener('click', e => { const b = e.target.closest('.riel-item'); if (!b) return; const i = +b.dataset.i; if (i === idx) servir(); else centrar(i); });
  btnAnt.addEventListener('click', () => centrar(Math.max(0, idx - 1)));
  btnSig.addEventListener('click', () => centrar(Math.min(lis.length - 1, idx + 1)));
  pista.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const i = clamp(idx + (e.key === 'ArrowRight' ? 1 : -1), 0, lis.length - 1); centrar(i); requestAnimationFrame(() => lis[i]?.firstElementChild.focus({ preventScroll: true })); }
  });

  function poner(lista, { idActivo = null } = {}) {
    items = lista; idx = -1; servido = -1;
    pista.innerHTML = lista.map((it, i) => `<li><button class="riel-item" type="button" data-i="${i}" tabindex="-1" aria-label="${etiqueta ? etiqueta(it) : ''}">${render(it)}</button></li>`).join('');
    lis = [...pista.children];
    const i = Math.max(0, lista.findIndex(x => x.id === idActivo));
    requestAnimationFrame(() => { centrar(i, false); dibujarBarra(); pintar(); });
  }
  function etiquetas({ grupo, ant, sig }) {
    pista.setAttribute('aria-label', grupo);
    btnAnt.setAttribute('aria-label', ant); btnSig.setAttribute('aria-label', sig);
    lis.forEach((li, i) => li.firstElementChild.setAttribute('aria-label', etiqueta ? etiqueta(items[i]) : ''));
  }
  new ResizeObserver(() => dibujarBarra()).observe(raiz);
  return { poner, ir: id => { const i = items.findIndex(x => x.id === id); if (i >= 0) centrar(i); }, servir, etiquetas, get actual() { return items[idx]; } };
}
