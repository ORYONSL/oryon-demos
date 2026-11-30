/* Utilidades de la carta: textos en el idioma actual, precios, fotos, alérgenos y filtros.
   Los filtros se guardan en este navegador: valen para la carta, el plato del día y «Sorpréndeme». */
import { PLATOS, ALERGENOS } from '../../config/carta.js?v=202611261733';
import { t, idiomaActual, locale } from '../nucleo/i18n.js?v=202611261733';
import { leer, guardar } from '../nucleo/almacen.js?v=202611261733';
import { icono } from './iconos.js?v=202611261733';

export const tx = o => (o && (o[idiomaActual()] ?? o.es)) || '';
export const euros = n => new Intl.NumberFormat(locale(), { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 ? 2 : 0 }).format(n);
export const platoPorId = id => PLATOS.find(p => p.id === id);
export const nombreAlergeno = a => tx(ALERGENOS[a]);
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Foto del plato en dos tamaños (el navegador elige: móvil 480 px, ordenador 900 px)
export const fotoPlato = (p, { tam = '(max-width: 760px) 92vw, 31vw', clase = '', carga = 'lazy' } = {}) => p.foto
  ? `<img class="${clase}" src="${p.foto}.webp" srcset="${p.foto}-peq.webp 480w, ${p.foto}.webp 900w" sizes="${tam}" alt="${esc(tx(p.nombre))}" loading="${carga}" decoding="async">`
  : '';

// Icono de «contiene…» de cada alérgeno
const ICONO = { gluten: 'trigo', lacteos: 'leche', huevo: 'huevo', moluscos: 'moluscos', pescado: 'pescado', crustaceos: 'crustaceos', frutos: 'frutos', sesamo: 'sesamo', soja: 'soja', mostaza: 'mostaza', apio: 'apio', sulfitos: 'sulfitos', cacahuetes: 'cacahuetes', altramuces: 'altramuces' };
export const iconoAlergeno = (a, tam = 17) => icono(ICONO[a] || 'plato', { tam });

export function chipsAlergenos(p, { mini = true } = {}) {
  if (!p.alergenos.length) return `<li class="al ninguno">${t('fi_sin_alergenos')}</li>`;
  return p.alergenos.map(a => mini
    ? `<li class="al mini" title="${nombreAlergeno(a)}">${iconoAlergeno(a, 16)}<span class="sr">${nombreAlergeno(a)}</span></li>`
    : `<li class="al">${iconoAlergeno(a)}<span>${nombreAlergeno(a)}</span></li>`).join('');
}

// Etiquetas que se ven en cada plato (vegano, sin gluten…)
export function etiquetas(p) {
  const e = [];
  if (p.vegano) e.push(['vegano', t('fi_vegano')]);
  else if (p.vegetariano) e.push(['vegetariano', t('fi_vegetariano')]);
  if (!p.alergenos.includes('gluten')) e.push(['', t('fi_sin_gluten')]);
  if (!p.alergenos.includes('lacteos')) e.push(['', t('fi_sin_lactosa')]);
  if (p.picante) e.push(['picante', t('fi_picante')]);
  return e;
}

/* Filtros: { vegano, vegetariano, sinGluten, sinLactosa, excluir: Set de alérgenos } */
export function filtrosGuardados() {
  const o = leer('filtros') || {};
  return { vegano: !!o.vegano, vegetariano: !!o.vegetariano, sinGluten: !!o.sinGluten, sinLactosa: !!o.sinLactosa, excluir: new Set((o.excluir || []).filter(a => ALERGENOS[a])) };
}
export const guardarFiltros = f => guardar('filtros', { ...f, excluir: [...f.excluir] });
export function cumple(p, f) {
  if (f.vegano && !p.vegano) return false;
  if (f.vegetariano && !(p.vegano || p.vegetariano)) return false;
  if (f.sinGluten && p.alergenos.includes('gluten')) return false;
  if (f.sinLactosa && p.alergenos.includes('lacteos')) return false;
  for (const a of f.excluir) if (p.alergenos.includes(a)) return false;
  return true;
}
export const hayFiltros = f => f.vegano || f.vegetariano || f.sinGluten || f.sinLactosa || f.excluir.size > 0;
