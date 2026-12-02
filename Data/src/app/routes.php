<?php

declare(strict_types=1);

namespace App\controllers;

use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Slim\Routing\RouteCollectorProxy;

$app->get('/', function (Request $request, Response $response) {
    $response->getBody()->write('Hola Slim Data');
    return $response;
});

$app->group('/api', function (RouteCollectorProxy $api) {
    $api->group('/auth', function (RouteCollectorProxy $endpoint) {
        $endpoint->post('/credentials', Auth::class . ':credentials');
        $endpoint->put('/tkref/{id}', Auth::class . ':updateTokenRef');
        $endpoint->post('/verify_token/{id}', Auth::class . ':verifyToken');
    });

    $rolesRoutes = function (RouteCollectorProxy $endpoint) {
        $endpoint->get('/filter/{offset}/{limit}', Role::class . ':filter');
        $endpoint->get('[/{id}]', Role::class . ':read');
        $endpoint->post('', Role::class . ':create');
        $endpoint->put('/{id}', Role::class . ':update');
        $endpoint->delete('/{id}', Role::class . ':delete');
    };
    $api->group('/roles', $rolesRoutes);
    $api->group('/rol', $rolesRoutes);

    $usuariosRoutes = function (RouteCollectorProxy $endpoint) {
        $endpoint->get('/filter/{offset}/{limit}', User::class . ':filter');
        $endpoint->get('[/{id}]', User::class . ':read');
        $endpoint->post('', User::class . ':create');
        $endpoint->put('/{id}', User::class . ':update');
        $endpoint->delete('/{id}', User::class . ':delete');
    };
    $api->group('/usuarios', $usuariosRoutes);
    $api->group('/usuario', $usuariosRoutes);

    $categoriasRoutes = function (RouteCollectorProxy $endpoint) {
        $endpoint->get('/filter/{offset}/{limit}', Categoria::class . ':filter');
        $endpoint->get('[/{id}]', Categoria::class . ':read');
        $endpoint->post('', Categoria::class . ':create');
        $endpoint->put('/{id}', Categoria::class . ':update');
        $endpoint->delete('/{id}', Categoria::class . ':delete');
    };
    $api->group('/categorias', $categoriasRoutes);
    $api->group('/categoria', $categoriasRoutes);

    $prendasRoutes = function (RouteCollectorProxy $endpoint) {
        $endpoint->get('/filter/{offset}/{limit}', Prenda::class . ':filter');
        $endpoint->get('[/{id}]', Prenda::class . ':read');
        $endpoint->post('', Prenda::class . ':create');
        $endpoint->put('/{id}', Prenda::class . ':update');
        $endpoint->delete('/{id}', Prenda::class . ':delete');
    };
    $api->group('/prendas', $prendasRoutes);
    $api->group('/prenda', $prendasRoutes);

    $variantesRoutes = function (RouteCollectorProxy $endpoint) {
        $endpoint->get('/barcode/{code}', Variante::class . ':readByBarcode');
        $endpoint->get('/sku/{sku}', Variante::class . ':readBySku');
        $endpoint->get('/prenda/{id}', Variante::class . ':readByPrenda');
        $endpoint->get('/filter/{offset}/{limit}', Variante::class . ':filter');
        $endpoint->get('[/{id}]', Variante::class . ':read');
        $endpoint->post('', Variante::class . ':create');
        $endpoint->put('/{id}', Variante::class . ':update');
        $endpoint->delete('/{id}', Variante::class . ':delete');
    };
    $api->group('/inventario', $variantesRoutes);
    $api->group('/variantes', $variantesRoutes);
    $api->group('/variante', $variantesRoutes);

    $enviosRoutes = function (RouteCollectorProxy $endpoint) {
        $endpoint->get('/tracking/{guia}', Envio::class . ':readByGuia');
        $endpoint->get('/filter/{offset}/{limit}', Envio::class . ':filter');
        $endpoint->get('[/{id}]', Envio::class . ':read');
        $endpoint->post('', Envio::class . ':create');
        $endpoint->put('/{id}', Envio::class . ':update');
        $endpoint->delete('/{id}', Envio::class . ':delete');
    };
    $api->group('/envios', $enviosRoutes);
    $api->group('/envio', $enviosRoutes);

    $api->group('/reportes', function (RouteCollectorProxy $endpoint) {
        $endpoint->get('/stock-critico', Reportes::class . ':stockCritico');
        $endpoint->get('/rendimiento-envios', Reportes::class . ':rendimientoEnvios');
        $endpoint->get('/inventario-categoria', Reportes::class . ':inventarioCategoria');
        $endpoint->get('/envios-estado', Reportes::class . ':enviosEstado');
    });
});
