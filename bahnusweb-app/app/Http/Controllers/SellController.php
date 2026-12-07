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
    private function ensureNelayan(): void
    {
        abort_unless(Auth::user()?->role === 'nelayan', 403, 'Aksi ini khusus untuk Nelayan.');
    }

    public function createListing(Request $request)
    {
        $this->ensureNelayan();

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'fish_type' => ['required', 'string', 'max:255'],
            'weight' => ['required', 'integer', 'min:1', 'max:100000'],
            'price_per_kg' => ['required', 'integer', 'min:1', 'max:100000000'],
            'collection_date' => ['required', 'date'],
            'location_name' => ['required', 'string', 'max:255'],
            'location_link' => ['required', 'string', 'max:500'],
            'payment_file' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);

        $imgname = $request->file('payment_file')->getClientOriginalName();
        $path = $request->file('payment_file')->store('uploads', 'public');

        Listing::create([
            'title' => $validated['title'],
            'seller_id' => Auth::id(),
            'buyer_id' => null,
            'fish_type' => $validated['fish_type'],
            'weight' => $validated['weight'],
            'price_per_kg' => $validated['price_per_kg'],
            'collection_date' => $validated['collection_date'],
            'payment_filepath' => $path,
            'payment_filename' => $imgname,
            'proof_filepath' => null,
            'proof_filename' => null,
            'location_name' => $validated['location_name'],
            'location_link' => $validated['location_link'],
            'payment_status' => 'unpaid',
        ]);

        return to_route('listings');
    }

    public function editListing(string $id)
    {
        $this->ensureNelayan();

        $edit_data = Listing::findOrFail($id);

        return Inertia::render('seller/edit_listings', [
            'listing' => $edit_data,
        ]);
    }

    public function approve(string $id, string $seller_id)
    {
        $this->ensureNelayan();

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
        $this->ensureNelayan();

        $cancelled_listing = Listing::updateOrCreate(
            ['id' => $id],
            ['payment_status' => 'cancelled']
        );
    }

       public function submitComplaint(Request $request)
    {
        $this->ensureNelayan();

        $validated = $request->validate([
            'safety_point' => ['required', 'integer', 'min:0', 'max:100'],
            'health_point' => ['required', 'integer', 'min:0', 'max:100'],
            'fuel_point' => ['required', 'integer', 'min:0', 'max:100'],
            'equipment_point' => ['required', 'integer', 'min:0', 'max:100'],
            'comment' => ['required', 'string', 'max:2000'],
        ]);

        Complaint::create([
            'user_id' => Auth::id(),
            'safety_point' => $validated['safety_point'],
            'health_point' => $validated['health_point'],
            'fuel_point' => $validated['fuel_point'],
            'equipment_point' => $validated['equipment_point'],
            'comment' => $validated['comment'],
        ]);

        return back();
    }

    public function showMyList()
    {
        $this->ensureNelayan();

        $my_id = Auth::id();
        $my_listing_data = Listing::where('seller_id', $my_id)->get();

        $seller_data = User::findOrFail($my_id)->get();

        return Inertia::render('seller/my_listings', [
            'listings' => $my_listing_data,
            'seller_data' => $seller_data,
        ]);
    }

    public function updateListing(string $id, Request $request)
    {
        $this->ensureNelayan();

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'fish_type' => ['required', 'string', 'max:255'],
            'weight' => ['required', 'integer', 'min:1', 'max:100000'],
            'price_per_kg' => ['required', 'integer', 'min:1', 'max:100000000'],
            'collection_date' => ['required', 'date'],
            'location_name' => ['required', 'string', 'max:255'],
            'location_link' => ['required', 'string', 'max:500'],
            'payment_filepath' => ['required', 'file', 'mimes:jpg,jpeg,png,webp,pdf', 'max:5120'],
        ]);

        if ($request->hasFile('payment_filepath')) {
            $imgname = $request->file('payment_filepath')->getClientOriginalName();
            $path = $request->file('payment_filepath')->store('uploads', 'public');

            Listing::updateOrCreate(
                ['id' => $id],
                [
                    'title' => $validated['title'],
                    'fish_type' => $validated['fish_type'],
                    'weight' => $validated['weight'],
                    'price_per_kg' => $validated['price_per_kg'],
                    'collection_date' => $validated['collection_date'],
                    'payment_filepath' => $path,
                    'payment_filename' => $imgname,
                    'location_name' => $validated['location_name'],
                    'location_link' => $validated['location_link'],
                ]
            );
        }

        return back();
    }
}
