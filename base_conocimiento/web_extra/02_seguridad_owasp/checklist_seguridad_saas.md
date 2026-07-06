# Checklist de seguridad para sistemas SaaS

## Autenticación

- No guardar contraseñas en texto plano.
- Usar hash seguro en backend real.
- Bloquear intentos repetidos.
- No mostrar mensajes que revelen si existe el usuario.
- Usar sesiones o tokens con expiración.

## Autorización

- Validar permisos en backend, no solo en frontend.
- Separar roles: superadmin, admin, operador, consulta, auditor.
- Registrar auditoría en acciones críticas.

## Validación de datos

- Validar campos requeridos.
- Validar tipo de dato.
- Validar largo máximo.
- Validar formato de correo y RUT.
- Sanitizar texto antes de guardar o mostrar.

## API

- Usar HTTPS.
- Validar token.
- Limitar tamaño de payload.
- Manejar errores sin exponer stack trace.
- Registrar logs de eventos críticos.

## Archivos

- Validar extensión.
- Validar tamaño.
- Renombrar archivo al guardar.
- No ejecutar archivos subidos.
- Guardar archivos fuera de carpetas ejecutables.

## Producción

- Variables sensibles en `.env`.
- No subir `.env` a GitHub.
- Backups periódicos.
- Logs de acceso.
- Monitoreo.
