// Matriz de permisos por rol
export const matrizRolesPermisos = {
  "superadministrador": [
    "todo"
  ],
  "administrador": [
    "dashboard.ver",
    "productos.crud",
    "movimientos.crud",
    "clientes.crud",
    "ventas.crud",
    "reportes.ver",
    "usuarios.crud"
  ],
  "operador": [
    "dashboard.ver",
    "productos.ver",
    "movimientos.crear",
    "clientes.crear",
    "ventas.crear",
    "reportes.ver"
  ],
  "consulta": [
    "dashboard.ver",
    "productos.ver",
    "movimientos.ver",
    "clientes.ver",
    "ventas.ver",
    "reportes.ver"
  ]
};
