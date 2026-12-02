/* Arranque de la landing «Sérum Seda» (demo de ORYON). La página ya llega escrita (herramientas/construir.mjs);
   aquí solo se añade lo que se mueve o responde al visitante. */
import { aplicar } from './nucleo/i18n.js?v=202612021726';
import { iniciarScroll, enlacesInternos, revelar } from './nucleo/movimiento.js?v=202612021726';
import { montarPartir } from './modulos/partir.js?v=202612021726';
import { montarOferta } from './modulos/oferta.js?v=202612021726';
import { montarCompra } from './modulos/compra.js?v=202612021726';
import { montarGuia } from './modulos/guia.js?v=202612021726';
import { montarComparar, montarContadores, montarProducto } from './modulos/detalles.js?v=202612021726';
import { montarCursor } from './modulos/cursor.js?v=202612021726';
import { montarCabello } from './modulos/cabello.js?v=202612021726';

aplicar();
iniciarScroll();
montarPartir();
let oferta;
const compra = montarCompra({ alElegirPack: id => oferta?.elegir(id) });
oferta = montarOferta({ abrirCompra: (pack, desde) => compra.abrir(pack, desde) });
montarGuia({ abrirCompra: () => compra.abrir(document.querySelector('input[name="pack"]:checked')?.value) });
montarComparar();
montarContadores();
montarProducto();
enlacesInternos();
revelar('.rv, .mascara, .ri-pasos');
montarCursor();

// La melena en movimiento se prepara cuando el visitante se acerca (no retrasa la carga de la portada)
const caja = document.querySelector('.resultado .cabello');
if (caja) {
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    montarCabello(caja, { boton: document.querySelector('.resultado .pausa') });
  }, { rootMargin: '900px 0px' });
  io.observe(caja);
}
