/**
 * ============================================================================
 * AURORA: TESOROS ARTESANALES - LÓGICA FRONTEND
 * ============================================================================
 * Archivo: js/app.js
 * Descripción: JavaScript vanilla para interactividad, carrito y AJAX
 * Funcionalidades: Carrito (localStorage), Modal, Filtros, Checkout
 * ============================================================================
 */

// ============================================================================
// CONFIGURACIÓN Y ESTADO GLOBAL
// ============================================================================

const APP = {
    apiBase: './api/',
    cart: [],
    currentPage: 'home',
    // Mapeo de nombres de productos a archivos de imagen en /img
    imageMap: {
        'llaveros de tulipanes': 'cro-llavero-3',
        'llaveritos de pollitos': 'cro-llavero-2',
        'llaveros de flores': 'cro-llavero-3',
        'llaveritos de campanas': 'cro-llavero-4',
        'vaquitas amigurumi': 'ami-vaquitas',
        'pollitos amigurumi': 'ami-pollitos',
        'ganchitos para el cabello': 'crochet-1',
        'abejitas': 'crochet-2',
        'macetas': 'crochet-3',
        'flores individuales estilo shrek': 'limpia-1',
        'lavandas': 'limpia-3',
        'ramos personalizados': 'limpia-2',
        'llaveros de medusas': 'medusas'
    },
    
    // Inicializar la aplicación
    init() {
        console.log('🌸 Aurora: Tesoros Artesanales - Iniciando aplicación...');
        
        this.loadCart();
        this.attachEventListeners();
        this.updateCartBadge();
        
        console.log('✅ Aplicación inicializada');
    },
    
    // ========================================================================
    // CARRITO - localStorage
    // ========================================================================
    
    /**
     * Cargar carrito desde localStorage
     */
    loadCart() {
        const saved = localStorage.getItem('aurora_cart');
        this.cart = saved ? JSON.parse(saved) : [];
        console.log('📦 Carrito cargado:', this.cart.length, 'items');
    },
    
    /**
     * Guardar carrito en localStorage
     */
    saveCart() {
        localStorage.setItem('aurora_cart', JSON.stringify(this.cart));
    },
    
    /**
     * Agregar producto al carrito
     * @param {Object} producto - Datos del producto
     * @param {Number} cantidad - Cantidad a agregar
     * @param {String} notasProducto - Notas personalizadas
     */
    addToCart(producto, cantidad = 1, notasProducto = '') {
        const cartId = `${producto.id}-${Date.now()}`;
        
        const item = {
            cartId: cartId,
            producto_id: producto.id,
            nombre: producto.nombre,
            precio: parseFloat(producto.precio),
            cantidad: parseInt(cantidad),
            emoji: '🧶',
            notas_producto: notasProducto
        };
        
        this.cart.push(item);
        this.saveCart();
        this.updateCartBadge();
        
        this.showNotification(`✅ "${producto.nombre}" agregado al carrito`);
        console.log('🛒 Producto agregado:', producto.nombre);
    },
    
    /**
     * Actualizar cantidad de item en carrito
     */
    updateCartItemQuantity(cartId, newQuantity) {
        if (newQuantity <= 0) {
            this.removeFromCart(cartId);
            return;
        }
        
        const item = this.cart.find(i => i.cartId === cartId);
        if (item) {
            item.cantidad = newQuantity;
            this.saveCart();
            this.renderCart();
        }
    },
    
    /**
     * Remover item del carrito
     */
    removeFromCart(cartId) {
        this.cart = this.cart.filter(i => i.cartId !== cartId);
        this.saveCart();
        this.updateCartBadge();
        this.renderCart();
        this.showNotification('🗑️ Producto removido del carrito');
    },
    
    /**
     * Calcular total del carrito
     */
    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.precio * item.cantidad), 0);
    },
    
    /**
     * Limpiar carrito
     */
    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartBadge();
        this.renderCart();
    },
    
    /**
     * Actualizar badge del carrito en navbar
     */
    updateCartBadge() {
        const badge = document.querySelector('.cart-badge');
        const totalItems = this.cart.reduce((sum, item) => sum + item.cantidad, 0);
        
        if (badge) {
            badge.textContent = totalItems;
            badge.style.display = totalItems > 0 ? 'flex' : 'none';
        }
    },
    
    // ========================================================================
    // RENDERIZADO DEL CARRITO
    // ========================================================================
    
    /**
     * Renderizar contenido del carrito lateral
     */
    renderCart() {
        const cartItems = document.querySelector('.cart-items');
        const cartFooter = document.querySelector('.cart-footer');
        
        if (!cartItems) return;
        
        if (this.cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon">🧶</div>
                    <p>Tu carrito está vacío</p>
                    <small>¡Agrega productos para comenzar!</small>
                </div>
            `;
            if (cartFooter) {
                cartFooter.innerHTML = '<p style="text-align: center; color: #999;">Carrito vacío</p>';
            }
            return;
        }
        
        cartItems.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.emoji}</div>
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.nombre}</div>
                    <div class="cart-item-price">$${(item.precio * item.cantidad).toFixed(2)}</div>
                    <div class="cart-item-actions">
                        <button class="cart-item-btn" onclick="APP.updateCartItemQuantity('${item.cartId}', ${item.cantidad - 1})">−</button>
                        <span>${item.cantidad}</span>
                        <button class="cart-item-btn" onclick="APP.updateCartItemQuantity('${item.cartId}', ${item.cantidad + 1})">+</button>
                        <button class="cart-item-btn" onclick="APP.removeFromCart('${item.cartId}')">🗑️</button>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Actualizar footer del carrito
        if (cartFooter) {
            const total = this.getCartTotal();
            cartFooter.innerHTML = `
                <div class="cart-total">
                    <span>Subtotal:</span>
                    <span class="cart-total-value">$${total.toFixed(2)}</span>
                </div>
                <div style="font-size:0.9rem; color:#666; margin-top:0.5rem;">
                    <div>📍 Envíos desde: <strong>San Salvador</strong></div>
                    <div>⏱️ Estimado: 2-5 días hábiles</div>
                    <div style="margin-top:0.5rem;">🚚 Recogida local disponible en San Salvador</div>
                </div>
                <button class="btn-checkout" onclick="APP.goToCheckout()" style="margin-top:0.8rem;">
                    Proceder al Checkout
                </button>
            `;
        }
    },
    
    // ========================================================================
    // CARGAS DINÁMICAS - PRODUCTOS
    // ========================================================================
    
    /**
     * Cargar productos desde API (con caché local)
     * @param {String} categoria - Categoría a filtrar (opcional)
     */
    async loadProducts(categoria = 'Todos') {
        const loader = document.querySelector('.products-grid');
        if (loader) {
            loader.innerHTML = '<div class="spinner" style="margin: 2rem auto;"></div><p style="text-align: center; color: #999;">Cargando productos...</p>';
        }
        
        // Verificar caché local primero
        const cacheKey = `aurora_products_${categoria}`;
        const cachedData = localStorage.getItem(cacheKey);
        const cacheTime = localStorage.getItem(`${cacheKey}_time`);
        const CACHE_DURATION = 30 * 60 * 1000; // 30 minutos
        
        if (cachedData && cacheTime && (Date.now() - parseInt(cacheTime)) < CACHE_DURATION) {
            console.log('📦 Productos desde caché local');
            this.renderProducts(JSON.parse(cachedData));
            return;
        }
        
        try {
            const url = categoria === 'Todos' 
                ? `${this.apiBase}get_products.php`
                : `${this.apiBase}get_products.php?categoria=${encodeURIComponent(categoria)}`;
            
            // Crear controller para timeout (8 segundos)
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 8000);
            
            const response = await fetch(url, {
                signal: controller.signal
            });
            clearTimeout(timeoutId);
            
            const data = await response.json();
            
            if (data.success) {
                // Guardar en caché local
                localStorage.setItem(cacheKey, JSON.stringify(data.data));
                localStorage.setItem(`${cacheKey}_time`, Date.now().toString());
                
                this.renderProducts(data.data);
                console.log('📦 Productos cargados:', data.total);
            } else {
                console.error('❌ Error al cargar productos:', data.message);
                // Si hay error, intentar usar caché aunque esté vencido
                if (cachedData) {
                    console.log('📦 Usando caché antiguo');
                    this.renderProducts(JSON.parse(cachedData));
                } else {
                    this.showProductsError('Error al cargar los productos. Intenta recargar.');
                }
            }
        } catch (error) {
            if (error.name === 'AbortError') {
                console.error('⏱️ Timeout: La conexión tardó demasiado');
                // Si falla por timeout, usar caché aunque esté vencido
                if (cachedData) {
                    console.log('📦 Usando caché por timeout');
                    this.renderProducts(JSON.parse(cachedData));
                } else {
                    this.showProductsError('⏱️ Conexión lenta. Intenta nuevamente.');
                }
            } else {
                console.error('❌ Error de conexión:', error);
                // Si hay error de conexión, usar caché
                if (cachedData) {
                    console.log('📦 Usando caché por falta de conexión');
                    this.renderProducts(JSON.parse(cachedData));
                } else {
                    this.showProductsError('❌ Error de conexión. Verifica tu internet.');
                }
            }
        }
    },
    
    /**
     * Mostrar mensaje de error en grid de productos
     */
    showProductsError(mensaje) {
        const grid = document.querySelector('.products-grid');
        if (grid) {
            grid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #999;">
                    <p>${mensaje}</p>
                    <button onclick="location.reload()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: #D68A7E; color: white; border: none; border-radius: 4px; cursor: pointer;">
                        Recargar página
                    </button>
                </div>
            `;
        }
    },
    
    /**
     * Renderizar grid de productos
     */
    renderProducts(productos) {
        const grid = document.querySelector('.products-grid');
        if (!grid) return;
        
        if (productos.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #999;">
                    <p>No hay productos en esta categoría.</p>
                </div>
            `;
            return;
        }
        
        grid.innerHTML = productos.map(producto => {
            const imgSrc = this.getImageForProduct(producto);
            return `
            <div class="product-card">
                <div class="product-image">
                    <img loading="lazy" src="${imgSrc}" alt="${producto.nombre}" class="product-img" onerror="this.onerror=null;this.parentNode.innerHTML='🧶';" />
                    <div class="product-badge">${this.getCategoryBadge(producto.categoria)}</div>
                </div>
                <div class="product-info">
                    <div class="product-title">${producto.nombre}</div>
                    <div class="product-description">${producto.descripcion.substring(0, 80)}...</div>
                    <div class="product-footer">
                        <span class="product-price">$${parseFloat(producto.precio).toFixed(2)}</span>
                        <button class="btn-add-cart" onclick="APP.showProductModal(${producto.id}, '${producto.nombre.replace(/'/g, "\\'")}', ${producto.precio}, '${producto.descripcion.replace(/'/g, "\\'")}', ${producto.requiere_personalizacion})">
                            Agregar
                        </button>
                    </div>
                </div>
            </div>
        `}).join('');
    },

    /**
     * Obtener ruta de imagen para un producto usando `imageMap`.
     * Si no hay coincidencia exacta, intenta generar un nombre a partir del título.
     */
    getImageForProduct(producto) {
        const nombre = (producto.nombre || '').toString().toLowerCase().trim();

        // Búsqueda directa en map
        if (this.imageMap[nombre]) {
            return `img/${this.imageMap[nombre]}.png`;
        }

        // Intentar limpiar y normalizar el nombre para formar un filename
        const normalized = nombre
            .normalize('NFD').replace(/\p{Diacritic}/gu, '')
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');

        // Intentar varias extensiones
        const candidates = [
            `img/${normalized}.png`,
            `img/${normalized}.jpg`,
            `img/${normalized}.jpeg`
        ];

        // Devolver el primero (si la imagen no existe, el atributo onerror la sustituirá)
        return candidates[0];
    },
    
    /**
     * Obtener emoji/badge para categoría
     */
    getCategoryBadge(categoria) {
        const badges = {
            'llaveros': '🔑',
            'amigumis': '🧸',
            'crochet': '🎨',
            'limpiapipas': '🌸',
            'Llaveros': '🔑',
            'Amigurumis': '🧸',
            'Crochet': '🎨',
            'Limpiapipas': '🌸'
        };
        return badges[categoria] || '📌';
    },
    
    // ========================================================================
    // MODAL DE PRODUCTO
    // ========================================================================
    
    /**
     * Mostrar modal de detalle de producto
     */
    showProductModal(productoId, nombre, precio, descripcion, requierePersonalizacion) {
        const modal = document.getElementById('product-modal');
        // Mostrar imagen correspondiente al producto
        const imgSrc = this.getImageForProduct({ nombre });
        modal.querySelector('.modal-image').innerHTML = `<img src="${imgSrc}" alt="${nombre}" style="max-width:100%;max-height:200px;object-fit:contain;" onerror="this.onerror=null;this.parentNode.innerHTML='🧶';" />`;
        modal.querySelector('.modal-title').textContent = nombre;
        modal.querySelector('.modal-price').textContent = `$${parseFloat(precio).toFixed(2)}`;
        modal.querySelector('.modal-description').textContent = descripcion;
        
        // Actualizar campo de personalización
        const customField = modal.querySelector('.personalization-field');
        if (customField) {
            customField.style.display = requierePersonalizacion ? 'block' : 'none';
        }
        
        // Reset de formulario
        modal.querySelector('.quantity-display').textContent = '1';
        modal.querySelector('textarea[name="notas_producto"]').value = '';
        
        // Guardar ID del producto en data attribute
        modal.setAttribute('data-product-id', productoId);
        modal.setAttribute('data-product-name', nombre);
        modal.setAttribute('data-product-price', precio);
        
        modal.classList.add('show');
    },
    
    /**
     * Cerrar modal
     */
    closeModal() {
        document.getElementById('product-modal').classList.remove('show');
    },
    
    /**
     * Aumentar cantidad en modal
     */
    increaseQuantity() {
        const display = document.querySelector('.quantity-display');
        display.textContent = parseInt(display.textContent) + 1;
    },
    
    /**
     * Disminuir cantidad en modal
     */
    decreaseQuantity() {
        const display = document.querySelector('.quantity-display');
        const current = parseInt(display.textContent);
        if (current > 1) {
            display.textContent = current - 1;
        }
    },
    
    /**
     * Agregar desde modal al carrito
     */
    addFromModal() {
        const modal = document.getElementById('product-modal');
        const productoId = modal.getAttribute('data-product-id');
        const nombre = modal.getAttribute('data-product-name');
        const precio = modal.getAttribute('data-product-price');
        const cantidad = parseInt(document.querySelector('.quantity-display').textContent);
        const notasProducto = document.querySelector('textarea[name="notas_producto"]').value;
        
        this.addToCart(
            { id: productoId, nombre, precio },
            cantidad,
            notasProducto
        );
        
        this.closeModal();
    },
    
    // ========================================================================
    // CARRITO LATERAL
    // ========================================================================
    
    /**
     * Abrir/cerrar carrito lateral
     */
    toggleCart() {
        const sidebar = document.querySelector('.cart-sidebar');
        if (sidebar) {
            sidebar.classList.toggle('show');
            this.renderCart();
        }
    },
    
    /**
     * Cerrar carrito lateral
     */
    closeCart() {
        document.querySelector('.cart-sidebar').classList.remove('show');
    },
    
    /**
     * Abrir carrito
     */
    openCart() {
        document.querySelector('.cart-sidebar').classList.add('show');
        this.renderCart();
    },
    
    // ========================================================================
    // CHECKOUT
    // ========================================================================
    
    /**
     * Ir a página de checkout
     */
    goToCheckout() {
        if (this.cart.length === 0) {
            this.showNotification('⚠️ Tu carrito está vacío');
            return;
        }
        
        this.closeCart();
        this.navigateTo('checkout');
    },
    
    /**
     * Procesar checkout
     */
    async submitCheckout(event) {
        event.preventDefault();
        
        // Recopilar datos del formulario
        const formData = {
            nombre_cliente: document.querySelector('input[name="nombre_cliente"]').value,
            email: document.querySelector('input[name="email"]').value,
            telefono: document.querySelector('input[name="telefono"]').value,
            direccion: document.querySelector('textarea[name="direccion"]').value,
            notas_personalizacion: document.querySelector('textarea[name="notas_personalizacion"]').value || '',
            items: this.cart
        };
        
        // Validar
        const errores = this.validateCheckoutForm(formData);
        if (errores.length > 0) {
            errores.forEach(error => this.showNotification(`❌ ${error}`));
            return;
        }
        
        // Enviar al servidor
        const btn = event.target.querySelector('button[type="submit"]');
        btn.disabled = true;
        btn.textContent = 'Procesando...';
        
        try {
            // Crear controller para timeout (20 segundos para checkout)
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 20000);
            
            const response = await fetch(`${this.apiBase}create_order.php`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData),
                signal: controller.signal
            });
            clearTimeout(timeoutId);
            
            const data = await response.json();
            
            if (data.success) {
                console.log('✅ Pedido creado:', data.pedido_id);
                this.clearCart();
                this.showSuccessModal(data.pedido_id);
                event.target.reset();
            } else {
                this.showNotification(`❌ ${data.message}`);
            }
        } catch (error) {
            if (error.name === 'AbortError') {
                console.error('⏱️ Timeout en checkout');
                this.showNotification('⏱️ Conexión lenta. Intenta de nuevo.');
            } else {
                console.error('❌ Error:', error);
                this.showNotification('❌ Error al procesar el pedido');
            }
        } finally {
            btn.disabled = false;
            btn.textContent = 'Confirmar Pedido';
        }
    },
    
    /**
     * Validar formulario de checkout
     */
    validateCheckoutForm(data) {
        const errores = [];
        
        if (!data.nombre_cliente || data.nombre_cliente.trim().length < 3) {
            errores.push('Nombre debe tener al menos 3 caracteres');
        }
        
        if (!data.email || !this.isValidEmail(data.email)) {
            errores.push('Email inválido');
        }
        
        if (!data.telefono || data.telefono.trim().length < 8) {
            errores.push('Teléfono inválido');
        }
        
        if (!data.direccion || data.direccion.trim().length < 5) {
            errores.push('Dirección incompleta');
        }
        
        return errores;
    },
    
    /**
     * Validar formato email
     */
    isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },
    
    // ========================================================================
    // MODALES Y NOTIFICACIONES
    // ========================================================================
    
    /**
     * Mostrar modal de éxito
     */
    showSuccessModal(pedidoId) {
        const modal = document.getElementById('success-modal');
        if (modal) {
            modal.querySelector('.success-title').textContent = `¡Pedido #${pedidoId} Confirmado!`;
            modal.classList.add('show');
        }
    },
    
    /**
     * Cerrar modal de éxito
     */
    closeSuccessModal() {
        document.getElementById('success-modal').classList.remove('show');
        this.navigateTo('home');
    },
    
    /**
     * Mostrar notificación
     */
    showNotification(message) {
        // Crear notificación temporal
        const div = document.createElement('div');
        div.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background-color: #333;
            color: white;
            padding: 12px 20px;
            border-radius: 6px;
            font-size: 0.95rem;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        div.textContent = message;
        document.body.appendChild(div);
        
        setTimeout(() => {
            div.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => div.remove(), 300);
        }, 3000);
    },
    
    // ========================================================================
    // NAVEGACIÓN
    // ========================================================================
    
    /**
     * Navegar entre páginas
     */
    navigateTo(page) {
        console.log('📄 Navegando a:', page);
        
        // Ocultar todos los contenedores
        document.querySelectorAll('[data-page]').forEach(el => {
            el.style.display = 'none';
        });
        
        // Mostrar página solicitada
        const pageEl = document.querySelector(`[data-page="${page}"]`);
        if (pageEl) {
            pageEl.style.display = 'block';
        }
        
        // Cargar productos en página shop
        if (page === 'shop') {
            this.loadProducts('Todos');
        }
        
        // Scroll al inicio
        window.scrollTo(0, 0);
        
        this.currentPage = page;
    },
    
    // ========================================================================
    // EVENT LISTENERS
    // ========================================================================
    
    /**
     * Adjuntar listeners a elementos
     */
    attachEventListeners() {
        // Navegación
        document.querySelectorAll('[data-nav]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateTo(link.getAttribute('data-nav'));
            });
        });
        
        // Carrito
        document.querySelectorAll('[data-cart-toggle]').forEach(btn => {
            btn.addEventListener('click', () => this.toggleCart());
        });
        
        // Modal
        document.querySelectorAll('[data-modal-close]').forEach(btn => {
            btn.addEventListener('click', () => this.closeModal());
        });
        
        // Cantidad en modal
        document.querySelector('.quantity-btn.minus')?.addEventListener('click', () => this.decreaseQuantity());
        document.querySelector('.quantity-btn.plus')?.addEventListener('click', () => this.increaseQuantity());
        document.querySelector('.btn-modal-add')?.addEventListener('click', () => this.addFromModal());
        
        // Formulario checkout
        const checkoutForm = document.querySelector('.checkout-form');
        if (checkoutForm) {
            checkoutForm.addEventListener('submit', (e) => this.submitCheckout(e));
        }
        
        // Filtros
        document.querySelectorAll('.filter-option input[type="radio"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.loadProducts(e.target.value);
            });
        });
        
        // Cerrar carrito al hacer click fuera
        document.addEventListener('click', (e) => {
            const cartSidebar = document.querySelector('.cart-sidebar');
            const cartIcon = document.querySelector('.cart-icon');
            
            if (cartSidebar && cartSidebar.classList.contains('show')) {
                if (!cartSidebar.contains(e.target) && !cartIcon.contains(e.target)) {
                    this.closeCart();
                }
            }
        });
    },
    
    // ========================================================================
    // UTILIDADES
    // ========================================================================
    
    /**
     * Formatear precio a moneda
     */
    formatPrice(price) {
        return `$${parseFloat(price).toFixed(2)}`;
    }
};

// ============================================================================
// INICIALIZACIÓN
// ============================================================================

// Ejecutar cuando el DOM está listo
document.addEventListener('DOMContentLoaded', () => {
    APP.init();
    APP.navigateTo('home');
});
