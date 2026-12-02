<?php

declare(strict_types=1);

namespace App\Tests\Validators;

use App\Validators\EnvioValidator;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class EnvioValidatorTest extends TestCase
{
    private EnvioValidator $validator;

    protected function setUp(): void
    {
        $this->validator = new EnvioValidator();
    }

    public function testAcceptsValidShipment(): void
    {
        self::assertSame([], $this->validator->validateCreate($this->validShipment()));
    }

    #[DataProvider('invalidCreateFieldProvider')]
    public function testRejectsInvalidFields(string $field, mixed $value): void
    {
        $shipment = $this->validShipment();
        $shipment[$field] = $value;

        self::assertArrayHasKey($field, $this->validator->validateCreate($shipment));
    }

    public static function invalidCreateFieldProvider(): array
    {
        return [
            'invalid guia_rastreo' => ['guia_rastreo', 'GUIA INVALIDA!'],
            'short destinatario' => ['destinatario', 'AB'],
            'invalid telefono' => ['telefono', 'abc'],
            'short direccion' => ['direccion_destino', 'SJ'],
            'invalid estado' => ['estado', 'Cancelado'],
            'invalid fecha_estimada_entrega' => ['fecha_estimada_entrega', '2026-02-30 10:00:00'],
            'invalid fecha_entrega' => ['fecha_entrega', '15/10/2026'],
            'unsupported field' => ['id', 1],
        ];
    }

    public function testValidatesGuia(): void
    {
        self::assertSame([], $this->validator->validateGuia('ARM-2026-0001'));
        self::assertArrayHasKey('guia_rastreo', $this->validator->validateGuia('A'));
    }

    public function testAcceptsValidPartialUpdate(): void
    {
        self::assertSame([], $this->validator->validateUpdate([
            'estado' => 'Entregado',
            'fecha_entrega' => '2026-11-27 14:30:00',
        ]));
    }

    public function testRejectsEmptyUpdate(): void
    {
        self::assertArrayHasKey('body', $this->validator->validateUpdate([]));
    }

    private function validShipment(): array
    {
        return [
            'guia_rastreo' => 'ARM-2026-0001',
            'destinatario' => 'Maria Lopez',
            'telefono' => '8888-1234',
            'direccion_destino' => 'San Jose, Montes de Oca, 100m norte de la UCR',
            'estado' => 'En_Preparacion',
            'fecha_estimada_entrega' => '2026-11-30 18:00:00',
        ];
    }
}
