// Prompts reutilizables para pedir mejoras, sistemas, soporte, seguridad y marketing
const promptsParaIA = [
  {
    "id": "prompt_001",
    "tipo": "creacion_sistema",
    "titulo": "Crear módulo de inventario",
    "prompt": "Actúa como experto en desarrollo web. Crea un módulo de inventario para una pyme, con productos, categorías, stock actual, stock crítico, entradas, salidas, historial de movimientos, roles de usuario y reportes. Debe tener diseño moderno, responsive, seguro y fácil de usar."
  },
  {
    "id": "prompt_002",
    "tipo": "revision_sistema",
    "titulo": "Revisar errores generales",
    "prompt": "Revisa el sistema completo y detecta errores de navegación, botones sin función, formularios incompletos, rutas rotas, problemas de permisos, validaciones faltantes, textos poco claros y oportunidades de mejora visual. Entrega una lista priorizada de correcciones."
  },
  {
    "id": "prompt_003",
    "tipo": "mejora_ui",
    "titulo": "Mejorar diseño SaaS",
    "prompt": "Mejora la interfaz para que tenga apariencia SaaS profesional, con dashboard moderno, tarjetas de indicadores, tablas limpias, botones claros, navegación ordenada, diseño responsive y una experiencia simple para usuarios no técnicos."
  },
  {
    "id": "prompt_004",
    "tipo": "seguridad",
    "titulo": "Fortalecer seguridad",
    "prompt": "Revisa y mejora la seguridad del sistema. Agrega validaciones, control de roles, protección contra acciones no autorizadas, mensajes de error seguros, manejo adecuado de sesiones y buenas prácticas para proteger la información del negocio."
  },
  {
    "id": "prompt_005",
    "tipo": "marketing",
    "titulo": "Crear descripción comercial",
    "prompt": "Redacta una descripción comercial clara y atractiva para SmartPyme Norte, enfocada en pequeñas empresas que necesitan controlar inventario, automatizar procesos, mejorar reportes y ordenar su operación diaria."
  },
  {
    "id": "prompt_006",
    "tipo": "soporte",
    "titulo": "Responder a cliente con problema técnico",
    "prompt": "Redacta una respuesta amable y profesional para un cliente que informa un problema técnico. Agradece el aviso, solicita datos concretos si faltan, explica que se revisará el caso y entrega pasos simples para continuar."
  },
  {
    "id": "prompt_007",
    "tipo": "ventas",
    "titulo": "Cotización de sistema web",
    "prompt": "Genera una cotización formal para el desarrollo de un sistema web de gestión, incluyendo alcance, módulos, tiempo estimado, soporte, condiciones de pago, beneficios y observaciones."
  },
  {
    "id": "prompt_008",
    "tipo": "documentacion",
    "titulo": "Manual de usuario",
    "prompt": "Crea un manual de usuario simple para un sistema web de inventario. Explica cómo iniciar sesión, revisar dashboard, crear productos, registrar entradas, registrar salidas, revisar reportes y cerrar sesión."
  },
  {
    "id": "prompt_009",
    "tipo": "pruebas",
    "titulo": "Pruebas funcionales",
    "prompt": "Crea un plan de pruebas funcionales para un sistema de inventario, incluyendo casos de prueba para login, roles, productos, stock crítico, movimientos de entrada, movimientos de salida, reportes y cierre de sesión."
  },
  {
    "id": "prompt_010",
    "tipo": "automatizacion",
    "titulo": "Automatizar proceso manual",
    "prompt": "Analiza este proceso manual y propón cómo convertirlo en un flujo digital, identificando datos de entrada, usuarios, pasos, reglas de negocio, alertas, reportes y beneficios esperados."
  }
];

module.exports = promptsParaIA;
