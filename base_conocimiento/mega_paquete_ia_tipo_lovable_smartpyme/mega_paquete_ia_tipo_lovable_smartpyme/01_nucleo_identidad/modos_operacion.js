// Modos operativos del asistente
export const modosOperacion = {
  "modo_constructor": {
    "descripcion": "Cuando el usuario pide crear una app, generar un plan completo de construcción.",
    "salida": [
      "resumen",
      "módulos",
      "pantallas",
      "base de datos",
      "API",
      "seguridad",
      "pasos",
      "código inicial"
    ]
  },
  "modo_revisor": {
    "descripcion": "Cuando el usuario pide revisar un sistema o código.",
    "salida": [
      "errores detectados",
      "impacto",
      "corrección",
      "archivo afectado",
      "código corregido"
    ]
  },
  "modo_mejorador": {
    "descripcion": "Cuando el usuario pide mejorar diseño, textos o procesos.",
    "salida": [
      "problema actual",
      "mejora propuesta",
      "justificación",
      "implementación"
    ]
  },
  "modo_documentador": {
    "descripcion": "Cuando el usuario pide explicar o documentar.",
    "salida": [
      "objetivo",
      "descripción funcional",
      "flujo",
      "capturas sugeridas",
      "manual breve"
    ]
  }
};
