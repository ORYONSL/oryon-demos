/* Demostración de automatizaciones: lo que pasaría en el negocio después de comprar, paso a paso y animado
   (pedido → WhatsApp → hoja de pedidos → confirmación → carrito abandonado → recompra a los 55 días).
   SIMULACIÓN LOCAL: no se conecta a nada, no envía mensajes y no guarda datos. Textos en config/automatizaciones.js. */
import { AUTOMATIZACIONES as A } from '../../config/automatizaciones.js?v=202612021726';
import { PRODUCTO as P } from '../../config/producto.js?v=202612021726';
import { GUIA } from '../../config/guia.js?v=202612021726';
import { euros } from '../nucleo/precios.js?v=202612021726';
import { reducido } from '../nucleo/movimiento.js?v=202612021726';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ico = n => `<svg class="ico" aria-hidden="true" focusable="false"><use href="#i-${n}"/></svg>`;
let temporizadores = [];

export function mostrarFlujo(caja, pedido, { volver, repetir }) {
  temporizadores.forEach(clearTimeout); temporizadores = [];
  const hoy = new Date();
  const datos = {
    nombre: pedido.nombre, producto: P.nombre, pedido: 'SU-' + (1040 + Math.floor(hoy.getSeconds() / 6)),
    pack: pedido.pack.nombre, total: euros(pedido.total), entrega: A.entregas[pedido.entrega], entregaFrase: A.entregaFrases[pedido.entrega],
    fecha: hoy.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' })
  };
  const r = s => esc(Object.entries(datos).reduce((t, [k, v]) => t.split(`{${k}}`).join(v), s));
  const notaGuia = GUIA.notas.find(n => n.id === 'automatizaciones');
  const n = GUIA.notas.indexOf(notaGuia) + 1;

  const cuerpo = p => {
    switch (p.id) {
      case 'pedido': return `<p class="fl-detalle">${r(p.detalle)}</p>`;
      case 'whatsapp': return `<p class="fl-burbuja">${r(p.mensaje)}</p>`;
      case 'hoja': return `<div class="fl-tabla-caja"><table class="fl-tabla"><thead><tr>${p.columnas.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
        <tbody><tr class="nueva"><td>${datos.fecha}</td><td>${esc(datos.pedido)}</td><td>${esc(datos.nombre)}</td><td>${esc(datos.pack)}</td><td>${esc(datos.total)}</td><td>${esc(datos.entrega)}</td></tr></tbody></table></div>`;
      case 'confirmacion': return `<p class="fl-burbuja cliente">${r(p.mensaje)}</p>`;
      case 'carrito': return `<p class="fl-detalle">${esc(p.cuando)}:</p><p class="fl-burbuja cliente">${r(p.mensaje)}</p>`;
      case 'recompra': return `<div class="fl-linea">${p.hitos.map(([d, txt]) => `<span class="fl-hito"><b>${esc(d)}</b>${esc(txt)}</span>`).join('')}</div><p class="fl-burbuja cliente">${r(p.mensaje)}</p>`;
      default: return '';
    }
  };

  caja.innerHTML = `
    <div class="fl-cab">
      ${notaGuia ? `<aside class="nota-guia"><span class="ng-n" aria-hidden="true">${n}</span><div><b>${esc(notaGuia.titulo)}</b><p>${esc(notaGuia.texto)}</p></div></aside>` : ''}
      <h2 class="tit" tabindex="-1">${A.titulo}</h2>
      <p>${esc(A.intro)}</p>
    </div>
    <ol class="fl-pasos">${A.pasos.map(p => `
      <li class="fl-paso${p.alternativa ? ' alternativa' : ''}">
        <span class="fl-nodo ${p.icono}">${ico(p.icono)}</span>
        <div class="fl-tarjeta">
          <span class="fl-etq">${esc(p.etiqueta)}</span>
          <h3>${r(p.titulo)}</h3>
          ${cuerpo(p)}
          <p class="fl-beneficio">${ico('check')}${esc(p.beneficio)}</p>
        </div>
      </li>`).join('')}
    </ol>
    <div class="fl-pie">
      <p>${esc(A.pie)}</p>
      <div class="fl-botones">
        <button type="button" class="btn btn-borde" data-repetir>${esc(A.repetir)}</button>
        <button type="button" class="btn btn-rosa" data-volver><span class="btn-txt">${esc(A.volver)}</span></button>
      </div>
      <a class="fl-oryon" href="https://oryonsl.github.io/oryon-web/#contacto">${esc(A.oryon)} →</a>
    </div>`;
  caja.querySelector('[data-volver]').addEventListener('click', volver);
  caja.querySelector('[data-repetir]').addEventListener('click', repetir);
  caja.querySelector('h2').focus({ preventScroll: true });

  // Los pasos se encienden uno detrás de otro (con «reducir movimiento», todos a la vez)
  const pasos = [...caja.querySelectorAll('.fl-paso')];
  if (reducido) { pasos.forEach(p => p.classList.add('on')); return; }
  pasos.forEach((p, i) => temporizadores.push(setTimeout(() => {
    p.classList.add('on');
    if (i > 1) p.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, 500 + i * 1300)));
}
