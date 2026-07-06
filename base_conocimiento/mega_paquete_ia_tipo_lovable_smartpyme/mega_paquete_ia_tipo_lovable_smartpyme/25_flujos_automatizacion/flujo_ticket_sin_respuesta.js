// Flujo de automatización ticket_sin_respuesta
export const flujoTicketSinRespuesta = {
  "id": "ticket_sin_respuesta",
  "descripcion": "Si un ticket lleva muchas horas sin respuesta, subir prioridad.",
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
