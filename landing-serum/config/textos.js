/* ============================================================================
   TEXTOS DE LA INTERFAZ (botones, compra, avisos). La landing va en español; para añadir catalán o
   inglés: añadir «ca» y «en» a cada texto (y a config/producto.js), y a IDIOMAS en js/nucleo/i18n.js.
   ============================================================================ */
export const LOCALES = { es: 'es-ES' };

export const TEXTOS = {
  saltar_contenido: { es: 'Saltar al contenido' },
  p_movimiento: { es: 'Pausar el movimiento' },
  p_movimiento_on: { es: 'Activar el movimiento' },
  // Cuenta atrás
  dias: { es: 'd' }, horas: { es: 'h' }, minutos: { es: 'min' }, segundos: { es: 's' },
  // Packs y compra
  por_unidad: { es: '{precio} por frasco' },
  por_dia: { es: '{precio} al día' },
  ahorras: { es: 'Ahorras {ahorro} frente a comprarlos sueltos' },
  precio_lanzamiento: { es: 'Precio de lanzamiento: −{descuento} %' },
  envio_gratis: { es: 'Envío gratis' },
  envio_desde: { es: 'Envío {precio} · gratis desde 2' },
  elegir_pack: { es: 'Elige tu pack' },
  lo_quiero_total: { es: 'Lo quiero · {total}' },
  desde: { es: 'desde {precio} por frasco' },
  compra_titulo: { es: 'Tu pedido' },
  compra_pack: { es: 'Pack' },
  compra_entrega: { es: 'Entrega' },
  compra_casa: { es: 'Envío a casa (24-48 h)' },
  compra_estudio: { es: 'Recogida en el estudio' },
  compra_gratis: { es: 'Gratis' },
  compra_datos: { es: 'Tus datos' },
  compra_nombre: { es: 'Nombre' },
  compra_telefono: { es: 'Teléfono' },
  compra_subtotal: { es: 'Productos' },
  compra_envio: { es: 'Envío' },
  compra_total: { es: 'Total' },
  compra_confirmar: { es: 'Confirmar pedido · {total}' },
  compra_aviso: { es: 'Simulación: no se cobra, no se envía y no se guarda nada.' },
  compra_falta_nombre: { es: 'Escribe tu nombre' },
  compra_falta_telefono: { es: 'Escribe un teléfono (puede ser inventado: es una demo)' },
  cerrar: { es: 'Cerrar' }
};
