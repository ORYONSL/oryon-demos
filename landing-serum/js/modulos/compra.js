/* La compra (SIMULADA): una ventana con el pack, la entrega, los datos y el total. Al confirmar no se cobra
   ni se envía nada: se enseña la demostración de automatizaciones (flujo.js). Escape o la X la cierran. */
import { PRODUCTO as P } from '../../config/producto.js?v=202612021726';
import { total, euros } from '../nucleo/precios.js?v=202612021726';
import { t } from '../nucleo/i18n.js?v=202612021726';
import { bloquear } from '../nucleo/movimiento.js?v=202612021726';
import { avisar } from './oferta.js?v=202612021726';
import { mostrarFlujo } from './flujo.js?v=202612021726';

export function montarCompra({ alElegirPack = () => {} } = {}) {
  const dlg = document.getElementById('compra');
  if (!dlg) return { abrir() {} };
  const form = dlg.querySelector('.compra-form'), caja = dlg.querySelector('.flujo');
  const ok = form.querySelector('.compra-ok .btn-txt');
  let origen = null;

  const elegido = () => {
    const pack = P.packs.find(p => p.id === form.querySelector('input[name="pack-compra"]:checked')?.value) || P.packs[0];
    const entrega = form.querySelector('input[name="entrega"]:checked')?.value || 'casa';
    return { pack, entrega, ...total(P, pack, entrega) };
  };
  function actualizar() {
    const e = elegido();
    form.querySelector('[data-r="subtotal"]').textContent = euros(e.subtotal);
    form.querySelector('[data-r="envio"]').textContent = e.envio ? euros(e.envio) : t('compra_gratis');
    form.querySelector('[data-r="total"]').textContent = euros(e.total);
    ok.textContent = t('compra_confirmar', { total: euros(e.total) });
  }
  form.addEventListener('change', e => {
    if (e.target.name === 'pack-compra') alElegirPack(e.target.value);
    actualizar();
  });
  form.addEventListener('input', e => { const err = e.target.closest('label')?.querySelector('.error'); if (err && e.target.value.trim()) err.hidden = true; });

  function abrir(packId, desde) {
    origen = desde || document.activeElement;
    const r = form.querySelector(`input[name="pack-compra"][value="${packId}"]`); if (r) r.checked = true;
    form.hidden = false; caja.hidden = true; caja.innerHTML = ''; dlg.classList.remove('con-flujo');
    actualizar();
    dlg.showModal(); bloquear(true);
  }
  const cerrar = () => dlg.close();
  dlg.addEventListener('close', () => { bloquear(false); origen?.focus?.(); });
  dlg.querySelector('.compra-cerrar').addEventListener('click', cerrar);
  dlg.addEventListener('click', e => { if (e.target === dlg) cerrar(); });   // pulsar fuera de la ventana

  form.addEventListener('submit', e => {
    e.preventDefault();
    let primero = null;
    ['nombre', 'telefono'].forEach(n => {
      const input = form.elements[n], err = input.closest('label').querySelector('.error'), mal = !input.value.trim();
      err.hidden = !mal; input.setAttribute('aria-invalid', String(mal));
      if (mal && !primero) primero = input;
    });
    if (primero) { primero.focus(); return; }
    const d = elegido();
    avisar('compra', { pack: d.pack.id });
    form.hidden = true; caja.hidden = false; dlg.classList.add('con-flujo'); dlg.scrollTop = 0;
    const pedido = { nombre: form.elements.nombre.value.trim(), pack: d.pack, entrega: d.entrega, total: d.total };
    const demo = () => mostrarFlujo(caja, pedido, { volver: cerrar, repetir: demo });
    demo();
  });
  return { abrir };
}
