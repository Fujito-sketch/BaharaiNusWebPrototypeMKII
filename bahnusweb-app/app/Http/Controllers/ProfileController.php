<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;

class ProfileController extends Controller
{   
    public function BeliIkan(Request $request){
        dd($request->nama); 
        dd($request->password);
    }
    public function updateProfile(Request $request, string $id){
        $new_email = $request->email;
        $new_contact = $request->contact;
        $new_name = $request->newname;

        $new_profile = User::updateOrCreate(
            ['id' => $id],
            [
                'name' => $new_name,
                'email' => $new_email,
                'no_telp' => $new_contact
            ]
        );
    }
}
