<?php

namespace App\Http\Controllers;

use App\Models\Listing;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BuyController extends Controller
{//
    // 1. Ambil daftar ikan yang tersedia untuk halaman Market
    public function index()
    {
        $listings = Listing::with('seller')
            ->whereNull('buyer_id')
            ->where('payment_status', 'unpaid')
            ->latest()
            ->get();

        return Inertia::render('listings', [
            'listings' => $listings,
        ]);
    }

    // 2. Ambil detail 1 ikan untuk halaman upload bukti bayar pembeli
    public function showListing(string $id)
    {
        $listing = Listing::with('seller')->findOrFail($id);

        return Inertia::render('buyer/listing_details', [
            'listing' => $listing,
        ]);
    }

    // 3. Simpan gambar bukti bayar & catat transaksi ke database
    public function buyListing(Request $request, string $buyer_id, string $listing_id, string $seller_id): RedirectResponse
    {
        $request->validate([
            'payment_proof' => ['required', 'file', 'mimes:jpg,jpeg,png,webp,pdf', 'max:5120'],
        ]);

        if ($request->hasFile('payment_proof')) {
            $imgname = $request->file('payment_proof')->getClientOriginalName();
            $path = $request->file('payment_proof')->store('uploads', 'public');

            $selected_listing = Listing::where([
                ['id', '=', $listing_id],
            ])->firstOrFail();

            $seller_account = User::where([
                ['id', '=', $seller_id],
            ])->firstOrFail();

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
                    'balance' => $seller_balance + $payout,
                ]
            );
        }

        return to_route('listings');
    }
}