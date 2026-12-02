<?php

namespace App\Http\Controllers;

use App\Models\Listing;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use App\Models\User;

class BuyController extends Controller
{
    public function buyListing(Request $request, string $buyer_id, string $listing_id, string $seller_id){
        $imgname = $request->file('payment_proof')->getClientOriginalName();
        if($request->hasFile('payment_proof')) {
            $path = $request->file('payment_proof')->store('uploads', 'public');

            $selected_listing = Listing::where([
                ['id', '=', $listing_id]
            ])->first();

            $seller_account = User::where([
                ['id', '=', $seller_id]
            ])->first();

            $seller_balance = $seller_account->balance;

            $price = $selected_listing->price_per_kg;
            $weight = $selected_listing->weight;

            $payout = $price * $weight;

            Listing::updateOrCreate(
                ['id' => $listing_id],
                [
                    'buyer_id' => $buyer_id,
                    'proof_filepath' => $path,
                    'proof_filename' => $imgname,
                ]
            );

            User::updateOrCreate(
                ['id' => $seller_id],
                [
                    'balance' => $seller_balance + $payout
                ]
            );
        }
    }
}
