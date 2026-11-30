/* CÓMO LLEGAR · mapa ilustrado propio de la playa (huerta, avenida, paseo marítimo, carril bici, arena y mar),
   horario con «abierto ahora», cómo venir (tranvía, bus, bici, coche, accesibilidad y mascotas),
   contacto de demostración y preguntas frecuentes. Los botones de llamada y WhatsApp NO llaman a nadie. */
import { NEGOCIO } from '../../config/negocio.js?v=202611261733';
import { TRANSPORTE, PREGUNTAS } from '../../config/ubicacion.js?v=202611261733';
import { t, aplicar, locale } from '../nucleo/i18n.js?v=202611261733';
import { $, ahoraEn, nombreDia, estadoHorario } from '../nucleo/util.js?v=202611261733';
import { emblema } from './hojas.js?v=202611261733';
import { icono } from './iconos.js?v=202611261733';
import { tx } from './carta-util.js?v=202611261733';
import { aviso } from './secciones.js?v=202611261733';

const huerta = () => [[14, 30, 120, 70], [146, 26, 90, 80], [20, 112, 96, 86], [126, 118, 112, 70], [18, 212, 110, 64]]
  .map(([x, y, w, h], k) => `<g transform="translate(${x} ${y})"><rect class="m-campo" width="${w}" height="${h}" rx="6"/>${Array.from({ length: Math.floor(h / 12) }, (_, i) => `<path class="m-surco" d="M8 ${10 + i * 12}H${w - 8}"/>`).join('')}</g>`).join('');

function mapa() {
  const olas = Array.from({ length: 9 }, (_, i) => `<path class="m-ola" d="M${560 + (i % 2) * 18} ${30 + i * 44} q10 -6 20 0 t20 0"/>`).join('');
  return `<svg class="mapa" viewBox="0 0 640 420" role="img" aria-labelledby="mapa-t">
    <title id="mapa-t"></title>
    <rect width="640" height="420" fill="#F1E9DB"/>
    ${huerta()}
    <g class="m-manzanas"><rect x="262" y="24" width="64" height="60" rx="6"/><rect x="262" y="96" width="64" height="70" rx="6"/><rect x="262" y="178" width="64" height="56" rx="6"/><rect x="344" y="24" width="62" height="92" rx="6"/><rect x="344" y="128" width="62" height="60" rx="6"/><rect x="146" y="214" width="96" height="60" rx="6"/></g>
    <path class="m-calle" d="M252 0V420"/><path class="m-calle" d="M0 200H420"/><path class="m-calle fina" d="M334 0V300"/>
    <rect class="m-paseo" x="416" y="0" width="34" height="420"/>
    <path class="m-bici" d="M440 0V420"/>
    <rect class="m-arena" x="450" y="0" width="96" height="420"/>
    <path class="m-mar" d="M546 0 C536 70 556 140 544 210 C534 280 556 350 546 420 H640 V0 Z"/>
    ${olas}
    <path class="m-tranvia" d="M0 352 C90 340 170 318 238 296"/>
    <path class="m-ruta" d="M238 296 C300 270 330 250 360 236 C390 222 410 212 432 206"/>
    <g transform="translate(238 296)"><circle class="m-parada" r="14"/><text class="m-letra" text-anchor="middle" dy="5">T</text></g>
    <g transform="translate(252 140)"><rect class="m-bus" x="-12" y="-12" width="24" height="24" rx="6"/><text class="m-letra" text-anchor="middle" dy="5">B</text></g>
    <g transform="translate(375 262)"><rect class="m-parking" x="-12" y="-12" width="24" height="24" rx="6"/><text class="m-letra" text-anchor="middle" dy="5">P</text></g>
    <g class="m-pin" transform="translate(433 206)">
      <circle class="m-onda" r="18"/><circle class="m-onda m-onda2" r="18"/>
      <path class="m-gota" d="M0 4 C-14 -10 -22 -20 -22 -32 A22 22 0 1 1 22 -32 C22 -20 14 -10 0 4 Z"/>
      <g transform="translate(-15 -47)">${emblema({ tam: 30 })}</g>
    </g>
    <g class="m-andando" transform="translate(330 300)"><rect x="-52" y="-14" width="104" height="28" rx="14"/><text text-anchor="middle" dy="4.5" data-r="andando"></text></g>
    <text class="m-rot" x="125" y="296" text-anchor="middle" data-r="huerta"></text>
    <text class="m-rot m-rot-v" transform="translate(437 318) rotate(-90)" text-anchor="middle" data-r="paseo"></text>
    <text class="m-rot m-rot-v" transform="translate(500 330) rotate(-90)" text-anchor="middle" data-r="playa"></text>
    <text class="m-mar-t" transform="translate(600 210) rotate(-90)" text-anchor="middle" data-r="mar"></text>
    <text class="m-rot" x="60" y="380" data-r="valencia"></text>
    <g transform="translate(604 34)" class="m-norte"><circle r="15"/><path d="M0 -10 L5 4 L0 1 L-5 4 Z"/><text text-anchor="middle" y="-19">N</text></g>
  </svg>`;
}

// «Abierto · cierra a las…» con el horario real (los mismos textos que la portada)
function textoEstado() {
  const e = estadoHorario(NEGOCIO.horario, NEGOCIO.ubicacion.zona);
  if (e.abierto) return { abierto: true, texto: t('abierto_cierra', { h: e.cierra }) };
  const a = e.abre;
  return { abierto: false, texto: !a ? '' : a.dentro === 0 ? t('cerrado_hoy', { h: a.hora }) : a.dentro === 1 ? t('cerrado_manana', { h: a.hora }) : t('cerrado_dia', { d: nombreDia(a.dia, locale()), h: a.hora }) };
}

export function montarUbicacion() {
  const app = $('#ubicacion-app'); if (!app) return;
  app.innerHTML = `
    <div class="ub">
      <figure class="ub-mapa">${mapa()}<figcaption>${icono('ubicacion', { tam: 15 })}<span data-t="ub_mapa"></span></figcaption></figure>
      <div class="ub-info">
        <div class="ub-dir">
          <span class="ub-emb">${emblema({ tam: 56 })}</span>
          <div><b>${NEGOCIO.nombre}</b><p>${NEGOCIO.direccion}</p></div>
        </div>
        <p class="estado ub-estado" role="status"><i></i><span></span></p>
        <div class="ub-botones">
          <button type="button" class="btn pequeno btn-1 ub-llamar">${icono('telefono', { tam: 18 })}<span data-t="llamar"></span><span class="ub-demo" data-t="ub_demo"></span></button>
          <button type="button" class="btn pequeno secundario ub-wa">${icono('mensaje', { tam: 18 })}<span>WhatsApp</span><span class="ub-demo" data-t="ub_demo"></span></button>
        </div>
        <div class="ub-horario"><h3 class="etiq" data-t="horario_t"></h3><table><tbody></tbody></table></div>
        <div class="ub-trans"><h3 class="etiq" data-t="ub_transporte"></h3><ul>${TRANSPORTE.map((x, i) => `<li>${icono(x.icono, { tam: 20 })}<span data-tr="${i}"></span></li>`).join('')}</ul></div>
      </div>
    </div>
    <div class="ub-faq" id="preguntas">
      <h3 class="tit ub-faq-t" data-t="ub_faq"></h3>
      <div class="ub-preguntas">${PREGUNTAS.map((q, i) => `<details class="ub-p"><summary><span data-q="${i}"></span>${icono('mas', { tam: 18 })}</summary><p data-a="${i}"></p></details>`).join('')}</div>
    </div>`;
  $('.ub-llamar', app).addEventListener('click', () => aviso(t('ub_demo_llamar', { t: NEGOCIO.telefono })));
  $('.ub-wa', app).addEventListener('click', () => aviso(t('ub_demo_whatsapp')));

  function pintar() {
    const hoy = ahoraEn(NEGOCIO.ubicacion.zona).dia;
    app.querySelector('.ub-horario tbody').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => {
      const tr = NEGOCIO.horario[d] || [], nombre = nombreDia(d, locale());
      return `<tr class="${d === hoy ? 'hoy' : ''}${tr.length ? '' : ' cerrado'}"><th scope="row">${nombre.charAt(0).toUpperCase() + nombre.slice(1)}</th><td>${tr.length ? tr.map(([a, c]) => `${a}–${c}`).join(' · ') : t('rs_cerrado')}</td></tr>`;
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
