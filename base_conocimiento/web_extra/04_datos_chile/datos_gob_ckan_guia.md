# Guía Datos.gob.cl CKAN / DataStore

## Objetivo

Usar datasets públicos de Chile como apoyo para generar sistemas, reportes, catálogos y datos referenciales.

## Endpoints CKAN frecuentes

- datastore_search
- datastore_search_sql
- package_search
- package_show

## Ejemplo de uso conceptual

```text
https://datos.gob.cl/api/action/datastore_search?resource_id=ID_DEL_RECURSO&limit=100
```

## Qué puede aportar a SmartPyme

- Comunas y regiones.
- Servicios públicos.
- Rubros.
- Datos territoriales.
- Listados de establecimientos.
- Datos para dashboards demostrativos.

## Reglas

- Guardar solo datos abiertos.
- Revisar fecha de actualización.
- Revisar licencia del dataset.
- Guardar resumen limpio en JSON o CSV.
- Evitar datos personales sensibles.
