export function limpiarRut(rut = "") {
  return rut.replace(/\./g, "").replace(/-/g, "").trim().toUpperCase();
}

export function formatearRut(rut = "") {
  const limpio = limpiarRut(rut);
  if (limpio.length < 2) return rut;
  const cuerpo = limpio.slice(0, -1);
  const dv = limpio.slice(-1);
  return `${cuerpo}-${dv}`;
}
