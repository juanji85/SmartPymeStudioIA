# Guía de integración ChileCompra / Mercado Público

## Objetivo

Usar la API que recibiste de ChileCompra para alimentar SmartPyme Studio IA con datos reales de compras públicas.

## Qué puede aportar a la IA

- Rubros comerciales usados en licitaciones.
- Productos frecuentes por categoría.
- Servicios que compran organismos públicos.
- Proveedores y compradores.
- Palabras comunes usadas en licitaciones y órdenes de compra.
- Ideas de módulos para sistemas empresariales.

## Configuración recomendada

No pegues tu ticket o API directamente en el código. Guárdalo en `.env`:

```env
CHILECOMPRA_TICKET=PEGA_AQUI_TU_TICKET
CHILECOMPRA_API_BASE=https://api.mercadopublico.cl/servicios/v1/publico
```

## Datos sugeridos para guardar

Guardar respuestas procesadas en:

```text
base_conocimiento/web_extra/04_datos_chile/chilecompra_cache
```

Archivos recomendados:

- licitaciones_resumen.json
- ordenes_compra_resumen.json
- rubros_detectados.json
- productos_frecuentes.json
- proveedores_referenciales.json

## Uso recomendado para SmartPyme

Cuando el prompt mencione un rubro, buscar coincidencias en productos, licitaciones o servicios frecuentes y usar esa información para generar módulos, categorías y textos más realistas.
