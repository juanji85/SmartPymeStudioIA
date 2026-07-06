// Buenas prácticas de seguridad para sistemas SaaS
export const buenasPracticasSeguridad = {
  "autenticacion": [
    "Guardar contraseñas siempre con hash seguro.",
    "No guardar contraseñas en texto plano.",
    "Aplicar expiración de sesión.",
    "Bloquear o limitar intentos repetidos de inicio de sesión."
  ],
  "autorizacion": [
    "Validar permisos en frontend y backend.",
    "No confiar solo en ocultar botones.",
    "Crear middleware de roles.",
    "Registrar acciones críticas."
  ],
  "validacion_datos": [
    "Validar campos obligatorios.",
    "Sanitizar entradas.",
    "Usar consultas preparadas.",
    "Validar tipos de datos y rangos."
  ],
  "respaldo": [
    "Programar respaldos periódicos.",
    "Probar restauración.",
    "Guardar respaldo fuera del servidor principal.",
    "Registrar fecha y responsable."
  ],
  "produccion": [
    "Usar HTTPS.",
    "Ocultar variables sensibles.",
    "No exponer errores técnicos al usuario final.",
    "Mantener dependencias actualizadas."
  ]
};
