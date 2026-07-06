# Blueprint Sistema de Inventario SaaS

## Objetivo

Crear un sistema de inventario para pymes con control de productos, stock, movimientos, proveedores, valorización y alertas.

## Módulos

- Dashboard de inventario.
- Productos.
- Categorías.
- Proveedores.
- Entradas de stock.
- Salidas de stock.
- Ajustes de inventario.
- Stock crítico.
- Reportes.
- Exportación CSV.

## Reglas de negocio

- El stock no puede quedar negativo.
- Cada entrada aumenta stock.
- Cada salida disminuye stock.
- Si stock actual <= stock mínimo, marcar como stock crítico.
- El valor de inventario se calcula como stock actual x costo unitario.
- Toda modificación de stock debe generar un movimiento.

## Campos producto

- sku
- nombre
- categoria
- descripcion
- stock_actual
- stock_minimo
- costo_unitario
- precio_venta
- proveedor_id
- estado

## Reportes

- Productos con bajo stock.
- Valor total del inventario.
- Últimos movimientos.
- Entradas por periodo.
- Salidas por periodo.
- Productos más movidos.
