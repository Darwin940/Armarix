<?php

declare(strict_types=1);

namespace App\controllers;

use App\Models\Envio as EnvioModel;
use Psr\Container\ContainerInterface;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class Envio
{
    public function __construct(private ContainerInterface $container) {}

    public function read(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        if (isset($args['id'])) {
            $row = EnvioModel::find($args['id']);
            return $this->json($response, ['data' => $row], $row ? 200 : 404);
        }
        $rows = EnvioModel::orderByDesc('id')->get()->toArray();
        return $this->json($response, ['data' => $rows], 200);
    }

    public function readByGuia(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $row = EnvioModel::where('guia_rastreo', trim((string) ($args['guia'] ?? '')))->first();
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
        $query = EnvioModel::query();
        if (!empty($params['guia_rastreo'])) {
            $query->where('guia_rastreo', 'like', '%' . trim((string) $params['guia_rastreo']) . '%');
        }
        if (!empty($params['destinatario'])) {
            $query->where('destinatario', 'like', '%' . trim((string) $params['destinatario']) . '%');
        }
        if (!empty($params['estado'])) {
            $query->where('estado', 'like', '%' . trim((string) $params['estado']) . '%');
        }

        $total = (clone $query)->count();
        $rows = $query->orderByDesc('id')->offset($offset)->limit($limit)->get()->toArray();
        return $this->json($response, [
            'data' => $rows,
            'pagination' => ['offset' => $offset, 'limit' => $limit, 'total' => $total],
        ], 200);
    }

    public function create(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $data = is_array($request->getParsedBody()) ? $request->getParsedBody() : [];
        $guia = trim((string) ($data['guia_rastreo'] ?? ''));
        $destinatario = trim((string) ($data['destinatario'] ?? ''));
        $dir = trim((string) ($data['direccion_destino'] ?? ''));
        if ($guia === '' || $destinatario === '' || $dir === '') {
            return $this->json($response, ['error' => 'Datos inválidos'], 422);
        }

        $row = EnvioModel::create([
            'guia_rastreo' => $guia,
            'destinatario' => $destinatario,
            'telefono' => $data['telefono'] ?? null,
            'direccion_destino' => $dir,
            'estado' => $data['estado'] ?? 'En_Preparacion',
            'fecha_estimada_entrega' => $data['fecha_estimada_entrega'] ?? null,
            'fecha_entrega' => $data['fecha_entrega'] ?? null,
        ]);
        return $this->json($response, ['data' => $row->toArray()], 201);
    }

    public function update(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $row = EnvioModel::find($args['id'] ?? null);
        if ($row === null) {
            return $this->json($response, ['error' => 'No encontrado'], 404);
        }

        $data = is_array($request->getParsedBody()) ? $request->getParsedBody() : [];
        foreach (['guia_rastreo', 'destinatario', 'telefono', 'direccion_destino', 'estado', 'fecha_estimada_entrega', 'fecha_entrega'] as $f) {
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
        $row = EnvioModel::find($args['id'] ?? null);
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
