<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Listing;
use App\Models\Complaint;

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

    public function approve(string $id)
    {
        $approved_listing = Listing::updateOrCreate(
            ['id' => $id],
            ['payment_status' => 'paid']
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
        $safety = $request->safety;
        $health = $request->health;
        $fuel = $request->fuel;
        $equipment = $request->equipment;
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
}
