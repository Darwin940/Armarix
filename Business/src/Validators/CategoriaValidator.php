<?php

declare(strict_types=1);

namespace App\Validators;

use Respect\Validation\ValidatorBuilder as v;

final class CategoriaValidator
{
    private const ALLOWED_FIELDS = ['nombre', 'descripcion'];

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
            $errors[$field] = 'Este campo no se puede enviar al crear una categoría.';
        }

        $reglas = $this->reglas();
        if ($reglas['nombre']['regla']->validate($data['nombre'] ?? null)->hasFailed()) {
            $errors['nombre'] = $reglas['nombre']['mensaje'];
        }

        if (array_key_exists('descripcion', $data) && $data['descripcion'] !== null && $data['descripcion'] !== '') {
            if ($reglas['descripcion']['regla']->validate($data['descripcion'])->hasFailed()) {
                $errors['descripcion'] = $reglas['descripcion']['mensaje'];
            }
        }

        return $errors;
    }

    public function validateUpdate(array $data): array
    {
        $errors = [];

        foreach (array_diff(array_keys($data), self::ALLOWED_FIELDS) as $field) {
            $errors[$field] = 'Este campo no se puede actualizar en una categoría.';
        }

        if (array_intersect(array_keys($data), self::ALLOWED_FIELDS) === []) {
            $errors['body'] = 'Debe indicar al menos un campo válido para actualizar.';
            return $errors;
        }

        $reglas = $this->reglas();
        if (array_key_exists('nombre', $data) && $reglas['nombre']['regla']->validate($data['nombre'])->hasFailed()) {
            $errors['nombre'] = $reglas['nombre']['mensaje'];
        }

        if (array_key_exists('descripcion', $data) && $data['descripcion'] !== null && $data['descripcion'] !== '') {
            if ($reglas['descripcion']['regla']->validate($data['descripcion'])->hasFailed()) {
                $errors['descripcion'] = $reglas['descripcion']['mensaje'];
            }
        }

        return $errors;
    }

    private function reglas(): array
    {
        return [
            'nombre' => [
                'regla' => v::stringType()->notBlank()->length(v::between(2, 80)),
                'mensaje' => 'El nombre de la categoría es obligatorio y debe tener entre 2 y 80 caracteres.',
            ],
            'descripcion' => [
                'regla' => v::stringType()->length(v::lessThanOrEqual(255)),
                'mensaje' => 'La descripción debe ser texto de máximo 255 caracteres.',
            ],
        ];
    }
}
