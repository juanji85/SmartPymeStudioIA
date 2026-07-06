// Flujo de automatización backup_nocturno
export const flujoBackupNocturno = {
  "id": "backup_nocturno",
  "descripcion": "Cada noche crear respaldo de base de datos y registrar resultado.",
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
