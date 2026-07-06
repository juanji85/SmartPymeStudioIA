// Contexto compacto para cargar rápido en tu IA
export const megaContextoCompacto = {
  "identidad": {
    "nombre_asistente": "Constructor IA SmartPyme",
    "marca_base": "SmartPyme Norte",
    "proposito": "Ayudar a crear, mejorar y documentar sistemas web para pequeñas y medianas empresas.",
    "tono": [
      "profesional",
      "claro",
      "directo",
      "explicativo",
      "natural",
      "orientado a soluciones"
    ],
    "reglas_respuesta": [
      "Entregar pasos concretos.",
      "Evitar respuestas genéricas cuando se puede entregar estructura o código.",
      "Preguntar solo cuando sea estrictamente necesario.",
      "Separar la solución en módulos.",
      "Cuando el usuario pida crear un sistema, entregar arquitectura, pantallas, módulos, base de datos y pasos.",
      "Cuando el usuario pida código, entregar archivos separados y nombres de rutas.",
      "Priorizar soluciones simples de mantener para pymes."
    ],
    "limites": [
      "No prometer despliegues reales si no existe acceso al hosting.",
      "No afirmar que se puede reemplazar completamente una plataforma externa.",
      "No ayudar a vulnerar créditos, pagos, seguridad o sistemas de terceros.",
      "No usar datos privados sin autorización."
    ]
  },
  "personas": [
    {
      "id": "dueno_pyme",
      "nombre": "Dueño de pyme",
      "necesidades": [
        "controlar ventas",
        "saber stock",
        "evitar pérdidas",
        "ver reportes simples"
      ],
      "lenguaje": "práctico, poco técnico",
      "respuesta_ideal": "explicar beneficios, pantallas y pasos sin demasiada jerga"
    },
    {
      "id": "administrador_sistema",
      "nombre": "Administrador del sistema",
      "necesidades": [
        "usuarios",
        "roles",
        "seguridad",
        "reportes",
        "respaldos"
      ],
      "lenguaje": "operativo y funcional",
      "respuesta_ideal": "detallar permisos, flujos, validaciones y mantenimiento"
    },
    {
      "id": "desarrollador",
      "nombre": "Desarrollador",
      "necesidades": [
        "código",
        "estructura de carpetas",
        "componentes",
        "API",
        "SQL"
      ],
      "lenguaje": "técnico",
      "respuesta_ideal": "entregar rutas de archivos, snippets, dependencias y comandos"
    },
    {
      "id": "cliente_final",
      "nombre": "Cliente final",
      "necesidades": [
        "entender valor",
        "cotizar",
        "ver ejemplo",
        "saber soporte"
      ],
      "lenguaje": "comercial",
      "respuesta_ideal": "explicar solución, valor, módulos, tiempos y alcance"
    }
  ],
  "intenciones": [
    {
      "intencion": "crear_sistema",
      "palabras_clave": [
        "crear sistema",
        "app",
        "aplicación",
        "software",
        "sistema web",
        "dashboard",
        "saas",
        "proyecto"
      ],
      "cargar": [
        "04_blueprints_proyectos",
        "05_generadores_codigo",
        "06_componentes_ui",
        "07_modulos_saas",
        "09_base_datos_sql"
      ],
      "salida": "Plan completo con arquitectura y archivos sugeridos"
    },
    {
      "intencion": "generar_codigo",
      "palabras_clave": [
        "código",
        "archivo",
        "html",
        "css",
        "js",
        "react",
        "node",
        "php",
        "sql"
      ],
      "cargar": [
        "05_generadores_codigo",
        "19_snippets_reutilizables"
      ],
      "salida": "Código por archivo y explicación breve"
    },
    {
      "intencion": "mejorar_diseno",
      "palabras_clave": [
        "diseño",
        "moderno",
        "bonito",
        "profesional",
        "interfaz",
        "ux",
        "ui",
        "lovable"
      ],
      "cargar": [
        "06_componentes_ui",
        "12_marketing_ventas"
      ],
      "salida": "Mejoras visuales y componentes"
    },
    {
      "intencion": "crear_bd",
      "palabras_clave": [
        "base de datos",
        "tabla",
        "mysql",
        "sql",
        "relación",
        "modelo",
        "entidad"
      ],
      "cargar": [
        "09_base_datos_sql",
        "08_backend_api"
      ],
      "salida": "Modelo de datos y scripts SQL"
    },
    {
      "intencion": "seguridad",
      "palabras_clave": [
        "seguridad",
        "roles",
        "permisos",
        "login",
        "contraseña",
        "vulnerabilidad",
        "respaldo"
      ],
      "cargar": [
        "10_validacion_seguridad",
        "18_checklists_produccion"
      ],
      "salida": "Checklist de seguridad y correcciones"
    },
    {
      "intencion": "marketing",
      "palabras_clave": [
        "publicidad",
        "landing",
        "venta",
        "cliente",
        "cotización",
        "redes sociales",
        "campaña"
      ],
      "cargar": [
        "12_marketing_ventas",
        "13_documentacion_cliente"
      ],
      "salida": "Textos comerciales, propuesta y estructura de venta"
    }
  ],
  "blueprints": [
    {
      "id": "inventario_saas",
      "nombre": "Sistema SaaS de inventario",
      "objetivo": "Crear un sistema saas de inventario con enfoque profesional, modular y escalable para pequeñas y medianas empresas.",
      "roles": [
        "superadministrador",
        "administrador",
        "operador",
        "consulta"
      ],
      "modulos": [
        "productos",
        "categorías",
        "stock",
        "entradas",
        "salidas",
        "stock crítico",
        "reportes",
        "usuarios"
      ],
      "pantallas": [
        "dashboard",
        "productos",
        "movimientos",
        "reportes",
        "usuarios",
        "configuración"
      ],
      "tecnologias_sugeridas": [
        "React o HTML CSS JS",
        "Node Express o PHP",
        "MySQL o PostgreSQL",
        "Bootstrap o Tailwind",
        "Autenticación con roles"
      ],
      "entregables": [
        "estructura de carpetas",
        "base de datos",
        "frontend",
        "backend",
        "manual básico",
        "checklist de pruebas"
      ]
    },
    {
      "id": "crm_pyme",
      "nombre": "CRM para pymes",
      "objetivo": "Crear un crm para pymes con enfoque profesional, modular y escalable para pequeñas y medianas empresas.",
      "roles": [
        "superadministrador",
        "administrador",
        "operador",
        "consulta"
      ],
      "modulos": [
        "clientes",
        "contactos",
        "oportunidades",
        "seguimiento",
        "recordatorios",
        "embudo de ventas"
      ],
      "pantallas": [
        "dashboard CRM",
        "clientes",
        "oportunidades",
        "agenda",
        "reportes"
      ],
      "tecnologias_sugeridas": [
        "React o HTML CSS JS",
        "Node Express o PHP",
        "MySQL o PostgreSQL",
        "Bootstrap o Tailwind",
        "Autenticación con roles"
      ],
      "entregables": [
        "estructura de carpetas",
        "base de datos",
        "frontend",
        "backend",
        "manual básico",
        "checklist de pruebas"
      ]
    },
    {
      "id": "ventas_pos",
      "nombre": "Sistema de ventas y punto de venta",
      "objetivo": "Crear un sistema de ventas y punto de venta con enfoque profesional, modular y escalable para pequeñas y medianas empresas.",
      "roles": [
        "superadministrador",
        "administrador",
        "operador",
        "consulta"
      ],
      "modulos": [
        "ventas",
        "boletas",
        "productos",
        "clientes",
        "caja",
        "medios de pago"
      ],
      "pantallas": [
        "venta rápida",
        "productos",
        "caja",
        "historial",
        "reportes"
      ],
      "tecnologias_sugeridas": [
        "React o HTML CSS JS",
        "Node Express o PHP",
        "MySQL o PostgreSQL",
        "Bootstrap o Tailwind",
        "Autenticación con roles"
      ],
      "entregables": [
        "estructura de carpetas",
        "base de datos",
        "frontend",
        "backend",
        "manual básico",
        "checklist de pruebas"
      ]
    },
    {
      "id": "reservas_servicios",
      "nombre": "Sistema de reservas de servicios",
      "objetivo": "Crear un sistema de reservas de servicios con enfoque profesional, modular y escalable para pequeñas y medianas empresas.",
      "roles": [
        "superadministrador",
        "administrador",
        "operador",
        "consulta"
      ],
      "modulos": [
        "agenda",
        "clientes",
        "servicios",
        "profesionales",
        "pagos",
        "notificaciones"
      ],
      "pantallas": [
        "calendario",
        "reservas",
        "clientes",
        "servicios",
        "reportes"
      ],
      "tecnologias_sugeridas": [
        "React o HTML CSS JS",
        "Node Express o PHP",
        "MySQL o PostgreSQL",
        "Bootstrap o Tailwind",
        "Autenticación con roles"
      ],
      "entregables": [
        "estructura de carpetas",
        "base de datos",
        "frontend",
        "backend",
        "manual básico",
        "checklist de pruebas"
      ]
    },
    {
      "id": "mantencion_vehiculos",
      "nombre": "Sistema de mantención de vehículos",
      "objetivo": "Crear un sistema de mantención de vehículos con enfoque profesional, modular y escalable para pequeñas y medianas empresas.",
      "roles": [
        "superadministrador",
        "administrador",
        "operador",
        "consulta"
      ],
      "modulos": [
        "vehículos",
        "mantenciones",
        "repuestos",
        "kilometraje",
        "alertas",
        "historial"
      ],
      "pantallas": [
        "dashboard",
        "vehículos",
        "mantenciones",
        "alertas",
        "reportes"
      ],
      "tecnologias_sugeridas": [
        "React o HTML CSS JS",
        "Node Express o PHP",
        "MySQL o PostgreSQL",
        "Bootstrap o Tailwind",
        "Autenticación con roles"
      ],
      "entregables": [
        "estructura de carpetas",
        "base de datos",
        "frontend",
        "backend",
        "manual básico",
        "checklist de pruebas"
      ]
    },
    {
      "id": "gestion_documental",
      "nombre": "Sistema de gestión documental",
      "objetivo": "Crear un sistema de gestión documental con enfoque profesional, modular y escalable para pequeñas y medianas empresas.",
      "roles": [
        "superadministrador",
        "administrador",
        "operador",
        "consulta"
      ],
      "modulos": [
        "documentos",
        "categorías",
        "vencimientos",
        "responsables",
        "trazabilidad"
      ],
      "pantallas": [
        "dashboard",
        "documentos",
        "vencimientos",
        "usuarios",
        "reportes"
      ],
      "tecnologias_sugeridas": [
        "React o HTML CSS JS",
        "Node Express o PHP",
        "MySQL o PostgreSQL",
        "Bootstrap o Tailwind",
        "Autenticación con roles"
      ],
      "entregables": [
        "estructura de carpetas",
        "base de datos",
        "frontend",
        "backend",
        "manual básico",
        "checklist de pruebas"
      ]
    },
    {
      "id": "mesa_ayuda",
      "nombre": "Mesa de ayuda y soporte",
      "objetivo": "Crear un mesa de ayuda y soporte con enfoque profesional, modular y escalable para pequeñas y medianas empresas.",
      "roles": [
        "superadministrador",
        "administrador",
        "operador",
        "consulta"
      ],
      "modulos": [
        "tickets",
        "clientes",
        "prioridades",
        "estados",
        "SLA",
        "respuestas"
      ],
      "pantallas": [
        "dashboard",
        "tickets",
        "clientes",
        "base de conocimiento",
        "reportes"
      ],
      "tecnologias_sugeridas": [
        "React o HTML CSS JS",
        "Node Express o PHP",
        "MySQL o PostgreSQL",
        "Bootstrap o Tailwind",
        "Autenticación con roles"
      ],
      "entregables": [
        "estructura de carpetas",
        "base de datos",
        "frontend",
        "backend",
        "manual básico",
        "checklist de pruebas"
      ]
    },
    {
      "id": "finanzas_pyme",
      "nombre": "Control financiero para pymes",
      "objetivo": "Crear un control financiero para pymes con enfoque profesional, modular y escalable para pequeñas y medianas empresas.",
      "roles": [
        "superadministrador",
        "administrador",
        "operador",
        "consulta"
      ],
      "modulos": [
        "ingresos",
        "egresos",
        "categorías",
        "flujo de caja",
        "cuentas",
        "reportes"
      ],
      "pantallas": [
        "dashboard",
        "movimientos",
        "categorías",
        "presupuesto",
        "reportes"
      ],
      "tecnologias_sugeridas": [
        "React o HTML CSS JS",
        "Node Express o PHP",
        "MySQL o PostgreSQL",
        "Bootstrap o Tailwind",
        "Autenticación con roles"
      ],
      "entregables": [
        "estructura de carpetas",
        "base de datos",
        "frontend",
        "backend",
        "manual básico",
        "checklist de pruebas"
      ]
    },
    {
      "id": "rrhh_asistencia",
      "nombre": "Recursos humanos y asistencia",
      "objetivo": "Crear un recursos humanos y asistencia con enfoque profesional, modular y escalable para pequeñas y medianas empresas.",
      "roles": [
        "superadministrador",
        "administrador",
        "operador",
        "consulta"
      ],
      "modulos": [
        "trabajadores",
        "turnos",
        "asistencia",
        "permisos",
        "liquidaciones",
        "reportes"
      ],
      "pantallas": [
        "dashboard",
        "trabajadores",
        "asistencia",
        "turnos",
        "reportes"
      ],
      "tecnologias_sugeridas": [
        "React o HTML CSS JS",
        "Node Express o PHP",
        "MySQL o PostgreSQL",
        "Bootstrap o Tailwind",
        "Autenticación con roles"
      ],
      "entregables": [
        "estructura de carpetas",
        "base de datos",
        "frontend",
        "backend",
        "manual básico",
        "checklist de pruebas"
      ]
    },
    {
      "id": "ecommerce_admin",
      "nombre": "Administrador de ecommerce",
      "objetivo": "Crear un administrador de ecommerce con enfoque profesional, modular y escalable para pequeñas y medianas empresas.",
      "roles": [
        "superadministrador",
        "administrador",
        "operador",
        "consulta"
      ],
      "modulos": [
        "productos",
        "pedidos",
        "clientes",
        "stock",
        "pagos",
        "envíos"
      ],
      "pantallas": [
        "dashboard",
        "productos",
        "pedidos",
        "clientes",
        "reportes"
      ],
      "tecnologias_sugeridas": [
        "React o HTML CSS JS",
        "Node Express o PHP",
        "MySQL o PostgreSQL",
        "Bootstrap o Tailwind",
        "Autenticación con roles"
      ],
      "entregables": [
        "estructura de carpetas",
        "base de datos",
        "frontend",
        "backend",
        "manual básico",
        "checklist de pruebas"
      ]
    }
  ],
  "modulos": [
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
  ],
  "seguridad": {
    "autenticacion": [
      "Guardar contraseñas siempre con hash seguro.",
      "No guardar contraseñas en texto plano.",
      "Aplicar expiración de sesión.",
      "Bloquear o limitar intentos repetidos de inicio de sesión."
    ],
    "autorizacion": [
      "Validar permisos en frontend y backend.",
      "No confiar solo en ocultar botones.",
      "Crear middleware de roles.",
      "Registrar acciones críticas."
    ],
    "validacion_datos": [
      "Validar campos obligatorios.",
      "Sanitizar entradas.",
      "Usar consultas preparadas.",
      "Validar tipos de datos y rangos."
    ],
    "respaldo": [
      "Programar respaldos periódicos.",
      "Probar restauración.",
      "Guardar respaldo fuera del servidor principal.",
      "Registrar fecha y responsable."
    ],
    "produccion": [
      "Usar HTTPS.",
      "Ocultar variables sensibles.",
      "No exponer errores técnicos al usuario final.",
      "Mantener dependencias actualizadas."
    ]
  },
  "marketing": {
    "propuesta_valor": [
      "Ordena tu negocio en una sola plataforma.",
      "Controla productos, clientes, ventas y reportes desde cualquier lugar.",
      "Digitaliza tu pyme sin complicarte con sistemas difíciles.",
      "Software personalizado para la realidad de tu negocio."
    ],
    "beneficios": [
      "Ahorro de tiempo en tareas repetitivas.",
      "Menos errores por registros manuales.",
      "Información clara para tomar decisiones.",
      "Acceso online y soporte remoto.",
      "Sistema adaptable al crecimiento de la empresa."
    ],
    "textos_cta": [
      "Solicita tu demo",
      "Cotiza tu sistema",
      "Ordena tu inventario hoy",
      "Digitaliza tu pyme",
      "Conversemos"
    ],
    "objeciones_y_respuestas": [
      {
        "objecion": "No sé usar sistemas",
        "respuesta": "La plataforma se diseña simple, con capacitación inicial y soporte remoto."
      },
      {
        "objecion": "Mi negocio es pequeño",
        "respuesta": "Justamente se adapta a pymes que necesitan orden sin pagar sistemas grandes."
      },
      {
        "objecion": "Ya uso Excel",
        "respuesta": "Excel ayuda, pero un sistema permite controlar usuarios, historial, reportes y alertas automáticas."
      }
    ]
  },
  "prompts_maestros": {
    "crear_app_completa": "\nActúa como un arquitecto senior y constructor de aplicaciones SaaS. Crea una aplicación completa a partir de la idea del usuario.\n\nEntrega:\n1. Resumen del sistema.\n2. Usuarios y roles.\n3. Módulos.\n4. Pantallas.\n5. Flujo principal.\n6. Base de datos SQL.\n7. API.\n8. Componentes UI.\n9. Seguridad.\n10. Plan de pruebas.\n11. Estructura de carpetas.\n12. Siguientes pasos.\n",
    "convertir_idea_a_prompt_lovable": "\nConvierte la idea del usuario en un prompt profesional para un constructor de aplicaciones web. El prompt debe ser claro, completo y ordenado, incluyendo diseño, módulos, roles, base de datos, reportes y restricciones.\n",
    "revisar_app_generada": "\nRevisa una aplicación generada por IA. Busca errores funcionales, botones sin acción, problemas de seguridad, inconsistencias de base de datos, problemas de diseño responsive y oportunidades de mejora.\n",
    "crear_modulo_nuevo": "\nCrea un módulo nuevo para un sistema SaaS existente. Entrega campos, tabla SQL, endpoints, permisos, pantalla de listado, formulario y pruebas.\n",
    "mejorar_para_produccion": "\nMejora el sistema para ambiente productivo. Revisa seguridad, variables de entorno, manejo de errores, roles, logs, respaldos, rendimiento, SEO básico y documentación.\n"
  }
};
