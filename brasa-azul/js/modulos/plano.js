/* PLANO DEL LOCAL · dibujo en SVG con las mesas (componente reutilizable).
   Cada mesa es un botón (ratón, dedo o teclado) con su estado: libre, ocupada, pequeña, para grupos o elegida.
   crearPlano(raiz, { mesas, alElegir }) → { pintar(estados, elegida), etiquetas(fn) } */
import { icono } from './iconos.js?v=202611241732';

const SILLAS = {
  redonda: [[0, -30], [0, 30]],
  cuadrada: [[-34, 0], [34, 0], [0, -34], [0, 34]],
  larga: [[-34, -30], [0, -30], [34, -30], [-34, 30], [0, 30], [34, 30]],
  larga8: [[-51, -30], [-17, -30], [17, -30], [51, -30], [-51, 30], [-17, 30], [17, 30], [51, 30]],
  alta: [[-26, 0], [26, 0]]
};
function forma(m) {
  if (m.forma === 'redonda') return '<circle r="20"/>';
  if (m.forma === 'alta') return '<circle r="15"/>';
  if (m.forma === 'cuadrada') return '<rect x="-22" y="-22" width="44" height="44" rx="6"/>';
  if (m.forma === 'larga') return '<rect x="-52" y="-19" width="104" height="38" rx="8"/>';
  return '<rect x="-70" y="-19" width="140" height="38" rx="8"/>';
}

export function crearPlano(raiz, { mesas, alElegir, rotulos, pulsables = false }) {   // pulsables: todas las mesas responden (panel del dueño)
  const mesasSvg = mesas.map(m => `
    <g class="mesa" data-id="${m.id}" transform="translate(${m.x} ${m.y})" role="button" tabindex="-1">
      ${SILLAS[m.forma].map(([x, y]) => `<circle class="silla" cx="${x}" cy="${y}" r="${m.forma === 'alta' ? 6 : 7}"/>`).join('')}
      <g class="tablero">${forma(m)}</g>
      <text class="mesa-id" text-anchor="middle" dy="4">${m.id}</text>
    </g>`).join('');
  raiz.innerHTML = `
    <svg class="plano" viewBox="0 0 600 380" focusable="false">
      <defs>
        <pattern id="suelo" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#F6F0E5"/><path d="M0 0H24V24" fill="none" stroke="rgba(14,35,64,.06)"/></pattern>
        <pattern id="toldo" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="8" height="10" fill="#C8643B" fill-opacity=".85"/><rect x="8" width="8" height="10" fill="#FBF8F2"/></pattern>
      </defs>
      <rect class="pl-terraza" x="8" y="8" width="120" height="364" rx="16"/>
      <rect x="8" y="8" width="120" height="10" fill="url(#toldo)"/>
      <rect class="pl-sala" x="140" y="8" width="300" height="364" rx="14" fill="url(#suelo)"/>
      <rect class="pl-barra-zona" x="452" y="160" width="140" height="212" rx="14" fill="url(#suelo)"/>
      <rect class="pl-barra" x="550" y="172" width="28" height="186" rx="8"/>
      <rect class="pl-cocina" x="452" y="8" width="140" height="140" rx="14"/>
      <g transform="translate(522 70)" class="pl-icono">${icono('llama', { tam: 30 }).replace('<svg', '<svg x="-15" y="-15"')}</g>
      <text class="pl-rot" x="522" y="118" text-anchor="middle">${rotulos.cocina}</text>
      <text class="pl-rot pl-rot-zona" x="68" y="362" text-anchor="middle">${rotulos.terraza}</text>
      <text class="pl-rot pl-rot-zona" x="290" y="362" text-anchor="middle">${rotulos.sala}</text>
      <text class="pl-rot pl-rot-zona" x="500" y="362" text-anchor="middle">${rotulos.barra}</text>
      <path class="pl-puerta" d="M140 196 L140 232"/>
      <text class="pl-rot pl-entrada" x="146" y="252">${rotulos.entrada} →</text>
      <circle class="pl-planta" cx="30" cy="40" r="11"/><circle class="pl-planta" cx="108" cy="194" r="9"/><circle class="pl-planta" cx="420" cy="342" r="10"/>
      ${mesasSvg}
    </svg>`;
  const grupos = [...raiz.querySelectorAll('.mesa')];
  const elegir = g => { if (pulsables || g.classList.contains('libre')) alElegir(g.dataset.id); };
  raiz.addEventListener('click', e => { const g = e.target.closest('.mesa'); if (g) elegir(g); });
  raiz.addEventListener('keydown', e => { const g = e.target.closest('.mesa'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); elegir(g); } });
  return {
    // estados: { id: 'libre' | 'ocupada' | 'pequena' | 'grande' } · elegida: id o null · etiqueta(id, estado) → texto accesible
    pintar(estados, elegida, etiqueta) {
      grupos.forEach(g => {
        const id = g.dataset.id, e = estados[id];
        g.setAttribute('class', `mesa ${e}${id === elegida ? ' elegida' : ''}`);
        g.setAttribute('tabindex', pulsables || e === 'libre' ? '0' : '-1');
        g.setAttribute('aria-disabled', String(!pulsables && e !== 'libre'));
        g.setAttribute('aria-pressed', String(id === elegida));
        g.setAttribute('aria-label', etiqueta(id, e));
      });
    }
  };
}
