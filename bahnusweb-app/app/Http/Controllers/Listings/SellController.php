<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Listing;
use App\Models\Complaint;

class SellController extends Controller
{
    public function createListing(Request $request)
    {
        $title = $request->title;
        $sellID = $request->sellID;
        $fish = $request->fish;
        $weight = $request->weight;
        $price = $request->price;
        $date = $request->paydate;
        $payimg = $request->payimg;
        $payname = $request->payname;
        $locname = $request->locname;
        $loclink = $request->loclink;

        $newListing = Listing::create([
            'title' => $title,
            'seller_id' => $sellID,
            'buyer_id' => null,
            'fish_type' => $fish,
            'weight' => $weight,
            'price_per_kg' => $price,
            'collection_date' => $date,
            'payment_filepath' => $payimg,
            'payment_filename' => $payname,
            'proof_filepath' => null,
            'proof_filename' => null,
            'location_name' => $locname,
            'location_link' => $loclink,
            'payment_status' => 'unpaid'
        ]);
    
        
        return to_route('dashboard');
        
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
