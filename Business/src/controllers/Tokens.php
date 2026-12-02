<?php

declare(strict_types=1);

namespace App\controllers;

use App\Services\DataService;
use Firebase\JWT\JWT;
use Psr\Container\ContainerInterface;
use Psr\Http\Message\ResponseInterface;

class Tokens
{
    public function __construct(protected ContainerInterface $container) {}

    public function generateTokens(array $credentials): array
    {
        $id = $credentials['id'];
        $email = $credentials['email'];
        $rolId = $credentials['rol_id'];
        $now = time();
        $config = $this->container->get('config');

        $payload = [
            'iss' => 'armarix-business',
            'iat' => $now,
            'exp' => $now + $config->jwt_ttl,
            'sub' => $id,
            'email' => $email,
            'rol_id' => $rolId,
        ];
        $payloadRef = [
            'iss' => 'armarix-business',
            'iat' => $now,
            'sub' => $id,
        ];

        return [
            'token' => JWT::encode($payload, $config->key, 'HS256'),
            'tkRef' => JWT::encode($payloadRef, $config->key, 'HS256'),
        ];
    }

    protected function saveRefreshToken(string $id, string $tkRef): ResponseInterface
    {
        $service = $this->container->get(DataService::class);
        return $service->put('auth/tkref/' . rawurlencode($id), json_encode(
            ['tkRef' => $tkRef],
            JSON_THROW_ON_ERROR
        ));
    }

    protected function verifyToken(string $id, string $tkRef): mixed
    {
        $service = $this->container->get(DataService::class);
        $upstream = $service->post('auth/verify_token/' . rawurlencode($id), json_encode(
            ['tkRef' => $tkRef],
            JSON_THROW_ON_ERROR
        ));

        return json_decode((string) $upstream->getBody(), true);
    }
}
