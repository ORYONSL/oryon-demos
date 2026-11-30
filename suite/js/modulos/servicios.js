/* Servicios: las filas salen de config/servicios.js (foto, nombre, descripción) y cada una abre su panel
   «Más información» (un <dialog>: el foco se queda dentro, Escape o la X lo cierran y el foco vuelve a la fila). */
import { SERVICIOS } from '../../config/servicios.js?v=202611301914';
import { idiomaActual, t } from '../nucleo/i18n.js?v=202611301914';
import { bloquear, revelar } from '../nucleo/movimiento.js?v=202611301914';

const tr = o => o[idiomaActual()] ?? o.es;
const foto = n => `assets/img/${n}.webp`;
const num = i => String(i + 1).padStart(2, '0');

export function montarServicios() {
  const lista = document.querySelector('[data-servicios]'), panel = document.getElementById('panel-servicio');
  if (!lista) return;
  lista.innerHTML = SERVICIOS.map((s, i) => `
    <li class="trat rv" style="--rd:${(i * .08).toFixed(2)}s">
      <span class="trat-fondo" aria-hidden="true"></span>
      <span class="trat-n" aria-hidden="true">${num(i)}</span>
      <h3 class="trat-nombre"></h3>
      <div class="trat-cuerpo">
        <p class="trat-desc"></p>
        <button class="trat-mas" type="button" aria-haspopup="dialog"><span></span><i aria-hidden="true"></i></button>
      </div>
      <figure class="trat-foto"><img src="${foto(s.foto)}" width="${s.tam[0]}" height="${s.tam[1]}" alt="" loading="lazy" decoding="async"></figure>
    </li>`).join('');
  const filas = [...lista.children];
  let abierto = null;

  function textos() {
    filas.forEach((f, i) => {
      const s = SERVICIOS[i];
      f.querySelector('.trat-nombre').textContent = tr(s.nombre);
      f.querySelector('.trat-desc').textContent = tr(s.corto);
      f.querySelector('.trat-mas span').textContent = t('s_mas');
      f.querySelector('.trat-mas').setAttribute('aria-label', `${t('s_mas')}: ${tr(s.nombre)}`);
      f.querySelector('.trat-foto img').alt = tr(s.alt);
    });
    if (abierto) rellenar();
  }
  function rellenar() {
    const { s, i } = abierto, im = panel.querySelector('.panel-foto img');
    panel.querySelector('.panel-n').textContent = `${t('s_servicio')} ${num(i)}`;
    panel.querySelector('.panel-tit').textContent = tr(s.nombre);
    panel.querySelector('.panel-largo').textContent = tr(s.largo);
    if (im.getAttribute('src') !== foto(s.foto2)) { im.src = foto(s.foto2); im.width = s.tam2[0]; im.height = s.tam2[1]; }
    im.alt = tr(s.alt2);
  }
  function abrir(i) {
    if (!panel || panel.open) return;
    abierto = { s: SERVICIOS[i], i, origen: filas[i].querySelector('.trat-mas') };
    rellenar(); panel.showModal(); bloquear(true);
  }

  textos();
  addEventListener('idioma', textos);
  // Toda la fila se puede pulsar (con el ratón); el botón es el que usan el teclado y los lectores de pantalla
  filas.forEach((f, i) => f.addEventListener('click', () => abrir(i)));
  if (panel) {
    panel.addEventListener('close', () => { bloquear(false); abierto?.origen.focus(); abierto = null; });
    panel.querySelector('.panel-cerrar').addEventListener('click', () => panel.close());
    panel.addEventListener('click', e => { if (e.target === panel) panel.close(); });          // fuera del panel
    panel.querySelector('.btn-rosa').addEventListener('click', () => { abierto = { ...abierto, origen: { focus() {} } }; panel.close(); });
  }
  revelar('.trat.rv');
}
