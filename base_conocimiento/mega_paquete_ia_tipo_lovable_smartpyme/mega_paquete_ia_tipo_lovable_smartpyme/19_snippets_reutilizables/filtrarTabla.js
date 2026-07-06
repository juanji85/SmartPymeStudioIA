export function filtrarPorTexto(items = [], texto = "") {
  const consulta = texto.toLowerCase().trim();
  if (!consulta) return items;
  return items.filter((item) => JSON.stringify(item).toLowerCase().includes(consulta));
}
