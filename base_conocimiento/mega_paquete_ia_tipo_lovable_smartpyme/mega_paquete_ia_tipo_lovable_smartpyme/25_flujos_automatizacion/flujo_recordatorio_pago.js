// Flujo de automatización recordatorio_pago
export const flujoRecordatorioPago = {
  "id": "recordatorio_pago",
  "descripcion": "Cuando una suscripción está por vencer, enviar recordatorio al cliente.",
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
