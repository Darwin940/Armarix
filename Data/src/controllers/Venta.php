<?php
declare(strict_types=1);
namespace App\controllers;

use App\Models\Venta as VentaModel;
use App\Models\DetalleVenta;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Container\ContainerInterface;

class Venta
{
    private ContainerInterface $container;
    public function __construct(ContainerInterface $c) { $this->container = $c; }

    public function read(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        if (isset($args['id'])) {
            $row = VentaModel::with(['cliente','usuario','detalles','envio'])->find($args['id']);
            return $this->json($response, ['data' => $row], 200);
        }
        $rows = VentaModel::with(['cliente','envio'])->get()->toArray();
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
        $total = VentaModel::count();
        $rows = VentaModel::with(['cliente','envio'])->orderBy('fecha_venta','desc')->offset($offset)->limit($limit)->get()->toArray();
        return $this->json($response, ['data' => $rows, 'pagination' => ['offset'=>$offset,'limit'=>$limit,'total'=>$total]], 200);
    }

    public function create(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $data = is_array($request->getParsedBody()) ? $request->getParsedBody() : [];
        $clienteId = filter_var($data['cliente_id'] ?? null, FILTER_VALIDATE_INT);
        $usuarioId = filter_var($data['usuario_id'] ?? null, FILTER_VALIDATE_INT);
        $items = is_array($data['items'] ?? null) ? $data['items'] : [];
        if ($clienteId === false || $clienteId === null || $usuarioId === false || $usuarioId === null || empty($items)) {
            return $this->json($response, ['error' => 'Datos inválidos'], 422);
        }
        $subtotal = 0;
        foreach ($items as $it) { $subtotal += (float)($it['precio_unitario'] ?? 0) * (int)($it['cantidad'] ?? 0); }
        $impuesto = (float)($data['impuesto'] ?? 0);
        $total = $subtotal + $impuesto;
        $row = VentaModel::create([
            'folio' => $data['folio'] ?? ('F-' . time()),
            'cliente_id' => $clienteId,
            'usuario_id' => $usuarioId,
            'subtotal' => $subtotal,
            'impuesto' => $impuesto,
            'total' => $total,
            'metodo_pago' => $data['metodo_pago'] ?? 'Efectivo',
            'estado' => $data['estado'] ?? 'Completada',
        ]);
        foreach ($items as $it) {
            DetalleVenta::create([
                'venta_id' => $row->id,
                'variante_id' => (int)$it['variante_id'],
                'cantidad' => (int)$it['cantidad'],
                'precio_unitario' => (float)$it['precio_unitario'],
                'subtotal' => (float)$it['precio_unitario'] * (int)$it['cantidad'],
            ]);
        }
        return $this->json($response, ['data' => $row->toArray()], 201);
    }

    public function update(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $row = VentaModel::find($args['id'] ?? null);
        if ($row === null) return $this->json($response, ['error' => 'No encontrado'], 404);
        $data = is_array($request->getParsedBody()) ? $request->getParsedBody() : [];
        if (isset($data['estado'])) $row->estado = $data['estado'];
        if (isset($data['metodo_pago'])) $row->metodo_pago = $data['metodo_pago'];
        $row->save();
        return $this->json($response, ['data' => $row->toArray()], 200);
    }

    public function delete(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $row = VentaModel::find($args['id'] ?? null);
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
