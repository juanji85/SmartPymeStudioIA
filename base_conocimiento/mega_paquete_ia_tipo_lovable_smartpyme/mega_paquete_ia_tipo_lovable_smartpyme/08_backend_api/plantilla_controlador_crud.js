export function crearControladorCRUD(nombreEntidad = "registro") {
  return `
export async function listar(req, res) {
  try {
    res.json({ ok: true, mensaje: "Listado de ${nombreEntidad}", data: [] });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: "Error al listar ${nombreEntidad}" });
  }
}

export async function crear(req, res) {
  try {
    res.status(201).json({ ok: true, mensaje: "${nombreEntidad} creado correctamente", data: req.body });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: "Error al crear ${nombreEntidad}" });
  }
}

export async function actualizar(req, res) {
  try {
    res.json({ ok: true, mensaje: "${nombreEntidad} actualizado correctamente", data: req.body });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: "Error al actualizar ${nombreEntidad}" });
  }
}

export async function eliminar(req, res) {
  try {
    res.json({ ok: true, mensaje: "${nombreEntidad} eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: "Error al eliminar ${nombreEntidad}" });
  }
}
`;
}
