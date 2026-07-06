// Flujo de automatización cotizacion_pendiente
export const flujoCotizacionPendiente = {
  "id": "cotizacion_pendiente",
  "descripcion": "Si una cotización no ha sido respondida, recordar seguimiento.",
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
