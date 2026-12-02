/* La oferta: cuenta atrás, packs (la elección se recuerda en toda la página), los botones «Lo quiero»
   y la barra fija del móvil. Cada acción avisa con un evento «landing» (lo cuenta el panel de la guía). */
import { PRODUCTO as P } from '../../config/producto.js?v=202612021726';
import { euros } from '../nucleo/precios.js?v=202612021726';
import { t } from '../nucleo/i18n.js?v=202612021726';

export const avisar = (tipo, extra = {}) => document.dispatchEvent(new CustomEvent('landing', { detail: { tipo, ...extra } }));
export const estado = { pack: P.packInicial };

/* Fin de la oferta: el próximo domingo a las 23:59 (es una demostración: se renueva cada semana) */
function finOferta(ahora = new Date()) {
  const fin = new Date(ahora);
  fin.setDate(ahora.getDate() + ((7 - ahora.getDay()) % 7));
  fin.setHours(23, 59, 59, 0);
  if (fin <= ahora) fin.setDate(fin.getDate() + 7);
  return fin;
}

export function montarOferta({ abrirCompra }) {
  // Cuenta atrás (todas las de la página a la vez)
  const cuentas = [...document.querySelectorAll('[data-cuenta]')];
  const fin = finOferta();
  const dos = n => String(n).padStart(2, '0');
  const pintar = () => {
    const s = Math.max(0, Math.floor((fin - Date.now()) / 1000));
    const v = { d: Math.floor(s / 86400), h: dos(Math.floor(s / 3600) % 24), m: dos(Math.floor(s / 60) % 60), s: dos(s % 60) };
    cuentas.forEach(c => { for (const k in v) { const el = c.querySelector(`[data-c="${k}"]`); if (el && el.textContent !== String(v[k])) el.textContent = v[k]; } });
  };
  pintar();
  let reloj = setInterval(pintar, 1000);
  document.addEventListener('visibilitychange', () => { clearInterval(reloj); if (!document.hidden) { pintar(); reloj = setInterval(pintar, 1000); } });

  // Packs: elegir uno lo ilumina y actualiza el botón de la oferta con su precio
  const botonOferta = document.querySelector('[data-boton-oferta] .btn-txt');
  const elegir = (id, { avisarCambio = true } = {}) => {
    const pack = P.packs.find(p => p.id === id); if (!pack) return;
    estado.pack = id;
    document.querySelectorAll('input[name="pack"]').forEach(r => { r.checked = r.value === id; });
    if (botonOferta) botonOferta.textContent = t('lo_quiero_total', { total: euros(pack.precio) });
    if (avisarCambio) avisar('pack', { pack: id });
  };
  document.querySelectorAll('input[name="pack"]').forEach(r => r.addEventListener('change', () => elegir(r.value)));
  elegir(estado.pack, { avisarCambio: false });

  // «Lo quiero»: abre la compra con el pack elegido (sin JavaScript, el enlace lleva a la oferta)
  document.querySelectorAll('[data-lo-quiero]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault(); avisar('clic'); abrirCompra(estado.pack, b);
  }));

  // Barra fija del móvil: cuando no se ve el botón de la portada, ni la oferta, ni el pie (ahí ya hay botón)
  const barra = document.querySelector('.barra-movil');
  if (barra) {
    const vis = new Map();
    const zonas = ['.po-botones', '#oferta', '.pie'].map(s => document.querySelector(s)).filter(Boolean);
    const io = new IntersectionObserver(es => {
      es.forEach(e => vis.set(e.target, e.isIntersecting));
      const on = !zonas.some(z => vis.get(z));
      barra.classList.toggle('on', on); barra.inert = !on;
    });
    zonas.forEach(z => io.observe(z));
  }
  return { elegir };
}
