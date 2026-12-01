<?php
declare(strict_types=1);
namespace App\controllers;

use App\Services\DataService;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Container\ContainerInterface;

abstract class CrudProxy
{
    protected ContainerInterface $container;
    protected string $resource;
    public function __construct(ContainerInterface $c, string $resource)
    {
        $this->container = $c;
        $this->resource = $resource;
    }

    protected function ds(): DataService { return $this->container->get(DataService::class); }

    public function read(Request $request, Response $response, array $args): Response
    {
        $path = '/api/' . $this->resource . (isset($args['id']) ? '/' . $args['id'] : '');
        $data = $this->ds()->get($path);
        $response->getBody()->write(json_encode($data, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
        return $response->withHeader('Content-Type', 'application/json; charset=utf-8');
    }

    public function filter(Request $request, Response $response, array $args): Response
    {
        $path = '/api/' . $this->resource . '/filter/' . ($args['offset'] ?? 0) . '/' . ($args['limit'] ?? 20);
        $data = $this->ds()->get($path, $request->getQueryParams());
        $response->getBody()->write(json_encode($data, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
        return $response->withHeader('Content-Type', 'application/json; charset=utf-8');
    }

    public function create(Request $request, Response $response, array $args): Response
    {
        $body = json_decode((string)$request->getBody(), true);
        $body = is_array($body) ? $body : [];
        $data = $this->ds()->post('/api/' . $this->resource, $body);
        $response->getBody()->write(json_encode($data, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
        return $response->withHeader('Content-Type', 'application/json; charset=utf-8');
    }

    public function update(Request $request, Response $response, array $args): Response
    {
        $body = json_decode((string)$request->getBody(), true);
        $body = is_array($body) ? $body : [];
        $data = $this->ds()->put('/api/' . $this->resource . '/' . $args['id'], $body);
        $response->getBody()->write(json_encode($data, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
        return $response->withHeader('Content-Type', 'application/json; charset=utf-8');
    }

    public function delete(Request $request, Response $response, array $args): Response
    {
        $data = $this->ds()->delete('/api/' . $this->resource . '/' . $args['id']);
        $response->getBody()->write(json_encode($data, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
        return $response->withHeader('Content-Type', 'application/json; charset=utf-8');
    }
}
