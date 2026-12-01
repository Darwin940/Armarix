<?php
declare(strict_types=1);
namespace App\controllers;
use Psr\Container\ContainerInterface;
class Prenda extends CrudProxy { public function __construct(ContainerInterface $c) { parent::__construct($c, 'prendas'); } }
