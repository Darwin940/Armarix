<?php

declare(strict_types=1);

namespace App\controllers;

use App\Middleware\RoleMiddleware;
use Slim\Routing\RouteCollectorProxy;

$app->group('/api', function (RouteCollectorProxy $api) {
    $api->group('/auth', function (RouteCollectorProxy $endpoint) {
        $endpoint->post('/login', Auth::class . ':login');
        $endpoint->delete('/loggout/{id}', Auth::class . ':loggout');
        $endpoint->delete('/logout/{id}', Auth::class . ':logout');
        $endpoint->patch('/refresh-session/{id}', Auth::class . ':refreshSession');
        $endpoint->post('/refresh-session/{id}', Auth::class . ':refreshSession');
        $endpoint->patch('/refresh/{id}', Auth::class . ':refreshSession');
        $endpoint->post('/refresh/{id}', Auth::class . ':refreshSession');
    });

    $usuarioRoutes = function (RouteCollectorProxy $endpoint) {
        $endpoint->get('/filter/{offset}/{limit}', Usuarios::class . ':filter');
        $endpoint->get('[/{id}]', Usuarios::class . ':read');
        $endpoint->post('', Usuarios::class . ':create');
        $endpoint->put('/{id}', Usuarios::class . ':update');
        $endpoint->delete('/{id}', Usuarios::class . ':delete');
    };
    $api->group('/usuarios', $usuarioRoutes)->add(new RoleMiddleware([1]));
    $api->group('/usuario', $usuarioRoutes)->add(new RoleMiddleware([1]));

    $categoriaRoutes = function (RouteCollectorProxy $endpoint) {
        $endpoint->get('/filter/{offset}/{limit}', Categorias::class . ':filter');
        $endpoint->get('[/{id}]', Categorias::class . ':read');
        $endpoint->post('', Categorias::class . ':create');
        $endpoint->put('/{id}', Categorias::class . ':update');
        $endpoint->delete('/{id}', Categorias::class . ':delete');
    };
    $api->group('/categorias', $categoriaRoutes)->add(new RoleMiddleware([1, 2]));
    $api->group('/categoria', $categoriaRoutes)->add(new RoleMiddleware([1, 2]));

    $prendaRoutes = function (RouteCollectorProxy $endpoint) {
        $endpoint->get('/filter/{offset}/{limit}', Prendas::class . ':filter');
        $endpoint->get('[/{id}]', Prendas::class . ':read');
        $endpoint->post('', Prendas::class . ':create');
        $endpoint->put('/{id}', Prendas::class . ':update');
        $endpoint->delete('/{id}', Prendas::class . ':delete');
    };
    $api->group('/prendas', $prendaRoutes)->add(new RoleMiddleware([1, 2]));
    $api->group('/prenda', $prendaRoutes)->add(new RoleMiddleware([1, 2]));

    $inventarioRoutes = function (RouteCollectorProxy $endpoint) {
        $endpoint->get('/barcode/{codigo}', Inventario::class . ':readByBarcode');
        $endpoint->get('/prenda/{id}', Inventario::class . ':readByPrenda');
        $endpoint->get('/filter/{offset}/{limit}', Inventario::class . ':filter');
        $endpoint->get('[/{id}]', Inventario::class . ':read');
        $endpoint->post('', Inventario::class . ':create');
        $endpoint->put('/{id}', Inventario::class . ':update');
        $endpoint->delete('/{id}', Inventario::class . ':delete');
    };
    $api->group('/inventario', $inventarioRoutes)->add(new RoleMiddleware([1, 2]));

    $envioRoutes = function (RouteCollectorProxy $endpoint) {
        $endpoint->get('/tracking/{guia}', Envios::class . ':readByGuia');
        $endpoint->get('/filter/{offset}/{limit}', Envios::class . ':filter')->add(new RoleMiddleware([1, 3]));
        $endpoint->get('[/{id}]', Envios::class . ':read')->add(new RoleMiddleware([1, 3]));
        $endpoint->post('', Envios::class . ':create')->add(new RoleMiddleware([1, 3]));
        $endpoint->put('/{id}', Envios::class . ':update')->add(new RoleMiddleware([1, 3]));
        $endpoint->delete('/{id}', Envios::class . ':delete')->add(new RoleMiddleware([1, 3]));
    };
    $api->group('/envios', $envioRoutes);
    $api->group('/envio', $envioRoutes);

    $api->group('/reportes', function (RouteCollectorProxy $endpoint) {
        $endpoint->get('/stock-critico', Reportes::class . ':stockCritico');
        $endpoint->get('/rendimiento-envios', Reportes::class . ':rendimientoEnvios');
        $endpoint->get('/inventario-categoria', Reportes::class . ':inventarioCategoria');
        $endpoint->get('/envios-estado', Reportes::class . ':enviosEstado');
    })->add(new RoleMiddleware([1, 2, 3]));
});
