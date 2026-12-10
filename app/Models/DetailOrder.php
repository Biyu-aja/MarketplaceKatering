<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DetailOrder extends Model
{
    protected $fillable = [
        'harga_satuan',
        'jumlah',
        'subtotal',
        'catatan',
        'id_order',
        'id_menu',
    ];

    public function order(){
        return $this->belongsTo(Order::class, 'id_order');
    }

    public function menu(){
        return $this->belongsTo(Menu::class, 'id_menu');
    }
}
