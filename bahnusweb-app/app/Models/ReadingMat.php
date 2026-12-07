<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ReadingMats extends Model
{
        protected $table = "readingmats";

    protected $fillable = ['topic', 'infotexts', 'extra_links'];
}
