const fs = require('fs');
const path = require('path');
const { getCommonCSS, getCommonJS } = require('./generate_guides');

const theme = {
  primary: '#0284c7', // Sky / Ocean Blue
  primaryDark: '#0369a1',
  primaryLight: '#38bdf8',
  secondary: '#0f172a',
  heroGradient: '#0f172a 0%, #0369a1 50%, #0284c7 100%'
};

const htmlContent = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Guía Técnica de Implementación: Capa de Datos (Data Service) | Armarix</title>
  <style>
    ${getCommonCSS(theme)}
  </style>
</head>
<body>

  <!-- Top Navigation Bar -->
  <header class="topbar">
    <div class="brand">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
      </svg>
      <span>Armarix / Data Layer</span>
      <span class="badge">Puerto 8080</span>
    </div>
    <div class="nav-links">
      <a href="guia_business.html">Ir a Capa Business &rarr;</a>
      <a href="#arquitectura">Arquitectura</a>
      <a href="#fases">Fases & TodoList</a>
      <a href="#endpoints">Endpoints</a>
      <a href="#rubrica">Rúbrica UCR</a>
    </div>
  </header>

  <div class="container">

    <!-- Hero Header -->
    <section class="hero">
      <div class="hero-meta">
        <span class="pill">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 7h-7L10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2z"></path></svg>
          Microservicio: Data/
        </span>
        <span class="pill">Stack: PHP 8.2+ / Slim 4 / Eloquent ORM / PDO / MySQL 9.7</span>
        <span class="pill">Contenedor: web_datos (webdatos)</span>
        <span class="pill">Dominio: Control de Inventarios, Ventas y Envíos (Tienda de Ropa)</span>
      </div>

      <h1>Guía Técnica & Roadmap: Capa de Datos (Data Service)</h1>
      <p>
        Esta guía interactiva contiene las directrices de arquitectura, modelado relacional y persistencia para el sistema
        <strong>Armarix</strong>. La capa de datos es responsable exclusiva del acceso atómico a MySQL, orquestación de
        Stored Procedures para control de stock en ropa, consultas optimizadas con Eloquent ORM y servicio REST interno.
      </p>

      <!-- Global Progress Dashboard -->
      <div class="progress-dashboard">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span style="font-weight:700; font-size:0.95rem; text-transform:uppercase; letter-spacing:0.05em;">Progreso de Implementación</span>
          <span id="statPercent" style="font-weight:800; font-size:1.1rem; color:#34d399;">0%</span>
        </div>
        <div class="progress-bar-container">
          <div id="globalProgressBar" class="progress-bar-fill"></div>
        </div>
        <div class="progress-stats">
          <div class="stat-item">
            <div id="statTotal" class="stat-num">0</div>
            <div class="stat-label">Total Tareas</div>
          </div>
          <div class="stat-item">
            <div id="statCompleted" class="stat-num" style="color:#34d399;">0</div>
            <div class="stat-label">Completadas</div>
          </div>
          <div class="stat-item">
            <div id="statPending" class="stat-num" style="color:#fbbf24;">0</div>
            <div class="stat-label">Pendientes</div>
          </div>
          <div class="stat-item">
            <div class="stat-num">10% + 20%</div>
            <div class="stat-label">Ponderación Rúbrica</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Interactive Toolbar -->
    <div class="toolbar">
      <div class="search-box">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input type="text" id="taskSearch" placeholder="Buscar tarea, archivo, concepto (ej. PDO, Eloquent, SKU, Stored Procedure)...">
      </div>
      <div class="filter-tabs">
        <button class="filter-btn active" data-filter="all">Todas</button>
        <button class="filter-btn" data-filter="pending">Pendientes</button>
        <button class="filter-btn" data-filter="completed">Completadas</button>
      </div>
      <div class="btn-group">
        <button id="exportBtn" class="btn btn-secondary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
          Exportar JSON
        </button>
        <button id="printBtn" class="btn btn-secondary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
          Imprimir / PDF
        </button>
        <button id="resetBtn" class="btn btn-danger">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
          Reiniciar
        </button>
      </div>
    </div>

    <!-- Section 1: Arquitectura y Propósito -->
    <section id="arquitectura" class="section-card">
      <h2 class="section-title">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
        1. Rol Arquitectónico de la Capa de Datos en Armarix
      </h2>
      <p style="margin-bottom:16px;">
        La capa <strong>Data</strong> representa el nivel de persistencia desacoplado de la solución.
        En una arquitectura multicapa distribuida y contenerizada como la exigida por la Universidad de Costa Rica (UCR),
        la capa de datos <strong>nunca debe exponerse directamente al cliente web ni a la aplicación móvil</strong>.
        Solo atiende peticiones REST originadas por el microservicio <code>Business</code> (web_negocio:9090) a través de la red interna de Docker.
      </p>

      <div class="alert alert-info">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
        <div>
          <strong>Regla de Aislamiento y Seguridad:</strong>
          La capa de Datos <em>no valida tokens JWT ni maneja sesiones</em>; su único compromiso es la integridad referencial,
          la ejecución de Stored Procedures atómicos (como el descuento de inventario por talla y color en ventas) y la respuesta JSON estandarizada.
        </div>
      </div>

      <h3 style="margin:24px 0 12px 0; font-size:1.15rem;">Organización Recomendada del Directorio <code>Data/</code></h3>
      <div class="code-wrapper">
        <div class="code-header">
          <span>Estructura de Directorios - Microservicio Data</span>
          <button class="copy-btn">Copiar</button>
        </div>
        <pre>Data/
├── Dockerfile                  # Imagen PHP 8.2-apache con extensiones pdo, pdo_mysql y mod_rewrite
├── composer.json               # Dependencias: slim, php-di, phpdotenv, illuminate/database
├── public/
│   └── index.php               # Front Controller y punto de arranque del servidor Apache
└── src/
    ├── app/
    │   ├── App.php             # Configuración de Slim 4, DI Container y Middleware de errores JSON
    │   ├── conexion.php        # Instancia PDO Singleton/Factory para Stored Procedures
    │   ├── config.php          # Lectura de variables de entorno y secretos Docker (/run/secrets/db_password)
    │   ├── eloquent.php        # Inicialización de Capsule Eloquent ORM
    │   └── routes.php          # Definición de endpoints REST internos
    ├── controllers/            # Controladores que interactúan con Eloquent y PDO
    │   ├── Auth.php            # Búsqueda de credenciales y roles para la capa de negocio
    │   ├── PrendaController.php   # Catálogo maestro de ropa, precios, géneros y categorías
    │   ├── InventarioController.php # Variantes de prendas (SKU, talla, color, stock actual/mínimo)
    │   ├── VentaController.php    # Ejecución de Stored Procedure de venta y consulta histórica
    │   ├── EnvioController.php    # Registro de tracking y actualización de coordenadas GPS
    │   └── ReportesController.php # Ejecución de Stored Procedures de métricas y reportes
    └── Models/                 # Clases Model de Eloquent (mapeo ORM)
        ├── User.php            # Modelo para tabla 'usuarios'
        ├── CategoriaModel.php  # Modelo para tabla 'categorias'
        ├── PrendaModel.php     # Modelo para tabla 'prendas'
        ├── InventarioModel.php # Modelo para tabla 'inventario_variantes'
        ├── VentaModel.php      # Modelo para tabla 'ventas'
        ├── DetalleVentaModel.php # Modelo para tabla 'detalle_ventas'
        └── EnvioModel.php      # Modelo para tabla 'envios'</pre>
      </div>
    </section>

    <!-- Section 2: Fases de Desarrollo con TodoList Interactivo -->
    <section id="fases">
      <h2 class="section-title">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>
        2. Plan de Acción por Fases & Lista de Tareas (TodoList)
      </h2>

      <!-- FASE 1 -->
      <div class="phase-card">
        <div class="phase-header">
          <div class="phase-title-group">
            <div class="phase-number">1</div>
            <div>
              <h3>Fase 1: Infraestructura, Dependencias y Variables de Entorno</h3>
              <p>Configuración del contenedor Docker, dependencias Composer y secretos</p>
            </div>
          </div>
          <div class="phase-progress-mini">
            <div class="mini-bar"><div class="mini-fill"></div></div>
            <div class="mini-text">0/4 (0%)</div>
          </div>
        </div>

        <div class="task-list">
          <!-- Task 1.1 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t1-1">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">1.1 Definir dependencias en <code>Data/composer.json</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/composer.json</span>
                  <span class="tag tag-rubric">Docker & Entorno</span>
                </div>
              </div>
              <p class="task-desc">
                Configurar las dependencias esenciales para Slim 4, contenedor PHP-DI, dotenv y Eloquent ORM.
                Asegurar que el autoloading mapee el namespace <code>"App\\\\": "src/"</code>.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>Data/composer.json</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>{
    "name": "armarix/data-service",
    "description": "Microservicio de Persistencia y Datos para Armarix PYMES",
    "require": {
        "slim/slim": "^4.15",
        "slim/psr7": "^1.8",
        "php-di/php-di": "^7.1",
        "vlucas/phpdotenv": "^5.6",
        "illuminate/database": "^12.0"
    },
    "autoload": {
        "psr-4": {
            "App\\\\": "src/"
        }
    }
}</pre>
              </div>
            </div>
          </div>

          <!-- Task 1.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t1-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">1.2 Configurar el Dockerfile de la Capa de Datos</span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/Dockerfile</span>
                  <span class="tag tag-rubric">Dockerización 10%</span>
                </div>
              </div>
              <p class="task-desc">
                Crear el <code>Dockerfile</code> basado en <code>php:8.2-apache</code>. Debe habilitar <code>mod_rewrite</code>,
                instalar las extensiones <code>pdo</code> y <code>pdo_mysql</code>, e instalar Composer para resolver dependencias.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>Data/Dockerfile</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>FROM php:8.2-apache

# Habilitar mod_rewrite para Slim Framework
RUN a2enmod rewrite

# Instalar dependencias del sistema y extensiones PDO MySQL
RUN apt-get update && apt-get install -y \\
    git \\
    unzip \\
    libzip-dev \\
    && docker-php-ext-install pdo pdo_mysql

# Instalar Composer globalmente
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Configurar Apache VirtualHost para apuntar a /public
ENV APACHE_DOCUMENT_ROOT /var/www/html/public
RUN sed -ri -e 's!/var/www/html!\${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/000-default.conf
RUN sed -ri -e 's!/var/www/!\${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/apache2.conf

WORKDIR /var/www/html

EXPOSE 80</pre>
              </div>
            </div>
          </div>

          <!-- Task 1.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t1-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">1.3 Integración de Secretos Docker y Variables de Conexión</span>
                <div class="task-tags">
                  <span class="tag tag-file">docker-compose.yml / db_password.txt</span>
                  <span class="tag tag-critical">Seguridad</span>
                </div>
              </div>
              <p class="task-desc">
                Verificar que <code>docker-compose.yml</code> monte el secreto <code>db_password</code> en <code>/run/secrets/db_password</code>
                y monte el volumen de desarrollo en <code>/var/www/html/src</code> y <code>/var/www/html/public</code>.
              </p>
            </div>
          </div>

          <!-- Task 1.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t1-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">1.4 Crear Front Controller <code>Data/public/index.php</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/public/index.php</span>
                </div>
              </div>
              <p class="task-desc">
                Crear el archivo <code>public/index.php</code> que sirva como puerta de entrada al framework Slim 4
                requiriendo <code>src/app/App.php</code>.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>Data/public/index.php</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>&lt;?php
declare(strict_types=1);

require_once __DIR__ . '/../src/app/App.php';</pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- FASE 2 -->
      <div class="phase-card">
        <div class="phase-header">
          <div class="phase-title-group">
            <div class="phase-number">2</div>
            <div>
              <h3>Fase 2: Modelo Relacional MySQL, Tablas y Stored Procedures</h3>
              <p>Diseño DDL en <code>db_dump/scripts.sql</code> para tienda de ropa PYMES con transacciones atómicas</p>
            </div>
          </div>
          <div class="phase-progress-mini">
            <div class="mini-bar"><div class="mini-fill"></div></div>
            <div class="mini-text">0/5 (0%)</div>
          </div>
        </div>

        <div class="task-list">
          <!-- Task 2.1 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t2-1">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">2.1 Crear Tablas Maestras y de Seguridad</span>
                <div class="task-tags">
                  <span class="tag tag-file">db_dump/scripts.sql</span>
                  <span class="tag tag-rubric">Persistencia BD 10%</span>
                </div>
              </div>
              <p class="task-desc">
                Definir las tablas <code>roles</code> y <code>usuarios</code> con integridad referencial, estados booleanos y
                almacenamiento de contraseñas con hash bcrypt.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>db_dump/scripts.sql (Fragmento Roles y Usuarios)</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>CREATE DATABASE IF NOT EXISTS citas_medicas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE citas_medicas;

CREATE TABLE IF NOT EXISTS roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    descripcion VARCHAR(150) NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    rol_id INT NOT NULL,
    nombre VARCHAR(80) NOT NULL,
    apellido VARCHAR(80) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    telefono VARCHAR(25) NULL,
    activo TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_usuarios_roles FOREIGN KEY (rol_id) REFERENCES roles(id) ON DELETE RESTRICT
) ENGINE=InnoDB;</pre>
              </div>
            </div>
          </div>

          <!-- Task 2.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t2-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">2.2 Tablas de Catálogo de Ropa e Inventario por Variante</span>
                <div class="task-tags">
                  <span class="tag tag-file">db_dump/scripts.sql</span>
                  <span class="tag tag-critical">Dominio Armarix</span>
                </div>
              </div>
              <p class="task-desc">
                Crear tablas <code>categorias</code>, <code>prendas</code> y <code>inventario_variantes</code>.
                Cada prenda tiene variantes por talla (XS, S, M, L, XL, etc.) y color, con SKU único y código de barras para escaneo con la cámara del teléfono móvil.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>db_dump/scripts.sql (Prendas e Inventario)</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>CREATE TABLE IF NOT EXISTS categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(60) NOT NULL UNIQUE,
    descripcion TEXT NULL,
    activo TINYINT(1) DEFAULT 1
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS prendas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    categoria_id INT NOT NULL,
    codigo_estilo VARCHAR(30) NOT NULL UNIQUE,
    nombre VARCHAR(120) NOT NULL,
    descripcion TEXT NULL,
    marca VARCHAR(60) NOT NULL,
    genero ENUM('Hombre', 'Mujer', 'Unisex', 'Infantil') DEFAULT 'Unisex',
    precio_costo DECIMAL(10,2) NOT NULL,
    precio_venta DECIMAL(10,2) NOT NULL,
    imagen_url VARCHAR(255) NULL,
    activo TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_prendas_categoria FOREIGN KEY (categoria_id) REFERENCES categorias(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS inventario_variantes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    prenda_id INT NOT NULL,
    sku VARCHAR(50) NOT NULL UNIQUE,
    codigo_barras VARCHAR(50) NOT NULL UNIQUE,
    talla VARCHAR(10) NOT NULL,
    color VARCHAR(40) NOT NULL,
    stock_actual INT NOT NULL DEFAULT 0,
    stock_minimo INT NOT NULL DEFAULT 5,
    ubicacion_almacen VARCHAR(50) NULL,
    CONSTRAINT fk_inventario_prenda FOREIGN KEY (prenda_id) REFERENCES prendas(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE INDEX idx_inventario_sku ON inventario_variantes(sku);
CREATE INDEX idx_inventario_barcode ON inventario_variantes(codigo_barras);</pre>
              </div>
            </div>
          </div>

          <!-- Task 2.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t2-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">2.3 Tablas de Clientes, Ventas y Envíos (Tracking GPS)</span>
                <div class="task-tags">
                  <span class="tag tag-file">db_dump/scripts.sql</span>
                  <span class="tag tag-rubric">Mobile Hardware & Envíos</span>
                </div>
              </div>
              <p class="task-desc">
                Crear tablas <code>clientes</code>, <code>ventas</code>, <code>detalle_ventas</code> y <code>envios</code>.
                La tabla de envíos almacena coordenadas GPS (latitud y longitud) para soportar la geolocalización desde la aplicación móvil.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>db_dump/scripts.sql (Ventas y Envíos)</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>CREATE TABLE IF NOT EXISTS clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    identificacion VARCHAR(30) NOT NULL UNIQUE,
    nombre_completo VARCHAR(120) NOT NULL,
    email VARCHAR(120) NULL,
    telefono VARCHAR(25) NOT NULL,
    direccion_habitual TEXT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS ventas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    folio_factura VARCHAR(40) NOT NULL UNIQUE,
    cliente_id INT NOT NULL,
    usuario_id INT NOT NULL,
    fecha_venta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    subtotal DECIMAL(10,2) NOT NULL,
    impuesto_iva DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    metodo_pago ENUM('Efectivo', 'Tarjeta', 'SINPE_Movil', 'Transferencia') NOT NULL,
    estado ENUM('Pendiente', 'Pagada', 'Cancelada') DEFAULT 'Pagada',
    CONSTRAINT fk_ventas_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    CONSTRAINT fk_ventas_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS detalle_ventas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    venta_id INT NOT NULL,
    inventario_id INT NOT NULL,
    cantidad INT NOT NULL,
    precio_unitario DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    CONSTRAINT fk_detalles_venta FOREIGN KEY (venta_id) REFERENCES ventas(id) ON DELETE CASCADE,
    CONSTRAINT fk_detalles_inventario FOREIGN KEY (inventario_id) REFERENCES inventario_variantes(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS envios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    venta_id INT NOT NULL UNIQUE,
    repartidor_id INT NULL,
    guia_seguimiento VARCHAR(50) NOT NULL UNIQUE,
    direccion_destino TEXT NOT NULL,
    ciudad VARCHAR(60) NOT NULL,
    latitud_gps DECIMAL(10,8) NULL,
    longitud_gps DECIMAL(11,8) NULL,
    empresa_transporte VARCHAR(60) DEFAULT 'Mensajería Armarix',
    estado ENUM('En_Preparacion', 'Recolectado', 'En_Ruta', 'Entregado', 'Devuelto') DEFAULT 'En_Preparacion',
    fecha_despacho DATETIME NULL,
    fecha_entrega DATETIME NULL,
    observaciones TEXT NULL,
    CONSTRAINT fk_envios_venta FOREIGN KEY (venta_id) REFERENCES ventas(id),
    CONSTRAINT fk_envios_repartidor FOREIGN KEY (repartidor_id) REFERENCES usuarios(id)
) ENGINE=InnoDB;</pre>
              </div>
            </div>
          </div>

          <!-- Task 2.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t2-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">2.4 Stored Procedure Atómico: <code>sp_descontar_stock_venta</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">db_dump/scripts.sql</span>
                  <span class="tag tag-critical">Stored Procedure Obligatorio</span>
                </div>
              </div>
              <p class="task-desc">
                Crear procedimiento almacenado con control transaccional que valida disponibilidad de stock antes de descontar.
                Si el stock disponible de la talla es menor a la cantidad solicitada, realiza <code>ROLLBACK</code> y retorna error para evitar stock negativo.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>db_dump/scripts.sql (Stored Procedure)</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>DELIMITER $$

CREATE PROCEDURE sp_descontar_stock_venta(
    IN p_inventario_id INT,
    IN p_cantidad INT,
    OUT p_codigo_resultado INT,
    OUT p_mensaje VARCHAR(100)
)
BEGIN
    DECLARE v_stock_actual INT;
    
    START TRANSACTION;
    
    -- Consultar con bloqueo de fila (FOR UPDATE) para prevenir race conditions
    SELECT stock_actual INTO v_stock_actual
    FROM inventario_variantes
    WHERE id = p_inventario_id
    FOR UPDATE;
    
    IF v_stock_actual IS NULL THEN
        SET p_codigo_resultado = 404;
        SET p_mensaje = 'Variante de prenda no encontrada.';
        ROLLBACK;
    ELSEIF v_stock_actual &lt; p_cantidad THEN
        SET p_codigo_resultado = 400;
        SET p_mensaje = CONCAT('Stock insuficiente. Disponible: ', v_stock_actual);
        ROLLBACK;
    ELSE
        UPDATE inventario_variantes
        SET stock_actual = stock_actual - p_cantidad
        WHERE id = p_inventario_id;
        
        SET p_codigo_resultado = 200;
        SET p_mensaje = 'Stock descontado satisfactoriamente.';
        COMMIT;
    END IF;
END $$

DELIMITER ;</pre>
              </div>
            </div>
          </div>

          <!-- Task 2.5 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t2-5">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">2.5 Stored Procedures para los 4 Reportes Obligatorios</span>
                <div class="task-tags">
                  <span class="tag tag-file">db_dump/scripts.sql</span>
                  <span class="tag tag-rubric">Módulo de Reportes UCR</span>
                </div>
              </div>
              <p class="task-desc">
                Implementar los procedimientos para alimentar las métricas interactivas requeridas en la rúbrica:
                <br>1. <code>sp_reporte_stock_critico</code>: Variantes con stock &le; stock_minimo.
                <br>2. <code>sp_reporte_ventas_periodo</code>: Agrupación por fechas y categorías de ropa.
                <br>3. <code>sp_reporte_rendimiento_envios</code>: Tiempos de entrega y porcentaje a tiempo vs demorados.
                <br>4. <code>sp_reporte_top_prendas</code>: Las 10 prendas y tallas más vendidas con ingresos generados.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- FASE 3 -->
      <div class="phase-card">
        <div class="phase-header">
          <div class="phase-title-group">
            <div class="phase-number">3</div>
            <div>
              <h3>Fase 3: Bootstrap de Slim 4 y Conexiones Duales (PDO + Eloquent)</h3>
              <p>Configuración del núcleo de la aplicación, DI Container y persistencia en <code>src/app/</code></p>
            </div>
          </div>
          <div class="phase-progress-mini">
            <div class="mini-bar"><div class="mini-fill"></div></div>
            <div class="mini-text">0/5 (0%)</div>
          </div>
        </div>

        <div class="task-list">
          <!-- Task 3.1 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t3-1">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">3.1 Configuración de Entorno y Secretos en <code>src/app/config.php</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/src/app/config.php</span>
                </div>
              </div>
              <p class="task-desc">
                Cargar variables de entorno con <code>vlucas/phpdotenv</code> y leer la contraseña de MySQL desde
                el secreto Docker montado en <code>/run/secrets/db_password</code>.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>Data/src/app/config.php</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>&lt;?php

$secretPath = $_ENV['DB_PASSWORD_FILE'] ?? '/run/secrets/db_password';
$dbPassword = file_exists($secretPath) ? trim(file_get_contents($secretPath)) : ($_ENV['DB_PASSWORD'] ?? 'root');

$container->set('db_settings', function() use ($dbPassword) {
    return [
        'driver'    => 'mysql',
        'host'      => $_ENV['DB_HOST'] ?? 'db',
        'database'  => $_ENV['DB_NAME'] ?? 'citas_medicas',
        'username'  => $_ENV['DB_USER'] ?? 'root',
        'password'  => $dbPassword,
        'charset'   => 'utf8mb4',
        'collation' => 'utf8mb4_unicode_ci',
        'prefix'    => '',
    ];
});</pre>
              </div>
            </div>
          </div>

          <!-- Task 3.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t3-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">3.2 Conector PDO para Stored Procedures en <code>src/app/conexion.php</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/src/app/conexion.php</span>
                  <span class="tag tag-critical">PDO Puro</span>
                </div>
              </div>
              <p class="task-desc">
                Registrar en el contenedor DI una instancia PDO con manejo estricto de excepciones (<code>ERRMODE_EXCEPTION</code>)
                y emulación de prepares desactivada (<code>ATTR_EMULATE_PREPARES => false</code>) para ejecutar procedimientos almacenados de forma segura.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>Data/src/app/conexion.php</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>&lt;?php

use DI\Container;

$container->set('base_datos', function (Container $c) {
    $conf = $c->get('db_settings');
    $dsn = "mysql:host=" . $conf['host'] . ";dbname=" . $conf['database'] . ";charset=" . $conf['charset'];
    
    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ];
    
    return new PDO($dsn, $conf['username'], $conf['password'], $options);
});</pre>
              </div>
            </div>
          </div>

          <!-- Task 3.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t3-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">3.3 Inicializar Eloquent ORM en <code>src/app/eloquent.php</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/src/app/eloquent.php</span>
                  <span class="tag tag-rubric">ORM Eloquent</span>
                </div>
              </div>
              <p class="task-desc">
                Configurar <code>Illuminate\\Database\\Capsule\\Manager</code> con los ajustes del contenedor y llamar a
                <code>$capsule->bootEloquent()</code> para habilitar el uso estático de modelos ORM.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>Data/src/app/eloquent.php</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>&lt;?php

use Illuminate\\Database\\Capsule\\Manager as Capsule;
use DI\Container;

$container->set('eloquent', function (Container $c) {
    $capsule = new Capsule;
    $capsule->addConnection($c->get('db_settings'));
    $capsule->setAsGlobal();
    $capsule->bootEloquent();
    return $capsule;
});

// Forzar arranque inmediato de Capsule
$container->get('eloquent');</pre>
              </div>
            </div>
          </div>

          <!-- Task 3.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t3-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">3.4 Configurar Middleware y Errores en <code>src/app/App.php</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/src/app/App.php</span>
                  <span class="tag tag-rubric">Manejo HTTP y Excepciones</span>
                </div>
              </div>
              <p class="task-desc">
                Inicializar Slim 4 mediante <code>AppFactory::setContainer($container)</code>, agregar
                <code>RoutingMiddleware</code>, <code>BodyParsingMiddleware</code> y manejadores centralizados en JSON
                para errores 404 (Not Found) y 405 (Method Not Allowed).
              </p>
            </div>
          </div>

          <!-- Task 3.5 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t3-5">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">3.5 Mapear Rutas Internas en <code>src/app/routes.php</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/src/app/routes.php</span>
                </div>
              </div>
              <p class="task-desc">
                Vincular cada verbo HTTP y URL a su controlador correspondiente (ej. <code>$app->get('/prendas', [PrendaController::class, 'listar'])</code>).
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- FASE 4 -->
      <div class="phase-card">
        <div class="phase-header">
          <div class="phase-title-group">
            <div class="phase-number">4</div>
            <div>
              <h3>Fase 4: Modelos Eloquent y Relaciones de Dominio (Ropa & Envíos)</h3>
              <p>Clases en <code>src/Models/</code> con relaciones <code>hasMany</code> y <code>belongsTo</code></p>
            </div>
          </div>
          <div class="phase-progress-mini">
            <div class="mini-bar"><div class="mini-fill"></div></div>
            <div class="mini-text">0/6 (0%)</div>
          </div>
        </div>

        <div class="task-list">
          <!-- Task 4.1 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t4-1">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.1 Modelo <code>User.php</code></span>
                <div class="task-tags"><span class="tag tag-file">Data/src/Models/User.php</span></div>
              </div>
              <p class="task-desc">
                Tabla <code>usuarios</code>. Ocultar el atributo sensible <code>$hidden = ['password_hash']</code> en serialización JSON.
              </p>
            </div>
          </div>

          <!-- Task 4.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t4-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.2 Modelo <code>CategoriaModel.php</code></span>
                <div class="task-tags"><span class="tag tag-file">Data/src/Models/CategoriaModel.php</span></div>
              </div>
              <p class="task-desc">
                Tabla <code>categorias</code>. Relación <code>hasMany(PrendaModel::class, 'categoria_id')</code>.
              </p>
            </div>
          </div>

          <!-- Task 4.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t4-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.3 Modelo <code>PrendaModel.php</code></span>
                <div class="task-tags"><span class="tag tag-file">Data/src/Models/PrendaModel.php</span></div>
              </div>
              <p class="task-desc">
                Tabla <code>prendas</code>. Relaciones <code>belongsTo(CategoriaModel::class)</code> y <code>hasMany(InventarioModel::class, 'prenda_id')</code>.
              </p>
            </div>
          </div>

          <!-- Task 4.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t4-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.4 Modelo <code>InventarioModel.php</code></span>
                <div class="task-tags"><span class="tag tag-file">Data/src/Models/InventarioModel.php</span></div>
              </div>
              <p class="task-desc">
                Tabla <code>inventario_variantes</code>. Control de variantes por talla y color con SKU y código de barras.
              </p>
            </div>
          </div>

          <!-- Task 4.5 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t4-5">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.5 Modelos <code>VentaModel.php</code> y <code>DetalleVentaModel.php</code></span>
                <div class="task-tags"><span class="tag tag-file">Data/src/Models/VentaModel.php</span></div>
              </div>
              <p class="task-desc">
                Mapeo de cabecera y líneas de facturación. Relación <code>hasMany(DetalleVentaModel::class, 'venta_id')</code>.
              </p>
            </div>
          </div>

          <!-- Task 4.6 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t4-6">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.6 Modelo <code>EnvioModel.php</code></span>
                <div class="task-tags"><span class="tag tag-file">Data/src/Models/EnvioModel.php</span></div>
              </div>
              <p class="task-desc">
                Tabla <code>envios</code> con atributos <code>latitud_gps</code> y <code>longitud_gps</code> para georreferenciación móvil.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- FASE 5 -->
      <div class="phase-card">
        <div class="phase-header">
          <div class="phase-title-group">
            <div class="phase-number">5</div>
            <div>
              <h3>Fase 5: Controladores de Persistencia y Operaciones CRUD</h3>
              <p>Endpoints internos en <code>src/controllers/</code> con paginación y llamadas a Stored Procedures</p>
            </div>
          </div>
          <div class="phase-progress-mini">
            <div class="mini-bar"><div class="mini-fill"></div></div>
            <div class="mini-text">0/6 (0%)</div>
          </div>
        </div>

        <div class="task-list">
          <!-- Task 5.1 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t5-1">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.1 Controlador <code>Auth.php</code> (Búsqueda interna de credenciales)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/controllers/Auth.php</span></div>
              </div>
              <p class="task-desc">
                Método <code>obtenerPorEmail($email)</code> que retorna el usuario activo, su rol y su hash de contraseña
                para que el microservicio de negocio pueda ejecutar <code>password_verify()</code>.
              </p>
            </div>
          </div>

          <!-- Task 5.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t5-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.2 Controlador <code>PrendaController.php</code> (CRUD con Paginación)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/src/controllers/PrendaController.php</span>
                  <span class="tag tag-rubric">CRUD y Paginación 20%</span>
                </div>
              </div>
              <p class="task-desc">
                Implementar GET con soporte para <code>offset</code> y <code>limit</code> (ej. <code>/prendas/filter/{offset}/{limit}</code>),
                filtro por categoría o género, y métodos POST, PUT y DELETE (baja lógica <code>activo = 0</code>).
              </p>
            </div>
          </div>

          <!-- Task 5.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t5-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.3 Controlador <code>InventarioController.php</code> (Búsqueda por Barcode/SKU)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/controllers/InventarioController.php</span></div>
              </div>
              <p class="task-desc">
                Endpoint para escaneo rápido desde la app móvil (<code>GET /inventario/barcode/{codigo}</code>)
                que devuelve inmediatamente la prenda, talla, color y existencias disponibles.
              </p>
            </div>
          </div>

          <!-- Task 5.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t5-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.4 Controlador <code>VentaController.php</code> (Invocación de Stored Procedure)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/src/controllers/VentaController.php</span>
                  <span class="tag tag-critical">Ejecución PDO CALL</span>
                </div>
              </div>
              <p class="task-desc">
                Ejecución mediante PDO de <code>CALL sp_descontar_stock_venta(:id, :cant, @res, @msg)</code>
                e inserción en <code>ventas</code> y <code>detalle_ventas</code> con transacción garantizada.
              </p>
            </div>
          </div>

          <!-- Task 5.5 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t5-5">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.5 Controlador <code>EnvioController.php</code> (Actualización GPS y Tracking)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/controllers/EnvioController.php</span></div>
              </div>
              <p class="task-desc">
                Endpoints para asignar chofer, cambiar estado del despacho y registrar latitud/longitud en tiempo real.
              </p>
            </div>
          </div>

          <!-- Task 5.6 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t5-6">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.6 Controlador <code>ReportesController.php</code> (Consultas Analíticas)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/controllers/ReportesController.php</span></div>
              </div>
              <p class="task-desc">
                Ejecutar los 4 procedimientos de reportes y devolver datos estructurados para los gráficos del frontend.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- FASE 6 -->
      <div class="phase-card">
        <div class="phase-header">
          <div class="phase-title-group">
            <div class="phase-number">6</div>
            <div>
              <h3>Fase 6: Dockerización, Despliegue y Verificación de Criterios UCR</h3>
              <p>Pruebas de contenedor, persistencia de volúmenes y endpoints con curl / Postman</p>
            </div>
          </div>
          <div class="phase-progress-mini">
            <div class="mini-bar"><div class="mini-fill"></div></div>
            <div class="mini-text">0/4 (0%)</div>
          </div>
        </div>

        <div class="task-list">
          <!-- Task 6.1 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t6-1">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">6.1 Levantar y Verificar Contenedores <code>db</code> y <code>webdatos</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">docker-compose.yml</span>
                  <span class="tag tag-rubric">Docker Compose</span>
                </div>
              </div>
              <p class="task-desc">
                Ejecutar <code>docker compose up -d db webdatos</code> y verificar con <code>docker compose logs -f webdatos</code>
                que Apache y PHP arranquen sin advertencias ni errores de conexión a la base de datos.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>Comandos de Verificación Docker</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre># Levantar base de datos y microservicio Data
docker compose up -d --build db webdatos

# Verificar estado de los contenedores
docker compose ps

# Comprobar inicialización de scripts.sql en MySQL
docker compose logs db | grep "ready for connections"</pre>
              </div>
            </div>
          </div>

          <!-- Task 6.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t6-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">6.2 Comprobar Persistencia de Datos en Volúmenes</span>
                <div class="task-tags"><span class="tag tag-rubric">Persistencia 10%</span></div>
              </div>
              <p class="task-desc">
                Verificar que al reiniciar el contenedor con <code>docker compose down</code> y <code>docker compose up -d</code>,
                los registros insertados permanezcan intactos gracias al volumen montado en <code>./mysql:/var/lib/mysql</code>.
              </p>
            </div>
          </div>

          <!-- Task 6.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t6-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">6.3 Batería de Pruebas de Endpoints con curl / Postman (Puerto 8080)</span>
                <div class="task-tags"><span class="tag tag-rubric">API REST 20%</span></div>
              </div>
              <p class="task-desc">
                Validar respuestas con códigos 200 (OK), 201 (Created), 404 (Not Found) y 405 (Method Not Allowed)
                con cabecera <code>Content-Type: application/json; charset=utf-8</code>.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>Pruebas Rápidas con curl</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre># 1. Probar listado de prendas con paginación
curl -i http://localhost:8080/prendas/filter/0/10

# 2. Probar búsqueda de variante por código de barras
curl -i http://localhost:8080/inventario/barcode/CAM-AZU-M-001

# 3. Probar respuesta 404 estandarizada en JSON
curl -i http://localhost:8080/ruta-inexistente</pre>
              </div>
            </div>
          </div>

          <!-- Task 6.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t6-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">6.4 Auditoría contra Rúbrica UCR IF0009</span>
                <div class="task-tags"><span class="tag tag-critical">Evaluación 30%</span></div>
              </div>
              <p class="task-desc">
                Verificar el cumplimiento total del rubro de <strong>Diseño y Persistencia de BD (10%)</strong> y
                la mitad del rubro de <strong>API REST / Back-end (20%)</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Matriz de Endpoints Internos -->
    <section id="endpoints" class="section-card">
      <h2 class="section-title">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
        3. Matriz de Endpoints Internos de Data (Puerto 8080)
      </h2>
      <p style="color:var(--text-muted); margin-bottom:16px;">
        Estos endpoints son consumidos exclusivamente por el microservicio <code>Business</code> a través de GuzzleHttp:
      </p>

      <table class="styled-table">
        <thead>
          <tr>
            <th>Método</th>
            <th>Ruta Interna</th>
            <th>Descripción del Recurso</th>
            <th>Códigos HTTP</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/usuarios/email/{email}</code></td>
            <td>Obtiene datos de usuario, rol y password_hash para autenticación</td>
            <td><code>200, 404</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/prendas/filter/{offset}/{limit}</code></td>
            <td>Lista catálogo de prendas con soporte para paginación y filtros</td>
            <td><code>200</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/prendas/{id}</code></td>
            <td>Obtiene prenda por ID con todas sus variantes de tallas y colores</td>
            <td><code>200, 404</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-post">POST</span></td>
            <td><code>/prendas</code></td>
            <td>Crea una nueva prenda y sus variantes iniciales de stock</td>
            <td><code>201, 500</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-put">PUT</span></td>
            <td><code>/prendas/{id}</code></td>
            <td>Actualiza datos generales de una prenda existente</td>
            <td><code>200, 404</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-delete">DELETE</span></td>
            <td><code>/prendas/{id}</code></td>
            <td>Baja lógica de una prenda (establece activo = 0)</td>
            <td><code>200, 404</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/inventario/barcode/{codigo}</code></td>
            <td>Búsqueda de variante por código de barras para escáner móvil</td>
            <td><code>200, 404</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-post">POST</span></td>
            <td><code>/ventas/procesar</code></td>
            <td>Ejecuta Stored Procedure <code>sp_descontar_stock_venta</code> y registra venta</td>
            <td><code>201, 400, 500</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/envios/{guia}</code></td>
            <td>Consulta de seguimiento y ubicación geográfica de un paquete</td>
            <td><code>200, 404</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-put">PUT</span></td>
            <td><code>/envios/{id}/gps</code></td>
            <td>Actualiza latitud, longitud y estado del envío reportado desde móvil</td>
            <td><code>200, 404</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/reportes/stock-critico</code></td>
            <td>Retorna variantes con existencias menores o iguales al umbral mínimo</td>
            <td><code>200</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/reportes/top-prendas</code></td>
            <td>Retorna las prendas y tallas con mayor volumen de venta</td>
            <td><code>200</code></td>
          </tr>
        </tbody>
      </table>
    </section>

    <!-- Section 4: Rúbrica UCR -->
    <section id="rubrica" class="section-card">
      <h2 class="section-title">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
        4. Alineación con la Rúbrica Oficial UCR (IF0009)
      </h2>
      <ul style="padding-left:20px; line-height:1.8; color:#334155;">
        <li><strong>Diseño y Persistencia de BD (10%):</strong> Base de datos relacional normalizada, uso de llaves primarias/foráneas, índices en campos de búsqueda frecuente (SKU, código de barras) y procedimientos almacenados (<code>sp_descontar_stock_venta</code>).</li>
        <li><strong>API REST / Back-end (20%):</strong> Arquitectura en capas limpia, uso estricto de verbos HTTP, códigos de estado adecuados y soporte nativo de paginación con <code>offset</code> y <code>limit</code>.</li>
        <li><strong>Dockerización y Despliegue (10%):</strong> Orquestación multicontenedor con <code>docker-compose up -d</code>, aislamiento en red interna y uso de Docker Secrets para la contraseña de MySQL.</li>
      </ul>
    </section>

  </div>

  <!-- Toast Message -->
  <div id="toast" class="toast">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
    <span class="toast-msg">Mensaje</span>
  </div>

  <script>
    ${getCommonJS('armarix_data_progress')}
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, '../docs/guia_data.html'), htmlContent, 'utf8');
console.log('docs/guia_data.html generated successfully.');
