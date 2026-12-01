<?php

declare(strict_types=1);

use DI\Container;
use Slim\Exception\HttpMethodNotAllowedException;
use Slim\Exception\HttpNotFoundException;
use Slim\Factory\AppFactory;

require __DIR__ . '/../../vendor/autoload.php';

$rootPath = dirname(__DIR__, 2);
if (file_exists($rootPath . '/.env')) {
    $dotenv = Dotenv\Dotenv::createImmutable($rootPath);
    $dotenv->load();
}

$container = new Container();
AppFactory::setContainer($container);

$app = AppFactory::create();
$app->addRoutingMiddleware();
$app->addBodyParsingMiddleware();

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/conexion.php';
require_once __DIR__ . '/eloquent.php';
require_once __DIR__ . '/routes.php';

$errorMiddleware = $app->addErrorMiddleware(true, true, true);

$errorMiddleware->setErrorHandler(
    HttpNotFoundException::class,
    function ($request, HttpNotFoundException $exception, bool $displayErrorDetails) use ($app) {
        $response = $app->getResponseFactory()->createResponse(404);
        $response->getBody()->write(json_encode([
            'ok'    => false,
            'error' => 'Ruta no encontrada en el servicio de datos.',
        ], JSON_UNESCAPED_UNICODE));
        return $response->withHeader('Content-Type', 'application/json; charset=utf-8');
    }
);

$errorMiddleware->setErrorHandler(
    HttpMethodNotAllowedException::class,
    function ($request, HttpMethodNotAllowedException $exception, bool $displayErrorDetails) use ($app) {
        $response = $app->getResponseFactory()->createResponse(405);
        $response->getBody()->write(json_encode([
            'ok'                 => false,
            'error'              => 'Método no permitido.',
            'metodos_permitidos' => $exception->getAllowedMethods(),
        ], JSON_UNESCAPED_UNICODE));
        return $response->withHeader('Content-Type', 'application/json; charset=utf-8');
    }
);

$app->run();
