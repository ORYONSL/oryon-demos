/* UBICACIÓN · mapa ilustrado (ficticio), horario con «abierto ahora», cómo venir, contacto de demostración
   y preguntas frecuentes. Los botones de llamada y WhatsApp NO llaman a nadie: avisan de que es una demo. */
import { NEGOCIO } from '../../config/negocio.js?v=202611241732';
import { TRANSPORTE, PREGUNTAS } from '../../config/ubicacion.js?v=202611241732';
import { t, aplicar, locale } from '../nucleo/i18n.js?v=202611241732';
import { $, ahoraEn, nombreDia } from '../nucleo/util.js?v=202611241732';
import { textoEstado } from './navegacion.js?v=202611241732';
import { emblema } from './azulejo.js?v=202611241732';
import { icono } from './iconos.js?v=202611241732';
import { tx } from './carta-util.js?v=202611241732';

function mapa() {
  return `<svg class="mapa" viewBox="0 0 640 420" role="img" aria-labelledby="mapa-t">
    <title id="mapa-t"></title>
    <rect width="640" height="420" fill="#F1E9DB"/>
    <path class="m-jardin" d="M-10 40 C120 10 240 70 360 48 C470 28 560 60 650 36 L650 108 C560 128 470 96 360 118 C240 140 120 84 -10 112 Z"/>
    <path class="m-camino" d="M-10 76 C120 46 240 106 360 84 C470 62 560 96 650 72"/>
    <g class="m-manzanas">
      <path d="M20 150 L150 136 L162 236 L28 250 Z"/><path d="M182 132 L318 124 L326 214 L190 226 Z"/><path d="M346 126 L470 130 L462 222 L352 218 Z"/>
      <path d="M492 132 L630 138 L630 236 L486 240 Z"/><path d="M30 276 L166 262 L172 404 L36 412 Z"/><path d="M196 252 L330 244 L338 400 L202 408 Z"/>
      <path d="M358 246 L464 250 L470 404 L364 410 Z"/><path d="M492 266 L630 262 L630 410 L498 414 Z"/>
    </g>
    <g class="m-calles"><path d="M0 128 L640 120"/><path d="M0 258 L640 246"/><path d="M176 120 L186 420"/><path d="M338 118 L350 420"/><path d="M478 120 L486 420"/></g>
    <text class="m-calle" x="560" y="254" text-anchor="middle">C/ del Taulell</text>
    <g class="m-ruta"><path d="M92 100 C110 160 150 190 230 238 C300 280 380 250 420 262 C460 274 500 300 548 318"/></g>
    <g transform="translate(92 96)"><circle class="m-metro" r="15"/><text class="m-letra" text-anchor="middle" dy="5">M</text></g>
    <text class="m-rot" x="92" y="134" text-anchor="middle" data-r="metro"></text>
    <g transform="translate(262 236)"><rect class="m-bus" x="-13" y="-13" width="26" height="26" rx="6"/><text class="m-letra" text-anchor="middle" dy="5">B</text></g>
    <g transform="translate(410 176)"><rect class="m-parking" x="-13" y="-13" width="26" height="26" rx="6"/><text class="m-letra" text-anchor="middle" dy="5">P</text></g>
    <text class="m-rot" x="320" y="80" text-anchor="middle" data-r="jardin"></text>
    <g class="m-pin" transform="translate(548 318)">
      <circle class="m-onda" r="18"/><circle class="m-onda m-onda2" r="18"/>
      <path class="m-gota" d="M0 4 C-14 -10 -22 -20 -22 -32 A22 22 0 1 1 22 -32 C22 -20 14 -10 0 4 Z"/>
      <svg x="-15" y="-47" width="30" height="30" viewBox="0 0 100 100">${emblema().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>
    </g>
    <g class="m-andando" transform="translate(300 300)"><rect x="-50" y="-15" width="100" height="30" rx="15"/><text text-anchor="middle" dy="5" data-r="andando"></text></g>
  </svg>`;
}

export function montarUbicacion() {
  const app = $('#ubicacion-app'); if (!app) return;
  app.innerHTML = `
    <div class="ub">
      <figure class="ub-mapa">${mapa()}<figcaption>${icono('ubicacion', { tam: 15 })}<span data-t="ub_mapa"></span></figcaption></figure>
      <div class="ub-info">
        <div class="ub-dir">
          <span class="ub-emb">${emblema()}</span>
          <div><b>${NEGOCIO.nombre}</b><p>${NEGOCIO.direccion}</p><small data-t="dir_ficticia"></small></div>
        </div>
        <p class="estado ub-estado" role="status"><i></i><span></span></p>
        <div class="ub-botones">
          <button type="button" class="btn pequeno ub-llamar">${icono('telefono')}<span data-t="llamar"></span><span class="etq ub-demo" data-t="ub_demo"></span></button>
          <button type="button" class="btn pequeno secundario ub-wa">${icono('mensaje')}<span>WhatsApp</span><span class="etq ub-demo" data-t="ub_demo"></span></button>
        </div>
        <div class="ub-horario"><h3 class="etiq" data-t="horario_t"></h3><table><tbody></tbody></table></div>
        <div class="ub-trans"><h3 class="etiq" data-t="ub_transporte"></h3><ul>${TRANSPORTE.map((x, i) => `<li>${icono(x.icono, { tam: 18 })}<span data-tr="${i}"></span></li>`).join('')}</ul></div>
      </div>
    </div>
    <div class="ub-faq">
      <h3 class="h3" data-t="ub_faq"></h3>
      <div class="ub-preguntas">${PREGUNTAS.map((q, i) => `<details class="ub-p"><summary><span data-q="${i}"></span>${icono('mas', { tam: 18 })}</summary><p data-a="${i}"></p></details>`).join('')}</div>
    </div>`;

  let aviso = document.getElementById('aviso');
  if (!aviso) { aviso = document.createElement('div'); aviso.id = 'aviso'; aviso.className = 'aviso'; aviso.setAttribute('role', 'status'); document.body.appendChild(aviso); }
  let tAviso = 0;
  const avisar = txt => { aviso.textContent = txt; aviso.classList.add('on'); clearTimeout(tAviso); tAviso = setTimeout(() => aviso.classList.remove('on'), 4200); };
  $('.ub-llamar', app).addEventListener('click', () => avisar(t('ub_demo_llamar', { t: NEGOCIO.contacto.telefono })));
  $('.ub-wa', app).addEventListener('click', () => avisar(t('ub_demo_whatsapp')));

  function pintar() {
    const hoy = ahoraEn(NEGOCIO.ubicacion.zona).dia;
    // Horario de lunes a domingo, con hoy marcado
    app.querySelector('.ub-horario tbody').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => {
      const tr = NEGOCIO.horario[d] || [];
      const nombre = nombreDia(d, locale());
      return `<tr class="${d === hoy ? 'hoy' : ''}${tr.length ? '' : ' cerrado'}"><th scope="row">${nombre.charAt(0).toUpperCase() + nombre.slice(1)}</th><td>${tr.length ? tr.map(([a, c]) => `${a}–${c}`).join(' · ') : t('ub_cerrado')}</td></tr>`;
    }).join('');
    const s = textoEstado(), est = $('.ub-estado', app);
    est.classList.toggle('cerrado', !s.abierto); est.querySelector('span').textContent = s.texto;
    app.querySelectorAll('[data-tr]').forEach(el => { el.textContent = tx(TRANSPORTE[+el.dataset.tr].texto); });
    app.querySelectorAll('[data-q]').forEach(el => { el.textContent = tx(PREGUNTAS[+el.dataset.q].p); });
    app.querySelectorAll('[data-a]').forEach(el => { el.textContent = tx(PREGUNTAS[+el.dataset.a].r); });
    const svg = app.querySelector('.mapa');
    svg.querySelector('title').textContent = `${t('ub_mapa')}: ${NEGOCIO.direccion}`;
    svg.querySelectorAll('[data-r]').forEach(el => { el.textContent = t(`ub_${el.dataset.r}`); });
  }
  aplicar(app);
  pintar();
  addEventListener('idioma', pintar);
  setInterval(pintar, 60000);
}
