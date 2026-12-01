<?php

namespace App\Http\Controllers;

use App\Models\Listing;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class BuyController extends Controller
{
    public function buyListing(Request $request, string $id, string $listing_id){
        $imgname = $request->file('payment_proof')->getClientOriginalName();
        if($request->hasFile('payment_proof')) {
            $path = $request->file('payment_proof')->store('uploads', 'public');

            Listing::updateOrCreate(
                ['id' => $listing_id],
                [
                'buyer_id' => $id,
                'proof_filepath' => $path,
                'proof_filename' => $imgname,
                ]
            );

        }
    }
}
