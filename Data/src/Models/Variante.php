<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Variante extends Model
{
    protected $table = 'inventario_variantes';
    public $timestamps = false;

    protected $fillable = [
        'prenda_id',
        'sku',
        'codigo_barras',
        'talla',
        'color',
        'stock_actual',
        'stock_minimo',
        'ubicacion',
    ];

    protected $casts = [
        'id'           => 'integer',
        'prenda_id'    => 'integer',
        'stock_actual' => 'integer',
        'stock_minimo' => 'integer',
    ];

    public function prenda(): BelongsTo
    {
        return $this->belongsTo(Prenda::class, 'prenda_id');
    }
}
