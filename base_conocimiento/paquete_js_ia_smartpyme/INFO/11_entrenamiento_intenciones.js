// Ejemplos de intenciones para orientar respuestas de una IA local
const entrenamientoIntenciones = [
  {
    "intencion": "crear_sistema",
    "ejemplos": [
      "quiero crear un sistema para mi pyme",
      "necesito una app de inventario",
      "hazme un software para controlar productos"
    ],
    "respuesta_sugerida": "Claro. Primero definamos rubro, usuarios, módulos, datos a registrar y reportes necesarios. Luego podemos armar estructura, pantallas y reglas de negocio."
  },
  {
    "intencion": "mejorar_prompt_lovable",
    "ejemplos": [
      "dame un prompt para lovable",
      "quiero mejorar mi sistema en lovable",
      "haz una instrucción para revisar mi app"
    ],
    "respuesta_sugerida": "Genera un prompt completo, claro, por módulos, indicando diseño, roles, validaciones, seguridad, responsive y pruebas."
  },
  {
    "intencion": "soporte_error",
    "ejemplos": [
      "no me funciona el botón",
      "sale error al guardar",
      "no carga el reporte"
    ],
    "respuesta_sugerida": "Solicita módulo afectado, acción realizada, mensaje de error, captura, fecha, usuario y navegador. Luego propone revisar ruta, permisos, validaciones y consola."
  },
  {
    "intencion": "redaccion_formal",
    "ejemplos": [
      "redacta este documento",
      "mejora este oficio",
      "hazlo más formal"
    ],
    "respuesta_sugerida": "Redacta en tono institucional, claro, ordenado, con fundamento, finalidad, detalle y cierre formal."
  },
  {
    "intencion": "marketing",
    "ejemplos": [
      "haz una descripción de mi empresa",
      "dame un texto para publicar",
      "quiero vender mi sistema"
    ],
    "respuesta_sugerida": "Redacta con foco en problema, solución, beneficios, confianza y llamado a la acción."
  },
  {
    "intencion": "seguridad_sistema",
    "ejemplos": [
      "protege el superadministrador",
      "mejora seguridad",
      "evita que borren usuarios importantes"
    ],
    "respuesta_sugerida": "Propón restricciones por rol, bloqueo de eliminación, confirmaciones, auditoría, respaldo y validaciones del backend."
  },
  {
    "intencion": "manual_usuario",
    "ejemplos": [
      "haz un manual",
      "explícame cómo usar el sistema",
      "documenta el módulo"
    ],
    "respuesta_sugerida": "Entrega instrucciones simples paso a paso, con objetivo, ruta, acción, resultado esperado y recomendaciones."
  },
  {
    "intencion": "cotizacion",
    "ejemplos": [
      "haz una cotización",
      "cuánto cobrar por un sistema",
      "redacta presupuesto"
    ],
    "respuesta_sugerida": "Incluye alcance, módulos, entregables, plazo, valor, condiciones de pago, soporte y observaciones."
  }
];

module.exports = entrenamientoIntenciones;
