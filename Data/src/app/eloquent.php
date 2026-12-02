<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as Capsule;

$conf = $container->get('config_bd');

$capsule = new Capsule();
$capsule->addConnection([
    'driver'    => 'mysql',
    'host'      => $conf->host,
    'port'      => $conf->port,
    'database'  => $conf->database,
    'username'  => $conf->username,
    'password'  => $conf->password,
    'charset'   => $conf->charset,
    'collation' => 'utf8mb4_unicode_ci',
    'prefix'    => '',
]);

$capsule->setAsGlobal();
$capsule->bootEloquent();

$container->set('eloquent', fn () => $capsule);
