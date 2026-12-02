<?php

declare(strict_types=1);

namespace App\Validators;

use Respect\Validation\ValidatorBuilder as v;

final class InventarioValidator
{
    private const ALLOWED_FIELDS = [
        'prenda_id',
        'sku',
        'codigo_barras',
        'talla',
        'color',
        'stock_actual',
        'stock_minimo',
        'ubicacion',
    ];

    private const REQUIRED_ON_CREATE = [
        'prenda_id',
        'sku',
        'codigo_barras',
        'talla',
        'color',
    ];

    public function validateId(mixed $id, string $field = 'id'): array
    {
        $validatedId = filter_var($id, FILTER_VALIDATE_INT);
        if ($validatedId === false || $validatedId < 1) {
            return [$field => 'Debe ser un entero positivo.'];
        }

        return [];
    }

    public function validateBarcode(mixed $codigo): array
    {
        if (v::stringType()->notBlank()->length(v::between(3, 50))->validate($codigo)->hasFailed()) {
            return ['codigo_barras' => 'El código de barras debe tener entre 3 y 50 caracteres.'];
        }

        return [];
    }

    public function validateCreate(array $data): array
    {
        $errors = [];

        foreach (array_diff(array_keys($data), self::ALLOWED_FIELDS) as $field) {
            $errors[$field] = 'Este campo no se puede enviar al crear una variante de inventario.';
        }

        $reglas = $this->reglas();
        foreach (self::REQUIRED_ON_CREATE as $field) {
            if ($reglas[$field]['regla']->validate($data[$field] ?? null)->hasFailed()) {
                $errors[$field] = $reglas[$field]['mensaje'];
            }
        }

        foreach (['stock_actual', 'stock_minimo', 'ubicacion'] as $field) {
            if (!array_key_exists($field, $data)) {
                continue;
            }
            if ($field === 'ubicacion' && ($data[$field] === null || $data[$field] === '')) {
                continue;
            }
            if ($reglas[$field]['regla']->validate($data[$field])->hasFailed()) {
                $errors[$field] = $reglas[$field]['mensaje'];
            }
        }

        return $errors;
    }

    public function validateUpdate(array $data): array
    {
        $errors = [];

        foreach (array_diff(array_keys($data), self::ALLOWED_FIELDS) as $field) {
            $errors[$field] = 'Este campo no se puede actualizar en una variante de inventario.';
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
            if ($field === 'ubicacion' && ($data[$field] === null || $data[$field] === '')) {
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
            'prenda_id' => [
                'regla' => v::intType()->positive(),
                'mensaje' => 'Debe indicar una prenda válida.',
            ],
            'sku' => [
                'regla' => v::stringType()->notBlank()->length(v::between(2, 50))->regex('/^[A-Za-z0-9\-_]+$/'),
                'mensaje' => 'El SKU es obligatorio, alfanumérico (permite - y _) y de 2 a 50 caracteres.',
            ],
            'codigo_barras' => [
                'regla' => v::stringType()->notBlank()->length(v::between(3, 50)),
                'mensaje' => 'El código de barras es obligatorio y debe tener entre 3 y 50 caracteres.',
            ],
            'talla' => [
                'regla' => v::stringType()->notBlank()->length(v::between(1, 10)),
                'mensaje' => 'La talla es obligatoria y debe tener entre 1 y 10 caracteres.',
            ],
            'color' => [
                'regla' => v::stringType()->notBlank()->length(v::between(2, 40)),
                'mensaje' => 'El color es obligatorio y debe tener entre 2 y 40 caracteres.',
            ],
            'stock_actual' => [
                'regla' => v::intType()->greaterThanOrEqual(0),
                'mensaje' => 'El stock actual debe ser un entero mayor o igual a 0.',
            ],
            'stock_minimo' => [
                'regla' => v::intType()->greaterThanOrEqual(0),
                'mensaje' => 'El stock mínimo debe ser un entero mayor o igual a 0.',
            ],
            'ubicacion' => [
                'regla' => v::stringType()->length(v::lessThanOrEqual(60)),
                'mensaje' => 'La ubicación debe ser texto de máximo 60 caracteres.',
            ],
        ];
    }
}
