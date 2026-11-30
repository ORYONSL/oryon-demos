/* Tema de marca: pasa los colores y las tipografías de config/negocio.js a variables CSS.
   Así, para otro cliente basta con cambiar la configuración. */
import { NEGOCIO } from '../../config/negocio.js?v=202611241732';

export function aplicarTema(n = NEGOCIO) {
  const r = document.documentElement.style, { colores, tipografias } = n.marca;
  for (const [k, v] of Object.entries(colores)) r.setProperty(`--${k}`, v);
  r.setProperty('--f-tit', `'${tipografias.titulos.familia}', 'Iowan Old Style', Georgia, serif`);
  r.setProperty('--f-txt', `'${tipografias.texto.familia}', system-ui, -apple-system, 'Segoe UI', sans-serif`);
  if (!document.querySelector('link[data-fuentes]')) {
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.dataset.fuentes = '';
    l.href = `https://fonts.googleapis.com/css2?family=${tipografias.titulos.google}&family=${tipografias.texto.google}&display=swap`;
    document.head.appendChild(l);
  }
}

/* Contraste entre dos colores (norma WCAG). Se usa en la guía para comprobar la legibilidad. */
export function contraste(a, b) {
  const lum = hex => { const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const [x, y] = [lum(a), lum(b)].sort((m, k) => k - m);
  return (x + .05) / (y + .05);
}
