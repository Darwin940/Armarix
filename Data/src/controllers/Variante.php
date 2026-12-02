<?php

declare(strict_types=1);

namespace App\controllers;

use App\Models\Variante as VarianteModel;
use Psr\Container\ContainerInterface;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class Variante
{
    public function __construct(private ContainerInterface $container) {}

    public function read(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        if (isset($args['id'])) {
            $row = VarianteModel::with('prenda')->find($args['id']);
            return $this->json($response, ['data' => $row], $row ? 200 : 404);
        }
        $rows = VarianteModel::with('prenda')->get()->toArray();
        return $this->json($response, ['data' => $rows], 200);
    }

    public function readByPrenda(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $rows = VarianteModel::with('prenda')->where('prenda_id', (int) ($args['id'] ?? 0))->get()->toArray();
        return $this->json($response, ['data' => $rows], 200);
    }

    public function readBySku(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $row = VarianteModel::with('prenda')->where('sku', $args['sku'])->first();
        return $this->json($response, ['data' => $row], $row ? 200 : 404);
    }

    public function readByBarcode(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $row = VarianteModel::with('prenda')->where('codigo_barras', $args['code'])->first();
        return $this->json($response, ['data' => $row], $row ? 200 : 404);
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
        $query = VarianteModel::query()->with('prenda');
        if (!empty($params['sku'])) {
            $query->where('sku', 'like', '%' . trim((string) $params['sku']) . '%');
        }
        if (!empty($params['codigo_barras'])) {
            $query->where('codigo_barras', 'like', '%' . trim((string) $params['codigo_barras']) . '%');
        }
        if (!empty($params['talla'])) {
            $query->where('talla', 'like', '%' . trim((string) $params['talla']) . '%');
        }
        if (!empty($params['color'])) {
            $query->where('color', 'like', '%' . trim((string) $params['color']) . '%');
        }

        $total = (clone $query)->count();
        $rows = $query->orderBy('id')->offset($offset)->limit($limit)->get()->toArray();
        return $this->json($response, [
            'data' => $rows,
            'pagination' => ['offset' => $offset, 'limit' => $limit, 'total' => $total],
        ], 200);
    }

    public function create(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $data = is_array($request->getParsedBody()) ? $request->getParsedBody() : [];
        $prendaId = filter_var($data['prenda_id'] ?? null, FILTER_VALIDATE_INT);
        $sku = trim((string) ($data['sku'] ?? ''));
        $barcode = trim((string) ($data['codigo_barras'] ?? ''));
        $talla = trim((string) ($data['talla'] ?? ''));
        $color = trim((string) ($data['color'] ?? ''));
        if ($prendaId === false || $prendaId === null || $sku === '' || $barcode === '' || $talla === '' || $color === '') {
            return $this->json($response, ['error' => 'Datos inválidos'], 422);
        }

        $row = VarianteModel::create([
            'prenda_id' => $prendaId,
            'sku' => $sku,
            'codigo_barras' => $barcode,
            'talla' => $talla,
            'color' => $color,
            'stock_actual' => (int) ($data['stock_actual'] ?? 0),
            'stock_minimo' => (int) ($data['stock_minimo'] ?? 5),
            'ubicacion' => $data['ubicacion'] ?? null,
        ]);
        return $this->json($response, ['data' => $row->toArray()], 201);
    }

    public function update(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $row = VarianteModel::find($args['id'] ?? null);
        if ($row === null) {
            return $this->json($response, ['error' => 'No encontrado'], 404);
        }

        $data = is_array($request->getParsedBody()) ? $request->getParsedBody() : [];
        foreach (['prenda_id', 'sku', 'codigo_barras', 'talla', 'color', 'stock_actual', 'stock_minimo', 'ubicacion'] as $f) {
            if (array_key_exists($f, $data)) {
                $row->{$f} = $data[$f];
            }
        }
        $row->save();
        return $this->json($response, ['data' => $row->toArray()], 200);
    }

    public function delete(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $row = VarianteModel::find($args['id'] ?? null);
        if ($row === null) {
            return $this->json($response, ['error' => 'No encontrado'], 404);
        }
        $row->delete();
        return $this->json($response, ['message' => 'Eliminado'], 200);
    }

    private function json(Response $response, array $payload, int $status): Response
    {
        $response->getBody()->write(json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
        return $response->withHeader('Content-Type', 'application/json; charset=utf-8')->withStatus($status);
    }
}
