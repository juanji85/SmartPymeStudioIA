// Contratos API por módulo
export const contratosAPISaaS = {
  "productos": {
    "base": "/api/productos",
    "endpoints": [
      {
        "metodo": "GET",
        "ruta": "/api/productos",
        "descripcion": "Listar gestión de productos"
      },
      {
        "metodo": "GET",
        "ruta": "/api/productos/:id",
        "descripcion": "Obtener detalle de gestión de productos"
      },
      {
        "metodo": "POST",
        "ruta": "/api/productos",
        "descripcion": "Crear registro de gestión de productos"
      },
      {
        "metodo": "PUT",
        "ruta": "/api/productos/:id",
        "descripcion": "Actualizar registro de gestión de productos"
      },
      {
        "metodo": "DELETE",
        "ruta": "/api/productos/:id",
        "descripcion": "Eliminar o desactivar registro de gestión de productos"
      }
    ],
    "respuesta_exitosa": {
      "ok": true,
      "mensaje": "Operación realizada correctamente",
      "data": {}
    },
    "respuesta_error": {
      "ok": false,
      "mensaje": "No fue posible realizar la operación",
      "errores": []
    }
  },
  "movimientos_stock": {
    "base": "/api/movimientos-stock",
    "endpoints": [
      {
        "metodo": "GET",
        "ruta": "/api/movimientos-stock",
        "descripcion": "Listar movimientos de stock"
      },
      {
        "metodo": "GET",
        "ruta": "/api/movimientos-stock/:id",
        "descripcion": "Obtener detalle de movimientos de stock"
      },
      {
        "metodo": "POST",
        "ruta": "/api/movimientos-stock",
        "descripcion": "Crear registro de movimientos de stock"
      },
      {
        "metodo": "PUT",
        "ruta": "/api/movimientos-stock/:id",
        "descripcion": "Actualizar registro de movimientos de stock"
      },
      {
        "metodo": "DELETE",
        "ruta": "/api/movimientos-stock/:id",
        "descripcion": "Eliminar o desactivar registro de movimientos de stock"
      }
    ],
    "respuesta_exitosa": {
      "ok": true,
      "mensaje": "Operación realizada correctamente",
      "data": {}
    },
    "respuesta_error": {
      "ok": false,
      "mensaje": "No fue posible realizar la operación",
      "errores": []
    }
  },
  "clientes": {
    "base": "/api/clientes",
    "endpoints": [
      {
        "metodo": "GET",
        "ruta": "/api/clientes",
        "descripcion": "Listar gestión de clientes"
      },
      {
        "metodo": "GET",
        "ruta": "/api/clientes/:id",
        "descripcion": "Obtener detalle de gestión de clientes"
      },
      {
        "metodo": "POST",
        "ruta": "/api/clientes",
        "descripcion": "Crear registro de gestión de clientes"
      },
      {
        "metodo": "PUT",
        "ruta": "/api/clientes/:id",
        "descripcion": "Actualizar registro de gestión de clientes"
      },
      {
        "metodo": "DELETE",
        "ruta": "/api/clientes/:id",
        "descripcion": "Eliminar o desactivar registro de gestión de clientes"
      }
    ],
    "respuesta_exitosa": {
      "ok": true,
      "mensaje": "Operación realizada correctamente",
      "data": {}
    },
    "respuesta_error": {
      "ok": false,
      "mensaje": "No fue posible realizar la operación",
      "errores": []
    }
  },
  "ventas": {
    "base": "/api/ventas",
    "endpoints": [
      {
        "metodo": "GET",
        "ruta": "/api/ventas",
        "descripcion": "Listar ventas"
      },
      {
        "metodo": "GET",
        "ruta": "/api/ventas/:id",
        "descripcion": "Obtener detalle de ventas"
      },
      {
        "metodo": "POST",
        "ruta": "/api/ventas",
        "descripcion": "Crear registro de ventas"
      },
      {
        "metodo": "PUT",
        "ruta": "/api/ventas/:id",
        "descripcion": "Actualizar registro de ventas"
      },
      {
        "metodo": "DELETE",
        "ruta": "/api/ventas/:id",
        "descripcion": "Eliminar o desactivar registro de ventas"
      }
    ],
    "respuesta_exitosa": {
      "ok": true,
      "mensaje": "Operación realizada correctamente",
      "data": {}
    },
    "respuesta_error": {
      "ok": false,
      "mensaje": "No fue posible realizar la operación",
      "errores": []
    }
  },
  "usuarios": {
    "base": "/api/usuarios",
    "endpoints": [
      {
        "metodo": "GET",
        "ruta": "/api/usuarios",
        "descripcion": "Listar usuarios y roles"
      },
      {
        "metodo": "GET",
        "ruta": "/api/usuarios/:id",
        "descripcion": "Obtener detalle de usuarios y roles"
      },
      {
        "metodo": "POST",
        "ruta": "/api/usuarios",
        "descripcion": "Crear registro de usuarios y roles"
      },
      {
        "metodo": "PUT",
        "ruta": "/api/usuarios/:id",
        "descripcion": "Actualizar registro de usuarios y roles"
      },
      {
        "metodo": "DELETE",
        "ruta": "/api/usuarios/:id",
        "descripcion": "Eliminar o desactivar registro de usuarios y roles"
      }
    ],
    "respuesta_exitosa": {
      "ok": true,
      "mensaje": "Operación realizada correctamente",
      "data": {}
    },
    "respuesta_error": {
      "ok": false,
      "mensaje": "No fue posible realizar la operación",
      "errores": []
    }
  },
  "reportes": {
    "base": "/api/reportes",
    "endpoints": [
      {
        "metodo": "GET",
        "ruta": "/api/reportes",
        "descripcion": "Listar reportes"
      },
      {
        "metodo": "GET",
        "ruta": "/api/reportes/:id",
        "descripcion": "Obtener detalle de reportes"
      },
      {
        "metodo": "POST",
        "ruta": "/api/reportes",
        "descripcion": "Crear registro de reportes"
      },
      {
        "metodo": "PUT",
        "ruta": "/api/reportes/:id",
        "descripcion": "Actualizar registro de reportes"
      },
      {
        "metodo": "DELETE",
        "ruta": "/api/reportes/:id",
        "descripcion": "Eliminar o desactivar registro de reportes"
      }
    ],
    "respuesta_exitosa": {
      "ok": true,
      "mensaje": "Operación realizada correctamente",
      "data": {}
    },
    "respuesta_error": {
      "ok": false,
      "mensaje": "No fue posible realizar la operación",
      "errores": []
    }
  },
  "proveedores": {
    "base": "/api/proveedores",
    "endpoints": [
      {
        "metodo": "GET",
        "ruta": "/api/proveedores",
        "descripcion": "Listar proveedores"
      },
      {
        "metodo": "GET",
        "ruta": "/api/proveedores/:id",
        "descripcion": "Obtener detalle de proveedores"
      },
      {
        "metodo": "POST",
        "ruta": "/api/proveedores",
        "descripcion": "Crear registro de proveedores"
      },
      {
        "metodo": "PUT",
        "ruta": "/api/proveedores/:id",
        "descripcion": "Actualizar registro de proveedores"
      },
      {
        "metodo": "DELETE",
        "ruta": "/api/proveedores/:id",
        "descripcion": "Eliminar o desactivar registro de proveedores"
      }
    ],
    "respuesta_exitosa": {
      "ok": true,
      "mensaje": "Operación realizada correctamente",
      "data": {}
    },
    "respuesta_error": {
      "ok": false,
      "mensaje": "No fue posible realizar la operación",
      "errores": []
    }
  },
  "cotizaciones": {
    "base": "/api/cotizaciones",
    "endpoints": [
      {
        "metodo": "GET",
        "ruta": "/api/cotizaciones",
        "descripcion": "Listar cotizaciones"
      },
      {
        "metodo": "GET",
        "ruta": "/api/cotizaciones/:id",
        "descripcion": "Obtener detalle de cotizaciones"
      },
      {
        "metodo": "POST",
        "ruta": "/api/cotizaciones",
        "descripcion": "Crear registro de cotizaciones"
      },
      {
        "metodo": "PUT",
        "ruta": "/api/cotizaciones/:id",
        "descripcion": "Actualizar registro de cotizaciones"
      },
      {
        "metodo": "DELETE",
        "ruta": "/api/cotizaciones/:id",
        "descripcion": "Eliminar o desactivar registro de cotizaciones"
      }
    ],
    "respuesta_exitosa": {
      "ok": true,
      "mensaje": "Operación realizada correctamente",
      "data": {}
    },
    "respuesta_error": {
      "ok": false,
      "mensaje": "No fue posible realizar la operación",
      "errores": []
    }
  },
  "soporte": {
    "base": "/api/soporte",
    "endpoints": [
      {
        "metodo": "GET",
        "ruta": "/api/soporte",
        "descripcion": "Listar soporte"
      },
      {
        "metodo": "GET",
        "ruta": "/api/soporte/:id",
        "descripcion": "Obtener detalle de soporte"
      },
      {
        "metodo": "POST",
        "ruta": "/api/soporte",
        "descripcion": "Crear registro de soporte"
      },
      {
        "metodo": "PUT",
        "ruta": "/api/soporte/:id",
        "descripcion": "Actualizar registro de soporte"
      },
      {
        "metodo": "DELETE",
        "ruta": "/api/soporte/:id",
        "descripcion": "Eliminar o desactivar registro de soporte"
      }
    ],
    "respuesta_exitosa": {
      "ok": true,
      "mensaje": "Operación realizada correctamente",
      "data": {}
    },
    "respuesta_error": {
      "ok": false,
      "mensaje": "No fue posible realizar la operación",
      "errores": []
    }
  },
  "suscripciones": {
    "base": "/api/suscripciones",
    "endpoints": [
      {
        "metodo": "GET",
        "ruta": "/api/suscripciones",
        "descripcion": "Listar suscripciones"
      },
      {
        "metodo": "GET",
        "ruta": "/api/suscripciones/:id",
        "descripcion": "Obtener detalle de suscripciones"
      },
      {
        "metodo": "POST",
        "ruta": "/api/suscripciones",
        "descripcion": "Crear registro de suscripciones"
      },
      {
        "metodo": "PUT",
        "ruta": "/api/suscripciones/:id",
        "descripcion": "Actualizar registro de suscripciones"
      },
      {
        "metodo": "DELETE",
        "ruta": "/api/suscripciones/:id",
        "descripcion": "Eliminar o desactivar registro de suscripciones"
      }
    ],
    "respuesta_exitosa": {
      "ok": true,
      "mensaje": "Operación realizada correctamente",
      "data": {}
    },
    "respuesta_error": {
      "ok": false,
      "mensaje": "No fue posible realizar la operación",
      "errores": []
    }
  }
};
