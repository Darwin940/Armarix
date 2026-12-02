<?php

declare(strict_types=1);

namespace App\controllers;

use PDO;
use Psr\Container\ContainerInterface;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

final class Reportes
{
    public function __construct(private ContainerInterface $container) {}

    public function stockCritico(Request $request, Response $response): Response
    {
        return $this->callProcedure($response, 'CALL sp_reporte_stock_critico()', true);
    }

    public function rendimientoEnvios(Request $request, Response $response): Response
    {
        return $this->callProcedure($response, 'CALL sp_reporte_rendimiento_envios()', false);
    }

    public function inventarioCategoria(Request $request, Response $response): Response
    {
        return $this->callProcedure($response, 'CALL sp_reporte_inventario_categoria()', true);
    }

    public function enviosEstado(Request $request, Response $response): Response
    {
        return $this->callProcedure($response, 'CALL sp_reporte_envios_estado()', true);
    }

    private function callProcedure(Response $response, string $sql, bool $asList): Response
    {
        /** @var PDO $pdo */
        $pdo = $this->container->get('base_datos');
        $stmt = $pdo->query($sql);
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $stmt->closeCursor();

        $data = $asList ? $rows : ($rows[0] ?? null);
        $response->getBody()->write(json_encode(['data' => $data], JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
        return $response->withHeader('Content-Type', 'application/json; charset=utf-8')->withStatus(200);
    }
}
