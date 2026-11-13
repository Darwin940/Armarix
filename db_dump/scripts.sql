-- =====================================================================
-- Armarix - Capa de Datos
-- db_dump/scripts.sql  (Fase 2: puntos 2.1 a 2.5)
-- Motor: MySQL 8.0+ (se usan CHECK, DECIMAL de alta precisión y SPs)
-- =====================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- Nombre de la BD = MYSQL_DATABASE del docker-compose (por ahora amarix_db).
-- Si lo renombran en el compose, cambien solo estas dos líneas.
CREATE DATABASE IF NOT EXISTS amarix_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE amarix_db;

-- Limpieza para poder re-ejecutar el script en desarrollo
DROP TABLE IF EXISTS envios;
DROP TABLE IF EXISTS detalle_ventas;
DROP TABLE IF EXISTS ventas;
DROP TABLE IF EXISTS clientes;
DROP TABLE IF EXISTS inventario_variantes;
DROP TABLE IF EXISTS prendas;
DROP TABLE IF EXISTS categorias;
DROP TABLE IF EXISTS usuarios;
DROP TABLE IF EXISTS roles;

DROP PROCEDURE IF EXISTS sp_descontar_stock_venta;
DROP PROCEDURE IF EXISTS sp_reporte_stock_critico;
DROP PROCEDURE IF EXISTS sp_reporte_ventas_periodo;
DROP PROCEDURE IF EXISTS sp_reporte_rendimiento_envios;
DROP PROCEDURE IF EXISTS sp_reporte_top_prendas;

SET FOREIGN_KEY_CHECKS = 1;

-- =====================================================================
-- 2.1 MÓDULO DE SEGURIDAD Y ACCESOS (RBAC)
-- =====================================================================

CREATE TABLE roles (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre      VARCHAR(50)  NOT NULL,
  descripcion VARCHAR(255) NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_roles_nombre (nombre)
) ENGINE=InnoDB;

CREATE TABLE usuarios (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  rol_id        INT UNSIGNED NOT NULL,
  nombre        VARCHAR(100) NOT NULL,
  apellidos     VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,            -- bcrypt (60 chars) cabe de sobra
  activo        TINYINT(1)   NOT NULL DEFAULT 1,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
                             ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_usuarios_email (email),           -- no se permiten correos duplicados
  KEY idx_usuarios_rol (rol_id),
  CONSTRAINT fk_usuarios_rol
    FOREIGN KEY (rol_id) REFERENCES roles (id)
    ON DELETE RESTRICT ON UPDATE CASCADE          -- no se borra un rol con usuarios
) ENGINE=InnoDB;

-- Seeders: los 4 roles básicos
INSERT INTO roles (nombre, descripcion) VALUES
  ('Administrador', 'Acceso total al sistema'),
  ('Vendedor',      'Registra ventas y consulta inventario'),
  ('Despachador',   'Gestiona y reparte envíos (app móvil)'),
  ('Cliente',       'Comprador final');

-- Usuario administrador por defecto.
-- IMPORTANTE: reemplaza el hash. Genera uno real con bcrypt, por ejemplo en PHP:
--   php -r "echo password_hash('TuClaveSegura', PASSWORD_BCRYPT);"
-- (no guardes la contraseña en texto plano en ningún lado)
INSERT INTO usuarios (rol_id, nombre, apellidos, email, password_hash) VALUES
  (1, 'Admin', 'Armarix', 'admin@armarix.test', '<<PEGAR_AQUI_HASH_BCRYPT>>');

-- =====================================================================
-- 2.2 MÓDULO DE CATÁLOGO E INVENTARIO DE ROPA
-- =====================================================================

CREATE TABLE categorias (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre      VARCHAR(80)  NOT NULL,
  descripcion VARCHAR(255) NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_categorias_nombre (nombre)
) ENGINE=InnoDB;

CREATE TABLE prendas (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  categoria_id  INT UNSIGNED NOT NULL,
  codigo_estilo VARCHAR(40)  NOT NULL,
  nombre        VARCHAR(150) NOT NULL,
  descripcion   TEXT         NULL,
  marca         VARCHAR(80)  NULL,
  genero        ENUM('Hombre','Mujer','Unisex','Infantil') NOT NULL DEFAULT 'Unisex',
  precio_costo  DECIMAL(10,2) NOT NULL,
  precio_venta  DECIMAL(10,2) NOT NULL,
  imagen_url    VARCHAR(255) NULL,
  activo        TINYINT(1)   NOT NULL DEFAULT 1,   -- baja lógica (DELETE /prendas/{id})
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
                             ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_prendas_codigo_estilo (codigo_estilo),
  KEY idx_prendas_categoria (categoria_id),
  CONSTRAINT fk_prendas_categoria
    FOREIGN KEY (categoria_id) REFERENCES categorias (id)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT chk_prendas_precios CHECK (precio_costo >= 0 AND precio_venta >= 0)
) ENGINE=InnoDB;

CREATE TABLE inventario_variantes (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  prenda_id     INT UNSIGNED NOT NULL,
  sku           VARCHAR(50)  NOT NULL,
  codigo_barras VARCHAR(50)  NOT NULL,
  talla         VARCHAR(10)  NOT NULL,
  color         VARCHAR(40)  NOT NULL,
  stock_actual  INT          NOT NULL DEFAULT 0,
  stock_minimo  INT          NOT NULL DEFAULT 5,
  ubicacion     VARCHAR(60)  NULL,                 -- ubicación en el almacén (modelo 4.4)
  PRIMARY KEY (id),
  -- Los UNIQUE KEY crean automáticamente el índice de búsqueda por SKU y
  -- código de barras (lector de cámara móvil). No hace falta otro índice igual.
  UNIQUE KEY uq_variantes_sku (sku),
  UNIQUE KEY uq_variantes_barcode (codigo_barras),
  UNIQUE KEY uq_variantes_prenda_talla_color (prenda_id, talla, color),
  CONSTRAINT fk_variantes_prenda
    FOREIGN KEY (prenda_id) REFERENCES prendas (id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT chk_variantes_stock CHECK (stock_actual >= 0 AND stock_minimo >= 0)
) ENGINE=InnoDB;

INSERT INTO categorias (nombre) VALUES
  ('Camisas'), ('Pantalones'), ('Vestidos'),
  ('Calzado'), ('Ropa Deportiva'), ('Accesorios');

-- =====================================================================
-- 2.3 MÓDULO DE CLIENTES, VENTAS Y ENVÍOS
-- =====================================================================

CREATE TABLE clientes (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  identificacion VARCHAR(30)  NOT NULL,
  nombre_completo VARCHAR(200) NOT NULL,
  telefono       VARCHAR(30)  NULL,
  direccion      VARCHAR(255) NULL,
  created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_clientes_identificacion (identificacion)
) ENGINE=InnoDB;

CREATE TABLE ventas (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  folio       VARCHAR(30)  NOT NULL,
  cliente_id  INT UNSIGNED NOT NULL,
  usuario_id  INT UNSIGNED NOT NULL,               -- vendedor
  subtotal    DECIMAL(12,2) NOT NULL,
  impuesto    DECIMAL(12,2) NOT NULL DEFAULT 0.00, -- IVA
  total       DECIMAL(12,2) NOT NULL,
  metodo_pago ENUM('Efectivo','Tarjeta','Transferencia','SINPE') NOT NULL,
  estado      ENUM('Pendiente','Completada','Anulada') NOT NULL DEFAULT 'Completada',
  fecha_venta DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_ventas_folio (folio),
  KEY idx_ventas_fecha (fecha_venta),
  KEY idx_ventas_cliente (cliente_id),
  KEY idx_ventas_usuario (usuario_id),
  CONSTRAINT fk_ventas_cliente
    FOREIGN KEY (cliente_id) REFERENCES clientes (id)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_ventas_usuario
    FOREIGN KEY (usuario_id) REFERENCES usuarios (id)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE detalle_ventas (
  id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
  venta_id        INT UNSIGNED NOT NULL,
  variante_id     INT UNSIGNED NOT NULL,
  cantidad        INT          NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  subtotal        DECIMAL(12,2) NOT NULL,
  PRIMARY KEY (id),
  KEY idx_detalle_venta (venta_id),
  KEY idx_detalle_variante (variante_id),
  CONSTRAINT fk_detalle_venta
    FOREIGN KEY (venta_id) REFERENCES ventas (id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_detalle_variante
    FOREIGN KEY (variante_id) REFERENCES inventario_variantes (id)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT chk_detalle_cantidad CHECK (cantidad > 0)
) ENGINE=InnoDB;

CREATE TABLE envios (
  id                     INT UNSIGNED NOT NULL AUTO_INCREMENT,
  venta_id               INT UNSIGNED NOT NULL,
  repartidor_id          INT UNSIGNED NULL,
  guia_rastreo           VARCHAR(40)  NOT NULL,
  direccion_destino      VARCHAR(255) NOT NULL,
  latitud                DECIMAL(10,8) NULL,        -- alta precisión GPS
  longitud               DECIMAL(11,8) NULL,
  estado                 ENUM('En_Preparacion','Recolectado','En_Ruta','Entregado','Devuelto')
                         NOT NULL DEFAULT 'En_Preparacion',
  fecha_estimada_entrega DATETIME     NULL,
  fecha_entrega          DATETIME     NULL,
  created_at             TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at             TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
                         ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_envios_venta (venta_id),            -- relación 1:1 con la venta
  UNIQUE KEY uq_envios_guia (guia_rastreo),
  KEY idx_envios_repartidor (repartidor_id),
  CONSTRAINT fk_envios_venta
    FOREIGN KEY (venta_id) REFERENCES ventas (id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_envios_repartidor
    FOREIGN KEY (repartidor_id) REFERENCES usuarios (id)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- =====================================================================
-- 2.4 SP ATÓMICO: sp_descontar_stock_venta
-- Códigos de salida: 200 OK | 400 stock insuficiente o cantidad inválida
--                    404 variante no existe | 500 error interno
-- NOTA: este SP abre su propia transacción. Si se llama desde PHP dentro de
-- otra transacción abierta, el START TRANSACTION hará un COMMIT implícito de
-- la externa. Llámalo una vez por ítem sin transacción externa, o ajusta la
-- lógica de /ventas/procesar según lo que pida tu profesor.
-- =====================================================================

DELIMITER $$

CREATE PROCEDURE sp_descontar_stock_venta(
  IN  p_variante_id INT UNSIGNED,
  IN  p_cantidad    INT,
  OUT p_codigo      INT,
  OUT p_mensaje     VARCHAR(255)
)
BEGIN
  DECLARE v_stock INT DEFAULT NULL;

  DECLARE EXIT HANDLER FOR SQLEXCEPTION
  BEGIN
    ROLLBACK;
    SET p_codigo  = 500;
    SET p_mensaje = 'Error interno al descontar stock';
  END;

  IF p_cantidad IS NULL OR p_cantidad <= 0 THEN
    SET p_codigo  = 400;
    SET p_mensaje = 'La cantidad debe ser mayor que cero';
  ELSE
    START TRANSACTION;

    -- Bloqueo pesimista de la fila: dos compras simultáneas se serializan aquí
    SELECT stock_actual INTO v_stock
      FROM inventario_variantes
     WHERE id = p_variante_id
       FOR UPDATE;

    IF v_stock IS NULL THEN
      ROLLBACK;
      SET p_codigo  = 404;
      SET p_mensaje = 'La variante de prenda no existe';
    ELSEIF v_stock < p_cantidad THEN
      ROLLBACK;
      SET p_codigo  = 400;
      SET p_mensaje = CONCAT('Stock insuficiente. Disponible: ', v_stock);
    ELSE
      UPDATE inventario_variantes
         SET stock_actual = stock_actual - p_cantidad
       WHERE id = p_variante_id;
      COMMIT;
      SET p_codigo  = 200;
      SET p_mensaje = 'Stock descontado correctamente';
    END IF;
  END IF;
END$$

-- =====================================================================
-- 2.5 SPs DE LOS 4 REPORTES OBLIGATORIOS
-- =====================================================================

-- 1) Stock crítico: variantes con stock_actual <= stock_minimo
CREATE PROCEDURE sp_reporte_stock_critico()
BEGIN
  SELECT p.id            AS prenda_id,
         p.codigo_estilo,
         p.nombre        AS prenda,
         c.nombre        AS categoria,
         v.id            AS variante_id,
         v.sku,
         v.talla,
         v.color,
         v.stock_actual,
         v.stock_minimo,
         (v.stock_minimo - v.stock_actual) AS faltante
    FROM prendas p
   INNER JOIN inventario_variantes v ON v.prenda_id = p.id
   INNER JOIN categorias c           ON c.id = p.categoria_id
   WHERE v.stock_actual <= v.stock_minimo
     AND p.activo = 1
   ORDER BY faltante DESC, p.nombre, v.talla;
END$$

-- 2) Ventas por período, agrupadas por categoría y método de pago
-- El impuesto está guardado por venta, así que se reparte proporcionalmente
-- entre sus líneas para poder agruparlo por categoría sin duplicarlo.
CREATE PROCEDURE sp_reporte_ventas_periodo(
  IN p_fecha_inicio DATE,
  IN p_fecha_fin    DATE
)
BEGIN
  SELECT c.nombre                                   AS categoria,
         vt.metodo_pago,
         COUNT(DISTINCT vt.id)                      AS num_ventas,
         SUM(d.cantidad)                            AS unidades_vendidas,
         ROUND(SUM(d.subtotal), 2)                  AS total_sin_impuesto,
         ROUND(SUM(d.subtotal * vt.impuesto / NULLIF(vt.subtotal, 0)), 2)
                                                    AS impuesto_recaudado,
         ROUND(SUM(d.subtotal * vt.total    / NULLIF(vt.subtotal, 0)), 2)
                                                    AS total_con_impuesto
    FROM ventas vt
   INNER JOIN detalle_ventas d         ON d.venta_id = vt.id
   INNER JOIN inventario_variantes v   ON v.id = d.variante_id
   INNER JOIN prendas p                ON p.id = v.prenda_id
   INNER JOIN categorias c             ON c.id = p.categoria_id
   WHERE vt.estado = 'Completada'
     AND vt.fecha_venta >= p_fecha_inicio
     AND vt.fecha_venta <  DATE_ADD(p_fecha_fin, INTERVAL 1 DAY)  -- incluye todo el día final
   GROUP BY c.nombre, vt.metodo_pago
   ORDER BY c.nombre, vt.metodo_pago;
END$$

-- 3) Rendimiento de envíos: a tiempo vs demorados (solo los ya entregados)
CREATE PROCEDURE sp_reporte_rendimiento_envios()
BEGIN
  SELECT COUNT(*)                                                    AS total_entregados,
         SUM(fecha_entrega <= fecha_estimada_entrega)                AS a_tiempo,
         SUM(fecha_entrega >  fecha_estimada_entrega)                AS demorados,
         ROUND(100 * SUM(fecha_entrega <= fecha_estimada_entrega)
               / COUNT(*), 2)                                        AS porcentaje_a_tiempo,
         ROUND(AVG(TIMESTAMPDIFF(HOUR, created_at, fecha_entrega)), 1)
                                                                     AS horas_promedio_entrega,
         ROUND(AVG(CASE WHEN fecha_entrega > fecha_estimada_entrega
                        THEN TIMESTAMPDIFF(HOUR, fecha_estimada_entrega, fecha_entrega)
                   END), 1)                                          AS horas_promedio_retraso
    FROM envios
   WHERE estado = 'Entregado'
     AND fecha_entrega IS NOT NULL
     AND fecha_estimada_entrega IS NOT NULL;
END$$

-- 4) Top prendas por unidades vendidas (prenda + talla). Límite por defecto: 10
CREATE PROCEDURE sp_reporte_top_prendas(IN p_limite INT)
BEGIN
  IF p_limite IS NULL OR p_limite <= 0 THEN
    SET p_limite = 10;
  END IF;

  SELECT p.id           AS prenda_id,
         p.codigo_estilo,
         p.nombre       AS prenda,
         v.talla,
         SUM(d.cantidad)        AS unidades_vendidas,
         ROUND(SUM(d.subtotal), 2) AS ingresos
    FROM detalle_ventas d
   INNER JOIN ventas vt              ON vt.id = d.venta_id
   INNER JOIN inventario_variantes v ON v.id = d.variante_id
   INNER JOIN prendas p              ON p.id = v.prenda_id
   WHERE vt.estado = 'Completada'
   GROUP BY p.id, p.codigo_estilo, p.nombre, v.talla
   ORDER BY unidades_vendidas DESC, p.nombre
   LIMIT p_limite;
END$$

DELIMITER ;

-- =====================================================================
-- PRUEBAS RÁPIDAS (opcional: bórralas o comenta antes de entregar)
-- =====================================================================
-- Datos de ejemplo
-- INSERT INTO prendas (categoria_id, codigo_estilo, nombre, marca, genero, precio_costo, precio_venta)
--   VALUES (1, 'CAM-OX-001', 'Camisa Oxford Slim Fit', 'Armarix', 'Hombre', 8000, 19900);
-- INSERT INTO inventario_variantes (prenda_id, sku, codigo_barras, talla, color, stock_actual, stock_minimo)
--   VALUES (1, 'CAM-OX-001-S-AZ', '7501000000011', 'S', 'Azul', 3, 5);
--
-- Criterio 2.4: hay 3 unidades, se piden 4 -> debe dar 400 y el stock sigue en 3
-- CALL sp_descontar_stock_venta(1, 4, @codigo, @mensaje);
-- SELECT @codigo, @mensaje;
-- SELECT stock_actual FROM inventario_variantes WHERE id = 1;
--
-- Criterio 2.5
-- CALL sp_reporte_stock_critico();
-- CALL sp_reporte_ventas_periodo('2026-01-01', '2026-12-31');
-- CALL sp_reporte_rendimiento_envios();
-- CALL sp_reporte_top_prendas(10);
--
-- Criterio 2.2: stock total de una prenda
-- SELECT p.nombre, SUM(v.stock_actual) AS stock_total
--   FROM prendas p JOIN inventario_variantes v ON v.prenda_id = p.id
--  GROUP BY p.id, p.nombre;