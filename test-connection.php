<?php
/**
 * ============================================================================
 * TEST DE CONEXIÓN - ARCHIVO DE DIAGNÓSTICO
 * ============================================================================
 * Archivo: test-connection.php
 * Descripción: Verifica que todo esté configurado correctamente
 * Acceso: http://localhost/aurora-ecommerce/test-connection.php
 * ============================================================================
 */

echo "<h1>🔍 Test de Conexión - Aurora Ecommerce</h1>";
echo "<hr>";

// Test 1: PHP Version
echo "<h3>1️⃣ Versión de PHP</h3>";
echo "<p>PHP Version: <strong>" . phpversion() . "</strong></p>";
if (version_compare(phpversion(), '7.4') >= 0) {
    echo "✅ Compatible<br>";
} else {
    echo "⚠️ Se recomienda PHP 7.4 o superior<br>";
}

// Test 2: Extensions
echo "<h3>2️⃣ Extensiones PHP</h3>";
$extensions = ['pdo', 'pdo_mysql', 'json'];
foreach ($extensions as $ext) {
    if (extension_loaded($ext)) {
        echo "✅ $ext instalado<br>";
    } else {
        echo "❌ $ext NO está instalado<br>";
    }
}

// Test 3: Database Connection
echo "<h3>3️⃣ Conexión a Base de Datos</h3>";
try {
    require_once __DIR__ . '/config/conexion.php';
    echo "✅ Conexión a MySQL exitosa<br>";
    
    // Test tables
    echo "<h3>4️⃣ Tablas en BD</h3>";
    $tables = ['productos', 'pedidos', 'detalles_pedido'];
    foreach ($tables as $table) {
        $stmt = $pdo->query("SHOW TABLES LIKE '$table'");
        if ($stmt->rowCount() > 0) {
            echo "✅ Tabla '$table' existe<br>";
        } else {
            echo "❌ Tabla '$table' NO existe<br>";
        }
    }
    
    // Test products count
    echo "<h3>5️⃣ Datos de Ejemplo</h3>";
    $stmt = $pdo->query("SELECT COUNT(*) as total FROM productos");
    $result = $stmt->fetch();
    echo "Productos en BD: <strong>" . $result['total'] . "</strong><br>";
    
    if ($result['total'] > 0) {
        echo "✅ Base de datos poblada correctamente<br>";
    } else {
        echo "⚠️ No hay productos. Ejecuta: database.sql<br>";
    }
    
} catch (PDOException $e) {
    echo "❌ Error de conexión: " . $e->getMessage() . "<br>";
    echo "Revisa config/conexion.php<br>";
}

// Test 4: File Structure
echo "<h3>6️⃣ Estructura de Archivos</h3>";
$files = [
    'index.php' => 'Página principal',
    'config/conexion.php' => 'Conexión a BD',
    'api/get_products.php' => 'API Productos',
    'api/create_order.php' => 'API Órdenes',
    'css/styles.css' => 'Estilos',
    'js/app.js' => 'Script frontend'
];

foreach ($files as $file => $desc) {
    if (file_exists($file)) {
        echo "✅ $file - $desc<br>";
    } else {
        echo "❌ $file NO encontrado<br>";
    }
}

// Test 5: APIs
echo "<h3>7️⃣ APIs</h3>";
echo "<ul>";
echo "<li><a href='api/get_products.php' target='_blank'>GET Products</a> - Probar API de productos</li>";
echo "</ul>";

// Test 6: Recommendations
echo "<h3>8️⃣ Recomendaciones</h3>";
echo "<ol>";
echo "<li>Abre <a href='http://localhost/phpmyadmin' target='_blank'>phpMyAdmin</a> para verificar la BD</li>";
echo "<li>Accede a <a href='index.php'>index.php</a> para ver la tienda</li>";
echo "<li>Agrega productos al carrito</li>";
echo "<li>Completa un pedido de prueba</li>";
echo "<li>Verifica en phpMyAdmin que se creó la orden</li>";
echo "</ol>";

echo "<hr>";
echo "<p style='color: green; font-weight: bold;'>✅ Si ves ✅ en todos, ¡la instalación está completa!</p>";
?>
