<?php

declare(strict_types=1);

namespace App\controllers;

use App\Services\DataService;
use GuzzleHttp\Exception\ConnectException;
use GuzzleHttp\Exception\RequestException;
use Psr\Container\ContainerInterface;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

final class Reportes
{
    public function __construct(private ContainerInterface $container) {}

    public function stockCritico(Request $request, Response $response): Response
    {
        return $this->proxyGet($response, 'reportes/stock-critico');
    }

    public function rendimientoEnvios(Request $request, Response $response): Response
    {
        return $this->proxyGet($response, 'reportes/rendimiento-envios');
    }

    public function inventarioCategoria(Request $request, Response $response): Response
    {
        return $this->proxyGet($response, 'reportes/inventario-categoria');
    }

    public function enviosEstado(Request $request, Response $response): Response
    {
        return $this->proxyGet($response, 'reportes/envios-estado');
    }

    private function proxyGet(Response $response, string $path): Response
    {
        try {
            $upstream = $this->container->get(DataService::class)->get($path);
            $response->getBody()->write((string) $upstream->getBody());
            return $response
                ->withHeader('Content-Type', $upstream->getHeaderLine('Content-Type') ?: 'application/json; charset=utf-8')
                ->withStatus($upstream->getStatusCode());
        } catch (ConnectException) {
            return $this->json($response, ['error' => 'El servicio de datos no está disponible.'], 502);
        } catch (RequestException) {
            return $this->json($response, ['error' => 'No se pudo consultar el servicio de datos.'], 502);
        }
    }

    private function json(Response $response, array $payload, int $status): Response
    {
        $response->getBody()->write(json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
        return $response
            ->withHeader('Content-Type', 'application/json; charset=utf-8')
            ->withStatus($status);
    }
}
