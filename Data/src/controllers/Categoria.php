<?php
declare(strict_types=1);
namespace App\controllers;

use App\Models\Categoria as CategoriaModel;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Container\ContainerInterface;

class Categoria
{
    private ContainerInterface $container;
    public function __construct(ContainerInterface $c) { $this->container = $c; }

    public function read(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        if (isset($args['id'])) {
            $row = CategoriaModel::find($args['id']);
            return $this->json($response, ['data' => $row], 200);
        }
        $rows = CategoriaModel::all()->toArray();
        return $this->json($response, ['data' => $rows], 200);
    }

    public function filter(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $offset = filter_var($args['offset'] ?? 0, FILTER_VALIDATE_INT);
        $limit = filter_var($args['limit'] ?? 20, FILTER_VALIDATE_INT);
        if ($offset === false || $offset < 0 || $limit === false || $limit < 1 || $limit > 100) {
            return $this->json($response, ['error' => 'offset>=0 y limit 1..100'], 422);
        }
        $params = $request->getQueryParams();
        $query = CategoriaModel::query();
        if (!empty($params['nombre'])) {
            $query->where('nombre', 'like', '%' . trim((string) $params['nombre']) . '%');
        }
        $total = (clone $query)->count();
        $rows = $query->orderBy('nombre')->offset($offset)->limit($limit)->get()->toArray();
        return $this->json($response, ['data' => $rows, 'pagination' => ['offset'=>$offset,'limit'=>$limit,'total'=>$total]], 200);
    }

    public function create(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $data = is_array($request->getParsedBody()) ? $request->getParsedBody() : [];
        $nombre = trim((string)($data['nombre'] ?? ''));
        if ($nombre === '') return $this->json($response, ['error' => 'nombre requerido'], 422);
        $row = CategoriaModel::create(['nombre' => $nombre, 'descripcion' => $data['descripcion'] ?? null]);
        return $this->json($response, ['data' => $row->toArray()], 201);
    }

    public function update(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $row = CategoriaModel::find($args['id'] ?? null);
        if ($row === null) return $this->json($response, ['error' => 'No encontrado'], 404);
        $data = is_array($request->getParsedBody()) ? $request->getParsedBody() : [];
        if (isset($data['nombre'])) $row->nombre = trim((string)$data['nombre']);
        if (isset($data['descripcion'])) $row->descripcion = $data['descripcion'];
        $row->save();
        return $this->json($response, ['data' => $row->toArray()], 200);
    }

    public function delete(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $row = CategoriaModel::find($args['id'] ?? null);
        if ($row === null) return $this->json($response, ['error' => 'No encontrado'], 404);
        $row->delete();
        return $this->json($response, ['message' => 'Eliminado'], 200);
    }

    private function json(Response $response, array $payload, int $status): Response
    {
        $response->getBody()->write(json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
        return $response->withHeader('Content-Type', 'application/json; charset=utf-8')->withStatus($status);
    }
}
