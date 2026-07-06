INSERT INTO roles (nombre, descripcion) VALUES
('superadministrador', 'Control total del sistema'),
('administrador', 'Administra módulos y usuarios'),
('operador', 'Registra operaciones diarias'),
('consulta', 'Solo puede revisar información');

INSERT INTO categorias (nombre, descripcion) VALUES
('Tecnología', 'Productos y accesorios tecnológicos'),
('Oficina', 'Insumos de oficina'),
('Repuestos', 'Repuestos y partes'),
('Limpieza', 'Artículos de limpieza');

INSERT INTO productos (categoria_id, sku, nombre, descripcion, stock, stock_minimo, precio) VALUES
(1, 'TEC-001', 'Mouse inalámbrico', 'Mouse ergonómico para oficina', 25, 5, 8990),
(1, 'TEC-002', 'Teclado USB', 'Teclado estándar', 12, 4, 11990),
(2, 'OFI-001', 'Resma papel carta', 'Papel blanco tamaño carta', 8, 10, 4990),
(3, 'REP-001', 'Filtro de aire', 'Repuesto vehicular referencial', 3, 5, 15990);
