<?php

declare(strict_types=1);

namespace App\controllers;

use Illuminate\Database\Eloquent\Builder;
use PDO;
use Psr\Container\ContainerInterface;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

abstract class BaseController
{
    public function __construct(protected ContainerInterface $container) {}

    protected function pdo(): PDO
    {
        return $this->container->get('base_datos');
    }

    protected function json(Response $response, array $payload, int $status = 200): Response
    {
        $response->getBody()->write(
            json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR)
        );
        return $response
            ->withHeader('Content-Type', 'application/json; charset=utf-8')
            ->withStatus($status);
    }

    protected function parseBody(Request $request): array
    {
        $body = $request->getParsedBody();
        if (is_array($body) && !empty($body)) {
            return $body;
        }
        $request->getBody()->rewind();
        $raw = (string) $request->getBody();
        if ($raw === '') {
            return [];
        }
        $decoded = json_decode($raw, true);
        return is_array($decoded) ? $decoded : [];
    }

    protected function paginate(Builder $query, Request $request): array
    {
        $params = $request->getQueryParams();
        $page = max(1, (int) ($params['page'] ?? 1));
        $limit = min(100, max(1, (int) ($params['limit'] ?? 15)));

        $total = (clone $query)->count();
        $items = $query->forPage($page, $limit)->get();

        return [
            'data' => $items,
            'meta' => [
                'page'       => $page,
                'limit'      => $limit,
                'total'      => $total,
                'totalPages' => $limit > 0 ? (int) ceil($total / $limit) : 1,
            ],
        ];
    }
}
