<?php

declare(strict_types=1);

namespace App\Tests\Validators;

use App\Validators\CategoriaValidator;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class CategoriaValidatorTest extends TestCase
{
    private CategoriaValidator $validator;

    protected function setUp(): void
    {
        $this->validator = new CategoriaValidator();
    }

    public function testAcceptsValidCategory(): void
    {
        self::assertSame([], $this->validator->validateCreate([
            'nombre' => 'Camisas',
            'descripcion' => 'Camisas casuales y formales',
        ]));
    }

    public function testDescriptionIsOptional(): void
    {
        self::assertSame([], $this->validator->validateCreate(['nombre' => 'Vestidos']));
    }

    #[DataProvider('invalidFieldProvider')]
    public function testRejectsInvalidCreateFields(string $field, mixed $value): void
    {
        $data = ['nombre' => 'Calzado', 'descripcion' => 'Descripción válida'];
        $data[$field] = $value;

        self::assertArrayHasKey($field, $this->validator->validateCreate($data));
    }

    public static function invalidFieldProvider(): array
    {
        return [
            'empty nombre' => ['nombre', ''],
            'too short nombre' => ['nombre', 'A'],
            'non-string descripcion' => ['descripcion', 123],
            'unsupported field' => ['id', 10],
        ];
    }

    public function testRejectsEmptyUpdate(): void
    {
        self::assertArrayHasKey('body', $this->validator->validateUpdate([]));
    }

    public function testValidatesPositiveId(): void
    {
        self::assertSame([], $this->validator->validateId(3));
        self::assertArrayHasKey('id', $this->validator->validateId('abc'));
    }
}
