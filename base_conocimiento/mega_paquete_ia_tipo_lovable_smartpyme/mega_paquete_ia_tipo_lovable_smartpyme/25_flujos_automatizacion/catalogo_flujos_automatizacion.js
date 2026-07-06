// Flujos de automatización reutilizables
export const catalogoFlujosAutomatizacion = [
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
    "id": "cotizacion_pendiente",
    "descripcion": "Si una cotización no ha sido respondida, recordar seguimiento.",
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
  },
  {
    "id": "vencimiento_documento",
    "descripcion": "Alertar antes del vencimiento de documentos importantes.",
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
  },
  {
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
  },
  {
    "id": "reporte_semanal",
    "descripcion": "Generar resumen semanal de indicadores principales.",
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
  }
];
