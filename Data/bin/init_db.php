<?php

declare(strict_types=1);

$env = static function (string $key, string $default = ''): string {
    $val = $_ENV[$key] ?? getenv($key);
    return ($val !== false && $val !== null && $val !== '') ? (string) $val : $default;
};

$host = $env('DB_HOST', $env('MYSQLHOST', 'db'));
$port = $env('DB_PORT', $env('MYSQLPORT', '3306'));
$db = $env('DB_DATABASE', $env('MYSQLDATABASE', 'amarix_db'));
$user = $env('DB_USERNAME', $env('MYSQLUSER', 'root'));
$pass = $env('DB_PASSWORD', $env('MYSQLPASSWORD', ''));

if ($pass === '') {
    $passFile = $env('DB_PASSWORD_FILE');
    if ($passFile !== '' && is_readable($passFile)) {
        $pass = trim((string) file_get_contents($passFile));
    }
}

$dsn = "mysql:host={$host};port={$port};dbname={$db};charset=utf8mb4";
$pdo = null;
for ($i = 0; $i < 6; $i++) {
    try {
        $pdo = new PDO($dsn, $user, $pass, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::MYSQL_ATTR_INIT_COMMAND => 'SET NAMES utf8mb4',
        ]);
        break;
    } catch (Throwable $e) {
        fwrite(STDERR, "Esperando MySQL ({$host}:{$port})... intento " . ($i + 1) . "\n");
        sleep(2);
    }
}

if (!$pdo) {
    fwrite(STDERR, "No se pudo conectar a MySQL.\n");
    exit(1);
}

$exists = $pdo->query("SHOW TABLES LIKE 'usuarios'")->fetchColumn();
if ($exists !== false) {
    echo "Base de datos {$db} ya inicializada.\n";
    exit(0);
}

$sqlPath = __DIR__ . '/../db_dump/scripts.sql';
if (!is_readable($sqlPath)) {
    fwrite(STDERR, "No se encontró {$sqlPath}\n");
    exit(1);
}

$lines = file($sqlPath, FILE_IGNORE_NEW_LINES);
$delimiter = ';';
$buffer = '';

foreach ($lines as $rawLine) {
    $trimmed = trim($rawLine);
    if ($trimmed === '' || str_starts_with($trimmed, '--')) {
        continue;
    }
    if (preg_match('/^DELIMITER\s+(\S+)$/i', $trimmed, $m)) {
        $delimiter = $m[1];
        continue;
    }
    if (preg_match('/^(DROP\s+DATABASE|CREATE\s+DATABASE|USE\s+)/i', $trimmed)) {
        continue;
    }

    $buffer .= $rawLine . "\n";
    if (str_ends_with(rtrim($buffer), $delimiter)) {
        $stmt = trim(substr(rtrim($buffer), 0, -strlen($delimiter)));
        $buffer = '';
        if ($stmt !== '') {
            $pdo->exec($stmt);
        }
    }
}

echo "Base de datos {$db} inicializada correctamente (tablas, seeders y 4 procedimientos almacenados).\n";
