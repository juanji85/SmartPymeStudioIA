# Integración biométrica ZKTeco y asistencia

## Objetivo

Preparar SmartPyme para conectar un sistema de asistencia con relojes biométricos.

## Enfoque recomendado

El navegador no debe conectarse directamente al dispositivo biométrico. La arquitectura recomendada es:

1. Reloj biométrico conectado a red local.
2. Servicio puente en Windows o servidor local.
3. SDK o API del proveedor.
4. Backend SmartPyme.
5. Base de datos de marcas.
6. Frontend de asistencia y reportes.

## Datos necesarios del dispositivo

- IP.
- Puerto.
- Modelo.
- SDK compatible.
- Credenciales si aplica.
- Zona horaria.
- Tipo de marca.
- ID biométrico del empleado.

## Flujo de marcas

1. El empleado marca entrada o salida.
2. El reloj guarda la marca.
3. El servicio puente lee el log.
4. El backend registra marca.
5. El sistema calcula atraso, ausencia o salida.
6. El reporte muestra asistencia diaria o mensual.

## Campos dispositivo

- id
- nombre
- marca
- modelo
- ip
- puerto
- estado
- ultima_sincronizacion

## Campos marca biométrica

- empleado_id
- codigo_biometrico
- fecha
- hora
- tipo_marca
- dispositivo_id
- metodo
- raw_log
