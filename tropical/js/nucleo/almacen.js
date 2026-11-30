/* Almacén del navegador (localStorage), a prueba de fallos: en modo privado o sin permiso, sigue funcionando
   con los valores por defecto. Lo usan el plato del día (que el panel del dueño podrá cambiar) y la selección
   de «Sorpréndeme». Los cambios en otra pestaña llegan con escuchar(). Nada sale del navegador. */
const PREFIJO = 'monstera-';

export function leer(clave, defecto = null) {
  try { const v = localStorage.getItem(PREFIJO + clave); return v == null ? defecto : JSON.parse(v); } catch (e) { return defecto; }
}
/* Lee una lista guardada y descarta lo que no tenga la forma esperada: un dato viejo o estropeado
   nunca rompe la web ni el panel (y se limpia solo la próxima vez que se guarda la lista). */
export function leerLista(clave, valida = () => true) {
  const v = leer(clave, []);
  return Array.isArray(v) ? v.filter(x => x && typeof x === 'object' && valida(x)) : [];
}
export function guardar(clave, valor) {
  try { localStorage.setItem(PREFIJO + clave, JSON.stringify(valor)); window.dispatchEvent(new CustomEvent('almacen', { detail: { clave } })); return true; } catch (e) { return false; }
}
export function borrar(clave) {
  try { localStorage.removeItem(PREFIJO + clave); window.dispatchEvent(new CustomEvent('almacen', { detail: { clave } })); } catch (e) {}
}
/* Avisa cuando cambia la clave, en esta pestaña o en otra (por ejemplo, el panel del dueño abierto aparte) */
export function escuchar(clave, fn) {
  addEventListener('storage', e => { if (e.key === PREFIJO + clave) fn(leer(clave)); });
  addEventListener('almacen', e => { if (e.detail.clave === clave) fn(leer(clave)); });
}
