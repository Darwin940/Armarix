<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Envio extends Model
{
    protected $table = 'envios';

    protected $fillable = [
        'guia_rastreo',
        'destinatario',
        'telefono',
        'direccion_destino',
        'estado',
        'fecha_estimada_entrega',
        'fecha_entrega',
    ];

    protected $casts = [
        'id' => 'integer',
    ];
}
