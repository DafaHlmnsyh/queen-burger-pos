<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;
use App\Models\Category;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $burger  = Category::where('name', 'Burger')->first()->id;
        $topping = Category::where('name', 'Topping')->first()->id;
        $minuman = Category::where('name', 'Minuman')->first()->id;

        Product::insert([
            // Burger
            ['category_id' => $burger, 'name' => 'Queen Cheese Burger', 'price' => 25000],
            ['category_id' => $burger, 'name' => 'Queen Double Beef',  'price' => 32000],
            ['category_id' => $burger, 'name' => 'Queen Chicken Burger','price' => 23000],

            // Topping
            ['category_id' => $topping, 'name' => 'Extra Cheese', 'price' => 5000],
            ['category_id' => $topping, 'name' => 'Beef Patty',   'price' => 12000],
            ['category_id' => $topping, 'name' => 'Egg',          'price' => 4000],

            // Minuman
            ['category_id' => $minuman, 'name' => 'Ice Tea',        'price' => 5000],
            ['category_id' => $minuman, 'name' => 'Lemon Tea',      'price' => 7000],
            ['category_id' => $minuman, 'name' => 'Mineral Water',  'price' => 4000],
        ]);
    }
}
