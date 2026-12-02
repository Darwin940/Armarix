<?php
declare(strict_types=1);
namespace App\controllers;

use App\Models\User as UserModel;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Container\ContainerInterface;

class User
{
    private ContainerInterface $container;
    public function __construct(ContainerInterface $c) { $this->container = $c; }

    public function read(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        if (isset($args['id'])) {
            $row = UserModel::find($args['id']);
            return $this->json($response, ['data' => $row], 200);
        }
        $rows = UserModel::all()->toArray();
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
        $query = UserModel::query();
        if (!empty($params['nombre'])) {
            $term = '%' . trim((string) $params['nombre']) . '%';
            $query->where(function ($q) use ($term) {
                $q->where('nombre', 'like', $term)->orWhere('apellidos', 'like', $term);
            });
        }
        if (!empty($params['email'])) {
            $query->where('email', 'like', '%' . trim((string) $params['email']) . '%');
        }
        $total = (clone $query)->count();
        $rows = $query->orderBy('id')->offset($offset)->limit($limit)->get()->toArray();
        return $this->json($response, ['data' => $rows, 'pagination' => ['offset'=>$offset,'limit'=>$limit,'total'=>$total]], 200);
    }

    public function create(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $data = is_array($request->getParsedBody()) ? $request->getParsedBody() : [];
        $rolId = filter_var($data['rol_id'] ?? null, FILTER_VALIDATE_INT);
        $nombre = trim((string)($data['nombre'] ?? ''));
        $apellidos = trim((string)($data['apellidos'] ?? ''));
        $email = trim((string)($data['email'] ?? ''));
        $password = (string)($data['password'] ?? '');
        if ($rolId === false || $rolId === null || $nombre === '' || $apellidos === '' || $email === '' || strlen($password) < 8) {
            return $this->json($response, ['error' => 'Datos inválidos'], 422);
        }
        $row = UserModel::create([
            'rol_id' => $rolId,
            'nombre' => $nombre,
            'apellidos' => $apellidos,
            'email' => $email,
            'password_hash' => password_hash($password, PASSWORD_DEFAULT),
            'activo' => $data['activo'] ?? true,
        ]);
        return $this->json($response, ['data' => $row->toArray()], 201);
    }

    public function update(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $row = UserModel::find($args['id'] ?? null);
        if ($row === null) return $this->json($response, ['error' => 'No encontrado'], 404);
        $data = is_array($request->getParsedBody()) ? $request->getParsedBody() : [];
        if (isset($data['nombre'])) $row->nombre = trim((string)$data['nombre']);
        if (isset($data['apellidos'])) $row->apellidos = trim((string)$data['apellidos']);
        if (isset($data['email'])) $row->email = trim((string)$data['email']);
        if (isset($data['rol_id'])) $row->rol_id = (int)$data['rol_id'];
        if (isset($data['activo'])) $row->activo = (bool)$data['activo'];
        if (isset($data['password']) && strlen((string)$data['password']) >= 8) {
            $row->password_hash = password_hash((string)$data['password'], PASSWORD_DEFAULT);
        }
        $row->save();
        return $this->json($response, ['data' => $row->toArray()], 200);
    }

    public function delete(Request $request, Response $response, array $args): Response
    {
        $this->container->get('eloquent');
        $row = UserModel::find($args['id'] ?? null);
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
