// Módulos SaaS reutilizables
export const modulosSaaSCompletos = [
  {
    "id": "productos",
    "nombre": "Gestión de productos",
    "acciones": [
      "crear producto",
      "editar producto",
      "eliminar producto",
      "ver stock",
      "buscar por SKU"
    ],
    "campos": [
      "nombre",
      "sku",
      "categoria",
      "stock",
      "stock_minimo",
      "precio",
      "estado"
    ],
    "permisos": {
      "administrador": [
        "crear",
        "editar",
        "eliminar",
        "ver",
        "exportar"
      ],
      "operador": [
        "crear",
        "editar",
        "ver"
      ],
      "consulta": [
        "ver"
      ]
    },
    "pantallas": [
      "Listado de Gestión de productos",
      "Formulario de Gestión de productos",
      "Detalle de Gestión de productos",
      "Reporte de Gestión de productos"
    ],
    "validaciones": [
      "Validar campo obligatorio: nombre",
      "Validar campo obligatorio: sku",
      "Validar campo obligatorio: categoria",
      "Validar campo obligatorio: stock"
    ]
  },
  {
    "id": "movimientos_stock",
    "nombre": "Movimientos de stock",
    "acciones": [
      "entrada",
      "salida",
      "ajuste",
      "historial",
      "observaciones"
    ],
    "campos": [
      "producto_id",
      "tipo",
      "cantidad",
      "motivo",
      "usuario_id",
      "fecha"
    ],
    "permisos": {
      "administrador": [
        "crear",
        "editar",
        "eliminar",
        "ver",
        "exportar"
      ],
      "operador": [
        "crear",
        "editar",
        "ver"
      ],
      "consulta": [
        "ver"
      ]
    },
    "pantallas": [
      "Listado de Movimientos de stock",
      "Formulario de Movimientos de stock",
      "Detalle de Movimientos de stock",
      "Reporte de Movimientos de stock"
    ],
    "validaciones": [
      "Validar campo obligatorio: producto_id",
      "Validar campo obligatorio: tipo",
      "Validar campo obligatorio: cantidad",
      "Validar campo obligatorio: motivo"
    ]
  },
  {
    "id": "clientes",
    "nombre": "Gestión de clientes",
    "acciones": [
      "registrar cliente",
      "editar cliente",
      "historial",
      "segmentación"
    ],
    "campos": [
      "nombre",
      "rut",
      "correo",
      "telefono",
      "direccion",
      "estado"
    ],
    "permisos": {
      "administrador": [
        "crear",
        "editar",
        "eliminar",
        "ver",
        "exportar"
      ],
      "operador": [
        "crear",
        "editar",
        "ver"
      ],
      "consulta": [
        "ver"
      ]
    },
    "pantallas": [
      "Listado de Gestión de clientes",
      "Formulario de Gestión de clientes",
      "Detalle de Gestión de clientes",
      "Reporte de Gestión de clientes"
    ],
    "validaciones": [
      "Validar campo obligatorio: nombre",
      "Validar campo obligatorio: rut",
      "Validar campo obligatorio: correo",
      "Validar campo obligatorio: telefono"
    ]
  },
  {
    "id": "ventas",
    "nombre": "Ventas",
    "acciones": [
      "crear venta",
      "detalle venta",
      "descuento",
      "medio de pago",
      "comprobante"
    ],
    "campos": [
      "cliente_id",
      "fecha",
      "total",
      "estado",
      "medio_pago"
    ],
    "permisos": {
      "administrador": [
        "crear",
        "editar",
        "eliminar",
        "ver",
        "exportar"
      ],
      "operador": [
        "crear",
        "editar",
        "ver"
      ],
      "consulta": [
        "ver"
      ]
    },
    "pantallas": [
      "Listado de Ventas",
      "Formulario de Ventas",
      "Detalle de Ventas",
      "Reporte de Ventas"
    ],
    "validaciones": [
      "Validar campo obligatorio: cliente_id",
      "Validar campo obligatorio: fecha",
      "Validar campo obligatorio: total",
      "Validar campo obligatorio: estado"
    ]
  },
  {
    "id": "usuarios",
    "nombre": "Usuarios y roles",
    "acciones": [
      "crear usuario",
      "asignar rol",
      "activar",
      "bloquear",
      "auditar acceso"
    ],
    "campos": [
      "nombre",
      "correo",
      "rol",
      "estado",
      "ultimo_acceso"
    ],
    "permisos": {
      "administrador": [
        "crear",
        "editar",
        "eliminar",
        "ver",
        "exportar"
      ],
      "operador": [
        "crear",
        "editar",
        "ver"
      ],
      "consulta": [
        "ver"
      ]
    },
    "pantallas": [
      "Listado de Usuarios y roles",
      "Formulario de Usuarios y roles",
      "Detalle de Usuarios y roles",
      "Reporte de Usuarios y roles"
    ],
    "validaciones": [
      "Validar campo obligatorio: nombre",
      "Validar campo obligatorio: correo",
      "Validar campo obligatorio: rol",
      "Validar campo obligatorio: estado"
    ]
  },
  {
    "id": "reportes",
    "nombre": "Reportes",
    "acciones": [
      "stock crítico",
      "ventas por mes",
      "productos más movidos",
      "valor inventario"
    ],
    "campos": [
      "fecha_inicio",
      "fecha_fin",
      "tipo_reporte",
      "formato"
    ],
    "permisos": {
      "administrador": [
        "crear",
        "editar",
        "eliminar",
        "ver",
        "exportar"
      ],
      "operador": [
        "crear",
        "editar",
        "ver"
      ],
      "consulta": [
        "ver"
      ]
    },
    "pantallas": [
      "Listado de Reportes",
      "Formulario de Reportes",
      "Detalle de Reportes",
      "Reporte de Reportes"
    ],
    "validaciones": [
      "Validar campo obligatorio: fecha_inicio",
      "Validar campo obligatorio: fecha_fin",
      "Validar campo obligatorio: tipo_reporte",
      "Validar campo obligatorio: formato"
    ]
  },
  {
    "id": "proveedores",
    "nombre": "Proveedores",
    "acciones": [
      "registrar proveedor",
      "asociar productos",
      "órdenes de compra"
    ],
    "campos": [
      "nombre",
      "rut",
      "contacto",
      "telefono",
      "correo"
    ],
    "permisos": {
      "administrador": [
        "crear",
        "editar",
        "eliminar",
        "ver",
        "exportar"
      ],
      "operador": [
        "crear",
        "editar",
        "ver"
      ],
      "consulta": [
        "ver"
      ]
    },
    "pantallas": [
      "Listado de Proveedores",
      "Formulario de Proveedores",
      "Detalle de Proveedores",
      "Reporte de Proveedores"
    ],
    "validaciones": [
      "Validar campo obligatorio: nombre",
      "Validar campo obligatorio: rut",
      "Validar campo obligatorio: contacto",
      "Validar campo obligatorio: telefono"
    ]
  },
  {
    "id": "cotizaciones",
    "nombre": "Cotizaciones",
    "acciones": [
      "crear cotización",
      "enviar",
      "aprobar",
      "convertir a venta"
    ],
    "campos": [
      "cliente_id",
      "fecha",
      "total",
      "estado"
    ],
    "permisos": {
      "administrador": [
        "crear",
        "editar",
        "eliminar",
        "ver",
        "exportar"
      ],
      "operador": [
        "crear",
        "editar",
        "ver"
      ],
      "consulta": [
        "ver"
      ]
    },
    "pantallas": [
      "Listado de Cotizaciones",
      "Formulario de Cotizaciones",
      "Detalle de Cotizaciones",
      "Reporte de Cotizaciones"
    ],
    "validaciones": [
      "Validar campo obligatorio: cliente_id",
      "Validar campo obligatorio: fecha",
      "Validar campo obligatorio: total",
      "Validar campo obligatorio: estado"
    ]
  },
  {
    "id": "soporte",
    "nombre": "Soporte",
    "acciones": [
      "crear ticket",
      "asignar prioridad",
      "responder",
      "cerrar"
    ],
    "campos": [
      "cliente_id",
      "asunto",
      "prioridad",
      "estado",
      "responsable"
    ],
    "permisos": {
      "administrador": [
        "crear",
        "editar",
        "eliminar",
        "ver",
        "exportar"
      ],
      "operador": [
        "crear",
        "editar",
        "ver"
      ],
      "consulta": [
        "ver"
      ]
    },
    "pantallas": [
      "Listado de Soporte",
      "Formulario de Soporte",
      "Detalle de Soporte",
      "Reporte de Soporte"
    ],
    "validaciones": [
      "Validar campo obligatorio: cliente_id",
      "Validar campo obligatorio: asunto",
      "Validar campo obligatorio: prioridad",
      "Validar campo obligatorio: estado"
    ]
  },
  {
    "id": "suscripciones",
    "nombre": "Suscripciones",
    "acciones": [
      "plan",
      "fecha pago",
      "estado",
      "renovación",
      "corte servicio"
    ],
    "campos": [
      "cliente_id",
      "plan_id",
      "monto",
      "fecha_vencimiento",
      "estado"
    ],
    "permisos": {
      "administrador": [
        "crear",
        "editar",
        "eliminar",
        "ver",
        "exportar"
      ],
      "operador": [
        "crear",
        "editar",
        "ver"
      ],
      "consulta": [
        "ver"
      ]
    },
    "pantallas": [
      "Listado de Suscripciones",
      "Formulario de Suscripciones",
      "Detalle de Suscripciones",
      "Reporte de Suscripciones"
    ],
    "validaciones": [
      "Validar campo obligatorio: cliente_id",
      "Validar campo obligatorio: plan_id",
      "Validar campo obligatorio: monto",
      "Validar campo obligatorio: fecha_vencimiento"
    ]
  }
];
