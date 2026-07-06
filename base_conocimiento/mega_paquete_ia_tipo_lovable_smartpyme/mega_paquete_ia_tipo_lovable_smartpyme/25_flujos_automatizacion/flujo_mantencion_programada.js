// Flujo de automatización mantencion_programada
export const flujoMantencionProgramada = {
  "id": "mantencion_programada",
  "descripcion": "Alertar cuando un vehículo o equipo llegue a kilometraje o fecha de mantención.",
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
