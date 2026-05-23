<?php
/**
 * ============================================================================
 * AURORA: TESOROS ARTESANALES - API GET PRODUCTS (OPTIMIZADA)
 * ============================================================================
 * Archivo: api/get_products.php
 * Método: GET
 * Parámetros: ?categoria=llaveros (opcional)
 * Descripción: Obtiene lista de productos con caché HTTP
 * ============================================================================
 */

require_once __DIR__ . '/../config/conexion.php';

// Habilitar compresión gzip
ob_start('ob_gzhandler');

// Headers de caché (productos cambian poco, cachear 1 hora)
header('Cache-Control: public, max-age=3600');
header('ETag: "' . md5($_GET['categoria'] ?? 'Todos') . '"');

// Validar ETag para evitar retransmisión
if (isset($_SERVER['HTTP_IF_NONE_MATCH'])) {
    http_response_code(304); // Not Modified
    exit;
}

// Obtener categoría del parámetro GET
$categoria = isset($_GET['categoria']) ? trim($_GET['categoria']) : '';

try {
    // Seleccionar solo campos necesarios
    $sql = 'SELECT id, nombre, descripcion, precio, categoria, imagen_url, requiere_personalizacion 
            FROM productos 
            WHERE estado = "activo"';
    $params = [];
    
    // Filtrar por categoría si se proporciona
    if (!empty($categoria) && $categoria !== 'Todos') {
        $sql .= ' AND categoria = ?';
        $params[] = $categoria;
    }
    
    $sql .= ' ORDER BY nombre ASC';
    
    // Ejecutar consulta
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $productos = $stmt->fetchAll();
    
    // Retornar respuesta JSON comprimida
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'data' => $productos,
        'total' => count($productos)
    ]);
    
} catch (PDOException $e) {
    error_log('Error al obtener productos: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error al cargar los productos'
    ]);
}

ob_end_flush();

?>
