// Flujo de automatización cierre_caja_diario
export const flujoCierreCajaDiario = {
  "id": "cierre_caja_diario",
  "descripcion": "Al finalizar el día, generar resumen de ventas y movimientos.",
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
