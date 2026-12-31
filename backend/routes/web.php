<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'service' => 'Food Delivery Marketplace API',
        'status' => 'ok',
        'health' => '/up',
    ]);
});
