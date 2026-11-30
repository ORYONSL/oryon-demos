/* Guía de identidad de la plantilla Tropical: monta las hojas, la paleta, el logotipo y los efectos. */
import { monstera, palmera, platanera, emblema } from './modulos/hojas.js?v=202611261733';

const $ = s => document.querySelector(s);
const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Telón de hojas: cubren la pantalla y se apartan a los lados ---------- */
const telon = $('#telon');
const piezas = [
  ['iz', monstera({ color: '#2F7D4F' }), '-18vmax', '-10vmax', -24], ['iz', platanera({ color: '#24603D' }), '-26vmax', '30vh', 18],
  ['iz', palmera({ color: '#A7D36F' }), '-12vmax', '55vh', -8], ['de', monstera({ color: '#24603D' }), '52vw', '-14vmax', 20],
  ['de', platanera({ color: '#2F7D4F' }), '40vw', '45vh', -160], ['de', monstera({ color: '#14513C' }), '58vw', '38vh', 34],
  ['iz', monstera({ color: '#14513C' }), '8vw', '20vh', -6], ['de', palmera({ color: '#2F7D4F' }), '30vw', '-8vh', 190]
];
telon.innerHTML = piezas.map(([lado, svg, x, y, g]) => `<div class="th ${lado}" style="left:${x};top:${y};transform:rotate(${g}deg)">${svg}</div>`).join('');
function abrirTelon() {
  if (reducido) { telon.classList.add('fuera'); document.body.classList.add('listo'); return; }
  telon.classList.remove('abierto', 'fuera'); document.body.classList.remove('listo');
  void telon.offsetWidth;
  setTimeout(() => { telon.classList.add('abierto'); document.body.classList.add('listo'); }, 380);
  setTimeout(() => telon.classList.add('fuera'), 1900);
}
(document.fonts ? document.fonts.ready : Promise.resolve()).then(abrirTelon);
$('#repetir').addEventListener('click', () => { scrollTo({ top: 0, behavior: 'instant' }); abrirTelon(); });

/* ---------- Portada: marco de hojas en capas que se apartan al mover el ratón ---------- */
const portada = $('#portada');
const capas = [
  [monstera({ color: '#2F7D4F' }), 'left:-6vw;top:-8vh;width:30vw;min-width:220px', -18, 1, -1],
  [platanera({ color: '#24603D' }), 'left:-12vw;bottom:-6vh;width:44vw;min-width:300px', 14, 1.6, -1],
  [palmera({ color: '#A7D36F' }), 'right:-8vw;top:-12vh;width:40vw;min-width:280px', 196, .7, 1],
  [monstera({ color: '#14513C' }), 'right:-4vw;bottom:-14vh;width:32vw;min-width:240px', 28, 1.3, 1],
  [monstera({ color: '#24603D', tallo: false }), 'left:18vw;bottom:-22vh;width:16vw;min-width:140px', 8, .5, -1],
  [palmera({ color: '#2F7D4F' }), 'right:20vw;top:-20vh;width:22vw;min-width:160px', 160, .45, 1]
];
portada.insertAdjacentHTML('afterbegin', capas.map(([svg, pos, g]) => `<div class="capa" style="${pos};rotate:${g}deg">${svg}</div>`).join(''));
const els = [...portada.querySelectorAll('.capa')];
let mx = 0, my = 0, apertura = 0;
const pintar = () => els.forEach((el, i) => {
  const [, , , prof, lado] = capas[i];
  el.style.transform = `translate3d(${(mx * -26 * prof + lado * apertura * 140 * prof).toFixed(1)}px, ${(my * -16 * prof).toFixed(1)}px, 0)`;
});
if (!reducido) {
  portada.addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; requestAnimationFrame(pintar); });
  // Al bajar, las hojas se abren hacia los lados (solo se LEE el scroll: nada se bloquea)
  addEventListener('scroll', () => { apertura = Math.min(1, scrollY / innerHeight); requestAnimationFrame(pintar); }, { passive: true });
}
$('#emblema-portada').innerHTML = emblema({ tam: 96 });

/* ---------- Paleta ---------- */
const COLORES = [
  ['Selva', '#0F3D2E', '#F6E7C1', 'Fondos oscuros y texto. Sobre arena: 9,9 de contraste.'],
  ['Hoja', '#2F7D4F', '#FBF5E6', 'Hojas, filtros activos y detalles.'],
  ['Lima', '#A7D36F', '#0F3D2E', 'El brillo sobre lo oscuro (7,1 sobre selva).'],
  ['Arena', '#F6E7C1', '#0F3D2E', 'Fondos claros y tarjetas.'],
  ['Papaya', '#F26B3A', '#0F3D2E', 'Solo lo que se pulsa, en grande. Para texto: papaya oscura #A93B14.']
];
$('#paleta').innerHTML = COLORES.map(([n, c, t, uso]) => `<div class="color"><div class="m" style="background:${c};color:${t}">${c}</div><div class="d"><b>${n}</b>${uso}</div></div>`).join('');

/* ---------- Logotipo ---------- */
const firma = claro => `<div class="firma" style="color:${claro ? '#0F3D2E' : '#F6E7C1'}">${emblema({ claro, tam: 72 })}<div><b>Monstera</b><small>Terraza tropical · La Patacona</small></div></div>`;
$('#logos').innerHTML = `<div class="logo-caja" style="background:var(--selva)">${firma(false)}</div>
  <div class="logo-caja" style="background:var(--arena)">${firma(true)}</div>
  <div class="logo-caja" style="background:var(--crema);box-shadow:inset 0 0 0 1px var(--linea)"><div class="fila">${emblema({ tam: 120 })}${emblema({ claro: true, tam: 72 })}<img src="assets/img/favicon.svg" width="32" height="32" alt="Icono de la pestaña"></div></div>`;

/* ---------- Motivos y sombra de hojas ---------- */
$('#motivos').innerHTML = `<div class="motivo">${monstera()}<span>Monstera</span></div>
  <div class="motivo">${palmera()}<span>Palmera</span></div>
  <div class="motivo">${platanera()}<span>Platanera</span></div>
  <div class="sombras">${[[monstera({ color: '#0F3D2E' }), 'left:-30px;top:-40px;width:230px;rotate:-20deg'], [palmera({ color: '#0F3D2E' }), 'right:-50px;top:-30px;width:300px;rotate:150deg'], [platanera({ color: '#0F3D2E' }), 'left:40px;top:120px;width:260px;rotate:-30deg']].map(([s, p]) => `<div class="sh" style="${p}">${s}</div>`).join('')}<p>Sombra de hojas que se mueve con la brisa</p></div>`;
$('#demo-brisa').innerHTML = monstera({ color: '#2F7D4F' });

/* ---------- Componentes vivos: filtros, abierto/cerrado y atardecer real ---------- */
document.querySelectorAll('#chips .chip').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'))));
// Hora de Madrid ahora y horario de Monstera (martes a domingo 13:00-16:30 y 18:00-00:30; brunch sábado y domingo 9:30-13:00)
const madrid = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value])); return { dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: +p.hour * 60 + +p.minute }; };
const TRAMOS = d => d === 1 ? [] : [...(d === 0 || d === 6 ? [[570, 780]] : []), [780, 990], [1080, 1470]];
function estado() {
  const { dia, min } = madrid(), ayer = (dia + 6) % 7;
  const abierto = TRAMOS(dia).some(([a, c]) => min >= a && min < c) || TRAMOS(ayer).some(([a, c]) => c > 1440 && min < c - 1440);
  $('#estado').innerHTML = `<i style="${abierto ? '' : 'background:#C9705A;animation:none'}"></i>${abierto ? 'Abierto ahora' : 'Cerrado ahora'}`;
}
// Atardecer (fórmula de la NOAA) en La Patacona: 39,493 N · 0,326 O
function atardecer(fecha = new Date()) {
  const lat = 39.493, lon = -0.326, rad = Math.PI / 180;
  const n = Math.floor((Date.UTC(fecha.getUTCFullYear(), fecha.getUTCMonth(), fecha.getUTCDate()) - Date.UTC(fecha.getUTCFullYear(), 0, 0)) / 864e5);
  const g = 2 * Math.PI / 365 * (n - 1);
  const eq = 229.18 * (.000075 + .001868 * Math.cos(g) - .032077 * Math.sin(g) - .014615 * Math.cos(2 * g) - .040849 * Math.sin(2 * g));
  const dec = .006918 - .399912 * Math.cos(g) + .070257 * Math.sin(g) - .006758 * Math.cos(2 * g) + .000907 * Math.sin(2 * g) - .002697 * Math.cos(3 * g) + .00148 * Math.sin(3 * g);
  const ha = Math.acos(Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(dec)) - Math.tan(lat * rad) * Math.tan(dec)) / rad;
  const utcMin = 720 - 4 * (lon - ha) - eq;
  return new Date(Date.UTC(fecha.getUTCFullYear(), fecha.getUTCMonth(), fecha.getUTCDate()) + utcMin * 6e4);
}
function sunset() {
  const s = atardecer(), hhmm = s.toLocaleTimeString('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit' });
  $('#sunset-h').textContent = hhmm;
  const falta = Math.round((s - new Date()) / 6e4);
  $('#sunset-cuenta').textContent = falta > 0 ? `Faltan ${falta >= 60 ? Math.floor(falta / 60) + ' h ' : ''}${falta % 60} min` : 'Hoy ya se ha puesto: mañana, otra vez';
}
estado(); sunset(); setInterval(() => { estado(); sunset(); }, 60000);
