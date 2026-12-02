/* Modo guía «¿Cómo funciona esta landing?»: enciende las notas de cada sección y abre un panel con la
   explicación, las métricas de demostración (ficticias + lo que haga quien mira, solo en su navegador)
   y el índice de las partes. Con ?guia=1 en el enlace se abre ya activado (y al activarlo se añade a la
   dirección, para copiarla y mandársela a un cliente). Textos en config/guia.js. */
import { GUIA as G } from '../../config/guia.js?v=202612021726';
import { PRODUCTO as P } from '../../config/producto.js?v=202612021726';
import { irA } from '../nucleo/movimiento.js?v=202612021726';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ico = n => `<svg class="ico" aria-hidden="true" focusable="false"><use href="#i-${n}"/></svg>`;
const num = n => n.toLocaleString('es-ES');
const SIN_NOTA = ['barra', 'cabecera', 'movil', 'automatizaciones'];   // estas solo se explican en el panel

export function montarGuia({ abrirCompra }) {
  const raiz = document.documentElement, boton = document.querySelector('.guia-boton'), panel = document.getElementById('guia-panel');
  if (!boton || !panel) return;
  const m = { visitas: G.panel.base.visitas + 1, clics: G.panel.base.clics, compras: G.panel.base.compras, packs: { ...G.panel.base.packs } };
  const E = G.panel.etiquetas;

  panel.innerHTML = `
    <div class="gp-cab"><h2 class="tit">${esc(G.titulo)}</h2><button class="gp-cerrar" type="button" aria-label="${esc(G.botonCerrar)}">${ico('cerrar')}</button></div>
    <p class="gp-intro">${esc(G.intro)}</p>
    <section class="gp-metricas" aria-label="${esc(G.panel.titulo)}">
      <h3>${ico('grafica')}${esc(G.panel.titulo)}</h3>
      <div class="gp-cifras">
        <p class="gp-cifra"><b data-m="visitas"></b><span>${esc(E.visitas)}</span></p>
        <p class="gp-cifra"><b data-m="clics"></b><span>${esc(E.clics)}</span></p>
        <p class="gp-cifra"><b data-m="compras"></b><span>${esc(E.compras)}</span></p>
        <p class="gp-cifra destacada"><b data-m="conversion"></b><span>${esc(E.conversion)}</span></p>
      </div>
      <p class="gp-tuyos" style="margin-top:2px"><b>${esc(E.packs)}</b></p>
      <div class="gp-barras">${P.packs.map(p => `<p class="gp-barra"><span>${esc(p.nombre)}</span><span><i data-barra="${p.id}"></i></span><b data-pk="${p.id}"></b></p>`).join('')}</div>
      <p class="gp-aviso">${esc(G.panel.aviso)}</p>
      <p class="gp-tuyos">${esc(G.panel.tuyos)}</p>
    </section>
    <ol class="gp-indice">${G.notas.map((n, i) => {
      const dentro = `<b>${i + 1}</b><span><strong>${esc(n.titulo)}</strong><br><small>${esc(n.texto)}</small></span>`;
      if (n.id === 'automatizaciones') return `<li><a href="#oferta" data-libre data-probar>${dentro}</a></li>`;
      if (n.id === 'movil') return `<li><span class="gp-sin">${dentro}</span></li>`;
      return `<li><a href="#${SIN_NOTA.includes(n.id) ? 'portada' : 'guia-' + n.id}" data-libre data-ir="${n.id}">${dentro}</a></li>`;
    }).join('')}</ol>`;

  function pintar() {
    const conv = m.compras / m.visitas * 100;
    panel.querySelector('[data-m="visitas"]').textContent = num(m.visitas);
    panel.querySelector('[data-m="clics"]').textContent = num(m.clics);
    panel.querySelector('[data-m="compras"]').textContent = num(m.compras);
    panel.querySelector('[data-m="conversion"]').textContent = conv.toLocaleString('es-ES', { maximumFractionDigits: 1 }) + ' %';
    const max = Math.max(...Object.values(m.packs));
    P.packs.forEach(p => {
      panel.querySelector(`[data-barra="${p.id}"]`).style.width = `${(m.packs[p.id] || 0) / max * 100}%`;
      panel.querySelector(`[data-pk="${p.id}"]`).textContent = num(m.packs[p.id] || 0);
    });
  }
  document.addEventListener('landing', e => {
    const d = e.detail;
    if (d.tipo === 'clic') m.clics++;
    if (d.tipo === 'pack' && d.pack) m.packs[d.pack] = (m.packs[d.pack] || 0) + 1;
    if (d.tipo === 'compra') m.compras++;
    pintar();
  });
  pintar();

  function activar(si) {
    raiz.classList.toggle('guia-on', si); panel.hidden = !si; boton.setAttribute('aria-expanded', String(si));
    const url = new URL(location.href);
    if (si) url.searchParams.set('guia', '1'); else url.searchParams.delete('guia');
    history.replaceState(null, '', url);
  }
  boton.addEventListener('click', () => activar(panel.hidden));
  panel.querySelector('.gp-cerrar').addEventListener('click', () => { activar(false); boton.focus(); });
  panel.addEventListener('click', e => {
    const a = e.target.closest('a[data-ir]'), probar = e.target.closest('[data-probar]');
    if (a) { e.preventDefault(); const destino = document.querySelector(a.getAttribute('href')); if (destino) irA(destino, { desfase: -90 }); }
    if (probar) { e.preventDefault(); abrirCompra(); }
  });
  // Las chapas numeradas (barra de oferta y cabecera) abren el panel
  document.querySelectorAll('.ng-chapa').forEach(c => c.addEventListener('click', e => { e.preventDefault(); if (panel.hidden) activar(true); panel.querySelector(`[data-ir="${c.dataset.guiaIr}"]`)?.focus(); }));
  if (raiz.classList.contains('guia-on')) activar(true);
}
