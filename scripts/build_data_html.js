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
  <title>Guía de Implementación: Capa de Datos (Data Service) | Armarix</title>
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
        <span class="pill">Microservicio: Data/</span>
        <span class="pill">Tecnologías: PHP 8.2+ / Slim 4 / Eloquent ORM / PDO / MySQL 9.7</span>
        <span class="pill">Contenedor Docker: web_datos (puerto interno 80 / expuesto 8080)</span>
        <span class="pill">Proyecto: Armarix (Control de Inventarios, Ventas y Envíos - Tienda de Ropa)</span>
      </div>

      <h1>Guía Conceptual y Metodológica: Capa de Datos (Data Service)</h1>
      <p>
        Esta guía de estudio y desarrollo describe con precisión conceptual y técnica qué es cada componente,
        cuál es su responsabilidad y cómo debe ser programado por el estudiante. La capa de datos gestiona
        de manera exclusiva la persistencia relacional, la integridad de las prendas, el stock por talla y color,
        las transacciones atómicas de ventas y la georreferenciación de envíos.
      </p>

      <!-- Global Progress Dashboard -->
      <div class="progress-dashboard">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span style="font-weight:700; font-size:0.95rem; text-transform:uppercase; letter-spacing:0.05em;">Progreso General del Microservicio</span>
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
            <div class="stat-label">Rúbrica UCR (BD + API)</div>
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
        <input type="text" id="taskSearch" placeholder="Buscar por concepto, archivo o responsabilidad (ej. PDO, Eloquent, SKU, Stored Procedure)...">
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
        1. Rol y Principios de la Capa de Datos
      </h2>
      <p style="margin-bottom:14px;">
        En una arquitectura multicapa desacoplada orientada a microservicios, la capa <strong>Data</strong>
        es el único servicio con autorización y capacidad técnica para comunicarse directamente con el motor MySQL.
        No se comunica con el navegador del usuario final ni con el dispositivo móvil: únicamente responde peticiones
        provenientes de la capa de Negocio (<code>Business</code>) a través de la red interna privada de Docker.
      </p>

      <div class="alert alert-info">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
        <div>
          <strong>Principio de Responsabilidad Única:</strong>
          La capa de Datos <em>no valida tokens JWT, no implementa lógica comercial compleja ni calcula precios finales</em>.
          Su cometido es asegurar la integridad referencial, ejecutar consultas optimizadas con Eloquent ORM,
          disparar Stored Procedures atómicos para evitar condiciones de carrera en el stock de ropa, y responder en formato JSON estandarizado.
        </div>
      </div>

      <h3 style="margin:24px 0 12px 0; font-size:1.15rem;">Distribución Modular en el Proyecto</h3>
      <ul class="guide-list">
        <li><strong><code>Data/Dockerfile</code>:</strong> Especifica el entorno de ejecución en Linux con servidor web Apache y extensiones oficiales de PHP para conexión a MySQL.</li>
        <li><strong><code>Data/composer.json</code>:</strong> Declara las bibliotecas requeridas (Slim 4, Eloquent, PHP-DI, Dotenv) y el estándar de autocarga PSR-4.</li>
        <li><strong><code>Data/src/app/</code>:</strong> Contiene el arranque del framework, la configuración de variables y secretos, y las dos conexiones a base de datos (PDO y Eloquent).</li>
        <li><strong><code>Data/src/Models/</code>:</strong> Define las entidades del negocio (usuarios, categorías, prendas, variantes de stock, ventas, detalles y envíos) como modelos orientados a objetos.</li>
        <li><strong><code>Data/src/controllers/</code>:</strong> Implementa los métodos que reciben las peticiones HTTP internas, consultan los modelos o ejecutan Stored Procedures y devuelven respuestas JSON.</li>
        <li><strong><code>db_dump/scripts.sql</code>:</strong> Archivo maestro DDL que inicializa la base de datos MySQL con sus tablas, llaves foráneas, índices, datos iniciales y procedimientos almacenados.</li>
      </ul>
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
              <h3>Fase 1: Infraestructura, Dependencias y Configuración Inicial</h3>
              <p>Entorno de ejecución, paquetes Composer, secretos y front controller</p>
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
                <span class="task-title">1.1 Configurar el Gestor de Dependencias (<code>Data/composer.json</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/composer.json</span>
                  <span class="tag tag-rubric">Arquitectura & Entorno</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Es el manifiesto central de dependencias de PHP. Define qué librerías externas utiliza el microservicio y
                    cómo se resuelven los espacios de nombres bajo el estándar PSR-4.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Indica a Composer que instale el microframework <strong>Slim 4</strong> para el enrutamiento, la implementación
                    PSR-7 de Slim para mensajes HTTP, el contenedor de inyección de dependencias <strong>PHP-DI</strong>,
                    la librería <strong>vlucas/phpdotenv</strong> para cargar variables de entorno y el componente
                    <strong>illuminate/database</strong> para contar con el ORM Eloquent.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Asignar un nombre representativo al paquete del microservicio (por ejemplo, <code>armarix/data-service</code>).</li>
                    <li>Declarar en la sección de dependencias (<code>require</code>) las librerías mencionadas con sus versiones compatibles con PHP 8.2 o superior.</li>
                    <li>Configurar la directiva de autocarga (<code>autoload.psr-4</code>) asociando el prefijo de espacio de nombres <code>App\\</code> al directorio <code>src/</code>.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Al ejecutar la instalación con Composer se debe generar la carpeta <code>vendor/</code> con el archivo <code>autoload.php</code> sin conflictos de versión.
                  </p>
                </div>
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
                <span class="task-title">1.2 Diseñar el Entorno Contenerizado (<code>Data/Dockerfile</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/Dockerfile</span>
                  <span class="tag tag-rubric">Dockerización 10%</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Es la receta de construcción de la imagen Docker para el contenedor del servicio de datos (<code>web_datos</code>).
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Prepara un sistema operativo Linux ligero con servidor Apache y PHP preconfigurados. Habilita la reescritura
                    de URLs de Apache (<code>mod_rewrite</code>) para permitir el enrutamiento frontal de Slim, instala los controladores
                    nativos de base de datos (<code>pdo</code> y <code>pdo_mysql</code>), copia el binario de Composer y reubica
                    el directorio raíz público hacia <code>/public</code>.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Tomar como imagen base una distribución estable oficial de PHP con Apache (por ejemplo, <code>php:8.2-apache</code>).</li>
                    <li>Ejecutar el comando de sistema para habilitar el módulo de reescritura de Apache.</li>
                    <li>Instalar mediante las herramientas de PHP las extensiones requeridas para interactuar con MySQL (PDO y PDO MySQL).</li>
                    <li>Asegurar la presencia de Composer mediante una copia multi-etapa desde la imagen oficial de Composer.</li>
                    <li>Modificar la configuración del servidor virtual por defecto de Apache para que el DocumentRoot apunte a la subcarpeta <code>public</code> en lugar de la raíz.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    La imagen debe compilar sin errores mediante Docker y el contenedor debe iniciar escuchando en el puerto interno 80.
                  </p>
                </div>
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
                <span class="task-title">1.3 Configurar Secretos Docker y Variables de Red</span>
                <div class="task-tags">
                  <span class="tag tag-file">docker-compose.yml / db_password.txt</span>
                  <span class="tag tag-critical">Seguridad & Buenas Prácticas</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Mecanismo seguro de orquestación de credenciales mediante Docker Secrets para evitar almacenar contraseñas en texto plano dentro del código fuente.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Monta de forma protegida el archivo <code>db_password.txt</code> en la ruta de sistema <code>/run/secrets/db_password</code>
                    dentro del contenedor para que la aplicación PHP lo lea en tiempo de ejecución.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Verificar que el archivo <code>db_password.txt</code> contenga la clave de la base de datos sin saltos de línea innecesarios.</li>
                    <li>En <code>docker-compose.yml</code>, asignar el secreto al servicio <code>webdatos</code> y definir la variable de entorno que indica la ruta del secreto.</li>
                    <li>Montar los volúmenes de desarrollo enlazando las carpetas <code>Data/src</code> y <code>Data/public</code> con el contenedor para permitir cambios en vivo sin reconstruir.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Al inspeccionar el contenedor en ejecución, el archivo en <code>/run/secrets/db_password</code> debe existir y ser legible por el usuario del servidor web.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 1.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t1-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">1.4 Crear el Front Controller (<code>Data/public/index.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Data/public/index.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Punto de entrada único (Single Entry Point) hacia donde el servidor web redirige todas las peticiones HTTP entrantes.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Inicializa el entorno de ejecución, activa la declaración estricta de tipos de PHP y delega la ejecución al script de arranque principal de la aplicación.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Declarar el modo estricto de tipos al inicio del archivo.</li>
                    <li>Requerir de manera relativa el archivo de arranque de la aplicación ubicado en <code>../src/app/App.php</code>.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Cualquier petición enviada al servidor web en el puerto 8080 debe ser interceptada por este archivo y transferida a Slim.
                  </p>
                </div>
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
              <h3>Fase 2: Modelo Relacional MySQL y Procedimientos Almacenados</h3>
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
                <span class="task-title">2.1 Módulo de Seguridad y Accesos (Tablas <code>roles</code> y <code>usuarios</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">db_dump/scripts.sql</span>
                  <span class="tag tag-rubric">Diseño de BD 10%</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Estructura de tablas para el control de identidad y permisos del sistema bajo el modelo RBAC (Role-Based Access Control).
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Almacena los roles del sistema (Administrador, Vendedor, Despachador/Repartidor, Cliente) y los usuarios con sus datos personales,
                    correo electrónico único, estado activo y el hash de la contraseña generado mediante algoritmos seguros (bcrypt).
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Crear la tabla <code>roles</code> con identificador autoincremental, nombre de rol único y descripción textual.</li>
                    <li>Crear la tabla <code>usuarios</code> vinculando la llave foránea hacia <code>roles(id)</code> con regla de restricción ante borrado (<code>ON DELETE RESTRICT</code>).</li>
                    <li>Definir la columna de correo electrónico como índice único para garantizar que no existan cuentas duplicadas.</li>
                    <li>Incluir columnas de auditoría temporal (fecha de creación y última actualización automática).</li>
                    <li>Insertar registros iniciales (seeders) con los cuatro roles básicos y un usuario administrador predeterminado con contraseña hasheada.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    El motor de base de datos no debe permitir registrar dos usuarios con el mismo correo ni eliminar un rol que tenga usuarios asociados.
                  </p>
                </div>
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
                <span class="task-title">2.2 Módulo de Catálogo e Inventario de Ropa (<code>categorias</code>, <code>prendas</code>, <code>inventario_variantes</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">db_dump/scripts.sql</span>
                  <span class="tag tag-critical">Dominio Armarix</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Modelo de datos que separa el concepto maestro de una prenda de sus distintas presentaciones físicas según talla y color.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Permite que una prenda (ej. "Camisa Oxford Slim Fit") tenga múltiples registros de inventario independientes:
                    uno para talla S color azul, otro para talla M color azul, otro para talla L color blanco, cada uno con su propio
                    código SKU, código de barras para escaneo con cámara móvil, stock actual y stock mínimo de seguridad.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Definir la tabla <code>categorias</code> (Camisas, Pantalones, Vestidos, Calzado, Ropa Deportiva, Accesorios).</li>
                    <li>Definir la tabla <code>prendas</code> con código de estilo único, nombre, descripción, marca, clasificación de género (Hombre, Mujer, Unisex, Infantil), precios decimales (costo y venta) y estado activo.</li>
                    <li>Definir la tabla <code>inventario_variantes</code> vinculada a <code>prendas(id)</code> mediante borrado en cascada (<code>ON DELETE CASCADE</code>).</li>
                    <li>Agregar en <code>inventario_variantes</code> las columnas: <code>sku</code> (único), <code>codigo_barras</code> (único), <code>talla</code>, <code>color</code>, <code>stock_actual</code> y <code>stock_minimo</code>.</li>
                    <li>Crear índices en <code>sku</code> y <code>codigo_barras</code> para optimizar las consultas del lector de la aplicación móvil.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Debe ser posible consultar el stock total de una prenda sumando las existencias de todas sus variantes asociadas.
                  </p>
                </div>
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
                <span class="task-title">2.3 Módulo de Clientes, Ventas y Envíos (<code>clientes</code>, <code>ventas</code>, <code>detalle_ventas</code>, <code>envios</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">db_dump/scripts.sql</span>
                  <span class="tag tag-rubric">Mobile Hardware & Envíos</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Conjunto de tablas para registrar las transacciones comerciales, facturación y la logística de despacho de paquetes a domicilio.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Guarda la información del comprador (cliente), el encabezado de la venta con su folio único, método de pago y desglose tributario,
                    los productos comprados referenciando a la variante específica vendida, y la orden de entrega asociada con número de guía
                    y coordenadas GPS (latitud y longitud) para el seguimiento satelital desde la aplicación móvil.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Tabla <code>clientes</code>: Identificación oficial única, nombre completo, teléfono de contacto y dirección.</li>
                    <li>Tabla <code>ventas</code>: Folio de factura único, llaves foráneas a cliente y usuario vendedor, subtotal, impuesto (IVA), total monetario, método de pago y estado de la factura.</li>
                    <li>Tabla <code>detalle_ventas</code>: Llave foránea a la venta, llave foránea a la variante de inventario, cantidad adquirida, precio unitario aplicado y subtotal de la línea.</li>
                    <li>Tabla <code>envios</code>: Llave foránea única a la venta (relación 1:1), llave foránea al usuario repartidor, guía de rastreo alfanumérica única, dirección destino, columnas decimales de alta precisión para latitud y longitud GPS, estado del despacho ('En_Preparacion', 'Recolectado', 'En_Ruta', 'Entregado', 'Devuelto') y fechas de entrega.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Cada venta completada con entrega a domicilio debe tener exactamente una orden de envío vinculada con su número de rastreo.
                  </p>
                </div>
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
                <span class="task-title">2.4 Procedimiento Almacenado Atómico: <code>sp_descontar_stock_venta</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">db_dump/scripts.sql</span>
                  <span class="tag tag-critical">Stored Procedure Requerido</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Bloque de lógica procedural precompilado que reside directamente dentro del motor MySQL para ejecutar operaciones críticas con control transaccional.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Comprueba en una única transacción atómica si la variante de prenda cuenta con suficiente inventario disponible.
                    Aplica un bloqueo pesimista sobre la fila para prevenir condiciones de carrera (dos compras simultáneas de la última prenda en stock).
                    Si hay suficiente stock, descuenta la cantidad y confirma los cambios; si no hay suficientes existencias, revierte la operación y retorna un código de error.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Declarar parámetros de entrada: identificador de la variante de inventario y cantidad a descontar.</li>
                    <li>Declarar parámetros de salida: código numérico de resultado (ej. 200 para éxito, 400 para stock insuficiente, 404 si la prenda no existe) y mensaje descriptivo.</li>
                    <li>Iniciar una transacción explícita dentro del procedimiento.</li>
                    <li>Consultar el stock actual aplicando la cláusula de bloqueo de fila correspondiente.</li>
                    <li>Evaluar con estructuras condicionales: si las existencias son menores a lo solicitado, ejecutar <code>ROLLBACK</code> y asignar el código de error; en caso contrario, ejecutar la sentencia de actualización del stock, confirmar con <code>COMMIT</code> y asignar el código de éxito.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Si una prenda tiene 3 unidades y se intenta comprar 4, la base de datos debe rechazar la operación y el stock debe permanecer inalterado en 3.
                  </p>
                </div>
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
                <span class="task-title">2.5 Procedimientos Almacenados para los 4 Reportes Obligatorios</span>
                <div class="task-tags">
                  <span class="tag tag-file">db_dump/scripts.sql</span>
                  <span class="tag tag-rubric">Módulo de Reportes UCR</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Conjunto de procedimientos almacenados optimizados con sentencias SQL de agregación para proveer los datos de las métricas interactivas exigidas en la rúbrica del curso.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Ejecuta consultas analíticas agrupadas directamente en el motor de base de datos para no sobrecargar de procesamiento a la aplicación web:
                    alerta sobre prendas con inventario crítico, calcula ingresos por rango de fechas, mide la eficiencia de entregas y clasifica los productos más vendidos.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li><strong><code>sp_reporte_stock_critico</code>:</strong> Realizar un <code>INNER JOIN</code> entre prendas y sus variantes filtrando donde el stock actual sea menor o igual al stock mínimo.</li>
                    <li><strong><code>sp_reporte_ventas_periodo</code>:</strong> Recibir fecha de inicio y fecha fin; agrupar las ventas por categoría de ropa y método de pago, sumando totales e impuestos recaudados.</li>
                    <li><strong><code>sp_reporte_rendimiento_envios</code>:</strong> Calcular la proporción y tiempos promedio de paquetes entregados en tiempo versus aquellos con demoras según la fecha estimada de entrega.</li>
                    <li><strong><code>sp_reporte_top_prendas</code>:</strong> Totalizar las unidades vendidas por prenda y talla ordenando de forma descendente para obtener el ranking de los 10 artículos más populares.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Al invocar cada procedimiento mediante la sentencia <code>CALL</code> en MySQL, debe retornar un conjunto de resultados con los datos consolidados listos para ser graficados.
                  </p>
                </div>
              </div>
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
                <span class="task-title">3.1 Gestión Centralizada de Configuración (<code>src/app/config.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/app/config.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Módulo de extracción y normalización de parámetros de entorno y credenciales para la capa de datos.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Inspecciona si existe el archivo de secreto Docker con la contraseña de MySQL (<code>/run/secrets/db_password</code>); si existe, lee su contenido de forma segura; si no, toma la variable de entorno de respaldo. Registra un arreglo asociativo en el contenedor PHP-DI con el host, base de datos, usuario, contraseña, juego de caracteres UTF-8 y collation.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Verificar mediante funciones de sistema de archivos si el archivo de secreto existe y limpiar espacios en blanco.</li>
                    <li>Registrar en el contenedor bajo la clave <code>'db_settings'</code> una función anónima que retorne los parámetros de conexión requeridos por PDO y Eloquent.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    La configuración debe obtenerse exitosamente tanto en el entorno de desarrollo local como dentro del contenedor Docker.
                  </p>
                </div>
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
                <span class="task-title">3.2 Conector Nativo PDO para Stored Procedures (<code>src/app/conexion.php</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/src/app/conexion.php</span>
                  <span class="tag tag-critical">PDO Nativo</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Proveedor de una instancia única de PDO (PHP Data Objects) administrada a través del contenedor de dependencias.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Crea y expone la conexión pura a la base de datos configurada para lanzar excepciones ante fallos SQL y ejecutar procedimientos almacenados de forma directa y eficiente.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Obtener la configuración <code>db_settings</code> desde el contenedor.</li>
                    <li>Construir la cadena DSN para MySQL especificando host, base de datos y juego de caracteres <code>utf8mb4</code>.</li>
                    <li>Configurar los atributos de PDO: modo de reporte de errores en excepciones estrictas, modo de obtención asociativo predeterminado y desactivación de la emulación de sentencias preparadas.</li>
                    <li>Registrar la instancia en el contenedor bajo el identificador <code>'base_datos'</code>.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Cualquier consulta mal formada enviada mediante esta conexión debe generar inmediatamente una excepción <code>PDOException</code> capturable.
                  </p>
                </div>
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
                <span class="task-title">3.3 Inicializar Eloquent ORM Capsule (<code>src/app/eloquent.php</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/src/app/eloquent.php</span>
                  <span class="tag tag-rubric">ORM Eloquent</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Integración del ORM de Laravel (Eloquent) dentro de una aplicación independiente con Slim Framework mediante el componente Capsule Manager.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Arranca el motor de mapeo relacional de objetos, permitiendo que las clases Model interactúen con las tablas de MySQL mediante métodos orientados a objetos sin escribir SQL manual para operaciones CRUD.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Instanciar la clase <code>Illuminate\\Database\\Capsule\\Manager</code>.</li>
                    <li>Agregar la conexión de base de datos utilizando los parámetros del contenedor.</li>
                    <li>Invocar los métodos de Capsule para establecer la instancia como global e inicializar Eloquent (<code>setAsGlobal</code> y <code>bootEloquent</code>).</li>
                    <li>Registrar la cápsula en el contenedor para permitir su acceso si se requiere ejecutar transacciones del ORM.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Cualquier modelo que extienda de <code>Illuminate\\Database\\Eloquent\\Model</code> debe poder ejecutar métodos como <code>::all()</code> o <code>::find()</code> sin errores de conexión.
                  </p>
                </div>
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
                <span class="task-title">3.4 Configurar el Framework Slim y Manejo de Errores (<code>src/app/App.php</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/src/app/App.php</span>
                  <span class="tag tag-rubric">Manejo HTTP y Excepciones</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Núcleo de arranque del microservicio y configuración de la canalización de middleware HTTP.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Carga el autoloader de Composer, procesa las variables de entorno, asocia el contenedor PHP-DI a la factoría de Slim,
                    agrega el middleware de enrutamiento y procesamiento del cuerpo de la petición (JSON Body Parsing), y registra
                    manejadores de excepción centralizados para emitir respuestas 404 (Not Found) y 405 (Method Not Allowed) en formato JSON.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Crear la instancia de Slim vinculada al contenedor de dependencias mediante <code>AppFactory::create()</code>.</li>
                    <li>Agregar los middlewares estándar: enrutamiento y procesamiento de JSON (<code>addBodyParsingMiddleware</code>).</li>
                    <li>Configurar el middleware de errores (<code>addErrorMiddleware</code>) asociando callbacks para las excepciones de ruta no encontrada y método HTTP no permitido, retornando siempre cabecera <code>Content-Type: application/json; charset=utf-8</code>.</li>
                    <li>Incluir los archivos de configuración, conexiones y el mapeo de rutas.</li>
                    <li>Finalizar con la llamada de ejecución <code>$app->run()</code>.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Al solicitar una URL inexistente, el servidor debe responder con código HTTP 404 y un cuerpo JSON claro, nunca una página HTML de error de Apache.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 3.5 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t3-5">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">3.5 Definir Rutas Internas de Persistencia (<code>src/app/routes.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/app/routes.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Tabla de enrutamiento que enlaza las peticiones HTTP internas con los métodos correspondientes en los controladores de datos.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Expone las operaciones de lectura, inserción, modificación y eliminación para usuarios, prendas, variantes de inventario, ventas y envíos.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Asociar cada verbo HTTP (GET, POST, PUT, DELETE) con su respectiva ruta y clase controladora invocable mediante el contenedor PHP-DI.</li>
                    <li>Configurar los patrones de captura de parámetros dinámicos en las URLs (como identificadores numéricos, códigos de barras o rangos de paginación).</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Cada endpoint debe responder al método HTTP correspondiente y rechazar verbos no declarados con código 405.
                  </p>
                </div>
              </div>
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
                <span class="task-title">4.1 Modelo de Usuarios (<code>src/Models/User.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/Models/User.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Clase que representa a los usuarios del sistema mapeando la tabla <code>usuarios</code> mediante Eloquent.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Permite consultar usuarios por correo o ID, obtener su rol asociado mediante relaciones de objetos y proteger
                    el atributo sensible del hash de contraseña para que nunca se filtre accidentalmente en respuestas JSON.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Extender de la clase base <code>Illuminate\\Database\\Eloquent\\Model</code>.</li>
                    <li>Indicar explícitamente el nombre de la tabla y la llave primaria.</li>
                    <li>Declarar en la propiedad <code>$fillable</code> los campos asignables de forma masiva.</li>
                    <li>Declarar en la propiedad <code>$hidden</code> el campo <code>password_hash</code> para ocultarlo al convertir el modelo en arreglo o JSON.</li>
                    <li>Definir el método de relación <code>rol()</code> utilizando <code>belongsTo</code>.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Al serializar un usuario a JSON, deben visualizarse su nombre y correo, pero la columna de contraseña debe estar ausente.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 4.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t4-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.2 Modelo de Categorías (<code>src/Models/CategoriaModel.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/Models/CategoriaModel.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Modelo representativo de las familias o departamentos de productos textiles.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Permite clasificar las prendas y consultar todas las prendas pertenecientes a una categoría específica mediante una relación 1 a muchos.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Vincular con la tabla <code>categorias</code>.</li>
                    <li>Implementar la relación <code>prendas()</code> utilizando el método <code>hasMany</code> apuntando a <code>PrendaModel</code>.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Debe ser posible obtener la lista de todas las prendas de una categoría llamando a la propiedad dinámica <code>$categoria->prendas</code>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 4.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t4-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.3 Modelo de Prendas (<code>src/Models/PrendaModel.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/Models/PrendaModel.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Entidad central del catálogo de ropa en el sistema.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Encapsula los datos generales de la prenda (estilo, nombre, marca, género, precios e imagen) y articula
                    la relación hacia su categoría y hacia sus variantes físicas de inventario.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Vincular con la tabla <code>prendas</code> y configurar los campos asignables en <code>$fillable</code>.</li>
                    <li>Crear el método <code>categoria()</code> con relación <code>belongsTo</code>.</li>
                    <li>Crear el método <code>variantes()</code> con relación <code>hasMany</code> apuntando a <code>InventarioModel</code>.</li>
                    <li>Implementar un scope local para filtrar prendas activas (ej. <code>scopeActivas</code>).</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Al consultar una prenda utilizando eager loading (<code>with('variantes')</code>), debe retornar la prenda con todas sus tallas y colores en un solo árbol de datos.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 4.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t4-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.4 Modelo de Variantes e Inventario (<code>src/Models/InventarioModel.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/Models/InventarioModel.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Modelo de la unidad mínima de almacenamiento (Stock Keeping Unit).
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Mantiene el control de existencias por talla, color, código de barras y ubicación en el almacén de la tienda.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Vincular con la tabla <code>inventario_variantes</code>.</li>
                    <li>Definir la relación inversa <code>prenda()</code> mediante <code>belongsTo</code>.</li>
                    <li>Crear métodos de consulta estática para buscar rápidamente por código de barras o SKU.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Debe permitir consultar a qué prenda pertenece una variante escaneada por código de barras.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 4.5 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t4-5">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.5 Modelos de Ventas (<code>VentaModel.php</code> y <code>DetalleVentaModel.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/Models/VentaModel.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Modelos relacionales que representan la cabecera y el detalle de una factura de venta.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    <code>VentaModel</code> almacena los totales, folio y método de pago, enlazando hacia el cliente, el vendedor y las líneas de compra.
                    <code>DetalleVentaModel</code> vincula la cantidad y precio pactado con la variante específica de la prenda.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>En <code>VentaModel</code>, definir relaciones hacia <code>ClienteModel</code>, <code>User</code> (vendedor) y <code>hasMany</code> hacia <code>DetalleVentaModel</code>.</li>
                    <li>En <code>DetalleVentaModel</code>, definir relación <code>belongsTo</code> hacia <code>InventarioModel</code> para conocer los detalles del artículo vendido.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Una venta cargada con sus detalles debe reflejar el desglose completo de artículos comprados con sus tallas y colores.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 4.6 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t4-6">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.6 Modelo de Envíos y Logística (<code>src/Models/EnvioModel.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/Models/EnvioModel.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Modelo de seguimiento logístico de los paquetes generados a partir de las ventas.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Gestiona la guía de rastreo, el chofer asignado, la dirección de destino, el estado del despacho y las coordenadas satelitales en tiempo real.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Vincular con la tabla <code>envios</code>.</li>
                    <li>Definir la relación <code>venta()</code> mediante <code>belongsTo</code>.</li>
                    <li>Definir la relación <code>repartidor()</code> mediante <code>belongsTo</code> hacia el modelo <code>User</code>.</li>
                    <li>Habilitar la asignación masiva de coordenadas GPS y estado.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    El modelo debe permitir actualizar latitud y longitud con precisión decimal sin pérdida de redondeo.
                  </p>
                </div>
              </div>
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
                <span class="task-title">5.1 Controlador de Identidad (<code>src/controllers/Auth.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/controllers/Auth.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Controlador interno para la localización de credenciales requeridas por el microservicio de negocio.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Recibe un correo electrónico por parámetro de URL, consulta la base de datos a través del modelo <code>User</code>
                    cargando la relación del rol, y retorna los datos del usuario incluyendo el hash de la contraseña si se encuentra activo,
                    o responde con código HTTP 404 si el usuario no existe.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Extraer el parámetro de correo de los argumentos de la ruta.</li>
                    <li>Consultar con Eloquent el primer usuario activo que coincida con el correo.</li>
                    <li>Si no existe, escribir un mensaje JSON de error y retornar código de estado 404.</li>
                    <li>Si existe, responder con código 200 y el objeto de datos formateado en JSON.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    La petición interna debe responder con la estructura requerida para que <code>Business</code> pueda verificar la clave mediante <code>password_verify()</code>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 5.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t5-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.2 Controlador de Prendas con Paginación (<code>src/controllers/PrendaController.php</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/src/controllers/PrendaController.php</span>
                  <span class="tag tag-rubric">CRUD y Paginación 20%</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Controlador que gestiona el ciclo de vida completo de las prendas (listar, crear, actualizar, eliminar lógicamente).
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Implementa la paginación exigida en la rúbrica del curso mediante parámetros de desplazamiento (<code>offset</code>)
                    y límite (<code>limit</code>), permite filtrar por categoría o marca, crea prendas junto a sus variantes iniciales
                    y realiza eliminaciones lógicas cambiando el indicador <code>activo</code> a cero para preservar la integridad histórica.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Método <code>listarPaginado</code>: Recibir <code>offset</code> y <code>limit</code> de la URL y aplicar los métodos <code>skip()</code> y <code>take()</code> de Eloquent.</li>
                    <li>Método <code>obtenerPorId</code>: Buscar la prenda con sus variantes; si no existe, emitir código 404.</li>
                    <li>Método <code>crear</code>: Recibir los datos validados desde Business, insertar el registro maestro en <code>prendas</code> y en bucle insertar sus variantes en <code>inventario_variantes</code> dentro de una transacción. Retornar código 201 (Created).</li>
                    <li>Método <code>eliminar</code>: Actualizar la columna <code>activo = 0</code> y responder con código 200.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    La petición paginada <code>/prendas/filter/0/10</code> debe retornar exactamente las primeras 10 prendas activas del catálogo.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 5.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t5-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.3 Controlador de Inventario y Código de Barras (<code>src/controllers/InventarioController.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/controllers/InventarioController.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Punto de consulta y ajuste de existencias físicas por variante.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Provee un endpoint de búsqueda rápida por código de barras (diseñado para el lector de la cámara del teléfono móvil)
                    y permite ajustar el stock disponible de una talla específica.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Recibir el código de barras en la ruta <code>/inventario/barcode/{codigo}</code>.</li>
                    <li>Ejecutar la consulta en <code>InventarioModel</code> cargando la relación de la prenda maestra.</li>
                    <li>Retornar la información del artículo con su stock actual, talla, color y precio de venta.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Al escanear un código válido debe responder inmediatamente con los datos de la prenda y su disponibilidad.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 5.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t5-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.4 Controlador de Ventas con Stored Procedure (<code>src/controllers/VentaController.php</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Data/src/controllers/VentaController.php</span>
                  <span class="tag tag-critical">Ejecución PDO Stored Procedure</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Controlador que orquesta el procesamiento de ventas delegando la verificación de stock a MySQL.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Recibe la venta con sus partidas, invoca mediante la conexión nativa PDO el procedimiento almacenado
                    <code>sp_descontar_stock_venta</code> para cada artículo, inserta la venta y sus detalles, y devuelve la confirmación
                    o el mensaje de error si no había existencias.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Obtener la instancia de PDO desde el contenedor de dependencias.</li>
                    <li>Iniciar una transacción de base de datos a nivel de PHP.</li>
                    <li>Por cada artículo de la venta, preparar y ejecutar la sentencia <code>CALL sp_descontar_stock_venta(...)</code>.</li>
                    <li>Inspeccionar los parámetros de salida; si algún artículo no tiene stock, abortar la transacción con <code>rollBack()</code> y responder con código HTTP 400.</li>
                    <li>Si todos los artículos fueron descontados exitosamente, insertar la venta en <code>ventas</code> y los detalles en <code>detalle_ventas</code>, confirmar con <code>commit()</code> y responder con código 201.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    En caso de fallo en el tercer artículo de una compra, los dos primeros no deben quedar descontados en la base de datos (atomicidad ACID garantizada).
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 5.5 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t5-5">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.5 Controlador de Envíos y Tracking GPS (<code>src/controllers/EnvioController.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/controllers/EnvioController.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Servicio de actualización del estado de los paquetes y su posición geográfica en ruta.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Permite consultar un envío por su guía de seguimiento única y actualizar periódicamente las coordenadas GPS
                    y el estado del despacho reportado por el teléfono móvil del repartidor.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Método <code>consultarPorGuia</code>: Buscar en <code>EnvioModel</code> vinculando los datos de la venta y retornar el estado actual y coordenadas para el mapa.</li>
                    <li>Método <code>actualizarUbicacionGps</code>: Recibir el ID del envío, la latitud, longitud y estado del paquete, actualizando el registro en la base de datos.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Al consultar el envío por su número de guía, deben reflejarse las últimas coordenadas enviadas desde el dispositivo móvil.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 5.6 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="data-t5-6">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.6 Controlador de Reportes y Analítica (<code>src/controllers/ReportesController.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Data/src/controllers/ReportesController.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Controlador que despacha los resultados de los procedimientos analíticos hacia la capa de negocio.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Ejecuta mediante PDO las llamadas a los Stored Procedures de reportes (stock crítico, ventas por período, rendimiento de envíos y top prendas) y devuelve las colecciones de datos en formato JSON.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Implementar un método por cada uno de los 4 reportes obligatorios.</li>
                    <li>Obtener la conexión PDO, preparar la sentencia <code>CALL</code> del procedimiento correspondiente, capturar todos los registros con <code>fetchAll(PDO::FETCH_ASSOC)</code> y retornar código 200 con el arreglo JSON.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Cada endpoint de reporte debe responder con datos numéricos limpios listos para alimentar gráficos de barras, pastel y líneas.
                  </p>
                </div>
              </div>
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
                <span class="task-title">6.1 Orquestación y Levantamiento con Docker Compose</span>
                <div class="task-tags">
                  <span class="tag tag-file">docker-compose.yml</span>
                  <span class="tag tag-rubric">Docker Compose</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Ejecución coordinada del microservicio de base de datos MySQL y el microservicio de datos en contenedores aislados.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Inicia el contenedor de base de datos ejecutando automáticamente el script <code>db_dump/scripts.sql</code> en el primer arranque
                    e inicia el contenedor web de datos montando los volúmenes de desarrollo.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Ejecutar en la terminal el comando de levantamiento en segundo plano indicando los servicios de datos y base de datos.</li>
                    <li>Revisar los registros de log del contenedor para confirmar que Apache y MySQL hayan arrancado sin errores.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Ambos contenedores deben figurar en estado saludable y en ejecución continua.
                  </p>
                </div>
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
                <div class="task-tags"><span class="tag tag-rubric">Persistencia BD 10%</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Validación del almacenamiento persistente de datos fuera del ciclo de vida volátil del contenedor.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Garantiza que toda información registrada en la tienda de ropa se conserve en el disco del anfitrión mediante el volumen montado en <code>./mysql:/var/lib/mysql</code>.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Registrar nuevas prendas o variantes en la base de datos.</li>
                    <li>Detener y destruir los contenedores mediante el comando de apagado de Docker Compose.</li>
                    <li>Volver a levantar los contenedores y verificar que los registros creados sigan presentes.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    No debe haber pérdida de datos tras apagar o reiniciar los contenedores.
                  </p>
                </div>
              </div>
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

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Verificación funcional de las respuestas HTTP y contratos de datos de la capa.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Comprueba que las rutas respondan con los códigos de estado HTTP correctos (200, 201, 400, 404, 405) y cabecera <code>application/json</code>.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Enviar peticiones GET hacia la ruta de paginación de prendas comprobando el retorno de registros.</li>
                    <li>Enviar peticiones GET buscando una variante por su código de barras.</li>
                    <li>Enviar peticiones hacia rutas inexistentes comprobando que se emita la respuesta 404 en formato JSON.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Todas las respuestas deben ser JSON válidos sin advertencias de PHP ni fragmentos HTML no deseados.
                  </p>
                </div>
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
                <span class="task-title">6.4 Auditoría de Cumplimiento de la Rúbrica UCR</span>
                <div class="task-tags"><span class="tag tag-critical">Evaluación 30%</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Lista de verificación de conformidad académica según los criterios ponderados del curso IF0009.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Garantiza la obtención de la puntuación máxima en los rubros de Diseño y Persistencia de Base de Datos (10%),
                    soporte de API REST con paginación y manejo de errores (20%) y orquestación con Docker (10%).
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Verificar que el modelo relacional esté completamente normalizado con llaves foráneas e índices.</li>
                    <li>Verificar la presencia de seeders con datos iniciales para demostración.</li>
                    <li>Verificar que el procedimiento almacenado atómico y los 4 reportes funcionen sin fallas.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    El proyecto cumple cabalmente con cada punto exigido en las especificaciones del curso.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Matriz de Endpoints Internos -->
    <section id="endpoints" class="section-card">
      <h2 class="section-title">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
        3. Especificación de Endpoints Internos de Data (Puerto 8080)
      </h2>
      <p style="color:var(--text-muted); margin-bottom:16px;">
        Esta tabla define los contratos de comunicación que el estudiante debe implementar en los controladores y rutas de Data:
      </p>

      <table class="styled-table">
        <thead>
          <tr>
            <th>Método</th>
            <th>Ruta Interna</th>
            <th>Descripción Funcional</th>
            <th>Parámetros Esperados</th>
            <th>Códigos HTTP</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/usuarios/email/{email}</code></td>
            <td>Obtiene datos de usuario, rol y password_hash para autenticación</td>
            <td>Correo en la URL</td>
            <td>200, 404</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/prendas/filter/{offset}/{limit}</code></td>
            <td>Lista catálogo de prendas con soporte para paginación y filtros</td>
            <td>Offset y Limit numéricos</td>
            <td>200</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/prendas/{id}</code></td>
            <td>Obtiene una prenda con todas sus variantes de tallas y colores</td>
            <td>ID numérico de la prenda</td>
            <td>200, 404</td>
          </tr>
          <tr>
            <td><span class="badge-method method-post">POST</span></td>
            <td><code>/prendas</code></td>
            <td>Crea una nueva prenda y sus variantes de stock iniciales</td>
            <td>Objeto JSON con datos de prenda y arreglo de variantes</td>
            <td>201, 500</td>
          </tr>
          <tr>
            <td><span class="badge-method method-put">PUT</span></td>
            <td><code>/prendas/{id}</code></td>
            <td>Actualiza datos generales o precios de una prenda existente</td>
            <td>ID en URL y campos a modificar en JSON</td>
            <td>200, 404</td>
          </tr>
          <tr>
            <td><span class="badge-method method-delete">DELETE</span></td>
            <td><code>/prendas/{id}</code></td>
            <td>Baja lógica de una prenda (establece activo = 0)</td>
            <td>ID en URL</td>
            <td>200, 404</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/inventario/barcode/{codigo}</code></td>
            <td>Búsqueda de variante por código de barras para escáner móvil</td>
            <td>Código alfanumérico en URL</td>
            <td>200, 404</td>
          </tr>
          <tr>
            <td><span class="badge-method method-post">POST</span></td>
            <td><code>/ventas/procesar</code></td>
            <td>Ejecuta Stored Procedure de descuento y registra la venta</td>
            <td>JSON con cliente, usuario, items y método de pago</td>
            <td>201, 400, 500</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/envios/{guia}</code></td>
            <td>Consulta de seguimiento y ubicación geográfica de un paquete</td>
            <td>Guía de rastreo en URL</td>
            <td>200, 404</td>
          </tr>
          <tr>
            <td><span class="badge-method method-put">PUT</span></td>
            <td><code>/envios/{id}/gps</code></td>
            <td>Actualiza latitud, longitud y estado del envío desde el móvil</td>
            <td>ID en URL, latitud, longitud y estado en JSON</td>
            <td>200, 404</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/reportes/stock-critico</code></td>
            <td>Retorna variantes con existencias menores o iguales al umbral mínimo</td>
            <td>Ninguno</td>
            <td>200</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/reportes/ventas-periodo</code></td>
            <td>Agrupa ventas por fechas, categorías y métodos de pago</td>
            <td>Parámetros de consulta fecha_inicio y fecha_fin</td>
            <td>200</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/reportes/rendimiento-envios</code></td>
            <td>Estadísticas de paquetes a tiempo vs demorados</td>
            <td>Ninguno</td>
            <td>200</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/reportes/top-prendas</code></td>
            <td>Retorna las prendas y tallas con mayor volumen de venta</td>
            <td>Límite opcional de registros</td>
            <td>200</td>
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
      <ul class="guide-list">
        <li><strong>Diseño y Persistencia de BD (10%):</strong> Base de datos relacional normalizada, uso estricto de llaves primarias/foráneas, índices en campos de búsqueda intensiva (SKU, código de barras) y procedimientos almacenados atómicos con control transaccional.</li>
        <li><strong>API REST / Back-end (20%):</strong> Arquitectura en capas limpia, uso riguroso de verbos HTTP, códigos de estado estandarizados y soporte nativo de paginación con offset y limit.</li>
        <li><strong>Dockerización y Despliegue (10%):</strong> Orquestación multicontenedor con <code>docker compose up -d</code>, aislamiento en red interna y uso de Docker Secrets para la contraseña de MySQL.</li>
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
console.log('docs/guia_data.html generated without code successfully.');
