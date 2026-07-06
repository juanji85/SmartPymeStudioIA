export function esStockCritico(producto) {
  return Number(producto.stock) <= Number(producto.stock_minimo);
}
