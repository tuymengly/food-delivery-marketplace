<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Food;
use App\Models\Restaurant;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * Small, repeatable local catalog used to check the marketplace UI and API.
 * Run explicitly with `php artisan db:seed --class=LocalDemoMarketplaceSeeder`.
 */
class LocalDemoMarketplaceSeeder extends Seeder
{
    public function run(): void
    {
        $owner = User::firstOrCreate(
            ['email' => 'demo-owner@food-delivery.local'],
            [
                'name' => 'Demo Restaurant Owner',
                'password' => Hash::make(Str::random(48)),
                'role' => 'restaurant',
                'status' => 'active',
                'email_verified_at' => now(),
            ]
        );

        $restaurant = Restaurant::updateOrCreate(
            ['user_id' => $owner->id],
            [
                'name' => 'Demo Khmer Kitchen',
                'cuisine' => 'Cambodian, Khmer',
                'description' => 'Sample menu items for local development.',
                'address' => 'Phnom Penh, Cambodia',
                'phone' => '000-000-0000',
                'delivery_fee' => 1.50,
                'min_order' => 5.00,
                'avg_delivery_time' => '25-35 min',
                'status' => 'active',
                'accepts_vouchers' => false,
            ]
        );

        $menu = [
            'Khmer Favorites' => [
                ['Fish Amok', 'Coconut curry with steamed fish and rice.', 6.50],
                ['Beef Lok Lak', 'Stir-fried beef with rice and pepper-lime sauce.', 7.25],
            ],
            'Noodles' => [
                ['Phnom Penh Kuy Teav', 'Rice noodle soup with herbs and a savory broth.', 5.50],
            ],
        ];

        foreach ($menu as $categoryName => $items) {
            $category = Category::updateOrCreate(
                ['restaurant_id' => $restaurant->id, 'name' => $categoryName],
                ['description' => 'Demo menu category']
            );

            foreach ($items as [$name, $description, $price]) {
                Food::updateOrCreate(
                    ['restaurant_id' => $restaurant->id, 'name' => $name],
                    [
                        'category_id' => $category->id,
                        'description' => $description,
                        'price' => $price,
                        'status' => 'available',
                    ]
                );
            }
        }
    }
}
