<?php
/**
 * ============================================================================
 * AURORA: TESOROS ARTESANALES - CONEXIÓN A BASE DE DATOS
 * ============================================================================
 * Archivo: config/conexion.php
 * Descripción: Configuración de conexión a MySQL usando PDO
 * Ambiente: XAMPP - phpMyAdmin
 * ============================================================================
 */

// Configuración de errores en desarrollo (comentar en producción)
error_reporting(E_ALL);
ini_set('display_errors', 0); // No mostrar errores sensibles al usuario

// Datos de conexión a la base de datos
define('DB_HOST', 'sql104.infinityfree.com');
define('DB_USER', 'if0_41998292');
define('DB_PASS', 'Om8G2gsIx3e');
define('DB_NAME', 'if0_41998292_auroradat');
define('DB_CHARSET', 'utf8mb4');

/**
 * Crear conexión PDO a MySQL
 * Permite prepared statements y previene SQL injection
 */
try {
    $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=' . DB_CHARSET;
    
    $pdo = new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => FALSE,
        PDO::ATTR_TIMEOUT => 10, // Timeout de 10 segundos
    ]);
    
} catch (PDOException $e) {
    // Registrar error (en producción, guardar en archivo log)
    error_log('Error de conexión a BD: ' . $e->getMessage());
    
    // Responder con JSON si es AJAX
    header('Content-Type: application/json; charset=utf-8');
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error de conexión a la base de datos. Intenta de nuevo en unos momentos.'
    ]);
    exit;
}

/**
 * Función helper para ejecutar queries
 * @param string $sql - Consulta SQL
 * @param array $params - Parámetros para prepared statement
 * @return array - Resultados
 */
function ejecutarQuery($sql, $params = []) {
    global $pdo;
    try {
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll();
    } catch (PDOException $e) {
        error_log('Error en query: ' . $e->getMessage());
        return [];
    }
}

/**
 * Función para ejecutar INSERT/UPDATE/DELETE (retorna número de filas afectadas)
 * @param string $sql
 * @param array $params
 * @return int
 */
function ejecutarAccion($sql, $params = []) {
    global $pdo;
    try {
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        return $stmt->rowCount();
    } catch (PDOException $e) {
        error_log('Error en acción: ' . $e->getMessage());
        return 0;
    }
}

// Configurar headers por defecto
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Manejo preflight CORS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

?>
