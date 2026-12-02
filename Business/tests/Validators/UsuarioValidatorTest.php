<?php

declare(strict_types=1);

namespace App\Tests\Validators;

use App\Validators\UsuarioValidator;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class UsuarioValidatorTest extends TestCase
{
    private UsuarioValidator $validator;

    protected function setUp(): void
    {
        $this->validator = new UsuarioValidator();
    }

    public function testAcceptsValidUser(): void
    {
        self::assertSame([], $this->validator->validateCreate($this->validUser()));
    }

    #[DataProvider('invalidCreateFieldProvider')]
    public function testRejectsInvalidCreateFields(string $field, mixed $value): void
    {
        $user = $this->validUser();
        $user[$field] = $value;

        self::assertArrayHasKey($field, $this->validator->validateCreate($user));
    }

    public static function invalidCreateFieldProvider(): array
    {
        return [
            'non-positive rol_id' => ['rol_id', 0],
            'short nombre' => ['nombre', 'A'],
            'numeric apellidos' => ['apellidos', 'Cortes 123'],
            'invalid email' => ['email', 'no-es-correo'],
            'weak password' => ['password', 'clave123'],
            'unsupported field' => ['id', 1],
        ];
    }

    public function testAcceptsValidPartialUpdate(): void
    {
        self::assertSame([], $this->validator->validateUpdate(['nombre' => 'Carlos', 'activo' => 0]));
    }

    public function testRejectsEmptyUpdate(): void
    {
        self::assertArrayHasKey('body', $this->validator->validateUpdate([]));
    }

    public function testValidatesPositiveId(): void
    {
        self::assertSame([], $this->validator->validateId('5'));
        self::assertArrayHasKey('id', $this->validator->validateId(0));
    }

    private function validUser(): array
    {
        return [
            'rol_id' => 1,
            'nombre' => 'Ana Maria',
            'apellidos' => 'Rodriguez Solis',
            'email' => 'ana@armarix.test',
            'password' => 'Clave123#',
        ];
    }
}
