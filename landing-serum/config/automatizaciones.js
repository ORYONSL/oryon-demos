/* ============================================================================
   DEMOSTRACIÓN DE AUTOMATIZACIONES · lo que pasa después de «Confirmar pedido» en un negocio con ORYON
   Es una SIMULACIÓN LOCAL: no se conecta a nada, no se envía ningún mensaje y no se guarda ningún dato.
   En los textos, {nombre}, {pack}, {total}, {entrega}, {pedido}, {producto} y {fecha} se rellenan con el pedido simulado.
   ============================================================================ */
export const AUTOMATIZACIONES = {
  titulo: 'Pedido recibido. <em>Así trabaja ORYON por detrás.</em>',
  intro: 'Esto es lo que pasaría en el negocio en los segundos siguientes, sin que nadie haga nada a mano.',
  pasos: [
    { id: 'pedido', icono: 'pedido', etiqueta: 'Tienda online', titulo: 'Pedido {pedido} recibido',
      detalle: '{pack} de {producto} · {total} · {entrega}', beneficio: 'Cobra con tarjeta o Bizum mientras el negocio atiende… o duerme.' },
    { id: 'whatsapp', icono: 'whatsapp', etiqueta: 'WhatsApp del negocio', titulo: 'Aviso al instante',
      mensaje: '🛍️ Nuevo pedido {pedido}\n{nombre} · {pack} · {total}\n{entrega}', beneficio: 'El negocio se entera en el momento, sin mirar el correo.' },
    { id: 'hoja', icono: 'hoja', etiqueta: 'Google Sheets · Hoja de pedidos', titulo: 'Se anota solo',
      columnas: ['Fecha', 'Pedido', 'Cliente', 'Pack', 'Total', 'Entrega'], beneficio: 'Todos los pedidos ordenados, sin copiar nada a mano.' },
    { id: 'confirmacion', icono: 'correo', etiqueta: 'WhatsApp o correo al cliente', titulo: 'Confirmación al cliente',
      mensaje: 'Hola, {nombre}: ¡gracias por tu pedido! Tu {producto} {entregaFrase}.', beneficio: 'El cliente se queda tranquilo y confía en la marca.' },
    { id: 'carrito', icono: 'reloj', etiqueta: 'Automatización alternativa', titulo: 'Si alguien deja la compra a medias',
      mensaje: '¿Te ayudamos a terminar tu pedido? Tu {producto} te espera.', cuando: 'a las 2 horas', beneficio: 'Recupera ventas que se iban a perder.', alternativa: true },
    { id: 'recompra', icono: 'calendario', etiqueta: 'Recordatorio de recompra', titulo: 'A los 55 días, antes de que se acabe',
      mensaje: '¿Se te está acabando el {producto}? Repítelo con un clic.', hitos: [['Día 0', 'Compra'], ['Día 30', 'Lo usa cada mañana'], ['Día 55', 'Aviso de reposición']],
      beneficio: 'Clientes que vuelven solos cada dos meses.' }
  ],
  entregas: { casa: 'Envío a casa', estudio: 'Recogida en el estudio' },
  entregaFrases: { casa: 'llegará a casa en 24-48 h', estudio: 'te espera mañana en el estudio' },
  pie: 'Simulación local: no se ha enviado ningún mensaje ni se ha guardado ningún dato.',
  repetir: 'Repetir la demostración',
  volver: 'Volver a la landing',
  oryon: '¿Quieres esto en tu negocio? Habla con ORYON'
};
