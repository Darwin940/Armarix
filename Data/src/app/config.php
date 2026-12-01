<?php

declare(strict_types=1);

$container->set('config_bd', function () {
    $password = $_ENV['DB_PASSWORD'] ?? '';
    $passwordFile = $_ENV['DB_PASSWORD_FILE'] ?? getenv('DB_PASSWORD_FILE') ?: '';
    if ($password === '' && $passwordFile !== '' && is_readable($passwordFile)) {
        $password = trim((string) file_get_contents($passwordFile));
    }

    return (object) [
        'host'     => $_ENV['DB_HOST'] ?? 'db',
        'port'     => $_ENV['DB_PORT'] ?? '3306',
        'database' => $_ENV['DB_DATABASE'] ?? 'amarix_db',
        'username' => $_ENV['DB_USERNAME'] ?? 'root',
        'password' => $password,
        'charset'  => $_ENV['DB_CHARSET'] ?? 'utf8mb4',
    ];
});
