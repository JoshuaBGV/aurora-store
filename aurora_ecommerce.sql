-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 21-05-2026 a las 21:07:42
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `aurora_ecommerce`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalles_pedido`
--

CREATE TABLE `detalles_pedido` (
  `id` int(11) NOT NULL,
  `pedido_id` int(11) NOT NULL,
  `producto_id` int(11) NOT NULL,
  `cantidad` int(11) NOT NULL,
  `precio_unitario` decimal(10,2) NOT NULL,
  `notas_producto` varchar(500) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedidos`
--

CREATE TABLE `pedidos` (
  `id` int(11) NOT NULL,
  `nombre_cliente` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `telefono` varchar(20) NOT NULL,
  `direccion` varchar(255) NOT NULL,
  `notas_personalizacion` longtext DEFAULT NULL,
  `total` decimal(10,2) NOT NULL,
  `estado` enum('pendiente','confirmado','en_produccion','enviado','entregado','cancelado') DEFAULT 'pendiente',
  `fecha` timestamp NOT NULL DEFAULT current_timestamp(),
  `fecha_actualizacion` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text NOT NULL,
  `precio` decimal(10,2) NOT NULL,
  `categoria` varchar(50) NOT NULL,
  `imagen_url` varchar(255) DEFAULT NULL,
  `requiere_personalizacion` tinyint(1) DEFAULT 0,
  `estado` enum('activo','inactivo') DEFAULT 'activo',
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `nombre`, `descripcion`, `precio`, `categoria`, `imagen_url`, `requiere_personalizacion`, `estado`, `fecha_creacion`) VALUES
(1, 'Llaveros de Tulipanes', '100% tejido a mano con materiales de alta calidad. Llavero adorable en forma de tulipán, perfecto para regalo.', 3.00, 'llaveros', 'cro-llavero-3.png', 0, 'activo', '2026-05-21 18:55:56'),
(2, 'Llaveritos de Pollitos', 'Pequeños pollitos tejidos a crochet. Ideales para las llaves o como adorno. Cada uno es único.', 3.00, 'llaveros', 'cro-llavero-2.png', 0, 'activo', '2026-05-21 18:55:56'),
(3, 'Llaveros de Flores', 'Hermosas flores tejidas que sirven como llaveros. Variedad de formas y colores disponibles.', 3.00, 'llaveros', 'cro-llavero-3.png', 0, 'activo', '2026-05-21 18:55:56'),
(4, 'Llaveritos de Campanas', 'Llaveros con forma de campanas tejidas manualmente. Suave sonido al agitarlos.', 3.00, 'llaveros', 'cro-llavero-4.png', 0, 'activo', '2026-05-21 18:55:56'),
(5, 'Vaquitas Amigurumi', 'Nuestro producto más querido. Vaquitas tejidas a mano con lunares característicos. 100% algodón premium.', 15.00, 'amigumis', 'ami-vaquitas.png', 0, 'activo', '2026-05-21 18:55:56'),
(6, 'Pollitos Amigurumi', 'Pollitos redondos y suavecitos. Perfectos para abrazar o coleccionar. Relleno de poliéster de alta calidad.', 15.00, 'amigumis', 'ami-pollitos.png', 0, 'activo', '2026-05-21 18:55:56'),
(7, 'Ganchitos para el Cabello', 'Delicados ganchitos (horquillas) tejidos en tonos pastel. Toques de magia artesanal para tu cabello.', 2.00, 'crochet', 'crochet-1.png', 0, 'activo', '2026-05-21 18:55:56'),
(8, 'Abejitas', 'Decoracion abejas creada con tecnica de crochet, material de calidad y textura suave', 5.00, 'crochet', 'crochet-2.png', 1, 'activo', '2026-05-21 18:55:56'),
(9, 'Macetas', 'Hermoso girasol tejido en maceta de crochet. Ideal para decorar escritorios. Personalizable en colores.', 4.00, 'crochet', 'crochet-3.png', 1, 'activo', '2026-05-21 18:55:56'),
(10, 'Macetas', 'Hermoso girasol tejido en maceta de crochet. Ideal para decorar escritorios. Personalizable en colores.', 5.00, 'crochet', 'crochet-3.png', 1, 'activo', '2026-05-21 18:55:56'),
(11, 'Flores Individuales Estilo Shrek', 'Flores caprichosas de limpiapipas inspiradas en el estilo Shrek. Pieza de colección única.', 1.50, 'limpiapipas', 'limpia-1.png', 0, 'activo', '2026-05-21 18:55:56'),
(12, 'Lavandas', 'Delicadas flores de lavanda hechas con limpiapipas. Traen calma y elegancia a cualquier espacio.', 1.50, 'limpiapipas', 'limpia-3.png', 0, 'activo', '2026-05-21 18:55:56'),
(13, 'Ramos Personalizados', 'Ramos personalizados hechos con flores de limpiapipas y crochet. Elige tus colores y tamaño. Perfecto para regalos.', 2.00, 'limpiapipas', 'limpia-2.png', 1, 'activo', '2026-05-21 18:55:56'),
(14, 'Ramos Personalizados', 'Ramos personalizados hechos con flores de limpiapipas y crochet. Elige tus colores y tamaño. Perfecto para regalos.', 3.00, 'limpiapipas', 'limpia-2.png', 1, 'activo', '2026-05-21 18:55:56'),
(15, 'Ramos Personalizados', 'Ramos personalizados hechos con flores de limpiapipas y crochet. Elige tus colores y tamaño. Perfecto para regalos.', 4.00, 'limpiapipas', 'limpia-2.png', 1, 'activo', '2026-05-21 18:55:56'),
(16, 'Llaveros de Medusas', 'Hermosas medusas tejidas con tentáculos ondulantes. Llaveros únicos y fascinantes.', 4.00, 'limpiapipas', 'medusas.png', 0, 'activo', '2026-05-21 18:55:56');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `detalles_pedido`
--
ALTER TABLE `detalles_pedido`
  ADD PRIMARY KEY (`id`),
  ADD KEY `producto_id` (`producto_id`),
  ADD KEY `idx_detalles_pedido` (`pedido_id`);

--
-- Indices de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_pedido_estado` (`estado`),
  ADD KEY `idx_pedido_fecha` (`fecha`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_categoria` (`categoria`),
  ADD KEY `idx_estado_producto` (`estado`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `detalles_pedido`
--
ALTER TABLE `detalles_pedido`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `detalles_pedido`
--
ALTER TABLE `detalles_pedido`
  ADD CONSTRAINT `detalles_pedido_ibfk_1` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `detalles_pedido_ibfk_2` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
