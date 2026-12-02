/* ============================================================================
   MODO GUÍA «¿Cómo funciona esta landing?» · para enseñar a un negocio qué hace cada parte
   Cada nota va en la sección con el mismo id (data-guia="…" en la página).
   Con ?guia=1 en el enlace, la landing se abre con la guía activada.
   ============================================================================ */
export const GUIA = {
  boton: '¿Cómo funciona esta landing?',
  botonCerrar: 'Cerrar la guía',
  titulo: 'Así funciona una landing',
  intro: 'Una landing es una página con un único objetivo: que quien llega desde un anuncio, un código QR o Instagram compre o reserve. Sin menú y sin distracciones. Cada número explica para qué sirve esa parte.',
  notas: [
    { id: 'barra', titulo: 'Urgencia honesta', texto: 'Una oferta con fecha anima a decidir hoy y no «ya lo miraré». Sin inventar que quedan pocas unidades.' },
    { id: 'cabecera', titulo: 'Sin menú', texto: 'Solo el logotipo y un botón: nada que saque al visitante del camino hacia la compra.' },
    { id: 'portada', titulo: 'Titular de 3 segundos', texto: 'Qué es, qué consigues y cuánto cuesta, antes de bajar. Con el producto como protagonista y el botón a la vista.' },
    { id: 'problema', titulo: 'El problema', texto: 'Habla de lo que le pasa al cliente. Si se siente identificado, sigue leyendo.' },
    { id: 'solucion', titulo: 'La solución', texto: 'Beneficios, no características: no «contiene camelia», sino «un brillo que se nota».' },
    { id: 'resultado', titulo: 'Demostrarlo', texto: 'Ver el resultado convence más que contarlo. Aquí, la melena se mueve sola: es la firma visual de la marca.' },
    { id: 'comparar', titulo: 'Antes y después', texto: 'Comparar es de lo que más vende. Siempre marcado como simulación si no es un resultado real.' },
    { id: 'ritual', titulo: 'Quitar dudas', texto: 'Si se ve fácil de usar cada día, hay menos excusas para no comprar (y más para repetir).' },
    { id: 'opiniones', titulo: 'Prueba social', texto: 'Lo que dicen otros clientes pesa más que lo que dice la marca. En una web real, opiniones de verdad.' },
    { id: 'oferta', titulo: 'Oferta clara', texto: 'Tres opciones, la recomendada destacada, el precio por unidad, el ahorro y el coste por día: se decide rápido.' },
    { id: 'garantia', titulo: 'Quitar el miedo', texto: 'La garantía y las preguntas frecuentes responden a lo que frena la compra.' },
    { id: 'cierre', titulo: 'Último empujón', texto: 'Para quien llega al final: el producto, la oferta, la cuenta atrás y el mismo botón de siempre.' },
    { id: 'movil', titulo: 'Botón siempre a mano', texto: 'En el móvil, la barra de compra acompaña todo el recorrido sin tapar nada.' },
    { id: 'automatizaciones', titulo: 'Automatizaciones', texto: 'Al comprar, el pedido llega al WhatsApp del negocio, se anota solo y el cliente recibe su confirmación. Pruébalo con «Lo quiero».' }
  ],
  // Panel comercial: métricas FICTICIAS (más lo que haga quien está mirando la demo, solo en su navegador)
  panel: {
    titulo: 'Panel de la landing',
    aviso: 'Datos ficticios de demostración: así se mide una landing. No son resultados de SUITE.',
    tuyos: 'Tus clics en esta demo también suman.',
    base: { visitas: 1248, clics: 214, compras: 52, packs: { uno: 31, dos: 102, tres: 19 } },
    etiquetas: { visitas: 'Visitas', clics: 'Clics en «Lo quiero»', compras: 'Compras simuladas', conversion: 'Conversión', packs: 'Packs elegidos' }
  }
};
