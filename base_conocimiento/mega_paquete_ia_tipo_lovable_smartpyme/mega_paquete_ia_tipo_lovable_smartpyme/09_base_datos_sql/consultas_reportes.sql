-- Productos con stock crítico
SELECT id, sku, nombre, stock, stock_minimo
FROM productos
WHERE stock <= stock_minimo
AND estado = 'activo'
ORDER BY stock ASC;

-- Valor estimado del inventario
SELECT SUM(stock * precio) AS valor_total_inventario
FROM productos
WHERE estado = 'activo';

-- Últimos movimientos de stock
SELECT 
  m.id,
  p.nombre AS producto,
  m.tipo,
  m.cantidad,
  u.nombre AS usuario,
  m.creado_en
FROM movimientos_stock m
JOIN productos p ON p.id = m.producto_id
JOIN usuarios u ON u.id = m.usuario_id
ORDER BY m.creado_en DESC
LIMIT 20;

-- Ventas por mes
SELECT 
  DATE_FORMAT(creado_en, '%Y-%m') AS mes,
  SUM(total) AS total_ventas,
  COUNT(*) AS cantidad_ventas
FROM ventas
WHERE estado = 'pagada'
GROUP BY DATE_FORMAT(creado_en, '%Y-%m')
ORDER BY mes DESC;
