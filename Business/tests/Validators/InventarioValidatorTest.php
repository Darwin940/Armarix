<?php

declare(strict_types=1);

namespace App\Tests\Validators;

use App\Validators\InventarioValidator;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class InventarioValidatorTest extends TestCase
{
    private InventarioValidator $validator;

    protected function setUp(): void
    {
        $this->validator = new InventarioValidator();
    }

    public function testAcceptsValidVariant(): void
    {
        self::assertSame([], $this->validator->validateCreate($this->validVariant()));
    }

    #[DataProvider('invalidCreateFieldProvider')]
    public function testRejectsInvalidFields(string $field, mixed $value): void
    {
        $variant = $this->validVariant();
        $variant[$field] = $value;

        self::assertArrayHasKey($field, $this->validator->validateCreate($variant));
    }

    public static function invalidCreateFieldProvider(): array
    {
        return [
            'non-positive prenda_id' => ['prenda_id', 0],
            'invalid sku' => ['sku', 'SKU CON ESPACIOS'],
            'short barcode' => ['codigo_barras', '12'],
            'empty talla' => ['talla', ''],
            'short color' => ['color', 'A'],
            'negative stock_actual' => ['stock_actual', -1],
            'negative stock_minimo' => ['stock_minimo', -2],
            'unsupported field' => ['id', 1],
        ];
    }

    public function testValidatesBarcode(): void
    {
        self::assertSame([], $this->validator->validateBarcode('7501000000011'));
        self::assertArrayHasKey('codigo_barras', $this->validator->validateBarcode('12'));
    }

    public function testAcceptsValidPartialUpdate(): void
    {
        self::assertSame([], $this->validator->validateUpdate(['stock_actual' => 12, 'ubicacion' => 'Bodega A-2']));
    }

    public function testRejectsEmptyUpdate(): void
    {
        self::assertArrayHasKey('body', $this->validator->validateUpdate([]));
    }

    private function validVariant(): array
    {
        return [
            'prenda_id' => 1,
            'sku' => 'CAM-OX-001-S-AZ',
            'codigo_barras' => '7501000000011',
            'talla' => 'S',
            'color' => 'Azul',
            'stock_actual' => 10,
            'stock_minimo' => 5,
            'ubicacion' => 'Estante A1',
        ];
    }
}
