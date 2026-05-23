<?php
/**
 * ============================================================================
 * AURORA: TESOROS ARTESANALES - API CREATE ORDER (OPTIMIZADA)
 * ============================================================================
 * Archivo: api/create_order.php
 * Método: POST
 * Descripción: Procesa la orden con transacciones y caché
 * ============================================================================
 */

require_once __DIR__ . '/../config/conexion.php';

// Habilitar compresión
ob_start('ob_gzhandler');

// No cachear POST
header('Cache-Control: no-cache, no-store, must-revalidate');

// Validar método POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
    exit;
}

// Obtener datos JSON del body
$input = json_decode(file_get_contents('php://input'), true);

// Validar datos requeridos
$errores = [];

if (empty($input['nombre_cliente'])) $errores[] = 'Nombre requerido';
if (empty($input['email']) || !filter_var($input['email'], FILTER_VALIDATE_EMAIL)) {
    $errores[] = 'Email válido requerido';
}
if (empty($input['telefono'])) $errores[] = 'Teléfono requerido';
if (empty($input['direccion'])) $errores[] = 'Dirección requerida';
if (empty($input['items']) || !is_array($input['items']) || count($input['items']) === 0) {
    $errores[] = 'Carrito vacío';
}

// Si hay errores, retornar
if (!empty($errores)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Validación fallida',
        'errores' => $errores
    ]);
    ob_end_flush();
    exit;
}

// Iniciar transacción
try {
    $pdo->beginTransaction();
    
    // Sanitizar datos de entrada
    $nombre_cliente = htmlspecialchars(trim($input['nombre_cliente']), ENT_QUOTES, 'UTF-8');
    $email = htmlspecialchars(trim($input['email']), ENT_QUOTES, 'UTF-8');
    $telefono = htmlspecialchars(trim($input['telefono']), ENT_QUOTES, 'UTF-8');
    $direccion = htmlspecialchars(trim($input['direccion']), ENT_QUOTES, 'UTF-8');
    $notas = isset($input['notas_personalizacion']) ? 
             htmlspecialchars(trim($input['notas_personalizacion']), ENT_QUOTES, 'UTF-8') : '';
    
    // Calcular total Y obtener precios en UNA SOLA consulta
    $total = 0;
    $productos_cache = [];
    
    // Obtener todos los IDs de productos
    $ids = array_column($input['items'], 'producto_id');
    if (!empty($ids)) {
        $placeholders = implode(',', array_fill(0, count($ids), '?'));
        $stmt = $pdo->prepare("SELECT id, precio FROM productos WHERE id IN ($placeholders) AND estado = 'activo'");
        $stmt->execute($ids);
        
        while ($row = $stmt->fetch()) {
            $productos_cache[$row['id']] = $row['precio'];
        }
    }
    
    // Validar que todos los productos existan
    foreach ($input['items'] as $item) {
        if (!isset($productos_cache[$item['producto_id']])) {
            throw new Exception("Producto ID {$item['producto_id']} no encontrado");
        }
        $total += $productos_cache[$item['producto_id']] * $item['cantidad'];
    }
    
    // Insertar pedido
    $sql_pedido = 'INSERT INTO pedidos 
                   (nombre_cliente, email, telefono, direccion, notas_personalizacion, total) 
                   VALUES (?, ?, ?, ?, ?, ?)';
    
    $stmt = $pdo->prepare($sql_pedido);
    $stmt->execute([
        $nombre_cliente,
        $email,
        $telefono,
        $direccion,
        $notas,
        $total
    ]);
    
    $pedido_id = $pdo->lastInsertId();
    
    // Insertar detalles del pedido
    $sql_detalle = 'INSERT INTO detalles_pedido 
                    (pedido_id, producto_id, cantidad, precio_unitario, notas_producto) 
                    VALUES (?, ?, ?, ?, ?)';
    
    $stmt_detalle = $pdo->prepare($sql_detalle);
    
    foreach ($input['items'] as $item) {
        $stmt_detalle->execute([
            $pedido_id,
            $item['producto_id'],
            $item['cantidad'],
            $productos_cache[$item['producto_id']],
            isset($item['notas_producto']) ? htmlspecialchars($item['notas_producto'], ENT_QUOTES, 'UTF-8') : ''
        ]);
    }
    
    // Confirmar transacción
    $pdo->commit();
    
    // Respuesta exitosa
    http_response_code(201);
    echo json_encode([
        'success' => true,
        'message' => '¡Pedido creado exitosamente!',
        'pedido_id' => $pedido_id,
        'total' => number_format($total, 2),
        'email_confirmacion' => $email
    ]);
    
} catch (Exception $e) {
    // Revertir cambios si hay error
    $pdo->rollBack();
    
    error_log('Error al crear pedido: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error al procesar el pedido: ' . $e->getMessage()
    ]);
}

ob_end_flush();
