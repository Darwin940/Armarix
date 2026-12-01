<?php
namespace App\controllers;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

use Slim\Routing\RouteCollectorProxy;

$app->get('/', function (Request $request, Response $response, array $args) {
    $response->getBody()->write("Hola Slim Data");
    return $response;
});

$app->group('/api', function(RouteCollectorProxy $api) {
    $api->group('/auth', function(RouteCollectorProxy $endpoint) {
        $endpoint->post('/credentials', Auth::class . ':credentials');
        $endpoint->put('/tkref/{id}', Auth::class . ':updateTokenRef');
        $endpoint->post('/verify_token/{id}', Auth::class . ':verifyToken');
    });

    $rolesRoutes = function(RouteCollectorProxy $endpoint) {
        $endpoint->get('[/{id}]', Role::class . ':read');
        $endpoint->get('/filter/{offset}/{limit}', Role::class . ':filter');
        $endpoint->post('', Role::class . ':create');
        $endpoint->put('/{id}', Role::class . ':update');
        $endpoint->delete('/{id}', Role::class . ':delete');
    };
    $api->group('/roles', $rolesRoutes);
    $api->group('/rol', $rolesRoutes);

    $usuariosRoutes = function(RouteCollectorProxy $endpoint) {
        $endpoint->get('[/{id}]', User::class . ':read');
        $endpoint->get('/filter/{offset}/{limit}', User::class . ':filter');
        $endpoint->post('', User::class . ':create');
        $endpoint->put('/{id}', User::class . ':update');
        $endpoint->delete('/{id}', User::class . ':delete');
    };
    $api->group('/usuarios', $usuariosRoutes);
    $api->group('/usuario', $usuariosRoutes);

    $categoriasRoutes = function(RouteCollectorProxy $endpoint) {
        $endpoint->get('[/{id}]', Categoria::class . ':read');
        $endpoint->get('/filter/{offset}/{limit}', Categoria::class . ':filter');
        $endpoint->post('', Categoria::class . ':create');
        $endpoint->put('/{id}', Categoria::class . ':update');
        $endpoint->delete('/{id}', Categoria::class . ':delete');
    };
    $api->group('/categorias', $categoriasRoutes);
    $api->group('/categoria', $categoriasRoutes);

    $prendasRoutes = function(RouteCollectorProxy $endpoint) {
        $endpoint->get('[/{id}]', Prenda::class . ':read');
        $endpoint->get('/filter/{offset}/{limit}', Prenda::class . ':filter');
        $endpoint->post('', Prenda::class . ':create');
        $endpoint->put('/{id}', Prenda::class . ':update');
        $endpoint->delete('/{id}', Prenda::class . ':delete');
    };
    $api->group('/prendas', $prendasRoutes);
    $api->group('/prenda', $prendasRoutes);

    $variantesRoutes = function(RouteCollectorProxy $endpoint) {
        $endpoint->get('[/{id}]', Variante::class . ':read');
        $endpoint->get('/filter/{offset}/{limit}', Variante::class . ':filter');
        $endpoint->get('/sku/{sku}', Variante::class . ':readBySku');
        $endpoint->get('/barcode/{code}', Variante::class . ':readByBarcode');
        $endpoint->post('', Variante::class . ':create');
        $endpoint->put('/{id}', Variante::class . ':update');
        $endpoint->delete('/{id}', Variante::class . ':delete');
    };
    $api->group('/variantes', $variantesRoutes);
    $api->group('/variante', $variantesRoutes);

    $clientesRoutes = function(RouteCollectorProxy $endpoint) {
        $endpoint->get('[/{id}]', Cliente::class . ':read');
        $endpoint->get('/filter/{offset}/{limit}', Cliente::class . ':filter');
        $endpoint->post('', Cliente::class . ':create');
        $endpoint->put('/{id}', Cliente::class . ':update');
        $endpoint->delete('/{id}', Cliente::class . ':delete');
    };
    $api->group('/clientes', $clientesRoutes);
    $api->group('/cliente', $clientesRoutes);

    $ventasRoutes = function(RouteCollectorProxy $endpoint) {
        $endpoint->get('[/{id}]', Venta::class . ':read');
        $endpoint->get('/filter/{offset}/{limit}', Venta::class . ':filter');
        $endpoint->post('', Venta::class . ':create');
        $endpoint->put('/{id}', Venta::class . ':update');
        $endpoint->delete('/{id}', Venta::class . ':delete');
    };
    $api->group('/ventas', $ventasRoutes);
    $api->group('/venta', $ventasRoutes);

    $enviosRoutes = function(RouteCollectorProxy $endpoint) {
        $endpoint->get('[/{id}]', Envio::class . ':read');
        $endpoint->get('/filter/{offset}/{limit}', Envio::class . ':filter');
        $endpoint->post('', Envio::class . ':create');
        $endpoint->put('/{id}', Envio::class . ':update');
        $endpoint->delete('/{id}', Envio::class . ':delete');
    };
    $api->group('/envios', $enviosRoutes);
    $api->group('/envio', $enviosRoutes);
});
