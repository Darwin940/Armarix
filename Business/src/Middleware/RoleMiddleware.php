<?php

declare(strict_types=1);

namespace App\Middleware;

use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Http\Server\MiddlewareInterface;
use Psr\Http\Server\RequestHandlerInterface as RequestHandler;
use Slim\Psr7\Response as SlimResponse;

final class RoleMiddleware implements MiddlewareInterface
{
    /** @param int[] $allowedRoles */
    public function __construct(private array $allowedRoles) {}

    public function process(Request $request, RequestHandler $handler): Response
    {
        $token = $request->getAttribute('token');
        $rolId = is_array($token)
            ? (int) ($token['rol_id'] ?? -1)
            : (is_object($token) ? (int) ($token->rol_id ?? -1) : -1);

        if (!in_array($rolId, $this->allowedRoles, true)) {
            $response = new SlimResponse(403);
            $response->getBody()->write(json_encode([
                'error' => 'No tiene permisos para acceder a este recurso.',
            ], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
            return $response->withHeader('Content-Type', 'application/json; charset=utf-8');
        }

        return $handler->handle($request);
    }
}
