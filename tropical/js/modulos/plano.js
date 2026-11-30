/* PLANO DE LA TERRAZA · dibujo propio en SVG (componente reutilizable; el dibujo es de Monstera).
   De arriba abajo: paseo y entrada, zona chill (sin reserva) y barra de cócteles, mesas bajo las palmeras,
   camas balinesas en la arena y el mar. Cada sitio reservable es un botón (ratón, dedo o teclado)
   con su estado: libre, ocupado, pequeño, para grupos o elegido.
   crearPlano(raiz, { mesas, alElegir, rotulos }) → { pintar(estados, elegida, etiqueta), rotular(rotulos) } */

const SILLAS = {
  redonda: [[0, -30], [0, 30]],
  cuadrada: [[-34, 0], [34, 0], [0, -34], [0, 34]],
  larga: [[-34, -30], [0, -30], [34, -30], [-34, 30], [0, 30], [34, 30]],
  larga8: [[-51, -30], [-17, -30], [17, -30], [51, -30], [-51, 30], [-17, 30], [17, 30], [51, 30]],
  cama: [[-31, -21], [31, -21], [-31, 21], [31, 21]],    // los postes del dosel
  barra: []
};
function forma(m) {
  if (m.forma === 'redonda') return '<circle r="20"/>';
  if (m.forma === 'cuadrada') return '<rect x="-22" y="-22" width="44" height="44" rx="6"/>';
  if (m.forma === 'larga') return '<rect x="-52" y="-19" width="104" height="38" rx="8"/>';
  if (m.forma === 'larga8') return '<rect x="-70" y="-19" width="140" height="38" rx="8"/>';
  if (m.forma === 'cama') return '<rect x="-30" y="-20" width="60" height="40" rx="9"/>';
  return '<rect x="-19" y="-12" width="38" height="24" rx="12"/>';   // pareja de taburetes
}
const palmera = (x, y, r = 30) => `<g class="pl-palmera" transform="translate(${x} ${y})">${[0, 60, 120, 180, 240, 300].map(g => `<ellipse rx="${r * .22}" ry="${r * .62}" transform="rotate(${g}) translate(0 ${-r * .5})"/>`).join('')}<circle r="${r * .14}" class="pl-tronco"/></g>`;

export function crearPlano(raiz, { mesas, alElegir, rotulos, pulsables = false }) {   // pulsables: todos responden (panel del dueño)
  const mesasSvg = mesas.map(m => `
    <g class="mesa ${m.forma}" data-id="${m.id}" transform="translate(${m.x} ${m.y})" role="button" tabindex="-1">
      ${SILLAS[m.forma].map(([x, y]) => `<circle class="silla" cx="${x}" cy="${y}" r="${m.forma === 'cama' ? 3.5 : 7}"/>`).join('')}
      <g class="tablero">${forma(m)}</g>
      ${m.forma === 'cama' ? '<path class="cojin" d="M-22 -11h16M6 -11h16"/>' : ''}
      <text class="mesa-id" text-anchor="middle" dy="${m.forma === 'cama' ? 9 : 4}">${m.id}</text>
    </g>`).join('');
  const pufs = [[34, 74], [62, 62], [92, 66], [118, 82], [34, 112], [64, 124], [96, 122], [122, 108]].map(([x, y]) => `<circle class="pl-puf" cx="${x}" cy="${y}" r="10"/>`).join('');
  raiz.innerHTML = `
    <svg class="plano" viewBox="0 0 600 420" focusable="false">
      <defs>
        <pattern id="tablas" width="600" height="14" patternUnits="userSpaceOnUse"><rect width="600" height="14" fill="#F1E2C4"/><path d="M0 13.5H600" stroke="rgba(120, 84, 40, .12)"/></pattern>
        <pattern id="arena" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#F6E7C1"/><circle cx="4" cy="5" r=".9" fill="rgba(160, 120, 60, .25)"/><circle cx="13" cy="12" r=".8" fill="rgba(160, 120, 60, .2)"/></pattern>
      </defs>
      <rect class="pl-paseo" x="0" y="0" width="600" height="36"/>
      <rect x="0" y="36" width="600" height="276" fill="url(#tablas)"/>
      <rect x="0" y="312" width="600" height="70" fill="url(#arena)"/>
      <path class="pl-mar" d="M0 382 Q 25 374 50 382 T 100 382 T 150 382 T 200 382 T 250 382 T 300 382 T 350 382 T 400 382 T 450 382 T 500 382 T 550 382 T 600 382 V420 H0 Z"/>
      <path class="pl-ola" d="M0 398 Q 30 392 60 398 T 120 398 T 180 398 T 240 398 T 300 398 T 360 398 T 420 398 T 480 398 T 540 398 T 600 398"/>
      <rect class="pl-chill" x="12" y="46" width="138" height="96" rx="18"/>
      ${pufs}<rect class="pl-mesita" x="64" y="84" width="34" height="22" rx="8"/>
      <rect class="pl-barra" x="380" y="52" width="214" height="16" rx="8"/>
      ${palmera(176, 236, 34)}${palmera(330, 238, 30)}${palmera(560, 238, 30)}${palmera(170, 62, 26)}
      <path class="pl-puerta" d="M262 36 H338"/>
      <text class="pl-rot pl-entrada" x="300" y="23" text-anchor="middle"></text>
      <text class="pl-rot pl-rot-chill" x="81" y="160" text-anchor="middle"></text>
      <text class="pl-rot" x="487" y="126" text-anchor="middle"></text>
      <text class="pl-rot" x="300" y="150" text-anchor="middle"></text>
      <text class="pl-rot" x="300" y="377" text-anchor="middle"></text>
      <text class="pl-rot pl-rot-mar" x="300" y="414" text-anchor="middle"></text>
      ${mesasSvg}
    </svg>`;
  const grupos = [...raiz.querySelectorAll('.mesa')], rot = [...raiz.querySelectorAll('.pl-rot')];
  const elegir = g => { if (pulsables || g.classList.contains('libre')) alElegir(g.dataset.id); };
  raiz.addEventListener('click', e => { const g = e.target.closest('.mesa'); if (g) elegir(g); });
  raiz.addEventListener('keydown', e => { const g = e.target.closest('.mesa'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); elegir(g); } });
  // Rótulos del dibujo (en el idioma actual): entrada, chill, barra, palmeras, camas, mar
  function rotular(r) { ['entrada', 'chill', 'barra', 'palmeras', 'camas', 'mar'].forEach((k, i) => { rot[i].textContent = r[k] || ''; }); }
  rotular(rotulos);
  return {
    rotular,
    // estados: { id: 'libre' | 'ocupada' | 'pequena' | 'grande' } · elegida: id o null · etiqueta(id, estado) → texto accesible
    pintar(estados, elegida, etiqueta) {
      grupos.forEach(g => {
        const id = g.dataset.id, e = estados[id], forma = g.classList[1];
        g.setAttribute('class', `mesa ${forma} ${e}${id === elegida ? ' elegida' : ''}`);
        g.setAttribute('tabindex', pulsables || e === 'libre' ? '0' : '-1');
        g.setAttribute('aria-disabled', String(!pulsables && e !== 'libre'));
        g.setAttribute('aria-pressed', String(id === elegida));
        g.setAttribute('aria-label', etiqueta(id, e));
      });
    }
  };
}
