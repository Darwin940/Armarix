<?php
declare(strict_types=1);
namespace App\controllers;

use App\Models\Prenda as PrendaModel;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Container\ContainerInterface;

class Prenda
{
    private ContainerInterface $container;
    public function __construct(ContainerInterface $c) { $this->container = $c; }

    public function read(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        if (isset($args['id'])) {
            $row = PrendaModel::with('categoria')->find($args['id']);
            return $this->json($response, ['data' => $row], 200);
        }
        $rows = PrendaModel::with('categoria')->get()->toArray();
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
        $query = PrendaModel::query()->with('categoria');
        if (isset($params['categoria_id']) && $params['categoria_id'] !== '') $query->where('categoria_id', (int)$params['categoria_id']);
        if (isset($params['activo']) && $params['activo'] !== '') $query->where('activo', (bool)$params['activo']);
        if (!empty($params['nombre'])) $query->where('nombre', 'like', '%' . trim((string)$params['nombre']) . '%');
        if (!empty($params['codigo_estilo'])) $query->where('codigo_estilo', 'like', '%' . trim((string)$params['codigo_estilo']) . '%');
        if (!empty($params['genero'])) $query->where('genero', 'like', '%' . trim((string)$params['genero']) . '%');
        $total = (clone $query)->count();
        $rows = $query->orderBy('nombre')->offset($offset)->limit($limit)->get()->toArray();
        return $this->json($response, ['data' => $rows, 'pagination' => ['offset'=>$offset,'limit'=>$limit,'total'=>$total]], 200);
    }

    public function create(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $data = is_array($request->getParsedBody()) ? $request->getParsedBody() : [];
        $categoriaId = filter_var($data['categoria_id'] ?? null, FILTER_VALIDATE_INT);
        $codigo = trim((string)($data['codigo_estilo'] ?? ''));
        $nombre = trim((string)($data['nombre'] ?? ''));
        if ($categoriaId === false || $categoriaId === null || $codigo === '' || $nombre === '') {
            return $this->json($response, ['error' => 'Datos inválidos'], 422);
        }
        $row = PrendaModel::create([
            'categoria_id' => $categoriaId,
            'codigo_estilo' => $codigo,
            'nombre' => $nombre,
            'descripcion' => $data['descripcion'] ?? null,
            'marca' => $data['marca'] ?? null,
            'genero' => $data['genero'] ?? 'Unisex',
            'precio_costo' => $data['precio_costo'] ?? 0,
            'precio_venta' => $data['precio_venta'] ?? 0,
            'imagen_url' => $data['imagen_url'] ?? null,
            'activo' => $data['activo'] ?? true,
        ]);
        return $this->json($response, ['data' => $row->toArray()], 201);
    }

    public function update(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $row = PrendaModel::find($args['id'] ?? null);
        if ($row === null) return $this->json($response, ['error' => 'No encontrado'], 404);
        $data = is_array($request->getParsedBody()) ? $request->getParsedBody() : [];
        foreach (['categoria_id','codigo_estilo','nombre','descripcion','marca','genero','precio_costo','precio_venta','imagen_url','activo'] as $f) {
            if (array_key_exists($f, $data)) $row->{$f} = $data[$f];
        }
        $row->save();
        return $this->json($response, ['data' => $row->toArray()], 200);
    }

    public function delete(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $row = PrendaModel::find($args['id'] ?? null);
        if ($row === null) return $this->json($response, ['error' => 'No encontrado'], 404);
        $row->activo = false;
        $row->save();
        return $this->json($response, ['message' => 'Baja lógica aplicada'], 200);
    }

    private function json(Response $response, array $payload, int $status): Response
    {
        $response->getBody()->write(json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
        return $response->withHeader('Content-Type', 'application/json; charset=utf-8')->withStatus($status);
    }
}
