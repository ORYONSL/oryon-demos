/* EQUIPO E HISTORIA (ficticia, identificada como demostración):
   presentación de la casa, la chef con una ILUSTRACIÓN propia en lenguaje de azulejo (no es una foto),
   su firma que se dibuja sola y una línea del tiempo horizontal de la familia.
   La línea del tiempo se mueve de lado solo si se pide (dedo, flechas o teclado): el scroll vertical no se toca. */
import { HISTORIA } from '../../config/secciones.js?v=202611241732';
import { NEGOCIO } from '../../config/negocio.js?v=202611241732';
import { t, aplicar } from '../nucleo/i18n.js?v=202611241732';
import { $, $$ } from '../nucleo/util.js?v=202611241732';
import { reducido } from '../nucleo/movimiento.js?v=202611241732';
import { tx } from './carta-util.js?v=202611241732';
import { icono } from './iconos.js?v=202611241732';
import { urlAzulejo } from './azulejo.js?v=202611241732';

const C = NEGOCIO.marca.colores;

/* Ilustración de la cocina de la chef: cazuela de barro sobre la brasa, cuchara y cuchillo cruzados
   y el gorro, dentro de un arco con borde de azulejo. Los trazos se dibujan al aparecer. */
function ilustracion() {
  const tr = 'fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1" class="ilu-t"';
  return `<svg class="hi-ilus-svg" viewBox="0 0 300 380" role="img" aria-labelledby="hi-ilus-tit">
    <title id="hi-ilus-tit">${t('hi_ilus_alt')}</title>
    <defs>
      <clipPath id="hi-arco"><path d="M24 372V150A126 126 0 0 1 276 150V372Z"/></clipPath>
      <pattern id="hi-teselas" width="56" height="56" patternUnits="userSpaceOnUse"><image href="${urlAzulejo('brasa', { tinta: C.azulejo, lavado: .1, grosor: 1.6, semilla: 11, craquelado: false }).slice(5, -2)}" width="56" height="56" opacity=".22"/></pattern>
    </defs>
    <path d="M24 372V150A126 126 0 0 1 276 150V372Z" fill="${C.cal}"/>
    <g clip-path="url(#hi-arco)"><rect width="300" height="380" fill="url(#hi-teselas)"/></g>
    <path d="M24 372V150A126 126 0 0 1 276 150V372Z" stroke="${C.azulejo}" stroke-width="5" ${tr}/>
    <path d="M38 358V150A112 112 0 0 1 262 150V358Z" stroke="${C.azulejo}" stroke-opacity=".45" stroke-width="1.6" ${tr}/>
    <!-- gorro -->
    <path d="M122 120V102C106 100 100 80 114 70C118 54 138 48 150 54C162 48 182 54 186 70C200 80 194 100 178 102V120Z" fill="${C.cal}" stroke="${C.cobalto}" stroke-width="3" ${tr}/>
    <path d="M122 110H178" stroke="${C.cobalto}" stroke-width="2.2" ${tr}/>
    <!-- cuchara y cuchillo cruzados -->
    <path d="M92 146L196 266" stroke="${C.madera}" stroke-width="7" ${tr}/>
    <path d="M86 138c-10-12-8-26 2-30s20 6 22 18-6 18-14 18" fill="${C.madera}" fill-opacity=".25" stroke="${C.madera}" stroke-width="3" ${tr}/>
    <path d="M214 140L112 262" stroke="${C.cobalto}" stroke-width="4" ${tr}/>
    <path d="M214 140l14-18c4 8 2 18-6 26" fill="${C.azulejo}" fill-opacity=".2" stroke="${C.cobalto}" stroke-width="3" ${tr}/>
    <!-- vapor -->
    <path d="M124 214c-8-10 8-14 0-26M150 208c-8-10 8-14 0-26M176 214c-8-10 8-14 0-26" stroke="${C.azulejo}" stroke-opacity=".7" stroke-width="2.4" ${tr}/>
    <!-- cazuela de barro -->
    <path d="M84 236H216C214 262 196 280 172 284H128C104 280 86 262 84 236Z" fill="${C.terracota}" fill-opacity=".85" stroke="#8E4426" stroke-width="3" ${tr}/>
    <path d="M78 236H222" stroke="#8E4426" stroke-width="5" ${tr}/>
    <path d="M78 236c-12 0-14 14-2 16M222 236c12 0 14 14 2 16" stroke="#8E4426" stroke-width="3" ${tr}/>
    <path d="M100 252c14 8 86 8 100 0" stroke="${C.cal}" stroke-opacity=".7" stroke-width="2" ${tr}/>
    <!-- la brasa -->
    <path d="M110 330c8-12 4-24 12-34 4 10 12 16 8 30-2 8-10 10-20 4zM142 334c10-16 4-30 14-44 6 14 16 22 10 38-3 9-14 12-24 6zM176 330c8-12 4-24 12-34 4 10 12 16 8 30-2 8-10 10-20 4z" fill="${C.terracota}" fill-opacity=".25" stroke="${C.terracota}" stroke-width="3" ${tr}/>
    <path d="M92 344H208" stroke="${C.cobalto}" stroke-width="3" ${tr}/>
    <path d="M70 356q10-8 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0" stroke="${C.azulejo}" stroke-width="2.6" ${tr}/>
  </svg>`;
}

/* Firma de la chef (trazo continuo, se dibuja como si escribiera) */
const FIRMA = [
  'M18 112C30 80 44 40 60 18C64 40 66 78 74 108M36 76C52 70 70 68 90 70C96 70 98 92 100 96C102 80 110 72 116 82C118 90 118 96 120 98C122 82 130 72 136 82C138 90 138 96 142 98C146 86 150 76 154 80L150 128M151 84C162 72 176 84 164 96C158 100 152 96 152 92C170 82 184 78 186 90C182 80 168 84 170 94C172 100 184 98 188 88L190 98C194 88 198 80 206 82C214 80 222 88 216 96C210 102 200 96 204 88C208 82 216 82 222 86',
  'M240 40C246 70 252 92 258 100C266 80 276 54 292 32M296 76C296 86 298 96 302 98M330 84C320 76 306 86 312 96C316 102 328 98 330 86C332 70 334 46 340 30C338 60 336 86 344 98M366 84C356 78 346 88 352 96C356 102 366 98 368 86L370 98C376 80 386 40 384 32C380 28 374 60 380 98',
  'M297 62h.5',
  'M30 124C140 132 300 128 404 112'
];

export function montarHistoria() {
  const app = $('#historia-app'); if (!app) return;
  const { chef, hitos } = HISTORIA;

  function pintar({ animar = true } = {}) {
    app.innerHTML = `
      <div class="hi">
        <div class="hi-casa aparece">
          <p class="hi-casa-txt" data-t="hi_casa"></p>
          <dl class="hi-datos">
            <div><dt data-t="hi_d_desde"></dt><dd>1962</dd></div>
            <div><dt data-t="hi_d_generaciones"></dt><dd>3</dd></div>
            <div><dt data-t="hi_d_plazas"></dt><dd>44</dd></div>
            <div><dt data-t="hi_d_azulejos"></dt><dd>1920</dd></div>
          </dl>
        </div>
        <div class="hi-chef">
          <figure class="hi-ilus">${ilustracion()}<figcaption class="etq">${icono('editar', { tam: 13 })}<span data-t="hi_ilustracion"></span></figcaption></figure>
          <div class="hi-txt aparece">
            <p class="kicker" data-t="hi_chef_kick"></p>
            <h3 class="h2 hi-nombre">${chef.nombre}</h3>
            <p class="hi-rol" data-t="hi_chef_rol"></p>
            <p class="hi-bio" data-t="hi_chef_txt"></p>
            <blockquote class="hi-cita"><p data-t="hi_chef_cita"></p></blockquote>
            <svg class="hi-firma" viewBox="0 0 420 140" role="img" aria-label="${t('hi_firma', { n: chef.nombre })}">${FIRMA.map((d, k) => `<path d="${d}" class="f${k}"/>`).join('')}</svg>
            <p class="hi-ficticia">${icono('aviso', { tam: 15 })}<span data-t="hi_ficticia"></span></p>
          </div>
        </div>
        <div class="hi-linea">
          <div class="hi-linea-cab">
            <h3 class="h3" data-t="hi_linea_t"></h3>
            <div class="hi-flechas"><button type="button" class="re-flecha" data-dir="-1" data-t-attr="aria-label:hi_anterior">${icono('flecha')}</button><button type="button" class="re-flecha" data-dir="1" data-t-attr="aria-label:hi_siguiente">${icono('flecha')}</button></div>
          </div>
          <div class="hi-pista" tabindex="0" data-t-attr="aria-label:hi_linea_t"><div class="hi-carril">
            <span class="hi-raya" aria-hidden="true"><i></i></span>
            <ol class="hi-hitos">${hitos.map((h, k) => `
              <li class="hi-hito" style="--k:${k}">
                <span class="hi-punto" aria-hidden="true"></span>
                <p class="hi-anio">${typeof h.anio === 'string' ? h.anio : tx(h.anio)}</p>
                <h4>${tx(h.titulo)}</h4>
                <p>${tx(h.texto)}</p>
              </li>`).join('')}</ol>
          </div></div>
        </div>
      </div>`;
    aplicar(app);
    preparar(animar);
  }

  // Animaciones al aparecer: la ilustración se dibuja, la firma se escribe y la línea del tiempo se llena
  function preparar(animar) {
    const pista = $('.hi-pista', app), linea = $('.hi-linea', app);
    const partes = [$('.hi-casa', app), $('.hi-ilus', app), $('.hi-txt', app), $('.hi-firma', app), linea];
    $$('.hi-firma path', app).forEach(p => { const l = Math.ceil(p.getTotalLength()) + 2; p.style.setProperty('--l', l); });
    if (!animar || reducido || !('IntersectionObserver' in window)) partes.forEach(x => x.classList.add('visto'));
    else {
      const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visto'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -15% 0px' });
      partes.forEach(x => io.observe(x));
    }
    // Raya de progreso: sigue al desplazamiento lateral si la línea no cabe entera (móvil)
    const raya = $('.hi-raya i', app);
    const medir = () => {
      const max = pista.scrollWidth - pista.clientWidth;
      linea.classList.toggle('desliza', max > 4);
      raya.style.setProperty('--p', max > 4 ? (.25 + .75 * pista.scrollLeft / max).toFixed(3) : 1);
    };
    pista.addEventListener('scroll', medir, { passive: true });
    new ResizeObserver(medir).observe(pista);
  }
  app.addEventListener('click', e => {
    const b = e.target.closest('.hi-flechas [data-dir]'); if (!b) return;
    const pista = $('.hi-pista', app), paso = ($('.hi-hito', app)?.offsetWidth || 260) + 20;
    pista.scrollBy({ left: paso * +b.dataset.dir, behavior: reducido ? 'auto' : 'smooth' });
  });
  addEventListener('idioma', () => pintar({ animar: false }));   // al cambiar de idioma, sin repetir las animaciones
  pintar();
}
