<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Envio extends Model
{
    protected $table = 'envios';

    protected $fillable = [
        'venta_id',
        'repartidor_id',
        'guia_rastreo',
        'direccion_destino',
        'latitud',
        'longitud',
        'estado',
        'fecha_estimada_entrega',
        'fecha_entrega',
    ];

    protected $casts = [
        'id'            => 'integer',
        'venta_id'      => 'integer',
        'repartidor_id' => 'integer',
        'latitud'       => 'float',
        'longitud'      => 'float',
    ];

    public function venta(): BelongsTo
    {
        return $this->belongsTo(Venta::class, 'venta_id');
    }

    public function repartidor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'repartidor_id');
    }
}
