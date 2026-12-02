<?php

declare(strict_types=1);

namespace App\Tests\Validators;

use App\Validators\PrendaValidator;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class PrendaValidatorTest extends TestCase
{
    private PrendaValidator $validator;

    protected function setUp(): void
    {
        $this->validator = new PrendaValidator();
    }

    public function testAcceptsValidGarment(): void
    {
        self::assertSame([], $this->validator->validateCreate($this->validGarment()));
    }

    public function testRejectsSalePriceNotGreaterThanCost(): void
    {
        $garment = $this->validGarment();
        $garment['precio_costo'] = 15000;
        $garment['precio_venta'] = 15000;

        self::assertArrayHasKey('precio_venta', $this->validator->validateCreate($garment));
    }

    #[DataProvider('invalidCreateFieldProvider')]
    public function testRejectsInvalidFields(string $field, mixed $value): void
    {
        $garment = $this->validGarment();
        $garment[$field] = $value;

        self::assertArrayHasKey($field, $this->validator->validateCreate($garment));
    }

    public static function invalidCreateFieldProvider(): array
    {
        return [
            'non-positive categoria_id' => ['categoria_id', 0],
            'invalid codigo_estilo' => ['codigo_estilo', 'CAM 001!'],
            'short nombre' => ['nombre', 'AB'],
            'invalid genero' => ['genero', 'Otro'],
            'negative precio_costo' => ['precio_costo', -10],
            'negative precio_venta' => ['precio_venta', -5],
            'unsupported field' => ['id', 1],
        ];
    }

    public function testAcceptsValidPartialUpdate(): void
    {
        self::assertSame([], $this->validator->validateUpdate(['nombre' => 'Camisa Oxford Slim']));
    }

    public function testRejectsEmptyUpdate(): void
    {
        self::assertArrayHasKey('body', $this->validator->validateUpdate([]));
    }

    private function validGarment(): array
    {
        return [
            'categoria_id' => 1,
            'codigo_estilo' => 'CAM-OX-001',
            'nombre' => 'Camisa Oxford Slim Fit',
            'marca' => 'Armarix',
            'genero' => 'Hombre',
            'precio_costo' => 8000,
            'precio_venta' => 19900,
        ];
    }
}
