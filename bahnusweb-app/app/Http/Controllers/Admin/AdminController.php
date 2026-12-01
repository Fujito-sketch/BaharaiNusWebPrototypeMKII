<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\ReadingMats;

class AdminController extends Controller
{
    
    public function addMaterial(Request $request)
    {
        $topic = $request->topic;
        $texts = $request->texts;
        $links = $request->links;

        $newReadingMats = ReadingMats::create([
            'topic' => $topic,
            'infotexts' => $texts,
            'extra_links' => $links,
        ]);
    }

}
