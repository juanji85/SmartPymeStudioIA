// Flujo de automatización vencimiento_documento
export const flujoVencimientoDocumento = {
  "id": "vencimiento_documento",
  "descripcion": "Alertar antes del vencimiento de documentos importantes.",
  "gatillo": "evento o fecha programada",
  "condiciones": [
    "validar datos",
    "verificar estado",
    "evitar duplicados"
  ],
  "acciones": [
    "crear notificación",
    "registrar log",
    "avisar al usuario responsable"
  ],
  "pruebas": [
    "probar caso normal",
    "probar datos incompletos",
    "probar repetición"
  ]
};
