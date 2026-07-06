function normalizarERP(texto) {
  return String(texto || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");
}

const SYSTEM_PROFILES = {
  chilecompra_analizador: {
    id: "chilecompra_analizador",
    nombreBase: "SmartPyme ChileCompra",
    icono: "🇨🇱",
    titulo: "Sistema de análisis ChileCompra",
    subtitulo: "Consulta y análisis local de licitaciones, órdenes de compra, proveedores, rubros frecuentes, productos solicitados y reportes.",
    colorA: "#0ea5e9",
    colorB: "#1d4ed8",
    colorC: "#ef4444",
    modulos: ["dashboard", "licitaciones", "ordenes_compra", "proveedores_mp", "rubros", "productos_solicitados", "reportes", "configuracion"],
    colecciones: ["licitaciones", "ordenes_compra", "proveedores_mp", "rubros", "productos_solicitados"],
    keywords: ["chilecompra", "mercado publico", "mercado público", "licitaciones", "ordenes de compra", "órdenes de compra", "compras publicas", "compras públicas", "proveedores mercado publico", "rubros frecuentes", "api chilecompra", "datos chile", "datos abiertos"],
  },
  erp_general: {
    id: "erp_general",
    nombreBase: "SmartPyme ERP 360",
    icono: "⚡",
    titulo: "ERP integral para pymes",
    subtitulo: "Sistema local con inventario, ventas, compras, clientes, proveedores, personal, asistencia, reportes y configuración.",
    colorA: "#2563eb",
    colorB: "#7c3aed",
    colorC: "#14b8a6",
    modulos: ["dashboard", "productos", "clientes", "proveedores", "ventas", "compras", "empleados", "asistencia", "activos", "tickets", "reportes", "configuracion"],
    colecciones: ["productos", "clientes", "proveedores", "empleados", "activos", "tickets"],
    keywords: ["erp", "sistema de gestion", "sistema gestion", "todo en uno", "administracion", "negocio completo", "empresa completa"],
  },
  inventario_stock: {
    id: "inventario_stock",
    nombreBase: "SmartPyme Inventario",
    icono: "📦",
    titulo: "Sistema de inventario y stock",
    subtitulo: "Control local de productos, SKU, categorías, entradas, salidas, stock crítico, valorización y reportes.",
    colorA: "#0ea5e9",
    colorB: "#2563eb",
    colorC: "#22c55e",
    modulos: ["dashboard", "productos", "proveedores", "compras", "ventas", "activos", "reportes", "configuracion"],
    colecciones: ["productos", "proveedores", "activos"],
    keywords: ["inventario", "stock", "bodega", "almacen", "productos", "sku", "stock critico", "entradas", "salidas"],
  },
  asistencia_personal: {
    id: "asistencia_personal",
    nombreBase: "SmartPyme Asistencia",
    icono: "🕒",
    titulo: "Sistema de asistencia y personal",
    subtitulo: "Gestión local de empleados, turnos, marcas de entrada y salida, atrasos, reportes y conexión futura con biometría.",
    colorA: "#16a34a",
    colorB: "#0f766e",
    colorC: "#f97316",
    modulos: ["dashboard", "empleados", "asistencia", "turnos", "reportes", "configuracion"],
    colecciones: ["empleados", "turnos"],
    keywords: ["asistencia", "personal", "rrhh", "recursos humanos", "biometria", "biometrico", "huella", "marcacion", "entrada", "salida", "turnos"],
  },
  ventas_pos: {
    id: "ventas_pos",
    nombreBase: "SmartPyme POS",
    icono: "🧾",
    titulo: "Sistema de ventas y punto de venta",
    subtitulo: "Venta rápida, clientes, productos, stock, movimientos, caja local y reportes exportables.",
    colorA: "#f97316",
    colorB: "#dc2626",
    colorC: "#2563eb",
    modulos: ["dashboard", "productos", "clientes", "ventas", "caja", "reportes", "configuracion"],
    colecciones: ["productos", "clientes", "caja"],
    keywords: ["pos", "punto de venta", "ventas", "caja", "boleta", "ticket", "mostrador", "carrito", "vender"],
  },
  crm_clientes: {
    id: "crm_clientes",
    nombreBase: "SmartPyme CRM",
    icono: "👥",
    titulo: "CRM de clientes y oportunidades",
    subtitulo: "Gestión local de clientes, contactos, oportunidades, seguimiento comercial, tareas y reportes.",
    colorA: "#8b5cf6",
    colorB: "#6d28d9",
    colorC: "#06b6d4",
    modulos: ["dashboard", "clientes", "oportunidades", "tareas", "tickets", "reportes", "configuracion"],
    colecciones: ["clientes", "oportunidades", "tareas", "tickets"],
    keywords: ["crm", "clientes", "oportunidades", "seguimiento", "comercial", "contactos", "leads", "prospectos"],
  },
  helpdesk_tickets: {
    id: "helpdesk_tickets",
    nombreBase: "SmartPyme HelpDesk",
    icono: "🎧",
    titulo: "Sistema de tickets y soporte",
    subtitulo: "Mesa de ayuda local para registrar solicitudes, prioridades, estados, responsables y reportes.",
    colorA: "#0891b2",
    colorB: "#0e7490",
    colorC: "#f97316",
    modulos: ["dashboard", "clientes", "tickets", "tareas", "reportes", "configuracion"],
    colecciones: ["clientes", "tickets", "tareas"],
    keywords: ["ticket", "tickets", "soporte", "helpdesk", "mesa de ayuda", "incidencias", "requerimientos", "casos"],
  },
  activos_mantenimiento: {
    id: "activos_mantenimiento",
    nombreBase: "SmartPyme Activos",
    icono: "🛠️",
    titulo: "Sistema de activos y mantenimiento",
    subtitulo: "Control local de equipos, vehículos, activos, mantenciones, responsables, vencimientos y reportes.",
    colorA: "#475569",
    colorB: "#0f172a",
    colorC: "#f97316",
    modulos: ["dashboard", "activos", "mantenimientos", "proveedores", "reportes", "configuracion"],
    colecciones: ["activos", "mantenimientos", "proveedores"],
    keywords: ["activos", "mantenimiento", "mantencion", "equipos", "vehiculos", "maquinaria", "reparaciones", "ordenes de trabajo"],
  },
  reservas_agenda: {
    id: "reservas_agenda",
    nombreBase: "SmartPyme Agenda",
    icono: "📅",
    titulo: "Sistema de reservas y agenda",
    subtitulo: "Gestión local de reservas, clientes, horarios, estados, servicios y reportes.",
    colorA: "#db2777",
    colorB: "#be185d",
    colorC: "#2563eb",
    modulos: ["dashboard", "clientes", "reservas", "servicios", "reportes", "configuracion"],
    colecciones: ["clientes", "reservas", "servicios"],
    keywords: ["reservas", "agenda", "citas", "horas", "turnos", "calendario", "booking", "reservar"],
  },
  proyectos_tareas: {
    id: "proyectos_tareas",
    nombreBase: "SmartPyme Proyectos",
    icono: "📌",
    titulo: "Sistema de proyectos y tareas",
    subtitulo: "Control local de proyectos, tareas, responsables, estados, prioridades y seguimiento.",
    colorA: "#4f46e5",
    colorB: "#3730a3",
    colorC: "#22c55e",
    modulos: ["dashboard", "proyectos", "tareas", "clientes", "reportes", "configuracion"],
    colecciones: ["proyectos", "tareas", "clientes"],
    keywords: ["proyectos", "tareas", "kanban", "scrum", "seguimiento", "responsables", "pendientes", "project"],
  },
  finanzas_contabilidad: {
    id: "finanzas_contabilidad",
    nombreBase: "SmartPyme Finanzas",
    icono: "💰",
    titulo: "Sistema financiero básico",
    subtitulo: "Control local de ingresos, gastos, clientes, proveedores, caja, reportes y exportación.",
    colorA: "#059669",
    colorB: "#047857",
    colorC: "#2563eb",
    modulos: ["dashboard", "clientes", "proveedores", "ingresos", "gastos", "caja", "reportes", "configuracion"],
    colecciones: ["clientes", "proveedores", "ingresos", "gastos", "caja"],
    keywords: ["finanzas", "contabilidad", "ingresos", "gastos", "flujo de caja", "cobros", "pagos", "facturacion"],
  },
  hotel_reservas: {
    id: "hotel_reservas",
    nombreBase: "SmartPyme Hotel",
    icono: "🏨",
    titulo: "Sistema hotelero y reservas",
    subtitulo: "Control local de habitaciones, huéspedes, reservas, check in, check out y reportes.",
    colorA: "#0284c7",
    colorB: "#075985",
    colorC: "#14b8a6",
    modulos: ["dashboard", "habitaciones", "clientes", "reservas", "servicios", "reportes", "configuracion"],
    colecciones: ["habitaciones", "clientes", "reservas", "servicios"],
    keywords: ["hotel", "hostal", "alojamiento", "habitaciones", "huespedes", "check in", "check out"],
  },
  clinica_pacientes: {
    id: "clinica_pacientes",
    nombreBase: "SmartPyme Clínica",
    icono: "🏥",
    titulo: "Sistema de clínica y pacientes",
    subtitulo: "Gestión local de pacientes, citas, servicios, fichas básicas, estados y reportes.",
    colorA: "#06b6d4",
    colorB: "#0e7490",
    colorC: "#2563eb",
    modulos: ["dashboard", "pacientes", "reservas", "servicios", "reportes", "configuracion"],
    colecciones: ["pacientes", "reservas", "servicios"],
    keywords: ["clinica", "pacientes", "dental", "medico", "salud", "consulta", "ficha", "tratamientos"],
  },
  educacion_alumnos: {
    id: "educacion_alumnos",
    nombreBase: "SmartPyme Educación",
    icono: "🎓",
    titulo: "Sistema de alumnos y cursos",
    subtitulo: "Gestión local de alumnos, cursos, asistencia, pagos referenciales y reportes.",
    colorA: "#2563eb",
    colorB: "#1d4ed8",
    colorC: "#f59e0b",
    modulos: ["dashboard", "alumnos", "cursos", "asistencia", "pagos", "reportes", "configuracion"],
    colecciones: ["alumnos", "cursos", "pagos"],
    keywords: ["alumnos", "cursos", "colegio", "academia", "educacion", "capacitacion", "preuniversitario"],
  },
  flota_vehiculos: {
    id: "flota_vehiculos",
    nombreBase: "SmartPyme Flota",
    icono: "🚚",
    titulo: "Sistema de flota y vehículos",
    subtitulo: "Control local de vehículos, conductores, mantenciones, documentos, vencimientos y reportes.",
    colorA: "#ea580c",
    colorB: "#9a3412",
    colorC: "#0ea5e9",
    modulos: ["dashboard", "vehiculos", "empleados", "mantenimientos", "reportes", "configuracion"],
    colecciones: ["vehiculos", "empleados", "mantenimientos"],
    keywords: ["flota", "vehiculos", "camiones", "conductores", "revisiones", "patentes", "combustible"],
  },
};

const FIELD_SCHEMAS = {
  productos: [
    ["sku", "SKU", "text"],
    ["nombre", "Producto", "text"],
    ["categoria", "Categoría", "text"],
    ["stock", "Stock", "number"],
    ["minimo", "Stock mínimo", "number"],
    ["precio", "Precio venta", "number"],
    ["costo", "Costo", "number"],
  ],
  clientes: [
    ["nombre", "Nombre", "text"],
    ["rut", "RUT", "text"],
    ["telefono", "Teléfono", "text"],
    ["correo", "Correo", "email"],
    ["direccion", "Dirección", "text"],
  ],
  proveedores: [
    ["empresa", "Empresa", "text"],
    ["rut", "RUT", "text"],
    ["contacto", "Contacto", "text"],
    ["telefono", "Teléfono", "text"],
    ["correo", "Correo", "email"],
  ],
  empleados: [
    ["nombre", "Nombre", "text"],
    ["rut", "RUT", "text"],
    ["cargo", "Cargo", "text"],
    ["area", "Área", "text"],
    ["telefono", "Teléfono", "text"],
    ["estado", "Estado", "text"],
  ],
  turnos: [
    ["nombre", "Turno", "text"],
    ["entrada", "Hora entrada", "time"],
    ["salida", "Hora salida", "time"],
    ["dias", "Días", "text"],
  ],
  activos: [
    ["codigo", "Código", "text"],
    ["nombre", "Activo", "text"],
    ["categoria", "Categoría", "text"],
    ["responsable", "Responsable", "text"],
    ["estado", "Estado", "text"],
    ["vencimiento", "Vencimiento", "date"],
  ],
  tickets: [
    ["folio", "Folio", "text"],
    ["cliente", "Cliente", "text"],
    ["asunto", "Asunto", "text"],
    ["prioridad", "Prioridad", "text"],
    ["estado", "Estado", "text"],
    ["responsable", "Responsable", "text"],
  ],
  tareas: [
    ["titulo", "Tarea", "text"],
    ["responsable", "Responsable", "text"],
    ["prioridad", "Prioridad", "text"],
    ["estado", "Estado", "text"],
    ["fecha", "Fecha compromiso", "date"],
  ],
  oportunidades: [
    ["cliente", "Cliente", "text"],
    ["oportunidad", "Oportunidad", "text"],
    ["monto", "Monto estimado", "number"],
    ["etapa", "Etapa", "text"],
    ["responsable", "Responsable", "text"],
  ],
  reservas: [
    ["cliente", "Cliente", "text"],
    ["servicio", "Servicio", "text"],
    ["fecha", "Fecha", "date"],
    ["hora", "Hora", "time"],
    ["estado", "Estado", "text"],
  ],
  servicios: [
    ["nombre", "Servicio", "text"],
    ["categoria", "Categoría", "text"],
    ["precio", "Precio", "number"],
    ["duracion", "Duración", "text"],
  ],
  proyectos: [
    ["nombre", "Proyecto", "text"],
    ["cliente", "Cliente", "text"],
    ["estado", "Estado", "text"],
    ["responsable", "Responsable", "text"],
    ["fecha", "Fecha entrega", "date"],
  ],
  ingresos: [
    ["detalle", "Detalle", "text"],
    ["cliente", "Cliente", "text"],
    ["monto", "Monto", "number"],
    ["fecha", "Fecha", "date"],
    ["estado", "Estado", "text"],
  ],
  gastos: [
    ["detalle", "Detalle", "text"],
    ["proveedor", "Proveedor", "text"],
    ["monto", "Monto", "number"],
    ["fecha", "Fecha", "date"],
    ["categoria", "Categoría", "text"],
  ],
  caja: [
    ["detalle", "Detalle", "text"],
    ["tipo", "Tipo", "text"],
    ["monto", "Monto", "number"],
    ["fecha", "Fecha", "date"],
  ],
  habitaciones: [
    ["numero", "Número", "text"],
    ["tipo", "Tipo", "text"],
    ["estado", "Estado", "text"],
    ["valor", "Valor noche", "number"],
  ],
  pacientes: [
    ["nombre", "Paciente", "text"],
    ["rut", "RUT", "text"],
    ["telefono", "Teléfono", "text"],
    ["correo", "Correo", "email"],
    ["observacion", "Observación", "text"],
  ],
  alumnos: [
    ["nombre", "Alumno", "text"],
    ["rut", "RUT", "text"],
    ["curso", "Curso", "text"],
    ["apoderado", "Apoderado", "text"],
    ["telefono", "Teléfono", "text"],
  ],
  cursos: [
    ["nombre", "Curso", "text"],
    ["docente", "Docente", "text"],
    ["horario", "Horario", "text"],
    ["valor", "Valor", "number"],
  ],
  pagos: [
    ["persona", "Persona", "text"],
    ["detalle", "Detalle", "text"],
    ["monto", "Monto", "number"],
    ["fecha", "Fecha", "date"],
    ["estado", "Estado", "text"],
  ],
  vehiculos: [
    ["patente", "Patente", "text"],
    ["marca", "Marca", "text"],
    ["modelo", "Modelo", "text"],
    ["conductor", "Conductor", "text"],
    ["estado", "Estado", "text"],
    ["vencimiento", "Vencimiento doc.", "date"],
  ],
  mantenimientos: [
    ["activo", "Activo/Vehículo", "text"],
    ["tipo", "Tipo", "text"],
    ["fecha", "Fecha", "date"],
    ["costo", "Costo", "number"],
    ["estado", "Estado", "text"],
  ],
  licitaciones: [
    ["codigo", "Código", "text"],
    ["nombre", "Licitación", "text"],
    ["organismo", "Organismo comprador", "text"],
    ["fecha_cierre", "Fecha cierre", "date"],
    ["estado", "Estado", "text"],
    ["monto_estimado", "Monto estimado", "number"],
  ],
  ordenes_compra: [
    ["codigo", "Código OC", "text"],
    ["comprador", "Comprador", "text"],
    ["proveedor", "Proveedor", "text"],
    ["fecha", "Fecha", "date"],
    ["estado", "Estado", "text"],
    ["monto_total", "Monto total", "number"],
  ],
  proveedores_mp: [
    ["rut", "RUT", "text"],
    ["nombre", "Proveedor", "text"],
    ["rubro", "Rubro", "text"],
    ["region", "Región", "text"],
    ["estado", "Estado", "text"],
  ],
  rubros: [
    ["nombre", "Rubro", "text"],
    ["cantidad", "Cantidad", "number"],
    ["fuente", "Fuente", "text"],
    ["observacion", "Observación", "text"],
  ],
  productos_solicitados: [
    ["producto", "Producto o servicio", "text"],
    ["rubro", "Rubro", "text"],
    ["cantidad", "Frecuencia", "number"],
    ["precio_referencial", "Precio referencial", "number"],
    ["fuente", "Fuente", "text"],
  ],
};

const MODULE_LABELS = {
  dashboard: ["📊", "Dashboard"],
  productos: ["📦", "Productos"],
  clientes: ["👥", "Clientes"],
  proveedores: ["🚚", "Proveedores"],
  ventas: ["🧾", "Ventas"],
  compras: ["🛒", "Compras"],
  empleados: ["👮", "Personal"],
  asistencia: ["🕒", "Asistencia"],
  turnos: ["📆", "Turnos"],
  activos: ["🛠️", "Activos"],
  tickets: ["🎧", "Tickets"],
  reportes: ["📈", "Reportes"],
  configuracion: ["⚙️", "Configuración"],
  oportunidades: ["💼", "Oportunidades"],
  tareas: ["✅", "Tareas"],
  reservas: ["📅", "Reservas"],
  servicios: ["⭐", "Servicios"],
  caja: ["💵", "Caja"],
  mantenimientos: ["🔧", "Mantenciones"],
  proyectos: ["📌", "Proyectos"],
  ingresos: ["💰", "Ingresos"],
  gastos: ["💸", "Gastos"],
  habitaciones: ["🏨", "Habitaciones"],
  pacientes: ["🏥", "Pacientes"],
  alumnos: ["🎓", "Alumnos"],
  cursos: ["📚", "Cursos"],
  pagos: ["💳", "Pagos"],
  vehiculos: ["🚚", "Vehículos"],
  licitaciones: ["📑", "Licitaciones"],
  ordenes_compra: ["🧾", "Órdenes de compra"],
  proveedores_mp: ["🏢", "Proveedores MP"],
  rubros: ["🏷️", "Rubros"],
  productos_solicitados: ["📦", "Productos solicitados"],
};

function esSolicitudERP(promptUsuario) {
  const prompt = normalizarERP(promptUsuario);

  const clavesGenerales = [
    "erp",
    "sistema",
    "software",
    "aplicacion",
    "app",
    "inventario",
    "stock",
    "asistencia",
    "personal",
    "rrhh",
    "biometria",
    "pos",
    "ventas",
    "crm",
    "tickets",
    "helpdesk",
    "activos",
    "mantenimiento",
    "reservas",
    "agenda",
    "proyectos",
    "finanzas",
    "contabilidad",
    "hotel",
    "clinica",
    "alumnos",
    "flota",
  ];

  return clavesGenerales.some((clave) => prompt.includes(clave));
}


const KNOWLEDGE_PROFILE_MAP = {
  chilecompra_analizador: ["chilecompra", "chilecompra_api_guia", "chilecompra_client", "datos_gob_ckan_guia", "datos_chile", "api", "licitaciones", "ordenes_compra", "rubros_detectados", "productos_frecuentes"],
  inventario_stock: ["inventario_saas", "modulo_productos", "modulo_movimientos_stock", "modulo_proveedores", "calcularStockCritico", "prompt_001_app_inventario", "prompt_031_sql_productos", "prompt_034_sql_stock"],
  asistencia_personal: ["rrhh_asistencia", "modulo_usuarios", "matriz_roles_permisos", "prompt_008_app_usuarios", "asistencia", "biometria", "huella"],
  ventas_pos: ["ventas_pos", "modulo_ventas", "prompt_003_app_ventas", "prompt_033_sql_ventas", "formatearCLP", "cotizaciones"],
  crm_clientes: ["crm_pyme", "modulo_clientes", "prompt_002_app_crm", "prompt_032_sql_clientes"],
  helpdesk_tickets: ["mesa_ayuda", "modulo_soporte", "prompt_005_app_tickets", "prompt_035_sql_tickets"],
  activos_mantenimiento: ["mantencion_vehiculos", "mantenimiento", "activos", "ordenes de trabajo"],
  reservas_agenda: ["reservas_servicios", "prompt_004_app_reservas", "prompt_010_app_agenda", "prompt_036_sql_reservas"],
  proyectos_tareas: ["kanban", "scrum", "proyectos", "tareas", "prompt_011_ui_dashboard"],
  finanzas_contabilidad: ["finanzas_pyme", "prompt_007_app_finanzas", "prompt_030_backend_pagos", "flujo de caja"],
  hotel_reservas: ["reservas_servicios", "hotel", "habitaciones", "huespedes"],
  clinica_pacientes: ["clinica", "pacientes", "salud", "reservas_servicios"],
  educacion_alumnos: ["alumnos", "cursos", "educacion", "rrhh_asistencia"],
  flota_vehiculos: ["mantencion_vehiculos", "flota", "vehiculos", "conductores"],
  erp_general: ["blueprints_sistemas_saas", "modulos_saas_completos", "contratos_api_saas", "matriz_roles_permisos"]
};

function textoContextoLocalERP(contextoLocal) {
  if (!contextoLocal) return "";

  const textos = Array.isArray(contextoLocal.textos) ? contextoLocal.textos : [];
  const imagenes = Array.isArray(contextoLocal.imagenes) ? contextoLocal.imagenes : [];

  return [
    ...textos.map((item) => `${item.nombre || ""} ${item.grupo || ""} ${item.rutaRelativa || ""} ${item.resumenTexto || ""}`),
    ...imagenes.map((item) => `${item.nombre || ""} ${item.grupo || ""} ${item.rutaRelativa || ""}`)
  ].join(" ");
}

function obtenerConocimientoUsado(perfilId, contextoLocal) {
  const contexto = normalizarERP(textoContextoLocalERP(contextoLocal));
  const claves = KNOWLEDGE_PROFILE_MAP[perfilId] || [];
  const hits = [];

  for (const clave of claves) {
    if (contexto.includes(normalizarERP(clave))) {
      hits.push(clave);
    }
  }

  const textos = Array.isArray(contextoLocal?.textos) ? contextoLocal.textos : [];

  for (const item of textos) {
    const nombreRuta = normalizarERP(`${item.nombre || ""} ${item.rutaRelativa || ""}`);
    if (claves.some((clave) => nombreRuta.includes(normalizarERP(clave)))) {
      hits.push(item.nombre);
    }
  }

  return [...new Set(hits)].slice(0, 10);
}

function detectarPerfilSistema(promptUsuario, contextoLocal = null) {
  const prompt = normalizarERP(promptUsuario);

  if (
    prompt.includes("chilecompra") ||
    prompt.includes("mercado publico") ||
    prompt.includes("mercado público") ||
    prompt.includes("licitaciones") ||
    prompt.includes("ordenes de compra") ||
    prompt.includes("órdenes de compra") ||
    prompt.includes("compras publicas") ||
    prompt.includes("compras públicas")
  ) {
    return SYSTEM_PROFILES.chilecompra_analizador;
  }
  const contexto = normalizarERP(textoContextoLocalERP(contextoLocal));
  const combinado = `${prompt} ${contexto}`;

  let mejorPerfil = SYSTEM_PROFILES.erp_general;
  let mejorPuntaje = 0;

  for (const perfil of Object.values(SYSTEM_PROFILES)) {
    let puntaje = 0;

    for (const keyword of perfil.keywords) {
      const key = normalizarERP(keyword);

      if (prompt.includes(key)) {
        puntaje += keyword.length > 8 ? 8 : 4;
      }

      if (contexto.includes(key)) {
        puntaje += keyword.length > 8 ? 3 : 1;
      }
    }

    for (const clave of KNOWLEDGE_PROFILE_MAP[perfil.id] || []) {
      if (combinado.includes(normalizarERP(clave))) {
        puntaje += 6;
      }
    }

    if (puntaje > mejorPuntaje) {
      mejorPuntaje = puntaje;
      mejorPerfil = perfil;
    }
  }

  return mejorPerfil;
}

function obtenerNombreSistema(promptUsuario, perfil) {
  const original = String(promptUsuario || "");

  const patrones = [
    /llamada\s+([A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 &.-]{2,45})/i,
    /llamado\s+([A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 &.-]{2,45})/i,
    /nombre\s+([A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 &.-]{2,45})/i,
    /para\s+([A-ZÁÉÍÓÚÜÑ][A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 &.-]{2,45})/i,
  ];

  for (const patron of patrones) {
    const match = original.match(patron);

    if (match && match[1]) {
      const nombre = match[1]
        .replace(/,.*$/g, "")
        .replace(/\s+en\s+.*$/i, "")
        .replace(/\s+con\s+.*$/i, "")
        .replace(/\s+que\s+.*$/i, "")
        .replace(/\s+para\s+.*$/i, "")
        .trim();

      if (nombre.length >= 2 && nombre.length <= 45) {
        return nombre;
      }
    }
  }

  if (normalizarERP(promptUsuario).includes("smartpyme")) {
    return perfil.nombreBase;
  }

  return perfil.nombreBase;
}

function buildClientConfig(promptUsuario, contextoLocal = null) {
  const perfil = detectarPerfilSistema(promptUsuario, contextoLocal);
  const nombreSistema = obtenerNombreSistema(promptUsuario, perfil);

  const collections = {};
  const seed = {};

  for (const collection of perfil.colecciones) {
    collections[collection] = {
      label: MODULE_LABELS[collection]?.[1] || collection,
      icon: MODULE_LABELS[collection]?.[0] || "📁",
      fields: FIELD_SCHEMAS[collection] || [["nombre", "Nombre", "text"], ["estado", "Estado", "text"]],
    };
  }

  seed.productos = [
    { id: 1, sku: "SKU-001", nombre: "Producto demo 1", categoria: "General", stock: 25, minimo: 8, precio: 12990, costo: 7500 },
    { id: 2, sku: "SKU-002", nombre: "Producto demo 2", categoria: "General", stock: 6, minimo: 10, precio: 18990, costo: 11000 },
    { id: 3, sku: "SERV-001", nombre: "Servicio mensual", categoria: "Servicios", stock: 99, minimo: 5, precio: 89990, costo: 25000 },
  ];
  seed.clientes = [
    { id: 1, nombre: "Cliente Demo", rut: "11111111-1", telefono: "+56 9 1111 1111", correo: "cliente@demo.cl", direccion: "Calama" },
  ];
  seed.proveedores = [
    { id: 1, empresa: "Proveedor Demo", rut: "22222222-2", contacto: "Encargado Comercial", telefono: "+56 9 2222 2222", correo: "proveedor@demo.cl" },
  ];
  seed.empleados = [
    { id: 1, nombre: "Empleado Demo", rut: "33333333-3", cargo: "Operador", area: "Operaciones", telefono: "+56 9 3333 3333", estado: "Activo" },
  ];
  seed.turnos = [
    { id: 1, nombre: "Turno mañana", entrada: "08:00", salida: "17:00", dias: "Lunes a viernes" },
  ];
  seed.activos = [
    { id: 1, codigo: "ACT-001", nombre: "Notebook administración", categoria: "TI", responsable: "Administrador", estado: "Operativo", vencimiento: "" },
  ];
  seed.tickets = [
    { id: 1, folio: "TK-001", cliente: "Cliente Demo", asunto: "Consulta inicial", prioridad: "Media", estado: "Abierto", responsable: "Operador" },
  ];
  seed.oportunidades = [
    { id: 1, cliente: "Cliente Demo", oportunidad: "Venta sistema", monto: 89990, etapa: "Contactado", responsable: "Administrador" },
  ];
  seed.tareas = [
    { id: 1, titulo: "Contactar cliente", responsable: "Operador", prioridad: "Alta", estado: "Pendiente", fecha: "" },
  ];
  seed.reservas = [
    { id: 1, cliente: "Cliente Demo", servicio: "Servicio demo", fecha: "", hora: "10:00", estado: "Agendada" },
  ];
  seed.servicios = [
    { id: 1, nombre: "Servicio demo", categoria: "General", precio: 29990, duracion: "60 min" },
  ];
  seed.proyectos = [
    { id: 1, nombre: "Proyecto demo", cliente: "Cliente Demo", estado: "En curso", responsable: "Administrador", fecha: "" },
  ];
  seed.ingresos = [
    { id: 1, detalle: "Ingreso demo", cliente: "Cliente Demo", monto: 89990, fecha: "", estado: "Pagado" },
  ];
  seed.gastos = [
    { id: 1, detalle: "Gasto demo", proveedor: "Proveedor Demo", monto: 25000, fecha: "", categoria: "Operación" },
  ];
  seed.caja = [
    { id: 1, detalle: "Apertura de caja", tipo: "Ingreso", monto: 100000, fecha: "" },
  ];
  seed.habitaciones = [
    { id: 1, numero: "101", tipo: "Single", estado: "Disponible", valor: 45000 },
  ];
  seed.pacientes = [
    { id: 1, nombre: "Paciente Demo", rut: "44444444-4", telefono: "+56 9 4444 4444", correo: "paciente@demo.cl", observacion: "Sin observaciones" },
  ];
  seed.alumnos = [
    { id: 1, nombre: "Alumno Demo", rut: "55555555-5", curso: "Curso inicial", apoderado: "Apoderado Demo", telefono: "+56 9 5555 5555" },
  ];
  seed.cursos = [
    { id: 1, nombre: "Curso demo", docente: "Docente Demo", horario: "18:00", valor: 39990 },
  ];
  seed.pagos = [
    { id: 1, persona: "Alumno Demo", detalle: "Mensualidad", monto: 39990, fecha: "", estado: "Pendiente" },
  ];
  seed.vehiculos = [
    { id: 1, patente: "ABCD12", marca: "Marca demo", modelo: "Modelo demo", conductor: "Empleado Demo", estado: "Operativo", vencimiento: "" },
  ];
  seed.mantenimientos = [
    { id: 1, activo: "ACT-001", tipo: "Preventiva", fecha: "", costo: 25000, estado: "Programada" },
  ];

  seed.licitaciones = [
    { id: 1, codigo: "LIC-DEMO-001", nombre: "Adquisición de software de gestión", organismo: "Organismo Demo", fecha_cierre: "", estado: "Publicada", monto_estimado: 1500000 },
  ];
  seed.ordenes_compra = [
    { id: 1, codigo: "OC-DEMO-001", comprador: "Comprador Demo", proveedor: "Proveedor Demo", fecha: "", estado: "Aceptada", monto_total: 89990 },
  ];
  seed.proveedores_mp = [
    { id: 1, rut: "76543210-0", nombre: "Proveedor Mercado Público Demo", rubro: "Tecnología", region: "Antofagasta", estado: "Activo" },
  ];
  seed.rubros = [
    { id: 1, nombre: "Tecnología y software", cantidad: 12, fuente: "ChileCompra API", observacion: "Rubro demo para análisis" },
  ];
  seed.productos_solicitados = [
    { id: 1, producto: "Sistema de inventario", rubro: "Software", cantidad: 8, precio_referencial: 89990, fuente: "ChileCompra API" },
  ];

  const filteredSeed = {};

  for (const key of Object.keys(collections)) {
    filteredSeed[key] = seed[key] || [];
  }

  filteredSeed.movimientos = [];
  filteredSeed.asistencia = [];
  filteredSeed.configBiometria = {
    modo: "simulado",
    ip: "192.168.1.201",
    puerto: "4370",
    modelo: "ZKTeco / Hikvision / Anviz compatible por API o SDK",
    nota: "La conexión real requiere SDK del equipo, API local o servicio puente instalado en Windows.",
  };

  return {
    id: perfil.id,
    nombreSistema,
    titulo: perfil.titulo,
    subtitulo: perfil.subtitulo,
    icono: perfil.icono,
    colorA: perfil.colorA,
    colorB: perfil.colorB,
    colorC: perfil.colorC,
    modulos: perfil.modulos,
    colecciones: collections,
    seed: filteredSeed,
    perfilDetectado: perfil.id,
    conocimientoUsado: obtenerConocimientoUsado(perfil.id, contextoLocal),
    totalContextoLocal: contextoLocal?.totalResultados || 0,
  };
}

function generarERPConLocalStorage(promptUsuario, contextoLocal = null) {
  const config = buildClientConfig(promptUsuario, contextoLocal);
  const configJson = JSON.stringify(config, null, 2).replace(/</g, "\\u003c");

  const index_html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.nombreSistema} | ${config.titulo}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <section class="login-view" id="loginView">
    <div class="login-card">
      <div class="brand">
        <span class="brand-icon">${config.icono}</span>
        <div>
          <h1>${config.nombreSistema}</h1>
          <p>${config.subtitulo}</p>
        </div>
      </div>

      <form id="loginForm" class="login-form">
        <label>
          Usuario
          <input id="loginUser" type="text" placeholder="admin" autocomplete="username">
        </label>

        <label>
          Contraseña
          <input id="loginPass" type="password" placeholder="admin123" autocomplete="current-password">
        </label>

        <button type="submit">Ingresar al sistema</button>
        <p id="loginMessage" class="message"></p>
      </form>

      <div class="demo-users">
        <strong>Usuarios de prueba</strong>
        <span>Administrador: admin / admin123</span>
        <span>Operador: operador / op123</span>
        <span>Consulta: consulta / consulta123</span>
      </div>
    </div>
  </section>

  <section class="app-shell hidden" id="appShell">
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-brand">
        <span class="brand-icon">${config.icono}</span>
        <div>
          <strong>${config.nombreSistema}</strong>
          <small>${config.titulo}</small>
        </div>
      </div>

      <nav class="menu" id="menu"></nav>

      <button class="logout" id="logoutBtn">Cerrar sesión</button>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="mobile-menu" id="mobileMenuBtn">☰</button>
        <div>
          <h2 id="pageTitle">Dashboard</h2>
          <p id="pageSubtitle">${config.subtitulo}</p>
        </div>

        <div class="user-pill">
          <span id="currentUserName">Usuario</span>
          <strong id="currentUserRole">Rol</strong>
        </div>
      </header>

      <section id="viewContainer"></section>
    </main>
  </section>

  <dialog id="modal" class="modal">
    <form method="dialog" class="modal-card" id="modalForm">
      <div class="modal-head">
        <h3 id="modalTitle">Formulario</h3>
        <button type="button" id="cerrarModalBtn">×</button>
      </div>

      <div id="modalFields" class="modal-fields"></div>

      <div class="modal-actions">
        <button type="button" class="secondary-btn" id="cancelarModalBtn">Cancelar</button>
        <button type="submit" class="primary-btn">Guardar</button>
      </div>
    </form>
  </dialog>

  <script src="app.js"></script>
</body>
</html>`;

  const style_css = `:root {
  --bg: #f4f7fb;
  --panel: #ffffff;
  --dark: #0f172a;
  --muted: #64748b;
  --line: #e2e8f0;
  --primary: ${config.colorA};
  --primary-dark: ${config.colorB};
  --accent: ${config.colorC};
  --success: #16a34a;
  --warning: #f97316;
  --danger: #dc2626;
  --radius: 22px;
  --shadow: 0 20px 60px rgba(15, 23, 42, 0.10);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: "Segoe UI", Inter, Arial, sans-serif;
  background: var(--bg);
  color: var(--dark);
  min-height: 100vh;
}

button,
input,
select,
textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

.hidden {
  display: none !important;
}

.login-view {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 22px;
  background:
    radial-gradient(circle at 15% 20%, color-mix(in srgb, var(--primary) 28%, transparent), transparent 28%),
    radial-gradient(circle at 85% 15%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 28%),
    linear-gradient(135deg, #0f172a, #1e1b4b);
}

.login-card {
  width: min(100%, 520px);
  background: rgba(255, 255, 255, 0.94);
  border-radius: 30px;
  padding: 32px;
  box-shadow: 0 30px 100px rgba(0, 0, 0, 0.25);
}

.brand,
.sidebar-brand,
.user-pill,
.kpi {
  display: flex;
  align-items: center;
  gap: 14px;
}

.brand {
  margin-bottom: 26px;
}

.brand-icon {
  width: 50px;
  height: 50px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  color: #ffffff;
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  box-shadow: 0 16px 35px rgba(37, 99, 235, 0.24);
}

.brand h1 {
  font-size: 30px;
  line-height: 1.1;
}

.brand p,
.demo-users span,
.topbar p,
.section-actions p,
.panel-head span,
.notice,
.small-muted {
  color: var(--muted);
}

.login-form,
.form-grid,
.modal-fields,
.biometric-grid {
  display: grid;
  gap: 16px;
}

label {
  display: grid;
  gap: 8px;
  font-weight: 800;
}

input,
select,
textarea {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 13px 14px;
  outline: none;
  background: #ffffff;
}

input:focus,
select:focus,
textarea:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--primary) 16%, transparent);
}

.login-form button,
.primary-btn,
.secondary-btn,
.danger-btn,
.action-btn {
  border: none;
  border-radius: 14px;
  padding: 12px 15px;
  font-weight: 900;
}

.login-form button,
.primary-btn {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: #ffffff;
}

.secondary-btn {
  background: #e2e8f0;
  color: var(--dark);
}

.danger-btn {
  background: var(--danger);
  color: #ffffff;
}

.message {
  font-weight: 800;
  min-height: 22px;
}

.demo-users {
  margin-top: 20px;
  padding: 16px;
  border-radius: 18px;
  background: #f8fafc;
  display: grid;
  gap: 6px;
  font-size: 14px;
}

.app-shell {
  display: grid;
  grid-template-columns: 290px 1fr;
  min-height: 100vh;
}

.sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  padding: 22px;
  background: #0f172a;
  color: #ffffff;
  display: flex;
  flex-direction: column;
}

.sidebar-brand {
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  margin-bottom: 20px;
}

.sidebar-brand small {
  display: block;
  color: #cbd5e1;
}

.menu {
  display: grid;
  gap: 8px;
  overflow-y: auto;
  padding-right: 4px;
}

.menu-item,
.logout {
  width: 100%;
  border: none;
  text-align: left;
  padding: 13px 14px;
  border-radius: 14px;
  color: #cbd5e1;
  background: transparent;
  font-weight: 800;
}

.menu-item:hover,
.menu-item.active {
  background: rgba(255, 255, 255, 0.10);
  color: #ffffff;
}

.logout {
  margin-top: auto;
  background: rgba(220, 38, 38, 0.18);
  color: #fecaca;
}

.main {
  min-width: 0;
  padding: 26px;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  margin-bottom: 26px;
}

.mobile-menu {
  display: none;
  border: none;
  border-radius: 12px;
  background: var(--panel);
  padding: 10px 12px;
  box-shadow: var(--shadow);
}

.user-pill {
  background: var(--panel);
  border: 1px solid var(--line);
  padding: 10px 14px;
  border-radius: 999px;
  box-shadow: var(--shadow);
}

.user-pill span {
  color: var(--muted);
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-bottom: 22px;
}

.kpi,
.panel,
.filter-card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.kpi {
  padding: 20px;
}

.kpi span {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  background: #eff6ff;
  font-size: 22px;
}

.kpi small {
  color: var(--muted);
  font-weight: 800;
}

.kpi strong {
  display: block;
  font-size: 28px;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 18px;
}

.panel,
.filter-card {
  padding: 20px;
}

.panel-head,
.section-actions,
.modal-head,
.modal-actions,
.config-actions,
.inline-actions {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  align-items: center;
}

.section-actions {
  margin-bottom: 18px;
}

.filter-card {
  margin-bottom: 18px;
}

.table-wrap {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  min-width: 760px;
}

th,
td {
  text-align: left;
  border-bottom: 1px solid var(--line);
  padding: 14px 12px;
  vertical-align: middle;
}

th {
  color: var(--muted);
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.row-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.action-btn {
  background: #eff6ff;
  color: var(--primary);
}

.action-btn.danger {
  background: #fee2e2;
  color: var(--danger);
}

.stock-ok,
.stock-low,
.status-pill {
  display: inline-flex;
  border-radius: 999px;
  padding: 5px 9px;
  font-weight: 900;
  font-size: 13px;
}

.stock-ok {
  background: #dcfce7;
  color: #166534;
}

.stock-low {
  background: #ffedd5;
  color: #9a3412;
}

.status-pill {
  background: #e0f2fe;
  color: #075985;
}

.critical-list {
  display: grid;
  gap: 12px;
}

.critical-item {
  padding: 14px;
  border-radius: 16px;
  background: #fff7ed;
  border: 1px solid #fed7aa;
}

.form-grid,
.biometric-grid {
  grid-template-columns: repeat(2, 1fr);
}

.form-grid button,
.form-grid .message,
.full {
  grid-column: 1 / -1;
}

.module-card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.module-card {
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 20px;
  background: #ffffff;
}

.module-card strong {
  display: block;
  margin-bottom: 5px;
}

.modal {
  border: none;
  border-radius: 26px;
  padding: 0;
  width: min(92vw, 720px);
  box-shadow: 0 30px 120px rgba(0, 0, 0, 0.35);
}

.modal::backdrop {
  background: rgba(15, 23, 42, 0.55);
}

.modal-card {
  padding: 24px;
}

.modal-head {
  margin-bottom: 18px;
}

.modal-head button {
  border: none;
  background: #f1f5f9;
  border-radius: 12px;
  width: 40px;
  height: 40px;
  font-size: 24px;
}

.modal-actions {
  margin-top: 18px;
  justify-content: flex-end;
}

.notice {
  margin-top: 18px;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  padding: 16px;
  border-radius: 18px;
}

@media (max-width: 1100px) {
  .module-card-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 980px) {
  .app-shell {
    grid-template-columns: 1fr;
  }

  .sidebar {
    position: fixed;
    z-index: 50;
    width: 290px;
    transform: translateX(-110%);
    transition: transform 0.25s ease;
  }

  .sidebar.open {
    transform: translateX(0);
  }

  .mobile-menu {
    display: inline-flex;
  }

  .topbar {
    align-items: flex-start;
  }

  .kpi-grid,
  .dashboard-grid,
  .form-grid,
  .biometric-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .main {
    padding: 18px;
  }

  .topbar,
  .section-actions,
  .panel-head,
  .config-actions,
  .inline-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .user-pill {
    border-radius: 18px;
  }

  .login-card {
    padding: 24px;
  }

  .module-card-grid {
    grid-template-columns: 1fr;
  }
}`;

  const app_js = `const APP_CONFIG = ${configJson};

const STORAGE_KEY = "smartpyme_sistema_" + APP_CONFIG.id + "_v2";
const SESSION_KEY = "smartpyme_session_" + APP_CONFIG.id + "_v2";

const MODULE_LABELS = {
  dashboard: ["📊", "Dashboard"],
  productos: ["📦", "Productos"],
  clientes: ["👥", "Clientes"],
  proveedores: ["🚚", "Proveedores"],
  ventas: ["🧾", "Ventas"],
  compras: ["🛒", "Compras"],
  empleados: ["👮", "Personal"],
  asistencia: ["🕒", "Asistencia"],
  turnos: ["📆", "Turnos"],
  activos: ["🛠️", "Activos"],
  tickets: ["🎧", "Tickets"],
  reportes: ["📈", "Reportes"],
  configuracion: ["⚙️", "Configuración"],
  oportunidades: ["💼", "Oportunidades"],
  tareas: ["✅", "Tareas"],
  reservas: ["📅", "Reservas"],
  servicios: ["⭐", "Servicios"],
  caja: ["💵", "Caja"],
  mantenimientos: ["🔧", "Mantenciones"],
  proyectos: ["📌", "Proyectos"],
  ingresos: ["💰", "Ingresos"],
  gastos: ["💸", "Gastos"],
  habitaciones: ["🏨", "Habitaciones"],
  pacientes: ["🏥", "Pacientes"],
  alumnos: ["🎓", "Alumnos"],
  cursos: ["📚", "Cursos"],
  pagos: ["💳", "Pagos"],
  vehiculos: ["🚚", "Vehículos"],
  licitaciones: ["📑", "Licitaciones"],
  ordenes_compra: ["🧾", "Órdenes de compra"],
  proveedores_mp: ["🏢", "Proveedores MP"],
  rubros: ["🏷️", "Rubros"],
  productos_solicitados: ["📦", "Productos solicitados"],
};

const USERS = [
  { id: 1, user: "admin", pass: "admin123", name: "Administrador", role: "administrador" },
  { id: 2, user: "operador", pass: "op123", name: "Operador", role: "operador" },
  { id: 3, user: "consulta", pass: "consulta123", name: "Consulta", role: "consulta" }
];

const state = {
  session: null,
  data: null,
  activeModule: "dashboard",
  modalCollection: null,
  editingId: null
};

function byId(id) {
  return document.getElementById(id);
}

function money(value) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0
  }).format(Number(value || 0));
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function now() {
  return new Date().toLocaleString("es-CL");
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function nextId(collection) {
  const arr = state.data[collection] || [];
  return Math.max(0, ...arr.map((item) => Number(item.id || 0))) + 1;
}

function loadData() {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    state.data = clone(APP_CONFIG.seed);
    saveData();
    return;
  }

  try {
    state.data = JSON.parse(stored);
  } catch {
    state.data = clone(APP_CONFIG.seed);
    saveData();
  }

  if (!state.data.movimientos) state.data.movimientos = [];
  if (!state.data.asistencia) state.data.asistencia = [];
  if (!state.data.configBiometria) state.data.configBiometria = clone(APP_CONFIG.seed.configBiometria);
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
}

function loadSession() {
  const stored = localStorage.getItem(SESSION_KEY);
  state.session = stored ? JSON.parse(stored) : null;
}

function saveSession(user) {
  state.session = user;
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

function clearSession() {
  state.session = null;
  localStorage.removeItem(SESSION_KEY);
}

function canEdit() {
  return state.session && (state.session.role === "administrador" || state.session.role === "operador");
}

function canDelete() {
  return state.session && state.session.role === "administrador";
}

function initLogin() {
  byId("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const user = byId("loginUser").value.trim();
    const pass = byId("loginPass").value.trim();
    const found = USERS.find(function(item) {
      return item.user === user && item.pass === pass;
    });

    if (!found) {
      byId("loginMessage").textContent = "Usuario o contraseña incorrectos.";
      byId("loginMessage").style.color = "#dc2626";
      return;
    }

    saveSession({ id: found.id, name: found.name, role: found.role, user: found.user });
    showApp();
  });

  byId("logoutBtn").addEventListener("click", function() {
    clearSession();
    showLogin();
  });
}

function showLogin() {
  byId("loginView").classList.remove("hidden");
  byId("appShell").classList.add("hidden");
}

function showApp() {
  byId("loginView").classList.add("hidden");
  byId("appShell").classList.remove("hidden");
  byId("currentUserName").textContent = state.session ? state.session.name : "Usuario";
  byId("currentUserRole").textContent = state.session ? state.session.role : "rol";
  renderMenu();
  renderView("dashboard");
}

function renderMenu() {
  byId("menu").innerHTML = APP_CONFIG.modulos.map(function(moduleId) {
    const meta = MODULE_LABELS[moduleId] || ["📁", moduleId];
    return '<button class="menu-item ' + (state.activeModule === moduleId ? "active" : "") + '" data-module="' + moduleId + '">' + meta[0] + " " + meta[1] + "</button>";
  }).join("");

  document.querySelectorAll(".menu-item").forEach(function(button) {
    button.addEventListener("click", function() {
      renderView(button.dataset.module);
      byId("sidebar").classList.remove("open");
    });
  });
}

function setTitle(moduleId) {
  const meta = MODULE_LABELS[moduleId] || ["📁", moduleId];
  byId("pageTitle").textContent = meta[1];
  byId("pageSubtitle").textContent = APP_CONFIG.subtitulo;
}

function renderView(moduleId) {
  state.activeModule = moduleId;
  setTitle(moduleId);
  renderMenu();

  if (moduleId === "dashboard") return renderDashboard();
  if (moduleId === "ventas") return renderMovimiento("ventas");
  if (moduleId === "compras") return renderMovimiento("compras");
  if (moduleId === "asistencia") return renderAsistencia();
  if (moduleId === "reportes") return renderReportes();
  if (moduleId === "configuracion") return renderConfiguracion();

  return renderCrud(moduleId);
}

function collectionKeys() {
  return Object.keys(APP_CONFIG.colecciones || {});
}

function renderDashboard() {
  const keys = collectionKeys();
  let totalRegistros = 0;

  keys.forEach(function(key) {
    totalRegistros += (state.data[key] || []).length;
  });

  const productos = state.data.productos || [];
  const stockCritico = productos.filter(function(p) {
    return Number(p.stock || 0) <= Number(p.minimo || 0);
  });

  const valorInventario = productos.reduce(function(sum, p) {
    return sum + Number(p.stock || 0) * Number(p.costo || 0);
  }, 0);

  const asistenciasHoy = (state.data.asistencia || []).filter(function(a) {
    return a.fecha === today();
  }).length;

  byId("viewContainer").innerHTML =
    '<div class="kpi-grid">' +
      '<article class="kpi"><span>📁</span><div><small>Módulos activos</small><strong>' + APP_CONFIG.modulos.length + '</strong></div></article>' +
      '<article class="kpi"><span>🧾</span><div><small>Registros</small><strong>' + totalRegistros + '</strong></div></article>' +
      '<article class="kpi"><span>⚠️</span><div><small>Stock crítico</small><strong>' + stockCritico.length + '</strong></div></article>' +
      '<article class="kpi"><span>📚</span><div><small>Base consultada</small><strong>' + (APP_CONFIG.totalContextoLocal || 0) + '</strong></div></article>' +
    '</div>' +
    '<div class="dashboard-grid">' +
      '<article class="panel">' +
        '<div class="panel-head"><div><h3>Resumen del sistema</h3><span>' + APP_CONFIG.titulo + '</span></div></div>' +
        '<div class="module-card-grid">' +
          APP_CONFIG.modulos.filter(function(m) { return m !== "dashboard"; }).slice(0, 9).map(function(m) {
            const meta = MODULE_LABELS[m] || ["📁", m];
            const count = state.data[m] ? state.data[m].length : (m === "asistencia" ? asistenciasHoy : "-");
            return '<div class="module-card"><strong>' + meta[0] + " " + meta[1] + '</strong><span class="small-muted">Registros: ' + count + '</span></div>';
          }).join("") +
        '</div>' +
        '<div class="notice"><strong>Conocimiento aplicado:</strong> ' + ((APP_CONFIG.conocimientoUsado || []).length ? APP_CONFIG.conocimientoUsado.join(", ") : "perfil general") + '</div>' +
      '</article>' +
      '<article class="panel">' +
        '<div class="panel-head"><div><h3>Alertas</h3><span>Revisión rápida</span></div></div>' +
        '<div class="critical-list">' +
          (stockCritico.length ? stockCritico.map(function(p) {
            return '<div class="critical-item"><strong>' + (p.nombre || p.sku) + '</strong><p>Stock actual: ' + p.stock + ' | mínimo: ' + p.minimo + '</p></div>';
          }).join("") : '<p>No hay alertas críticas registradas.</p>') +
        '</div>' +
      '</article>' +
    '</div>';
}

function renderCrud(collection) {
  const schema = APP_CONFIG.colecciones[collection];

  if (!schema) {
    byId("viewContainer").innerHTML = '<div class="panel"><h3>Módulo en preparación</h3><p>Este módulo quedó creado como espacio para futuras funciones.</p></div>';
    return;
  }

  const rows = state.data[collection] || [];
  const headers = schema.fields.map(function(f) { return "<th>" + f[1] + "</th>"; }).join("");

  byId("viewContainer").innerHTML =
    '<div class="section-actions">' +
      '<div><h3>' + schema.icon + " " + schema.label + '</h3><p>Administra registros del módulo.</p></div>' +
      '<button class="primary-btn" id="newRecordBtn" ' + (!canEdit() ? "disabled" : "") + '>Nuevo registro</button>' +
    '</div>' +
    '<div class="filter-card"><input id="searchInput" type="search" placeholder="Buscar en ' + schema.label + '"></div>' +
    '<div class="table-wrap panel">' +
      '<table><thead><tr>' + headers + '<th>Acciones</th></tr></thead><tbody id="crudTable"></tbody></table>' +
    '</div>';

  byId("newRecordBtn").addEventListener("click", function() {
    openModal(collection);
  });

  byId("searchInput").addEventListener("input", function() {
    renderCrudRows(collection);
  });

  renderCrudRows(collection);
}

function renderCrudRows(collection) {
  const schema = APP_CONFIG.colecciones[collection];
  const query = (byId("searchInput") ? byId("searchInput").value.toLowerCase() : "");
  const rows = (state.data[collection] || []).filter(function(item) {
    return JSON.stringify(item).toLowerCase().includes(query);
  });

  byId("crudTable").innerHTML = rows.map(function(item) {
    const cols = schema.fields.map(function(field) {
      const key = field[0];
      let value = item[key] !== undefined ? item[key] : "";
      if (field[2] === "number" && (key.includes("precio") || key.includes("costo") || key.includes("monto") || key.includes("valor"))) {
        value = money(value);
      }
      if (key === "stock") {
        const cls = Number(item.stock || 0) <= Number(item.minimo || 0) ? "stock-low" : "stock-ok";
        value = '<span class="' + cls + '">' + item.stock + '</span>';
      }
      if (key === "estado") {
        value = '<span class="status-pill">' + value + '</span>';
      }
      return "<td>" + value + "</td>";
    }).join("");

    return "<tr>" + cols +
      '<td><div class="row-actions">' +
      '<button class="action-btn" onclick="openModal(\\'' + collection + '\\',' + item.id + ')" ' + (!canEdit() ? "disabled" : "") + '>Editar</button>' +
      '<button class="action-btn danger" onclick="deleteRecord(\\'' + collection + '\\',' + item.id + ')" ' + (!canDelete() ? "disabled" : "") + '>Eliminar</button>' +
      '</div></td></tr>';
  }).join("") || '<tr><td colspan="' + (schema.fields.length + 1) + '">Sin registros.</td></tr>';
}

function openModal(collection, id) {
  if (!canEdit()) return;

  const schema = APP_CONFIG.colecciones[collection];
  const current = id ? (state.data[collection] || []).find(function(item) { return item.id === id; }) : {};
  state.modalCollection = collection;
  state.editingId = id || null;

  byId("modalTitle").textContent = id ? "Editar " + schema.label : "Nuevo " + schema.label;
  byId("modalFields").innerHTML = schema.fields.map(function(field) {
    const key = field[0];
    const label = field[1];
    const type = field[2];
    const value = current && current[key] !== undefined ? current[key] : "";
    return '<label>' + label + '<input name="' + key + '" type="' + type + '" value="' + String(value).replaceAll('"', "&quot;") + '" required></label>';
  }).join("");

  byId("modal").showModal();
}

function closeModal() {
  byId("modal").close();
  state.modalCollection = null;
  state.editingId = null;
}

function saveModal(event) {
  event.preventDefault();

  const collection = state.modalCollection;
  const schema = APP_CONFIG.colecciones[collection];
  const formData = new FormData(byId("modalForm"));
  const payload = Object.fromEntries(formData.entries());

  schema.fields.forEach(function(field) {
    if (field[2] === "number") payload[field[0]] = Number(payload[field[0]] || 0);
  });

  if (!state.data[collection]) state.data[collection] = [];

  if (state.editingId) {
    const index = state.data[collection].findIndex(function(item) { return item.id === state.editingId; });
    state.data[collection][index] = Object.assign({}, state.data[collection][index], payload);
  } else {
    state.data[collection].push(Object.assign({ id: nextId(collection) }, payload));
  }

  saveData();
  closeModal();
  renderView(collection);
}

function deleteRecord(collection, id) {
  if (!canDelete()) return;
  if (!confirm("¿Seguro que deseas eliminar este registro?")) return;

  state.data[collection] = (state.data[collection] || []).filter(function(item) {
    return item.id !== id;
  });

  saveData();
  renderView(collection);
}

function renderMovimiento(tipo) {
  const isVenta = tipo === "ventas";
  const productos = state.data.productos || [];
  const terceros = isVenta ? (state.data.clientes || []) : (state.data.proveedores || []);
  const terceroLabel = isVenta ? "Cliente" : "Proveedor";

  byId("viewContainer").innerHTML =
    '<div class="section-actions"><div><h3>' + (isVenta ? "🧾 Ventas" : "🛒 Compras") + '</h3><p>' + (isVenta ? "Descuenta stock automáticamente." : "Aumenta stock automáticamente.") + '</p></div></div>' +
    '<form class="panel form-grid" id="movForm">' +
      '<label>' + terceroLabel + '<select id="movTercero">' + terceros.map(function(t) { return '<option value="' + t.id + '">' + (t.nombre || t.empresa || "Registro") + '</option>'; }).join("") + '</select></label>' +
      '<label>Producto<select id="movProducto">' + productos.map(function(p) { return '<option value="' + p.id + '">' + p.nombre + " | Stock: " + p.stock + '</option>'; }).join("") + '</select></label>' +
      '<label>Cantidad<input id="movCantidad" type="number" min="1" value="1"></label>' +
      '<label>Valor unitario<input id="movValor" type="number" min="0" value="0"></label>' +
      '<button class="primary-btn" type="submit" ' + (!canEdit() ? "disabled" : "") + '>Registrar ' + (isVenta ? "venta" : "compra") + '</button>' +
      '<p id="movMensaje" class="message"></p>' +
    '</form>';

  function syncValue() {
    const product = productos.find(function(p) { return p.id === Number(byId("movProducto").value); });
    if (product) byId("movValor").value = isVenta ? product.precio || 0 : product.costo || 0;
  }

  byId("movProducto").addEventListener("change", syncValue);
  syncValue();

  byId("movForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const product = productos.find(function(p) { return p.id === Number(byId("movProducto").value); });
    const cantidad = Number(byId("movCantidad").value || 0);
    const valor = Number(byId("movValor").value || 0);

    if (!product || cantidad <= 0) return;

    if (isVenta && Number(product.stock || 0) < cantidad) {
      byId("movMensaje").textContent = "No hay stock suficiente.";
      byId("movMensaje").style.color = "#dc2626";
      return;
    }

    product.stock = Number(product.stock || 0) + (isVenta ? -cantidad : cantidad);

    if (!isVenta) product.costo = valor;

    state.data.movimientos.push({
      id: nextId("movimientos"),
      fecha: now(),
      tipo: isVenta ? "Venta" : "Compra",
      producto: product.nombre,
      cantidad: cantidad,
      total: cantidad * valor,
      usuario: state.session.name
    });

    saveData();
    byId("movMensaje").textContent = (isVenta ? "Venta" : "Compra") + " registrada correctamente.";
    byId("movMensaje").style.color = "#16a34a";
  });
}

function renderAsistencia() {
  const empleados = state.data.empleados || [];
  const config = state.data.configBiometria || {};

  byId("viewContainer").innerHTML =
    '<div class="section-actions"><div><h3>🕒 Asistencia y biometría</h3><p>Registro local de marcas y preparación para conectar reloj biométrico mediante SDK o API.</p></div></div>' +
    '<div class="dashboard-grid">' +
      '<form class="panel form-grid" id="asistenciaForm">' +
        '<label>Empleado<select id="asisEmpleado">' + empleados.map(function(e) { return '<option value="' + e.id + '">' + e.nombre + " | " + e.rut + '</option>'; }).join("") + '</select></label>' +
        '<label>Tipo de marca<select id="asisTipo"><option>Entrada</option><option>Salida</option></select></label>' +
        '<label>Método<select id="asisMetodo"><option>Manual</option><option>Biometría simulada</option><option>Importación reloj biométrico</option></select></label>' +
        '<label>Observación<input id="asisObs" type="text" placeholder="Sin observación"></label>' +
        '<button class="primary-btn" type="submit" ' + (!canEdit() ? "disabled" : "") + '>Registrar marca</button>' +
        '<p id="asisMensaje" class="message"></p>' +
      '</form>' +
      '<div class="panel">' +
        '<div class="panel-head"><div><h3>Conexión biométrica</h3><span>Preparado para integración real</span></div></div>' +
        '<div class="biometric-grid">' +
          '<label>IP del equipo<input id="bioIp" value="' + (config.ip || "") + '"></label>' +
          '<label>Puerto<input id="bioPuerto" value="' + (config.puerto || "") + '"></label>' +
          '<label class="full">Modelo o SDK<input id="bioModelo" value="' + (config.modelo || "") + '"></label>' +
          '<button class="primary-btn" id="guardarBioBtn">Guardar configuración</button>' +
          '<button class="secondary-btn" id="simularBioBtn">Simular lectura biométrica</button>' +
        '</div>' +
        '<div class="notice">Para conexión real se requiere SDK/API del equipo biométrico o un servicio puente en Windows que lea el reloj y envíe las marcas al sistema.</div>' +
      '</div>' +
    '</div>' +
    '<div class="table-wrap panel" style="margin-top:18px">' +
      '<table><thead><tr><th>Fecha</th><th>Empleado</th><th>Tipo</th><th>Método</th><th>Observación</th><th>Usuario</th></tr></thead><tbody id="asisTabla"></tbody></table>' +
    '</div>';

  byId("asistenciaForm").addEventListener("submit", function(event) {
    event.preventDefault();
    registrarAsistencia(byId("asisMetodo").value);
  });

  byId("guardarBioBtn").addEventListener("click", function() {
    state.data.configBiometria = {
      modo: "configurado",
      ip: byId("bioIp").value,
      puerto: byId("bioPuerto").value,
      modelo: byId("bioModelo").value,
      nota: "Configuración guardada. Falta conectar SDK/API real."
    };
    saveData();
    alert("Configuración biométrica guardada.");
  });

  byId("simularBioBtn").addEventListener("click", function() {
    registrarAsistencia("Biometría simulada");
  });

  renderAsistenciaTabla();
}

function registrarAsistencia(metodo) {
  const empleados = state.data.empleados || [];
  const empleado = empleados.find(function(e) { return e.id === Number(byId("asisEmpleado").value); });
  if (!empleado) return;

  state.data.asistencia.push({
    id: nextId("asistencia"),
    fecha: today(),
    hora: new Date().toLocaleTimeString("es-CL"),
    empleado: empleado.nombre,
    rut: empleado.rut,
    tipo: byId("asisTipo").value,
    metodo: metodo,
    observacion: byId("asisObs").value || "Sin observación",
    usuario: state.session.name
  });

  saveData();
  byId("asisMensaje").textContent = "Marca registrada correctamente.";
  byId("asisMensaje").style.color = "#16a34a";
  renderAsistenciaTabla();
}

function renderAsistenciaTabla() {
  const rows = state.data.asistencia || [];
  byId("asisTabla").innerHTML = rows.slice().reverse().map(function(a) {
    return "<tr><td>" + a.fecha + " " + a.hora + "</td><td>" + a.empleado + "</td><td>" + a.tipo + "</td><td>" + a.metodo + "</td><td>" + a.observacion + "</td><td>" + a.usuario + "</td></tr>";
  }).join("") || '<tr><td colspan="6">Sin marcas registradas.</td></tr>';
}

function renderReportes() {
  const movimientos = state.data.movimientos || [];
  const asistencia = state.data.asistencia || [];

  byId("viewContainer").innerHTML =
    '<div class="section-actions">' +
      '<div><h3>📈 Reportes</h3><p>Exporta información local del sistema.</p></div>' +
      '<div class="inline-actions"><button class="primary-btn" id="exportJsonBtn">Exportar JSON</button><button class="secondary-btn" id="exportMovBtn">Exportar movimientos CSV</button><button class="secondary-btn" id="exportAsisBtn">Exportar asistencia CSV</button></div>' +
    '</div>' +
    '<div class="dashboard-grid">' +
      '<div class="panel"><h3>Movimientos</h3><div class="table-wrap"><table><thead><tr><th>Fecha</th><th>Tipo</th><th>Producto</th><th>Cantidad</th><th>Total</th><th>Usuario</th></tr></thead><tbody>' +
        (movimientos.slice().reverse().map(function(m) { return "<tr><td>" + m.fecha + "</td><td>" + m.tipo + "</td><td>" + m.producto + "</td><td>" + m.cantidad + "</td><td>" + money(m.total) + "</td><td>" + m.usuario + "</td></tr>"; }).join("") || '<tr><td colspan="6">Sin movimientos.</td></tr>') +
      '</tbody></table></div></div>' +
      '<div class="panel"><h3>Asistencia</h3><div class="table-wrap"><table><thead><tr><th>Fecha</th><th>Empleado</th><th>Tipo</th><th>Método</th></tr></thead><tbody>' +
        (asistencia.slice().reverse().map(function(a) { return "<tr><td>" + a.fecha + " " + a.hora + "</td><td>" + a.empleado + "</td><td>" + a.tipo + "</td><td>" + a.metodo + "</td></tr>"; }).join("") || '<tr><td colspan="4">Sin marcas.</td></tr>') +
      '</tbody></table></div></div>' +
    '</div>';

  byId("exportJsonBtn").addEventListener("click", function() { download("respaldo_sistema.json", JSON.stringify(state.data, null, 2), "application/json"); });
  byId("exportMovBtn").addEventListener("click", function() { exportCsv("movimientos.csv", movimientos); });
  byId("exportAsisBtn").addEventListener("click", function() { exportCsv("asistencia.csv", asistencia); });
}

function renderConfiguracion() {
  byId("viewContainer").innerHTML =
    '<div class="panel">' +
      '<h3>⚙️ Configuración local</h3>' +
      '<p>Este sistema funciona localmente con localStorage del navegador y no usa base de datos todavía.</p>' +
      '<div class="config-actions" style="margin-top:18px">' +
        '<button class="primary-btn" id="resetDemoBtn">Restaurar datos demo</button>' +
        '<button class="danger-btn" id="clearDataBtn">Limpiar datos locales</button>' +
      '</div>' +
      '<div class="notice"><strong>Siguiente nivel:</strong> convertir este prototipo en sistema real con Node.js, MySQL, API REST, autenticación segura, roles persistentes y conexión biométrica mediante SDK o servicio puente.</div>' +
    '</div>';

  byId("resetDemoBtn").addEventListener("click", function() {
    state.data = clone(APP_CONFIG.seed);
    saveData();
    renderView("dashboard");
  });

  byId("clearDataBtn").addEventListener("click", function() {
    if (!confirm("Esto borrará todos los datos locales. ¿Continuar?")) return;
    state.data = clone(APP_CONFIG.seed);
    Object.keys(state.data).forEach(function(key) {
      if (Array.isArray(state.data[key])) state.data[key] = [];
    });
    saveData();
    renderView("dashboard");
  });
}

function download(filename, content, type) {
  const blob = new Blob([content], { type: type || "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function exportCsv(filename, rows) {
  if (!rows || !rows.length) {
    alert("No hay datos para exportar.");
    return;
  }

  const headers = Object.keys(rows[0]);
  const csv = [headers].concat(rows.map(function(row) {
    return headers.map(function(h) {
      return row[h];
    });
  })).map(function(row) {
    return row.map(function(cell) {
      return '"' + String(cell === undefined ? "" : cell).replaceAll('"', '""') + '"';
    }).join(";");
  }).join("\\n");

  download(filename, csv, "text/csv;charset=utf-8");
}

window.openModal = openModal;
window.deleteRecord = deleteRecord;

byId("mobileMenuBtn").addEventListener("click", function() {
  byId("sidebar").classList.toggle("open");
});

byId("cerrarModalBtn").addEventListener("click", closeModal);
byId("cancelarModalBtn").addEventListener("click", closeModal);
byId("modalForm").addEventListener("submit", saveModal);

loadData();
loadSession();
initLogin();

if (state.session) {
  showApp();
} else {
  showLogin();
}`;

  return {
    nombreProyecto: `${config.nombreSistema} Aplicacion Empresarial Local`,
    archivos: [
      { path: "index.html", content: index_html },
      { path: "style.css", content: style_css },
      { path: "app.js", content: app_js },
      {
        path: "README.txt",
        content: `${config.nombreSistema}

Tipo generado:
${config.titulo}

Perfil detectado:
${config.perfilDetectado}

Conocimiento local usado:
${(config.conocimientoUsado || []).join(", ") || "Perfil general"}

Resultados de base local:
${config.totalContextoLocal}

Usuarios:
Administrador: admin / admin123
Operador: operador / op123
Consulta: consulta / consulta123

Funciona localmente con localStorage:
${config.modulos.join(", ")}

Sobre biometría:
El módulo de asistencia incluye configuración de IP, puerto y modelo de reloj biométrico.
Para conexión real se requiere SDK/API del equipo o un servicio puente instalado en Windows que conecte el biométrico con el sistema.

Siguiente paso para sistema real:
Crear base de datos MySQL, backend Node.js, autenticación segura, API REST, roles persistentes e integración con dispositivos reales.`
      }
    ],
  };
}

module.exports = {
  esSolicitudERP,
  generarERPConLocalStorage,
};
