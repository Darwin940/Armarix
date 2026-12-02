<?php

declare(strict_types=1);

$container->set('config_bd', function () {
    $env = static function (string $key, string $default = ''): string {
        $val = $_ENV[$key] ?? getenv($key);
        return ($val !== false && $val !== null && $val !== '') ? (string) $val : $default;
    };

    $password = $env('DB_PASSWORD', $env('MYSQLPASSWORD'));
    $passwordFile = $env('DB_PASSWORD_FILE');
    if ($password === '' && $passwordFile !== '' && is_readable($passwordFile)) {
        $password = trim((string) file_get_contents($passwordFile));
    }

    return (object) [
        'host'     => $env('DB_HOST', $env('MYSQLHOST', 'db')),
        'port'     => $env('DB_PORT', $env('MYSQLPORT', '3306')),
        'database' => $env('DB_DATABASE', $env('MYSQLDATABASE', 'amarix_db')),
        'username' => $env('DB_USERNAME', $env('MYSQLUSER', 'root')),
        'password' => $password,
        'charset'  => $env('DB_CHARSET', 'utf8mb4'),
    ];
});
