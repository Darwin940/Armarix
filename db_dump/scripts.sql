SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE DATABASE IF NOT EXISTS amarix_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE amarix_db;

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
  password_hash VARCHAR(255) NOT NULL,
  activo        TINYINT(1)   NOT NULL DEFAULT 1,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
                             ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_usuarios_email (email),
  KEY idx_usuarios_rol (rol_id),
  CONSTRAINT fk_usuarios_rol
    FOREIGN KEY (rol_id) REFERENCES roles (id)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

INSERT INTO roles (nombre, descripcion) VALUES
  ('Administrador', 'Acceso total al sistema'),
  ('Gestor de Inventario', 'Gestión de catálogo y control de stock'),
  ('Despachador', 'Gestiona y controla envíos');

INSERT INTO usuarios (rol_id, nombre, apellidos, email, password_hash) VALUES
  (1, 'Admin', 'Armarix', 'admin@armarix.test', '<<PEGAR_AQUI_HASH_BCRYPT>>');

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
  activo        TINYINT(1)   NOT NULL DEFAULT 1,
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
  ubicacion     VARCHAR(60)  NULL,
  PRIMARY KEY (id),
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

CREATE TABLE envios (
  id                     INT UNSIGNED NOT NULL AUTO_INCREMENT,
  guia_rastreo           VARCHAR(40)  NOT NULL,
  destinatario           VARCHAR(150) NOT NULL,
  telefono               VARCHAR(30)  NULL,
  direccion_destino      VARCHAR(255) NOT NULL,
  estado                 ENUM('En_Preparacion','Recolectado','En_Ruta','Entregado','Devuelto')
                         NOT NULL DEFAULT 'En_Preparacion',
  fecha_estimada_entrega DATETIME     NULL,
  fecha_entrega          DATETIME     NULL,
  created_at             TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at             TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
                         ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_envios_guia (guia_rastreo)
) ENGINE=InnoDB;

DELIMITER $$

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

DELIMITER ;
