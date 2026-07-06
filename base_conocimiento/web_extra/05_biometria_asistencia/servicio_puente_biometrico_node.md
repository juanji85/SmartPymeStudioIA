# Servicio puente biométrico con Node.js

## Objetivo

Crear un servicio local que conecte un reloj biométrico con SmartPyme.

## Arquitectura

```text
Reloj biométrico -> SDK/API -> Servicio puente Node.js -> API SmartPyme -> MySQL
```

## Responsabilidades del servicio puente

- Conectarse al dispositivo por IP y puerto.
- Leer usuarios biométricos.
- Leer logs de asistencia.
- Transformar logs a formato SmartPyme.
- Enviar registros al backend.
- Guardar bitácora de errores.
- Evitar duplicados.

## Variables .env sugeridas

```env
BIOMETRIA_IP=192.168.1.201
BIOMETRIA_PORT=4370
BIOMETRIA_MODELO=ZKTeco
SMARTPYME_API=http://localhost:3001/api
SMARTPYME_API_TOKEN=CAMBIAR
```

## Nota técnica

Cada modelo puede requerir SDK específico. Antes de prometer integración real a un cliente, confirmar modelo, protocolo, licencia, driver, red y forma de extracción de logs.
