<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Listing extends Model
{
    protected $table = "listings";

    protected $fillable = ['title', 'seller_id', 'buyer_id', 'fish_type', 'weight', 'price_per_kg', 
    'collection_date', 'payment_filepath'
    , 'payment_filename', 'proof_filepath', 'proof_filename', 'location_name', 'location_link', 'payment_status'];
    
    public function seller(): BelongsTo
    {
        return $this->belongsTo(User::class, 'seller_id');
    }
    
    public function buyer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'buyer_id');
    }

}
