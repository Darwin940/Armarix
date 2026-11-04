const fs = require('fs');
const path = require('path');
const { getCommonCSS, getCommonJS } = require('./generate_guides');

const theme = {
  primary: '#6366f1', // Indigo
  primaryDark: '#4f46e5',
  primaryLight: '#818cf8',
  secondary: '#0f172a',
  heroGradient: '#0f172a 0%, #312e81 50%, #4338ca 100%'
};

const htmlContent = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Guía de Implementación: Capa de Negocio (Business Service) | Armarix</title>
  <style>
    ${getCommonCSS(theme)}
  </style>
</head>
<body>

  <!-- Top Navigation Bar -->
  <header class="topbar">
    <div class="brand">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
      </svg>
      <span>Armarix / Business Layer</span>
      <span class="badge" style="background:#6366f1;">Puerto 9090</span>
    </div>
    <div class="nav-links">
      <a href="guia_data.html">&larr; Ir a Capa Data</a>
      <a href="#arquitectura">Arquitectura</a>
      <a href="#fases">Fases & TodoList</a>
      <a href="#endpoints">Endpoints Públicos</a>
      <a href="#rubrica">Rúbrica UCR</a>
    </div>
  </header>

  <div class="container">

    <!-- Hero Header -->
    <section class="hero">
      <div class="hero-meta">
        <span class="pill">Microservicio: Business/</span>
        <span class="pill">Tecnologías: PHP 8.2+ / Slim 4 / Firebase JWT / Respect Validation / Guzzle / PHPUnit</span>
        <span class="pill">Contenedor Docker: web_negocio (puerto interno 80 / expuesto 9090)</span>
        <span class="pill">Seguridad: JWT Bearer + RBAC (Roles)</span>
      </div>

      <h1>Guía Conceptual y Metodológica: Capa de Negocio (Business Service)</h1>
      <p>
        Esta guía de estudio y desarrollo detalla conceptualmente qué es cada componente, cuál es su rol
        en el sistema y cómo debe ser programado por el estudiante. La capa de negocio actúa como API Gateway
        y fachada de seguridad: centraliza la autenticación mediante tokens JWT, la autorización por roles,
        la validación declarativa de datos de entrada y la orquestación de llamadas HTTP hacia la capa de datos.
      </p>

      <!-- Global Progress Dashboard -->
      <div class="progress-dashboard">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span style="font-weight:700; font-size:0.95rem; text-transform:uppercase; letter-spacing:0.05em;">Progreso General del Microservicio</span>
          <span id="statPercent" style="font-weight:800; font-size:1.1rem; color:#a5b4fc;">0%</span>
        </div>
        <div class="progress-bar-container">
          <div id="globalProgressBar" class="progress-bar-fill" style="background: linear-gradient(90deg, #6366f1, #a855f7);"></div>
        </div>
        <div class="progress-stats">
          <div class="stat-item">
            <div id="statTotal" class="stat-num">0</div>
            <div class="stat-label">Total Tareas</div>
          </div>
          <div class="stat-item">
            <div id="statCompleted" class="stat-num" style="color:#a5b4fc;">0</div>
            <div class="stat-label">Completadas</div>
          </div>
          <div class="stat-item">
            <div id="statPending" class="stat-num" style="color:#fcd34d;">0</div>
            <div class="stat-label">Pendientes</div>
          </div>
          <div class="stat-item">
            <div class="stat-num">20% + 10%</div>
            <div class="stat-label">Rúbrica UCR (API + JWT)</div>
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
        <input type="text" id="taskSearch" placeholder="Buscar por concepto, regla de validación o controlador (ej. JWT, Guzzle, RBAC, PHPUnit)...">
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

    <!-- Section 1: Rol de Business en Armarix -->
    <section id="arquitectura" class="section-card">
      <h2 class="section-title">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
        1. Rol Arquitectónico de la Capa de Negocio en Armarix
      </h2>
      <p style="margin-bottom:14px;">
        La capa <strong>Business</strong> implementa el patrón arquitectónico <em>API Gateway / Fachada de Servicios</em>.
        Es el único punto de contacto público del backend para la aplicación web administrativa en Angular (puerto 4200)
        y para la aplicación móvil que utilizarán los vendedores, clientes y repartidores.
      </p>

      <div class="alert alert-warning">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
        <div>
          <strong>Principio de Aislamiento Estricto: Cero Conexión Directa a Base de Datos</strong><br>
          La capa de negocio <em>no contiene credenciales de MySQL, no utiliza sentencias SQL ni inicializa modelos Eloquent</em>.
          Toda persistencia se realiza exclusivamente consumiendo el microservicio <code>Data</code> (webdatos:80) mediante peticiones HTTP internas con Guzzle.
        </div>
      </div>

      <h3 style="margin:24px 0 12px 0; font-size:1.15rem;">Distribución Modular en el Proyecto</h3>
      <ul class="guide-list">
        <li><strong><code>Business/src/app/</code>:</strong> Arranque de Slim 4, configuración de la clave secreta JWT, reglas de CORS y middleware de autorización.</li>
        <li><strong><code>Business/src/Services/DataService.php</code>:</strong> Cliente HTTP centralizado que despacha llamadas GET, POST, PUT y DELETE hacia el contenedor <code>webdatos</code>.</li>
        <li><strong><code>Business/src/Validators/</code>:</strong> Clases de validación declarativa con Respect/Validation que verifican tipos, rangos y formatos de datos antes de transferirlos a datos.</li>
        <li><strong><code>Business/src/controllers/</code>:</strong> Controladores que reciben las peticiones de Angular y el móvil, aplican los validadores, realizan cálculos comerciales (como impuestos y subtotales) y delegan a <code>DataService</code>.</li>
        <li><strong><code>Business/tests/</code>:</strong> Batería de pruebas unitarias con PHPUnit para garantizar la fiabilidad de validadores y servicios sin depender de la base de datos física.</li>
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
            <div class="phase-number" style="background:#6366f1;">1</div>
            <div>
              <h3>Fase 1: Configuración de Dependencias, Dockerfile y CORS</h3>
              <p>Entorno de ejecución, paquetes Composer, servidor web y control de orígenes</p>
            </div>
          </div>
          <div class="phase-progress-mini">
            <div class="mini-bar"><div class="mini-fill" style="background:#6366f1;"></div></div>
            <div class="mini-text">0/4 (0%)</div>
          </div>
        </div>

        <div class="task-list">
          <!-- Task 1.1 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t1-1">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">1.1 Definir Dependencias de Negocio (<code>Business/composer.json</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/composer.json</span>
                  <span class="tag tag-rubric">API REST & JWT</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Archivo de configuración de Composer que define las herramientas de lógica de negocio, seguridad y pruebas unitarias.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Descarga las librerías necesarias: Slim 4 para routing, PHP-DI para inyección de dependencias, GuzzleHttp como cliente HTTP hacia Data, Respect/Validation para validación declarativa, Firebase JWT y JimTools JWT Auth para autenticación, y PHPUnit en <code>require-dev</code> para pruebas unitarias.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Declarar las dependencias de producción y de desarrollo en <code>composer.json</code>.</li>
                    <li>Configurar el autoloading PSR-4 para el namespace <code>App\\</code> apuntando a <code>src/</code> y <code>App\\Tests\\</code> apuntando a <code>tests/</code>.</li>
                    <li>Agregar un script de comando para ejecutar PHPUnit con <code>composer test</code>.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Al ejecutar <code>composer install</code> se instalan todas las librerías y el comando <code>vendor/bin/phpunit</code> queda disponible.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 1.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t1-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">1.2 Diseñar el Entorno Contenerizado (<code>Business/Dockerfile</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/Dockerfile</span>
                  <span class="tag tag-rubric">Dockerización 10%</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Receta de construcción Docker para el microservicio de negocio (<code>web_negocio</code>).
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Configura Apache con PHP habilitando <code>mod_rewrite</code>, instala Composer e instala extensiones para peticiones de red seguras (curl, openssl, mbstring), apuntando el DocumentRoot a <code>/var/www/html/public</code>.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Utilizar una imagen base oficial de PHP con Apache.</li>
                    <li>Activar el módulo rewrite y configurar el DocumentRoot hacia la subcarpeta <code>public/</code>.</li>
                    <li>Copiar el binario de Composer y exponer el puerto interno 80.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    El contenedor debe construirse y ejecutarse respondiendo en el puerto mapeado 9090 del anfitrión.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 1.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t1-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">1.3 Configuración de Clave Secreta y URLs en <code>src/app/config.php</code></span>
                <div class="task-tags"><span class="tag tag-file">Business/src/app/config.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Módulo de variables de entorno y parámetros de red para el API Gateway.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Define la clave secreta para la firma y verificación de tokens JWT (<code>$_ENV['KEY']</code>), la URL de red interna hacia el microservicio de datos (<code>http://webdatos:80</code>) y los dominios permitidos para CORS.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Registrar en el contenedor PHP-DI la clave de firma JWT.</li>
                    <li>Registrar la URL base de comunicación hacia el microservicio de persistencia.</li>
                    <li>Registrar el origen permitido para el cliente Angular (por defecto <code>http://localhost:4200</code>).</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Los controladores y servicios deben poder inyectar estos parámetros sin acceder directamente a variables globales.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 1.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t1-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">1.4 Middleware de CORS para Soporte Web y Móvil</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/src/app/App.php</span>
                  <span class="tag tag-critical">Integración Frontend</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Mecanismo de seguridad de navegadores (Cross-Origin Resource Sharing) para autorizar peticiones entre distintos dominios o puertos.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Intercepta peticiones preflight (método <code>OPTIONS</code>) emitidas por Angular o navegadores móviles, respondiendo inmediatamente con código HTTP 204 y cabeceras de autorización para permitir métodos GET, POST, PUT, DELETE y cabeceras como <code>Authorization: Bearer</code>.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Agregar una función middleware en la canalización de Slim que compare el encabezado <code>Origin</code> con el permitido.</li>
                    <li>Si el método es <code>OPTIONS</code>, retornar una respuesta vacía con código 204.</li>
                    <li>Para las demás peticiones, adjuntar las cabeceras <code>Access-Control-Allow-Origin</code>, <code>Access-Control-Allow-Methods</code> y <code>Access-Control-Allow-Headers</code>.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    El frontend web no debe presentar bloqueos por política de mismo origen en la consola del navegador.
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
            <div class="phase-number" style="background:#6366f1;">2</div>
            <div>
              <h3>Fase 2: Cliente HTTP de Negocio (<code>src/Services/DataService.php</code>)</h3>
              <p>Mapeo de peticiones internas hacia el microservicio Data con GuzzleHttp y manejo de error 502</p>
            </div>
          </div>
          <div class="phase-progress-mini">
            <div class="mini-bar"><div class="mini-fill" style="background:#6366f1;"></div></div>
            <div class="mini-text">0/4 (0%)</div>
          </div>
        </div>

        <div class="task-list">
          <!-- Task 2.1 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t2-1">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">2.1 Crear el Envoltorio HTTP (<code>src/Services/DataService.php</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/src/Services/DataService.php</span>
                  <span class="tag tag-critical">Cliente Guzzle</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Clase de servicio que encapsula el cliente <code>GuzzleHttp\\Client</code> para canalizar todas las interacciones con el microservicio de datos.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Configura la URL base hacia <code>http://webdatos:80</code>, establece un tiempo de espera límite (timeout de 5 segundos), agrega cabeceras automáticas <code>Accept: application/json</code> y desactiva el lanzamiento automático de excepciones para códigos 4xx/5xx para que los controladores puedan inspeccionar las respuestas con normalidad.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Crear la clase recibiendo la URL base en su constructor.</li>
                    <li>Instanciar el cliente Guzzle con las opciones de configuración requeridas.</li>
                    <li>Implementar métodos auxiliares fuertemente tipados: <code>get()</code>, <code>post()</code>, <code>put()</code> y <code>delete()</code>, retornando instancias de <code>Psr\\Http\\Message\\ResponseInterface</code>.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Cualquier petición interna debe viajar con codificación JSON correcta y respetar el límite de tiempo sin colgar el hilo de ejecución.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 2.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t2-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">2.2 Registro de <code>DataService</code> en el Contenedor PHP-DI</span>
                <div class="task-tags"><span class="tag tag-file">Business/src/app/App.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Inyección de dependencias del servicio de comunicación HTTP dentro del contenedor de la aplicación.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Permite que los controladores de negocio reciban automáticamente la instancia de <code>DataService</code> en sus constructores sin necesidad de instanciarla manualmente.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Definir en el contenedor la factoría para <code>DataService::class</code> extrayendo la URL base configurada previamente.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Slim debe resolver y proveer <code>DataService</code> a cualquier controlador que lo declare en sus parámetros.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 2.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t2-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">2.3 Manejo de Errores de Red (502 Bad Gateway)</span>
                <div class="task-tags"><span class="tag tag-rubric">Manejo HTTP</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Estrategia de resiliencia ante caídas o indisponibilidad temporal del microservicio de datos.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Si el contenedor <code>webdatos</code> se encuentra apagado o no responde antes del tiempo límite, captura la excepción <code>ConnectException</code> de Guzzle y emite un código HTTP 502 Bad Gateway con mensaje JSON claro, impidiendo un fallo general no controlado en el servidor.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Envolver las llamadas de Guzzle en bloques try-catch capturando excepciones de conexión.</li>
                    <li>Retornar una respuesta estructurada con código de estado 502 indicando que el servicio de persistencia no está disponible.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Al apagar temporalmente el contenedor de datos y hacer una consulta a Business, este debe responder con 502 en JSON sin arrojar pantalla en blanco ni trazas sensibles.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 2.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t2-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">2.4 Decodificación Segura de Cargas JSON</span>
                <div class="task-tags"><span class="tag tag-file">Business/src/Services/DataService.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Función de transformación de flujos de texto JSON a estructuras de datos nativas de PHP.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Convierte de forma segura las respuestas recibidas desde Data mediante <code>json_decode</code> activando el modo estricto de excepciones ante JSON mal formado.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Crear un método helper en el servicio o controlador que procese el cuerpo de la respuesta con banderas de validación JSON.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Respuestas con formato inválido son detectadas de inmediato sin corromper la lógica del flujo de negocio.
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
            <div class="phase-number" style="background:#6366f1;">3</div>
            <div>
              <h3>Fase 3: Autenticación, JWT y Control de Acceso por Roles (RBAC)</h3>
              <p>Emisión segura de tokens JWT, firma HS256 y guardias de autorización por rol</p>
            </div>
          </div>
          <div class="phase-progress-mini">
            <div class="mini-bar"><div class="mini-fill" style="background:#6366f1;"></div></div>
            <div class="mini-text">0/5 (0%)</div>
          </div>
        </div>

        <div class="task-list">
          <!-- Task 3.1 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t3-1">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">3.1 Controlador de Autenticación y Emisión de JWT (<code>src/controllers/Auth.php</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/src/controllers/Auth.php</span>
                  <span class="tag tag-critical">Seguridad JWT 10%</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Punto de entrada de seguridad para la verificación de credenciales de usuario y expedición de tokens de sesión.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Recibe correo y contraseña en una petición POST. Consulta a la capa de datos para obtener el usuario y su hash, valida la coincidencia mediante <code>password_verify()</code> y, si es válida, genera y firma un token JWT con algoritmo HS256 conteniendo los datos de identidad y el rol (Admin, Vendedor, Despachador, Cliente) con una vigencia de 8 horas.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Extraer correo y contraseña del cuerpo de la petición.</li>
                    <li>Solicitar los datos a Data mediante <code>DataService->get('/usuarios/email/' . $email)</code>.</li>
                    <li>Si no existe el usuario o la contraseña no coincide con el hash, emitir código HTTP 401 Unauthorized.</li>
                    <li>Construir el payload del token con emisor (iss), tiempo de emisión (iat), expiración (exp), identificador de usuario (sub), correo y rol.</li>
                    <li>Firmar con la clave secreta mediante <code>Firebase\\JWT\\JWT::encode()</code> y retornar el token y perfil del usuario en JSON con código 200.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Credenciales válidas retornan un token JWT descifrable con los claims correctos; credenciales incorrectas reciben 401 sin revelar si falló el correo o la clave.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 3.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t3-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">3.2 Middleware de Verificación JWT en <code>src/app/App.php</code></span>
                <div class="task-tags"><span class="tag tag-file">Business/src/app/App.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Filtro de inspección de cabeceras HTTP que intercepta todas las peticiones hacia rutas protegidas.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Verifica la existencia y validez de la cabecera <code>Authorization: Bearer &lt;token&gt;</code>, comprueba la firma criptográfica y la vigencia temporal. Excluye de este requisito las rutas públicas como login, catálogo general y documentación de la API.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Integrar el middleware <code>JimTools\\JwtAuth\\Middleware\\JwtAuthentication</code> en la aplicación Slim.</li>
                    <li>Configurar la regla de exclusión de rutas (<code>RequestPathRule</code>) indicando las rutas que no requieren token.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Cualquier petición sin token o con token alterado hacia un endpoint protegido es rechazada automáticamente antes de alcanzar el controlador.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 3.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t3-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">3.3 Middleware de Autorización por Roles (RBAC)</span>
                <div class="task-tags"><span class="tag tag-critical">Control de Permisos</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Guardia de seguridad que verifica si el usuario autenticado tiene el perfil adecuado para la acción solicitada.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Inspecciona el claim <code>rol</code> contenido en el token validado. Si un usuario con rol 'Cliente' intenta registrar una venta o acceder a los reportes administrativos, el middleware detiene la ejecución y responde con código HTTP 403 Forbidden.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Crear una clase middleware o función que reciba una lista de roles permitidos (ej. <code>['Administrador', 'Vendedor']</code>).</li>
                    <li>Extraer los atributos del token decodificado de la petición.</li>
                    <li>Comparar el rol del usuario con los roles autorizados; si no pertenece, emitir código 403 en JSON.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Un usuario autenticado con rol no facultado no puede ejecutar operaciones restringidas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 3.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t3-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">3.4 Manejador de Error para <code>AuthorizationException</code></span>
                <div class="task-tags"><span class="tag tag-rubric">Manejo HTTP</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Controlador de captura global de errores de autenticación de Slim.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Captura cualquier fallo lanzado por el middleware de autenticación (como tokens expirados o firmas no concordantes) y retorna una respuesta JSON estandarizada con código 401 Unauthorized.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Registrar el error handler en <code>App.php</code> asociando la clase <code>AuthorizationException</code>.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    El cliente recibe un mensaje JSON legible como <code>{"error": "Token inválido o ausente."}</code>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 3.5 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t3-5">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">3.5 Endpoint de Verificación de Sesión Activa</span>
                <div class="task-tags"><span class="tag tag-file">Business/src/controllers/Auth.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Ruta de diagnóstico y confirmación de sesión para Angular y la app móvil.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Ruta <code>GET /api/auth/verificar</code> que confirma si el token almacenado en el almacenamiento local del cliente sigue vigente y devuelve la identidad del usuario activo.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Mapear la ruta bajo la protección del middleware JWT y devolver los claims decodificados.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Permite a los guards de Angular verificar la autenticidad del usuario al recargar la página.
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
            <div class="phase-number" style="background:#6366f1;">4</div>
            <div>
              <h3>Fase 4: Reglas Declarativas de Validación con Respect/Validation</h3>
              <p>Validación estricta de datos de entrada con código 422 Unprocessable Entity en <code>src/Validators/</code></p>
            </div>
          </div>
          <div class="phase-progress-mini">
            <div class="mini-bar"><div class="mini-fill" style="background:#6366f1;"></div></div>
            <div class="mini-text">0/5 (0%)</div>
          </div>
        </div>

        <div class="task-list">
          <!-- Task 4.1 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t4-1">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.1 Validador de Prendas de Ropa (<code>src/Validators/PrendaValidator.php</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/src/Validators/PrendaValidator.php</span>
                  <span class="tag tag-critical">Dominio Ropa</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Conjunto de reglas de negocio que aseguran la consistencia técnica y comercial de las prendas creadas o editadas.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Verifica que el nombre tenga entre 3 y 120 caracteres, que el código de estilo sea alfanumérico, que la categoría sea un entero positivo existente, que los géneros coincidan con los admitidos ('Hombre', 'Mujer', 'Unisex', 'Infantil'), que los precios sean valores numéricos positivos y aplica la regla de negocio comercial: <em>el precio de venta debe ser obligatoriamente superior al precio de costo</em>.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Construir el esquema de validación encadenando las reglas de <code>Respect\\Validation\\Validator</code>.</li>
                    <li>Ejecutar la validación dentro de un bloque try-catch capturando <code>NestedValidationException</code>.</li>
                    <li>Agregar la comprobación lógica de margen de ganancia (precio venta > costo).</li>
                    <li>Retornar un arreglo asociativo con los errores detectados; si está vacío, los datos son válidos.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Si se intenta crear una prenda con precio de venta menor al costo, debe rechazarse con un mensaje descriptivo.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 4.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t4-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.2 Validador de Ventas y Facturación (<code>src/Validators/VentaValidator.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Business/src/Validators/VentaValidator.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Módulo de validación de las transacciones comerciales antes de procesar pagos y reservas de stock.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Verifica la presencia obligatoria del cliente, valida que el método de pago pertenezca a la lista admitida ('Efectivo', 'Tarjeta', 'SINPE_Movil', 'Transferencia') y comprueba que el arreglo de artículos (items) no esté vacío, verificando que cada artículo tenga un identificador de variante y una cantidad entera mayor a cero.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Validar los campos principales de la venta.</li>
                    <li>Iterar sobre el listado de partidas comprobando que cada una posea identificador de variante y cantidad válida.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Una venta sin partidas o con cantidades cero o negativas es rechazada de inmediato.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 4.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t4-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.3 Validador de Envíos y Coordenadas GPS (<code>src/Validators/EnvioValidator.php</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/src/Validators/EnvioValidator.php</span>
                  <span class="tag tag-rubric">Mobile GPS</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Reglas de validación para las órdenes de despacho y los reportes de geolocalización móvil.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Valida que la dirección de entrega no esté vacía, que el estado del paquete pertenezca a los estados permitidos ('En_Preparacion', 'Recolectado', 'En_Ruta', 'Entregado', 'Devuelto') y comprueba que los valores de latitud estén en el rango [-90, 90] y longitud en el rango [-180, 180].
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Utilizar las reglas de rango numérico de Respect/Validation para validar las coordenadas terrestres.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Lecturas satelitales anómalas o fuera de rango geográfico son descartadas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 4.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t4-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.4 Validador de Credenciales de Acceso (<code>src/Validators/AuthValidator.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Business/src/Validators/AuthValidator.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Filtro inicial de datos para las peticiones de inicio de sesión.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Verifica que el correo cumpla el formato estándar de email y que la contraseña enviada no esté vacía y tenga una longitud mínima de 6 caracteres.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Aplicar la regla <code>v::email()</code> para el correo y longitud mínima para la contraseña.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Previene consultas innecesarias a la base de datos si la entrada ni siquiera tiene formato de correo.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 4.5 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t4-5">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.5 Estandarización de Respuestas de Error (Código 422)</span>
                <div class="task-tags"><span class="tag tag-rubric">Manejo HTTP</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Convención uniforme de respuesta HTTP ante datos semánticamente inválidos (422 Unprocessable Entity).
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Cuando cualquier validador detecta errores en los campos, el controlador detiene el flujo y retorna una respuesta con código 422 y un objeto JSON que detalla campo por campo qué regla se incumplió para que el frontend en Angular pueda resaltar los inputs correspondientes.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Estructurar la respuesta bajo la clave <code>"errores"</code> con el listado asociativo de mensajes.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    El cliente recibe un diagnóstico exacto de qué dato corregir en el formulario.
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
            <div class="phase-number" style="background:#6366f1;">5</div>
            <div>
              <h3>Fase 5: Controladores de Negocio y Orquestación de Flujos</h3>
              <p>Endpoints públicos en <code>src/controllers/</code> consumidos por Angular y la app móvil</p>
            </div>
          </div>
          <div class="phase-progress-mini">
            <div class="mini-bar"><div class="mini-fill" style="background:#6366f1;"></div></div>
            <div class="mini-text">0/6 (0%)</div>
          </div>
        </div>

        <div class="task-list">
          <!-- Task 5.1 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t5-1">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.1 Controlador de Catálogo y Prendas (<code>src/controllers/PrendaController.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Business/src/controllers/PrendaController.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Fachada de exposición de las prendas para la tienda pública y el panel de administración.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Expone la ruta pública <code>GET /api/catalogo</code> para que los clientes exploren los artículos; y expone las rutas protegidas para crear, modificar o eliminar prendas exigiendo el rol 'Administrador' y validando los datos con <code>PrendaValidator</code> antes de enviarlos a Data.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>En el método de creación, ejecutar primero <code>PrendaValidator::validar()</code>; si hay errores, responder con 422.</li>
                    <li>Si los datos son válidos, transferir la carga a <code>DataService->post('/prendas', $body)</code> y retransmitir la respuesta generada.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Los datos que llegan a Data ya se encuentran 100% verificados y depurados.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 5.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t5-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.2 Controlador de Ventas y Facturación (<code>src/controllers/VentaController.php</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/src/controllers/VentaController.php</span>
                  <span class="tag tag-critical">Lógica Financiera</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Orquestador del flujo comercial de compra y facturación.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Recibe la solicitud de venta, valida las partidas con <code>VentaValidator</code>, calcula de forma centralizada el subtotal, el impuesto sobre el valor agregado (IVA del 13%) y el total; genera un folio único consecutivo de factura (ej. <code>FAC-2026-0001</code>) y despacha la transacción a la capa de datos para que el Stored Procedure descuente el inventario de forma atómica.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Validar la carga con el validador de ventas.</li>
                    <li>Calcular subtotales por artículo e impuesto general sobre el total.</li>
                    <li>Asignar el folio de facturación y el identificador del usuario que atendió la venta.</li>
                    <li>Despachar hacia <code>DataService->post('/ventas/procesar', $datosVenta)</code>.</li>
                    <li>Retornar código 201 si la venta se completó, o propagar el código 400 si el Stored Procedure reportó stock insuficiente.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Las operaciones matemáticas de impuestos y totales coinciden con exactitud contable en la factura final.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 5.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t5-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.3 Controlador de Envíos y Logística (<code>src/controllers/EnvioController.php</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/src/controllers/EnvioController.php</span>
                  <span class="tag tag-rubric">Mobile App</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Módulo de gestión de entregas a domicilio y rastreo en vivo.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Expone la consulta pública por guía para que los compradores rastreen su paquete; y expone el endpoint protegido para que los repartidores actualicen sus coordenadas GPS y estado de entrega desde la app móvil.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Validar coordenadas y estado mediante <code>EnvioValidator</code>.</li>
                    <li>Transferir la actualización a <code>DataService->put('/envios/' . $id . '/gps', $body)</code>.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    La posición en el mapa del cliente se refresca con las coordenadas reportadas por el chofer.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 5.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t5-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.4 Controlador de Reportes y Métricas (<code>src/controllers/ReportesController.php</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/src/controllers/ReportesController.php</span>
                  <span class="tag tag-rubric">Reportes UCR</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Consolidador analítico de desempeño comercial para la gerencia de la PYME.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Consume los datos precalculados por los Stored Procedures en Data y los estructura en series temporales y categorías listas para alimentar componentes de gráficos interactivos en Angular.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Proteger las rutas con el middleware de rol 'Administrador'.</li>
                    <li>Solicitar las métricas a los endpoints correspondientes de Data y devolverlas en formato JSON optimizado para visualizaciones.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Los 4 reportes obligatorios entregan datos consistentes para el dashboard web.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 5.5 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t5-5">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.5 Consulta de Stock por Código de Barras (Escáner Móvil)</span>
                <div class="task-tags"><span class="tag tag-rubric">Mobile Hardware</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Servicio de lectura rápida de prendas para la cámara del dispositivo móvil.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Endpoint <code>GET /api/inventario/barcode/{codigo}</code> que permite a los vendedores escanear la etiqueta de una prenda y conocer al instante las existencias en todas las tallas y colores.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Sanitizar el código recibido y consultar a Data delegando en <code>DataService->get('/inventario/barcode/' . $codigo)</code>.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Tiempos de respuesta inferiores a 100ms para asegurar una experiencia fluida al escanear.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 5.6 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t5-6">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.6 Mapeo Completo de Rutas en <code>src/app/routes.php</code></span>
                <div class="task-tags"><span class="tag tag-file">Business/src/app/routes.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Enrutador principal de la fachada de negocio.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Organiza las rutas bajo el prefijo <code>/api</code>, aplicando los middlewares de autenticación JWT y los guardias de rol según el privilegio requerido por cada recurso.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Agrupar las rutas utilizando las funciones de grupos de Slim (<code>$app->group('/api', ...)</code>).</li>
                    <li>Asignar middlewares de rol individualmente a las rutas sensibles.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Toda la superficie de la API queda protegida de forma declarativa y predecible.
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
            <div class="phase-number" style="background:#6366f1;">6</div>
            <div>
              <h3>Fase 6: Pruebas Unitarias (PHPUnit) y Documentación Swagger / OpenAPI</h3>
              <p>Verificación de servicios de negocio con mocks y especificación formal de la API</p>
            </div>
          </div>
          <div class="phase-progress-mini">
            <div class="mini-bar"><div class="mini-fill" style="background:#6366f1;"></div></div>
            <div class="mini-text">0/4 (0%)</div>
          </div>
        </div>

        <div class="task-list">
          <!-- Task 6.1 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t6-1">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">6.1 Configurar el Entorno de Testing (<code>Business/phpunit.xml</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/phpunit.xml</span>
                  <span class="tag tag-rubric">Pruebas Unitarias 20%</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Archivo de configuración XML del ejecutor de pruebas automatizadas PHPUnit.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Define la suite de pruebas unitarias, el bootstrap de autocarga de clases y los colores de salida en terminal.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Indicar que el bootstrap es <code>vendor/autoload.php</code>.</li>
                    <li>Crear una testsuite apuntando al directorio <code>tests/</code>.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    El comando <code>composer test</code> inicia y ejecuta la suite de pruebas sin errores de configuración.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 6.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t6-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">6.2 Pruebas Unitarias de Validadores (<code>tests/PrendaValidatorTest.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Business/tests/PrendaValidatorTest.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Casos de prueba automatizados para verificar la solidez de las reglas de negocio.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Comprueba que los validadores acepten datos correctos y rechacen datos incompletos, precios negativos, tallas no reconocidas o precios de venta menores al costo.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Extender de <code>PHPUnit\\Framework\\TestCase</code>.</li>
                    <li>Crear métodos de test probando casos válidos (asertando que el arreglo de errores esté vacío) y casos inválidos (asertando que contenga las claves de error esperadas).</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Todos los casos de prueba deben ejecutarse y reportar estado en verde (OK).
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 6.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t6-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">6.3 Pruebas de <code>DataService</code> con Mocks de Guzzle</span>
                <div class="task-tags"><span class="tag tag-file">Business/tests/DataServiceTest.php</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Prueba unitaria aislada que simula respuestas de red sin depender de que el servicio de datos esté encendido.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Emplea el componente <code>GuzzleHttp\\Handler\\MockHandler</code> para encolar respuestas fingidas (ej. 200 OK con JSON de prendas, 404 Not Found) y verificar que el cliente procese los códigos y cuerpos adecuadamente.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Configurar un MockHandler con respuestas predefinidas.</li>
                    <li>Inyectar el handler en el cliente y comprobar que <code>DataService</code> retorne las respuestas esperadas.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Las pruebas del cliente HTTP corren velozmente en memoria de forma autónoma.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 6.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t6-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">6.4 Documentación de la API con Swagger / OpenAPI 3.0</span>
                <div class="task-tags">
                  <span class="tag tag-file">docs/swagger_business.yaml</span>
                  <span class="tag tag-rubric">Documentación API</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Contrato técnico formal y navegable que documenta todos los endpoints públicos de la solución.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Especifica las URLs, los métodos HTTP, los parámetros de entrada, los esquemas JSON de request y response, los esquemas de seguridad basados en <code>Bearer JWT</code> y los códigos de error posibles.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Redactar el archivo OpenAPI 3.0 documentando cada ruta del microservicio de negocio.</li>
                    <li>Definir los componentes de esquema (Prenda, Venta, Envio, Usuario) y los esquemas de seguridad.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    El archivo debe validarse con éxito en Swagger UI / Postman sin errores de sintaxis.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- FASE 7 -->
      <div class="phase-card">
        <div class="phase-header">
          <div class="phase-title-group">
            <div class="phase-number" style="background:#6366f1;">7</div>
            <div>
              <h3>Fase 7: Despliegue en Docker, Pruebas End-to-End y Rúbrica UCR</h3>
              <p>Orquestación en puerto 9090 y validación de la cadena completa Frontend &rarr; Business &rarr; Data &rarr; MySQL</p>
            </div>
          </div>
          <div class="phase-progress-mini">
            <div class="mini-bar"><div class="mini-fill" style="background:#6366f1;"></div></div>
            <div class="mini-text">0/4 (0%)</div>
          </div>
        </div>

        <div class="task-list">
          <!-- Task 7.1 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t7-1">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">7.1 Construir y Desplegar el Contenedor <code>webnegocio</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">docker-compose.yml</span>
                  <span class="tag tag-rubric">Docker Compose</span>
                </div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Puesta en marcha del microservicio de negocio dentro del ecosistema Docker Compose.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Compila la imagen, enlaza la red interna con el contenedor <code>webdatos</code> y publica el puerto 9090 hacia el anfitrión.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Levantar el contenedor con Docker Compose.</li>
                    <li>Revisar los logs para confirmar que el servidor web se encuentra operativo.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    El servicio responde en el puerto 9090 a peticiones locales.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 7.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t7-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">7.2 Prueba End-to-End de Autenticación y Consumo Protegido</span>
                <div class="task-tags"><span class="tag tag-critical">Flujo Completo</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Verificación integral del flujo de seguridad y consulta entre todas las capas de la arquitectura.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Comprueba que un cliente pueda autenticarse mediante POST a <code>/api/auth/login</code>, obtener su token JWT y luego consultar un endpoint protegido como <code>GET /api/prendas</code> adjuntando la cabecera <code>Authorization: Bearer &lt;token&gt;</code>, verificando que Business consulte internamente a Data y Data consulte a MySQL de manera transparente.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Ejecutar la petición de inicio de sesión con Postman o curl extrayendo el token.</li>
                    <li>Enviar la segunda petición con el token en la cabecera correspondiente y verificar el retorno de datos.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    La cadena multicapa funciona de extremo a extremo sin fugas de información interna.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 7.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t7-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">7.3 Ejecución Automatizada de Pruebas en el Contenedor</span>
                <div class="task-tags"><span class="tag tag-rubric">PHPUnit</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Ejecución de la batería de pruebas dentro del entorno de producción reproducido por Docker.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Verifica que las pruebas unitarias se ejecuten exitosamente con el comando <code>composer test</code> dentro del contenedor en ejecución.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Ejecutar el comando de ejecución interactivo de Docker Compose para correr PHPUnit dentro de <code>webnegocio</code>.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    Reporte de PHPUnit indicando 100% de aserciones exitosas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Task 7.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t7-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">7.4 Auditoría de Cumplimiento de la Rúbrica UCR</span>
                <div class="task-tags"><span class="tag tag-critical">Evaluación 30%</span></div>
              </div>

              <div class="guide-box">
                <div class="guide-section">
                  <span class="guide-badge badge-que-es">¿Qué es?</span>
                  <p class="guide-text">
                    Revisión de conformidad técnica final con respecto a los requisitos evaluables del curso IF0009.
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-que-hace">¿Qué hace?</span>
                  <p class="guide-text">
                    Garantiza la obtención de la puntuación en API REST / Back-end (20%), Seguridad JWT y Roles (10%), Pruebas Unitarias y Documentación Técnica (8%).
                  </p>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-como">¿Cómo implementarlo?</span>
                  <ol class="guide-list">
                    <li>Comprobar que todas las rutas apliquen códigos HTTP estandarizados y validaciones declarativas.</li>
                    <li>Comprobar que los roles impidan efectivamente accesos no autorizados.</li>
                    <li>Comprobar la existencia del archivo de especificación Swagger.</li>
                  </ol>
                </div>
                <div class="guide-section">
                  <span class="guide-badge badge-criterios">Criterios de Verificación</span>
                  <p class="guide-text">
                    El proyecto satisface plenamente las exigencias académicas y éticas de la Universidad de Costa Rica.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Matriz de Endpoints Públicos de Business -->
    <section id="endpoints" class="section-card">
      <h2 class="section-title">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
        3. Especificación de Endpoints Públicos de Business (Puerto 9090)
      </h2>
      <p style="color:var(--text-muted); margin-bottom:16px;">
        Esta tabla define los contratos de comunicación que el estudiante debe exponer hacia el Frontend en Angular y la aplicación móvil:
      </p>

      <table class="styled-table">
        <thead>
          <tr>
            <th>Método</th>
            <th>Ruta de la API</th>
            <th>Rol Requerido</th>
            <th>Descripción Funcional</th>
            <th>Códigos HTTP</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="badge-method method-post">POST</span></td>
            <td><code>/api/auth/login</code></td>
            <td><span class="pill" style="color:#0f172a; background:#e2e8f0;">Público</span></td>
            <td>Autenticación y generación de JWT con claims de identidad y rol</td>
            <td>200, 401, 422</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/auth/verificar</code></td>
            <td><span class="pill" style="color:#fff; background:#6366f1;">Cualquier Rol</span></td>
            <td>Valida vigencia del token y retorna la identidad de sesión activa</td>
            <td>200, 401</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/catalogo</code></td>
            <td><span class="pill" style="color:#0f172a; background:#e2e8f0;">Público</span></td>
            <td>Catálogo de ropa filtrable por categoría, género y precio</td>
            <td>200</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/prendas</code></td>
            <td><span class="pill" style="color:#fff; background:#10b981;">Admin, Vendedor</span></td>
            <td>Gestión de prendas con paginación, filtros y niveles de stock</td>
            <td>200, 401, 403</td>
          </tr>
          <tr>
            <td><span class="badge-method method-post">POST</span></td>
            <td><code>/api/prendas</code></td>
            <td><span class="pill" style="color:#fff; background:#ef4444;">Admin</span></td>
            <td>Creación de prenda con validación declarativa y variantes de tallas</td>
            <td>201, 401, 403, 422</td>
          </tr>
          <tr>
            <td><span class="badge-method method-put">PUT</span></td>
            <td><code>/api/prendas/{id}</code></td>
            <td><span class="pill" style="color:#fff; background:#ef4444;">Admin</span></td>
            <td>Actualización de datos generales o precios de una prenda</td>
            <td>200, 401, 403, 404, 422</td>
          </tr>
          <tr>
            <td><span class="badge-method method-delete">DELETE</span></td>
            <td><code>/api/prendas/{id}</code></td>
            <td><span class="pill" style="color:#fff; background:#ef4444;">Admin</span></td>
            <td>Baja lógica de prenda en catálogo</td>
            <td>200, 401, 403, 404</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/inventario/barcode/{codigo}</code></td>
            <td><span class="pill" style="color:#fff; background:#10b981;">Vendedor, Chofer, Admin</span></td>
            <td>Escaneo de código de barras para la cámara móvil</td>
            <td>200, 401, 404</td>
          </tr>
          <tr>
            <td><span class="badge-method method-post">POST</span></td>
            <td><code>/api/ventas</code></td>
            <td><span class="pill" style="color:#fff; background:#10b981;">Vendedor, Admin</span></td>
            <td>Registra venta, calcula IVA 13% y descuenta stock atómicamente</td>
            <td>201, 400, 401, 422, 502</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/envios/tracking/{guia}</code></td>
            <td><span class="pill" style="color:#0f172a; background:#e2e8f0;">Público / Cliente</span></td>
            <td>Consulta de estado del envío y coordenadas para mapa de rastreo</td>
            <td>200, 404</td>
          </tr>
          <tr>
            <td><span class="badge-method method-put">PUT</span></td>
            <td><code>/api/envios/{id}/gps</code></td>
            <td><span class="pill" style="color:#fff; background:#f59e0b;">Despachador, Admin</span></td>
            <td>Actualiza coordenadas GPS del chofer en tiempo real desde móvil</td>
            <td>200, 401, 403, 422</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/reportes/stock-critico</code></td>
            <td><span class="pill" style="color:#fff; background:#ef4444;">Admin</span></td>
            <td>Reporte 1: Prendas y tallas con existencias bajas</td>
            <td>200, 401, 403</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/reportes/ventas-periodo</code></td>
            <td><span class="pill" style="color:#fff; background:#ef4444;">Admin</span></td>
            <td>Reporte 2: Ventas por fechas y categorías de ropa</td>
            <td>200, 401, 403</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/reportes/rendimiento-envios</code></td>
            <td><span class="pill" style="color:#fff; background:#ef4444;">Admin</span></td>
            <td>Reporte 3: Tiempos de entrega y ratio de envíos a tiempo</td>
            <td>200, 401, 403</td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/reportes/top-prendas</code></td>
            <td><span class="pill" style="color:#fff; background:#ef4444;">Admin</span></td>
            <td>Reporte 4: Las 10 prendas más vendidas y rentabilidad</td>
            <td>200, 401, 403</td>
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
        <li><strong>API REST / Back-end (20%):</strong> Arquitectura de microservicios desacoplada con cliente Guzzle, validaciones declarativas con Respect/Validation y pruebas unitarias con PHPUnit.</li>
        <li><strong>Seguridad (JWT y Roles) (10%):</strong> Autenticación basada en tokens JWT firmados con HS256, expiración configurable, autorización RBAC (Administrador, Vendedor, Despachador, Cliente) y hash de contraseñas seguro con bcrypt.</li>
        <li><strong>Módulo de Reportes:</strong> Integración de los 4 reportes interactivos de métricas con respuestas JSON preparadas para Angular y móvil.</li>
        <li><strong>Documentación y Manuales (8%):</strong> Especificación formal de la API con Swagger / OpenAPI.</li>
      </ul>
    </section>

  </div>

  <!-- Toast Message -->
  <div id="toast" class="toast">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a5b4fc" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
    <span class="toast-msg">Mensaje</span>
  </div>

  <script>
    ${getCommonJS('armarix_business_progress')}
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, '../docs/guia_business.html'), htmlContent, 'utf8');
console.log('docs/guia_business.html generated without code successfully.');
