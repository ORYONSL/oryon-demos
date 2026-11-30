/* ============================================================================
   SISTEMA GRÁFICO DEL AZULEJO · la firma visual de Brasa Azul
   Todo es SVG (vectorial, nítido en cualquier pantalla):
   - azulejo(nombre, opciones)  → dibujo de un azulejo (SVG en texto)
   - urlAzulejo(nombre, opc.)   → el mismo dibujo listo para usarlo de fondo en CSS
   - emblema(opc.)              → el logotipo (azulejo con la llama y el mar)
   - pared(el, opc.)            → llena un elemento de azulejos (paredes, cenefas)
   - embaldosar(opc.)           → transición: los azulejos cubren o descubren la pantalla
   Todos los azulejos comparten las esquinas: al juntarlos forman círculos, como los de verdad.
   ============================================================================ */
import { NEGOCIO } from '../../config/negocio.js?v=202611241732';
const C = NEGOCIO.marca.colores;
const NS = 'http://www.w3.org/2000/svg';
let uid = 0;
const aleatorio = semilla => { let s = (Math.imul(semilla | 0, 2654435761) >>> 0) || 7; return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296; };

/* --- piezas comunes --- */
const arcosEsquina = r => `M0 ${r}A${r} ${r} 0 0 0 ${r} 0M${100 - r} 0A${r} ${r} 0 0 0 100 ${r}M100 ${100 - r}A${r} ${r} 0 0 0 ${100 - r} 100M${r} 100A${r} ${r} 0 0 0 0 ${100 - r}`;
const discosEsquina = r => `M0 0H${r}A${r} ${r} 0 0 1 0 ${r}ZM100 0V${r}A${r} ${r} 0 0 1 ${100 - r} 0ZM100 100H${100 - r}A${r} ${r} 0 0 1 100 ${100 - r}ZM0 100V${100 - r}A${r} ${r} 0 0 1 ${r} 100Z`;
const rombosBorde = (a = 8, h = 7) => `M${50 - a} 0L50 ${h}L${50 + a} 0ZM100 ${50 - a}L${100 - h} 50L100 ${50 + a}ZM${50 + a} 100L50 ${100 - h}L${50 - a} 100ZM0 ${50 + a}L${h} 50L0 ${50 - a}Z`;
const circulo = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const estrella = (cx, cy, R, r, n = 8) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = Math.PI / n * i - Math.PI / 2, q = i % 2 ? r : R; d += (i ? 'L' : 'M') + (cx + Math.cos(a) * q).toFixed(2) + ' ' + (cy + Math.sin(a) * q).toFixed(2); } return d + 'Z'; };
const LLAMA = 'M50 16C59 29 69 37 66 53C64 64 57 70 50 70C43 70 36 64 34 53C31 37 41 29 50 16Z';
const LLAMA_IN = 'M50 37C55 44 58 50 56 56C54.5 61 52 63 50 63C48 63 45.5 61 44 56C42 50 45 44 50 37Z';
const OLAS = 'M28 79q5.5-5 11 0t11 0t11 0t11 0M33 86q4.25-4 8.5 0t8.5 0t8.5 0t8.5 0';
const PETALO = 'M50 50C44 41 44 29 50 21C56 29 56 41 50 50Z';

/* --- los cinco patrones: relleno (lavado suave), tinta (color pleno) y trazo (líneas) --- */
export const PATRONES = {
  brasa: {
    nombre: { es: 'Brasa', ca: 'Brasa', en: 'Ember' },
    relleno: [LLAMA],
    tinta: [LLAMA_IN, discosEsquina(9), rombosBorde()],
    trazo: [arcosEsquina(16), arcosEsquina(24), LLAMA, OLAS]
  },
  rosa: {
    nombre: { es: 'Rosa', ca: 'Rosa', en: 'Rosette' },
    relleno: Array.from({ length: 8 }, (_, k) => ({ d: PETALO, rot: k * 45 })),
    tinta: [circulo(50, 50, 5.5), discosEsquina(12), ...Array.from({ length: 8 }, (_, k) => { const a = (k * 45 + 22.5) * Math.PI / 180; return circulo(50 + Math.sin(a) * 33, 50 - Math.cos(a) * 33, 2.3); })],
    trazo: [...Array.from({ length: 8 }, (_, k) => ({ d: PETALO, rot: k * 45 })), arcosEsquina(20)]
  },
  estrella: {
    nombre: { es: 'Estrella', ca: 'Estrella', en: 'Star' },
    relleno: [estrella(50, 50, 34, 17)],
    tinta: [circulo(50, 50, 5), discosEsquina(10), rombosBorde(7, 6)],
    trazo: [estrella(50, 50, 34, 17), circulo(50, 50, 11), estrella(50, 50, 24, 12), arcosEsquina(18)]
  },
  ola: {
    nombre: { es: 'Ola', ca: 'Ona', en: 'Wave' },
    relleno: [0, 50].map(y => `M-12.5 ${y + 25}a12.5 12.5 0 0 1 25 0a12.5 12.5 0 0 1 25 0a12.5 12.5 0 0 1 25 0a12.5 12.5 0 0 1 25 0a12.5 12.5 0 0 1 25 0V${y + 50}H-12.5Z`),
    tinta: [...[12.5, 37.5, 62.5, 87.5].flatMap(x => [circulo(x, 25, 2.2), circulo(x, 75, 2.2)]), ...[0, 25, 50, 75, 100].map(x => circulo(x, 50, 2.2))],
    trazo: [0, 25, 50, 75].map(y => { const o = (y / 25) % 2 ? 12.5 : 0; let d = `M${-25 + o} ${y + 25}`; for (let i = 0; i < 6; i++) d += 'a12.5 12.5 0 0 1 25 0'; return d; })
  },
  cuadrante: {
    nombre: { es: 'Cuadrante', ca: 'Quadrant', en: 'Quadrant' },
    relleno: ['M0 0H50A50 50 0 0 1 0 50Z', 'M100 100H50A50 50 0 0 1 100 50Z'],
    tinta: ['M100 0V12A12 12 0 0 1 88 0Z', 'M0 100V88A12 12 0 0 1 12 100Z'],
    trazo: ['M0 50A50 50 0 0 0 50 0M0 38A38 38 0 0 0 38 0M0 26A26 26 0 0 0 26 0', 'M100 50A50 50 0 0 0 50 100M100 62A38 38 0 0 0 62 100M100 74A26 26 0 0 0 74 100']
  }
};
export const NOMBRES_PATRONES = Object.keys(PATRONES);

const capa = (lista, attrs) => lista.map(p => typeof p === 'string' ? `<path d="${p}" ${attrs}/>` : `<path d="${p.d}" transform="rotate(${p.rot} 50 50)" ${attrs}/>`).join('');

/* Dibujo de un azulejo. Opciones:
   tinta, fondo · lavado (0–1, intensidad del relleno suave) · mano (trazo irregular de pintura a mano)
   vidriado (brillo de cerámica) · craquelado (grietas finas) · marco · semilla (varía la mano y las grietas) · grosor */
export function azulejo(nombre = NEGOCIO.marca.azulejo, o = {}) {
  const { tinta = C.azulejo, fondo = C.cal, lavado = .16, mano = true, vidriado = true, craquelado = true, marco = false, semilla = 1, grosor = 2.2 } = o;
  const P = PATRONES[nombre] || PATRONES.brasa, id = `az${++uid}s${semilla}`, r = aleatorio(semilla);
  let grietas = '';
  if (craquelado) for (let k = 0; k < 6; k++) {
    let x = r() * 100, y = r() * 100, d = `M${x.toFixed(1)} ${y.toFixed(1)}`;
    for (let s = 0; s < 4; s++) { x += (r() - .5) * 26; y += (r() - .5) * 26; d += `L${x.toFixed(1)} ${y.toFixed(1)}`; }
    grietas += `<path d="${d}" fill="none" stroke="${tinta}" stroke-opacity=".09" stroke-width=".45"/>`;
  }
  const dibujo = capa(P.relleno || [], `fill="${tinta}" fill-opacity="${lavado}"`)
    + capa(P.tinta || [], `fill="${tinta}"`)
    + capa(P.trazo || [], `fill="none" stroke="${tinta}" stroke-width="${grosor}" stroke-linecap="round" stroke-linejoin="round"`);
  return `<svg xmlns="${NS}" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><defs>`
    + `<clipPath id="${id}c"><rect width="100" height="100"/></clipPath>`
    + (mano ? `<filter id="${id}m" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="${semilla % 97}"/><feDisplacementMap in="SourceGraphic" scale="1.6"/></filter>` : '')
    + (vidriado ? `<radialGradient id="${id}g" cx=".26" cy=".2" r=".95"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".42" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>` : '')
    + `</defs><rect width="100" height="100" fill="${fondo}"/><g clip-path="url(#${id}c)"><g${mano ? ` filter="url(#${id}m)"` : ''}>${dibujo}</g>${grietas}</g>`
    + (vidriado ? `<rect width="100" height="100" fill="url(#${id}g)"/>` : '')
    + (marco ? `<rect x=".8" y=".8" width="98.4" height="98.4" fill="none" stroke="${tinta}" stroke-opacity=".28" stroke-width="1"/>` : '')
    + `</svg>`;
}
export const urlAzulejo = (nombre, o) => `url("data:image/svg+xml,${encodeURIComponent(azulejo(nombre, o))}")`;

/* Emblema (logotipo): azulejo de bordes suaves con la llama (brasa) sobre el mar (azul).
   trazar:true añade pathLength para animar el dibujo del trazo. */
export function emblema({ tinta = C.azulejo, fondo = C.cal, acento = C.terracota, trazar = false, titulo = NEGOCIO.nombre } = {}) {
  const pl = trazar ? ' pathLength="1" class="tr"' : '';
  return `<svg xmlns="${NS}" viewBox="0 0 100 100" role="img" aria-label="${titulo}"><title>${titulo}</title>`
    + `<rect x="3" y="3" width="94" height="94" rx="13" fill="${fondo}"/>`
    + `<rect x="3" y="3" width="94" height="94" rx="13" fill="none" stroke="${tinta}" stroke-width="3.2"${pl}/>`
    + `<rect x="10" y="10" width="80" height="80" rx="7" fill="none" stroke="${tinta}" stroke-opacity=".45" stroke-width="1.3"${pl}/>`
    + `<g transform="translate(10 10) scale(.8)">`
    + `<path d="${discosEsquina(9)}" fill="${tinta}" class="rl"/>`
    + `<path d="${arcosEsquina(17)}" fill="none" stroke="${tinta}" stroke-width="2.6" stroke-linecap="round"${pl}/>`
    + `<path d="${LLAMA}" fill="${acento}" fill-opacity=".18" class="rl"/>`
    + `<path d="${LLAMA}" fill="none" stroke="${acento}" stroke-width="3" stroke-linejoin="round"${pl}/>`
    + `<path d="${LLAMA_IN}" fill="${acento}" class="rl"/>`
    + `<path d="${OLAS}" fill="none" stroke="${tinta}" stroke-width="2.8" stroke-linecap="round"${pl}/>`
    + `</g></svg>`;
}

/* Variables CSS con los patrones (para fondos y marcos en las hojas de estilo) */
export function registrarPatrones() {
  const r = document.documentElement.style;
  r.setProperty('--patron-brasa', urlAzulejo('brasa', { semilla: 3 }));
  r.setProperty('--patron-rosa', urlAzulejo('rosa', { semilla: 5 }));
  r.setProperty('--patron-estrella', urlAzulejo('estrella', { semilla: 8 }));
  r.setProperty('--patron-ola', urlAzulejo('ola', { semilla: 2 }));
  r.setProperty('--patron-cuadrante', urlAzulejo('cuadrante', { semilla: 4 }));
  r.setProperty('--patron-claro', urlAzulejo('brasa', { tinta: C.azulejo, lavado: .08, grosor: 1.6, semilla: 9, craquelado: false }));
  r.setProperty('--patron-noche', urlAzulejo('estrella', { tinta: C.cal, fondo: C.cobalto, lavado: .07, grosor: 1.4, vidriado: false, craquelado: false, semilla: 6 }));
  r.setProperty('--patron-terracota', urlAzulejo('rosa', { tinta: C.terracota, lavado: .14, semilla: 7 }));
}

/* Pared de azulejos: llena «el» con una rejilla. mezcla:true alterna patrones; giro:true gira cuadrantes. */
export function pared(el, { patrones = [NEGOCIO.marca.azulejo], cols = 6, filas = 2, tam = null, opciones = {}, giro = false } = {}) {
  el.innerHTML = '';
  el.style.setProperty('--cols', cols);
  const piezas = [];
  for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) {
    const i = f * cols + c, nombre = patrones[i % patrones.length];
    const p = document.createElement('div');
    p.className = 'pieza';
    p.style.backgroundImage = urlAzulejo(nombre, { semilla: (i % 5) + 1, ...opciones });
    if (giro) p.style.transform = `rotate(${((f + c) % 4) * 90}deg)`;
    if (tam) { p.style.width = tam; p.style.height = tam; }
    el.appendChild(p); piezas.push(p);
  }
  return piezas;
}

/* Transición de azulejos a pantalla completa.
   modo 'salir': empiezan cubriendo y se dan la vuelta hasta desaparecer (revela lo de debajo).
   modo 'entrar': aparecen dándose la vuelta hasta cubrir; luego alMedio(); luego salen. */
export function embaldosar({ modo = 'salir', desde = 'center', patron = 'brasa', fondo = C.cal, tinta = C.azulejo, duracion = 1, alMedio, alFinal, contenedor = document.body } = {}) {
  const G = window.gsap, reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const capaEl = document.createElement('div');
  capaEl.className = 'embaldosado'; capaEl.setAttribute('aria-hidden', 'true');
  const w = innerWidth, h = innerHeight, lado = w < 700 ? 74 : 104, cols = Math.ceil(w / lado), filas = Math.ceil(h / lado);
  capaEl.style.gridTemplateColumns = `repeat(${cols}, ${lado}px)`;
  const fondoUrl = urlAzulejo(patron, { fondo, tinta, semilla: 2, lavado: .12 });
  const piezas = [];
  for (let i = 0; i < cols * filas; i++) { const p = document.createElement('i'); p.style.width = p.style.height = lado + 'px'; p.style.backgroundImage = fondoUrl; capaEl.appendChild(p); piezas.push(p); }
  contenedor.appendChild(capaEl);
  const fin = () => { capaEl.remove(); alFinal && alFinal(); };
  if (!G || reducido) { if (modo === 'entrar' && alMedio) alMedio(); G ? G.to(capaEl, { opacity: 0, duration: .3, onComplete: fin }) : fin(); return capaEl; }
  const rejilla = [filas, cols], salir = (t) => t.to(piezas, { rotationY: 90, scale: .7, opacity: 0, duration: duracion * .55, ease: 'power2.in', stagger: { grid: rejilla, from: desde, amount: duracion * .55 } });
  const tl = G.timeline({ onComplete: fin });
  if (modo === 'entrar') {
    tl.from(piezas, { rotationY: -90, scale: .7, opacity: 0, duration: duracion * .5, ease: 'power2.out', stagger: { grid: rejilla, from: desde, amount: duracion * .5 } });
    tl.add(() => alMedio && alMedio());
    salir(tl.to({}, { duration: .12 }));
  } else salir(tl);
  return capaEl;
}
