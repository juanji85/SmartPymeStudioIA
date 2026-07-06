// Base de respuestas y diagnóstico para soporte técnico
const soporteTecnicoKnowledge = [
  {
    "id": "st_001",
    "categoria": "soporte",
    "titulo": "Datos mínimos para revisar un problema",
    "contenido": "Para revisar un problema técnico se debe solicitar nombre del usuario, módulo afectado, acción realizada, mensaje de error, fecha y hora aproximada, navegador utilizado, dispositivo y captura de pantalla si corresponde."
  },
  {
    "id": "st_002",
    "categoria": "soporte",
    "titulo": "Respuesta inicial a incidencia",
    "contenido": "Gracias por informar el inconveniente. Revisaremos el caso con los antecedentes entregados. Para avanzar, por favor indíquenos en qué módulo ocurrió, qué acción estaba realizando y si aparece algún mensaje de error."
  },
  {
    "id": "st_003",
    "categoria": "soporte",
    "titulo": "Problema de inicio de sesión",
    "contenido": "Si el usuario no puede iniciar sesión, se debe verificar correo ingresado, contraseña, estado del usuario, rol asignado, conexión a internet, bloqueo por intentos fallidos y correcta configuración de sesión."
  },
  {
    "id": "st_004",
    "categoria": "soporte",
    "titulo": "Botón no funciona",
    "contenido": "Cuando un botón no responde, se debe revisar si tiene evento asignado, ruta correcta, permisos del usuario, validaciones previas, errores en consola y conexión con el backend."
  },
  {
    "id": "st_005",
    "categoria": "soporte",
    "titulo": "No guarda formulario",
    "contenido": "Cuando un formulario no guarda, se debe revisar campos obligatorios, nombres de variables, validación de datos, conexión con base de datos, respuesta del servidor y mensajes de error visibles para el usuario."
  },
  {
    "id": "st_006",
    "categoria": "soporte",
    "titulo": "Reporte no muestra datos",
    "contenido": "Si un reporte aparece vacío, se debe verificar rango de fechas, filtros aplicados, existencia de registros, permisos del usuario, consulta a la base de datos y formato esperado por el gráfico o tabla."
  },
  {
    "id": "st_007",
    "categoria": "soporte",
    "titulo": "Cierre de ticket",
    "contenido": "El caso fue revisado y corregido. Se recomienda actualizar el navegador, ingresar nuevamente al sistema y validar la operación. Quedamos atentos ante cualquier nueva observación."
  },
  {
    "id": "st_008",
    "categoria": "soporte",
    "titulo": "Mantenimiento preventivo",
    "contenido": "Es recomendable revisar periódicamente respaldos, logs de errores, usuarios activos, permisos, rendimiento de consultas, certificados, dependencias y formularios críticos del sistema."
  }
];

module.exports = soporteTecnicoKnowledge;
