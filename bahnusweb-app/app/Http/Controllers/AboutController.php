<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    public function index(): Response
    {
        $members = DB::table('team_members')
            ->orderBy('id')
            ->get();

        return Inertia::render('about', [
            'members' => $members,
        ]);
    }

    public function show(string $id): Response
    {
        $member = DB::table('team_members')->where('id', $id)->first();

        if (! $member) {
            abort(404);
        }

        return Inertia::render('about_detail', [
            'member' => $member,
        ]);
    }
}