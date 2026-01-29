-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 29-01-2026 a las 06:32:12
-- Versión del servidor: 10.4.27-MariaDB
-- Versión de PHP: 8.2.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `comprasmaxair`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `datos_compra`
--

CREATE TABLE `datos_compra` (
  `id` int(250) NOT NULL,
  `nombre` varchar(80) NOT NULL,
  `apellidos` varchar(80) NOT NULL,
  `direccion` varchar(120) NOT NULL,
  `email` varchar(80) NOT NULL,
  `numero` varchar(10) NOT NULL,
  `cantidad` varchar(80) NOT NULL,
  `modelo` varchar(50) NOT NULL,
  `tonelaje` varchar(10) NOT NULL,
  `voltaje` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `datos_compra`
--

INSERT INTO `datos_compra` (`id`, `nombre`, `apellidos`, `direccion`, `email`, `numero`, `cantidad`, `modelo`, `tonelaje`, `voltaje`) VALUES
(1, 'Alessandro', 'Paredes', 'Agua 940', 'alessandro@gmail.com', '8146789505', '2', 'magnum22', '1', '220v'),
(2, 'Alex', 'Paredes', 'Agua 942', 'alexisparedes@gmail.com', '8144707722', '1', 'life12', '1', '220v'),
(3, 'Oliver', 'Reyes', 'Agua 946', 'reyesperalta@gmail.com', '811217722', '1', 'nex', '1', '110v'),
(4, 'Nelson', 'Vallejo', 'Cielo 322', 'vallejooo128@gmail.com', '8181820772', '3', 'nex', '1.5', '220v'),
(5, 'Jenzel', 'Mendoza', 'Brisa 227', 'jenzel210372@gmail.com', '8189894294', '1', 'life12', '3', '220v'),
(6, 'Roberto', 'Lopez', 'Brisa 232', 'robertlopez@gmail.com', '8132366549', '2', 'magnum22', '2', '220v'),
(7, 'Maria', 'Salas', 'Urano 232', 'salasmaria098@gmail.com', '8165746654', '1', 'life12', '1.5', '110v');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `datos_compra`
--
ALTER TABLE `datos_compra`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `datos_compra`
--
ALTER TABLE `datos_compra`
  MODIFY `id` int(250) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
