/* Cálculos de precios: los usan la página (al construirla) y la compra (al elegir pack y entrega).
   Así un precio nunca se escribe dos veces a mano y todo cuadra. */
export const euros = n => {
  const s = (Math.round(n * 100) / 100).toFixed(2).replace('.', ',');
  return (s.endsWith(',00') ? s.slice(0, -3) : s) + ' €';
};

export function calcular(producto, pack) {
  const sueltos = producto.packs.find(p => p.unidades === 1)?.precio ?? pack.precio;
  const referencia = producto.precioReferencia * pack.unidades;
  return {
    referencia,                                              // precio de referencia tachado
    porUnidad: pack.precio / pack.unidades,
    porDia: pack.precio / (pack.unidades * producto.diasPorUnidad),
    ahorroSueltos: sueltos * pack.unidades - pack.precio,    // frente a comprar frascos sueltos
    ahorroReferencia: referencia - pack.precio,
    descuento: Math.floor((1 - pack.precio / referencia) * 100),   // hacia abajo: nunca se anuncia más descuento del real
    envioGratis: pack.unidades >= producto.envio.gratisDesde
  };
}

export function total(producto, pack, entrega) {
  const envio = entrega === 'casa' && pack.unidades < producto.envio.gratisDesde ? producto.envio.precio : 0;
  return { subtotal: pack.precio, envio, total: pack.precio + envio };
}

/* «desde 23 € por frasco» */
export const desdePorUnidad = producto => Math.min(...producto.packs.map(p => p.precio / p.unidades));
