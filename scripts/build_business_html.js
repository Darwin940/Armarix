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
  <title>Guía Técnica de Implementación: Capa de Negocio (Business Service) | Armarix</title>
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
        <span class="pill">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 7h-7L10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2z"></path></svg>
          Microservicio: Business/
        </span>
        <span class="pill">Stack: PHP 8.2+ / Slim 4 / Firebase JWT / Respect Validation / Guzzle / PHPUnit</span>
        <span class="pill">Contenedor: web_negocio (webnegocio)</span>
        <span class="pill">Seguridad: JWT + RBAC (Roles)</span>
      </div>

      <h1>Guía Técnica & Roadmap: Capa de Negocio (Business Service)</h1>
      <p>
        Esta guía interactiva detalla la implementación de la fachada de servicios y API Gateway para <strong>Armarix</strong>.
        La capa de negocio actúa como único punto de contacto para el Frontend Web (Angular) y la Aplicación Móvil,
        centralizando la autenticación con tokens JWT, autorización por roles (Admin, Vendedor, Despachador, Cliente),
        reglas de validación declarativas y orquestación con la capa de datos mediante GuzzleHttp.
      </p>

      <!-- Global Progress Dashboard -->
      <div class="progress-dashboard">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span style="font-weight:700; font-size:0.95rem; text-transform:uppercase; letter-spacing:0.05em;">Progreso de Implementación</span>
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
            <div class="stat-label">API REST & JWT Rúbrica</div>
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
        <input type="text" id="taskSearch" placeholder="Buscar tarea, archivo, regla (ej. JWT, Guzzle, Validator, Roles, PHPUnit)...">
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
      <p style="margin-bottom:16px;">
        La capa <strong>Business</strong> implementa el patrón <em>API Gateway / Fachada de Servicios</em>.
        Es la frontera de seguridad que protege la infraestructura interna y expone endpoints limpios para el
        Frontend en Angular y la aplicación móvil.
      </p>

      <div class="alert alert-warning">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
        <div>
          <strong>Regla de Oro: Cero Acceso Directo a MySQL</strong><br>
          La capa de negocio <em>no contiene credenciales de base de datos ni modelos Eloquent/PDO</em>.
          Toda consulta o mutación de datos debe pasar por <code>DataService.php</code> mediante peticiones HTTP internas hacia <code>http://webdatos:80</code>.
        </div>
      </div>

      <h3 style="margin:24px 0 12px 0; font-size:1.15rem;">Organización Recomendada del Directorio <code>Business/</code></h3>
      <div class="code-wrapper">
        <div class="code-header">
          <span>Estructura de Directorios - Microservicio Business</span>
          <button class="copy-btn">Copiar</button>
        </div>
        <pre>Business/
├── Dockerfile                  # Imagen PHP 8.2-apache con mod_rewrite y Composer
├── composer.json               # Dependencias: slim, php-di, guzzlehttp, respect/validation, firebase/php-jwt
├── phpunit.xml                 # Configuración de pruebas unitarias con PHPUnit
├── public/
│   └── index.php               # Front Controller Apache
├── tests/                      # Suite de pruebas unitarias
│   ├── DataServiceTest.php     # Tests de cliente HTTP con MockHandler de Guzzle
│   ├── PrendaValidatorTest.php # Tests de reglas de validación de prendas
│   └── VentaValidatorTest.php  # Tests de reglas de validación de ventas
└── src/
    ├── app/
    │   ├── App.php             # Bootstrap de Slim 4, Middleware JWT, CORS y Manejo de Errores
    │   ├── config.php          # Configuración de URLs internas (DATA_SERVICE_URL) y clave secreta JWT
    │   └── routes.php          # Definición de rutas públicas y protegidas con roles (/api/...)
    ├── controllers/            # Controladores de orquestación de negocio
    │   ├── Auth.php            # Login, emisión y verificación de token JWT
    │   ├── PrendaController.php   # Catálogo público, gestión de ropa y stock
    │   ├── VentaController.php    # Validación de ventas, cálculo de IVA y despacho a Data
    │   ├── EnvioController.php    # Asignación de despachos y rastreo GPS desde móvil
    │   └── ReportesController.php # Consumo y formateo de reportes analíticos
    ├── Services/
    │   └── DataService.php     # Cliente GuzzleHttp para comunicar con la capa Data (8080)
    └── Validators/             # Reglas declarativas con Respect\\Validation
        ├── AuthValidator.php
        ├── PrendaValidator.php
        ├── VentaValidator.php
        └── EnvioValidator.php</pre>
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
                <span class="task-title">1.1 Definir Dependencias en <code>Business/composer.json</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/composer.json</span>
                  <span class="tag tag-rubric">API REST & JWT</span>
                </div>
              </div>
              <p class="task-desc">
                Instalar Slim 4, PHP-DI, Guzzle 7/8, Respect Validation 2/3, Firebase JWT y JimTools JWT Auth.
                En el apartado <code>require-dev</code> incluir PHPUnit 12 para pruebas unitarias.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>Business/composer.json</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>{
    "name": "armarix/business-service",
    "description": "API Gateway y Microservicio de Negocio para Armarix PYMES",
    "require": {
        "slim/slim": "^4.15",
        "slim/psr7": "^1.8",
        "php-di/php-di": "^7.1",
        "vlucas/phpdotenv": "^5.6",
        "guzzlehttp/guzzle": "^7.8 || ^8.0",
        "respect/validation": "^2.3 || ^3.0",
        "firebase/php-jwt": "^7.2",
        "jimtools/jwt-auth": "^3.0"
    },
    "require-dev": {
        "phpunit/phpunit": "^11.0 || ^12.0"
    },
    "autoload": {
        "psr-4": {
            "App\\\\": "src/"
        }
    },
    "autoload-dev": {
        "psr-4": {
            "App\\\\Tests\\\\": "tests/"
        }
    },
    "scripts": {
        "test": "phpunit"
    }
}</pre>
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
                <span class="task-title">1.2 Configurar el Dockerfile de la Capa de Negocio</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/Dockerfile</span>
                  <span class="tag tag-rubric">Dockerización 10%</span>
                </div>
              </div>
              <p class="task-desc">
                Crear el contenedor Apache/PHP 8.2 con mod_rewrite activado, DocumentRoot configurado a <code>/var/www/html/public</code>
                e instalación de extensiones necesarias para comunicación segura (curl, mbstring, openssl).
              </p>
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
              <p class="task-desc">
                Centralizar la clave de firma JWT (<code>$_ENV['KEY']</code>), la URL interna del microservicio de datos
                (<code>DATA_SERVICE_URL=http://webdatos:80</code>) y el origen permitido de CORS.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>Business/src/app/config.php</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>&lt;?php

$container->set('jwt_secret', function() {
    return $_ENV['KEY'] ?? 'armarix_super_secret_jwt_key_2026';
});

$container->set('data_service_url', function() {
    return $_ENV['DATA_SERVICE_URL'] ?? 'http://webdatos:80';
});

$container->set('cors_origin', function() {
    return $_ENV['CORS_ALLOWED_ORIGIN'] ?? 'http://localhost:4200';
});</pre>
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
                  <span class="tag tag-critical">Integración Angular</span>
                </div>
              </div>
              <p class="task-desc">
                Responder a preflight requests HTTP <code>OPTIONS</code> con código 204 y agregar cabeceras
                <code>Access-Control-Allow-Origin</code>, <code>Authorization</code> y <code>Content-Type</code> para evitar bloqueos en el navegador.
              </p>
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
                <span class="task-title">2.1 Crear la Clase <code>DataService.php</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/src/Services/DataService.php</span>
                  <span class="tag tag-critical">Comunicación Microservicios</span>
                </div>
              </div>
              <p class="task-desc">
                Implementar la clase encargada de despachar peticiones HTTP hacia el microservicio <code>webdatos:80</code>.
                Debe inyectarse con la URL base del contenedor y configurar un timeout máximo de 5 segundos.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>Business/src/Services/DataService.php</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>&lt;?php
declare(strict_types=1);

namespace App\\Services;

use GuzzleHttp\\Client;
use GuzzleHttp\\Exception\\ConnectException;
use GuzzleHttp\\Exception\\RequestException;
use Psr\\Http\\Message\\ResponseInterface;

class DataService
{
    private Client $client;

    public function __construct(string $baseUrl)
    {
        $this->client = new Client([
            'base_uri' => rtrim($baseUrl, '/') . '/',
            'timeout'  => 5.0,
            'headers'  => [
                'Accept'       => 'application/json',
                'Content-Type' => 'application/json',
            ],
            'http_errors' => false // Para capturar códigos 4xx y 5xx sin lanzar excepción inmediata
        ]);
    }

    public function get(string $endpoint, array $queryParams = []): ResponseInterface
    {
        return $this->client->get($endpoint, ['query' => $queryParams]);
    }

    public function post(string $endpoint, array $body = []): ResponseInterface
    {
        return $this->client->post($endpoint, ['json' => $body]);
    }

    public function put(string $endpoint, array $body = []): ResponseInterface
    {
        return $this->client->put($endpoint, ['json' => $body]);
    }

    public function delete(string $endpoint): ResponseInterface
    {
        return $this->client->delete($endpoint);
    }
}</pre>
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
              <p class="task-desc">
                Registrar <code>DataService::class</code> en el contenedor de inyección para que los controladores
                puedan recibirlo automáticamente en sus constructores.
              </p>
            </div>
          </div>

          <!-- Task 2.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t2-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">2.3 Manejo de Errores 502 Bad Gateway</span>
                <div class="task-tags"><span class="tag tag-rubric">Manejo HTTP</span></div>
              </div>
              <p class="task-desc">
                Si la capa de datos está apagada o no responde, <code>DataService</code> o el controlador deben atrapar
                <code>ConnectException</code> y emitir una respuesta JSON 502 limpia informando que el servicio de persistencia no está disponible.
              </p>
            </div>
          </div>

          <!-- Task 2.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t2-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">2.4 Parsing Seguro de Respuestas JSON</span>
                <div class="task-tags"><span class="tag tag-file">Business/src/Services/DataService.php</span></div>
              </div>
              <p class="task-desc">
                Crear un método helper para decodificar el cuerpo de la respuesta con <code>json_decode(..., true, 512, JSON_THROW_ON_ERROR)</code>.
              </p>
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
                <span class="task-title">3.1 Controlador de Autenticación <code>src/controllers/Auth.php</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/src/controllers/Auth.php</span>
                  <span class="tag tag-critical">Seguridad JWT 10%</span>
                </div>
              </div>
              <p class="task-desc">
                Implementar el método <code>login()</code>. Recibe email y password, consulta a Data mediante
                <code>DataService::get('/usuarios/email/' . $email)</code>, verifica la contraseña con <code>password_verify()</code>
                y emite un token JWT con claims <code>sub</code> (ID usuario), <code>email</code>, <code>rol</code>, <code>nombre</code> y expiración (8 horas).
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>Business/src/controllers/Auth.php (Fragmento Emisión JWT)</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>&lt;?php
namespace App\\controllers;

use App\\Services\\DataService;
use Firebase\\JWT\\JWT;
use Psr\\Http\\Message\\ResponseInterface as Response;
use Psr\\Http\\Message\\ServerRequestInterface as Request;

class Auth
{
    private DataService $dataService;
    private string $jwtKey;

    public function __construct(DataService $dataService, string $jwtKey)
    {
        $this->dataService = $dataService;
        $this->jwtKey = $jwtKey;
    }

    public function login(Request $request, Response $response): Response
    {
        $body = (array)$request->getParsedBody();
        $email = trim($body['email'] ?? '');
        $password = (string)($body['password'] ?? '');

        // 1. Consultar a la capa de datos
        $dataRes = $this->dataService->get("usuarios/email/{$email}");
        if ($dataRes->getStatusCode() === 404) {
            $response->getBody()->write(json_encode(['error' => 'Credenciales inválidas.']));
            return $response->withStatus(401)->withHeader('Content-Type', 'application/json');
        }

        $usuario = json_decode((string)$dataRes->getBody(), true);

        // 2. Verificar hash de contraseña
        if (!password_verify($password, $usuario['password_hash'])) {
            $response->getBody()->write(json_encode(['error' => 'Credenciales inválidas.']));
            return $response->withStatus(401)->withHeader('Content-Type', 'application/json');
        }

        // 3. Generar token JWT con Claims de Rol
        $now = time();
        $payload = [
            'iss'    => 'Armarix_Business_API',
            'iat'    => $now,
            'exp'    => $now + (8 * 3600), // 8 Horas
            'sub'    => $usuario['id'],
            'email'  => $usuario['email'],
            'nombre' => $usuario['nombre'] . ' ' . $usuario['apellido'],
            'rol'    => $usuario['rol_nombre'] // 'Administrador', 'Vendedor', 'Despachador', 'Cliente'
        ];

        $jwt = JWT::encode($payload, $this->jwtKey, 'HS256');

        $response->getBody()->write(json_encode([
            'mensaje' => 'Autenticación exitosa',
            'token'   => $jwt,
            'usuario' => [
                'id'     => $usuario['id'],
                'nombre' => $usuario['nombre'],
                'email'  => $usuario['email'],
                'rol'    => $usuario['rol_nombre']
            ]
        ]));

        return $response->withStatus(200)->withHeader('Content-Type', 'application/json');
    }
}</pre>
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
              <p class="task-desc">
                Configurar <code>JimTools\\JwtAuth\\Middleware\\JwtAuthentication</code> con reglas de exclusión para rutas públicas
                como <code>/api/auth/login</code>, <code>/api/catalogo</code> y documentación Swagger.
              </p>
            </div>
          </div>

          <!-- Task 3.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t3-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">3.3 Middleware de Roles (RBAC) para Protección de Rutas</span>
                <div class="task-tags"><span class="tag tag-critical">Autorización por Rol</span></div>
              </div>
              <p class="task-desc">
                Crear middleware que inspecciona el claim <code>rol</code> decodificado en el token.
                Si un usuario con rol 'Cliente' intenta crear prendas o ver reportes administrativos, retornar <code>403 Forbidden</code> en JSON.
              </p>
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
              <p class="task-desc">
                Retornar código <code>401 Unauthorized</code> con mensaje <code>"Token inválido o ausente."</code> en formato JSON uniforme.
              </p>
            </div>
          </div>

          <!-- Task 3.5 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t3-5">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">3.5 Endpoint de Verificación y Refresh de Token</span>
                <div class="task-tags"><span class="tag tag-file">Business/src/controllers/Auth.php</span></div>
              </div>
              <p class="task-desc">
                Endpoint <code>GET /api/auth/verificar</code> que retorna la identidad y rol del usuario autenticado a partir del token.
              </p>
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
                <span class="task-title">4.1 Validador de Prendas de Ropa (<code>PrendaValidator.php</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/src/Validators/PrendaValidator.php</span>
                  <span class="tag tag-critical">Dominio Ropa</span>
                </div>
              </div>
              <p class="task-desc">
                Validar código de estilo alfanumérico, nombre no vacío (3 a 100 caracteres), precios positivos,
                géneros admitidos ('Hombre', 'Mujer', 'Unisex', 'Infantil') y array de variantes con tallas reconocidas ('XS', 'S', 'M', 'L', 'XL', 'XXL').
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>Business/src/Validators/PrendaValidator.php</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>&lt;?php
declare(strict_types=1);

namespace App\\Validators;

use Respect\\Validation\\Validator as v;
use Respect\\Validation\\Exceptions\\NestedValidationException;

class PrendaValidator
{
    public static function validar(array $data): array
    {
        $errores = [];

        $schema = v::key('nombre', v::stringType()->length(3, 120))
                   ->key('codigo_estilo', v::stringType()->alnum('-')->length(3, 30))
                   ->key('categoria_id', v::intVal()->positive())
                   ->key('marca', v::stringType()->length(2, 60))
                   ->key('precio_costo', v::numericVal()->positive())
                   ->key('precio_venta', v::numericVal()->positive())
                   ->key('genero', v::in(['Hombre', 'Mujer', 'Unisex', 'Infantil']), false);

        try {
            $schema->assert($data);
        } catch (NestedValidationException $e) {
            $errores = $e->getMessages();
        }

        // Regla de Negocio adicional: Precio de venta debe ser superior al de costo
        if (isset($data['precio_costo'], $data['precio_venta'])) {
            if ((float)$data['precio_venta'] &lt;= (float)$data['precio_costo']) {
                $errores['precio_venta'] = 'El precio de venta debe ser mayor al precio de costo.';
            }
        }

        return $errores;
    }
}</pre>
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
                <span class="task-title">4.2 Validador de Ventas (<code>VentaValidator.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Business/src/Validators/VentaValidator.php</span></div>
              </div>
              <p class="task-desc">
                Validar presencia de <code>cliente_id</code>, método de pago admitido ('Efectivo', 'Tarjeta', 'SINPE_Movil', 'Transferencia')
                y array <code>items</code> no vacío, verificando que cada item tenga <code>inventario_id</code> y <code>cantidad > 0</code>.
              </p>
            </div>
          </div>

          <!-- Task 4.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t4-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.3 Validador de Envíos y GPS (<code>EnvioValidator.php</code>)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/src/Validators/EnvioValidator.php</span>
                  <span class="tag tag-rubric">Mobile GPS</span>
                </div>
              </div>
              <p class="task-desc">
                Validar latitud entre -90 y 90, longitud entre -180 y 180, dirección de entrega no vacía
                y estados permitidos ('En_Preparacion', 'Recolectado', 'En_Ruta', 'Entregado', 'Devuelto').
              </p>
            </div>
          </div>

          <!-- Task 4.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t4-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.4 Validador de Credenciales (<code>AuthValidator.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Business/src/Validators/AuthValidator.php</span></div>
              </div>
              <p class="task-desc">
                Verificar formato RFC de email y longitud mínima de contraseña (6 caracteres).
              </p>
            </div>
          </div>

          <!-- Task 4.5 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t4-5">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">4.5 Estandarización de Respuesta 422 Unprocessable Entity</span>
                <div class="task-tags"><span class="tag tag-rubric">Manejo HTTP</span></div>
              </div>
              <p class="task-desc">
                Crear respuesta estándar con clave <code>"errores"</code> conteniendo el detalle de cada campo inválido.
              </p>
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
                <span class="task-title">5.1 Controlador <code>PrendaController.php</code> (Catálogo y Administración)</span>
                <div class="task-tags"><span class="tag tag-file">Business/src/controllers/PrendaController.php</span></div>
              </div>
              <p class="task-desc">
                Endpoint público <code>GET /api/catalogo</code> para clientes y tienda web.
                Endpoints protegidos (solo rol 'Administrador') para crear, modificar y eliminar prendas con validación previa.
              </p>
            </div>
          </div>

          <!-- Task 5.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t5-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.2 Controlador <code>VentaController.php</code> (Cálculo de Impuestos y Venta)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/src/controllers/VentaController.php</span>
                  <span class="tag tag-critical">Lógica Financiera</span>
                </div>
              </div>
              <p class="task-desc">
                Calcular subtotal, IVA del 13% y total; generar folio único de factura (ej. <code>FAC-2026-0001</code>);
                y despachar a Data vía <code>DataService::post('/ventas/procesar')</code> para que MySQL descuente el inventario atómicamente.
              </p>
            </div>
          </div>

          <!-- Task 5.3 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t5-3">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.3 Controlador <code>EnvioController.php</code> (Despachos y Tracking Móvil)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/src/controllers/EnvioController.php</span>
                  <span class="tag tag-rubric">Mobile App</span>
                </div>
              </div>
              <p class="task-desc">
                Endpoint para que el chofer/repartidor actualice su ubicación GPS en ruta desde la app móvil
                (<code>PUT /api/envios/{id}/gps</code>) y endpoint público para que el cliente consulte el estado de su paquete por guía.
              </p>
            </div>
          </div>

          <!-- Task 5.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t5-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.4 Controlador <code>ReportesController.php</code> (KPIs y Analítica)</span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/src/controllers/ReportesController.php</span>
                  <span class="tag tag-rubric">Reportes 4 Obligatorios</span>
                </div>
              </div>
              <p class="task-desc">
                Endpoints protegidos (rol 'Administrador') que consumen métricas desde Data y devuelven estructuras listas
                para graficar en Chart.js / ApexCharts en Angular (Stock crítico, Ventas por período, Rendimiento de envíos, Top prendas).
              </p>
            </div>
          </div>

          <!-- Task 5.5 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t5-5">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">5.5 Búsqueda de Inventario por Código de Barras (Cámara Móvil)</span>
                <div class="task-tags"><span class="tag tag-rubric">Mobile Hardware</span></div>
              </div>
              <p class="task-desc">
                Endpoint <code>GET /api/inventario/barcode/{codigo}</code> para alimentar el escáner de la cámara en la aplicación móvil de la tienda.
              </p>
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
              <p class="task-desc">
                Organizar rutas bajo el prefijo <code>/api</code> separando rutas públicas y protegidas con middleware de roles.
              </p>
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
                <span class="task-title">6.1 Configurar <code>Business/phpunit.xml</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">Business/phpunit.xml</span>
                  <span class="tag tag-rubric">Pruebas Unitarias 20%</span>
                </div>
              </div>
              <p class="task-desc">
                Configurar suite de tests con testsuite para validadores y servicios en el directorio <code>tests/</code>.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>Business/phpunit.xml</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre>&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;phpunit xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:noNamespaceSchemaLocation="https://schema.phpunit.de/11.0/phpunit.xsd"
         bootstrap="vendor/autoload.php"
         colors="true"&gt;
    &lt;testsuites&gt;
        &lt;testsuite name="Unit"&gt;
            &lt;directory&gt;tests&lt;/directory&gt;
        &lt;/testsuite&gt;
    &lt;/testsuites&gt;
&lt;/phpunit&gt;</pre>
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
                <span class="task-title">6.2 Pruebas Unitarias de Validadores (<code>PrendaValidatorTest.php</code>)</span>
                <div class="task-tags"><span class="tag tag-file">Business/tests/PrendaValidatorTest.php</span></div>
              </div>
              <p class="task-desc">
                Escribir tests que verifiquen el rechazo de prendas con precios negativos, géneros inválidos y
                la aceptación de cargas de datos con todas las variantes correctas.
              </p>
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
              <p class="task-desc">
                Utilizar <code>GuzzleHttp\\Handler\\MockHandler</code> para simular respuestas 200, 404 y 500 de la capa de datos
                sin requerir el contenedor MySQL encendido.
              </p>
            </div>
          </div>

          <!-- Task 6.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t6-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">6.4 Especificación OpenAPI / Swagger de la API</span>
                <div class="task-tags">
                  <span class="tag tag-file">docs/swagger_business.yaml</span>
                  <span class="tag tag-rubric">Documentación API</span>
                </div>
              </div>
              <p class="task-desc">
                Crear archivo OpenAPI 3.0 documentando los esquemas JSON de request y response,
                el header de seguridad <code>Authorization: Bearer &lt;token&gt;</code> y los códigos HTTP 200, 201, 401, 403, 404, 422 y 502.
              </p>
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
                <span class="task-title">7.1 Construir y Desplegar Contenedor <code>webnegocio</code></span>
                <div class="task-tags">
                  <span class="tag tag-file">docker-compose.yml</span>
                  <span class="tag tag-rubric">Docker Compose</span>
                </div>
              </div>
              <p class="task-desc">
                Ejecutar <code>docker compose up -d --build webnegocio</code> y comprobar con <code>docker compose logs webnegocio</code>
                que el microservicio responde en el puerto 9090.
              </p>
            </div>
          </div>

          <!-- Task 7.2 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t7-2">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">7.2 Prueba End-to-End de Login y Consulta con Token Bearer</span>
                <div class="task-tags"><span class="tag tag-critical">Flujo Completo</span></div>
              </div>
              <p class="task-desc">
                Solicitar token en <code>POST /api/auth/login</code> y luego consumir <code>GET /api/prendas</code>
                enviando el token en la cabecera <code>Authorization: Bearer &lt;token&gt;</code>.
              </p>
              <div class="code-wrapper">
                <div class="code-header">
                  <span>Prueba con curl en Terminal</span>
                  <button class="copy-btn">Copiar</button>
                </div>
                <pre># 1. Login y obtención del JWT
TOKEN=$(curl -s -X POST http://localhost:9090/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"admin@armarix.com", "password":"password123"}' | grep -o '"token":"[^"]*' | cut -d'"' -f4)

# 2. Consumo de endpoint protegido con el token obtenido
curl -i -X GET http://localhost:9090/api/prendas \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Accept: application/json"</pre>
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
                <span class="task-title">7.3 Ejecución Automatizada de la Suite de Pruebas Unitarias</span>
                <div class="task-tags"><span class="tag tag-rubric">PHPUnit</span></div>
              </div>
              <p class="task-desc">
                Ejecutar <code>docker compose exec webnegocio composer test</code> dentro del contenedor y verificar 100% de tests aprobados.
              </p>
            </div>
          </div>

          <!-- Task 7.4 -->
          <div class="task-item">
            <div class="task-checkbox-wrapper">
              <input type="checkbox" class="task-checkbox" data-id="biz-t7-4">
            </div>
            <div class="task-content">
              <div class="task-header">
                <span class="task-title">7.4 Verificación de Rúbrica UCR IF0009</span>
                <div class="task-tags"><span class="tag tag-critical">Evaluación 30%</span></div>
              </div>
              <p class="task-desc">
                Verificar cumplimiento de <strong>API REST / Back-end (20%)</strong>, <strong>Seguridad JWT y Roles (10%)</strong>
                y los requisitos de pruebas unitarias y Swagger.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Matriz de Endpoints Públicos de Business -->
    <section id="endpoints" class="section-card">
      <h2 class="section-title">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
        3. Matriz de Endpoints Públicos de Business (Puerto 9090)
      </h2>
      <p style="color:var(--text-muted); margin-bottom:16px;">
        Endpoints expuestos al Frontend en Angular y a la Aplicación Móvil bajo el prefijo <code>/api</code>:
      </p>

      <table class="styled-table">
        <thead>
          <tr>
            <th>Método</th>
            <th>Ruta de la API</th>
            <th>Rol Requerido</th>
            <th>Descripción & Acción</th>
            <th>Códigos HTTP</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="badge-method method-post">POST</span></td>
            <td><code>/api/auth/login</code></td>
            <td><span class="pill" style="color:#0f172a; background:#e2e8f0;">Público</span></td>
            <td>Autenticación y generación de JWT con claims de usuario y rol</td>
            <td><code>200, 401, 422</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/auth/verificar</code></td>
            <td><span class="pill" style="color:#fff; background:#6366f1;">Cualquier Rol</span></td>
            <td>Valida vigencia del token y retorna la identidad de sesión</td>
            <td><code>200, 401</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/catalogo</code></td>
            <td><span class="pill" style="color:#0f172a; background:#e2e8f0;">Público</span></td>
            <td>Catálogo de ropa filtrable por categoría, género y precio</td>
            <td><code>200</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/prendas</code></td>
            <td><span class="pill" style="color:#fff; background:#10b981;">Admin, Vendedor</span></td>
            <td>Gestión de prendas con paginación, filtros y niveles de stock</td>
            <td><code>200, 401, 403</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-post">POST</span></td>
            <td><code>/api/prendas</code></td>
            <td><span class="pill" style="color:#fff; background:#ef4444;">Admin</span></td>
            <td>Creación de prenda con validación estricta y variantes de tallas</td>
            <td><code>201, 401, 403, 422</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-put">PUT</span></td>
            <td><code>/api/prendas/{id}</code></td>
            <td><span class="pill" style="color:#fff; background:#ef4444;">Admin</span></td>
            <td>Actualización de datos generales o precios de una prenda</td>
            <td><code>200, 401, 403, 404, 422</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-delete">DELETE</span></td>
            <td><code>/api/prendas/{id}</code></td>
            <td><span class="pill" style="color:#fff; background:#ef4444;">Admin</span></td>
            <td>Baja lógica de prenda en catálogo</td>
            <td><code>200, 401, 403, 404</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/inventario/barcode/{codigo}</code></td>
            <td><span class="pill" style="color:#fff; background:#10b981;">Vendedor, Chofer, Admin</span></td>
            <td>Escaneo de código de barras para la cámara móvil</td>
            <td><code>200, 401, 404</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-post">POST</span></td>
            <td><code>/api/ventas</code></td>
            <td><span class="pill" style="color:#fff; background:#10b981;">Vendedor, Admin</span></td>
            <td>Registra venta, calcula IVA 13% y descuenta stock atómicamente</td>
            <td><code>201, 400, 401, 422, 502</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/envios/tracking/{guia}</code></td>
            <td><span class="pill" style="color:#0f172a; background:#e2e8f0;">Público / Cliente</span></td>
            <td>Consulta de estado del envío y coordenadas para mapa de rastreo</td>
            <td><code>200, 404</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-put">PUT</span></td>
            <td><code>/api/envios/{id}/gps</code></td>
            <td><span class="pill" style="color:#fff; background:#f59e0b;">Despachador, Admin</span></td>
            <td>Actualiza coordenadas GPS del chofer en tiempo real desde móvil</td>
            <td><code>200, 401, 403, 422</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/reportes/stock-critico</code></td>
            <td><span class="pill" style="color:#fff; background:#ef4444;">Admin</span></td>
            <td>Reporte 1: Prendas y tallas con existencias bajas</td>
            <td><code>200, 401, 403</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/reportes/ventas-periodo</code></td>
            <td><span class="pill" style="color:#fff; background:#ef4444;">Admin</span></td>
            <td>Reporte 2: Ventas por fechas y categorías de ropa</td>
            <td><code>200, 401, 403</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/reportes/rendimiento-envios</code></td>
            <td><span class="pill" style="color:#fff; background:#ef4444;">Admin</span></td>
            <td>Reporte 3: Tiempos de entrega y ratio de envíos a tiempo</td>
            <td><code>200, 401, 403</code></td>
          </tr>
          <tr>
            <td><span class="badge-method method-get">GET</span></td>
            <td><code>/api/reportes/top-prendas</code></td>
            <td><span class="pill" style="color:#fff; background:#ef4444;">Admin</span></td>
            <td>Reporte 4: Las 10 prendas más vendidas y rentabilidad</td>
            <td><code>200, 401, 403</code></td>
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
        <li><strong>API REST / Back-end (20%):</strong> Arquitectura de microservicios desacoplada con cliente Guzzle, validaciones declarativas con Respect/Validation y pruebas unitarias con PHPUnit.</li>
        <li><strong>Seguridad (JWT y Roles) (10%):</strong> Autenticación basada en tokens JWT firmados con HS256, expiración configurable, autorización RBAC (Administrador, Vendedor, Despachador, Cliente) y hash de contraseñas seguro.</li>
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
console.log('docs/guia_business.html generated successfully.');
