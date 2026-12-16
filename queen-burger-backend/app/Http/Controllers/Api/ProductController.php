<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;

class ProductController extends Controller
{
    public function index()
    {
        return response()->json(
            Product::with('category')->get()
        );
    }

    public function byCategory($id)
    {
        return response()->json(
            Product::where('category_id', $id)->get()
        );
    }
}
