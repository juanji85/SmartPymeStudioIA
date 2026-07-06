# Blueprint POS y ventas

## Objetivo

Crear un sistema de punto de venta para registrar ventas, clientes, productos, caja, descuentos, stock y reportes.

## Módulos

- Dashboard POS.
- Productos.
- Clientes.
- Venta rápida.
- Caja.
- Movimientos.
- Reportes.
- Exportación CSV.

## Reglas

- Al vender, se descuenta stock.
- No permitir venta si no hay stock suficiente.
- Cada venta genera movimiento de stock y movimiento de caja.
- Registrar vendedor, fecha, total y medio de pago.
- Permitir anular ventas solo a administrador.

## Campos venta

- folio
- cliente_id
- usuario_id
- fecha
- subtotal
- descuento
- total
- medio_pago
- estado
