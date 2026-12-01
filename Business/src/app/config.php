<?php
use DI\Container;
use App\Services\DataService;

/** @var Container $container */
$container->set(DataService::class, function (Container $c) {
    return new DataService($c);
});
