# Cómo integrar el paquete en tu IA local

## Paso 1: Copiar carpeta

Copia la carpeta completa del paquete dentro de la carpeta de datos de tu IA.

Ejemplo:

```txt
mi_ia_local/
  data/
    mega_paquete_ia_tipo_lovable_smartpyme/
```

## Paso 2: Cargar el índice

Usa `indice_mega_paquete.js` como archivo principal para saber qué módulos existen.

## Paso 3: Cargar por intención

Tu IA no necesita leer todo siempre. Puede cargar por intención:

- Si el usuario pide crear un sistema: cargar blueprints, generadores y módulos SaaS.
- Si el usuario pide diseño: cargar componentes UI, paleta visual y copy.
- Si el usuario pide base de datos: cargar SQL, modelos y relaciones.
- Si el usuario pide seguridad: cargar validadores, roles y checklist.
- Si el usuario pide marketing: cargar marketing, landing y ventas.

## Paso 4: Usar el buscador local

La carpeta `15_motor_busqueda_local` incluye una búsqueda simple por palabras clave.

## Paso 5: Personalizar

Puedes cambiar textos, agregar tus propios proyectos, copiar módulos nuevos y adaptar todo a SmartPyme Norte.
