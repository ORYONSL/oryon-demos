/* Guía de identidad: construye las muestras a partir del mismo sistema que usa la web. */
import { NEGOCIO } from '../config/negocio.js?v=202611241732';
import { aplicarTema, contraste } from './nucleo/tema.js?v=202611241732';
import { aplicar, cambiar, idiomaActual, t, locale } from './nucleo/i18n.js?v=202611241732';
import { iniciarScroll, revelar, iniciarCursor, enlacesInternos, reducido } from './nucleo/movimiento.js?v=202611241732';
import { $, $$, atardecer } from './nucleo/util.js?v=202611241732';
import { registrarPatrones, emblema, azulejo, pared, embaldosar, PATRONES, NOMBRES_PATRONES } from './modulos/azulejo.js?v=202611241732';
import { icono, NOMBRES_ICONOS } from './modulos/iconos.js?v=202611241732';
import { textoEstado } from './modulos/navegacion.js?v=202611241732';

const C = NEGOCIO.marca.colores;
aplicarTema(); registrarPatrones(); iniciarScroll();

// Emblemas
$('#cabEmb').innerHTML = emblema();
$('#embGrande').innerHTML = emblema();
$('#embResp').innerHTML = emblema();
$('#icoAzulejo').innerHTML = icono('menu');
$('#icoBrasa').innerHTML = icono('llama');
$('#icoSobremesa').innerHTML = icono('reloj');
$$('.ico-f').forEach(e => e.outerHTML = icono('flecha'));
$$('.ico-tel').forEach(e => e.outerHTML = icono('telefono'));
$$('.ico-vino').forEach(e => e.outerHTML = icono('vino'));
$('#menos').innerHTML = icono('menos'); $('#mas').innerHTML = icono('mas');
$('#estrellas').innerHTML = Array(5).fill(icono('estrella')).join('');

// 02 · Logotipo en cuatro fondos
const claro = { tinta: C.cal, fondo: C.cobalto, acento: '#F2B48F' };
$('#logos').innerHTML = `
  <div class="logo-caja" style="background:var(--cal);box-shadow:0 0 0 1px var(--linea)"><div class="logo-h"><span class="emb">${emblema()}</span><span><b>${NEGOCIO.nombre}</b><small data-t="kicker"></small></span></div><small>Horizontal · sobre cal</small></div>
  <div class="logo-caja" style="background:var(--crema)"><div class="logo-v"><span class="emb">${emblema()}</span><b>${NEGOCIO.nombre}</b><small data-t="kicker"></small></div><small>Vertical · sobre crema</small></div>
  <div class="logo-caja" style="background:var(--cobalto);color:var(--cal)"><div class="logo-h"><span class="emb">${emblema(claro)}</span><span><b>${NEGOCIO.nombre}</b><small data-t="kicker"></small></span></div><small>Versión clara · sobre cobalto</small></div>
  <div class="logo-caja" style="background:var(--patron-brasa) center/120px"><div style="width:150px;filter:drop-shadow(0 20px 30px rgba(14,35,64,.35))">${emblema()}</div><small style="background:var(--cal);padding:3px 8px;border-radius:99px;opacity:1">Emblema · sobre su propio azulejo</small></div>`;

// 03 · Color y contraste
const USOS = { azulejo: ['Azul azulejo', 'Marca, enlaces y botones principales.'], cobalto: ['Cobalto profundo', 'Texto y fondos de noche.'], crema: ['Crema', 'Tarjetas y superficies.'], terracota: ['Terracota', 'Acentos, precios y la brasa.'], madera: ['Madera', 'Detalles cálidos y luz.'], cal: ['Blanco cal', 'El fondo: manda en la página.'] };
const rgb = h => { const n = parseInt(h.slice(1), 16); return `${n >> 16}, ${(n >> 8) & 255}, ${n & 255}`; };
$('#colores').innerHTML = Object.entries(C).map(([k, v]) => `<div class="color rv"><div class="m" style="background:${v}"><span style="color:${contraste(v, C.cal) > 3 ? C.cal : C.cobalto}">${v}</span></div><div class="d"><b>${USOS[k][0]}</b><code>${v.toUpperCase()} · RGB ${rgb(v)}</code><p>${USOS[k][1]}</p></div></div>`).join('');
const PARES = [['cobalto', 'cal'], ['azulejo', 'cal'], ['cal', 'azulejo'], ['cobalto', 'crema'], ['cal', 'cobalto'], ['#9C4E2E', 'cal'], ['terracota', 'cal'], ['#F2B48F', 'cobalto']];
$('#contrastes').innerHTML = PARES.map(([a, b]) => { const ca = C[a] || a, cb = C[b] || b, r = contraste(ca, cb), ok = r >= 4.5, grande = r >= 3;
  const nombre = x => USOS[x] ? USOS[x][0] : x === '#9C4E2E' ? 'Terracota oscura' : 'Terracota clara';
  return `<div class="contraste" style="background:${cb};color:${ca}"><span>${nombre(a)} sobre ${nombre(b).toLowerCase()}</span><small class="${ok ? '' : 'bajo'}">${r.toFixed(1)}:1 · ${ok ? 'AA' : grande ? 'AA grande' : 'no'}</small></div>`; }).join('');

// 05 · Azulejos
$('#patrones').innerHTML = NOMBRES_PATRONES.map((n, i) => `<div class="patron"><div class="t">${azulejo(n, { semilla: i + 2 })}</div><span class="nombre-p" data-n="${n}"></span></div>`).join('');
const nombresPatron = () => $$('.nombre-p').forEach(el => el.textContent = PATRONES[el.dataset.n].nombre[idiomaActual()]);
nombresPatron();
const gp = $('#gPared');
const colsPared = innerWidth < 700 ? 5 : 10;
pared(gp, { patrones: ['brasa', 'rosa', 'brasa', 'estrella', 'brasa', 'rosa', 'estrella', 'brasa', 'rosa', 'brasa'], cols: colsPared, filas: 3 });
$('#coloridos').innerHTML = [
  ['brasa', {}, 'Azul sobre cal (principal)'], ['estrella', { tinta: C.cal, fondo: C.cobalto, lavado: .1 }, 'Cal sobre cobalto (noche)'],
  ['rosa', { tinta: C.terracota, lavado: .14 }, 'Terracota sobre cal (brasa)'], ['ola', { tinta: C.madera, fondo: C.crema, lavado: .12 }, 'Madera sobre crema (detalle)']
].map(([n, o, txt], i) => `<div class="colorido"><div class="t">${azulejo(n, { semilla: i + 11, ...o })}</div><span>${txt}</span></div>`).join('');
$('#verEmbaldosado').addEventListener('click', () => embaldosar({ modo: 'entrar', duracion: 1.1 }));

// 06 · Iconos
$('#listaIconos').innerHTML = NOMBRES_ICONOS.map(n => `<div class="icono-c">${icono(n)}<span>${n}</span></div>`).join('');

// 07 · Componentes
const aviso = msg => { const a = $('#aviso'); a.textContent = msg; a.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('on'), 2400); };
$$('[data-ejemplo]').forEach(b => b.addEventListener('click', () => aviso(t('t_ejemplo'))));
const FILTROS = [['a_gluten', 'gluten'], ['a_lactosa', 'lactosa'], ['a_vegetariano', 'vegetal'], ['a_moluscos', 'moluscos'], ['a_huevo', 'huevo']];
$('#filtros').innerHTML = FILTROS.map(([k, ic], i) => `<button class="chip" type="button" aria-pressed="${i === 0}">${icono(ic)}<span data-t="${k}"></span></button>`).join('');
$('#filtros').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
$('#etiquetas').innerHTML = `<span class="etq">${icono('personas')}<span data-t="c_compartir"></span></span><span class="etq terracota">${icono('llama')}<span>Brasa</span></span><span class="etq">${icono('gluten')}<span data-t="a_gluten"></span></span><span class="etq obra" data-t="fase"></span>`;
$('#fichaEtq').innerHTML = `<span class="etq">${icono('personas')}<span data-t="c_compartir"></span></span><span class="etq">${icono('gluten')}<span data-t="a_gluten"></span></span><span class="etq terracota">${icono('moluscos')}<span data-t="a_moluscos"></span></span>`;
// Días (los próximos 7, con el lunes cerrado) y horas con sus estados
const pintarDias = () => {
  const hoy = new Date();
  if ($('#dias').dataset.sel == null) { for (let i = 1; i < 10; i++) { const d = new Date(hoy); d.setDate(hoy.getDate() + i); if ((NEGOCIO.horario[d.getDay()] || []).length) { $('#dias').dataset.sel = String(i); break; } } }
  const sel = $('#dias').dataset.sel;
  $('#dias').innerHTML = Array.from({ length: 10 }, (_, i) => { const d = new Date(hoy); d.setDate(hoy.getDate() + i); const cerrado = !(NEGOCIO.horario[d.getDay()] || []).length;
    return `<button type="button" class="dia" data-i="${i}" aria-pressed="${String(i) === sel}" ${cerrado ? 'disabled' : ''}><small>${d.toLocaleDateString(locale(), { weekday: 'short' }).replace('.', '')}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString(locale(), { month: 'short' }).replace('.', '')}</small></button>`; }).join('');
};
$('#dias').addEventListener('click', e => { const b = e.target.closest('.dia'); if (!b || b.disabled) return; $('#dias').dataset.sel = b.dataset.i; pintarDias(); });
const { lat, lon, zona } = NEGOCIO.ubicacion;
const pintarHoras = () => {
  const sol = atardecer(lat, lon, zona), [sh] = sol.split(':').map(Number);
  const HORAS = [['13:30', 'h_libre'], ['14:00', 'h_pocas'], ['14:30', 'h_completo'], ['15:00', 'h_libre'], ['20:00', 'h_libre'], ['20:30', 'h_pocas'], ['21:00', 'h_libre'], ['21:30', 'h_completo']];
  const sel = $('#horas').dataset.sel || '21:00';
  const conSol = [[`${String(sh).padStart(2, '0')}:30`, 'h_atardecer'], ...HORAS].sort((a, b) => a[0].localeCompare(b[0])).slice(0, 8);
  $('#horas').innerHTML = conSol.map(([h, k]) => `<button type="button" class="hora ${k === 'h_pocas' ? 'pocas' : ''} ${k === 'h_atardecer' ? 'atardecer' : ''}" data-h="${h}" aria-pressed="${h === sel}" ${k === 'h_completo' ? 'disabled' : ''}>${h}<small>${t(k)}</small></button>`).join('');
};
$('#horas').addEventListener('click', e => { const b = e.target.closest('.hora'); if (!b || b.disabled) return; $('#horas').dataset.sel = b.dataset.h; pintarHoras(); });
let personas = 4;
$('#menos').addEventListener('click', () => { personas = Math.max(1, personas - 1); $('#personas').textContent = personas; });
$('#mas').addEventListener('click', () => { personas = Math.min(12, personas + 1); $('#personas').textContent = personas; });
// Estado abierto/cerrado real
const pintarEstado = () => { const s = textoEstado(); $$('.estado').forEach(el => { el.classList.toggle('cerrado', !s.abierto); el.querySelector('span').textContent = s.texto; }); };
// Tarjetas del panel con mini gráfica
const linea = (datos, color) => { const max = Math.max(...datos), min = Math.min(...datos), w = 220, h = 46;
  const pts = datos.map((v, i) => [i / (datos.length - 1) * w, h - 4 - (v - min) / (max - min || 1) * (h - 10)]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
  return `<svg class="linea" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}L${w} ${h}L0 ${h}Z" fill="${color}" fill-opacity=".12"/><path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`; };
const pintarStats = () => {
  $('#stats').innerHTML = `
    <div class="stat"><span class="etiq" data-t="p_reservas"></span><span class="num">38</span><span class="delta">+12 % <span data-t="p_semana"></span></span>${linea([22, 25, 24, 29, 31, 30, 38], C.azulejo)}</div>
    <div class="stat"><span class="etiq" data-t="p_ocupacion"></span><span class="num">86 %</span><span class="delta">+5 % <span data-t="p_semana"></span></span>${linea([61, 70, 66, 74, 79, 81, 86], C.terracota)}</div>
    <div class="stat"><span class="etiq" data-t="p_noshow"></span><span class="num">14</span><span class="delta">−63 %</span>${linea([2, 4, 3, 6, 8, 11, 14], C.madera)}</div>`;
  aplicar($('#stats'));
};
// Azulejo que gira
$('#giro').addEventListener('click', e => e.currentTarget.classList.toggle('girado'));

// 08 · Movimiento: demos
const rt = $('#revelarTxt'); rt.innerHTML = [...rt.textContent].map(c => `<span class="l"><span>${c}</span></span>`).join('');
const revelarDemo = () => window.gsap && !reducido && window.gsap.fromTo($$('#revelarTxt .l > span'), { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: .05 });
$('#repRevelar').addEventListener('click', revelarDemo);
const piezas = pared($('#volteo'), { patrones: ['brasa', 'rosa', 'estrella', 'ola'], cols: 3, filas: 3 });
$('#volteo').style.perspective = '600px';
$('#repVolteo').addEventListener('click', () => window.gsap && window.gsap.fromTo(piezas, { rotationY: 0 }, { rotationY: 180, duration: .8, ease: 'power2.inOut', stagger: { grid: [3, 3], from: 'center', amount: .4 }, yoyo: true, repeat: 1 }));
$('#repEmbaldosar').addEventListener('click', () => embaldosar({ modo: 'entrar', duracion: 1.1, desde: 'start' }));

// Idioma: los ejemplos cambian al vuelo
const pintarTodo = () => { aplicar(); pintarDias(); pintarHoras(); pintarStats(); pintarEstado(); nombresPatron(); $$('.idiomas [data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === idiomaActual())); };
document.addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) cambiar(b.dataset.l); });
addEventListener('idioma', pintarTodo);
pintarTodo();
enlacesInternos();
revelar('.rv');
iniciarCursor();

// Índice lateral: sección activa
const enlaces = $$('.g-indice a');
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) enlaces.forEach(a => a.classList.toggle('activo', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
$$('.g-sec').forEach(s => io.observe(s));
