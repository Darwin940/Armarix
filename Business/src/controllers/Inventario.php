<?php

declare(strict_types=1);

namespace App\controllers;

use App\Services\DataService;
use App\Validators\InventarioValidator;
use GuzzleHttp\Exception\ConnectException;
use GuzzleHttp\Exception\RequestException;
use Psr\Container\ContainerInterface;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

final class Inventario
{
    public function __construct(private ContainerInterface $container) {}

    public function read(Request $request, Response $response, array $args): Response
    {
        if (isset($args['id'])) {
            $idErrors = (new InventarioValidator())->validateId($args['id']);
            if ($idErrors !== []) {
                return $this->json($response, ['errors' => $idErrors], 422);
            }
        }

        try {
            $path = isset($args['id']) ? 'inventario/' . rawurlencode((string) $args['id']) : 'inventario';
            $upstream = $this->container->get(DataService::class)->get($path);
            return $this->proxyResponse($response, $upstream);
        } catch (ConnectException) {
            return $this->json($response, ['error' => 'El servicio de datos no está disponible.'], 502);
        } catch (RequestException) {
            return $this->json($response, ['error' => 'No se pudo consultar el servicio de datos.'], 502);
        }
    }

    public function readByPrenda(Request $request, Response $response, array $args): Response
    {
        $id = $args['id'] ?? null;
        $errors = (new InventarioValidator())->validateId($id, 'prenda_id');
        if ($errors !== []) {
            return $this->json($response, ['errors' => $errors], 422);
        }

        try {
            $upstream = $this->container->get(DataService::class)->get('inventario/prenda/' . rawurlencode((string) $id));
            return $this->proxyResponse($response, $upstream);
        } catch (ConnectException) {
            return $this->json($response, ['error' => 'El servicio de datos no está disponible.'], 502);
        } catch (RequestException) {
            return $this->json($response, ['error' => 'No se pudo consultar el servicio de datos.'], 502);
        }
    }

    public function readByBarcode(Request $request, Response $response, array $args): Response
    {
        $codigo = trim((string) ($args['codigo'] ?? ''));
        $errors = (new InventarioValidator())->validateBarcode($codigo);
        if ($errors !== []) {
            return $this->json($response, ['errors' => $errors], 422);
        }

        try {
            $upstream = $this->container->get(DataService::class)->get('inventario/barcode/' . rawurlencode($codigo));
            return $this->proxyResponse($response, $upstream);
        } catch (ConnectException) {
            return $this->json($response, ['error' => 'El servicio de datos no está disponible.'], 502);
        } catch (RequestException) {
            return $this->json($response, ['error' => 'No se pudo consultar el servicio de datos.'], 502);
        }
    }

    public function filter(Request $request, Response $response, array $args): Response
    {
        try {
            $path = 'inventario/filter/' . rawurlencode((string) $args['offset']) . '/' . rawurlencode((string) $args['limit']);
            $upstream = $this->container->get(DataService::class)->get($path, $request->getQueryParams());
            return $this->proxyResponse($response, $upstream);
        } catch (ConnectException) {
            return $this->json($response, ['error' => 'El servicio de datos no está disponible.'], 502);
        } catch (RequestException) {
            return $this->json($response, ['error' => 'No se pudo consultar el servicio de datos.'], 502);
        }
    }

    public function create(Request $request, Response $response, array $args): Response
    {
        $data = json_decode($this->readBody($request), true);
        if (!is_array($data) || json_last_error() !== JSON_ERROR_NONE) {
            return $this->json($response, ['errors' => ['body' => 'Debe enviar un objeto JSON válido.']], 422);
        }

        $errors = (new InventarioValidator())->validateCreate($data);
        if ($errors !== []) {
            return $this->json($response, ['errors' => $errors], 422);
        }

        $body = json_encode($this->normalize($data), JSON_THROW_ON_ERROR);

        try {
            $upstream = $this->container->get(DataService::class)->post('inventario', $body);
            return $this->proxyResponse($response, $upstream);
        } catch (ConnectException) {
            return $this->json($response, ['error' => 'El servicio de datos no está disponible.'], 502);
        } catch (RequestException) {
            return $this->json($response, ['error' => 'No se pudo consultar el servicio de datos.'], 502);
        }
    }

    public function update(Request $request, Response $response, array $args): Response
    {
        $validator = new InventarioValidator();
        $id = $args['id'] ?? null;
        $idErrors = $validator->validateId($id);
        if ($idErrors !== []) {
            return $this->json($response, ['errors' => $idErrors], 422);
        }

        $data = json_decode($this->readBody($request), true);
        if (!is_array($data) || json_last_error() !== JSON_ERROR_NONE) {
            return $this->json($response, ['errors' => ['body' => 'Debe enviar un objeto JSON válido.']], 422);
        }

        $errors = $validator->validateUpdate($data);
        if ($errors !== []) {
            return $this->json($response, ['errors' => $errors], 422);
        }

        $body = json_encode($this->normalize($data), JSON_THROW_ON_ERROR);

        try {
            $upstream = $this->container->get(DataService::class)->put('inventario/' . rawurlencode((string) $id), $body);
            return $this->proxyResponse($response, $upstream);
        } catch (ConnectException) {
            return $this->json($response, ['error' => 'El servicio de datos no está disponible.'], 502);
        } catch (RequestException) {
            return $this->json($response, ['error' => 'No se pudo consultar el servicio de datos.'], 502);
        }
    }

    public function delete(Request $request, Response $response, array $args): Response
    {
        $id = $args['id'] ?? null;
        $idErrors = (new InventarioValidator())->validateId($id);
        if ($idErrors !== []) {
            return $this->json($response, ['errors' => $idErrors], 422);
        }

        try {
            $upstream = $this->container->get(DataService::class)->delete('inventario/' . rawurlencode((string) $id));
            return $this->proxyResponse($response, $upstream);
        } catch (ConnectException) {
            return $this->json($response, ['error' => 'El servicio de datos no está disponible.'], 502);
        } catch (RequestException) {
            return $this->json($response, ['error' => 'No se pudo consultar el servicio de datos.'], 502);
        }
    }

    private function readBody(Request $request): string
    {
        $request->getBody()->rewind();
        return (string) $request->getBody();
    }

    private function normalize(array $data): array
    {
        foreach (['prenda_id', 'stock_actual', 'stock_minimo'] as $field) {
            if (array_key_exists($field, $data)) {
                $data[$field] = (int) $data[$field];
            }
        }
        foreach (['sku', 'codigo_barras', 'talla', 'color'] as $field) {
            if (isset($data[$field]) && is_string($data[$field])) {
                $data[$field] = trim($data[$field]);
            }
        }
        if (isset($data['ubicacion']) && is_string($data['ubicacion'])) {
            $data['ubicacion'] = trim($data['ubicacion']);
            if ($data['ubicacion'] === '') {
                $data['ubicacion'] = null;
            }
        }

        return $data;
    }

    private function proxyResponse(Response $response, Response $upstream): Response
    {
        $response->getBody()->write((string) $upstream->getBody());
        return $response
            ->withHeader('Content-Type', $upstream->getHeaderLine('Content-Type') ?: 'application/json; charset=utf-8')
            ->withStatus($upstream->getStatusCode());
    }

    private function json(Response $response, array $payload, int $status): Response
    {
        $response->getBody()->write(json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR));
        return $response
            ->withHeader('Content-Type', 'application/json; charset=utf-8')
            ->withStatus($status);
    }
}
