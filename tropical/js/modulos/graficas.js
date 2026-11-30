/* ============================================================================
   GRÁFICAS · componentes reutilizables (SVG y HTML) para el panel del dueño.
   Siguen la guía de visualización de datos:
   - barras finas (24 px como mucho) con la punta redondeada y la base recta; líneas de 2 px;
     el punto final con un aro del color del fondo; área con un velo del 10 %;
   - rejilla y ejes en líneas finas y discretas; etiquetas solo donde aportan (el máximo, el último);
   - el texto nunca lleva el color de la serie (los colores salen de los tokens --serie-*);
   - cada gráfica tiene su TABLA equivalente (botón «Tabla») y muestra los valores al pasar el ratón,
     al tocar o al moverse con las flechas del teclado.
   Estructura que esperan: <figure class="gf"> con .gf-lienzo, .gf-tabla y un botón .gf-ver.
   ============================================================================ */
import { locale } from '../nucleo/i18n.js?v=202611261733';

const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, padre) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (padre) padre.appendChild(e); return e; };
const texto = (padre, x, y, s, attrs = {}) => { const e = el('text', { x, y, ...attrs }, padre); e.textContent = s; return e; };
export const nf = (n, dec = 0) => new Intl.NumberFormat(locale(), { maximumFractionDigits: dec, minimumFractionDigits: dec }).format(n);

// Escala «redonda» para el eje: 0, 50, 100, 150…
export function escala(maximo, tope = null) {
  if (tope) return { max: tope, paso: tope / 4 };
  const crudo = Math.max(1, maximo) / 4, pot = 10 ** Math.floor(Math.log10(crudo)), n = crudo / pot;
  const paso = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * pot;
  return { max: Math.ceil(maximo / paso) * paso || paso, paso };
}
// Barra con la punta redondeada (4 px) y la base recta
const barra = (x, y, w, h, r = 4) => { r = Math.max(0, Math.min(r, w / 2, h)); return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`; };

// ---- Tooltip y tabla (comunes) ----
function tooltip(lienzo) {
  let tip = lienzo.querySelector('.gf-tip');
  if (!tip) { tip = document.createElement('div'); tip.className = 'gf-tip'; tip.setAttribute('aria-hidden', 'true'); lienzo.appendChild(tip); }
  return {
    mostrar(x, y, valor, etiqueta) {
      tip.replaceChildren();
      const b = document.createElement('b'); b.textContent = valor;
      const s = document.createElement('span'); s.textContent = etiqueta;
      tip.append(b, s);
      tip.classList.add('on');
      const w = tip.offsetWidth, W = lienzo.clientWidth;
      tip.style.left = `${Math.max(0, Math.min(W - w, x - w / 2))}px`;
      tip.style.top = `${Math.max(0, y - tip.offsetHeight - 10)}px`;
    },
    ocultar() { tip.classList.remove('on'); }
  };
}
// Tabla equivalente (lo que se lee con un lector de pantalla o sin ver la gráfica)
function tabla(fig, { titulo, columnas, filas }) {
  const caja = fig.querySelector('.gf-tabla'); if (!caja) return;
  const t = document.createElement('table'); t.className = 'gf-t';
  const cap = document.createElement('caption'); cap.className = 'sr'; cap.textContent = titulo; t.appendChild(cap);
  const th = t.createTHead().insertRow();
  columnas.forEach((c, i) => { const x = document.createElement('th'); x.scope = 'col'; x.textContent = c; if (i) x.className = 'num'; th.appendChild(x); });
  const tb = t.createTBody();
  filas.forEach(f => { const r = tb.insertRow(); f.forEach((c, i) => { const x = r.insertCell(); x.textContent = c; if (i) x.className = 'num'; }); });
  caja.replaceChildren(t);
  const boton = fig.querySelector('.gf-ver'), lienzo = fig.querySelector('.gf-lienzo');
  if (boton && !boton.__gf) {
    boton.__gf = true;
    boton.addEventListener('click', () => {
      const ver = boton.getAttribute('aria-pressed') !== 'true';
      boton.setAttribute('aria-pressed', String(ver));
      caja.hidden = !ver; lienzo.hidden = ver;
    });
  }
}
// Vuelve a dibujar cuando cambia el ancho (solo el ancho: así no hay bucles)
function alCambiarAncho(lienzo, pintar) {
  let ancho = 0;
  const ro = new ResizeObserver(() => { const w = Math.round(lienzo.clientWidth); if (w && w !== ancho) { ancho = w; pintar(w); } });
  ro.observe(lienzo);
  return () => ro.disconnect();
}

/* ---------- COLUMNAS (una serie) ----------
   datos: [{ etiqueta, valor, texto (para el tooltip), destacar? }] · { hueco: true } separa grupos · grupo: 'Comida' encabeza uno */
export function columnas(fig, { datos, tope = null, formato = v => nf(v), formatoEje = formato, alto = 210, tabla: t, etiquetaMax = true, nombre = '' }) {
  const lienzo = fig.querySelector('.gf-lienzo');
  lienzo.replaceChildren();
  const tip = tooltip(lienzo);
  const reales = datos.filter(d => !d.hueco);
  const esc = escala(Math.max(...reales.map(d => d.valor), 0), tope);
  let activo = -1;
  const pintar = W => {
    lienzo.querySelector('svg')?.remove();
    const m = { t: 28, r: 6, b: 30, l: 38 }, pw = W - m.l - m.r, ph = alto - m.t - m.b;
    const n = datos.length, banda = pw / n, ancho = Math.min(24, Math.max(6, banda * .62));
    const y = v => m.t + ph - (v / esc.max) * ph;
    const svg = el('svg', { width: W, height: alto, viewBox: `0 0 ${W} ${alto}`, class: 'gf-svg', role: 'group', 'aria-label': nombre });
    lienzo.prepend(svg);
    // Rejilla y eje
    const rej = el('g', { class: 'gf-rejilla', 'aria-hidden': 'true' }, svg);
    for (let v = 0; v <= esc.max + 1e-9; v += esc.paso) {
      el('line', { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v), class: v === 0 ? 'gf-base' : '' }, rej);
      texto(rej, m.l - 8, y(v) + 4, formatoEje(v), { class: 'gf-eje-y', 'text-anchor': 'end' });
    }
    // Etiquetas del eje x: si no caben todas, una sí y otra no
    const cada = banda < 36 ? 2 : 1;
    const marcas = el('g', { class: 'gf-marcas' }, svg);
    let vistos = 0, maxI = -1, maxV = -Infinity;
    datos.forEach((d, i) => { if (!d.hueco && d.valor > maxV) { maxV = d.valor; maxI = i; } });
    datos.forEach((d, i) => {
      const cx = m.l + banda * i + banda / 2;
      if (d.grupo) texto(svg, m.l + banda * i + 2, 12, d.grupo, { class: 'gf-grupo', 'aria-hidden': 'true' });
      if (d.hueco) return;
      if (vistos++ % cada === 0) texto(svg, cx, alto - 10, d.etiqueta, { class: 'gf-eje-x', 'text-anchor': 'middle', 'aria-hidden': 'true' });
      const h = Math.max(0, m.t + ph - y(d.valor));
      const p = el('path', { d: h > 0 ? barra(cx - ancho / 2, y(d.valor), ancho, h) : '', class: `gf-barra${d.destacar ? ' destacada' : ''}`, 'data-i': i }, marcas);
      if (etiquetaMax && i === maxI && maxV > 0) texto(svg, cx, y(d.valor) - 7, formato(d.valor), { class: 'gf-dato', 'text-anchor': 'middle', 'aria-hidden': 'true' });
      // Zona sensible: toda la banda (más ancha que la barra), con su texto para el lector de pantalla
      const hit = el('rect', { x: m.l + banda * i, y: m.t, width: banda, height: ph, class: 'gf-hit', tabindex: -1, role: 'img', 'aria-label': `${d.etiqueta}: ${d.texto || formato(d.valor)}`, 'data-i': i }, svg);
      const ver = () => { activo = i; marcas.querySelectorAll('.gf-barra').forEach(b => b.classList.toggle('activa', +b.dataset.i === i)); tip.mostrar(cx, y(d.valor), formato(d.valor), d.texto ? `${d.etiqueta} · ${d.texto}` : d.etiqueta); };
      hit.addEventListener('pointerenter', ver); hit.addEventListener('focus', ver);
      hit.addEventListener('click', ver);
    });
    // Teclado: una sola parada de tabulador; las flechas recorren las barras
    const hits = [...svg.querySelectorAll('.gf-hit')];
    if (hits.length) hits[Math.max(0, hits.findIndex(h => +h.dataset.i === activo))].setAttribute('tabindex', '0');
    svg.addEventListener('keydown', e => {
      const k = hits.indexOf(document.activeElement); if (k < 0) return;
      const sig = e.key === 'ArrowRight' ? k + 1 : e.key === 'ArrowLeft' ? k - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? hits.length - 1 : null;
      if (sig == null) return; e.preventDefault();
      const j = Math.max(0, Math.min(hits.length - 1, sig));
      hits.forEach(h => h.setAttribute('tabindex', '-1')); hits[j].setAttribute('tabindex', '0'); hits[j].focus();
    });
    svg.addEventListener('pointerleave', () => { tip.ocultar(); marcas.querySelectorAll('.activa').forEach(b => b.classList.remove('activa')); });
    svg.addEventListener('focusout', e => { if (!svg.contains(e.relatedTarget)) { tip.ocultar(); marcas.querySelectorAll('.activa').forEach(b => b.classList.remove('activa')); } });
  };
  if (t) tabla(fig, t);
  return alCambiarAncho(lienzo, pintar);
}

/* ---------- LÍNEA CON ÁREA (una serie en el tiempo) ----------
   puntos: [{ etiqueta (tooltip), corta (eje), valor }] · la cruz sigue al ratón y salta al punto más cercano */
export function linea(fig, { puntos, formato = v => nf(v), alto = 220, tabla: t, nombre = '', textoUltimo = '' }) {
  const lienzo = fig.querySelector('.gf-lienzo');
  lienzo.replaceChildren();
  const tip = tooltip(lienzo);
  const esc = escala(Math.max(...puntos.map(p => p.valor), 0));
  let activo = puntos.length - 1;
  const pintar = W => {
    lienzo.querySelector('svg')?.remove();
    const m = { t: 18, r: 46, b: 30, l: 40 }, pw = W - m.l - m.r, ph = alto - m.t - m.b;
    const x = i => m.l + (puntos.length < 2 ? pw / 2 : (i / (puntos.length - 1)) * pw), y = v => m.t + ph - (v / esc.max) * ph;
    const svg = el('svg', { width: W, height: alto, viewBox: `0 0 ${W} ${alto}`, class: 'gf-svg', role: 'img', 'aria-label': nombre });
    lienzo.prepend(svg);
    const rej = el('g', { class: 'gf-rejilla', 'aria-hidden': 'true' }, svg);
    for (let v = 0; v <= esc.max + 1e-9; v += esc.paso) {
      el('line', { x1: m.l, x2: W - m.r + 8, y1: y(v), y2: y(v), class: v === 0 ? 'gf-base' : '' }, rej);
      texto(rej, m.l - 8, y(v) + 4, formato(v), { class: 'gf-eje-y', 'text-anchor': 'end' });
    }
    const cada = Math.max(1, Math.ceil(puntos.length / Math.max(2, Math.floor(pw / 74))));
    puntos.forEach((p, i) => { if ((puntos.length - 1 - i) % cada === 0) texto(svg, x(i), alto - 10, p.corta, { class: 'gf-eje-x', 'text-anchor': 'middle', 'aria-hidden': 'true' }); });
    const d = puntos.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p.valor)}`).join('');
    el('path', { d: `${d}L${x(puntos.length - 1)},${y(0)}L${x(0)},${y(0)}Z`, class: 'gf-area', 'aria-hidden': 'true' }, svg);
    el('path', { d, class: 'gf-linea', 'aria-hidden': 'true' }, svg);
    // Último punto, con su valor al lado
    const u = puntos.length - 1;
    el('circle', { cx: x(u), cy: y(puntos[u].valor), r: 4, class: 'gf-punto', 'aria-hidden': 'true' }, svg);
    texto(svg, x(u) + 9, y(puntos[u].valor) + 4, formato(puntos[u].valor), { class: 'gf-dato', 'aria-hidden': 'true' });
    if (textoUltimo) texto(svg, x(u) + 9, y(puntos[u].valor) + 18, textoUltimo, { class: 'gf-dato-sub', 'aria-hidden': 'true' });
    // Cruz que salta al punto más cercano
    const cruz = el('line', { y1: m.t, y2: m.t + ph, class: 'gf-cruz', 'aria-hidden': 'true' }, svg);
    const marca = el('circle', { r: 4, class: 'gf-punto gf-marca', 'aria-hidden': 'true' }, svg);
    const zona = el('rect', { x: m.l - 10, y: 0, width: pw + 20, height: alto, class: 'gf-hit', tabindex: 0, role: 'img', 'aria-label': nombre }, svg);
    const ver = i => {
      activo = i; const p = puntos[i];
      cruz.setAttribute('x1', x(i)); cruz.setAttribute('x2', x(i)); cruz.classList.add('on');
      marca.setAttribute('cx', x(i)); marca.setAttribute('cy', y(p.valor)); marca.classList.add('on');
      tip.mostrar(x(i), y(p.valor), formato(p.valor), p.etiqueta);
      zona.setAttribute('aria-label', `${p.etiqueta}: ${formato(p.valor)}`);
    };
    const ocultar = () => { cruz.classList.remove('on'); marca.classList.remove('on'); tip.ocultar(); zona.setAttribute('aria-label', nombre); };
    zona.addEventListener('pointermove', e => { const r = svg.getBoundingClientRect(), px = e.clientX - r.left; let mejor = 0; puntos.forEach((_, i) => { if (Math.abs(x(i) - px) < Math.abs(x(mejor) - px)) mejor = i; }); ver(mejor); });
    zona.addEventListener('pointerleave', ocultar);
    zona.addEventListener('focus', () => ver(activo));
    zona.addEventListener('blur', ocultar);
    zona.addEventListener('keydown', e => {
      const sig = e.key === 'ArrowRight' ? activo + 1 : e.key === 'ArrowLeft' ? activo - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? puntos.length - 1 : null;
      if (sig == null) return; e.preventDefault(); ver(Math.max(0, Math.min(puntos.length - 1, sig)));
    });
  };
  if (t) tabla(fig, t);
  return alCambiarAncho(lienzo, pintar);
}

/* ---------- BARRA SEGMENTADA ALTA (un todo repartido en partes, ≤ 6) ----------
   partes: [{ nombre, valor, color }] · cada parte imprime su porcentaje si cabe; la leyenda nombra las partes */
export function segmentos(fig, { partes, formato = v => nf(v), tabla: t, nombre = '' }) {
  const lienzo = fig.querySelector('.gf-lienzo');
  lienzo.replaceChildren();
  const tip = tooltip(lienzo);
  const total = partes.reduce((a, p) => a + p.valor, 0) || 1;
  const pct = v => Math.round(v / total * 100);
  const barraEl = document.createElement('div'); barraEl.className = 'gf-seg'; barraEl.setAttribute('role', 'img');
  barraEl.setAttribute('aria-label', `${nombre}: ${partes.map(p => `${p.nombre} ${pct(p.valor)} %`).join(', ')}`);
  const leyenda = document.createElement('ul'); leyenda.className = 'gf-leyenda';
  partes.forEach(p => {
    if (!p.valor) return;
    const b = document.createElement('div'); b.className = 'gf-seg-p'; b.style.flexGrow = p.valor; b.style.background = p.color; b.tabIndex = 0;
    const s = document.createElement('span'); s.textContent = `${pct(p.valor)} %`; b.appendChild(s);
    const ver = () => { const r = b.getBoundingClientRect(), R = lienzo.getBoundingClientRect(); tip.mostrar(r.left - R.left + r.width / 2, r.top - R.top, `${pct(p.valor)} %`, `${p.nombre} · ${formato(p.valor)}`); };
    b.addEventListener('pointerenter', ver); b.addEventListener('focus', ver); b.addEventListener('click', ver);
    b.addEventListener('pointerleave', () => tip.ocultar()); b.addEventListener('blur', () => tip.ocultar());
    barraEl.appendChild(b);
    const li = document.createElement('li'); const i = document.createElement('i'); i.style.background = p.color;
    const n = document.createElement('span'); n.textContent = p.nombre; li.append(i, n); leyenda.appendChild(li);
  });
  lienzo.prepend(barraEl, leyenda);
  // Si el porcentaje no cabe dentro de su parte, no se pinta (sigue en el tooltip, la tabla y la leyenda)
  const ajustar = () => [...barraEl.children].forEach((b, k) => {
    const s = b.firstElementChild, cabe = s.scrollWidth + 16 <= b.clientWidth;
    b.classList.toggle('sin-etq', !cabe);
    const li = leyenda.children[k], extra = li.querySelector('small');
    if (!cabe && !extra) { const x = document.createElement('small'); x.textContent = s.textContent; li.appendChild(x); }
    if (cabe && extra) extra.remove();
  });
  if (t) tabla(fig, t);
  return alCambiarAncho(lienzo, ajustar);
}

/* ---------- MINIGRÁFICA (para las tarjetas de datos) ----------
   En gris suave; el último punto, en el color de la serie. Es decorativa: el dato va escrito al lado. */
export function chispa(valores, { ancho = 112, alto = 34 } = {}) {
  if (!valores.length) return '';
  const max = Math.max(...valores), min = Math.min(...valores), r = max - min || 1, p = 4;
  const x = i => p + (i / Math.max(1, valores.length - 1)) * (ancho - p * 2), y = v => alto - p - ((v - min) / r) * (alto - p * 2);
  const d = valores.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  const u = valores.length - 1;
  return `<svg class="gf-chispa" width="${ancho}" height="${alto}" viewBox="0 0 ${ancho} ${alto}" aria-hidden="true"><path d="${d}"/><circle cx="${x(u).toFixed(1)}" cy="${y(valores[u]).toFixed(1)}" r="3.5"/></svg>`;
}

/* ---------- MEDIDOR (un valor frente a su máximo) ---------- */
export const medidor = (valor, max, etiqueta) =>
  `<span class="gf-medidor" role="meter" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${valor}" aria-label="${etiqueta}"><i style="--v:${Math.max(0, Math.min(1, valor / max))}"></i></span>`;
