<?php

namespace App\Http\Controllers;

use App\Models\Listing;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SearchController extends Controller
{
    public function index(Request $request)
    {
        $query = trim((string) $request->input('q', ''));
        $filter = $request->input('type', 'all'); // all | listings | users

        $users = collect();
        $listings = collect();

        if ($query !== '') {
            if ($filter === 'all' || $filter === 'users') {
                $users = User::query()
                    ->select('id', 'name', 'role', 'created_at')
                    ->withCount('publishedListings')
                    ->whereIn('role', ['pembeli', 'nelayan'])
                    ->where(function ($q) use ($query) {
                        $q->where('name', 'like', "%{$query}%")
                            ->orWhere('role', 'like', "%{$query}%");
                    })
                    ->orderBy('name')
                    ->limit(20)
                    ->get();
            }

            if ($filter === 'all' || $filter === 'listings') {
                $listings = Listing::query()
                    ->select(
                        'id',
                        'seller_id',
                        'title',
                        'fish_type',
                        'weight',
                        'price_per_kg',
                        'collection_date',
                        'location_name',
                        'payment_status'
                    )
                    ->with(['seller:id,name,role'])
                    ->whereNull('buyer_id')
                    ->where('payment_status', 'unpaid')
                    ->where(function ($q) use ($query) {
                        $q->where('title', 'like', "%{$query}%")
                            ->orWhere('fish_type', 'like', "%{$query}%")
                            ->orWhere('location_name', 'like', "%{$query}%")
                            ->orWhereHas('seller', function ($sellerQuery) use ($query) {
                                $sellerQuery->where('name', 'like', "%{$query}%");
                            });
                    })
                    ->latest()
                    ->limit(20)
                    ->get();
            }
        }

        return Inertia::render('search', [
            'query' => $query,
            'filter' => $filter,
            'users' => $users,
            'listings' => $listings,
        ]);
    }
}