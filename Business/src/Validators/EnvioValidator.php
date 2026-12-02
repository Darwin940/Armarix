<?php

declare(strict_types=1);

namespace App\Validators;

use Respect\Validation\ValidatorBuilder as v;

final class EnvioValidator
{
    private const ALLOWED_FIELDS = [
        'guia_rastreo',
        'destinatario',
        'telefono',
        'direccion_destino',
        'estado',
        'fecha_estimada_entrega',
        'fecha_entrega',
    ];

    private const REQUIRED_ON_CREATE = [
        'guia_rastreo',
        'destinatario',
        'direccion_destino',
    ];

    private const ESTADOS = ['En_Preparacion', 'Recolectado', 'En_Ruta', 'Entregado', 'Devuelto'];
    private const NULLABLE_FIELDS = ['telefono', 'fecha_estimada_entrega', 'fecha_entrega'];

    public function validateId(mixed $id, string $field = 'id'): array
    {
        $validatedId = filter_var($id, FILTER_VALIDATE_INT);
        if ($validatedId === false || $validatedId < 1) {
            return [$field => 'Debe ser un entero positivo.'];
        }

        return [];
    }

    public function validateGuia(mixed $guia): array
    {
        if (v::stringType()->notBlank()->length(v::between(3, 40))->validate($guia)->hasFailed()) {
            return ['guia_rastreo' => 'La guía de rastreo debe tener entre 3 y 40 caracteres.'];
        }

        return [];
    }

    public function validateCreate(array $data): array
    {
        $errors = [];

        foreach (array_diff(array_keys($data), self::ALLOWED_FIELDS) as $field) {
            $errors[$field] = 'Este campo no se puede enviar al crear un envío.';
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
            $this->validateOptionalField($field, $data[$field], $reglas, $errors);
        }

        return $errors;
    }

    public function validateUpdate(array $data): array
    {
        $errors = [];

        foreach (array_diff(array_keys($data), self::ALLOWED_FIELDS) as $field) {
            $errors[$field] = 'Este campo no se puede actualizar en un envío.';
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
            $this->validateOptionalField($field, $data[$field], $reglas, $errors);
        }

        return $errors;
    }

    private function validateOptionalField(string $field, mixed $value, array $reglas, array &$errors): void
    {
        if (in_array($field, self::NULLABLE_FIELDS, true) && ($value === null || $value === '')) {
            return;
        }

        if ($field === 'fecha_estimada_entrega' || $field === 'fecha_entrega') {
            if (!$this->isValidDateTime($value)) {
                $errors[$field] = 'Debe tener el formato Y-m-d H:i:s.';
            }
            return;
        }

        if ($reglas[$field]['regla']->validate($value)->hasFailed()) {
            $errors[$field] = $reglas[$field]['mensaje'];
        }
    }

    private function isValidDateTime(mixed $value): bool
    {
        if (!is_string($value)) {
            return false;
        }

        $dateTime = trim($value);
        $parsedDateTime = \DateTimeImmutable::createFromFormat('!Y-m-d H:i:s', $dateTime);
        $dateErrors = \DateTimeImmutable::getLastErrors();

        return $parsedDateTime !== false
            && ($dateErrors === false || ($dateErrors['warning_count'] === 0 && $dateErrors['error_count'] === 0))
            && $parsedDateTime->format('Y-m-d H:i:s') === $dateTime;
    }

    private function reglas(): array
    {
        return [
            'guia_rastreo' => [
                'regla' => v::stringType()->notBlank()->length(v::between(3, 40))->regex('/^[A-Za-z0-9\-_]+$/'),
                'mensaje' => 'La guía de rastreo es obligatoria, alfanumérica (permite - y _) y de 3 a 40 caracteres.',
            ],
            'destinatario' => [
                'regla' => v::stringType()->notBlank()->length(v::between(3, 150)),
                'mensaje' => 'El destinatario es obligatorio y debe tener entre 3 y 150 caracteres.',
            ],
            'telefono' => [
                'regla' => v::stringType()->length(v::between(8, 30))->regex('/^[0-9+\-\s()]{8,30}$/'),
                'mensaje' => 'El teléfono debe tener un formato válido de 8 a 30 caracteres.',
            ],
            'direccion_destino' => [
                'regla' => v::stringType()->notBlank()->length(v::between(5, 255)),
                'mensaje' => 'La dirección de destino es obligatoria y debe tener entre 5 y 255 caracteres.',
            ],
            'estado' => [
                'regla' => v::stringType()->in(self::ESTADOS, true),
                'mensaje' => 'El estado debe ser En_Preparacion, Recolectado, En_Ruta, Entregado o Devuelto.',
            ],
        ];
    }
}
