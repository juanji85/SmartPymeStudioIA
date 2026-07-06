// Buenas prácticas de seguridad para sistemas web de gestión
const seguridadBuenasPracticas = [
  {
    "id": "sec_001",
    "categoria": "seguridad",
    "titulo": "Control de roles",
    "contenido": "Todo sistema con usuarios debe aplicar control de roles para que cada persona acceda solo a las funciones que necesita. Administrador puede gestionar todo, operador puede registrar movimientos y consulta solo puede visualizar información."
  },
  {
    "id": "sec_002",
    "categoria": "seguridad",
    "titulo": "Validación de formularios",
    "contenido": "Los formularios deben validar campos obligatorios, formatos, largos máximos, números positivos, correos válidos y datos coherentes antes de guardar información."
  },
  {
    "id": "sec_003",
    "categoria": "seguridad",
    "titulo": "Sesiones seguras",
    "contenido": "El sistema debe cerrar sesión correctamente, proteger rutas privadas, impedir acceso directo sin autenticación y evitar que usuarios inactivos mantengan sesiones abiertas indefinidamente."
  },
  {
    "id": "sec_004",
    "categoria": "seguridad",
    "titulo": "Respaldos",
    "contenido": "Toda pyme que usa un sistema debe contar con respaldos periódicos de base de datos y archivos importantes. Los respaldos deben probarse para confirmar que pueden restaurarse."
  },
  {
    "id": "sec_005",
    "categoria": "seguridad",
    "titulo": "Contraseñas",
    "contenido": "Las contraseñas deben almacenarse cifradas, no deben enviarse por texto plano y deben promover una longitud adecuada con combinación de letras, números y símbolos."
  },
  {
    "id": "sec_006",
    "categoria": "seguridad",
    "titulo": "Auditoría",
    "contenido": "Los sistemas de gestión deben registrar acciones relevantes como creación, edición, eliminación, inicio de sesión, cambios de stock y modificaciones de usuarios para mantener trazabilidad."
  },
  {
    "id": "sec_007",
    "categoria": "seguridad",
    "titulo": "Principio de mínimo privilegio",
    "contenido": "Cada usuario debe tener el menor nivel de acceso necesario para cumplir sus funciones. Esto reduce riesgos por errores, uso indebido o eliminación accidental de información."
  },
  {
    "id": "sec_008",
    "categoria": "seguridad",
    "titulo": "Protección de administrador principal",
    "contenido": "El usuario superadministrador no debe poder eliminarse desde la interfaz. Si se permite editarlo, el sistema debe impedir su eliminación, desactivación accidental o cambio a un rol inferior sin confirmación reforzada."
  }
];

module.exports = seguridadBuenasPracticas;
