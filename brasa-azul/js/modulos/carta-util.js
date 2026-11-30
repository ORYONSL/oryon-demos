/* Utilidades de la carta: textos en el idioma actual, precios, alérgenos y filtros. */
import { PLATOS, ALERGENOS } from '../../config/carta.js?v=202611241732';
import { t, idiomaActual, locale } from '../nucleo/i18n.js?v=202611241732';
import { icono } from './iconos.js?v=202611241732';

export const tx = o => (o && (o[idiomaActual()] ?? o.es)) || '';
export const euros = n => new Intl.NumberFormat(locale(), { style: 'currency', currency: 'EUR' }).format(n);
export const platoPorId = id => PLATOS.find(p => p.id === id);
export const nombreAlergeno = a => tx(ALERGENOS[a]);

// Icono de «contiene…» para cada alérgeno (los de los filtros «sin…» van tachados aparte)
const ICONO = { gluten: 'trigo', lacteos: 'leche', huevo: 'huevo', moluscos: 'moluscos', pescado: 'pescado', crustaceos: 'crustaceos', frutos: 'frutos', sesamo: 'sesamo', soja: 'soja', mostaza: 'mostaza', apio: 'apio', sulfitos: 'sulfitos', cacahuetes: 'cacahuetes', altramuces: 'altramuces' };
export const iconoAlergeno = (a, tam = 17) => icono(ICONO[a] || 'plato', { tam });

export function chipsAlergenos(p, { mini = false } = {}) {
  if (!p.alergenos.length) return `<li class="al ninguno">${mini ? '—' : t('fi_sin_alergenos')}</li>`;
  return p.alergenos.map(a => mini
    ? `<li class="al mini" title="${nombreAlergeno(a)}">${iconoAlergeno(a, 15)}<span class="sr">${nombreAlergeno(a)}</span></li>`
    : `<li class="al">${iconoAlergeno(a)}<span>${nombreAlergeno(a)}</span></li>`).join('');
}

// Filtros: { sinGluten, sinLactosa, vegetariano, excluir: Set de alérgenos }
export const filtrosVacios = () => ({ sinGluten: false, sinLactosa: false, vegetariano: false, excluir: new Set() });
export function cumple(p, f) {
  if (f.sinGluten && p.alergenos.includes('gluten')) return false;
  if (f.sinLactosa && p.alergenos.includes('lacteos')) return false;
  if (f.vegetariano && !p.vegetariano) return false;
  for (const a of f.excluir) if (p.alergenos.includes(a)) return false;
  return true;
}
export const hayFiltros = f => f.sinGluten || f.sinLactosa || f.vegetariano || f.excluir.size > 0;
export const precioPara = (p, personas) => p.porPersona ? p.precio * personas : p.precio;
