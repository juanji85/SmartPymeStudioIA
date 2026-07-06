export function generarCrudBasico(entidad = "producto", campos = ["nombre", "descripcion"]) {
  const nombre = entidad.toLowerCase();
  const plural = `${nombre}s`;

  return {
    modelo: `const ${nombre} = { ${campos.map(c => `${c}: ""`).join(", ")} };`,
    rutas: [
      `GET /api/${plural}`,
      `GET /api/${plural}/:id`,
      `POST /api/${plural}`,
      `PUT /api/${plural}/:id`,
      `DELETE /api/${plural}/:id`
    ],
    validaciones: campos.map((campo) => `${campo} es obligatorio`),
    permisos: {
      listar: ["administrador", "operador", "consulta"],
      crear: ["administrador", "operador"],
      editar: ["administrador", "operador"],
      eliminar: ["administrador"]
    }
  };
}
