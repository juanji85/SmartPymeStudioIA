// Flujo de automatización cliente_inactivo
export const flujoClienteInactivo = {
  "id": "cliente_inactivo",
  "descripcion": "Si un cliente no compra en cierto tiempo, sugerir campaña de reactivación.",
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
