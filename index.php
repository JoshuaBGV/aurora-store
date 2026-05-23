<?php
/**
 * ============================================================================
 * AURORA: TESOROS ARTESANALES - PÁGINA PRINCIPAL
 * ============================================================================
 * Archivo: index.php
 * Descripción: Página principal con navbar, hero, categorías, tienda, checkout
 * Este archivo es single-page application (SPA) con navegación dinámica
 * ============================================================================
 */
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Aurora: Tesoros Artesanales - Productos tejidos a mano con amor">
    
    <title>Aurora: Tesoros Artesanales | Ecommerce de Artesanías</title>
    
    <!-- Tailwind CSS via CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    
    <!-- Custom CSS -->
    <link rel="stylesheet" href="css/styles.css">
    
    <style>
        /* Override para animaciones */
        @keyframes slideIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideOut {
            from { opacity: 1; transform: translateX(0); }
            to { opacity: 0; transform: translateX(100px); }
        }
        
        .animate-slide-in {
            animation: slideIn 0.3s ease;
        }
    </style>
</head>
<body>
    <!-- ====================================================================
         NAVBAR / ENCABEZADO
         ==================================================================== -->
    <nav class="navbar">
        <div class="navbar-container">
            <div class="navbar-brand" data-nav="home">
                <div class="navbar-brand-logo">✨</div>
                <span class="navbar-brand-text">Aurora</span>
            </div>
            
            <div class="navbar-links">
                <a href="#" data-nav="home" class="active">Inicio</a>
                <a href="#" data-nav="shop">Catálogo</a>
                <a href="#" data-nav="about">Nuestra Historia</a>
            </div>
            
            <div class="cart-icon" data-cart-toggle>
                🛒
                <span class="cart-badge" style="display: none;">0</span>
            </div>
        </div>
    </nav>

    <!-- ====================================================================
         CONTENEDOR PRINCIPAL
         ==================================================================== -->
    <main>

        <!-- ================================================================
             PÁGINA: HOME
             ================================================================ -->
        <div data-page="home" style="display: block;">
            
            <!-- Hero Banner -->
            <section class="hero">
                <div class="hero-container">
                    <h1 class="hero-title">Detalles Tejidos con Amor</h1>
                    <p class="hero-subtitle">Artesanías hechas a mano con materiales de alta calidad. Cada pieza es única y especial.</p>
                    <button class="btn-primary" data-nav="shop">Ver Catálogo</button>
                </div>
            </section>

            <!-- Sección Categorías -->
            <section class="categories-section">
                <div class="section-title">
                    <h2>Nuestras Categorías</h2>
                    <p>Explora nuestra variedad de productos artesanales</p>
                </div>
                
                <div class="categories-grid">
                    <div class="category-card" onclick="APP.navigateTo('shop')">
                        <div class="category-card-icon">🔑</div>
                        <div class="category-card-title">Llaveros</div>
                        <small>Desde $3.00</small>
                    </div>
                    
                    <div class="category-card" onclick="APP.navigateTo('shop')">
                        <div class="category-card-icon">🧸</div>
                        <div class="category-card-title">Amigurumis</div>
                        <small>Desde $15.00</small>
                    </div>
                    
                    <div class="category-card" onclick="APP.navigateTo('shop')">
                        <div class="category-card-icon">🌸</div>
                        <div class="category-card-title">Flores y Ramos</div>
                        <small>Desde $1.50</small>
                    </div>
                </div>
            </section>

            <!-- Sección "Sobre Nosotros" Preview -->
            <section class="about-preview" style="max-width: 1000px; margin: 4rem auto; padding: 0 2rem; background: linear-gradient(135deg, #F4C2C2, #E8A7A1); border-radius: 12px; padding: 3rem 2rem; color: white; text-align: center;">
                <h2 style="font-size: 2rem; margin-bottom: 1rem; color: white;">Hecho a Mano, Hecho con Amor</h2>
                <p style="font-size: 1.05rem; margin-bottom: 1.5rem;">
                    Cada producto es tejido cuidadosamente a mano usando materiales de alta calidad. No utilizamos máquinas, solo nuestras manos, paciencia y mucho cariño. Cada puntada cuenta una historia.
                </p>
                <button class="btn-primary" data-nav="about" style="background-color: white; color: #D68A7E;">Conoce Nuestra Historia</button>
            </section>

        </div>

        <!-- ================================================================
             PÁGINA: SHOP / CATÁLOGO
             ================================================================ -->
        <div data-page="shop" style="display: none;">
            
            <div style="padding: 2rem 0; background-color: white; text-align: center; margin-top: 60px; border-bottom: 1px solid #eee;">
                <h1 style="font-size: 2.5rem;">Nuestro Catálogo</h1>
                <p style="color: #999; margin-top: 0.5rem;">Todos nuestros productos son 100% artesanales</p>
            </div>

            <div class="shop-section">
                <!-- Sidebar Filtros -->
                <aside class="filters-sidebar">
                    <div class="filter-title">Categorías</div>
                    
                    <div class="filter-group">
                        <label class="filter-option">
                            <input type="radio" name="categoria" value="Todos" checked>
                            <span>Todos</span>
                        </label>
                        
                        <label class="filter-option">
                            <input type="radio" name="categoria" value="llaveros">
                            <span>🔑 Llaveros</span>
                        </label>
                        
                        <label class="filter-option">
                            <input type="radio" name="categoria" value="amigumis">
                            <span>🧸 Amigumis</span>
                        </label>
                        
                        <label class="filter-option">
                            <input type="radio" name="categoria" value="crochet">
                            <span>🎨 Crochet</span>
                        </label>
                        
                        <label class="filter-option">
                            <input type="radio" name="categoria" value="limpiapipas">
                            <span>🌸 Limpiapipas</span>
                        </label>
                    </div>
                </aside>

                <!-- Grid de Productos -->
                <div class="products-grid">
                    <!-- Cargado dinámicamente por JavaScript -->
                </div>
            </div>

        </div>

        <!-- ================================================================
             PÁGINA: ABOUT / NUESTRA HISTORIA
             ================================================================ -->
        <div data-page="about" style="display: none;">
            <div class="about-section">
                <div class="about-header">
                    <h1>Nuestra Historia</h1>
                    <p style="color: #999; margin-top: 0.5rem;">Conoce el corazón detrás de cada creación</p>
                </div>
                
                <div class="about-content">
                    <h3>🌸 ¿Quiénes Somos?</h3>
                    <p>
                        Aurora es un emprendimiento artesanal salvadoreño fundado por cinco socios apasionados por crear piezas únicas tejidas a mano. 
                        Somos <strong>Yeimy, Verónica, Brayan, Javier y Kimberly</strong>, un equipo creativo, proactivo y dedicado a la excelencia artesanal.
                        Ubicados en el corazón de San Salvador, combinamos técnicas tradicionales de crochet con diseños originales para crear productos que cuentan historias.
                    </p>
                    
                    <h3>✋ Nuestra Misión</h3>
                    <p>
                        <strong>Crear piezas artesanales excepcionales que combinen técnicas tradicionales con diseños exclusivos,</strong> 
                        brindando a nuestros clientes objetos que no solo decoran o complementan su estilo, sino que representan esfuerzo, 
                        dedicación y creatividad. Cada producto que sale de nuestras manos es una experiencia cercana y personalizada.
                    </p>
                    
                    <h3>🎯 Nuestra Visión</h3>
                    <p>
                        Convertirnos en una marca artesanal <strong>sólida, reconocida y confiable</strong> a nivel nacional, 
                        destacándonos por la calidad y originalidad de cada pieza. Queremos impulsar el valor del trabajo hecho a mano 
                        en una era de producción masiva, y generar oportunidades de crecimiento sostenible que beneficien a nuestra comunidad.
                    </p>
                    
                    <h3>💖 Nuestros Valores</h3>
                    <ul style="list-style: none; padding: 0;">
                        <li style="margin: 1rem 0;"><strong>Calidad:</strong> Cada puntada, cada detalle, cada acabado refleja nuestro compromiso con la excelencia.</li>
                        <li style="margin: 1rem 0;"><strong>Originalidad:</strong> No copiamos. Cada diseño es pensado para ser exclusivo y reflejar nuestra creatividad.</li>
                        <li style="margin: 1rem 0;"><strong>Dedicación:</strong> Nuestro tiempo y amor están en cada producto. No usamos máquinas, solo nuestras manos.</li>
                        <li style="margin: 1rem 0;"><strong>Creatividad:</strong> Constantemente innovamos, probamos nuevas técnicas y tendencias del mercado.</li>
                        <li style="margin: 1rem 0;"><strong>Experiencia Cercana:</strong> Queremos ser accesibles, amables y genuinos con cada cliente.</li>
                    </ul>
                    
                    <h3>🎁 ¿Qué Hacemos?</h3>
                    <p>
                        Elaboramos tres líneas principales de productos artesanales:
                    </p>
                    <ul style="list-style: none; padding: 0;">
                        <li style="margin: 1rem 0;"><strong>🔑 Llaveros Tejidos:</strong> Pequeñas obras de arte portátiles. Tulipanes, pollitos, flores y campanas, cada una única.</li>
                        <li style="margin: 1rem 0;"><strong>🧸 Amigurumis:</strong> Personajes tejidos con crochet. Vaquitas, pollitos y más criaturas adorables, perfectas para coleccionar o abrazar.</li>
                        <li style="margin: 1rem 0;"><strong>🎨 Crochet & Decoración:</strong> Desde ganchitos para el cabello hasta macetas tejidas con flores, pasando por abejitas y arreglos decorativos.</li>
                        <li style="margin: 1rem 0;"><strong>🌸 Flores y Ramos Personalizados:</strong> Arreglos de limpiapipas y flores de crochet que duran para siempre, ideales para regalos especiales.</li>
                    </ul>
                    
                    <h3>✨ ¿Qué Nos Diferencia?</h3>
                    <p>
                        En un mercado saturado de producción masiva, Aurora destaca por:
                    </p>
                    <ul style="list-style: none; padding: 0;">
                        <li style="margin: 0.8rem 0;"><strong>100% Hecho a Mano:</strong> No utilizamos máquinas. Cada puntada es tejida manualmente por nuestro equipo.</li>
                        <li style="margin: 0.8rem 0;"><strong>Personalización Completa:</strong> Elige colores, tamaños, detalles. Tu producto es único y es tuyo.</li>
                        <li style="margin: 0.8rem 0;"><strong>Empaques Memorables:</strong> Cada compra llega en empaque decorativo, con tarjeta de marca y mensaje personalizado.</li>
                        <li style="margin: 0.8rem 0;"><strong>Materiales de Calidad:</strong> Utilizamos hilos ecológicos y materiales premium para garantizar durabilidad.</li>
                        <li style="margin: 0.8rem 0;"><strong>Contenido Transparente:</strong> Mostramos el proceso detrás de cámaras en nuestras redes sociales, para que veas el valor del trabajo artesanal.</li>
                    </ul>
                    
                    <h3>🎯 Nuestros Objetivos con Ti</h3>
                    <p>
                        <strong>Satisfacción superior al 90%.</strong> No solo queremos vender, queremos que cada cliente se sienta especial. 
                        Nuestro objetivo es que cada compra sea una experiencia memorable, que recomiendes Aurora a tus amigas, 
                        y que vuelvas a comprarnos una y otra vez.
                    </p>
                    <p>
                        Creemos en el <strong>crecimiento sostenible y responsable.</strong> 
                        Queremos expandir nuestra marca, pero sin perder la esencia de lo que nos hace especiales: la calidad, 
                        la dedicación y el amor en cada pieza.
                    </p>
                    
                    <h3>🌍 Orgullo Salvadoreño</h3>
                    <p>
                        Aurora está radicada en El Salvador, y nos enorgullece representar la rica tradición artesanal centroamericana. 
                        Cada producto lleva consigo un pedazo de nuestra cultura, nuestras manos y nuestra historia. 
                        Apoyar a Aurora es apoyar el emprendimiento local y el valor del trabajo hecho con amor.
                    </p>
                    
                    <h3>💌 Un Mensaje de Gratitud</h3>
                    <p>
                        Gracias por confiar en Aurora. Cada compra nos ayuda a crecer, a mejorar, a innovar. 
                        Si tienes preguntas sobre personalización, colores especiales o necesitas algo único, 
                        <strong>contáctanos por WhatsApp</strong>. Nos encanta trabajar de cerca con nuestros clientes 
                        y crear exactamente lo que necesitas.
                    </p>
                    <p style="text-align: center; margin-top: 2rem; color: #D68A7E; font-weight: bold;">
                        Cada puntada cuenta una historia. ¿Cuál será la tuya?
                    </p>
                </div>
            </div>
        </div>

        <!-- ================================================================
             PÁGINA: CHECKOUT
             ================================================================ -->
        <div data-page="checkout" style="display: none;">
            <div class="checkout-container" style="margin-top: 80px;">
                <div class="checkout-title">
                    <h1>Confirmar Pedido</h1>
                    <p style="color: #999; margin-top: 0.5rem;">Completa los datos para finalizar tu compra</p>
                </div>
                
                <form class="checkout-form">
                    <h3 style="margin-bottom: 1.5rem;">📋 Información de Contacto</h3>
                    
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="nombre">Nombre Completo *</label>
                            <input type="text" id="nombre" name="nombre_cliente" placeholder="Ej: María García" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="email">Email *</label>
                            <input type="email" id="email" name="email" placeholder="tu@email.com" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="telefono">Teléfono / WhatsApp *</label>
                            <input type="tel" id="telefono" name="telefono" placeholder="+503 7XXX XXXX" required>
                        </div>
                    </div>

                    <h3 style="margin-bottom: 1.5rem; margin-top: 2rem;">📍 Dirección de Entrega</h3>
                    
                    <div class="form-group full-width">
                        <label for="direccion">Dirección Completa *</label>
                        <textarea id="direccion" name="direccion" placeholder="Calle, número, referencia..." required></textarea>
                    </div>

                    <h3 style="margin-bottom: 1.5rem; margin-top: 2rem;">📝 Notas Personalizadas</h3>
                    
                    <div class="form-group full-width">
                        <label for="notas">Notas (Opcional)</label>
                        <textarea id="notas" name="notas_personalizacion" placeholder="Ej: Colores preferidos, tipo de envoltura, mensaje especial..."></textarea>
                    </div>

                    <!-- Resumen de Orden -->
                    <div style="background-color: #F9F9F9; border-radius: 8px; padding: 1.5rem; margin-top: 2rem;">
                        <h3 style="margin-bottom: 1rem;">📦 Resumen de la Orden</h3>
                        <div id="order-summary" style="margin-bottom: 1rem;"></div>
                        <div style="border-top: 2px solid #ddd; padding-top: 1rem; text-align: right;">
                            <strong style="font-size: 1.2rem;">Total: <span id="order-total" style="color: #D68A7E;">$0.00</span></strong>
                        </div>
                    </div>

                    <button type="submit" class="btn-submit-checkout">Confirmar Pedido</button>
                </form>
            </div>
        </div>

    </main>

    <!-- ====================================================================
         CARRITO LATERAL
         ==================================================================== -->
    <div class="cart-sidebar">
        <div class="cart-header">
            <div class="cart-title">🛒 Mi Carrito</div>
        </div>
        
        <div class="cart-items">
            <!-- Renderizado dinámicamente -->
        </div>
        
        <div class="cart-footer">
            <!-- Renderizado dinámicamente -->
        </div>
    </div>

    <!-- ====================================================================
         MODAL: DETALLE DE PRODUCTO
         ==================================================================== -->
    <div id="product-modal" class="modal">
        <div class="modal-content">
            <button class="modal-close" data-modal-close>×</button>
            
            <div class="modal-image">🧶</div>
            
            <h2 class="modal-title">Nombre del Producto</h2>
            
            <div class="modal-price">$0.00</div>
            
            <p class="modal-description">
                100% tejido a mano con materiales de alta calidad.
            </p>

            <div class="form-group">
                <label>Cantidad</label>
                <div class="quantity-selector">
                    <button type="button" class="quantity-btn minus">−</button>
                    <span class="quantity-display">1</span>
                    <button type="button" class="quantity-btn plus">+</button>
                </div>
            </div>

            <div class="personalization-field" style="display: none;">
                <div class="form-group">
                    <label for="notas-producto">Notas de Personalización</label>
                    <textarea name="notas_producto" placeholder="Ej: Color preferido, tamaño, presentación..." style="resize: vertical;"></textarea>
                </div>
            </div>

            <button type="button" class="btn-modal-add">Agregar al Carrito</button>
        </div>
    </div>

    <!-- ====================================================================
         MODAL: ÉXITO
         ==================================================================== -->
    <div id="success-modal" class="success-modal">
        <div class="success-content">
            <div class="success-icon">🌸</div>
            <h2 class="success-title">¡Pedido Confirmado!</h2>
            <p class="success-message">
                ¡Gracias por tu compra! Eres parte de la familia Aurora. 
                <br><br>
                <strong>Próximos pasos:</strong> Nos pondremos en contacto vía WhatsApp desde San Salvador para confirmar los detalles de tu pedido y opciones de entrega.
                <br><br>
                Al ser productos 100% artesanales, el tiempo de entrega es de <strong>2-5 días hábiles</strong> dependiendo de la complejidad del pedido.
                <br><br>
                <em>¡Cada puntada cuenta una historia, y esta es la tuya!</em>
            </p>
            <button class="btn-back-home" onclick="APP.closeSuccessModal()">Volver al Inicio</button>
        </div>
    </div>

    <!-- ====================================================================
         FOOTER
         ==================================================================== -->
    <footer class="footer">
        <div class="footer-container">
            <div class="footer-section">
                <h3>✨ Aurora: Tesoros Artesanales</h3>
                <p><strong>Emprendimiento salvadoreño de artesanía 100% hecha a mano.</strong> Ubicados en San Salvador, elaboramos productos con dedicación, calidad y amor.</p>
                <p style="font-size: 0.9rem; color: #999; margin-top: 1rem;">
                    <strong>Equipo:</strong> Yeimy, Verónica, Brayan, Javier y Kimberly
                </p>
                <div class="footer-socials" style="margin-top: 1rem;">
                    <a href="https://instagram.com/aurora.tesorosartesanales" class="footer-social-link" target="_blank" title="Instagram">📷 Instagram</a>
                    <a href="https://wa.me/50373000000" class="footer-social-link" target="_blank" title="WhatsApp">💬 WhatsApp</a>
                    <a href="https://tiktok.com/@aurora.artesanal" class="footer-social-link" target="_blank" title="TikTok">🎵 TikTok</a>
                </div>
            </div>
            
            <div class="footer-section">
                <h3>🔗 Enlaces Rápidos</h3>
                <div class="footer-links">
                    <a href="#" data-nav="home">🏠 Inicio</a>
                    <a href="#" data-nav="shop">🛍️ Catálogo</a>
                    <a href="#" data-nav="about">📖 Nuestra Historia</a>
                </div>
            </div>
            
            <div class="footer-section">
                <h3>📋 Información de Compra</h3>
                <div class="footer-links" style="font-size: 0.95rem;">
                    <p>⏰ <strong>Tiempo de entrega:</strong> 2-5 días hábiles desde San Salvador</p>
                    <p>🎁 <strong>Empaque especial:</strong> Cada producto incluye empaque decorativo personalizado</p>
                    <p>🇸🇻 <strong>Entregas:</strong> San Salvador y todo El Salvador</p>
                    <p>✓ <strong>Garantía:</strong> 100% satisfacción en calidad artesanal</p>
                    <p>💬 <strong>Soporte:</strong> Asesoría personalizada vía WhatsApp</p>
                </div>
            </div>

            <div class="footer-section">
                <h3>🎯 Nuestro Compromiso</h3>
                <ul style="list-style: none; padding: 0; font-size: 0.95rem;">
                    <li style="margin: 0.5rem 0;">✅ Cada puntada es hecha a mano</li>
                    <li style="margin: 0.5rem 0;">✅ Materialles de alta calidad</li>
                    <li style="margin: 0.5rem 0;">✅ Personalizacion completa</li>
                    <li style="margin: 0.5rem 0;">✅ Satisfacción superior al 90%</li>
                    <li style="margin: 0.5rem 0;">✅ Apoyo al emprendimiento local</li>
                </ul>
            </div>
        </div>
        
        <div class="footer-bottom">
            <p style="margin: 0.5rem 0;">© 2025-2026 Aurora: Tesoros Artesanales | Hecho con ❤️ en San Salvador, El Salvador</p>
            <p style="margin: 0.5rem 0; font-size: 0.9rem; color: #999;">Misión: Crear productos artesanales excepcionales que valoren el trabajo hecho a mano</p>
            <p style="margin: 0.5rem 0; font-size: 0.9rem; color: #999;">Visión: Marca artesanal reconocida y confiable en El Salvador con crecimiento sostenible</p>
            <div style="margin-top:0.5rem;">
                <button id="open-wheel-btn" style="background:#D68A7E;color:#fff;border:none;padding:8px 12px;border-radius:6px;cursor:pointer;">🎯 Generar Ruleta</button>
            </div>
        </div>
    </footer>

    <!-- ====================================================================
         MODAL: GENERADOR DE RULETA
         ==================================================================== -->
    <div id="wheel-modal" class="modal">
        <div class="modal-content" style="max-width:900px;">
            <button class="modal-close" data-modal-close>×</button>
            <h2>Generador de Ruleta</h2>

            <div style="display:flex; gap:8px; align-items:center; margin-top:8px;">
                <input id="wheel-input" type="text" placeholder="Escribe una opción" style="flex:1; padding:8px; border-radius:6px; border:1px solid #ddd;" />
                <button id="wheel-add-btn" style="background:#6AA84F;color:white;border:none;padding:8px 12px;border-radius:6px;cursor:pointer;">Crear</button>
                <button id="wheel-clear-btn" style="background:#999;color:white;border:none;padding:8px 12px;border-radius:6px;cursor:pointer;">Limpiar</button>
            </div>

            <div style="display:flex; gap:20px; margin-top:16px; align-items:flex-start;">
                <div style="width:420px; height:420px; position:relative;">
                    <canvas id="wheel-canvas" width="420" height="420" style="border-radius:50%; display:block; background:transparent;"></canvas>
                    <button id="wheel-spin-btn" style="position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); background:#D68A7E; color:white; border:none; padding:14px 22px; border-radius:50%; cursor:pointer; font-weight:bold;">Girar</button>
                </div>

                <div style="flex:1;">
                    <h4>Opciones</h4>
                    <div id="wheel-options-list" style="max-height:360px; overflow:auto; border:1px solid #eee; padding:8px; border-radius:6px;"></div>
                    <div id="wheel-result" style="margin-top:12px; font-weight:bold; font-size:1.05rem; color:#333;"></div>
                </div>
            </div>
        </div>
    </div>

    <!-- Scripts -->
    <script src="js/app.js"></script>
    
    <script>
        // Actualizar resumen de orden cuando se carga checkout
        document.addEventListener('click', (e) => {
            if (e.target.getAttribute('data-nav') === 'checkout' || e.target.classList.contains('btn-checkout')) {
                setTimeout(() => {
                    const summary = document.getElementById('order-summary');
                    const total = document.getElementById('order-total');
                    
                    if (summary && APP.cart.length > 0) {
                        summary.innerHTML = APP.cart.map(item => `
                            <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee;">
                                <span>${item.nombre} × ${item.cantidad}</span>
                                <span>$${(item.precio * item.cantidad).toFixed(2)}</span>
                            </div>
                        `).join('');

                        // Agregar información de envío/origen
                        summary.innerHTML += `
                            <div style="display:flex; justify-content:space-between; padding:8px 0; border-top:1px solid #eee; margin-top:8px;">
                                <span><strong>Envío desde</strong></span>
                                <span><strong>San Salvador</strong></span>
                            </div>
                            <div style="padding-top:6px; color:#666; font-size:0.95rem;">⏱️ Estimado de entrega: 2-5 días hábiles</div>
                        `;

                        total.textContent = `$${APP.getCartTotal().toFixed(2)}`;
                    }
                }, 100);
            }
        });
    </script>

</body>
</html>
