# Proyecto ejemplo: Sistema SaaS de inventario

## Descripción
Proyecto base generado a partir del blueprint `inventario_saas`.

## Módulos iniciales
- productos
- categorías
- stock
- entradas
- salidas
- stock crítico
- reportes
- usuarios

## Estructura sugerida
```txt
inventario_saas/
  frontend/
    src/
      components/
      pages/
      services/
  backend/
    controllers/
    routes/
    models/
  database/
    schema.sql
  docs/
    manual_usuario.md
```

## Primer desarrollo recomendado
1. Crear login.
2. Crear dashboard.
3. Crear módulo principal.
4. Conectar base de datos.
5. Crear reportes básicos.
6. Revisar roles y permisos.
