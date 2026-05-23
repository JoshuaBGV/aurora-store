-- ============================================================================
-- AURORA: TESOROS ARTESANALES - CONSULTAS ÚTILES
-- ============================================================================
-- Archivo: QUERIES_UTILES.sql
-- Descripcción: Ejemplos de consultas para gestionar la tienda
-- Ejecutar en phpMyAdmin o terminal MySQL
-- ============================================================================

USE aurora_ecommerce;

-- ============================================================================
-- CONSULTAS DE PRODUCTOS
-- ============================================================================

-- Ver todos los productos activos
SELECT * FROM productos WHERE estado = 'activo' ORDER BY nombre ASC;

-- Ver productos por categoría
SELECT * FROM productos 
WHERE categoria = 'Llaveros' AND estado = 'activo';

-- Contar productos por categoría
SELECT categoria, COUNT(*) as total 
FROM productos 
WHERE estado = 'activo'
GROUP BY categoria 
ORDER BY total DESC;

-- Producto más caro
SELECT nombre, precio 
FROM productos 
WHERE estado = 'activo'
ORDER BY precio DESC 
LIMIT 1;

-- Producto más barato
SELECT nombre, precio 
FROM productos 
WHERE estado = 'activo'
ORDER BY precio ASC 
LIMIT 1;

-- Precio promedio por categoría
SELECT categoria, AVG(precio) as precio_promedio, COUNT(*) as total
FROM productos 
WHERE estado = 'activo'
GROUP BY categoria
ORDER BY precio_promedio DESC;

-- ============================================================================
-- CONSULTAS DE ÓRDENES
-- ============================================================================

-- Ver todas las órdenes
SELECT id, nombre_cliente, email, total, estado, fecha 
FROM pedidos 
ORDER BY fecha DESC;

-- Órdenes pendientes
SELECT * FROM pedidos 
WHERE estado = 'pendiente' 
ORDER BY fecha DESC;

-- Órdenes confirmadas
SELECT * FROM pedidos 
WHERE estado = 'confirmado' 
ORDER BY fecha DESC;

-- Órdenes de un cliente
SELECT * FROM pedidos 
WHERE email = 'cliente@email.com'
ORDER BY fecha DESC;

-- Órdenes entre fechas
SELECT * FROM pedidos 
WHERE fecha BETWEEN '2025-01-01' AND '2025-12-31'
ORDER BY fecha DESC;

-- Total de ventas
SELECT 
    COUNT(*) as total_ordenes,
    SUM(total) as ingresos_totales,
    AVG(total) as ticket_promedio,
    MAX(total) as orden_maxima,
    MIN(total) as orden_minima
FROM pedidos;

-- Ingresos por mes
SELECT 
    DATE_FORMAT(fecha, '%Y-%m') as mes,
    COUNT(*) as ordenes,
    SUM(total) as ingresos
FROM pedidos
WHERE estado != 'cancelado'
GROUP BY DATE_FORMAT(fecha, '%Y-%m')
ORDER BY mes DESC;

-- Cliente que más gastó
SELECT 
    nombre_cliente,
    COUNT(*) as ordenes,
    SUM(total) as total_gastado
FROM pedidos
GROUP BY nombre_cliente
ORDER BY total_gastado DESC
LIMIT 1;

-- ============================================================================
-- CONSULTAS DE DETALLES DE ÓRDENES
-- ============================================================================

-- Ver detalles de una orden específica
SELECT 
    dp.id,
    dp.cantidad,
    p.nombre,
    dp.precio_unitario,
    (dp.cantidad * dp.precio_unitario) as subtotal
FROM detalles_pedido dp
JOIN productos p ON dp.producto_id = p.id
WHERE dp.pedido_id = 1;

-- Producto más vendido
SELECT 
    p.nombre,
    COUNT(dp.id) as veces_vendido,
    SUM(dp.cantidad) as unidades,
    SUM(dp.cantidad * dp.precio_unitario) as ingresos
FROM detalles_pedido dp
JOIN productos p ON dp.producto_id = p.id
GROUP BY p.id
ORDER BY veces_vendido DESC
LIMIT 1;

-- Productos vendidos por categoría
SELECT 
    p.categoria,
    COUNT(dp.id) as veces_vendido,
    SUM(dp.cantidad) as unidades_totales,
    SUM(dp.cantidad * dp.precio_unitario) as ingresos
FROM detalles_pedido dp
JOIN productos p ON dp.producto_id = p.id
GROUP BY p.categoria
ORDER BY ingresos DESC;

-- Orden completa (cliente + detalles)
SELECT 
    pd.id as orden_id,
    pd.nombre_cliente,
    pd.email,
    pd.telefono,
    pd.direccion,
    pd.total,
    pd.estado,
    pd.fecha,
    p.nombre as producto,
    dp.cantidad,
    dp.precio_unitario
FROM pedidos pd
JOIN detalles_pedido dp ON pd.id = dp.pedido_id
JOIN productos p ON dp.producto_id = p.id
WHERE pd.id = 1;

-- ============================================================================
-- INSERTS DE PRUEBA
-- ============================================================================

-- Insertar una orden de prueba
-- INSERT INTO pedidos (nombre_cliente, email, telefono, direccion, total)
-- VALUES ('María García', 'maria@email.com', '+503 7123 4567', 'Calle Principal 123', 25.00);

-- Insertar detalles de la orden (cambiar pedido_id al ID generado)
-- INSERT INTO detalles_pedido (pedido_id, producto_id, cantidad, precio_unitario)
-- VALUES (1, 1, 2, 3.00);

-- ============================================================================
-- UPDATES ÚTILES
-- ============================================================================

-- Cambiar estado de una orden
UPDATE pedidos 
SET estado = 'confirmado' 
WHERE id = 1;

-- Actualizar estado de múltiples órdenes
UPDATE pedidos 
SET estado = 'en_produccion' 
WHERE estado = 'confirmado' AND fecha < DATE_SUB(NOW(), INTERVAL 1 DAY);

-- Marcar productos como inactivos
UPDATE productos 
SET estado = 'inactivo' 
WHERE precio > 50;

-- ============================================================================
-- DELETES (CON CUIDADO!)
-- ============================================================================

-- Eliminar órdenes canceladas
-- DELETE FROM pedidos WHERE estado = 'cancelado';

-- ============================================================================
-- ÍNDICES Y PERFORMANCE
-- ============================================================================

-- Ver índices
SHOW INDEXES FROM productos;
SHOW INDEXES FROM pedidos;
SHOW INDEXES FROM detalles_pedido;

-- Agregar índice de búsqueda
-- ALTER TABLE productos ADD INDEX idx_busqueda (nombre, categoria);

-- Análisis de tabla
ANALYZE TABLE productos;
ANALYZE TABLE pedidos;
ANALYZE TABLE detalles_pedido;

-- ============================================================================
-- REPORTES
-- ============================================================================

-- Reporte de ventas diarias
SELECT 
    DATE(fecha) as dia,
    COUNT(*) as ordenes,
    SUM(total) as ingresos,
    AVG(total) as ticket_promedio
FROM pedidos
WHERE estado != 'cancelado'
GROUP BY DATE(fecha)
ORDER BY dia DESC
LIMIT 30;

-- Reporte de productos con bajo stock (inventario)
-- (Esta tabla no existe, es ejemplo para futura expansión)
-- SELECT nombre, stock FROM productos WHERE stock < 5;

-- Clientes más activos
SELECT 
    nombre_cliente,
    COUNT(*) as ordenes,
    GROUP_CONCAT(DISTINCT email) as email,
    MAX(fecha) as ultima_compra
FROM pedidos
GROUP BY nombre_cliente
ORDER BY ordenes DESC
LIMIT 10;

-- ============================================================================
-- LIMPIEZA DE DATOS
-- ============================================================================

-- Remover órdenes de prueba más antiguos de 30 días
-- DELETE FROM pedidos WHERE estado = 'pendiente' AND fecha < DATE_SUB(NOW(), INTERVAL 30 DAY);

-- Restaurar estado de todas las órdenes a pendiente (para testing)
-- UPDATE pedidos SET estado = 'pendiente';

-- ============================================================================
-- MONITOREO
-- ============================================================================

-- Revisar el tamaño de la BD
SELECT 
    table_name,
    ROUND(((data_length + index_length) / 1024 / 1024), 2) as size_mb
FROM information_schema.TABLES
WHERE table_schema = 'aurora_ecommerce'
ORDER BY (data_length + index_length) DESC;

-- Ver conexiones activas
-- SHOW PROCESSLIST;

-- ============================================================================
-- EJEMPLOS PRÁCTICOS
-- ============================================================================

-- Dashboard: Resumen del día
SELECT 
    'Órdenes Hoy' as metrica,
    COUNT(*) as valor
FROM pedidos
WHERE DATE(fecha) = CURDATE()
UNION ALL
SELECT 'Ingresos Hoy', SUM(total)
FROM pedidos
WHERE DATE(fecha) = CURDATE() AND estado != 'cancelado'
UNION ALL
SELECT 'Órdenes Pendientes', COUNT(*)
FROM pedidos
WHERE estado = 'pendiente';

-- Top 5 productos más vendidos en el último mes
SELECT 
    p.nombre,
    SUM(dp.cantidad) as unidades,
    SUM(dp.cantidad * dp.precio_unitario) as ingresos
FROM detalles_pedido dp
JOIN productos p ON dp.producto_id = p.id
JOIN pedidos pd ON dp.pedido_id = pd.id
WHERE pd.fecha >= DATE_SUB(NOW(), INTERVAL 1 MONTH)
GROUP BY p.id
ORDER BY unidades DESC
LIMIT 5;
