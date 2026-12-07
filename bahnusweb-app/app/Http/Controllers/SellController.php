<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Listing;
use App\Models\Complaint;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class SellController extends Controller
{
    public function createListing(Request $request)
    {
                $request->validate([
            'payment_file' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);
        $title = $request->title;
        $sellID = $request->seller_id;
        $fish = $request->fish_type;
        $weight = $request->weight;
        $price = $request->price_per_kg;
        $locname = $request->location_name;
        $loclink = $request->location_link;
        $date = $request->collection_date;
        
        $imgname = $request->file('payment_file')->getClientOriginalName();

        if($request->hasFile('payment_file')){
            $path = $request->file('payment_file')->store('uploads', 'public');
        }


        $newListing = Listing::create([
            'title' => $title,
            'seller_id' => $sellID,
            'buyer_id' => null,
            'fish_type' => $fish,
            'weight' => $weight,
            'price_per_kg' => $price,
            'collection_date' => $date,
            'payment_filepath' => $path,
            'payment_filename' => $imgname,
            'proof_filepath' => null,
            'proof_filename' => null,
            'location_name' => $locname,
            'location_link' => $loclink,
            'payment_status' => 'unpaid'
        ]);
    
        
        return to_route('listings');
        
    }

    public function editListing(string $id){
        $edit_data = Listing::findOrFail($id);

        return Inertia::render('seller/edit_listings', [
            'listing' => $edit_data
        ]);
    }

    public function approve(string $id, string $seller_id)
    {
        $approved_listing = Listing::updateOrCreate(
            ['id' => $id],
            ['payment_status' => 'paid']
        );

            $selected_listing = Listing::where([
                ['id', '=', $id],
            ])->firstOrFail();
        
            $seller_account = User::where([
                ['id', '=', $seller_id],
            ])->firstOrFail();

            $seller_balance = $seller_account->balance;

            $price = $selected_listing->price_per_kg;
            $weight = $selected_listing->weight;

            $payout = $price * $weight;
        
            User::updateOrCreate(
                ['id' => $seller_id],
                [
                    'balance' => $seller_balance + $payout,
                ]
            );
    }

    public function cancel(string $id)
    {
        $cancelled_listing = Listing::updateOrCreate(
            ['id' => $id],
            ['payment_status' => 'cancelled']
        );
    }

    public function submitComplaint(Request $request, string $id){
        $safety = $request->safety_point;
        $health = $request->health_point;
        $fuel = $request->fuel_point;
        $equipment = $request->equipment_point;
        $comment = $request->comment;

        $newComplaint = Complaint::create([
            'user_id' => $id,
            'safety_point' => $safety,
            'health_point' => $health,
            'fuel_point' => $fuel,
            'equipment_point' => $equipment,
            'comment' => $comment
        ]);
    }

    public function showMyList(){
        $my_id = Auth::id();
        $my_listing_data = Listing::where('seller_id', $my_id)->get();
        
        $seller_data = User::findOrFail($my_id)->get();

        return Inertia::render('seller/my_listings', [
            'listings' => $my_listing_data, 'seller_data' => $seller_data
        ]);
    }

    public function updateListing(string $id, Request $request){
        $request->validate([
            'payment_filepath' => ['required', 'file', 'mimes:jpg,jpeg,png,webp,pdf', 'max:5120'],
        ]);

        $title = $request->title;
        $fish = $request->fish_type;
        $weight = $request->weight;
        $price = $request->price_per_kg;
        $locname = $request->location_name;
        $loclink = $request->location_link;
        $date = $request->collection_date;

        if($request->hasFile('payment_filepath')){
            $imgname = $request->file('payment_filepath')->getClientOriginalName();
            $path = $request->file('payment_filepath')->store('uploads', 'public');
        
            Listing::updateOrCreate(
                ['id' => $id],
                [
                'title' => $title,
                'fish_type' => $fish,
                'weight' => $weight,
                'price_per_kg' => $price,
                'collection_date' => $date,
                'payment_filepath' => $path,
                'payment_filename' => $imgname,
                'location_name' => $locname,
                'location_link' => $loclink,
                ]
            );
            }

    }
}
