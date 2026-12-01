<?php
namespace App\controllers;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Slim\Routing\RouteCollectorProxy;

$app->get('/', function (Request $request, Response $response, array $args) {
    $response->getBody()->write("Hola Slim Business");
    return $response;
});

$app->group('/api', function(RouteCollectorProxy $api) {
    $crud = function (string $resource, string $controller) {
        return function (RouteCollectorProxy $endpoint) use ($controller) {
            $endpoint->get('[/{id}]', $controller . ':read');
            $endpoint->get('/filter/{offset}/{limit}', $controller . ':filter');
            $endpoint->post('', $controller . ':create');
            $endpoint->put('/{id}', $controller . ':update');
            $endpoint->delete('/{id}', $controller . ':delete');
        };
    };

    $api->group('/roles', $crud('roles', Role::class));
    $api->group('/usuarios', $crud('usuarios', User::class));
    $api->group('/categorias', $crud('categorias', Categoria::class));
    $api->group('/prendas', $crud('prendas', Prenda::class));
    $api->group('/variantes', $crud('variantes', Variante::class));
    $api->group('/clientes', $crud('clientes', Cliente::class));
    $api->group('/ventas', $crud('ventas', Venta::class));
    $api->group('/envios', $crud('envios', Envio::class));
});
