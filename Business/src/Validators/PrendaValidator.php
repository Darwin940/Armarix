<?php

declare(strict_types=1);

namespace App\Validators;

use Respect\Validation\ValidatorBuilder as v;

final class PrendaValidator
{
    private const ALLOWED_FIELDS = [
        'categoria_id',
        'codigo_estilo',
        'nombre',
        'descripcion',
        'marca',
        'genero',
        'precio_costo',
        'precio_venta',
        'imagen_url',
        'activo',
    ];

    private const REQUIRED_ON_CREATE = [
        'categoria_id',
        'codigo_estilo',
        'nombre',
        'precio_costo',
        'precio_venta',
    ];

    private const NULLABLE_FIELDS = ['descripcion', 'marca', 'imagen_url'];
    private const GENEROS = ['Hombre', 'Mujer', 'Unisex', 'Infantil'];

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
            $errors[$field] = 'Este campo no se puede enviar al crear una prenda.';
        }

        $reglas = $this->reglas();
        foreach (self::REQUIRED_ON_CREATE as $field) {
            if ($reglas[$field]['regla']->validate($data[$field] ?? null)->hasFailed()) {
                $errors[$field] = $reglas[$field]['mensaje'];
            }
        }

        foreach (array_diff(self::ALLOWED_FIELDS, self::REQUIRED_ON_CREATE) as $field) {
            if (!array_key_exists($field, $data)) {
                continue;
            }
            if (in_array($field, self::NULLABLE_FIELDS, true) && ($data[$field] === null || $data[$field] === '')) {
                continue;
            }
            if ($reglas[$field]['regla']->validate($data[$field])->hasFailed()) {
                $errors[$field] = $reglas[$field]['mensaje'];
            }
        }

        $this->validatePriceMargin($data, $errors);

        return $errors;
    }

    public function validateUpdate(array $data): array
    {
        $errors = [];

        foreach (array_diff(array_keys($data), self::ALLOWED_FIELDS) as $field) {
            $errors[$field] = 'Este campo no se puede actualizar en una prenda.';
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
            if (in_array($field, self::NULLABLE_FIELDS, true) && ($data[$field] === null || $data[$field] === '')) {
                continue;
            }
            if ($reglas[$field]['regla']->validate($data[$field])->hasFailed()) {
                $errors[$field] = $reglas[$field]['mensaje'];
            }
        }

        $this->validatePriceMargin($data, $errors);

        return $errors;
    }

    private function validatePriceMargin(array $data, array &$errors): void
    {
        if (
            array_key_exists('precio_costo', $data)
            && array_key_exists('precio_venta', $data)
            && !isset($errors['precio_costo'])
            && !isset($errors['precio_venta'])
            && (float) $data['precio_venta'] <= (float) $data['precio_costo']
        ) {
            $errors['precio_venta'] = 'El precio de venta debe ser mayor que el precio de costo.';
        }
    }

    private function reglas(): array
    {
        return [
            'categoria_id' => [
                'regla' => v::intType()->positive(),
                'mensaje' => 'Debe seleccionar una categoría válida.',
            ],
            'codigo_estilo' => [
                'regla' => v::stringType()->notBlank()->length(v::between(2, 40))->regex('/^[A-Za-z0-9\-_]+$/'),
                'mensaje' => 'El código de estilo es obligatorio, alfanumérico (permite - y _) y de 2 a 40 caracteres.',
            ],
            'nombre' => [
                'regla' => v::stringType()->notBlank()->length(v::between(3, 150)),
                'mensaje' => 'El nombre de la prenda es obligatorio y debe tener entre 3 y 150 caracteres.',
            ],
            'descripcion' => [
                'regla' => v::stringType(),
                'mensaje' => 'La descripción debe ser texto.',
            ],
            'marca' => [
                'regla' => v::stringType()->length(v::lessThanOrEqual(80)),
                'mensaje' => 'La marca debe ser texto de máximo 80 caracteres.',
            ],
            'genero' => [
                'regla' => v::stringType()->in(self::GENEROS, true),
                'mensaje' => 'El género debe ser Hombre, Mujer, Unisex o Infantil.',
            ],
            'precio_costo' => [
                'regla' => v::number()->greaterThanOrEqual(0),
                'mensaje' => 'El precio de costo es obligatorio y debe ser un número mayor o igual a 0.',
            ],
            'precio_venta' => [
                'regla' => v::number()->greaterThanOrEqual(0),
                'mensaje' => 'El precio de venta es obligatorio y debe ser un número mayor o igual a 0.',
            ],
            'imagen_url' => [
                'regla' => v::stringType()->length(v::lessThanOrEqual(255)),
                'mensaje' => 'La URL de imagen debe ser texto de máximo 255 caracteres.',
            ],
            'activo' => [
                'regla' => v::in([0, 1, true, false], true),
                'mensaje' => 'El estado activo debe ser booleano o 0/1.',
            ],
        ];
    }
}
