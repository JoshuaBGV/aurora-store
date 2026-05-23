# 🌸 Aurora: Tesoros Artesanales - Ecommerce Completo

**Aplicación de E-commerce profesional para venta de artesanías tejidas a mano.**

## 📋 Descripción

Aurora es un ecommerce full-stack desarrollado con:
- **Frontend**: HTML5, Tailwind CSS (CDN), JavaScript Vanilla
- **Backend**: PHP Nativo (POO, PDO)
- **Base de Datos**: MySQL
- **Hosting**: XAMPP / Servidor Local

---

## ⚙️ Requisitos Previos

1. **XAMPP** instalado (Apache + MySQL + PHP 7.4+)
2. **phpMyAdmin** para gestionar la base de datos
3. Navegador moderno (Chrome, Firefox, Safari, Edge)

---

## 🚀 Instalación (Paso a Paso)

### 1. Descargar los Archivos

Clona el proyecto o descarga el ZIP en tu equipo.

### 2. Crear Carpeta en XAMPP

```bash
# En Windows
C:\xampp\htdocs\aurora-ecommerce

# En Linux
/var/www/html/aurora-ecommerce

# En macOS
/Applications/XAMPP/xamppfiles/htdocs/aurora-ecommerce
```

### 3. Copiar Archivos

Copia todos los archivos del proyecto a la carpeta anterior:
```
aurora-ecommerce/
├── index.php                 (Página principal)
├── database.sql             (Script de base de datos)
├── config/
│   └── conexion.php         (Conexión a BD)
├── api/
│   ├── get_products.php     (API de productos)
│   └── create_order.php     (API de órdenes)
├── css/
│   └── styles.css           (Estilos personalizados)
├── js/
│   └── app.js               (Lógica del frontend)
└── README.md
```

### 4. Crear Base de Datos

#### Opción A: Mediante phpMyAdmin (Recomendado)

1. Abre `http://localhost/phpmyadmin`
2. Haz clic en "Crear una base de datos"
3. Nombre: `aurora_ecommerce`
4. Cotejamiento: `utf8mb4_unicode_ci`
5. Clic en "Crear"
6. Selecciona la BD `aurora_ecommerce`
7. Ve a "Importar"
8. Selecciona el archivo `database.sql`
9. Haz clic en "Ejecutar"

#### Opción B: Mediante Terminal

```bash
mysql -u root -p < database.sql
```

Presiona Enter cuando pida contraseña (XAMPP por defecto está sin contraseña).

### 5. Verificar Conexión (Opcional)

Si XAMPP tiene contraseña, edita `config/conexion.php`:

```php
define('DB_USER', 'root');
define('DB_PASS', 'tu_contraseña_aqui'); // Si tienes contraseña
```

### 6. Iniciar XAMPP

1. Abre el Control Panel de XAMPP
2. Inicia los servicios:
   - ✅ Apache
   - ✅ MySQL

### 7. Acceder a la Aplicación

Abre tu navegador y ve a:

```
http://localhost/aurora-ecommerce/index.php
```

---

## 📁 Estructura de Archivos Explicada

### `index.php`
Página principal con toda la interfaz HTML. Es una Single Page Application (SPA) que cambia de vista sin recargar.

**Secciones:**
- Navbar (navegación)
- Home (hero + categorías)
- Shop (catálogo + filtros)
- About (historia)
- Checkout (formulario)
- Footer
- Modales (producto, carrito, éxito)

### `config/conexion.php`
Configuración de conexión a MySQL usando PDO.

**Funciones:**
- `ejecutarQuery()` - SELECT
- `ejecutarAccion()` - INSERT, UPDATE, DELETE
- Manejo de errores seguro

### `api/get_products.php`
API REST que retorna lista de productos en JSON.

**Parámetros:**
- `?categoria=Llaveros` (opcional)

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nombre": "Llaveros de Tulipanes",
      "precio": 3.00,
      "categoria": "Llaveros",
      "requiere_personalizacion": false
    }
  ]
}
```

### `api/create_order.php`
API que procesa órdenes completas con transacciones SQL.

**Método**: POST
**Body (JSON)**:
```json
{
  "nombre_cliente": "María García",
  "email": "maria@email.com",
  "telefono": "+503 7XXX XXXX",
  "direccion": "Calle Principal #123",
  "notas_personalizacion": "Quiero colores pastel",
  "items": [
    {
      "producto_id": 1,
      "cantidad": 2,
      "notas_producto": "Color rosa"
    }
  ]
}
```

### `css/styles.css`
Estilos completos en CSS3 + Tailwind CDN.

**Variables CSS personalizadas:**
- `--color-aurora-light`: #F4C2C2 (rosa pastel)
- `--color-aurora-dark`: #D68A7E (rosa oscuro)
- `--color-footer`: #2D2525 (marrón oscuro)

### `js/app.js`
Toda la lógica interactiva del frontend.

**Módulos:**
- `APP.loadCart()` - Cargar desde localStorage
- `APP.addToCart()` - Agregar producto
- `APP.loadProducts()` - Fetch de API
- `APP.submitCheckout()` - Enviar orden a servidor
- `APP.toggleCart()` - Mostrar/ocultar carrito

### `database.sql`
Script SQL completo con:
- Crear base de datos
- 3 tablas (productos, pedidos, detalles_pedido)
- 14 productos de ejemplo
- Índices para performance

---

## 🛒 Funcionalidades Principales

### ✨ Catálogo Dinámico
- Filtrado por categoría
- Carga desde base de datos
- Búsqueda (extensible)

### 🛍️ Carrito Persiste
- Guarda items en localStorage
- Se mantiene al recargar la página
- Actualizar cantidades en tiempo real

### 📝 Personalización
- Campos de notas para productos especiales
- Decoración, Limpiapipas, etc.

### 💳 Checkout Seguro
- Validación en cliente y servidor
- Transacciones SQL (ACID)
- Genera ID de pedido automático

### 📱 Responsive
- Mobile-first design
- Navbar adaptable
- Grid flexible

---

## 🎨 Paleta de Colores

```
Rosa Pastel:      #F4C2C2  (Botones, acentos)
Rosa Oscuro:      #D68A7E  (Hover, énfasis)
Blanco:           #FFFFFF  (Fondo principal)
Gris Claro:       #F9F9F9  (Fondo secundario)
Gris Oscuro:      #1A1A1A  (Texto principal)
Marrón Oscuro:    #2D2525  (Footer)
```

---

## 🔒 Seguridad Implementada

✅ **Prepared Statements** - Previene SQL Injection
✅ **Sanitización HTML** - htmlspecialchars() en inputs
✅ **Validación en Servidor** - No confiar en cliente
✅ **Transacciones SQL** - Integridad de datos
✅ **CORS Headers** - Protección básica

---

## 📊 Base de Datos - Estructura

### Tabla `productos`
```sql
id (INT, PK)
nombre (VARCHAR 100)
descripcion (TEXT)
precio (DECIMAL 10,2)
categoria (VARCHAR 50)
imagen_url (VARCHAR 255)
requiere_personalizacion (BOOLEAN)
estado (ENUM: activo/inactivo)
fecha_creacion (TIMESTAMP)
```

### Tabla `pedidos`
```sql
id (INT, PK)
nombre_cliente (VARCHAR 100)
email (VARCHAR 100)
telefono (VARCHAR 20)
direccion (VARCHAR 255)
notas_personalizacion (LONGTEXT)
total (DECIMAL 10,2)
estado (ENUM: pendiente/confirmado/en_produccion/enviado/entregado/cancelado)
fecha (TIMESTAMP)
fecha_actualizacion (TIMESTAMP)
```

### Tabla `detalles_pedido`
```sql
id (INT, PK)
pedido_id (INT, FK → pedidos)
producto_id (INT, FK → productos)
cantidad (INT)
precio_unitario (DECIMAL 10,2)
notas_producto (VARCHAR 500)
```

---

## 🧪 Testing / Pruebas

### 1. Verificar Conexión a BD
```
Accede a: http://localhost/aurora-ecommerce/api/get_products.php
Deberías ver JSON de productos
```

### 2. Crear Pedido de Prueba
```
POST a: http://localhost/aurora-ecommerce/api/create_order.php
```

### 3. Verificar Base de Datos
```
En phpMyAdmin: 
- Ve a tabla `pedidos`
- Verifica que se creó el pedido
```

---

## 🐛 Solución de Problemas

### ❌ Error: "Cannot connect to database"
**Solución:**
- Verifica que MySQL esté encendido en XAMPP
- Revisa credenciales en `config/conexion.php`
- Comprueba que la BD `aurora_ecommerce` existe

### ❌ Error 404 en API
**Solución:**
- Verifica que Apache esté encendido
- Comprueba la ruta: `http://localhost/aurora-ecommerce/api/...`
- Limpia caché del navegador

### ❌ Carrito no persiste
**Solución:**
- Abre DevTools (F12) → Application → Local Storage
- Verifica que `aurora_cart` esté guardado

### ❌ Estilos no cargan
**Solución:**
- Abre DevTools (F12) → Console
- Verifica que no haya errores de CORS
- Recarga la página (Ctrl + Shift + R)

---

## 📦 Productos de Ejemplo

| Nombre | Categoría | Precio |
|--------|-----------|--------|
| Llaveros de Tulipanes | Llaveros | $3.00 |
| Llaveritos de Pollitos | Llaveros | $3.00 |
| Vaquitas Amigurumi | Amigurumis | $15.00 |
| Pollitos Amigurumi | Amigurumis | $15.00 |
| Maceta de Girasol | Decoración | $4.00 |
| Maceta de Plantitas | Decoración | $5.00 |
| Ganchitos para el Cabello | Accesorios | $2.00 |
| Flores Individuales Estilo Shrek | Limpiapipas | $1.50 |
| Lavandas | Limpiapipas | $1.50 |
| Ramos Personalizados | Limpiapipas | $2.00 |
| Llaveros de Medusas | Limpiapipas | $4.00 |

---

## 🚀 Próximas Mejoras (Extensibles)

- [ ] Integración con Stripe/PayPal
- [ ] Carrito en BD (usuario logueado)
- [ ] Sistema de login de clientes
- [ ] Panel de administración
- [ ] Visualización de órdenes por cliente
- [ ] Email de confirmación automático
- [ ] Seguimiento de envíos
- [ ] Valoraciones y comentarios
- [ ] Cupones/descuentos
- [ ] Notificaciones WhatsApp API

---

## 📞 Contacto y Soporte

**Aurora: Tesoros Artesanales**
- 📧 Email: info@aurora-artesanias.com
- 💬 WhatsApp: +503 7XXX XXXX
- 📷 Instagram: @aurora_tesorosartesanales

---

## 📄 Licencia

Este proyecto es propiedad de Aurora: Tesoros Artesanales. 
Todos los derechos reservados © 2025.

---

## ✅ Checklist de Instalación

- [ ] XAMPP instalado y ejecutando
- [ ] Archivos copiados a htdocs
- [ ] Base de datos creada e importada
- [ ] `config/conexion.php` con credenciales correctas
- [ ] Acceso a `http://localhost/aurora-ecommerce/`
- [ ] Catálogo carga productos
- [ ] Carrito funciona
- [ ] Checkout envía datos
- [ ] Pedidos se crean en BD

---

**¡Bienvenido a Aurora: Tesoros Artesanales! 🌸**
