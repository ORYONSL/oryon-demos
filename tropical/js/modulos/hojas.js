/* ============================================================================
   HOJAS TROPICALES · dibujadas por código (SVG propio, decorativo)
   monstera() · palmera() · platanera() devuelven un <svg> listo para pintar.
   Son decoración (marcos, sombras, transiciones): nunca sustituyen a la foto de un producto.
   ============================================================================ */
let n = 0;
const r = v => Math.round(v * 10) / 10;

/* Monstera: hoja de corazón, más alta que ancha, con cortes en cuña que suben hacia la punta
   y agujeros (fenestras) junto al nervio. «cortes» = cuántos por lado (3 para el logotipo, 5 normal). */
export function monstera({ color = '#2F7D4F', vena = 'rgba(167,211,111,.5)', tallo = true, cortes = 5, clase = '' } = {}) {
  const id = `mo${++n}`;
  const contorno = 'M100 6 C146 6 186 44 190 100 C194 150 170 196 120 204 C110 205 103 196 100 184 C97 196 90 205 80 204 C30 196 6 150 10 100 C14 44 54 6 100 6 Z';
  const ancho = y => 90 * Math.sqrt(Math.max(0, 1 - ((y - 105) / 100) ** 2));
  const ys = cortes === 3 ? [58, 104, 150] : [40, 68, 98, 128, 158];
  let cuñas = '', huecos = '', venas = '';
  ys.forEach((y, i) => {
    const w = ancho(y), medio = 1 - Math.abs(i - (ys.length - 1) / 2) / ys.length, g = 7 + 9 * medio;
    for (const s of [1, -1]) {
      // la cuña nace cerca del nervio y se abre hacia el borde subiendo hacia la punta (como en la hoja real)
      const ox = 100 + s * (w + 10), ix = 100 + s * w * (cortes === 3 ? .3 : .26), iy = y + 16;
      cuñas += `<path d="M${r(ox)} ${r(y - g / 2 - 12)} Q${r(100 + s * w * .6)} ${r(y - g * .3 + 2)} ${r(ix)} ${r(iy)} Q${r(100 + s * w * .64)} ${r(y + g * .5 + 8)} ${r(ox)} ${r(y + g / 2 - 4)} Z" />`;
      if (cortes === 5 && i > 0 && i < 4) {
        const hx = 100 + s * w * .17, hy = y - 8;
        huecos += `<ellipse cx="${r(hx)}" cy="${r(hy)}" rx="4.2" ry="9" transform="rotate(${s * -30} ${r(hx)} ${r(hy)})" />`;
      }
      venas += `<path d="M100 ${r(y - 2)} Q${r(100 + s * w * .45)} ${r(y - 8)} ${r(100 + s * (w - 6))} ${r(y - 20)}" />`;
    }
  });
  return `<svg class="hoja hoja-monstera ${clase}" viewBox="0 0 200 250" aria-hidden="true" focusable="false">
    <defs><mask id="${id}"><path d="${contorno}" fill="#fff"/><g fill="#000">${cuñas}${huecos}</g></mask></defs>
    ${tallo ? `<path d="M100 184 C100 210 97 232 90 250" stroke="${color}" stroke-width="6.5" fill="none" stroke-linecap="round"/>` : ''}
    <g mask="url(#${id})"><path d="${contorno}" fill="${color}"/>
      <path d="M100 186 C101 140 101 70 100 12" stroke="${vena}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <g stroke="${vena}" stroke-width="1.5" fill="none" stroke-linecap="round">${venas}</g></g>
  </svg>`;
}

/* Palmera: tallo arqueado con hojitas finas a los dos lados, inclinadas hacia la punta y caídas por su peso */
export function palmera({ color = '#24603D', clase = '' } = {}) {
  const A = [12, 228], C = [110, -8], B = [276, 150];
  const P = t => [(1 - t) ** 2 * A[0] + 2 * (1 - t) * t * C[0] + t * t * B[0], (1 - t) ** 2 * A[1] + 2 * (1 - t) * t * C[1] + t * t * B[1]];
  const T = t => { const dx = 2 * (1 - t) * (C[0] - A[0]) + 2 * t * (B[0] - C[0]), dy = 2 * (1 - t) * (C[1] - A[1]) + 2 * t * (B[1] - C[1]), l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
  let f = '';
  for (let t = .07; t < .985; t += .027) {
    const [x, y] = P(t), [tx, ty] = T(t), nx = -ty, ny = tx, L = 16 + 78 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.08)), .75);
    for (const s of [1, -1]) {
      let dx = tx * .55 + s * nx * .84, dy = ty * .55 + s * ny * .84 + .42;          // hacia delante, a un lado y algo caída
      const l = Math.hypot(dx, dy); dx /= l; dy /= l;
      const ex = x + dx * L, ey = y + dy * L, cx = x + dx * L * .5 - dy * 6 * s, cy = y + dy * L * .5 + 5;
      f += `<path d="M${r(x)} ${r(y)} Q${r(cx)} ${r(cy)} ${r(ex)} ${r(ey)}" />`;
    }
  }
  return `<svg class="hoja hoja-palmera ${clase}" viewBox="-20 -40 330 340" aria-hidden="true" focusable="false">
    <g stroke="${color}" fill="none" stroke-linecap="round"><path d="M${A.join(' ')} Q${C.join(' ')} ${B.join(' ')}" stroke-width="4.5"/>
    <g stroke-width="4.2">${f}</g></g></svg>`;
}

/* Platanera: hoja larga con nervio central, venas paralelas y algún desgarro */
export function platanera({ color = '#2F7D4F', vena = 'rgba(15,61,46,.28)', clase = '' } = {}) {
  const id = `pl${++n}`;
  const contorno = 'M8 104 C40 40 190 18 296 70 C300 72 300 78 296 80 C200 150 52 166 8 104 Z';
  let venas = '', rasgos = '';
  for (let x = 30; x < 286; x += 9) {
    const yc = 104 - (x - 8) * .118 + Math.sin(x / 40) * 2;
    venas += `<path d="M${x} ${r(yc)} L${x + 22} ${r(yc - 48)}" /><path d="M${x} ${r(yc)} L${x + 20} ${r(yc + 50)}" />`;
  }
  [[92, 'a'], [170, 'b'], [228, 'a']].forEach(([x, lado]) => {
    const yc = 104 - (x - 8) * .118;
    rasgos += lado === 'a' ? `<path d="M${x + 24} ${r(yc - 60)} L${x + 6} ${r(yc - 10)}"/>` : `<path d="M${x + 22} ${r(yc + 62)} L${x + 6} ${r(yc + 12)}"/>`;
  });
  return `<svg class="hoja hoja-platanera ${clase}" viewBox="0 0 300 170" aria-hidden="true" focusable="false">
    <defs><mask id="${id}"><path d="${contorno}" fill="#fff"/><g stroke="#000" stroke-width="2.6">${rasgos}</g></mask></defs>
    <g mask="url(#${id})"><path d="${contorno}" fill="${color}"/>
      <g stroke="${vena}" stroke-width="1.2">${venas}</g>
      <path d="M8 104 C90 80 200 66 298 75" stroke="rgba(246,231,193,.55)" stroke-width="3" fill="none"/></g>
  </svg>`;
}

/* Emblema: una hoja de monstera limpia (3 cortes por lado) en un cuadrado redondeado */
export function emblema({ claro = false, tam = 64 } = {}) {
  const fondo = claro ? '#F6E7C1' : '#0F3D2E', hoja = claro ? '#2F7D4F' : '#A7D36F';
  const cuerpo = monstera({ color: hoja, vena: claro ? 'rgba(246,231,193,.5)' : 'rgba(15,61,46,.35)', tallo: false, cortes: 3 }).replace(/<\/?svg[^>]*>/g, '');
  return `<svg class="emblema" width="${tam}" height="${tam}" viewBox="0 0 100 100" role="img" aria-label="Monstera">
    <rect width="100" height="100" rx="28" fill="${fondo}"/>
    <g transform="translate(19 14) rotate(-12 31 38) scale(.31)">${cuerpo}</g>
  </svg>`;
}
