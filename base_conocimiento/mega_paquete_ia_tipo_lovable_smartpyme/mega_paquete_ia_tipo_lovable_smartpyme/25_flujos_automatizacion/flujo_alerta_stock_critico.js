// Flujo de automatización alerta_stock_critico
export const flujoAlertaStockCritico = {
  "id": "alerta_stock_critico",
  "descripcion": "Cuando un producto llega al stock mínimo, enviar alerta al administrador.",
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
