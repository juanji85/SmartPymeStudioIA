# SmartPyme Web Extra Knowledge Pack

Este paquete agrega conocimiento local para que SmartPyme Studio IA pueda crear sistemas más variados y no dependa solo de archivos `.js`.

## Qué contiene

- Blueprints de ERP, inventario, POS, CRM, RRHH, asistencia, biometría, tickets, reservas, finanzas y mantenimiento.
- Checklists de seguridad basados en buenas prácticas OWASP.
- Ejemplos OpenAPI en YAML para APIs de inventario, asistencia y biometría.
- JSON Schemas para productos, clientes, empleados, asistencia, tickets y ventas.
- Modelos SQL para convertir los prototipos locales en sistemas reales.
- Guías para usar ChileCompra, Datos.gob.cl y la API que recibiste.
- Plantillas Schema.org para mejorar SEO y datos estructurados.
- Documentación para integración futura con biometría.

## Cómo se usa

Copia la carpeta `web_extra` dentro de:

```text
C:\xampp\htdocs\Proyectos\SmartPymeStudioIA\base_conocimiento
```

Luego reemplaza el archivo:

```text
C:\xampp\htdocs\Proyectos\SmartPymeStudioIA\smartpyme_local_engine.js
```

por la versión incluida en la raíz de este ZIP.

Después reinicia:

```powershell
taskkill /F /IM node.exe
node server.js
```

Y revisa:

```text
http://localhost:3001/api/base-local
```
