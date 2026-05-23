/**
 * ============================================================================
 * AURORA: TESOROS ARTESANALES - GUÍA DE DESARROLLO Y DEBUGGING
 * ============================================================================
 * Archivo: GUIA_DESARROLLO.md
 * Descripción: Best practices, debugging, extensiones y mejoras
 * ============================================================================
 */

# 🛠️ Guía de Desarrollo - Aurora Ecommerce

## 📌 Índice
1. [Estructura del Código](#estructura-del-código)
2. [Debugging y Troubleshooting](#debugging-y-troubleshooting)
3. [Extensiones Posibles](#extensiones-posibles)
4. [Best Practices](#best-practices)
5. [Recursos Útiles](#recursos-útiles)

---

## Estructura del Código

### Frontend (JavaScript)

```javascript
// El objeto APP es el núcleo de la aplicación
APP = {
    cart: [],           // Array de items en carrito
    currentPage: '',    // Página actual
    apiBase: '/api/',   // Base URL de APIs
    
    // Métodos de carrito
    loadCart()          // Carga desde localStorage
    saveCart()          // Guarda en localStorage
    addToCart()         // Agregar producto
    updateCartItemQuantity()  // Modificar cantidad
    removeFromCart()    // Eliminar item
    
    // Métodos de productos
    loadProducts()      // Fetch de API
    renderProducts()    // Renderizar grid
    
    // Métodos de interacción
    showProductModal()  // Abrir modal
    closeModal()        // Cerrar modal
    
    // Checkout
    submitCheckout()    // Procesar compra
    validateCheckoutForm()  // Validar datos
}
```

### Backend (PHP)

#### Flujo de Órdenes:
```
1. Cliente completa formulario → 2. Valida en client JS
3. AJAX POST a create_order.php → 4. Valida en servidor PHP
5. Inicia transacción SQL → 6. Inserta en pedidos
7. Inserta en detalles_pedido → 8. Commit transacción
9. Retorna JSON con éxito → 10. Muestra modal de confirmación
```

---

## Debugging y Troubleshooting

### 🔍 Herramientas de Debugging

#### 1. DevTools del Navegador (F12)

**Console Tab:**
```javascript
// Ver carrito actual
console.log(APP.cart);

// Cargar productos manualmente
APP.loadProducts('Llaveros');

// Verificar localStorage
localStorage.getItem('aurora_cart');
```

**Network Tab:**
- Verifica que `/api/get_products.php` retorne status 200
- Verifica que `/api/create_order.php` retorne status 201

**Application Tab:**
- Local Storage → `aurora_cart` debe tener array JSON
- Ver cookies (si las hay)

#### 2. phpMyAdmin

**Verificar Órdenes:**
```
1. Abre http://localhost/phpmyadmin
2. Selecciona BD "aurora_ecommerce"
3. Tabla "pedidos" → Ver datos
4. Tabla "detalles_pedido" → Ver items
```

#### 3. Terminal / Logs

```bash
# Ver errores de PHP
tail -f /var/log/apache2/error.log        # Linux
tail -f /var/log/httpd/error_log          # Mac
```

### ❌ Errores Comunes y Soluciones

#### Error: "Add to Cart no funciona"
```javascript
// En DevTools Console:
1. APP.cart    // ¿Tiene items?
2. localStorage.getItem('aurora_cart')  // ¿Existe?
3. Recarga: Ctrl + Shift + R (hard reload)
```

**Solución:**
- Verifica que `js/app.js` está cargando (Network tab)
- Comprueba que `APP.init()` se ejecuta (Console)

---

#### Error: "Productos no cargan"
```javascript
// En DevTools Console:
fetch('/aurora-ecommerce/api/get_products.php')
    .then(r => r.json())
    .then(d => console.log(d))
```

**Solución:**
- Verifica que `config/conexion.php` tiene credenciales correctas
- Confirma que MySQL está corriendo
- Comprueba que BD `aurora_ecommerce` existe

---

#### Error: "Checkout no se procesa"
```javascript
// Verifica validación:
let form = {
    nombre_cliente: 'Test',
    email: 'test@test.com',
    telefono: '+503 7123 4567',
    direccion: 'Calle Test 123',
    items: APP.cart
};
APP.validateCheckoutForm(form);  // Debe retornar []
```

**Solución:**
- Verifica `api/create_order.php` en Network (POST status)
- Abre phpMyAdmin y revisa tabla `pedidos`

---

## Extensiones Posibles

### 1️⃣ Sistema de Autenticación

```php
// Crear tabla usuarios
CREATE TABLE usuarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    contraseña VARCHAR(255),
    fecha_registro TIMESTAMP
);

// Login
function loginUsuario($email, $password) {
    $stmt = $pdo->prepare('SELECT * FROM usuarios WHERE email = ?');
    $stmt->execute([$email]);
    $usuario = $stmt->fetch();
    
    if ($usuario && password_verify($password, $usuario['contraseña'])) {
        $_SESSION['usuario_id'] = $usuario['id'];
        return true;
    }
    return false;
}
```

### 2️⃣ Carrito Persistente en BD

```php
// Guardar carrito del usuario logueado
INSERT INTO carrito_items (usuario_id, producto_id, cantidad)
VALUES (?, ?, ?)
ON DUPLICATE KEY UPDATE cantidad = cantidad + ?;
```

### 3️⃣ Email de Confirmación

```php
// Usar PHPMailer
require 'vendor/autoload.php';
$mail = new PHPMailer(true);
$mail->addAddress($email);
$mail->Subject = "Pedido #$pedido_id Confirmado";
$mail->send();
```

### 4️⃣ Integración de Pagos (Stripe)

```html
<script src="https://js.stripe.com/v3/"></script>
<div id="card-element"></div>
<button onclick="processPayment()">Pagar con Tarjeta</button>
```

### 5️⃣ Notificaciones por WhatsApp

```php
// Usar Twilio API
$twilio = new Twilio\Rest\Client($accountSid, $authToken);
$twilio->messages->create(
    $telefono,
    ['from' => $whatsappNumber, 'body' => "Tu pedido #$id está confirmado"]
);
```

### 6️⃣ Panel de Administración

```
/admin/
├── dashboard.php      (Resumen de ventas)
├── productos.php      (Gestionar productos)
├── pedidos.php        (Ver órdenes)
├── clientes.php       (Listar clientes)
└── reportes.php       (Reportes de ventas)
```

### 7️⃣ Búsqueda Avanzada

```php
// En get_products.php
$search = isset($_GET['q']) ? '%' . $_GET['q'] . '%' : '';

$sql = 'SELECT * FROM productos 
        WHERE estado = "activo" 
        AND (nombre LIKE ? OR descripcion LIKE ?)';

$stmt = $pdo->prepare($sql);
$stmt->execute([$search, $search]);
```

### 8️⃣ Filtro de Precios

```html
<!-- En HTML -->
<input type="range" min="0" max="50" id="price-filter">

<!-- En JavaScript -->
document.getElementById('price-filter').addEventListener('change', (e) => {
    let maxPrice = e.target.value;
    APP.loadProducts('Todos', maxPrice);
});
```

---

## Best Practices

### ✅ Seguridad

```php
// ❌ MAL
$sql = "SELECT * FROM productos WHERE nombre = '" . $_GET['nombre'] . "'";

// ✅ BIEN
$stmt = $pdo->prepare("SELECT * FROM productos WHERE nombre = ?");
$stmt->execute([$_GET['nombre']]);
```

### ✅ Validación

```php
// ✅ BIEN: Validar en servidor siempre
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    throw new Exception("Email inválido");
}

if (strlen($nombre) < 3) {
    throw new Exception("Nombre muy corto");
}
```

### ✅ Error Handling

```php
// ✅ BIEN: Try-catch
try {
    // Operación
} catch (PDOException $e) {
    error_log($e->getMessage());  // Guardar en log
    http_response_code(500);
    echo json_encode(['error' => 'Error del servidor']);
}
```

### ✅ Performance

```javascript
// ❌ MAL: Crear nuevo objeto cada vez
let item = new Object(); item.nombre = 'Test';

// ✅ BIEN: Object literal
let item = { nombre: 'Test' };

// ✅ BIEN: Usar caché
let cache = {};
function getCachedData(key) {
    if (cache[key]) return cache[key];
    // Fetch data...
}
```

### ✅ Código Limpio

```javascript
// ✅ BIEN: Nombres descriptivos
const calcularTotalCarrito = () => { ... }
const validarFormularioCheckout = () => { ... }

// ❌ MAL: Nombres cortos
const calc = () => { ... }
const val = () => { ... }
```

---

## Recursos Útiles

### Documentación

- [PHP Manual](https://www.php.net/manual/)
- [PDO Tutorial](https://www.php.net/manual/en/book.pdo.php)
- [MDN JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Herramientas

- [PostMan](https://www.postman.com/) - Probar APIs
- [VS Code](https://code.visualstudio.com/) - Editor
- [GitHub](https://github.com/) - Control de versiones
- [Ngrok](https://ngrok.com/) - Exponer localhost a internet

### Testing

```bash
# Probar API con curl
curl -X GET http://localhost/aurora-ecommerce/api/get_products.php

# Probar POST
curl -X POST http://localhost/aurora-ecommerce/api/create_order.php \
  -H "Content-Type: application/json" \
  -d '{"nombre_cliente":"Test","email":"test@test.com",...}'
```

### Optimización

- Minificar CSS/JS
- Compresión GZIP
- Caché de navegador
- CDN para assets estáticos
- Índices en base de datos

---

## 📝 Notas para Próximo Dev

Si alguien toma este proyecto:

1. **Credenciales:** Revisa `config/conexion.php`
2. **Base de datos:** Ejecuta `database.sql` en phpMyAdmin
3. **Rutas:** Todo relativo a `/aurora-ecommerce/`
4. **CORS:** Headers configurados en `conexion.php`
5. **localStorage:** Datos persisten en navegador
6. **Transacciones:** `create_order.php` usa rollback en errores

---

**¡Happy Coding! 🚀**
