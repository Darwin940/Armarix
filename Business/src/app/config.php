<?php

declare(strict_types=1);

$container->set('config', function () {
    $env = static function (string $key, string $default = ''): string {
        $val = $_ENV[$key] ?? getenv($key);
        return ($val !== false && $val !== null && $val !== '') ? (string) $val : $default;
    };

    return (object) [
        'api_data' => rtrim($env('API_DATA', 'http://webdatos/api'), '/'),
        'key' => $env('KEY'),
        'timeout' => (float) $env('API_TIMEOUT', '10'),
        'jwt_ttl' => (int) $env('JWT_TTL', '3600'),
    ];
});

$container->set(\App\Services\DataService::class, function ($container) {
    return new \App\Services\DataService($container->get('config'));
});
