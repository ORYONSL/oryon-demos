/* Idiomas: los textos viven en config/textos.js.
   En el HTML: data-t="clave" (contenido) y data-t-attr="aria-label:clave;title:otra" (atributos). */
import { TEXTOS, LOCALES } from '../../config/textos.js?v=202612021726';

export const IDIOMAS = ['es'];   // para añadir idiomas: 'ca', 'en' (y sus textos en config/)
const guardado = (() => { try { return localStorage.getItem('serum-idioma'); } catch (e) { return null; } })();
const delNavegador = (navigator.language || 'es').slice(0, 2);
// ?lang=ca en la dirección manda (enlaces por idioma); si no, el último elegido; si no, el del navegador
const pedido = new URLSearchParams(location.search).get('lang');
let idioma = IDIOMAS.includes(pedido) ? pedido : IDIOMAS.includes(guardado) ? guardado : IDIOMAS.includes(delNavegador) ? delNavegador : 'es';

export const idiomaActual = () => idioma;
export const locale = () => LOCALES[idioma];

export function t(clave, huecos) {
  const e = TEXTOS[clave];
  let s = e ? (e[idioma] ?? e.es) : clave;
  if (huecos) for (const [k, v] of Object.entries(huecos)) s = s.split(`{${k}}`).join(v);
  return s;
}

export function aplicar(raiz = document) {
  raiz.querySelectorAll('[data-t]').forEach(el => { el.innerHTML = t(el.dataset.t); });
  raiz.querySelectorAll('[data-t-attr]').forEach(el => el.dataset.tAttr.split(';').forEach(par => {
    const [attr, clave] = par.split(':').map(s => s.trim());
    if (attr && clave) el.setAttribute(attr, t(clave));
  }));
  document.documentElement.lang = idioma;
  // Título y descripción de la página en el idioma elegido (solo en la página principal)
  if (raiz === document && TEXTOS.meta_titulo && document.querySelector('meta[property="og:title"]')) {
    document.title = t('meta_titulo');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta_desc'));
  }
}

export function cambiar(nuevo) {
  if (!IDIOMAS.includes(nuevo) || nuevo === idioma) return;
  idioma = nuevo;
  try { localStorage.setItem('serum-idioma', nuevo); } catch (e) {}
  aplicar();
  window.dispatchEvent(new CustomEvent('idioma', { detail: nuevo }));
}
