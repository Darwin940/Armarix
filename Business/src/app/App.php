<?php

declare(strict_types=1);

use DI\Container;
use JimTools\JwtAuth\Decoder\FirebaseDecoder;
use JimTools\JwtAuth\Exceptions\AuthorizationException;
use JimTools\JwtAuth\Middleware\JwtAuthentication;
use JimTools\JwtAuth\Options;
use JimTools\JwtAuth\Rules\RequestPathRule;
use JimTools\JwtAuth\Secret;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Http\Server\RequestHandlerInterface;
use Slim\Factory\AppFactory;

require __DIR__ . '/../../vendor/autoload.php';

$dotenv = Dotenv\Dotenv::createImmutable(__DIR__ . '/../..');
$dotenv->safeLoad();

$container = new Container();
AppFactory::setContainer($container);

$app = AppFactory::create();
$app->addRoutingMiddleware();
$app->addBodyParsingMiddleware();

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/routes.php';

$jwtKey = $_ENV['KEY'] ?? (getenv('KEY') ?: '');
$app->add(new JwtAuthentication(
    new Options(isSecure: false),
    new FirebaseDecoder(new Secret($jwtKey, 'HS256')),
    [new RequestPathRule(
        ['/'],
        ['/api/auth', '/api/envios/tracking', '/api/envio/tracking', '/swagger']
    )]
));

$errorMiddleware = $app->addErrorMiddleware(true, true, true);
$errorMiddleware->setErrorHandler(
    AuthorizationException::class,
    function ($request, AuthorizationException $exception, bool $displayErrorDetails) use ($app) {
        $response = $app->getResponseFactory()->createResponse(401);
        $response->getBody()->write(json_encode([
            'error' => 'Token inválido o ausente.',
        ], JSON_UNESCAPED_UNICODE));
        return $response->withHeader('Content-Type', 'application/json; charset=utf-8');
    }
);
$errorMiddleware->setErrorHandler(
    \Slim\Exception\HttpNotFoundException::class,
    function ($request, $exception, bool $displayErrorDetails) use ($app) {
        $response = $app->getResponseFactory()->createResponse(404);
        $response->getBody()->write(json_encode([
            'error' => 'Ruta no encontrada.',
        ], JSON_UNESCAPED_UNICODE));
        return $response->withHeader('Content-Type', 'application/json; charset=utf-8');
    }
);
$errorMiddleware->setErrorHandler(
    \Slim\Exception\HttpMethodNotAllowedException::class,
    function ($request, \Slim\Exception\HttpMethodNotAllowedException $exception, bool $displayErrorDetails) use ($app) {
        $response = $app->getResponseFactory()->createResponse(405);
        $response->getBody()->write(json_encode([
            'error' => 'Método no permitido.',
            'metodos_permitidos' => $exception->getAllowedMethods(),
        ], JSON_UNESCAPED_UNICODE));
        return $response->withHeader('Content-Type', 'application/json; charset=utf-8');
    }
);

$app->options('/{routes:.+}', function (Request $request, Response $response, array $args): Response {
    return $response->withStatus(204);
});

$app->add(function (Request $request, RequestHandlerInterface $handler) use ($app): Response {
    $origin = $request->getHeaderLine('Origin');
    $corsRaw = $_ENV['CORS_ALLOWED_ORIGINS']
        ?? $_ENV['CORS_ALLOWED_ORIGIN']
        ?? (getenv('CORS_ALLOWED_ORIGINS') ?: (getenv('CORS_ALLOWED_ORIGIN') ?: 'http://localhost:4200,http://localhost:4300,http://localhost,https://localhost,capacitor://localhost'));
    $allowedOrigins = array_map('trim', explode(',', $corsRaw));
    $isAllowed = $origin !== '' && (in_array('*', $allowedOrigins, true) || in_array($origin, $allowedOrigins, true));

    if ($request->getMethod() === 'OPTIONS') {
        $response = $app->getResponseFactory()->createResponse(204);
    } else {
        $response = $handler->handle($request);
    }

    if (!$isAllowed) {
        return $response;
    }

    return $response
        ->withHeader('Access-Control-Allow-Origin', $origin)
        ->withHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS')
        ->withHeader('Access-Control-Allow-Headers', 'Accept, Authorization, Content-Type, Origin, X-Requested-With')
        ->withHeader('Access-Control-Max-Age', '86400')
        ->withHeader('Vary', 'Origin');
});

$app->run();
