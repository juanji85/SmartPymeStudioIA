# Blueprint RRHH, asistencia y biometría

## Objetivo

Crear un sistema para controlar personal, turnos, asistencia, marcas de entrada y salida, atrasos, ausencias y conexión futura con reloj biométrico.

## Módulos

- Dashboard de RRHH.
- Personal.
- Cargos.
- Áreas.
- Turnos.
- Asistencia.
- Justificaciones.
- Configuración biométrica.
- Reportes.

## Reglas de negocio

- Cada empleado puede tener uno o más turnos.
- Cada marca debe registrar fecha, hora, empleado, tipo de marca y método.
- Los métodos pueden ser manual, biometría simulada, importación CSV o API biométrica.
- Si la entrada es posterior a la hora del turno, marcar atraso.
- Si no existe marca de entrada, marcar ausencia pendiente.
- Toda marca debe guardar usuario responsable o fuente biométrica.

## Campos empleado

- rut
- nombre
- cargo
- area
- telefono
- correo
- estado
- codigo_biometrico

## Campos asistencia

- empleado_id
- fecha
- hora
- tipo_marca
- metodo
- dispositivo_id
- observacion
- usuario_registro

## Integración biométrica futura

El navegador no se conecta directamente al reloj biométrico. Se recomienda usar un backend o servicio puente que lea el equipo mediante SDK/API y envíe marcas al sistema.
