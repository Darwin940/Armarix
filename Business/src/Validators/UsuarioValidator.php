<?php

declare(strict_types=1);

namespace App\Validators;

use Respect\Validation\ValidatorBuilder as v;

final class UsuarioValidator
{
    private const ALLOWED_FIELDS = ['rol_id', 'nombre', 'apellidos', 'email', 'password', 'activo'];
    private const REQUIRED_ON_CREATE = ['rol_id', 'nombre', 'apellidos', 'email', 'password'];

    public function validateId(mixed $id, string $field = 'id'): array
    {
        $validatedId = filter_var($id, FILTER_VALIDATE_INT);
        if ($validatedId === false || $validatedId < 1) {
            return [$field => 'Debe ser un entero positivo.'];
        }

        return [];
    }

    public function validateCreate(array $data): array
    {
        $errors = [];

        foreach (array_diff(array_keys($data), self::ALLOWED_FIELDS) as $field) {
            $errors[$field] = 'Este campo no se puede enviar al crear un usuario.';
        }

        $reglas = $this->reglas();
        foreach (self::REQUIRED_ON_CREATE as $field) {
            $valor = $data[$field] ?? null;
            if ($reglas[$field]['regla']->validate($valor)->hasFailed()) {
                $errors[$field] = $reglas[$field]['mensaje'];
            }
        }

        if (array_key_exists('activo', $data) && $reglas['activo']['regla']->validate($data['activo'])->hasFailed()) {
            $errors['activo'] = $reglas['activo']['mensaje'];
        }

        return $errors;
    }

    public function validateUpdate(array $data): array
    {
        $errors = [];

        foreach (array_diff(array_keys($data), self::ALLOWED_FIELDS) as $field) {
            $errors[$field] = 'Este campo no se puede actualizar en un usuario.';
        }

        if (array_intersect(array_keys($data), self::ALLOWED_FIELDS) === []) {
            $errors['body'] = 'Debe indicar al menos un campo válido para actualizar.';
            return $errors;
        }

        $reglas = $this->reglas();
        foreach (self::ALLOWED_FIELDS as $field) {
            if (!array_key_exists($field, $data)) {
                continue;
            }
            if ($reglas[$field]['regla']->validate($data[$field])->hasFailed()) {
                $errors[$field] = $reglas[$field]['mensaje'];
            }
        }

        return $errors;
    }

    private function reglas(): array
    {
        return [
            'rol_id' => [
                'regla' => v::intType()->positive(),
                'mensaje' => 'Debe seleccionar un rol válido.',
            ],
            'nombre' => [
                'regla' => v::stringType()
                    ->notBlank()
                    ->length(v::between(2, 100))
                    ->regex('/^[A-Za-zÑñÁÉÍÓÚáéíóúÜü\s]+$/u'),
                'mensaje' => 'El nombre es obligatorio y debe tener entre 2 y 100 caracteres, solo letras y espacios.',
            ],
            'apellidos' => [
                'regla' => v::stringType()
                    ->notBlank()
                    ->length(v::between(2, 100))
                    ->regex('/^[A-Za-zÑñÁÉÍÓÚáéíóúÜü\s]+$/u'),
                'mensaje' => 'Los apellidos son obligatorios y deben tener entre 2 y 100 caracteres, solo letras y espacios.',
            ],
            'email' => [
                'regla' => v::stringType()->notBlank()->length(v::lessThanOrEqual(150))->email(),
                'mensaje' => 'El correo electrónico es obligatorio y debe tener un formato válido.',
            ],
            'password' => [
                'regla' => v::stringType()
                    ->notBlank()
                    ->length(v::between(8, 64))
                    ->regex('/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[#$@*!._-])[\s\S]{8,64}$/'),
                'mensaje' => 'La contraseña debe tener entre 8 y 64 caracteres e incluir mayúscula, minúscula, número y un símbolo especial.',
            ],
            'activo' => [
                'regla' => v::in([0, 1, true, false], true),
                'mensaje' => 'El estado activo debe ser booleano o 0/1.',
            ],
        ];
    }
}
