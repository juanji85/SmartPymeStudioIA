// Snippets JS reutilizables
export const snippetsJSUtiles = {
  "formatearCLP.js": "export function formatearCLP(valor) {\n  return new Intl.NumberFormat(\"es-CL\", {\n    style: \"currency\",\n    currency: \"CLP\",\n    maximumFractionDigits: 0\n  }).format(valor);\n}",
  "validarEmail.js": "export function validarEmail(email) {\n  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);\n}",
  "validarRutSimple.js": "export function limpiarRut(rut = \"\") {\n  return rut.replace(/\\./g, \"\").replace(/-/g, \"\").trim().toUpperCase();\n}\n\nexport function formatearRut(rut = \"\") {\n  const limpio = limpiarRut(rut);\n  if (limpio.length < 2) return rut;\n  const cuerpo = limpio.slice(0, -1);\n  const dv = limpio.slice(-1);\n  return `${cuerpo}-${dv}`;\n}",
  "confirmarAccion.js": "export function confirmarAccion(mensaje = \"¿Confirma la acción?\") {\n  return window.confirm(mensaje);\n}",
  "calcularStockCritico.js": "export function esStockCritico(producto) {\n  return Number(producto.stock) <= Number(producto.stock_minimo);\n}",
  "filtrarTabla.js": "export function filtrarPorTexto(items = [], texto = \"\") {\n  const consulta = texto.toLowerCase().trim();\n  if (!consulta) return items;\n  return items.filter((item) => JSON.stringify(item).toLowerCase().includes(consulta));\n}"
};
